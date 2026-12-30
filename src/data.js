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
W.tiles = new Map();
for (const k in O.tiles) {
  const [i, j] = k.split(',').map(Number), t = O.tiles[k];
  t.key = k; t.i = i; t.j = j; t.x = (i + 0.5) * TS; t.z = (j + 0.5) * TS; t.E = []; t.shore = []; t.sig = []; t.waters = []; t.trail = []; t.fur ??= {};
  for (const n of ["roads", "paths", "crossings", "greens", "buildings", "parts", "trees", "docks", "signs", "fences", "decks"]) t[n] ??= [];
  W.tiles.set(k, t);
}
for (let e = W.eCore; e < W.edges.length; e += 4) {
  const a = W.edges[e] * 2, b = W.edges[e + 1] * 2;
  W.tiles.get(key((W.nodes[a] + W.nodes[b]) / 2, (W.nodes[a + 1] + W.nodes[b + 1]) / 2))?.E.push(e);
}
W.allRoads = W.roads.concat(...[...W.tiles.values()].map((t) => t.roads || []));
W.allDocks = W.docks.concat(...[...W.tiles.values()].map((t) => t.docks || []));
export default W;
