import { open } from "../play.mjs";
const p = await open({ w: 300, h: 200 });
console.log(
  await p.evaluate(() => {
    const g = __g,
      W = g.W,
      E = W.edges,
      N = W.nodes,
      B = W.O.B;
    g.start();
    const at = new Map();
    for (let i = 0; i < E.length; i += 4)
      for (const k of [0, 1]) {
        const n = E[i + k];
        (at.get(n) || at.set(n, []).get(n)).push(i);
      }
    // height along every edge as a rider would feel it, stepping 0.25 m
    let steps = [],
      n = 0;
    for (let i = 0; i < E.length; i += 4) {
      if (!(E[i + 2] & 12) || E[i + 2] & 1024) continue;
      const a = E[i] * 2,
        b = E[i + 1] * 2;
      if (N[a] < B.x0 + 16 || N[a] > B.x1 - 16 || N[a + 1] < B.z0 + 16 || N[a + 1] > B.z1 - 16) continue;
      const l = Math.hypot(N[b] - N[a], N[b + 1] - N[a + 1]);
      if (l < 0.05) continue;
      const up = E[i + 2] & 4096;
      const Y = [];
      {
        let c = 99;
        for (let t = 0; t < 6; t++) {
          const h = g.hAt(N[a], N[a + 1], c);
          if (Y.length && Math.abs(h - Y[Y.length - 1]) < 0.01) break;
          Y.push(h);
          c = h - 0.75;
        }
        if (!up) Y.splice(0, Y.length - 1);
      }
      const m = Math.ceil(l / 0.25);
      n++;
      let worst = null;
      for (const y0 of Y) {
        let y = y0,
          hit = null;
        for (let k = 1; k <= m; k++) {
          const x = N[a] + ((N[b] - N[a]) * k) / m,
            z = N[a + 1] + ((N[b + 1] - N[a + 1]) * k) / m,
            h = g.hAt(x, z, y);
          if (Math.abs(h - y) > 0.3 && (!hit || Math.abs(h - y) > Math.abs(hit[0]))) hit = [+(h - y).toFixed(2), +x.toFixed(1), +z.toFixed(1), E[i + 2]];
          y = h;
        }
        if (!hit) {
          worst = null;
          break;
        }
        if (!worst || Math.abs(hit[0]) < Math.abs(worst[0])) worst = hit;
      }
      if (worst) steps.push(worst);
      if (up)
        for (const e of [E[i], E[i + 1]]) {
          const x = N[e * 2],
            z = N[e * 2 + 1];
          if (at.get(e).some((j) => E[j + 2] & 12 && !(E[j + 2] & 5120))) {
            // walk onto the deck from the ground side; decks stacked overhead do not count
            const f = (e == E[i] ? E[i + 1] : E[i]) * 2;
            // arrive the way a rider does: along each ground path from its far end
            let y = -99,
              big = 0;
            for (const j of at.get(e)) {
              if (!(E[j + 2] & 12) || E[j + 2] & 5120) continue;
              const o = (E[j] == e ? E[j + 1] : E[j]) * 2,
                L = Math.max(1, Math.ceil(Math.hypot(N[o] - x, N[o + 1] - z) / 0.25));
              let v = g.hAt(N[o], N[o + 1]);
              for (let k = 1; k <= L; k++) v = g.hAt(N[o] + ((x - N[o]) * k) / L, N[o + 1] + ((z - N[o + 1]) * k) / L, v);
              y = y == -99 ? v : Math.min(y, v);
            }
            for (let k = 1; k <= m; k++) {
              const h = g.hAt(x + ((N[f] - x) * k) / m, z + ((N[f + 1] - z) * k) / m, y);
              if (Math.abs(h - y) > Math.abs(big)) big = h - y;
              y = h;
            }
            if (Math.abs(big) > 0.35) steps.push(["JOIN", +big.toFixed(2), +x.toFixed(1), +z.toFixed(1), E[i + 2]]);
          }
        }
    }
    return n + " edges, " + steps.length + " steps\n" + steps.map((e) => e.join()).join("\n");
  }),
);
await p.done();
