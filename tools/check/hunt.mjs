import { open } from "../play.mjs";
const p = await open({ w: 300, h: 200 });
const seed = +process.argv[2],
  T0 = Date.now();
await p.evaluate(() => {
  __g.start();
  __g.setTime("morning");
});
let ok = 0,
  n = 0;
for (let q = 0; Date.now() - T0 < 60000; q++) {
  const r = await p.evaluate(
    (s) => {
      const g = __g,
        W = g.W,
        E = W.edges,
        N = W.nodes,
        P = g.P;
      let x = s * 7.123 + 0.5;
      const R = () => ((x = Math.sin(x * 78.233 + 1) * 43758.5453), x - Math.floor(x));
      const pick = (X, Z) => {
        for (let k = 0; k < 9000; k++) {
          const e = Math.floor((R() * E.length) / 4) * 4;
          if (!(E[e + 2] & 12) || E[e + 2] & 5120 || !g.nav.main.has(E[e])) continue;
          const a = E[e] * 2;
          const d = X === undefined ? 200 : Math.hypot(N[a] - X, N[a + 1] - Z);
          if (d > 120 && d < 330) return [N[a], N[a + 1]];
        }
      };
      const A = pick(),
        B = pick(...A);
      if (!B) return null;
      g.tele(A[0], A[1], 0);
      let r = g.nav.route(P.x, P.z, ...B);
      if (!r || !r.p || r.p.length < 3 || r.len > 900) return null;
      let k = 0,
        i = 0,
        li = 0,
        lx = P.x,
        lz = P.z,
        jump = 0,
        jat = 0,
        py = P.y,
        t0 = performance.now();
      for (; i < 14000 && performance.now() - t0 < 15000; i++) {
        // the game works the route out anew every two seconds
        if (i % 60 == 59 && r.p.length - k > 4) {
          const n = g.nav.follow(r, P.x, P.z) || g.nav.route(P.x, P.z, ...B);
          if (n && n.p && n.p.length > 2) ((r = n), (k = 1));
        }
        const c = k;
        while (k < r.p.length && Math.hypot(r.p[k][0] - P.x, r.p[k][1] - P.z) < 2.2) k++;
        if (Math.hypot(P.x - lx, P.z - lz) > 3) ((li = i), (lx = P.x), (lz = P.z));
        if (k >= r.p.length) break;
        if (i - li > 1500) break;
        const w = Math.atan2(r.p[k][1] - P.z, r.p[k][0] - P.x),
          d = Math.atan2(Math.sin(w - P.h), Math.cos(w - P.h));
        P.h += Math.max(-0.16, Math.min(0.16, d * 0.4));
        g.keys.w = Math.abs(d) < 1 && P.v < (Math.abs(d) > 0.35 ? 2.2 : 6) ? 1 : 0;
        g.tick(1 / 30, false);
        const dy = Math.abs(P.y - py);
        if (i > 5 && dy > jump) ((jump = dy), (jat = [P.x | 0, P.z | 0]));
        py = P.y;
      }
      g.keys.w = 0;
      return JSON.stringify({
        done: k >= r.p.length,
        why: i - li > 1500 ? "STUCK" : "",
        k: k + "/" + r.p.length,
        at: [+P.x.toFixed(1), +P.z.toFixed(1)],
        next: r.p[k],
        // what stands in the way: a car, a person, or a wall
        near: [g.carsAll, g.ppl]
          .map((L) =>
            Math.min(
              99,
              ...Object.values(L || {})
                .filter(Boolean)
                .map((c) => Math.hypot((c.x ?? 1e4) - P.x, (c.z ?? 1e4) - P.z)),
            ).toFixed(1),
          )
          .join(),
        jump: +jump.toFixed(2),
        jat,
        A,
        B,
      });
    },
    seed * 1000 + q,
  );
  if (!r) continue;
  n++;
  const j = JSON.parse(r);
  if (j.done && j.jump < 0.45) ok++;
  else console.log(r);
}
console.log("seed", seed, "ok", ok, "of", n, p.errs.slice(0, 3));
await p.done();
