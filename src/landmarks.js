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
  oldstate: { w: K.BRICK, o: { bay: 3.3, floor: 3.6 }, d: "#f3d9cb" },
  revere: { w: K.LIME, o: { bay: 2.6, floor: 2.8 }, d: "#7d6a5c" },
  rowes: { w: K.BRICK, o: { bay: 3.2, floor: 3.7 }, d: "#f6dccb" },
  aqua: { w: K.TRIM, o: { metric: 7 }, d: "#b7bab8" },
  aquasteel: { w: K.WHITE, o: { metric: 4 }, d: "#a9b8c2", l: K.WHITE },
  imax: { w: K.WHITE, o: { metric: 5 }, d: "#5f8296" },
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
// a pitched roof with its two gable ends; the ridge runs along a, and F turns (a, b) into a place
function pitched(e, K, F, a0, a1, b0, b1, y0, y1, roof, wall, mat, over = 0.4) {
  const c = (b0 + b1) / 2,
    p = (a, b, y) => [F(a, b)[0], y, F(a, b)[1]],
    l = (a1 - a0) / 4;
  e.tint(roof);
  for (const b of [b0 - over, b1 + over]) {
    const [A, B, C, D] = [p(a0 - over, b, y0 - over), p(a1 + over, b, y0 - over), p(a1 + over, c, y1), p(a0 - over, c, y1)];
    e.tri(A, B, C, [0, 0], [l, 0], [l, 2], K.SLATE, true);
    e.tri(A, C, D, [0, 0], [l, 2], [0, 2], K.SLATE, true);
  }
  e.tint(wall);
  for (const a of [a0, a1]) both(e, p(a, b0, y0 - 0.1), p(a, b1, y0 - 0.1), p(a, c, y1 - 0.15), mat);
}
// a triangle seen from either side
function both(e, a, b, c, m) {
  e.tri(a, b, c, [0, 0], [2, 0], [1, 2], m);
  e.tri(b, a, c, [2, 0], [0, 0], [1, 2], m);
}
// a two- or three-masted wooden ship
function ship(e, K, rod, x, z, an, L, hull) {
  const u = [Math.cos(an), Math.sin(an)],
    P = (a, b, y) => [x + u[0] * a - u[1] * b, y, z + u[1] * a + u[0] * b],
    W = (t) => L * (t < 0 ? 0.135 - 0.24 * t * t : 0.135 * Math.pow(Math.max(0, 1 - Math.pow(t * 2, 2.6)), 0.7)) + 0.06,
    Y = (t) => 2.1 + 3.4 * Math.pow(Math.abs(t), 1.8) * 2,
    n = 12;
  for (let i = 0; i < n; i++) {
    const [s, t] = [i / n - 0.5, (i + 1) / n - 0.5];
    for (const g of [1, -1]) {
      const lo = (k) => P(k * L * 0.94, g * W(k) * 0.72, -0.9),
        mid = (k, d) => P(k * L, g * (W(k) + 0.02), Y(k) - d);
      const strip = (A, B, C, D, c, m = K.WHITE) => {
        e.tint(c);
        g > 0 ? e.quad(B, A, D, C, 0, 0, 1, 1, m) : e.quad(A, B, C, D, 0, 0, 1, 1, m);
        g > 0 ? e.quad(A, B, C, D, 0, 0, 1, 1, m) : e.quad(B, A, D, C, 0, 0, 1, 1, m);
      };
      strip(lo(s), lo(t), mid(t, 1.5), mid(s, 1.5), "#2b2622");
      strip(mid(s, 1.5), mid(t, 1.5), mid(t, 0.8), mid(s, 0.8), hull);
      strip(mid(s, 0.8), mid(t, 0.8), mid(t, 0), mid(s, 0), "#3a2c22");
    }
    if (!i) {
      // the flat stern with its row of windows
      const [w, y] = [W(s), Y(s)],
        face = (w0, y0, w1, y1, c, d) => {
          e.tint(c);
          e.quad(P(s * L - d, w0, y0), P(s * L - d, -w0, y0), P(s * L - d, -w1, y1), P(s * L - d, w1, y1), 0, 0, 1, 1, K.WHITE);
          e.quad(P(s * L - d, -w0, y0), P(s * L - d, w0, y0), P(s * L - d, w1, y1), P(s * L - d, -w1, y1), 0, 0, 1, 1, K.WHITE);
        };
      face(w * 0.72, -0.9, w, y - 1.5, "#2b2622", 0);
      face(w, y - 1.5, w, y, hull, 0);
      face(w * 0.75, y - 1.25, w * 0.75, y - 0.45, "#1d2a33", 0.05);
    }
    e.tint("#a98a63");
    e.quad(P(s * L, -W(s), Y(s) - 0.9), P(s * L, W(s), Y(s) - 0.9), P(t * L, W(t), Y(t) - 0.9), P(t * L, -W(t), Y(t) - 0.9), 0, 0, 2, 1, K.WHITE, true);
  }
  e.tint("#6e5136");
  rod(e, P(L * 0.47, 0, 3.6), P(L * 0.72, 0, 6.6), 0.32, K.WHITE);
  for (const [t, h] of [
    [0.24, 21],
    [-0.12, 23],
  ]) {
    e.tint("#6e5136");
    rod(e, P(t * L, 0, 0.6), P(t * L, 0, h), 0.42, K.WHITE);
    for (const [y, w] of [
      [8.5, 5.4],
      [13.5, 4.2],
      [18, 3],
    ]) {
      e.tint("#6e5136");
      rod(e, P(t * L + 0.3, -w, y), P(t * L + 0.3, w, y), 0.2, K.WHITE);
      e.tint("#e6dcc4"); // the sail, furled along its yard
      rod(e, P(t * L + 0.35, -w * 0.9, y + 0.28), P(t * L + 0.35, w * 0.9, y + 0.28), 0.42, K.WHITE);
    }
    e.tint("#2b2622");
    for (const g of [1, -1]) for (const k of [-0.09, -0.04, 0.02]) rod(e, P((t + k) * L, g * W(t + k), Y(t + k)), P(t * L, 0, h * 0.78), 0.07, K.WHITE);
  }
  e.tint("#2b2622");
  rod(e, P(L * 0.7, 0, 6.4), P(L * 0.24, 0, 20.5), 0.07, K.WHITE);
  rod(e, P(L * 0.24, 0, 20.5), P(-L * 0.12, 0, 22.5), 0.07, K.WHITE);
  rod(e, P(-L * 0.12, 0, 20), P(-L * 0.5, 0, 5), 0.07, K.WHITE);
}
// the theater district: where each marquee hangs, which way it faces, its width, its color and the height of its blade sign
const THEATERS = [
  [827.8, -76.4, 2.1, 9, "#8a2430", 12],
  [847.4, -107.4, 2.13, 8, "#3a2f4f", 9],
  [865.4, -133.1, 2.187, 6.5, "#244a3c", 0],
  [593.6, 72, 0.069, 8, "#2b2f3a", 0],
  [609.2, 147.7, 0.125, 7.5, "#7a2f2a", 0],
  [626.7, 253.8, -1.374, 8, "#3b3330", 0],
  [592.2, 296.6, 1.781, 7.5, "#244a6b", 6],
];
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
  } else if (name === "oldstate") {
    at(8.4);
    const F = (a, b) => [1236.65 + 0.9983 * a + 0.0575 * b, -636.8 - 0.0575 * a + 0.9983 * b],
      R = (a0, a1, b0, b1) => LEFT([F(a0, b0), F(a1, b0), F(a1, b1), F(a0, b1)]),
      brick = "#c2735e",
      m5 = { metric: 5 };
    pitched(e, K, F, -16.5, 16.5, -6.05, 6.05, 10.8, 16.2, "#8b8f96", brick, K.BLANK, 0.3);
    e.tint("#f6f3ea").prism(R(-16.8, 16.8, -6.35, 6.35), 10.4, 10.9, K.WHITE, K.WHITE, plain);
    for (const s of [-1, 1]) {
      // stepped gables with a white cap on every step
      for (let i = 0; i < 4; i++) {
        const w = 6.3 - i * 1.45,
          y = 12.2 + i * 1.45;
        e.tint(brick).prism(R(s * 16.35 - 0.3, s * 16.35 + 0.3, -w, w), 10.6, y, K.BLANK, null, m5);
        e.tint("#f6f3ea").prism(R(s * 16.35 - 0.42, s * 16.35 + 0.42, -w - 0.1, w + 0.1), y, y + 0.22, K.WHITE, K.WHITE, plain);
      }
    }
    // a gilded lion and a silver unicorn, rearing on the corners
    for (const [b, c] of [
      [-5.3, "#d9a93a"],
      [5.3, "#dfe5ea"],
    ]) {
      e.tint(c);
      const g = -Math.sign(b),
        v = (k, y) => [F(16.35, b + g * k)[0], y, F(16.35, b + g * k)[1]];
      rod(e, v(0.1, 12.6), v(0.55, 14.1), 0.62, K.WHITE);
      rod(e, v(0.6, 14), v(1.05, 14.5), 0.5, K.WHITE);
      rod(e, v(0.5, 13.7), v(1.3, 13.8), 0.2, K.WHITE);
      rod(e, v(0, 12.7), v(-0.7, 13.6), 0.16, K.WHITE);
      if (b > 0) rod(e, v(1.05, 14.6), v(1.35, 15.3), 0.1, K.WHITE);
    }
    // the balcony where the Declaration was read, and the clock above it
    e.tint("#f6f3ea");
    e.prism(R(16.5, 18.3, -1.9, 1.9), 3.7, 4, K.WHITE, K.WHITE, plain);
    for (let b = -1.8; b <= 1.81; b += 0.4) rod(e, [F(18.2, b)[0], 4, F(18.2, b)[1]], [F(18.2, b)[0], 5, F(18.2, b)[1]], 0.09, K.WHITE);
    e.prism(R(18.1, 18.3, -1.9, 1.9), 4.95, 5.1, K.WHITE, K.WHITE, plain);
    e.tint("#2d2c31").prism(R(16.45, 16.6, -0.75, 0.75), 4, 6.9, K.WHITE, null, plain);
    e.tint("#ffffff");
    const c = F(16.72, 0);
    sign(e, c[0], 12.6, c[1], 2.7, 2.7, 0.9983, -0.0575, 0, K);
    // the white tower in three stages
    e.tint("#f6f3ea");
    e.prism(R(-2.9, 2.9, -2.9, 2.9), 13, 19.4, K.WHITE, K.WHITE, plain);
    e.prism(R(-3.2, 3.2, -3.2, 3.2), 19.2, 19.8, K.WHITE, K.WHITE, plain);
    e.prism(R(-2.1, 2.1, -2.1, 2.1), 19.8, 24.6, K.WHITE, K.WHITE, plain);
    e.prism(R(-2.4, 2.4, -2.4, 2.4), 24.4, 24.9, K.WHITE, K.WHITE, plain);
    const o = F(0, 0);
    e.prism(e.ring(...o, 1.35, 8, 0.4), 24.9, 28.4, K.WHITE, K.WHITE, plain);
    e.prism(e.ring(...o, 1.6, 8, 0.4), 28.2, 28.6, K.WHITE, K.WHITE, plain);
    e.tint("#8b8f96").dome(e.ring(...o, 1.4, 12), 28.6, 1.5, K.SLATE, 5);
    e.tint("#2d2c31");
    for (const [r, y0, y1] of [
      [2.93, 15.3, 18.2],
      [2.13, 20.8, 23.6],
    ]) {
      e.prism(R(-r, r, -0.65, 0.65), y0, y1, K.WHITE, null, plain);
      e.prism(R(-0.65, 0.65, -r, r), y0, y1, K.WHITE, null, plain);
    }
    e.tint("#d9a93a");
    rod(e, [o[0], 30, o[1]], [o[0], 33, o[1]], 0.14, K.WHITE);
    rod(e, [o[0] - 0.8, 32.2, o[1]], [o[0] + 0.8, 32.2, o[1]], 0.12, K.WHITE);
  } else if (name === "revere") {
    at(7.4);
    // the narrow front looks at North Square; the ridge runs along the street
    const c = [1547.8, -1192.3],
      u = [0.383, -0.924],
      F = (a, b) => [c[0] + u[0] * a - u[1] * b, c[1] + u[1] * a + u[0] * b],
      R = (a0, a1, b0, b1) => LEFT([F(a0, b0), F(a1, b0), F(a1, b1), F(a0, b1)]);
    pitched(e, K, F, -5.3, 5.3, -5.2, 4.5, 5.6, 9.8, "#a89c90", "#7d6a5c", K.WHITE, 0.5);
    e.tint("#7d6a5c").prism(R(-5.3, 5.3, 4, 5), 2.7, 5.5, K.WHITE, K.WHITE, plain); // the upper floor hangs over
    e.tint("#c2735e").prism(R(-0.7, 0.7, -1.4, 0.2), 7, 11.8, K.BLANK, K.TRIM, { metric: 5 });
    e.tint("#2d2c31");
    for (const a of [-3.4, 0, 3.4]) e.prism(R(a - 0.55, a + 0.55, 4.9, 5.06), 3.4, 4.9, K.WHITE, null, plain);
  } else if (name === "rowes") {
    at(3.1);
    const z0 = -395,
      z1 = -381,
      zc = -388,
      x0 = 1806.6,
      x1 = 1842.4,
      N = 14;
    e.tint("#efe6d6");
    const arc = (i) => [zc - 7 * Math.cos((i / N) * Math.PI), 11 + 7 * Math.sin((i / N) * Math.PI)];
    for (let i = 0; i < N; i++) {
      const [a, b] = [arc(i), arc(i + 1)];
      // the vault, seen from below
      e.quad([x0, a[1], a[0]], [x1, a[1], a[0]], [x1, b[1], b[0]], [x0, b[1], b[0]], 0, 0, 8, 1, K.TRIM);
      e.quad([x1, a[1], a[0]], [x0, a[1], a[0]], [x0, b[1], b[0]], [x1, b[1], b[0]], 0, 0, 8, 1, K.TRIM);
      for (const x of [x0, x1]) {
        e.quad([x, a[1], a[0]], [x, b[1], b[0]], [x, 19, b[0]], [x, 19, a[0]], 0, 0, 0.3, 1, K.TRIM);
        e.quad([x, b[1], b[0]], [x, a[1], a[0]], [x, 19, a[0]], [x, 19, b[0]], 0, 0, 0.3, 1, K.TRIM);
      }
    }
    for (const x of [x0 + 0.6, x1 - 0.6]) {
      for (const z of [z0 - 1.15, z1 + 1.15]) e.box(x + (x < 1820 ? 0.9 : -0.9), 0, z, 4.4, 19, 2.8, K.TRIM);
      e.box(x, 17.9, zc, 2.8, 1.8, 19.4, K.TRIM);
    }
    // lanterns in the passage, the rotunda and its dome on the roof
    e.tint("#fff1c4");
    for (const x of [1816, 1825, 1834]) e.box(x, 15, zc, 0.8, 1.3, 0.8, K.WHITE);
    e.tint("#f3ead9");
    const o = [1824.5, zc];
    e.prism(e.ring(...o, 9.2, 24), 26.3, 28, K.TRIM, K.TRIM, plain);
    e.prism(e.ring(...o, 7, 24), 28, 34, K.ARCHG, K.TRIM, { bay: 3, floor: 6 });
    e.prism(e.ring(...o, 7.7, 24), 34, 35, K.TRIM, K.TRIM, plain);
    e.tint("#93a39a").dome(e.ring(...o, 7.2, 24), 35, 6, K.WHITE, 8);
    e.tint("#f3ead9").prism(e.ring(...o, 1.2, 10), 40.7, 43, K.TRIM, K.TRIM, plain);
    e.cone(e.ring(...o, 1.4, 10), 43, 45, K.GOLD);
  } else if (name === "aquarium") {
    at(3.4);
    // folded steel roof over the entrance, and a blue wave of flags along the plaza
    e.tint("#c3ced6");
    const J = [
        [1840.2, -687.8],
        [1870.3, -682.7],
        [1875.8, -686],
        [1854.9, -697.3],
        [1845.6, -696.1],
      ],
      top = [1862, 19, -690];
    J.forEach((a, i) => {
      const b = J[(i + 1) % J.length];
      both(e, [a[0], 11.9, a[1]], [b[0], 11.9, b[1]], top, K.WHITE);
    });
    const G = [
      [1898.4, -693.5],
      [1901.1, -679.6],
      [1882.9, -679],
      [1875.1, -690.4],
    ];
    G.forEach((a, i) => {
      const b = G[(i + 1) % 4];
      both(e, [a[0], 5.9, a[1]], [b[0], 5.9, b[1]], [1896, 13, -686], K.WHITE);
    });
    const I = LEFT([
      [1818.2, -647.1],
      [1818.2, -657.7],
      [1844.1, -661.3],
      [1856.3, -657.2],
      [1857.7, -650.3],
      [1855.2, -649.7],
      [1857, -635.9],
      [1840.1, -630.5],
      [1839.6, -632.8],
      [1823.1, -629.3],
    ]);
    // the theater: a glass lobby and bands of blue panels, lighter towards the top
    e.y = 4.5;
    e.tint("#ffffff").prism(e.scale(I, 1.012), 0, 4.6, K.GLASS, null, { bay: 3, floor: 4.6 });
    ["#4d7c94", "#6d9db0", "#93bcc8", "#c2dbe0"].forEach((c, i) =>
      e.tint(c).prism(e.scale(I, 1.012 + i * 0.004), 5.2 + i * 4.1, 8.9 + i * 4.1, K.WHITE, K.WHITE, plain),
    );
    e.y = 3.4;
    for (let i = 0; i < 7; i++) {
      const x = 1836 + i * 7,
        z = -668 + Math.sin(i) * 1.5;
      e.tint("#7f8a90");
      rod(e, [x, 0, z], [x, 8, z], 0.16, K.WHITE);
      e.tint(["#1f6fa5", "#2f9bb8", "#6fc2cf"][i % 3]).box(x + 0.75, 4.4, z, 1.4, 3.4, 0.06, K.WHITE);
      p2(x, z, 0.2);
    }
  } else if (name === "milk") {
    at(1.6);
    const o = [1835, 148.7],
      r = (k) => e.ring(...o, k, 24);
    e.tint("#f7f5ee");
    e.prism(r(3.1), 0, 6.6, K.WHITE, null, plain);
    e.frustum(r(3.1), r(2.6), 6.6, 7.6, K.WHITE);
    e.frustum(r(2.6), r(1.35), 7.6, 9.6, K.WHITE);
    e.prism(r(1.35), 9.6, 10.9, K.WHITE, null, plain);
    e.prism(r(1.65), 10.9, 11.5, K.WHITE, K.WHITE, plain);
    e.tint("#b3282d");
    e.prism(r(3.14), 4.2, 5.5, K.WHITE, null, plain);
    e.prism(r(1.5), 11.5, 12.1, K.WHITE, K.WHITE, plain);
    e.tint("#2d2c31"); // the hatch where the snacks come out
    const h = (a, k, y) => [o[0] + Math.cos(a) * k, y, o[1] + Math.sin(a) * k];
    for (const a of [1.2, 2.7, 4.3]) {
      e.tint("#2d2c31");
      e.quad(h(a + 0.32, 3.12, 1.1), h(a - 0.32, 3.12, 1.1), h(a - 0.32, 3.12, 2.7), h(a + 0.32, 3.12, 2.7), 0, 0, 1, 1, K.WHITE);
      e.tint("#b3282d");
      e.quad(h(a + 0.4, 4.1, 2.6), h(a - 0.4, 4.1, 2.6), h(a - 0.4, 3.1, 3.2), h(a + 0.4, 3.1, 3.2), 0, 0, 1, 1, K.WHITE, true);
    }
    p2(...o, 3.2);
  } else if (name === "teaships") {
    at(0);
    ship(e, K, rod, 1734.5, 44, 1.96, 25, "#c9a24a");
    ship(e, K, rod, 1785.5, 60, -1.18, 23, "#7d2f2a");
  } else if (name === "gate") {
    const c = [1066.7, 196.9],
      u = [-0.302, 0.953], // across the path
      n = [0.953, 0.302],
      F = (a, b) => [c[0] + u[0] * a + n[0] * b, c[1] + u[1] * a + n[1] * b],
      R = (a0, a1, b0, b1) => LEFT([F(a0, b0), F(a1, b0), F(a1, b1), F(a0, b1)]);
    at(q(...c));
    const eave = (a0, a1, y, d) => {
      // a green tiled roof whose corners sweep up
      const m = 6,
        pt = (i, s, k) => {
          const t = i / m,
            a = a0 + (a1 - a0) * t,
            up = Math.pow(Math.abs(t * 2 - 1), 3) * 0.7;
          return s ? [F(a, s * d)[0], y + up, F(a, s * d)[1]] : [F(a, 0)[0], y + 1.25 + up * 0.8, F(a, 0)[1]];
        };
      for (let i = 0; i < m; i++)
        for (const s of [-1, 1]) {
          e.tint("#2f7a58");
          e.quad(pt(i, s), pt(i + 1, s), pt(i + 1, 0), pt(i, 0), 0, 0, 1, 1, K.TILE, true);
          e.tint("#c8963a");
          const [A, B] = [pt(i, s), pt(i + 1, s)];
          rod(e, A, B, 0.16, K.WHITE);
        }
      e.tint("#c8963a");
      for (let i = 0; i < m; i++) rod(e, pt(i, 0), pt(i + 1, 0), 0.22, K.WHITE);
    };
    for (const a of [-7.2, -3.6, 3.6, 7.2]) {
      const x = F(a, 0);
      e.tint("#d8d3c8").prism(R(a - 0.6, a + 0.6, -0.6, 0.6), -0.3, 0.9, K.TRIM, K.TRIM, plain);
      e.tint("#b7b2a6").prism(R(a - 0.36, a + 0.36, -0.36, 0.36), 0.9, Math.abs(a) < 5 ? 8.6 : 6.4, K.TRIM, null, plain);
      p2(...x, 0.75);
    }
    for (const [a0, a1, y] of [
      [-3.6, 3.6, 6.2],
      [-7.2, -3.6, 4.6],
      [3.6, 7.2, 4.6],
    ]) {
      e.tint("#a8322b").prism(R(a0, a1, -0.28, 0.28), y, y + 0.45, K.WHITE, K.WHITE, plain);
      e.tint("#1f5e4a").prism(R(a0 + 0.3, a1 - 0.3, -0.2, 0.2), y + 0.45, y + 1.4, K.WHITE, null, plain);
      e.tint("#d9a93a").prism(R((a0 + a1) / 2 - 1, (a0 + a1) / 2 + 1, -0.26, 0.26), y + 0.6, y + 1.25, K.WHITE, null, plain);
      e.tint("#a8322b").prism(R(a0, a1, -0.28, 0.28), y + 1.4, y + 1.8, K.WHITE, K.WHITE, plain);
    }
    eave(-4.7, 4.7, 8.5, 1.7);
    eave(-8.4, -3.9, 6.4, 1.4);
    eave(3.9, 8.4, 6.4, 1.4);
    // the stone lions
    e.tint("#cfcac0");
    for (const a of [-5.4, 5.4])
      for (const s of [-1, 1]) {
        const v = (b, y) => [F(a, s * (2.2 + b))[0], y, F(a, s * (2.2 + b))[1]];
        e.prism(R(a - 0.45, a + 0.45, s * 2.2 - 0.7, s * 2.2 + 0.7), -0.3, 0.8, K.TRIM, K.TRIM, plain);
        rod(e, v(-0.35, 1), v(0.25, 1.7), 0.62, K.TRIM);
        rod(e, v(0.3, 0.8), v(0.3, 1.6), 0.4, K.TRIM);
        rod(e, v(0.15, 1.85), v(0.65, 1.95), 0.66, K.TRIM);
        p2(F(a, s * 2.2)[0], F(a, s * 2.2)[1], 0.7);
      }
  } else if (name === "pool") {
    const u = [-0.67, 0.7423],
      F = (a, b) => [-905 + u[0] * a - u[1] * b, 905 + u[1] * a + u[0] * b],
      R = (a0, a1, b0, b1) => LEFT([F(a0, b0), F(a1, b0), F(a1, b1), F(a0, b1)]);
    let top = -9;
    for (let a = -30; a <= 150; a += 10) for (const b of [-12.6, 0, 12.6]) top = Math.max(top, q(...F(a, b)));
    at(top);
    e.tint("#8f8b82");
    for (const r of [R(-30, 150, -12.6, -11.4), R(-30, 150, 11.4, 12.6), R(-30, -28.8, -11.4, 11.4), R(148.8, 150, -11.4, 11.4)])
      e.prism(r, -1.4, 0.48, K.TRIM, K.TRIM, plain);
    e.tint("#27475a");
    for (let a = -28.8; a < 148; a += 29.6) e.flat(R(a, a + 29.6, -11.4, 11.4), 0.36, K.WHITE);
    const C = [F(-30, -12.6), F(150, -12.6), F(150, 12.6), F(-30, 12.6)];
    C.forEach((a, i) => f2(...a, ...C[(i + 1) % 4], 1.3));
  } else if (name === "theaters") {
    for (const [x, z, a, w, c, blade] of THEATERS) {
      // a marquee over the sidewalk, edged with bulbs; the name board hangs on its front
      const n = [Math.sin(a), -Math.cos(a)],
        u = [-n[1], n[0]],
        F = (s, d) => [x + u[0] * s + n[0] * d, z + u[1] * s + n[1] * d],
        R = (s0, s1, d0, d1) => LEFT([F(s0, d0), F(s1, d0), F(s1, d1), F(s0, d1)]),
        h = w / 2;
      at(q(...F(0, 1.5)));
      e.tint(c).prism(R(-h, h, -0.1, 2.4), 3.35, 5.1, K.WHITE, K.WHITE, plain);
      e.tint("#e8c987").prism(R(-h - 0.08, h + 0.08, -0.1, 2.48), 5.1, 5.24, K.WHITE, K.WHITE, plain);
      e.tint("#ffffff");
      const m = 0.006,
        bulbs = (A, B, y0, y1, k) => e.quad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], 0.5 - m, m, m, k * 0.5, K.SIGN);
      // rows of lights to both sides of the name, round the corners and under the roof
      for (const g of [-1, 1]) {
        const t = [F(g * 2.7, 2.44), F(g * (h - 0.1), 2.44)];
        if (h > 3.2) bulbs(...(g > 0 ? t : t.reverse()), 3.6, 4.9, 0.9);
        const r = [F(g * (h + 0.04), 2.3), F(g * (h + 0.04), 0.1)];
        bulbs(...(g > 0 ? r : r.reverse()), 3.6, 4.9, 0.9);
      }
      const [A, B, C, D] = [F(-h + 0.2, 0.1), F(h - 0.2, 0.1), F(h - 0.2, 2.2), F(-h + 0.2, 2.2)];
      e.quad([A[0], 3.33, A[1]], [B[0], 3.33, B[1]], [C[0], 3.33, C[1]], [D[0], 3.33, D[1]], 0.5 - m, m, m, 0.45, K.SIGN);
      if (blade) {
        e.tint(c).prism(R(-0.35, 0.35, 0.3, 2), 6, 6 + blade, K.WHITE, K.WHITE, plain);
        e.tint("#e8c987").prism(R(-0.42, 0.42, 1.9, 2.2), 5.8, 6.3 + blade, K.WHITE, K.WHITE, plain);
        e.tint("#ffffff");
        for (let y = 6.4; y + 1.3 < 6 + blade; y += 1.45)
          for (const g of [-1, 1]) {
            const r = [F(g * 0.38, 1.75), F(g * 0.38, 0.45)];
            bulbs(...(g > 0 ? r : r.reverse()), y, y + 1.3, 0.9);
          }
      }
    }
  } else if (name === "mit") {
    at(2.1);
    const u = [0.912, -0.409],
      n = [0.409, 0.912],
      F = (a, b) => [-1609 + u[0] * a + n[0] * b, -750 + u[1] * a + n[1] * b],
      R = (a0, a1, b0, b1) => LEFT([F(a0, b0), F(a1, b0), F(a1, b1), F(a0, b1)]);
    e.tint("#f1ece0");
    for (let i = 0; i < 5; i++) e.prism(R(-23, 23, 31, 41.5 - i * 0.9), -0.8, 0.3 + i * 0.3, K.TRIM, K.TRIM, plain);
    for (let i = 0; i < 10; i++) {
      const [x, z] = F(-20.2 + i * 4.49, 35.4);
      e.prism(e.ring(x, z, 1.25, 10), 1.5, 2.1, K.TRIM, K.TRIM, plain);
      e.frustum(e.ring(x, z, 0.95, 14), e.ring(x, z, 0.8, 14), 2.1, 15.8, K.TRIM);
      e.prism(e.ring(x, z, 1.25, 10), 15.8, 16.6, K.TRIM, K.TRIM, plain);
      p2(x, z, 1.1);
    }
    e.prism(R(-22.4, 22.4, 31, 36.8), 16.6, 21, K.TRIM, K.TRIM, plain);
    e.prism(R(-22.9, 22.9, 31, 37.3), 20.2, 20.9, K.TRIM, K.TRIM, plain);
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
