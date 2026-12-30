// Cars, vans, trucks and buses, lofted from a few measurements. +x is forward, y up, wheels on y = 0.
// Vertices painted pure white take the colour of the individual car; everything else keeps its own paint.
import * as THREE from 'three';
const C = (c) => new THREE.Color(c);
const WHITE = '#ffffff', GLASS = '#10171d', BLACK = '#121315', TRIM = '#25282c', CHROME = '#a9afb5';

class Mesher {
  p = []; n = []; c = [];
  geo(g, color, pos = [0, 0, 0], rot = [0, 0, 0], sc = [1, 1, 1]) {
    g = g.index ? g.toNonIndexed() : g;
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(...sc)));
    const k = C(color), P = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < P.count; i++) this.p.push(P.getX(i), P.getY(i), P.getZ(i)), this.n.push(N.getX(i), N.getY(i), N.getZ(i)), this.c.push(k.r, k.g, k.b);
    return this;
  }
  box(w, h, d, color, pos, rot) { return this.geo(new THREE.BoxGeometry(w, h, d), color, pos, rot); }
  // a skin over rows of points; paint(i, j) gives the colour of the cell between rows i and columns j; null = hole
  loft(rows, paint, crease = false) {
    const R = rows.length, K = rows[0].length, pos = rows.flat(2), idx = [], cells = [];
    for (let i = 0; i < R - 1; i++) for (let j = 0; j < K - 1; j++) {
      const c = paint(i, j); if (!c) continue;
      const a = i * K + j, b = a + 1, d = a + K, e = d + 1; idx.push(a, d, e, a, e, b); cells.push(c, c);
    }
    let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    if (crease) g = g.toNonIndexed(); g.computeVertexNormals(); if (!crease) g = g.toNonIndexed();
    const P = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < P.count; i++) { const k = C(cells[(i / 3) | 0]); this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.c.push(k.r, k.g, k.b); }
    return this;
  }
  done() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(Int8Array.from(this.n, (v) => Math.round(v * 127)), 3, true));
    g.setAttribute('color', new THREE.BufferAttribute(Uint8Array.from(this.c, (v) => Math.round(v * 255)), 3, true));
    return g;
  }
}
const lerp = (a, b, t) => a + (b - a) * t;
// smooth curve through [x, y] pairs
function curve(k) {
  return (x) => {
    if (x <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) if (x <= k[i][0]) { let t = (x - k[i - 1][0]) / (k[i][0] - k[i - 1][0]); t = t * t * (3 - 2 * t); return lerp(k[i - 1][1], k[i][1], t); }
    return k.at(-1)[1];
  };
}
const SPEC = {
  // L length, W width, H height, belt = window sill, axles, r = tyre radius, deck = hood/boot line, gh = greenhouse [rear foot, rear top, front top, front foot]
  sedan: { L: 4.75, W: 1.84, H: 1.45, belt: 0.93, ax: [-1.42, 1.42], r: 0.335, deck: [[-2.37, 0.86], [-1.5, 0.95], [-0.8, 0.95], [0.9, 0.95], [1.35, 0.9], [2.1, 0.76], [2.37, 0.62]], gh: [-1.92, -0.95, 0.12, 1.12], pil: [-0.42] },
  hatch: { L: 4.15, W: 1.77, H: 1.5, belt: 0.96, ax: [-1.27, 1.3], r: 0.32, deck: [[-2.07, 0.9], [-1.7, 0.98], [0.8, 0.96], [1.3, 0.91], [1.85, 0.78], [2.07, 0.62]], gh: [-2.0, -1.5, 0.1, 1.05], pil: [-0.4] },
  suv: { L: 4.72, W: 1.92, H: 1.74, belt: 1.08, ax: [-1.4, 1.42], r: 0.375, sill: 0.34, deck: [[-2.36, 1.0], [-2.0, 1.1], [0.9, 1.08], [1.4, 1.05], [2.1, 0.96], [2.36, 0.78]], gh: [-2.25, -1.95, 0.16, 1.0], pil: [-0.38, -1.36], rack: 1, clad: 1 },
  pickup: { L: 5.6, W: 1.98, H: 1.88, belt: 1.12, ax: [-1.75, 1.75], r: 0.4, sill: 0.42, deck: [[-2.8, 1.12], [-0.95, 1.13], [0.2, 1.12], [1.5, 1.14], [2.5, 1.06], [2.8, 0.86]], gh: [-0.95, -0.78, 0.55, 1.3], pil: [-0.05], bed: 1 },
  van: { L: 5.9, W: 2.0, H: 2.55, belt: 1.32, ax: [-1.85, 1.95], r: 0.36, deck: [[-2.95, 1.2], [1.6, 1.24], [2.15, 1.18], [2.75, 0.94], [2.95, 0.7]], gh: [-2.9, -2.82, 1.0, 2.1], pil: [0.55], cargo: 1 },
};
export function car(kind, far = false) {
  if (kind == 'truck') return truck(far);
  if (kind == 'bus') return bus(far);
  const taxi = kind == 'taxi', police = kind == 'police', s = SPEC[taxi ? 'sedan' : police ? 'suv' : kind], m = new Mesher(), X = s.L / 2, W = s.W / 2, deck = curve(s.deck), sill = s.sill ?? 0.26, R = s.r + 0.075;
  if (far) {
    m.box(s.L - 0.1, s.belt - 0.32, s.W - 0.08, WHITE, [0, (s.belt + 0.32) / 2, 0]);
    const gl = s.gh[3] - s.gh[0], gx = (s.gh[3] + s.gh[0]) / 2;
    m.box(gl * 0.82, s.H - s.belt, s.W - 0.36, s.cargo ? WHITE : GLASS, [gx, (s.H + s.belt) / 2 - 0.03, 0]);
    if (!s.cargo) m.box(gl * 0.6, 0.05, s.W - 0.4, WHITE, [gx - 0.1, s.H - 0.02, 0]);
    for (const a of s.ax) m.box(s.r * 1.8, s.r * 1.8, s.W, BLACK, [a, s.r * 0.95, 0]);
    if (taxi) m.box(0.22, 0.14, 0.5, '#f6e27a', [-0.4, s.H + 0.06, 0]);
    return m.done();
  }
  // ---- lower body: stations run nose to tail, denser around the wheel arches
  const xs = new Set([-X, -X + 0.05, -X + 0.16, X - 0.16, X - 0.05, X]);
  for (const a of s.ax) for (const t of [-1, -0.92, -0.7, -0.38, 0, 0.38, 0.7, 0.92, 1]) xs.add(+(a + R * t).toFixed(3));
  for (let x = -X + 0.4; x < X - 0.3; x += 0.42) if (s.ax.every((a) => Math.abs(x - a) > R + 0.12)) xs.add(+x.toFixed(3));
  const st = [...xs].sort((a, b) => a - b), wide = (x) => W * (1 - 0.2 * Math.pow(Math.abs(x) / X, 7) - 0.03 * Math.pow(Math.abs(x) / X, 2));
  const rows = st.map((x) => {
    const e = Math.max(0, Math.abs(x) - (X - 0.16)) / 0.16, w = wide(x) * (1 - 0.06 * e * e), d = deck(x) - 0.05 * e * e;
    let y0 = sill + 0.1 * e * e;
    for (const a of s.ax) { const t = Math.abs(x - a); if (t < R) y0 = Math.max(y0, s.r + Math.sqrt(R * R - t * t)); }
    y0 = Math.min(y0, d - 0.14);
    const ym = Math.max(y0 + 0.02, lerp(y0, d, 0.5)), prof = [[y0, w * 0.965], [Math.min(ym, d - 0.13), w], [d - 0.12, w * 0.985], [d - 0.035, w * 0.94], [d, w * 0.84], [d + 0.025, w * 0.4], [d + 0.03, 0]];
    return [...prof.map(([y, z]) => [x, y, z]), ...prof.slice(0, -1).reverse().map(([y, z]) => [x, y, -z])];
  });
  m.loft(rows, (i, j) => (s.clad && (j == 0 || j == 11) ? TRIM : s.bed && st[i] < s.gh[0] - 0.05 && st[i] > -X + 0.1 && j > 4 && j < 7 ? '#1b1d20' : WHITE));
  for (const i of [0, rows.length - 1]) { // nose and tail
    const r = rows[i], c = [r[0][0] + (i ? 0.03 : -0.03), (r[0][1] + r[6][1]) / 2, 0], f = i ? 1 : -1, tri = [];
    for (let j = 0; j < r.length; j++) { const a = r[j], b = r[(j + 1) % r.length]; tri.push(...c, ...(f > 0 ? [...b, ...a] : [...a, ...b])); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(tri, 3)); g.computeVertexNormals(); m.geo(g, WHITE);
  }
  m.box(s.L - 0.5, 0.2, s.W - 0.34, BLACK, [0, sill + 0.03, 0]);
  // ---- greenhouse
  const [ra, rt, ft, fa] = s.gh, H = s.H, bw = W * 0.9, tw = W * (s.cargo ? 0.86 : 0.7), top = (x) => (x < rt ? lerp(deck(ra) - 0.02, H, ease((x - ra) / (rt - ra))) : x > ft ? lerp(H, deck(fa) - 0.02, ease2((x - ft) / (fa - ft))) : H + 0.012 - 0.03 * ((x - (rt + ft) / 2) / (ft - rt)) ** 2);
  const pw = 0.045, gx = [...new Set([ra, lerp(ra, rt, 0.35), lerp(ra, rt, 0.7), rt, rt + 0.1, ...s.pil.flatMap((p) => [p - pw, p + pw]), ft - 0.02, ft + 0.06, lerp(ft, fa, 0.35), lerp(ft, fa, 0.7), fa])].sort((a, b) => a - b);
  const G = gx.map((x) => {
    const y1 = top(x), y0 = Math.min(deck(x) - 0.03, y1), t = Math.min(1, Math.max(0, (y1 - y0) / (H - s.belt))), w0 = bw, w1 = lerp(bw, tw, t);
    const pr = [[y0, w0], [lerp(y0, y1, 0.06), w0], [lerp(y0, y1, 0.86), lerp(w0, w1, 0.86)], [y1 - 0.02 * t, w1 * 0.97], [y1, w1 * 0.86], [y1 + 0.015 * t, 0]];
    return [...pr.map(([y, z]) => [x, y, z]), ...pr.slice(0, -1).reverse().map(([y, z]) => [x, y, -z])];
  });
  m.loft(G, (i, j) => {
    const a = gx[i], b = gx[i + 1], k = Math.min(j, 9 - j), end = b <= rt + 0.001 || a >= ft + 0.05, mid = (a + b) / 2;
    if (s.cargo && mid < s.pil[0]) return WHITE;
    if (end) return k == 3 || k == 4 || (k == 2 && s.cargo) ? GLASS : k == 1 ? (a >= ft && mid < lerp(ft, fa, 0.75) ? GLASS : b <= rt && mid > lerp(ra, rt, 0.3) && !s.bed ? GLASS : WHITE) : WHITE;
    if (k >= 2) return WHITE;
    if (s.pil.some((p) => Math.abs(mid - p) < pw) || mid > ft - 0.03 || mid < rt + 0.1) return WHITE;
    return k == 1 ? GLASS : TRIM;
  }, true);
  // ---- fittings on both sides
  const nose = X - 0.04, hy = Math.min(deck(X - 0.12) - 0.1, s.belt - 0.2), ty = s.belt - 0.13;
  for (const S of [1, -1]) {
    m.box(0.1, 0.12, 0.42, '#fff6dc', [nose - 0.02, hy, S * (W - 0.36)], [0, S * -0.22, 0]).box(0.3, 0.1, 0.04, '#fff6dc', [nose - 0.2, hy, S * (wide(nose - 0.2) - 0.005)], [0, S * 0.16, 0]);
    if (s.cargo) m.box(0.05, 0.5, 0.14, '#b01212', [-X + 0.0, ty - 0.05, S * (W - 0.3)]);
    else m.box(0.08, 0.13, 0.4, '#b01212', [-X + 0.03, ty, S * (W - 0.36)], [0, S * 0.18, 0]).box(0.22, 0.1, 0.04, '#8e0f0f', [-X + 0.16, ty, S * (wide(-X + 0.16) - 0.006)], [0, S * -0.2, 0]);
    m.geo(new THREE.SphereGeometry(0.1, 8, 6), taxi || police ? TRIM : WHITE, [fa - 0.34, s.belt + 0.1, S * (W + 0.08)], [0, 0, 0], [0.7, 0.75, 0.95]).box(0.04, 0.03, 0.14, TRIM, [fa - 0.34, s.belt + 0.05, S * (W - 0.02)]);
    for (const p of [...s.pil, s.cargo ? null : ft - 0.02].filter((v) => v != null)) if (Math.abs(p - s.ax[0]) > R) m.box(0.012, s.belt - sill - 0.16, 0.012, '#2a2d31', [p, (s.belt + sill) / 2, S * (wide(p) - 0.001)]);
    for (const p of s.pil) m.box(0.17, 0.03, 0.03, s.clad ? TRIM : CHROME, [p + 0.17, s.belt - 0.13, S * (W + 0.004)]);
    if (s.rack) m.box(1.9, 0.035, 0.035, TRIM, [-0.85, H + 0.045, S * tw * 0.92]);
    for (const a of s.ax) wheel(m, a, S * (W - 0.125), s.r, S);
  }
  for (const a of s.ax) m.geo(new THREE.CylinderGeometry(R - 0.01, R - 0.01, s.W - 0.36, 14, 1, false), '#08090a', [a, s.r, 0], [Math.PI / 2, 0, 0]);
  m.box(0.05, 0.2, s.W * 0.5, '#0d0f11', [nose + 0.035, hy - 0.17, 0]).box(0.03, 0.03, s.W * 0.42, CHROME, [nose + 0.055, hy - 0.05, 0]);
  m.box(0.02, 0.14, 0.32, '#e9ecef', [-X - 0.03, s.belt - 0.34, 0]).box(0.06, 0.12, s.W * 0.78, TRIM, [-X + 0.0, sill + 0.14, 0]).box(0.06, 0.1, s.W * 0.78, TRIM, [X - 0.02, sill + 0.13, 0]);
  if (s.cargo) m.box(0.012, 1.5, 0.012, '#6d7278', [-X - 0.012, 1.45, 0]);
  if (taxi) { m.box(0.26, 0.17, 0.56, '#f8df62', [-0.42, H + 0.09, 0]).box(0.3, 0.03, 0.6, TRIM, [-0.42, H + 0.015, 0]);
    for (const S of [1, -1]) for (let i = 0; i < 14; i++) m.box(0.11, 0.055, 0.01, i % 2 ? '#1a1a1a' : '#f4c534', [-0.95 + i * 0.115, s.belt - 0.24, S * (W + 0.004)]); }
  if (police) { m.box(0.34, 0.11, 1.2, '#1b1f25', [-0.2, H + 0.08, 0]).box(0.2, 0.12, 0.4, '#3a6cff', [-0.2, H + 0.09, 0.42]).box(0.2, 0.12, 0.4, '#ff3636', [-0.2, H + 0.09, -0.42]);
    for (const S of [1, -1]) m.box(2.7, 0.16, 0.012, '#1c4d8f', [-0.05, 0.86, S * (W + 0.002)]).box(2.7, 0.03, 0.014, '#e0b23a', [-0.05, 0.965, S * (W + 0.002)]); }
  return m.done();
}
const ease = (t) => { t = Math.min(1, Math.max(0, t)); return Math.pow(t, 0.8); }, ease2 = (t) => { t = Math.min(1, Math.max(0, t)); return Math.pow(t, 1.18); };
function wheel(m, x, z, r, S, w = 0.215) {
  m.geo(new THREE.CylinderGeometry(r, r, w, 20), '#17181a', [x, r, z], [Math.PI / 2, 0, 0]);
  m.geo(new THREE.CylinderGeometry(r * 0.68, r * 0.68, 0.02, 16), '#33363a', [x, r, z + S * (w / 2)], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283; m.box(r * 0.62, r * 0.13, 0.02, '#b4b9be', [x + Math.cos(a) * r * 0.33, r + Math.sin(a) * r * 0.33, z + S * (w / 2 + 0.012)], [0, 0, a]); }
  m.geo(new THREE.TorusGeometry(r * 0.67, r * 0.045, 4, 18), '#b4b9be', [x, r, z + S * (w / 2 + 0.008)]);
}
function truck(far) {
  const m = new Mesher(), W = 1.12;
  if (far) return m.box(4.9, 2.4, 2.24, '#eef0f0', [-1.15, 2.05, 0]).box(1.7, 1.75, 2.0, WHITE, [2.4, 1.5, 0]).box(6.8, 0.3, 2, BLACK, [0, 0.6, 0]).done();
  // parcel truck: box body, cab, roll-up door
  m.box(4.9, 2.45, 2.28, '#eef0f0', [-1.15, 2.07, 0]).box(4.94, 0.1, 2.32, '#b9bec3', [-1.15, 0.88, 0]).box(4.94, 0.06, 2.32, '#b9bec3', [-1.15, 3.28, 0]).box(7, 0.26, 1.5, BLACK, [0, 0.62, 0]);
  const cab = [[1.32, 0.72, 2.45], [1.5, 0.68, 2.52], [2.2, 0.66, 2.5], [2.62, 0.64, 1.62], [3.28, 0.64, 1.42], [3.42, 0.66, 1.2]];
  m.loft(cab.map(([x, a, b]) => { const w = x > 2.5 ? W * 0.93 : W, p = [[a, w], [lerp(a, b, 0.5), w], [b - 0.12, w * 0.95], [b, w * 0.84], [b, 0]]; return [...p.map(([y, z]) => [x, y, z]), ...p.slice(0, -1).reverse().map(([y, z]) => [x, y, -z])]; }), (i, j) => (i == 2 && j > 1 && j < 6 ? GLASS : WHITE), true);
  m.box(0.05, 0.62, 2.0, '#0f1113', [3.42, 0.95, 0]).box(0.02, 2.0, 1.95, '#cfd4d8', [-3.61, 2.05, 0]);
  for (let i = 0; i < 5; i++) m.box(0.03, 0.02, 1.95, '#9aa1a7', [-3.62, 1.3 + i * 0.36, 0]);
  for (const S of [1, -1]) {
    m.box(0.72, 0.62, 0.02, GLASS, [2.0, 1.98, S * (W * 0.975)], [S * 0.07, 0, 0]).box(0.06, 0.18, 0.34, '#fff6dc', [3.43, 1.05, S * 0.78]).box(0.05, 0.3, 0.14, '#b01212', [-3.62, 1.0, S * 0.95]).box(0.1, 0.36, 0.2, TRIM, [2.55, 1.98, S * (W + 0.2)]);
    m.box(2.6, 0.5, 0.012, WHITE, [-1.15, 2.25, S * 1.146]); // livery band takes the truck's colour
    for (const a of [2.35, -2.2]) wheel(m, a, S * (W - 0.12), 0.44, S, 0.28);
  }
  return m.done();
}
function bus(far) {
  const m = new Mesher(), L = 4.7, W = 1.25, H = 3.0, Y = '#f2b632';
  if (far) return m.box(9.4, 2.4, 2.5, '#eceeee', [0, 1.75, 0]).box(8.9, 0.85, 2.53, GLASS, [0, 1.95, 0]).box(9.42, 0.3, 2.52, Y, [0, 2.75, 0]).box(9.2, 0.3, 2.3, BLACK, [0, 0.45, 0]).done();
  const pr = (x, k) => { const w = W * k, p = [[0.36, w], [1.42, w], [2.44, w * 0.985], [2.62, w * 0.98], [H - 0.05, w * 0.9], [H, w * 0.7], [H + 0.02, 0]]; return [...p.map(([y, z]) => [x, y, z]), ...p.slice(0, -1).reverse().map(([y, z]) => [x, y, -z])]; };
  const cols = [-L, -L + 0.12]; for (let x = -4.3; x < 4.3; x += 1.1) cols.push(x, x + 0.08); cols.push(L - 0.3, L);
  m.loft(cols.map((x) => pr(x, Math.abs(x) > L - 0.05 ? 0.94 : 1)), (i, j) => { const k = Math.min(j, 11 - j), post = cols[i + 1] - cols[i] < 0.13; return k == 1 ? (post ? BLACK : GLASS) : k == 2 || k == 3 ? Y : k >= 4 ? '#dfe2e2' : '#eef0f0'; }, true);
  for (const S of [1, -1]) m.box(0.04, H - 0.6, W * 1.86, S > 0 ? '#eef0f0' : '#d9dcdd', [S * (L - 0.02), 1.6, 0]);
  m.box(0.05, 1.35, W * 1.78, GLASS, [L + 0.01, 1.85, 0]).box(0.06, 0.3, 1.6, '#17191b', [L + 0.012, 2.72, 0]).box(0.07, 0.16, 1.1, '#ffb42e', [L + 0.016, 2.72, 0]).box(0.06, 0.3, 2.2, BLACK, [L, 0.5, 0]).box(0.05, 0.6, 1.5, GLASS, [-L - 0.01, 2.1, 0]);
  m.box(2.2, 0.2, 1.5, '#cfd3d5', [-1.5, H + 0.1, 0]).box(9.0, 0.2, 2.2, BLACK, [0, 0.42, 0]);
  for (const S of [1, -1]) {
    m.box(0.06, 0.2, 0.3, '#fff6dc', [L + 0.02, 0.85, S * 0.95]).box(0.05, 0.34, 0.2, '#b01212', [-L - 0.01, 1.05, S * 1.02]).box(0.09, 0.42, 0.16, TRIM, [L - 0.05, 2.1, S * (W + 0.2)]);
    for (const a of [3.0, -2.7]) { m.geo(new THREE.CylinderGeometry(0.56, 0.56, 0.02, 18), '#0a0b0c', [a, 0.5, S * (W + 0.003)], [Math.PI / 2, 0, 0]); wheel(m, a, S * (W - 0.13), 0.47, S, 0.28); }
  }
  for (const d of [3.95, -0.6]) m.box(0.95, 2.05, 0.02, '#1a2026', [d, 1.45, W + 0.004]).box(0.03, 2.05, 0.03, CHROME, [d, 1.45, W + 0.008]);
  return m.done();
}
// shared paint: instance colour only tints white vertices, windows and chrome reflect more than rubber
export function paint(opts = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.15, ...opts });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <color_vertex>', `#include <color_vertex>
#ifdef USE_INSTANCING_COLOR
if(min(color.r,min(color.g,color.b))<.985)vColor.rgb=color.rgb;
#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
{float l=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));if(l<.012&&diffuseColor.b>diffuseColor.r*1.5)roughnessFactor=.07;else if(l<.03)roughnessFactor=.85;}`);
  };
  return m;
}
export const SIZE = { sedan: [2.37, 0.62], hatch: [2.07, 0.62], suv: [2.36, 0.7], pickup: [2.8, 0.8], van: [2.95, 0.72], taxi: [2.37, 0.62], police: [2.36, 0.7], truck: [3.5, 0.8], bus: [4.75, 0.95] };
