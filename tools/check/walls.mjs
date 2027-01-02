// finds walls, fences and posts that stand across a way bikes can ride: node tools/check/walls.mjs [part] [parts]
import { open } from "../play.mjs";
const part = +(process.argv[2] || 0),
  parts = +(process.argv[3] || 1);
const p = await open({ w: 300, h: 200 });
const out = await p.evaluate(
  async ([part, parts]) => {
    const g = __g,
      W = g.W,
      N = W.nodes,
      E = W.edges,
      T = new Map(),
      out = [];
    g.start();
    for (let i = 0; i < E.length; i += 4) {
      if (!(E[i + 2] & 12) || E[i + 2] & 1024) continue;
      const a = E[i] * 2,
        b = E[i + 1] * 2,
        k = Math.floor((N[a] + N[b]) / 2 / 260) + "," + Math.floor((N[a + 1] + N[b + 1]) / 2 / 260);
      (T.get(k) || T.set(k, []).get(k)).push([N[a], N[a + 1], N[b], N[b + 1], E[i + 2]]);
    }
    const side = (px, pz, qx, qz, rx, rz) => (qx - px) * (rz - pz) - (qz - pz) * (rx - px);
    let n = 0;
    for (const [k, L] of [...T].sort()) {
      if (n++ % parts != part) continue;
      const [tx, tz] = k.split(",").map(Number);
      g.tele(tx * 260 + 130, tz * 260 + 130, 0);
      for (let i = 0; i < 400 && (i < 12 || !g.blocks.ready?.()); i++) {
        g.tick(0.01, false);
        if (i > 60 && !g.blocks.ready) break;
      }
      for (const [a, b, c, d, f] of L) {
        const l = Math.hypot(c - a, d - b);
        if (l < 0.3) continue;
        const seen = new Set();
        for (let t = 0; t <= l; t += 1.5) {
          const x = a + ((c - a) * t) / l,
            z = b + ((d - b) * t) / l,
            y = g.hAt(x, z);
          for (const s of g.solids(x, z, 1.2)) {
            if (s.ax === undefined) {
              if (!(f & 4096) && Math.hypot(s[0] - x, s[1] - z) < s[2] + 0.1) {
                const q = "post " + s.slice(0, 3).map((v) => +v.toFixed(1));
                seen.has(q) || (seen.add(q), out.push([q, f]));
              }
              continue;
            }
            if (s.dk ? f & 4096 || y < s.dk[0] - 1.9 || y > s.dk[1] + 0.9 : f & 4096) continue;
            if (
              side(a, b, c, d, s.ax, s.az) * side(a, b, c, d, s.bx, s.bz) < 0 &&
              side(s.ax, s.az, s.bx, s.bz, a, b) * side(s.ax, s.az, s.bx, s.bz, c, d) < 0
            ) {
              const q =
                `wall k${s.kind} h${s.h} ` + [s.ax, s.az, s.bx, s.bz].map((v) => +v.toFixed(1)) + (s.dk ? " deck" : "");
              seen.has(q) || (seen.add(q), out.push([q, f]));
            }
          }
        }
      }
    }
    return [n, out];
  },
  [part, parts],
);
console.log("blocks", out[0], "across", out[1].length);
for (const o of out[1]) console.log(o.join(" | "));
await p.done();
