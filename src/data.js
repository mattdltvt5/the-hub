// Unpacks the two map datasets and joins them. W = hand-tuned core + the global graph; W.O = outer blocks.
import pack from 'pack:world';
const un = async (s) => JSON.parse(await new Response(new Blob([Uint8Array.from(atob(s), (c) => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
const [W, O] = await Promise.all([un(pack.core), un(pack.outer)]);
const TS = 260, key = (x, z) => Math.floor(x / TS) + ',' + Math.floor(z / TS);
W.O = O; W.TS = TS; W.key = key;
W.nCore = W.nodes.length / 2; W.eCore = W.edges.length;
W.names = W.names.concat(O.names);
W.nodes = W.nodes.concat(O.nodes);
W.edges = W.edges.concat(O.edges);
W.signals = W.signals.concat(O.signals);
{
  const D = O.dem, d = new Int16Array(D.dd.length), lo = new Int16Array(D.dd.length);
  for (let i = 0, v = 0; i < d.length; i++) d[i] = lo[i] = v += D.dd[i];
  for (let i = 0, k = 0; i < D.li.length; i++) lo[(k += D.li[i])] = D.lv[i];
  W.dem = { x0: D.x0, z0: D.z0, s: D.s, w: D.w, h: D.h, d, lo };
}
W.rails = O.core.rails; W.lots = O.core.lots; W.stalls = O.core.stalls || [];
W.tiles = new Map();
for (const k in O.tiles) {
  const [i, j] = k.split(',').map(Number), t = O.tiles[k];
  t.key = k; t.i = i; t.j = j; t.x = (i + 0.5) * TS; t.z = (j + 0.5) * TS; t.E = []; t.shore = []; t.sig = []; t.waters = []; t.trail = []; t.fur ??= {};
  for (const n of ["roads", "paths", "crossings", "greens", "buildings", "parts", "trees", "docks", "signs", "fences", "decks", "rails", "lots", "stalls"]) t[n] ??= [];
  W.tiles.set(k, t);
}
for (let e = W.eCore; e < W.edges.length; e += 4) {
  const a = W.edges[e] * 2, b = W.edges[e + 1] * 2;
  W.tiles.get(key((W.nodes[a] + W.nodes[b]) / 2, (W.nodes[a + 1] + W.nodes[b + 1]) / 2))?.E.push(e);
}
W.allRoads = W.roads.concat(...[...W.tiles.values()].map((t) => t.roads || []));
W.allDocks = W.docks.concat(...[...W.tiles.values()].map((t) => t.docks || []));
// the four granite towers of the Longfellow Bridge
for (const t of W.tiles.values()) for (const b of t.buildings) if (b.h > 31 && b.h < 32 && Math.abs(b.p[0] + 240) < 60 && Math.abs(b.p[1] + 945) < 45) b.s = 2;
// bike lanes: bridge short gaps between two pieces of the same street, then mark where a lane truly stops
{
  const R = W.allRoads.filter((r) => r.k == 1), K = (r, e) => { const i = e ? r.p.length - 2 : 0; return Math.round(r.p[i] / 1.5) + ',' + Math.round(r.p[i + 1] / 1.5); }, at = new Map();
  for (const r of R) for (const e of [0, 1]) { const k = K(r, e); (at.get(k) || at.set(k, []).get(k)).push([r, e]); }
  // the lane on side s (0 left, 1 right) of road r, seen as continuing through end e
  // (only roughly straight on: a lane does not carry on round a corner into another street)
  const out = (r, e) => { const p = r.p, n = p.length, i = e ? n - 2 : 0; let j = i; do j += e ? -2 : 2; while (j > 1 && j < n - 3 && Math.hypot(p[j] - p[i], p[j + 1] - p[i + 1]) < 8); return Math.atan2(p[i + 1] - p[j + 1], p[i] - p[j]); };
  const on = (r, e, o, f) => Math.cos(out(r, e) - out(o, f)) < (r.n == o.n ? -0.5 : -0.8);
  const next = (r, e, s) => at.get(K(r, e)).some(([o, f]) => o !== r && on(r, e, o, f) && (f != e ? (s ? o.cr : o.cl) : s ? o.cl : o.cr));
  const len = (r) => { let l = 0; for (let i = 2; i < r.p.length; i += 2) l += Math.hypot(r.p[i] - r.p[i - 2], r.p[i + 1] - r.p[i - 1]); return l; };
  for (let n = 0; n < 3; n++) for (const r of R) { if (r.w < 6 || len(r) > 75) continue; for (const s of [0, 1]) if (!(s ? r.cr : r.cl) && next(r, 0, s) && next(r, 1, s)) r[s ? 'cr' : 'cl'] = 1; }
  for (const r of R) for (const s of [0, 1]) if (s ? r.cr : r.cl) r[s ? 'er' : 'el'] = (next(r, 0, s) ? 0 : 1) | (next(r, 1, s) ? 0 : 2);
  // where two pieces of a street meet, their lanes run into one point, or they would jog sideways with the width
  const end = (r, e, s) => {
    const n = r.p.length, i = e ? n - 2 : 0, j = e ? n - 4 : 2, d = Math.hypot(r.p[i] - r.p[j], r.p[i + 1] - r.p[j + 1]) || 1, g = e ? 1 : -1;
    const o = (s ? 1 : -1) * (r.w / 2 - (r.w >= 7.4 ? 3 : 0.95)), u = (g * (r.p[i] - r.p[j])) / d, v = (g * (r.p[i + 1] - r.p[j + 1])) / d;
    return [r.p[i] - v * o, r.p[i + 1] + u * o];
  };
  for (const r of R) for (const s of [0, 1]) if (s ? r.cr : r.cl) for (const e of [0, 1]) {
    let b = null;
    const A = end(r, e, s);
    for (const [o, f] of at.get(K(r, e))) {
      const z = f != e ? s : 1 - s;
      if (o === r || !on(r, e, o, f) || !(z ? o.cr : o.cl)) continue;
      const B = end(o, f, z), d = Math.hypot(A[0] - B[0], A[1] - B[1]);
      if (d < 4 && (!b || d < b[0])) b = [d, (A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    }
    if (b && b[0] > 0.05) (r.lj ??= {})[s * 2 + e] = [b[1], b[2]];
  }
}
// bridges are a second level: their street pieces leave the ground, the decks are built by game.js
W.hi = { roads: [], paths: [] };
for (const T of [W, ...W.tiles.values()]) for (const n of ['roads', 'paths']) { W.hi[n].push(...T[n].filter((r) => r.hi)); T[n] = T[n].filter((r) => !r.hi); }
W.allRoads = W.allRoads.filter((r) => !r.hi);
W.spans = O.spans.map((s) => { const q = []; for (let i = 0; i < s.p.length; i += 2) q.push([s.p[i] / 10, s.p[i + 1] / 10]); return { ...s, q, h: s.h.map((v) => v / 100), l: s.l.map((v) => v / 10), r: s.r.map((v) => v / 10) }; });
export default W;
