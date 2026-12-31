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

// ---- trains: a painted body and a separate skin of windows that light up at night. +x forward, y = 0 on the rail
export const TRAIN = { red: [21, 2], orange: [19.8, 2], green: [22.6, 2], loco: [21, 1], coach: [25.9, 1] };
export function train(kind) {
  const m = new Mesher(), w = new Mesher(), L = TRAIN[kind][0] / 2 - 0.25, cr = kind == 'coach' || kind == 'loco', g = kind == 'green';
  const W = g ? 1.32 : 1.5, H = g ? 3.55 : kind == 'coach' ? 4.55 : kind == 'loco' ? 4.4 : 3.65, F = g ? 0.38 : cr ? 0.75 : 0.95;
  const col = { red: '#c4161c', orange: '#e5790b', green: '#0b7a3e', loco: '#7b2682', coach: '#7b2682' }[kind], sil = g ? '#eef0ee' : '#b9bec3', S2 = [1, -1];
  const ring = (x, k, y0, y1) => { const a = W * k, p = [[y0, a], [y0 + 0.5, a], [y1 - 0.55, a], [y1 - 0.18, a * 0.9], [y1, a * 0.62], [y1 + 0.03, 0]]; return [...p.map(([y, z]) => [x, y, z]), ...p.slice(0, -1).reverse().map(([y, z]) => [x, y, -z])]; };
  if (kind == 'loco') {
    m.loft([[-L, 0.96, H - 0.3], [-L + 0.3, 1, H], [L - 2.9, 1, H], [L - 1.7, 0.98, H - 0.15], [L - 0.7, 0.93, 2.75], [L, 0.86, 2.35]].map(([x, k, y]) => ring(x, k, F, y)), (i, j) => { const k = Math.min(j, 10 - j - 1); return k == 0 ? '#e9b62e' : k == 1 ? col : '#c3c8cc'; }, true);
    for (const e of [-1, 1]) m.box(0.12, 1.5, W * 1.7, e > 0 ? '#e9b62e' : col, [e * L, 1.6, 0]);
    for (const S of S2) { w.box(0.9, 0.7, 0.04, WHITE, [L - 2.5, 3.0, S * (W + 0.005)]); m.box(0.1, 0.22, 0.22, '#fff6dc', [L + 0.07, 1.9, S * 0.75]); for (let i = 0; i < 6; i++) m.box(1.3, 0.8, 0.03, '#5b5f66', [-L + 2.2 + i * 1.9, 3.0, S * (W + 0.005)]); }
    w.box(0.05, 0.75, W * 1.5, WHITE, [L - 1.15, 3.2, 0], [0, 0, 0.62]);
    m.box(5, 0.3, 1.6, '#4d5157', [-1.5, H + 0.12, 0]);
  } else {
    const nose = kind == 'coach' ? 0 : 0.35;
    m.loft([[-L, nose ? 0.93 : 0.99], [-L + 0.3 + nose, 1], [L - 0.3 - nose, 1], [L, nose ? 0.93 : 0.99]].map(([x, k]) => ring(x, k, F, H)), (i, j) => { const k = Math.min(j, 9 - j); return g ? (k == 0 ? col : k == 1 ? '#f1f3f0' : col) : k == 0 ? col : sil; }, true);
    for (const e of [-1, 1]) { m.box(0.1, H - F - 0.25, W * 1.84, kind == 'coach' ? sil : g ? col : '#1a1d21', [e * (L - 0.01), (H + F) / 2 - 0.05, 0]);
      if (kind == 'coach') m.box(0.5, 2.2, 0.9, BLACK, [e * L, F + 1.35, 0]);
      else { w.box(0.05, 1.05, W * 1.5, WHITE, [e * (L + 0.05), H - 1.15, 0]); m.box(0.06, 0.4, W * 1.84, col, [e * (L + 0.05), F + 0.5, 0]); for (const S of S2) m.box(0.08, 0.16, 0.24, '#fff6dc', [e * (L + 0.08), F + 0.55, S * W * 0.62]); } }
    const doors = kind == 'coach' ? [-L + 1.2, L - 1.2] : g ? [-6.8, -2.3, 2.3, 6.8] : [-7.2, -2.4, 2.4, 7.2];
    for (const S of S2) {
      for (const d of doors) m.box(kind == 'coach' ? 1.0 : 1.5, 2.05, 0.04, g ? '#d7dcd8' : '#8f959b', [d, F + 1.12, S * (W + 0.004)]).box(0.03, 2.05, 0.05, BLACK, [d, F + 1.12, S * (W + 0.006)]);
      if (!g) m.box(2 * L - 0.6, 0.22, 0.02, col, [0, F + 0.62, S * (W + 0.002)]);
      if (kind == 'coach') m.box(2 * L - 0.6, 0.1, 0.02, '#e9b62e', [0, F + 0.44, S * (W + 0.002)]);
      const rowsY = kind == 'coach' ? [F + 1.15, F + 2.85] : [F + 1.62];
      for (const y of rowsY) for (let x = -L + 1.5; x < L - 1.4; x += 1.62) if (doors.every((d) => Math.abs(x - d) > (kind == 'coach' ? 1.3 : 1.45))) w.box(1.3, kind == 'coach' ? 0.7 : 0.95, 0.04, WHITE, [x, y, S * (W * (y > H - 1 ? 0.985 : 1) + 0.006)]);
      for (const d of doors) if (kind != 'coach') w.box(0.5, 0.95, 0.03, WHITE, [d - 0.36, F + 1.5, S * (W + 0.022)]).box(0.5, 0.95, 0.03, WHITE, [d + 0.36, F + 1.5, S * (W + 0.022)]);
    }
    if (g) { m.box(0.9, 0.5, 2.3, BLACK, [0, H - 0.5, 0]).box(7, 0.25, 1.5, '#9aa19c', [-3.5, H + 0.14, 0]).rod([3, H + 0.1, 0], [4.1, H + 0.75, 0], 0.03, BLACK).rod([4.1, H + 0.75, 0], [3.2, H + 1.45, 0], 0.03, BLACK).box(0.06, 0.05, 1.5, BLACK, [3.2, H + 1.47, 0]); }
    else for (const x of [-5, 5]) m.box(3.2, 0.28, 1.7, '#8c9298', [x, H + 0.14, 0]);
  }
  m.box(2 * L - 5, 0.55, W * 1.5, '#1d1f22', [0, F - 0.12, 0]);
  for (const b of [-1, 1]) for (const a of [-1.1, 1.1]) for (const S of S2) m.geo(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 14), '#3a3d41', [b * (L - 3.2) + a, 0.42, S * 0.72], [Math.PI / 2, 0, 0]);
  for (const b of [-1, 1]) m.box(3.4, 0.35, 1.9, '#222427', [b * (L - 3.2), 0.5, 0]);
  return { body: m.done(), win: w.done() };
}

