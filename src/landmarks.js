// Shapes the open data leaves out: steeples, clocks, domes, a sign, a ballpark. Built with the wall mesher of game.js.
const LEFT = (p) => {
  let t = 0;
  for (let i = 0; i < p.length; i++) {
    const a = p[i],
      b = p[(i + 1) % p.length];
    t += a[0] * b[1] - b[0] * a[1];
  }
  return t < 0 ? p.slice().reverse() : p;
};
// looks of rebuilt parts: wall material, bays, tint, roof
export const looks = (K) => ({
  seat: { w: K.TRIM, o: { metric: 4 }, d: "#8d9a92", l: K.SEATS },
  ballpark: { w: K.GBRICK, o: { bay: 5, floor: 6 }, d: "#ffffff" },
  arena0: { w: K.GLASS, o: { bay: 3, floor: 3.6 }, d: "#ffffff" },
  arena1: { w: K.TRIM, o: { metric: 9 }, d: "#d2c7a8" },
  cityhall0: { w: K.GRID, o: { bay: 5, floor: 5.6 }, d: "#a89f93" },
  cityhall1: { w: K.GRID, o: { bay: 2.4, floor: 5 }, d: "#cbc3b5" },
  ica0: { w: K.GLASS, o: { bay: 2.4, floor: 4 }, d: "#ffffff" },
  ica1: { w: K.WHITE, o: { metric: 4 }, d: "#c9d2d6" },
  cupola: { w: K.WHITE, o: { metric: 4 }, d: "#f6f3ea" },
  cathedral: { w: K.ARCH, o: { bay: 5.2, floor: 17 }, d: "#c9ccd2" },
  cathtower: { w: K.ASHLAR, o: { metric: 5 }, d: "#c9ccd2" },
  mfa: { w: K.LIME, o: { bay: 5.4, floor: 7 }, d: "#f1ece0" },
  mfaband: { w: K.TRIM, o: { metric: 4 }, d: "#f1ece0", l: K.TRIM },
  mfaglass: { w: K.GLASS, o: { bay: 3, floor: 5.5 }, d: "#ffffff", l: K.GLASS },
  mos: { w: K.GRID, o: { bay: 5, floor: 4.7 }, d: "#d8d3c6" },
  mostower: { w: K.GRID, o: { bay: 3.2, floor: 4 }, d: "#e4dfd2" },
  mosglass: { w: K.GLASS, o: { bay: 3, floor: 4.5 }, d: "#ffffff" },
  garage: { w: K.GRID, o: { bay: 7, floor: 3.2 }, d: "#b9b4a8" },
  symphony: { w: K.BRICK, o: { bay: 5, floor: 8 }, d: "#f3d9cb" },
});
// a flat picture from the sign atlas (q: 0 clock, 1 oil sign, 2 lit panel, 3 scoreboard) facing (nx, nz)
function sign(e, x, y, z, w, h, nx, nz, q, K) {
  const dx = (-nz * w) / 2,
    dz = (nx * w) / 2,
    u = (q & 1) * 0.5,
    v = q < 2 ? 0.5 : 0,
    m = 0.006;
  e.quad(
    [x - dx, y - h / 2, z - dz],
    [x + dx, y - h / 2, z + dz],
    [x + dx, y + h / 2, z + dz],
    [x - dx, y + h / 2, z - dz],
    u + 0.5 - m,
    v + m,
    u + m,
    v + 0.5 - m,
    K.SIGN,
  );
}
export function sight(name, e, { K, rod, f2, p2, q }) {
  const plain = { metric: 4 },
    at = (y) => ((e.y = y), e.tint("#ffffff"));
  if (name === "fenway") {
    at(3.2);
    e.tint("#2f6350").box(-2047, -2, 659.6, 62, 13.3, 1.4, K.WHITE);
    f2(-2078, 660.6, -2016, 660.6, 12);
    e.tint("#ffffff");
    sign(e, -2054, 5.4, 660.4, 26, 5.6, 0, 1, 3, K);
    e.tint("#ffd23c");
    for (const [x, z] of [
      [-2077.5, 661.2],
      [-1968.5, 737],
    ])
      (rod(e, [x, 0, z], [x, 17, z], 0.28, K.WHITE), p2(x, z, 0.25));
    for (const [x, z] of [
      [-2100, 660],
      [-2116, 716],
      [-2110, 778],
      [-2060, 792],
      [-1998, 776],
      [-1948, 742],
      [-1950, 690],
      [-2006, 652],
    ]) {
      const l = Math.hypot(-2032 - x, 705 - z),
        nx = (-2032 - x) / l,
        nz = (705 - z) / l;
      e.tint("#7d8a86");
      for (const s of [-3, 3]) rod(e, [x - nz * s, 8, z + nx * s], [x - nz * s, 36, z + nx * s], 0.55, K.WHITE);
      e.box(x, 33, z, 13, 7.6, 0.7, K.WHITE, Math.atan2(nx, -nz));
      e.tint("#ffffff");
      sign(e, x + nx * 0.45, 36.8, z + nz * 0.45, 12.4, 7, nx, nz, 2, K);
    }
  } else if (name === "citgo") {
    at(4.9);
    const x = -1904.1,
      z = 495.2,
      a = 0.94,
      b = 0.34;
    e.tint("#55595c");
    for (const s of [-7, -2.4, 2.4, 7]) rod(e, [x - b * s, 20.4, z + a * s], [x - b * s, 26, z + a * s], 0.5, K.WHITE);
    e.box(x, 24.6, z, 18.8, 18.8, 0.9, K.WHITE, Math.atan2(a, -b));
    e.tint("#ffffff");
    for (const s of [1, -1]) sign(e, x + a * 0.5 * s, 34, z + b * 0.5 * s, 18.4, 18.4, a * s, b * s, 1, K);
  } else if (name === "customhouse") {
    at(4.7);
    const P = LEFT([
        [1568.1, -684.7],
        [1573.2, -665.4],
        [1547, -658.6],
        [1542, -677.9],
      ]),
      c = [1557.6, -671.65],
      s = (k) => {
        // the shaft narrows to a square on the way up
        const u = [0.2557, 0.9668],
          v = [0.968, -0.2513],
          r = 10 * k;
        return LEFT(
          [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
          ].map(([i, j]) => [c[0] + u[0] * i * r + v[0] * j * r, c[1] + u[1] * i * r + v[1] * j * r]),
        );
      };
    e.prism(e.scale(P, 1.05), 99, 100.8, K.TRIM, K.TRIM, plain);
    e.prism(s(0.94), 100.8, 112, K.ARCHG, K.TRIM, { bay: 4, floor: 11 });
    e.prism(s(1), 111.6, 113, K.TRIM, K.TRIM, plain);
    e.prism(s(0.84), 113, 124, K.TRIM, K.TRIM, plain);
    e.prism(s(0.9), 123.6, 124.6, K.TRIM, K.TRIM, plain);
    e.frustum(s(0.84), s(0.16), 124.6, 145, K.SLATE);
    e.prism(s(0.16), 145, 147, K.TRIM, null, plain);
    e.cone(s(0.18), 147, 151, K.GOLD);
    for (const [nx, nz] of [
      [0.2557, 0.9668],
      [-0.2557, -0.9668],
      [0.968, -0.2513],
      [-0.968, 0.2513],
    ])
      sign(e, c[0] + nx * 8.55, 118.6, c[1] + nz * 8.55, 7.6, 7.6, nx, nz, 0, K);
  } else if (name === "southstation") {
    at(2.6);
    e.box(1430.6, 20.6, 83.6, 13, 6.2, 4, K.TRIM, 0);
    e.box(1430.6, 26.8, 83.6, 14, 0.9, 5, K.TRIM, 0);
    e.box(1430.6, 27.7, 83.6, 5, 1.4, 3.4, K.TRIM, 0);
    e.dome(e.ring(1430.6, 83.6, 1.3, 10), 29.1, 1.9, K.GOLD, 4);
    sign(e, 1430.6, 23.7, 81.45, 4.6, 4.6, 0, -1, 0, K);
  } else if (name === "quincy") {
    at(4.7);
    const x = 1458.4,
      z = -789.4,
      r = e.ring(x, z, 9.6, 24);
    e.prism(r, 15.4, 19, K.TRIM, K.TRIM, plain);
    e.tint("#93a39a");
    e.dome(r, 19, 7.4, K.WHITE, 8);
    e.tint("#ffffff");
    e.prism(e.ring(x, z, 1.7, 10), 25.8, 28, K.TRIM, K.TRIM, plain);
    for (const [cx, cz, nx] of [
      [1394.2, -780.6, -1],
      [1523, -797.4, 1],
    ]) {
      const n = [nx * 0.991, -nx * 0.131],
        d = [0.131, 0.991],
        o = q(cx, cz) - 4.7;
      for (const s of [-3.9, -1.3, 1.3, 3.9]) {
        const a = cx + n[0] * 1.6 + d[0] * s,
          b = cz + n[1] * 1.6 + d[1] * s;
        e.prism(e.ring(a, b, 0.55, 10), o - 0.5, 10, K.TRIM, null, plain);
        p2(a, b, 0.6);
      }
      const w = (h, k) => [cx + n[0] * h + d[0] * k, cz + n[1] * h + d[1] * k],
        P = LEFT([w(-1, -5.2), w(2.6, -5.2), w(2.6, 5.2), w(-1, 5.2)]);
      e.prism(P, 10, 11.4, K.TRIM, K.TRIM, plain);
      for (const h of [2.55, -1]) {
        const [a, b, t] = [w(h, -5.2), w(h, 5.2), w(h, 0)];
        e.tri([a[0], 11.4, a[1]], [t[0], 14, t[1]], [b[0], 11.4, b[1]], [0, 0], [0.5, 1], [1, 0], K.TRIM);
        e.tri([b[0], 11.4, b[1]], [t[0], 14, t[1]], [a[0], 11.4, a[1]], [0, 0], [0.5, 1], [1, 0], K.TRIM);
      }
      for (const k of [-5.4, 5.4]) {
        const a = w(-1, k),
          b = w(2.8, k),
          s = w(2.8, 0),
          t = w(-1, 0);
        e.tri([a[0], 11.4, a[1]], [b[0], 11.4, b[1]], [s[0], 14.1, s[1]], [0, 0], [1, 0], [1, 1], K.SLATE, true);
        e.tri([a[0], 11.4, a[1]], [s[0], 14.1, s[1]], [t[0], 14.1, t[1]], [0, 0], [1, 1], [0, 1], K.SLATE, true);
      }
    }
  } else if (name === "oldsouthmh") {
    at(8.9);
    const P = LEFT([
      [1157.5, -459],
      [1179.9, -445.6],
      [1168.9, -427.4],
      [1146.6, -440.8],
    ]);
    e.frustum(P, e.scale(P, 0.3), 14.5, 20.5, K.SLATE);
    e.flat(e.scale(P, 0.3), 20.5, K.SLATE);
    const c = [1146.8, -447],
      T = LEFT([
        [1144.3, -452.4],
        [1151, -448.4],
        [1148.4, -441.6],
        [1141.8, -445.6],
      ]);
    e.tint("#f2c9ba").prism(T, 0, 25, K.BLANK, K.TRIM, { metric: 5 });
    e.tint("#f4f1ea");
    e.prism(e.scale(T, 1.08), 24.6, 25.4, K.WHITE, K.WHITE, plain);
    e.prism(e.ring(...c, 2.9, 8, 0.4), 25.4, 33, K.WHITE, K.WHITE, plain);
    e.prism(e.ring(...c, 3.3, 8, 0.4), 32.6, 33.3, K.WHITE, K.WHITE, plain);
    e.prism(e.ring(...c, 2.1, 8, 0.4), 33.3, 39, K.WHITE, K.WHITE, plain);
    e.cone(e.ring(...c, 2.3, 8, 0.4), 39, 56, K.WHITE);
    e.tint("#ffffff");
    T.forEach((a, i) => {
      const b = T[(i + 1) % 4],
        l = Math.hypot(b[0] - a[0], b[1] - a[1]),
        nx = (b[1] - a[1]) / l,
        nz = (a[0] - b[0]) / l;
      sign(e, (a[0] + b[0]) / 2 + nx * 0.12, 21.6, (a[1] + b[1]) / 2 + nz * 0.12, 2.9, 2.9, nx, nz, 0, K);
    });
  } else if (name === "cathedral") {
    at(3.2);
    // u runs from the front on Washington Street to the chancel, v across
    const P = (u, v) => [0.924 * u - 0.383 * v, 0.383 * u + 0.924 * v],
      stone = "#c9ccd2",
      R = (u0, u1, v0, v1) => LEFT([P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)]),
      gable = (a0, a1, b0, b1, y0, y1, F) => {
        // ridge along a; F places (a, b)
        const c = (b0 + b1) / 2,
          p3 = (a, b, y) => [F(a, b)[0], y, F(a, b)[1]];
        e.tint("#8b8f96");
        for (const b of [b0 - 0.5, b1 + 0.5]) {
          const A = p3(a0 - 0.4, b, y0 - 0.5),
            B = p3(a1 + 0.4, b, y0 - 0.5),
            C = p3(a1 + 0.4, c, y1),
            D = p3(a0 - 0.4, c, y1),
            l = (a1 - a0) / 4;
          e.tri(A, B, C, [0, 0], [l, 0], [l, 4], K.SLATE, true);
          e.tri(A, C, D, [0, 0], [l, 4], [0, 4], K.SLATE, true);
        }
        e.tint(stone);
        for (const a of [a0, a1]) {
          const A = p3(a, b0, y0 - 0.1),
            B = p3(a, b1, y0 - 0.1),
            C = p3(a, c, y1 - 0.2);
          e.tri(A, B, C, [0, 0], [3, 0], [1.5, 2.5], K.ASHLAR);
          e.tri(B, A, C, [3, 0], [0, 0], [1.5, 2.5], K.ASHLAR);
        }
      },
      stoneBox = { metric: 5 };
    gable(701.5, 792.2, 1156, 1174.2, 17, 31, P);
    gable(1141.4, 1188.4, 761.3, 776.8, 17, 29.5, (a, b) => P(b, a));
    // buttresses with little caps
    for (let u = 720; u < 758; u += 7.4)
      for (const v of [1155.4, 1174.8]) {
        e.tint(stone).prism(R(u - 0.6, u + 0.6, v - 0.9, v + 0.9), 0, 14.5, K.ASHLAR, null, stoneBox);
        e.cone(R(u - 0.6, u + 0.6, v - 0.9, v + 0.9), 14.5, 17.2, K.ASHLAR);
      }
    // the big tower never got its spire; the small one has a short cap
    for (const [u0, u1, v0, v1, h, cap] of [
      [700.5, 711.5, 1174, 1184, 36, 0],
      [704.5, 713.5, 1146.5, 1156.2, 27, 9],
    ]) {
      e.tint(stone).prism(R(u0 - 0.35, u1 + 0.35, v0 - 0.35, v1 + 0.35), h - 0.4, h + 1.2, K.ASHLAR, K.ASHLAR, stoneBox);
      for (const u of [u0, u1])
        for (const v of [v0, v1]) {
          e.prism(R(u - 0.9, u + 0.9, v - 0.9, v + 0.9), 0, h + 3, K.ASHLAR, null, stoneBox);
          e.cone(R(u - 1, u + 1, v - 1, v + 1), h + 3, h + 6.5, K.ASHLAR);
        }
      if (cap) e.tint("#8b8f96").cone(R(u0 + 0.6, u1 - 0.6, v0 + 0.6, v1 - 0.6), h + 1.2, h + cap, K.SLATE);
      // tall louvred belfry openings on each side
      e.tint("#2d2c31");
      const cu = (u0 + u1) / 2,
        cv = (v0 + v1) / 2,
        t = h - 11;
      for (const k of [-1.6, 1.6]) {
        e.prism(R(u0 - 0.06, u1 + 0.06, cv + k - 0.8, cv + k + 0.8), t, t + 8, K.WHITE, null, plain);
        e.prism(R(cu + k - 0.8, cu + k + 0.8, v0 - 0.06, v1 + 0.06), t, t + 8, K.WHITE, null, plain);
      }
    }
    // the rose window and the three doors
    const disc = (v, y, r, u, mat) => {
      for (let i = 0; i < 20; i++) {
        const f = (j) => [Math.cos((j * Math.PI) / 10) * r, Math.sin((j * Math.PI) / 10) * r],
          [a, b] = [f(i), f(i + 1)],
          w = (k) => [P(u, v + k[0])[0], y + k[1], P(u, v + k[0])[1]];
        e.tri(w([0, 0]), w(a), w(b), [0.5, 0.5], [0, 0], [1, 0], mat);
        e.tri(w([0, 0]), w(b), w(a), [0.5, 0.5], [1, 0], [0, 0], mat);
      }
    };
    e.tint("#d9d0c2");
    disc(1165, 18.5, 4.4, 701.36, K.WHITE);
    e.tint("#3a4a78");
    disc(1165, 18.5, 3.8, 701.28, K.WHITE);
    e.tint("#d9d0c2");
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 6,
        c = Math.cos(a) * 3.9,
        s = Math.sin(a) * 3.9,
        [A, B] = [P(701.2, 1165 + c), P(701.2, 1165 - c)];
      rod(e, [A[0], 18.5 + s, A[1]], [B[0], 18.5 - s, B[1]], 0.18, K.WHITE);
    }
    for (const [v, w, h] of [
      [1165, 4.4, 7],
      [1159.4, 2.8, 5],
      [1170.6, 2.8, 5],
    ]) {
      e.tint("#c4b9ab").prism(R(700.7, 701.6, v - w / 2 - 0.5, v + w / 2 + 0.5), 0, h + 0.6, K.ASHLAR, K.ASHLAR, stoneBox);
      e.tint("#6b2a22").prism(R(700.6, 701, v - w / 2, v + w / 2), 0, h, K.WHITE, null, plain);
    }
  } else if (name === "mfa") {
    at(3.4);
    const U = [0.89, -0.455],
      G = [0.455, 0.89],
      stone = "#f1ece0",
      W = (c, a, b) => [c[0] + U[0] * a + G[0] * b, c[1] + U[1] * a + G[1] * b],
      R = (c, a0, a1, b0, b1) => LEFT([W(c, a0, b0), W(c, a1, b0), W(c, a1, b1), W(c, a0, b1)]),
      pillar = (x, z, r, y0, y1) => {
        e.prism(e.ring(x, z, r * 1.35, 10), y0, y0 + 0.6, K.TRIM, K.TRIM, plain);
        e.prism(e.ring(x, z, r, 12), y0 + 0.6, y1 - 0.5, K.TRIM, null, plain);
        e.prism(e.ring(x, z, r * 1.4, 10), y1 - 0.5, y1, K.TRIM, K.TRIM, plain);
      };
    e.tint(stone);
    // the temple front on Huntington Avenue
    const H = [-1760, 1551.6];
    e.prism(R(H, -11, 11, -4, 4.6), -0.6, 1, K.TRIM, K.TRIM, plain);
    e.prism(R(H, -11, 11, 4.6, 5.4), -0.6, 0.5, K.TRIM, K.TRIM, plain);
    for (const a of [-9, -5.4, -1.8, 1.8, 5.4, 9]) {
      const [x, z] = W(H, a, 3.4);
      pillar(x, z, 0.62, 1, 12);
      p2(x, z, 0.8);
    }
    e.prism(R(H, -10.6, 10.6, -5, 4.4), 12, 14.4, K.TRIM, K.TRIM, plain);
    {
      const w3 = (a, b, y) => [W(H, a, b)[0], y, W(H, a, b)[1]];
      for (const b of [4.4, -5]) {
        e.tri(w3(-11, b, 14.4), w3(11, b, 14.4), w3(0, b, 18.4), [0, 0], [5, 0], [2.5, 1], K.TRIM);
        e.tri(w3(11, b, 14.4), w3(-11, b, 14.4), w3(0, b, 18.4), [5, 0], [0, 0], [2.5, 1], K.TRIM);
      }
      e.tint("#93a39a");
      for (const a of [-11.3, 11.3]) {
        e.tri(w3(a, -5, 14.3), w3(a, 4.8, 14.3), w3(0, 4.8, 18.6), [0, 0], [3, 0], [3, 4], K.WHITE, true);
        e.tri(w3(a, -5, 14.3), w3(0, 4.8, 18.6), w3(0, -5, 18.6), [0, 0], [3, 4], [0, 4], K.WHITE, true);
      }
    }
    // the long colonnade towards the Fens
    e.tint(stone);
    const F = [-1809.9, 1442.3];
    e.prism(R(F, -31, 31, -3.4, 1), -0.8, 0.9, K.TRIM, K.TRIM, plain);
    for (let i = 0; i < 18; i++) {
      const [x, z] = W(F, -28.9 + i * 3.4, -2.5);
      pillar(x, z, 0.55, 0.9, 11.4);
      p2(x, z, 0.75);
    }
    e.prism(R(F, -31, 31, -3.4, 0.5), 11.4, 14.9, K.TRIM, K.TRIM, plain);
  } else if (name === "mos") {
    at(2.8);
    // the planetarium dome and the drum of the big-screen theater
    e.tint("#e4dfd2").prism(e.ring(196, -1572, 12.4, 28), 13.8, 17, K.TRIM, K.TRIM, plain);
    e.tint("#c9d3d8").dome(e.ring(196, -1572, 11.8, 28), 17, 9.4, K.WHITE, 8);
    e.tint("#cfc8b8").prism(e.ring(72, -1614, 15, 30), 13.8, 23, K.TRIM, K.TRIM, plain);
    e.tint("#e4dfd2").dome(e.ring(72, -1614, 15, 30), 23, 3.4, K.WHITE, 5);
    e.tint("#8d2f2a").box(150, 29.8, -1602, 26.8, 1.3, 20.8, K.WHITE, Math.atan2(0.565, 0.826));
  }
  e.y = 0;
}
// nets, hoops, goals and backstops: [kind, x, z, angle, width]
export function fieldProps(e, list, { K, rod, f2, p2, q }) {
  for (const [k, x, z, a, w] of list) {
    const c = Math.cos(a),
      s = Math.sin(a),
      y = q(x, z),
      P = (u, v, h) => [x + c * u - s * v, y + h, z + s * u + c * v],
      W = K.WHITE;
    e.y = 0;
    if (k === 0) {
      e.tint("#2d3a34").box(x, y + 0.12, z, 0.05, 0.75, w, W, a);
      e.tint("#f2f2ee").box(x, y + 0.86, z, 0.08, 0.08, w, W, a);
      e.tint("#3b4440");
      for (const v of [-w / 2, w / 2]) rod(e, P(0, v, -0.2), P(0, v, 1.05), 0.09, W);
      f2(P(0, -w / 2, 0)[0], P(0, -w / 2, 0)[2], P(0, w / 2, 0)[0], P(0, w / 2, 0)[2], 1);
    } else if (k === 1) {
      e.tint("#3b4440");
      rod(e, P(-0.5, 0, -0.3), P(-0.5, 0, 2.9), 0.16, W);
      rod(e, P(-0.5, 0, 2.9), P(1.1, 0, 3.3), 0.12, W);
      const b = P(1.15, 0, 2.9),
        r = P(1.5, 0, 3.05);
      e.tint("#f2f2ee").box(b[0], b[1], b[2], 0.06, 1.07, 1.8, W, a);
      e.tint("#d9541e").box(r[0], r[1], r[2], 0.45, 0.04, 0.45, W, a);
      p2(P(-0.5, 0, 0)[0], P(-0.5, 0, 0)[2], 0.18);
    } else if (k === 2) {
      const h = Math.min(2.44, w * 0.38),
        v = w / 2;
      e.tint("#f4f4f0");
      for (const i of [-v, v]) (rod(e, P(0, i, -0.2), P(0, i, h), 0.13, W), rod(e, P(0, i, h), P(-1.6, i, 0), 0.07, W));
      rod(e, P(0, -v, h), P(0, v, h), 0.13, W);
      rod(e, P(-1.6, -v, 0.05), P(-1.6, v, 0.05), 0.07, W);
      for (const [i, j] of [
        [-v, -v],
        [v, v],
        [-v, v],
      ])
        f2(P(i === j ? 0 : -1.6, i, 0)[0], P(i === j ? 0 : -1.6, i, 0)[2], P(-1.6, j, 0)[0], P(-1.6, j, 0)[2], 1);
    } else {
      e.tint("#5d665f");
      const L = [P(1.6, -w * 0.75, 0), P(0, -w * 0.35, 0), P(0, w * 0.35, 0), P(1.6, w * 0.75, 0)];
      L.forEach((p, i) => {
        rod(e, [p[0], y - 0.3, p[2]], [p[0], y + 4, p[2]], 0.11, W);
        if (!i) return;
        const o = L[i - 1];
        for (const h of [0.1, 1.05, 2, 2.95, 3.95]) rod(e, [o[0], y + h, o[2]], [p[0], y + h, p[2]], 0.05, W);
        f2(o[0], o[2], p[0], p[2], 4);
      });
    }
  }
  e.y = 0;
}