// the Leonard P. Zakim bridge: two forked towers and their fans of cables. Local +x runs north along the deck, y up from the water
export function zakim(deckY, span) {
  const m = new Mesher(), T = '#d9d5ca', K = '#f4f5f3';
  for (const [x, s] of [[0, 1], [span, -1]]) {
    for (const S of [1, -1]) {
      m.rod([x, -3, S * 15], [x, deckY + 1, S * 19.5], 1.9, T, 1.8, 4).rod([x, deckY + 1, S * 19.5], [x, 58, S * 1.2], 1.8, T, 1.4, 4);
      for (let i = 0; i < 15; i++) {
        const h = 60 + i * 1.75, d = 14 + i * 6.8;
        m.rod([x, h, S * 0.7], [x + s * d, deckY + 0.3, S * 15.6], 0.11, K, 0.11, 4);
        if (d < 86) m.rod([x, h, S * 0.7], [x - s * d, deckY - (s > 0 ? d * 0.03 : 0), S * (s > 0 ? 1.2 : 15.6)], 0.11, K, 0.11, 4);
      }
    }
    m.box(2.6, 34, 2.9, T, [x, 73, 0]).geo(new THREE.ConeGeometry(1.9, 7, 4), T, [x, 93.4, 0], [0, Math.PI / 4, 0]).box(2.2, 2.2, 38, T, [x, deckY - 2.4, 0]);
  }
  return m.done();
}

// ---- small wheels: things people ride, push and pull -----------------------------------------------------------
const UP = new THREE.Vector3(0, 1, 0);
Mesher.prototype.rod = function (a, b, r, color, r2 = r, n = 7) {
  const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), l = d.length(), q = new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()), g = new THREE.CylinderGeometry(r2, r, l, n);
  g.applyQuaternion(q).translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); return this.geo(g, color);
};
// a thin skin that can be seen from both sides
Mesher.prototype.shell = function (g, color, p, r, s) {
  const b = g.clone(), i = b.index.array, n = b.attributes.normal.array; for (let k = 0; k < i.length; k += 3) [i[k], i[k + 1]] = [i[k + 1], i[k]]; for (let k = 0; k < n.length; k++) n[k] = -n[k];
  return this.geo(g, color, p, r, s).geo(b, '#d8dade', p, r, s.map((v) => v * 0.97));
};
Mesher.prototype.ball = function (p, r, color, s = [1, 1, 1], n = 12) { return this.geo(new THREE.SphereGeometry(r, n, Math.ceil(n * 0.7)), color, p, [0, 0, 0], s); };
Mesher.prototype.tyre = function (x, r, z = 0, w = 0.035, spokes = 6, y = r) {
  this.geo(new THREE.TorusGeometry(r - w * 0.5, w * 0.62, 6, 20), '#17181b', [x, y, z]).geo(new THREE.CylinderGeometry(w, w, 0.07, 8), '#8d949c', [x, y, z], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < spokes; i++) { const a = (i / spokes) * 6.283; this.rod([x, y, z], [x + Math.cos(a) * (r - w), y + Math.sin(a) * (r - w), z], 0.005, '#9aa1a9', 0.005, 3); }
  return this;
};
function pram(m, w, kids, jog) {
  const F = '#5f666e', D = '#31353b';
  for (const c of kids) {
    m.shell(new THREE.SphereGeometry(0.26, 14, 8, 0, 6.29, 1.25, 1.9), WHITE, [0.84, 0.62, c], [0, 0, 0.12], [1.15, 0.85, w * 1.9]).shell(new THREE.SphereGeometry(0.29, 14, 8, 0, 6.29, 0, 1.45), WHITE, [0.74, 0.74, c], [0, 0, 0.8], [1, 1, w * 1.75]);
    m.ball([0.82, 0.8, c], 0.075, '#dba783', [1, 1.1, 1], 10).ball([0.795, 0.85, c], 0.075, ['#f2d25a', '#e58aa0', '#e8efe9'][(kids.length + Math.round(c * 9 + 9)) % 3], [1, 0.75, 1.02], 10).ball([0.86, 0.66, c], 0.1, '#e6d8b8', [1.2, 0.8, w * 2.2], 10);
  }
  const W = Math.max(...kids) + w / 2 + 0.01;
  for (const s of [1, -1]) m.rod([0.36, 1.04, s * W * 0.9], [0.72, 0.52, s * W], 0.013, F).rod([0.6, 0.66, s * W], [1.0, 0.2, s * W * (jog ? 0.3 : 0.95)], 0.012, F).rod([0.78, 0.5, s * W], [0.55, 0.16, s * W], 0.012, F);
  m.rod([0.36, 1.04, -W * 0.9], [0.36, 1.04, W * 0.9], 0.018, D).box(0.34, 0.1, w * kids.length, D, [0.72, 0.27, 0]);
  if (jog) m.tyre(1.12, 0.2, 0, 0.035, 5).tyre(0.52, 0.2, W + 0.03, 0.035, 5).tyre(0.52, 0.2, -W - 0.03, 0.035, 5);
  else for (const s of [1, -1]) m.tyre(0.56, 0.12, s * (W + 0.02), 0.03, 0).tyre(1.02, 0.1, s * W * 0.95, 0.028, 0);
}
export const PROPS = {
  stroller(m) { pram(m, 0.38, [0]); },
  twin(m) { pram(m, 0.35, [0.19, -0.19]); },
  jogger(m) { pram(m, 0.4, [0], true); },
  // the classic kids' push scooter
  kick(m) { m.box(0.5, 0.035, 0.12, WHITE, [-0.02, 0.1, 0]).box(0.44, 0.006, 0.09, '#2b2f36', [-0.03, 0.12, 0]).rod([0.27, 0.1, 0], [0.24, 1.0, 0], 0.017, '#a7aeb6').box(0.05, 0.05, 0.1, '#33383f', [0.26, 0.12, 0]).rod([0.24, 1.0, -0.2], [0.24, 1.0, 0.2], 0.014, '#a7aeb6'); for (const s of [1, -1]) m.ball([0.24, 1.0, s * 0.18], 0.024, WHITE, [1, 1, 2.2], 8).tyre(0.3, 0.07, s * 0.075, 0.026, 0); m.tyre(-0.3, 0.06, 0, 0.026, 0); },
  board(m) { m.box(0.6, 0.018, 0.2, WHITE, [0, 0.108, 0]).box(0.12, 0.018, 0.19, WHITE, [0.35, 0.128, 0], [0, 0, 0.35]).box(0.12, 0.018, 0.19, WHITE, [-0.35, 0.128, 0], [0, 0, -0.35]).box(0.58, 0.004, 0.19, '#23262c', [0, 0.119, 0]); for (const x of [0.24, -0.24]) for (const s of [1, -1]) m.geo(new THREE.CylinderGeometry(0.032, 0.032, 0.04, 8), '#e9e2d0', [x, 0.04, s * 0.08], [Math.PI / 2, 0, 0]).box(0.05, 0.04, 0.14, '#8d949c', [x, 0.075, 0]); },
  chair(m) { for (const s of [1, -1]) { m.tyre(-0.08, 0.3, s * 0.31, 0.03, 8).geo(new THREE.TorusGeometry(0.255, 0.008, 5, 22), '#c6ccd3', [-0.08, 0.3, s * 0.35]).tyre(0.38, 0.07, s * 0.2, 0.03, 0).rod([-0.22, 0.42, s * 0.23], [-0.27, 0.95, s * 0.23], 0.013, '#41464e').rod([-0.27, 0.95, s * 0.23], [-0.38, 0.94, s * 0.23], 0.014, '#23262c').rod([0.22, 0.45, s * 0.21], [0.42, 0.12, s * 0.16], 0.013, '#41464e').box(0.16, 0.02, 0.13, '#33383f', [0.48, 0.1, s * 0.1]).rod([0.38, 0.14, s * 0.2], [0.3, 0.45, s * 0.21], 0.012, '#41464e').box(0.4, 0.03, 0.03, '#33383f', [0, 0.68, s * 0.25]); } m.box(0.42, 0.06, 0.44, WHITE, [0, 0.46, 0]).box(0.05, 0.44, 0.44, WHITE, [-0.24, 0.72, 0], [0, 0, 0.09]); },
  case(m) { m.geo(new THREE.CapsuleGeometry(0.13, 0.32, 4, 10), WHITE, [-0.62, 0.36, -0.22], [0, 0, 0.5], [0.8, 1, 1.35]).box(0.02, 0.3, 0.26, '#33383f', [-0.52, 0.41, -0.22], [0, 0, 0.5]); for (const s of [1, -1]) m.rod([-0.74, 0.6, -0.22 + s * 0.08], [-0.24, 0.82, -0.22 + s * 0.08], 0.008, '#a7aeb6').tyre(-0.52, 0.045, -0.22 + s * 0.14, 0.02, 0); m.rod([-0.24, 0.82, -0.3], [-0.24, 0.82, -0.14], 0.014, '#23262c'); },
  cane(m) { m.rod([0.02, -0.28, 0], [0.1, -1.0, 0], 0.012, '#4a3424').rod([-0.05, -0.27, 0], [0.06, -0.27, 0], 0.014, '#4a3424'); },
  cube(m) { m.box(0.34, 0.42, 0.42, WHITE, [-0.33, 0.27, 0]).box(0.345, 0.03, 0.43, '#d9dde2', [-0.33, 0.36, 0]).box(0.01, 0.16, 0.24, '#f3f5f7', [-0.503, 0.22, 0]); for (const s of [1, -1]) m.rod([-0.16, 0.44, s * 0.12], [0.12, 0.36, s * 0.11], 0.014, '#23262c').rod([0.12, 0.36, s * 0.11], [0.04, 0.06, s * 0.13], 0.014, '#23262c'); },
};
export const RIDES = {
  escooter(m) { const G = '#2d3239'; m.box(0.78, 0.075, 0.16, G, [-0.03, 0.17, 0]).box(0.6, 0.01, 0.14, '#15171b', [-0.03, 0.212, 0]).box(0.5, 0.03, 0.166, WHITE, [-0.03, 0.17, 0]).rod([0.47, 0.2, 0], [0.36, 1.12, 0], 0.03, WHITE, 0.026).rod([0.47, 0.22, 0], [0.32, 0.17, 0], 0.03, G).rod([0.36, 1.12, -0.25], [0.36, 1.12, 0.25], 0.015, G).box(0.05, 0.07, 0.07, '#fff3cf', [0.4, 1.02, 0]).box(0.03, 0.05, 0.1, '#c01818', [-0.47, 0.22, 0]).box(0.22, 0.02, 0.09, G, [-0.5, 0.28, 0], [0, 0, 0.2]); m.tyre(0.53, 0.13, 0, 0.045, 5).tyre(-0.48, 0.13, 0, 0.045, 5); },
  moped(m) {
    const G = '#23272d';
    m.ball([-0.52, 0.58, 0], 0.3, WHITE, [1.35, 0.72, 0.62], 16).box(0.5, 0.07, 0.34, WHITE, [0.02, 0.27, 0]).box(0.44, 0.012, 0.3, G, [0.02, 0.312, 0]).ball([-0.42, 0.8, 0], 0.2, G, [1.9, 0.38, 0.72], 14);
    m.geo(new THREE.CylinderGeometry(0.24, 0.17, 0.62, 14, 1, false, -0.2, 3.54), WHITE, [0.32, 0.6, 0], [0, 0, 0.22], [0.42, 1, 1]).rod([0.42, 0.45, 0], [0.24, 1.0, 0], 0.035, G).ball([0.27, 1.0, 0], 0.11, WHITE, [1, 0.85, 1.25], 12).ball([0.37, 0.99, 0], 0.062, '#fff3cf', [0.6, 1, 1], 10);
    m.rod([0.22, 1.05, -0.3], [0.22, 1.05, 0.3], 0.016, G).ball([0.62, 0.42, 0], 0.17, WHITE, [1.15, 0.6, 0.62], 12).rod([0.62, 0.24, 0.07], [0.4, 0.62, 0.05], 0.022, '#8d949c').rod([0.62, 0.24, -0.07], [0.4, 0.62, -0.05], 0.022, '#8d949c');
    m.box(0.04, 0.07, 0.18, '#b01414', [-0.92, 0.62, 0]).box(0.02, 0.12, 0.16, '#e9edf2', [-0.88, 0.45, 0]).rod([-0.35, 0.22, 0.17], [-0.8, 0.27, 0.17], 0.04, '#8d949c');
    for (const s of [1, -1]) m.rod([0.24, 1.06, s * 0.2], [0.2, 1.24, s * 0.26], 0.007, G).ball([0.2, 1.26, s * 0.27], 0.05, G, [0.35, 0.8, 1.2], 8);
    for (const x of [0.62, -0.6]) m.geo(new THREE.TorusGeometry(0.18, 0.062, 8, 20), '#17181b', [x, 0.24, 0]).geo(new THREE.CylinderGeometry(0.13, 0.13, 0.07, 14), '#a7aeb6', [x, 0.24, 0], [Math.PI / 2, 0, 0]);
  },
  // front-loading cargo bike: the frame lines up with the ordinary bikes at the saddle, pedals and bars
  cargo(m) {
    const G = '#2d3239';
    m.tyre(-0.54, 0.33, 0, 0.045, 10).tyre(1.52, 0.25, 0, 0.045, 8).rod([-0.54, 0.33, 0], [0.02, 0.3, 0], 0.022, WHITE).rod([0.02, 0.3, 0], [-0.2, 0.95, 0], 0.022, WHITE).rod([0.02, 0.3, 0], [0.34, 0.72, 0], 0.028, WHITE).rod([-0.13, 0.72, 0], [0.34, 0.72, 0], 0.022, WHITE).rod([-0.54, 0.33, 0], [-0.18, 0.86, 0], 0.014, WHITE);
    m.rod([0.38, 0.6, 0], [0.22, 1.08, 0], 0.02, G).rod([0.2, 1.08, -0.3], [0.2, 1.08, 0.3], 0.015, G).rod([0.3, 0.42, 0], [1.3, 0.3, 0], 0.035, WHITE).rod([1.3, 0.3, 0], [1.42, 0.62, 0], 0.03, WHITE).rod([1.42, 0.62, 0], [1.52, 0.25, 0], 0.024, G).box(0.26, 0.06, 0.18, G, [-0.22, 0.99, 0]);
    m.box(0.86, 0.04, 0.6, '#8a6238', [0.88, 0.42, 0]); for (const s of [1, -1]) m.box(0.9, 0.42, 0.025, '#a97a48', [0.88, 0.62, s * 0.3], [s * 0.12, 0, 0]);
    m.box(0.025, 0.42, 0.6, '#a97a48', [1.33, 0.62, 0], [0, 0, -0.12]).box(0.025, 0.46, 0.6, '#a97a48', [0.44, 0.64, 0], [0, 0, 0.1]);
    [[0.7, 0.13, '#f2c94a'], [0.74, -0.14, '#e2557a']].forEach(([x, z, c]) => m.ball([x, 0.72, z], 0.13, ['#4f9bd0', '#7fb069'][+(z > 0)], [0.9, 1.2, 1], 10).ball([x + 0.02, 0.95, z], 0.085, '#dba783', [1, 1.1, 0.95], 10).geo(new THREE.SphereGeometry(0.105, 12, 7, 0, 6.29, 0, 1.6), c, [x, 0.97, z], [0, 0, -0.05]));
    m.rod([0.0, 0.3, 0.11], [0.15, 0.3, 0.11], 0.012, G).rod([0, 0.3, -0.11], [-0.15, 0.3, -0.11], 0.012, G);
  },
};
export const small = (f) => { const m = new Mesher(); f(m); return m.done(); };
