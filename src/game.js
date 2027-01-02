import * as THREE from "three";
import W from "./data.js";
import { car, paint as carPaint, SIZE, PROPS, RIDES, small, train, TRAIN, zakim } from "./vehicles.js";
import { MORE, AREAS } from "./places.js";
import { looks, sight, fieldProps } from "./landmarks.js";
import { PAINT, LAYERS, BAYS, BARE, skin } from "./facades.js";
import { textures, PRE, SURFACE, litterU, dresser } from "./ground.js";
const V = THREE.Color,
  Tu = THREE.CanvasTexture,
  nt = THREE.RepeatWrapping,
  Cr = THREE.SRGBColorSpace,
  z = THREE.Vector2,
  tf = THREE.ShapeUtils,
  pc = THREE.BufferGeometry,
  H = THREE.Float32BufferAttribute,
  gl = THREE.Mesh,
  ws = THREE.BufferAttribute,
  hf = THREE.MeshStandardMaterial,
  ni = THREE.IncrementStencilOp,
  ti = THREE.ReplaceStencilOp,
  Tc = THREE.MeshBasicMaterial,
  ia = THREE.DataArrayTexture,
  wt = THREE.RGBAFormat,
  ct = THREE.LinearMipmapLinearFilter,
  ot = THREE.LinearFilter,
  B = THREE.Vector3,
  oa = THREE.Matrix4,
  ht = THREE.FloatType,
  pi = THREE.Quaternion,
  ga = THREE.Euler,
  ad = THREE.CylinderGeometry,
  sf = THREE.SphereGeometry,
  cf = THREE.TorusGeometry,
  nd = THREE.BoxGeometry,
  Ed = THREE.Shape,
  nf = THREE.ExtrudeGeometry,
  od = THREE.ConeGeometry,
  rd = THREE.CapsuleGeometry,
  hd = THREE.CatmullRomCurve3,
  lf = THREE.TubeGeometry,
  co = THREE.Object3D,
  El = THREE.InstancedMesh,
  Cu = THREE.Points,
  vu = THREE.PointsMaterial,
  of = THREE.PlaneGeometry,
  lo = THREE.Group,
  id = THREE.CircleGeometry,
  af = THREE.LatheGeometry,
  hv = THREE.WebGLRenderer,
  vo = THREE.Scene,
  bp = THREE.PerspectiveCamera,
  r1 = THREE.ShaderChunk,
  pf = THREE.ShaderMaterial,
  Tp = THREE.DirectionalLight,
  cp = THREE.HemisphereLight,
  _o = THREE.Fog,
  S1 = THREE.PMREMGenerator,
  ra = THREE.WebGLRenderTarget,
  Cp = THREE.OrthographicCamera,
  vl = THREE.InstancedBufferAttribute,
  Ep = THREE.InstancedBufferGeometry,
  ta = THREE.Vector4,
  _u = THREE.LineSegments,
  ou = THREE.LineBasicMaterial,
  Sp = THREE.SpotLight;
const e = (e, t, n) => () => {
  if (n) throw n[0];
  try {
    return (e && (t = e((e = 0))), t);
  } catch (x) {
    throw ((n = [x]), x);
  }
};
const t = (o) => {
  const n = {};
  for (const r in o) Object.defineProperty(n, r, { get: o[r], enumerable: !0 });
  return n;
};
const _m = () => {},
  gv = () => {},
  py = () => {};
function my(e, t, n, r, i = 3) {
  for (let a = 0; a < n; a++)
    ((e.fillStyle = `rgba(${t() < 0.5 ? `0,0,0` : `255,255,255`},${t() * r})`), e.fillRect(t() * G, t() * G, 1 + t() * i, 1 + t() * i));
}
function hy(e, t, n, r) {
  for (let i = 0; i < n; i++) {
    let n = t() * G,
      i = e.createLinearGradient(0, 0, 0, G);
    (i.addColorStop(0, `rgba(30,20,15,${r * t()})`), i.addColorStop(1, `rgba(30,20,15,0)`), (e.fillStyle = i), e.fillRect(n, 0, 4 + t() * 30, G));
  }
}
function gy(e, t, n, r = 12, i = 36, a = `rgba(205,190,175,.55)`) {
  ((e.fillStyle = a), e.fillRect(0, 0, G, G), (e.fillStyle = n), (e.globalAlpha = 0.55), e.fillRect(0, 0, G, G), (e.globalAlpha = 1));
  let o = new V(n),
    s = new V(),
    c = Math.round(G / r),
    l = Math.round(G / i),
    u = G / c,
    d = G / l;
  for (let n = 0; n < c; n++)
    for (let r = -1; r < l; r++)
      (s.copy(o).offsetHSL((t() - 0.5) * 0.018, (t() - 0.5) * 0.08, (t() - 0.5) * 0.075),
        (e.fillStyle = `#` + s.getHexString()),
        e.fillRect(r * d + (n % 2 ? d / 2 : 0) + 1, n * u + 1, d - 1.6, u - 1.6));
}
function _y(e, t, n, r = 64, i = 150, a = `rgba(40,25,18,.28)`) {
  ((e.fillStyle = n), e.fillRect(0, 0, G, G));
  let o = Math.round(G / r),
    s = Math.round(G / i),
    c = G / o,
    l = G / s;
  for (let n = 0; n < o; n++)
    for (let r = -1; r < s; r++) {
      e.fillStyle = `rgba(${t() < 0.5 ? `0,0,0` : `255,240,220`},${t() * 0.09})`;
      let i = r * l + (n % 2 ? l / 2 : 0);
      (e.fillRect(i, n * c, l, c), (e.strokeStyle = a), (e.lineWidth = 2), e.strokeRect(i, n * c, l, c));
    }
}
function vy(e, t, n, r, i, a, o, s) {
  let { trim: c = `#c9b79c`, frame: l = `#2a2622`, arch: u = 0, lintel: d = 1, panes: f = 1 } = s,
    p = (e, t) => {
      (e.beginPath(),
        u
          ? (e.moveTo(r - t, i + o + t),
            e.lineTo(r - t, i + a / 2),
            e.arc(r + a / 2, i + a / 2, a / 2 + t, Math.PI, 0),
            e.lineTo(r + a + t, i + o + t),
            e.closePath())
          : e.rect(r - t, i - t, a + 2 * t, o + 2 * t));
    };
  (c &&
    ((e.fillStyle = `rgba(0,0,0,.3)`),
    e.fillRect(r - 14, i + o + 8, a + 34, 16),
    (e.fillStyle = c),
    p(e, u ? 16 : 9),
    e.fill(),
    d && !u && e.fillRect(r - 20, i - 38, a + 40, 34),
    e.fillRect(r - 20, i + o + 4, a + 40, 15),
    (e.fillStyle = `rgba(255,255,255,.18)`),
    e.fillRect(r - 20, i + o + 4, a + 40, 3)),
    (e.fillStyle = l),
    p(e, 3),
    e.fill(),
    e.save(),
    p(e, -6),
    e.clip());
  let m = e.createLinearGradient(r, i, r + a * 0.4, i + o);
  (m.addColorStop(0, `#66747f`), m.addColorStop(0.5, `#38444d`), m.addColorStop(1, `#1d2529`), (e.fillStyle = m), e.fillRect(r, i, a, o));
  let h = n();
  (h < 0.7 &&
    ((e.fillStyle = `rgba(${h < 0.35 ? `226,216,196` : `190,180,170`},.5)`),
    h < 0.3 ? e.fillRect(r, i, a, o * (0.2 + n() * 0.35)) : (e.fillRect(r, i, a * 0.2, o), e.fillRect(r + a * 0.8, i, a * 0.2, o))),
    (e.fillStyle = `rgba(0,0,0,.4)`),
    e.fillRect(r, i, a, 14),
    e.restore(),
    t.save(),
    p(t, -6),
    t.clip(),
    (t.fillStyle = `#000`),
    t.fillRect(r - 9, i - 9, a + 18, o + 18),
    (t.fillStyle = `#fff`),
    f && t.fillRect(r, i + o * 0.5 - 5, a, 10),
    f > 1 && t.fillRect(r + a / 2 - 4, i, 8, o),
    t.restore(),
    (e.fillStyle = l),
    f && e.fillRect(r, i + o * 0.5 - 5, a, 10),
    f > 1 && e.fillRect(r + a / 2 - 4, i, 8, o));
}
function yy(e, t, n, r, i, a, o, s, c) {
  ((e.fillStyle = c),
    e.beginPath(),
    e.moveTo(r - 30, G),
    e.lineTo(r - 30, i + a / 2),
    e.arc(r + a / 2, i + a / 2, a / 2 + 30, Math.PI, 0),
    e.lineTo(r + a + 30, G),
    e.fill(),
    (e.fillStyle = `rgba(0,0,0,.55)`),
    e.beginPath(),
    e.moveTo(r - 6, G),
    e.lineTo(r - 6, i + a / 2),
    e.arc(r + a / 2, i + a / 2, a / 2 + 6, Math.PI, 0),
    e.lineTo(r + a + 6, G),
    e.fill(),
    (e.fillStyle = s),
    e.fillRect(r + 6, i + a * 0.55, a - 12, G),
    (e.fillStyle = `rgba(0,0,0,.3)`));
  for (let t of [0, 1]) e.fillRect(r + 24 + t * (a / 2 - 6), i + o * 0.72, a / 2 - 42, o * 0.2);
  ((e.fillStyle = `#ffd79a`),
    e.beginPath(),
    e.arc(r + a / 2, i + a * 0.5, a / 2 - 14, Math.PI, 0),
    e.fill(),
    (t.fillStyle = `#000`),
    t.beginPath(),
    t.arc(r + a / 2, i + a * 0.5, a / 2 - 14, Math.PI, 0),
    t.fill());
  for (let n of [0, 1])
    ((e.fillStyle = `#2c3338`),
      e.fillRect(r + 24 + n * (a / 2 - 6), i + o * 0.36, a / 2 - 42, o * 0.3),
      t.fillRect(r + 24 + n * (a / 2 - 6), i + o * 0.36, a / 2 - 42, o * 0.3));
  ((e.fillStyle = `#d9b45a`), e.beginPath(), e.arc(r + a / 2 + 12, i + o * 0.7, 7, 0, 7), e.fill());
}
function by(e, t) {
  ((e.fillStyle = `#43464d`), e.fillRect(0, 0, G, G));
  let n = new V();
  for (let r = 0; r < 20; r++)
    for (let i = -1; i < 16; i++)
      (n.set(`#565a63`).offsetHSL((t() - 0.5) * 0.05, (t() - 0.5) * 0.05, (t() - 0.5) * 0.09),
        (e.fillStyle = `#` + n.getHexString()),
        e.fillRect(i * 64 + (r % 2 ? 32 : 0) + 1, r * 51.2 + 3, 62, 49));
}
function xy(e, t, n = !0) {
  let r = document.createElement(`canvas`);
  ((r.width = r.height = e), t(r.getContext(`2d`), e, Sy(e + t.toString().length)));
  let i = new Tu(r);
  return ((i.wrapS = i.wrapT = nt), (i.anisotropy = 8), n && (i.colorSpace = Cr), i);
}
var Sy,
  G,
  K,
  Cy,
  wy,
  Ty,
  Ey,
  e2 = e(() => {
    (gv(),
      (Sy =
        (e = 1) =>
        () => {
          e = (e + 0x6d2b79f5) | 0;
          let t = Math.imul(e ^ (e >>> 15), 1 | e);
          return (((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t) ^ (t >>> 14)) >>> 0) / 4294967296;
        }),
      (G = 1024),
      (K = {
        BROWN: 0,
        BRICK: 1,
        LIME: 2,
        GRID: 3,
        GLASS: 4,
        GBROWN: 5,
        GBRICK: 6,
        GLIME: 7,
        SHOP: 8,
        LOBBY: 9,
        BLANK: 10,
        MANSARD: 11,
        ROOF: 12,
        SLATE: 13,
        TILE: 14,
        COPPER: 15,
        ASHLAR: 16,
        ARCH: 17,
        WHITE: 18,
        GOLD: 19,
        MIRROR: 20,
        TRIM: 21,
        ARCHG: 22,
        DOORG: 23,
        SIGN: 24,
        SEATS: 25,
        ...Object.fromEntries([...LAYERS, `TAR`, `PLANK`, `SLAB`].map((e, t) => [e, 26 + t])),
      }),
      (Cy = [
        [2, 2],
        [2, 2],
        [2, 2],
        [4, 4],
        [4, 4],
        [2, 1],
        [2, 1],
        [2, 1],
        [2, 1],
        [2, 1],
        [1, 1],
        [2, 1],
        [1, 1],
        [1, 1],
        [1, 1],
        [1, 1],
        [1, 1],
        [2, 1],
        [1, 1],
        [1, 1],
        [4, 4],
        [1, 1],
        [2, 1],
        [2, 1],
        [1, 1],
        [1, 1],
        ...BAYS,
        [1, 1],
        [1, 1],
        [1, 1],
      ]),
      (wy = [
        (e, t, n) => {
          (_y(e, n, `#8a5f49`, 64, 170), my(e, n, 9e3, 0.07));
          for (let r = 0; r < 2; r++)
            for (let i = 0; i < 2; i++) vy(e, t, n, i * 512 + 156, r * 512 + 120, 200, 310, { trim: `#79513e`, arch: 0, frame: `#2b211c` });
          ((e.fillStyle = `#74503d`), e.fillRect(0, 500, G, 18), e.fillRect(0, 1008, G, 16));
        },
        (e, t, n) => {
          (gy(e, n, `#99503b`), my(e, n, 5e3, 0.06));
          for (let r = 0; r < 2; r++)
            for (let i = 0; i < 2; i++)
              vy(e, t, n, i * 512 + 158, r * 512 + 120, 196, 310, { trim: `#c7b69c`, frame: i % 2 ? `#26231f` : `#ddd6c8`, panes: 2 });
        },
        (e, t, n) => {
          (_y(e, n, `#cbbda3`, 84, 256, `rgba(70,55,35,.25)`), my(e, n, 8e3, 0.05));
          for (let r = 0; r < 2; r++) for (let i = 0; i < 2; i++) vy(e, t, n, i * 512 + 150, r * 512 + 110, 212, 330, { trim: `#ddd1b8`, frame: `#39352e` });
          ((e.fillStyle = `#ddd1b8`), e.fillRect(0, 1e3, G, 24), (e.fillStyle = `rgba(0,0,0,.2)`), e.fillRect(0, 1016, G, 8));
        },
        (e, t, n) => {
          ((e.fillStyle = `#b9b0a1`), e.fillRect(0, 0, G, G), my(e, n, 8e3, 0.05));
          for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) vy(e, t, n, i * 256 + 34, r * 256 + 52, 188, 150, { trim: null, frame: `#4a463f`, panes: 0 });
        },
        (e, t, n) => {
          ((e.fillStyle = `#4b5a63`), e.fillRect(0, 0, G, G));
          for (let r = 0; r < 4; r++)
            for (let i = 0; i < 4; i++) {
              let a = 60 + n() * 22;
              ((e.fillStyle = `rgb(${a},${a + 24},${a + 38})`),
                e.fillRect(i * 256 + 7, r * 256 + 7, 242, 196),
                (t.fillStyle = `#000`),
                t.fillRect(i * 256 + 7, r * 256 + 7, 242, 196),
                (e.fillStyle = `#39464e`),
                e.fillRect(i * 256 + 7, r * 256 + 207, 242, 42));
            }
        },
        ...[
          [`#7b5240`, `#6d4636`],
          [`#8f4a37`, `#c7b69c`],
          [`#c4b69b`, `#ddd1b8`],
        ].map(([e, t], n) => (r, i, a) => {
          (n == 1 ? gy(r, a, e, 20, 56) : _y(r, a, e, 96, 250),
            my(r, a, 7e3, 0.06),
            yy(r, i, a, 130, 190, 250, 760, [`#26352c`, `#5b1f1c`, `#1f2430`][n], t),
            vy(r, i, a, 610, 230, 300, 520, { trim: t, frame: `#241e1a`, panes: 1 }),
            (r.fillStyle = t),
            r.fillRect(0, 0, G, 34),
            (r.fillStyle = `rgba(0,0,0,.25)`),
            r.fillRect(0, 34, G, 12),
            (r.fillStyle = `rgba(0,0,0,.18)`),
            r.fillRect(0, 900, 120, 124),
            r.fillRect(420, 900, 604, 124));
        }),
        (e, t, n) => {
          ((e.fillStyle = `#2b2a28`), e.fillRect(0, 0, G, G));
          for (let r = 0; r < 2; r++) {
            let i = r * 512,
              a = e.createLinearGradient(0, 300, 0, 900);
            (a.addColorStop(0, `#e9c58c`), a.addColorStop(1, `#6b5136`), (e.fillStyle = a), e.fillRect(i + 36, 290, 440, 600));
            for (let t = 0; t < 9; t++) {
              e.fillStyle = [`#7d3b35`, `#33524e`, `#d8cfbd`, `#40445c`, `#b68a45`][(n() * 5) | 0];
              let r = 80 + n() * 200;
              e.fillRect(i + 50 + t * 46, 880 - r, 34, r);
            }
            ((t.fillStyle = `#000`),
              t.fillRect(i + 36, 290, 440, 600),
              (e.fillStyle = `#1c1b1a`),
              e.fillRect(i + 250, 290, 10, 600),
              (t.fillStyle = `#fff`),
              t.fillRect(i + 250, 290, 10, 600),
              (e.fillStyle = `#ece4d2`),
              e.fillRect(i + 36, 90, 440, 90),
              (e.fillStyle = `#4b4438`));
            for (let t = 0, r = i + 90; t < 9; t++) {
              let t = 14 + n() * 26;
              (e.fillRect(r, 118, t, 34), (r += t + 9));
            }
          }
        },
        (e, t, n) => {
          ((e.fillStyle = `#8b857a`), e.fillRect(0, 0, G, G), _y(e, n, `#8f8a80`, 170, 256));
          for (let n = 0; n < 2; n++) {
            ((e.fillStyle = `#46525a`),
              e.fillRect(n * 512 + 50, 120, 412, 860),
              (t.fillStyle = `#000`),
              t.fillRect(n * 512 + 50, 120, 412, 860),
              (e.fillStyle = `#2a2f33`),
              (t.fillStyle = `#fff`));
            for (let r of [180, 315]) (e.fillRect(n * 512 + r, 120, 10, 860), t.fillRect(n * 512 + r, 120, 10, 860));
            e.fillRect(n * 512 + 50, 380, 412, 12);
          }
        },
        (e, t, n) => {
          (gy(e, n, `#8d5644`, 20, 60), my(e, n, 9e3, 0.09), hy(e, n, 40, 0.18));
        },
        (e, t, n) => {
          by(e, n);
          for (let r = 0; r < 2; r++) {
            let i = r * 512 + 136;
            ((e.fillStyle = `rgba(0,0,0,.4)`),
              e.fillRect(i - 14, 190, 284, 840),
              (e.fillStyle = `#d6cdbb`),
              e.fillRect(i - 26, 230, 292, 794),
              e.beginPath(),
              e.moveTo(i - 50, 240),
              e.lineTo(i + 120, 90),
              e.lineTo(i + 290, 240),
              e.fill(),
              vy(e, t, n, i + 30, 320, 180, 560, { trim: null, frame: `#f1ece0`, panes: 2 }));
          }
        },
        (e, t, n) => {
          ((e.fillStyle = `#6c6964`), e.fillRect(0, 0, G, G), my(e, n, 3e4, 0.14, 5), (e.strokeStyle = `rgba(0,0,0,.16)`), (e.lineWidth = 4));
          for (let t = 0; t < 4; t++) e.strokeRect(-9, t * 256, 1044, 256);
        },
        (e, t, n) => by(e, n),
        (e, t, n) => {
          ((e.fillStyle = `#8f4128`), e.fillRect(0, 0, G, G));
          let r = new V();
          for (let t = 0; t < 16; t++)
            for (let i = 0; i < 20; i++)
              (r.set(`#a4502f`).offsetHSL((n() - 0.5) * 0.03, 0, (n() - 0.5) * 0.1),
                (e.fillStyle = `#` + r.getHexString()),
                e.beginPath(),
                e.roundRect(i * 51.2 + 2, t * 64, 47, 60, [0, 0, 20, 20]),
                e.fill(),
                (e.fillStyle = `rgba(0,0,0,.25)`),
                e.fillRect(i * 51.2, t * 64, 51, 8));
        },
        (e, t, n) => {
          ((e.fillStyle = `#6f9d89`), e.fillRect(0, 0, G, G), hy(e, n, 90, 0.3), my(e, n, 9e3, 0.07, 5), (e.fillStyle = `rgba(20,50,40,.4)`));
          for (let t = 0; t < 8; t++) e.fillRect(t * 128, 0, 6, G);
        },
        (e, t, n) => {
          ((e.fillStyle = `#b19a7c`), e.fillRect(0, 0, G, G));
          let r = new V();
          for (let t = 0; t < 14; t++) {
            let i = 0;
            for (; i < G;) {
              let a = 50 + n() * 120;
              (r.set(n() < 0.14 ? `#8b5a45` : `#b39d80`).offsetHSL(0, (n() - 0.5) * 0.06, (n() - 0.5) * 0.13),
                (e.fillStyle = `#` + r.getHexString()),
                e.fillRect(i + 2, t * 73 + 2, a - 3, 70),
                (i += a));
            }
          }
          my(e, n, 16e3, 0.09);
        },
        (e, t, n) => {
          wy[16](e, t, n);
          for (let r = 0; r < 2; r++) vy(e, t, n, r * 512 + 126, 150, 260, 720, { trim: `#8b5a45`, arch: 1, frame: `#2c2622`, panes: 2 });
        },
        (e, t, n) => {
          ((e.fillStyle = `#ece8dd`), e.fillRect(0, 0, G, G), my(e, n, 5e3, 0.03));
        },
        (e, t, n) => {
          ((e.fillStyle = `#ffc53d`), e.fillRect(0, 0, G, G), (e.fillStyle = `rgba(120,70,0,.22)`));
          for (let t = 0; t < 8; t++) (e.fillRect(t * 128, 0, 3, G), e.fillRect(0, t * 128, G, 3));
        },
        (e, t, n) => {
          ((e.fillStyle = `#6f8da3`), e.fillRect(0, 0, G, G), (t.fillStyle = `#000`));
          for (let r = 0; r < 4; r++)
            for (let i = 0; i < 4; i++) {
              let a = n() * 12;
              ((e.fillStyle = `rgb(${112 + a},${146 + a},${170 + a})`),
                e.fillRect(i * 256 + 4, r * 256 + 4, 249, 249),
                t.fillRect(i * 256 + 4, r * 256 + 4, 249, 249));
            }
        },
        (e, t, n) => {
          ((e.fillStyle = `#cfc3ac`), e.fillRect(0, 0, G, G), my(e, n, 9e3, 0.06));
        },
        (e, t, n) => {
          (_y(e, n, `#d3c8b4`, 90, 256, `rgba(80,65,45,.3)`), my(e, n, 8e3, 0.05));
          for (let r = 0; r < 2; r++)
            (vy(e, t, n, r * 512 + 116, 130, 280, 640, { trim: `#e4dac6`, arch: 1, frame: `#3a352c`, panes: 2 }),
              (e.fillStyle = `#bfb39c`),
              e.fillRect(r * 512 + 116, 800, 280, 150));
          ((e.fillStyle = `#e4dac6`), e.fillRect(0, 985, G, 39));
        },
        (e, t, n) => {
          (_y(e, n, `#cfc4b0`, 110, 256, `rgba(80,65,45,.35)`), my(e, n, 8e3, 0.05));
          for (let r = 0; r < 2; r++) yy(e, t, n, r * 512 + 120, 150, 272, 800, `#4a3a24`, `#e4dac6`);
        },
        // signs: clock, the oil sign over Kenmore Square, a lit panel of floodlights, the scoreboard
        (e, t, n) => {
          ((e.fillStyle = `#cfc4b0`), e.fillRect(0, 0, 512, 512), (e.translate(256, 256), (e.fillStyle = `#3a352c`)));
          (e.beginPath(),
            e.arc(0, 0, 250, 0, 7),
            e.fill(),
            (e.fillStyle = `#f7f2e2`),
            e.beginPath(),
            e.arc(0, 0, 226, 0, 7),
            e.fill(),
            (e.fillStyle = `#1d1b18`));
          for (let t = 0; t < 12; t++) (e.fillRect(-9, -212, 18, t % 3 ? 34 : 58), e.rotate(Math.PI / 6));
          for (let [t, r, i] of [
            [2.62, 128, 22],
            [0.87, 186, 14],
          ])
            (e.save(), e.rotate(t), e.fillRect(-i / 2, -r, i, r + 26), e.restore());
          (e.setTransform(1, 0, 0, 1, 0, 0), (e.fillStyle = `#fbfaf6`), e.fillRect(512, 0, 512, 512));
          for (let [t, r] of [
            [`#d9381e`, 0],
            [`#ee6a2c`, 46],
            [`#b3261a`, 92],
          ])
            ((e.fillStyle = t),
              e.beginPath(),
              e.moveTo(768, 40 + r * 1.35),
              e.lineTo(944 - r * 1.05, 336 - r * 0.42),
              e.lineTo(592 + r * 1.05, 336 - r * 0.42),
              e.fill());
          ((e.fillStyle = `#1f3f8f`), (e.font = `900 118px Arial, sans-serif`), (e.textAlign = `center`), e.fillText(`CITGO`, 768, 460, 440));
          ((e.fillStyle = `#39423f`), e.fillRect(0, 512, 512, 512), (e.fillStyle = `#fffbe8`));
          for (let t = 0; t < 7; t++) for (let r = 0; r < 4; r++) (e.beginPath(), e.arc(44 + t * 70.6, 580 + r * 125, 27, 0, 7), e.fill());
          ((e.fillStyle = `#2a5846`),
            e.fillRect(512, 512, 512, 512),
            (e.fillStyle = `#e9efe6`),
            (e.font = `700 74px Arial, sans-serif`),
            (e.textAlign = `left`));
          for (let [t, r] of [
            [`VISITOR`, 0],
            [`BOSTON`, 1],
          ]) {
            e.fillText(t, 530, 720 + r * 150, 170);
            for (let t = 0; t < 9; t++) {
              ((e.fillStyle = `#1b3d30`), e.fillRect(712 + t * 34, 650 + r * 150, 28, 90), (e.fillStyle = `#e9efe6`));
              e.fillText((n() * 3.2) | 0, 715 + t * 34, 720 + r * 150, 22);
            }
          }
          ((e.font = `700 40px Arial, sans-serif`),
            e.fillText(`1  2  3  4  5  6  7  8  9`, 716, 620, 300),
            e.fillRect(520, 640, 496, 3),
            e.fillRect(520, 780, 496, 3));
        },
        // stadium seats, 6 m of rows
        (e, t, n) => {
          ((e.fillStyle = `#8f948f`), e.fillRect(0, 0, G, G));
          for (let t = 0; t < 7; t++)
            for (let r = 0; r < 12; r++) {
              ((e.fillStyle = n() < 0.06 ? `#7d2028` : `#a12a31`),
                e.fillRect(r * 85 + 6, t * 146 + 20, 72, 74),
                (e.fillStyle = `rgba(0,0,0,.25)`),
                e.fillRect(r * 85 + 6, t * 146 + 78, 72, 16));
            }
        },
        ...PAINT.map((f) => (e, t, n) => f(e, t, n, (e, n, c) => gy(e, n, c))),
      ]),
      (Ty = (e, t, n, r, i, a = 2) => {
        for (let o = 0; o < r; o++) ((e.fillStyle = i[(n() * i.length) | 0]), e.fillRect(n() * t, n() * t, 1 + n() * a, 1 + n() * a));
      }),
      (Ey = {
        // each picture is painted once and shared
        ...Object.fromEntries(Object.entries(textures((n, fn) => xy(n, fn))).map(([k, f], i, a, t) => [k, () => (t ??= f())])),
        leaf: () =>
          xy(256, (e, t, n) => {
            for (let r = 0; r < 230; r++) {
              let r = n() * 6.28,
                i = Math.sqrt(n()) * t * 0.42,
                a = t / 2 + Math.cos(r) * i,
                o = t / 2 + Math.sin(r) * i,
                s = (165 + n() * 90) | 0;
              (e.save(),
                e.translate(a, o),
                e.rotate(n() * 6.28),
                (e.fillStyle = `rgb(${s},${s},${s})`),
                e.beginPath(),
                e.ellipse(0, 0, 9 + n() * 6, 4 + n() * 4, 0, 0, 7),
                e.fill(),
                e.restore());
            }
          }),
        willow: () =>
          xy(256, (e, t, n) => {
            for (let r = 0; r < 13; r++) {
              let i = 20 + r * 18,
                a = t * (0.6 + n() * 0.4);
              for (let t = 0; t < a; t += 7) {
                let r = (175 + n() * 80) | 0;
                ((e.fillStyle = `rgb(${r},${r},${r})`), e.beginPath(), e.ellipse(i + (n() - 0.5) * 12, t, 2.5, 8, (n() - 0.5) * 1.2, 0, 7), e.fill());
              }
            }
          }),
        wave: () => {
          let e = new Float32Array(65536),
            t = Sy(3),
            n = [...Array(26)].map(() => [Math.round((t() - 0.5) * 18), Math.round((t() - 0.5) * 18), t() * 6.28]);
          for (let t = 0; t < 256; t++)
            for (let r = 0; r < 256; r++)
              for (let i of n) e[t * 256 + r] += Math.sin(((i[0] * r + i[1] * t) / 256) * 6.2832 + i[2]) / (2 + Math.hypot(i[0], i[1]));
          return xy(
            256,
            (t) => {
              let n = t.createImageData(256, 256);
              for (let t = 0; t < 256; t++)
                for (let r = 0; r < 256; r++) {
                  let i = (t * 256 + r) * 4,
                    a = e[t * 256 + ((r + 1) % 256)] - e[t * 256 + r],
                    o = e[((t + 1) % 256) * 256 + r] - e[t * 256 + r];
                  ((n.data[i] = 128 - a * 330), (n.data[i + 1] = 128 - o * 330), (n.data[i + 2] = 255), (n.data[i + 3] = 255));
                }
              t.putImageData(n, 0, 0);
            },
            !1,
          );
        },
      }));
  }),
  t2,
  n2,
  r2 = e(() => {
    (gv(),
      e2(),
      (t2 = 260),
      (n2 = class {
        constructor() {
          ((this.y = 0), (this.ch = new Map()), (this.col = new V(1, 1, 1)), (this.seed = 0));
        }
        tint(e) {
          return (this.col.set(e), this);
        }
        tri(e, t, n, r, i, a, o, s) {
          let c = [
              (t[1] - e[1]) * (n[2] - e[2]) - (t[2] - e[2]) * (n[1] - e[1]),
              (t[2] - e[2]) * (n[0] - e[0]) - (t[0] - e[0]) * (n[2] - e[2]),
              (t[0] - e[0]) * (n[1] - e[1]) - (t[1] - e[1]) * (n[0] - e[0]),
            ],
            l = Math.hypot(...c);
          if (l < 1e-6) return;
          ((c = c.map((e) => e / l)), s && c[1] < 0 && (([t, n] = [n, t]), ([i, a] = [a, i]), (c = c.map((e) => -e))));
          let u = this.one || Math.floor(e[0] / t2) + `,` + Math.floor(e[2] / t2),
            d = this.ch.get(u);
          (d || this.ch.set(u, (d = { p: [], n: [], u: [], c: [], l: [] })),
            d.p.push(e[0], e[1] + this.y, e[2], t[0], t[1] + this.y, t[2], n[0], n[1] + this.y, n[2]),
            d.n.push(...c, ...c, ...c),
            d.u.push(...r, ...i, ...a));
          let f = this.col;
          for (let e = 0; e < 3; e++) (d.c.push(f.r, f.g, f.b), d.l.push(o, this.seed));
        }
        quad(e, t, n, r, i, a, o, s, c, up) {
          (this.tri(e, n, t, [i, a], [o, s], [o, a], c, up), this.tri(e, r, n, [i, a], [i, s], [o, s], c, up));
        }
        wall(e, t, n, r, i, a, o, s = {}) {
          if (a - i < 0.05) return;
          let c = Math.hypot(n - e, r - t),
            [l, u] = Cy[o],
            d,
            f;
          s.metric
            ? ((d = c / s.metric), (f = (a - i) / s.metric))
            : ((d = Math.max(1, Math.round(c / (s.bay || 3))) / l), (f = Math.max(1, Math.round((a - i) / (s.floor || 3.5))) / u));
          let p = s.off || 0;
          this.quad([e, i, t], [n, i, r], [n, a, r], [e, a, t], p, 0, p + d, f, o);
        }
        flat(e, t, n, r = [], i = 6) {
          let a = e.map((e) => new z(e[0], e[1])),
            o = r.map((e) => e.map((e) => new z(e[0], e[1]))),
            s = [...e, ...r.flat()],
            c = typeof t == `function` ? t : () => t;
          for (let e of tf.triangulateShape(a, o)) {
            let t = e.map((e) => s[e]);
            this.tri(...t.map((e) => [e[0], c(e), e[1]]), ...t.map((e) => [e[0] / i, e[1] / i]), n, !0);
          }
        }
        box(e, t, n, r, i, a, o, s = 0, c = 3, l) {
          let u = Math.cos(s),
            d = Math.sin(s),
            f = [
              [-r / 2, -a / 2],
              [r / 2, -a / 2],
              [r / 2, a / 2],
              [-r / 2, a / 2],
            ].map(([t, r]) => [e + t * u - r * d, n + t * d + r * u]);
          this.prism(f, t, t + i, o, l ? null : o, { metric: c });
        }
        prism(e, t, n, r, i, a = {}) {
          for (let i = 0; i < e.length; i++) {
            let o = e[i],
              s = e[(i + 1) % e.length];
            this.wall(o[0], o[1], s[0], s[1], t, n, r, a);
          }
          i != null && this.flat(e, n, i);
        }
        ring(e, t, n, r = 16, i = 0) {
          return [...Array(r)].map((a, o) => [e + Math.cos(i + (o / r) * 6.28318) * n, t + Math.sin(i + (o / r) * 6.28318) * n]);
        }
        frustum(e, t, n, r, i, a = 3) {
          for (let o = 0; o < e.length; o++) {
            let s = (o + 1) % e.length,
              c = e[o],
              l = e[s],
              u = t[s],
              d = t[o],
              f = Math.hypot(l[0] - c[0], l[1] - c[1]) / a,
              p = Math.hypot(r - n, c[0] - d[0], c[1] - d[1]) / a;
            this.quad([c[0], n, c[1]], [l[0], n, l[1]], [u[0], r, u[1]], [d[0], r, d[1]], 0, 0, f, p, i);
          }
        }
        cone(e, t, n, r, i = 3) {
          let a = e.reduce((e, t) => e + t[0], 0) / e.length,
            o = e.reduce((e, t) => e + t[1], 0) / e.length;
          for (let s = 0; s < e.length; s++) {
            let c = e[s],
              l = e[(s + 1) % e.length],
              u = Math.hypot(l[0] - c[0], l[1] - c[1]) / i,
              d = Math.hypot(n - t, c[0] - a, c[1] - o) / i;
            this.tri([c[0], t, c[1]], [a, n, o], [l[0], t, l[1]], [0, 0], [u / 2, d], [u, 0], r);
          }
        }
        scale(e, t) {
          let n = e.reduce((e, t) => e + t[0], 0) / e.length,
            r = e.reduce((e, t) => e + t[1], 0) / e.length;
          return e.map((e) => [n + (e[0] - n) * t, r + (e[1] - r) * t]);
        }
        dome(e, t, n, r, i = 8, a = 3) {
          let o = e,
            s = t;
          for (let c = 1; c <= i; c++) {
            let l = ((c / i) * Math.PI) / 2,
              u = Math.cos(l),
              d = t + Math.sin(l) * n;
            if (c == i) this.cone(o, s, d, r, a);
            else {
              let t = this.scale(e, u);
              (this.frustum(o, t, s, d, r, a), (o = t), (s = d));
            }
          }
        }
        meshes(e) {
          let t = [];
          for (let [k, n] of this.ch) {
            let r = new pc();
            (r.setAttribute(`position`, new H(n.p, 3)),
              r.setAttribute(
                `normal`,
                new ws(
                  Int8Array.from(n.n, (e) => Math.round(e * 127)),
                  3,
                  !0,
                ),
              ),
              r.setAttribute(`uv`, new H(n.u, 2)),
              r.setAttribute(`color`, new H(n.c, 3)),
              r.setAttribute(`aLay`, new H(n.l, 2)));
            let i = new gl(r, e);
            ((i.castShadow = i.receiveShadow = !0), (i.matrixAutoUpdate = !1), (i.key = k), t.push(i));
          }
          return (this.ch.clear(), t);
        }
      }));
  });
function i2(e, t, n, r, i) {
  let a = [n[0] - t[0], n[1] - t[1], n[2] - t[2]],
    o = Math.hypot(...a) || 1,
    s = a.map((e) => e / o),
    c = Math.abs(s[1]) > 0.9 ? [1, 0, 0] : [-s[2], 0, s[0]],
    l = Math.hypot(...c);
  c = c.map((e) => ((e / l) * r) / 2);
  let u = [s[1] * c[2] - s[2] * c[1], s[2] * c[0] - s[0] * c[2], s[0] * c[1] - s[1] * c[0]],
    d = [
      [1, 1],
      [-1, 1],
      [-1, -1],
      [1, -1],
    ].map(([e, t]) => [c[0] * e + u[0] * t, c[1] * e + u[1] * t, c[2] * e + u[2] * t]);
  for (let r = 0; r < 4; r++) {
    let a = d[r],
      s = d[(r + 1) % 4],
      c = [t[0] + a[0], t[1] + a[1], t[2] + a[2]],
      l = [t[0] + s[0], t[1] + s[1], t[2] + s[2]],
      u = [n[0] + s[0], n[1] + s[1], n[2] + s[2]],
      f = [n[0] + a[0], n[1] + a[1], n[2] + a[2]];
    e.quad(c, l, u, f, 0, 0, 0.2, o / 3, i);
  }
}
function a2(e, t, n, r) {
  let i = [];
  for (let a = 0; a < e.length; a++) {
    let o = e[a],
      s = e[(a + 1) % e.length],
      c = o[0] * t + o[1] * n - r,
      l = s[0] * t + s[1] * n - r;
    if ((c >= 0 && i.push(o), c >= 0 != l >= 0 && Math.abs(c - l) > 1e-6)) {
      let e = c / (c - l);
      i.push([o[0] + (s[0] - o[0]) * e, o[1] + (s[1] - o[1]) * e]);
    }
  }
  return i;
}
var LOOK;
function o2parts(e, L, n, r) {
  for (let i of L) {
    let t = n(i.p),
      a = t.length;
    if (((e.y = i.y), i.m < 1 && !c2.has(i.id))) {
      e.tint(`#c9bda8`);
      for (let n = 0; n < a; n++) e.wall(...t[n], ...t[(n + 1) % a], -6, 0, K.TRIM, { metric: 4 });
    }
    if (i.m < 3) for (let e = 0; e < a; e++) r(...t[e], ...t[(e + 1) % a], i.h);
    if (c2.has(i.id)) continue;
    let o = 0,
      s = [1e9, -1e9, 1e9, -1e9];
    for (let e of t) s = [Math.min(s[0], e[0]), Math.max(s[1], e[0]), Math.min(s[2], e[1]), Math.max(s[3], e[1])];
    o = Math.max(s[1] - s[0], s[3] - s[2]);
    let c = K.LIME,
      l = K.ROOF,
      u = { bay: 3.2, floor: 3.8 },
      d = `#ffffff`,
      f = o < 4;
    let look = (LOOK ??= looks(K))[i.lm];
    ((e.seed = i.id % 255),
      i.lm == `trinity`
        ? ((c = i.h > 13 ? K.ARCH : K.ASHLAR), (u = { bay: 3.4, floor: 9 }), (l = K.TILE))
        : i.lm == `bpl`
          ? ((c = K.ARCHG), (l = K.TILE))
          : i.lm == `oldsouth`
            ? ((c = K.ARCH), (u = { bay: 3.6, floor: 8 }), (l = K.SLATE), (d = [1.02, 0.92, 0.86]))
            : i.lm == `state`
              ? ((c = f ? K.WHITE : i.mat == `stone` ? K.LIME : K.BRICK),
                (l = i.rm == `copper` ? K.COPPER : K.SLATE),
                (u = { bay: 3.4, floor: 4.6 }),
                i.mat == `stone` && !f && (d = [1.15, 1.16, 1.2]))
              : i.lm == `parkst`
                ? ((c = K.BRICK), (l = K.SLATE), (u = { bay: 4, floor: 6 }))
                : i.lm == `hancock`
                  ? ((c = K.MIRROR), (u = { bay: 1.5, floor: 3.8 }))
                  : i.lm == `pru`
                    ? ((c = K.GRID), (u = { bay: 1.6, floor: 4.2 }), (d = [1.05, 1.06, 1.05]))
                    : i.lm == `huntington`
                      ? ((c = i.col == `white` || i.rm == `metal` ? K.WHITE : K.GLASS), (u = { bay: 1.8, floor: 4 }))
                      : ((c = i.mat == `glass` ? K.GLASS : i.mat == `concrete` ? K.GRID : i.mat == `brick` ? K.BRICK : K.LIME),
                        (u = { bay: 2.6, floor: 4.6 }),
                        i.rm == `glass` && (l = K.GLASS),
                        i.rm == `copper` && (l = K.COPPER),
                        i.rm == `metal` && (l = K.WHITE),
                        (d = i.mat == `brick` ? [1.06, 0.93, 0.88] : [1.04, 1, 0.94]),
                        i.rs == `gabled` && i.mat == `brick` && (l = K.SLATE),
                        // thin rings, drums, domes and steeples have no office windows
                        !look &&
                        c != K.GLASS &&
                        (i.h - i.m < 2.6 || i.rs == `dome` || (i.m > 18 && i.mat == `stone` && i.h - i.m < 12) || (o < 9 && i.h - i.m > o * 2.2))
                          ? i.mat == `brick` && i.rs != `dome` && o > 4
                            ? ((c = K.BLANK), (u = { metric: 5 }), (d = `#c2735e`))
                            : ((c = l = o < 9 ? K.WHITE : K.TRIM), (u = { metric: 4 }), (d = [1.05, 1.04, 1]))
                          : 0),
      look && ((c = look.w), (u = look.o), (d = look.d), (l = look.l ?? K.ROOF)),
      f && c != K.MIRROR && c != K.WHITE && ((c = i.lm == `trinity` || i.lm == `oldsouth` ? K.ASHLAR : K.TRIM), (u = { metric: 4 })),
      Array.isArray(d) ? e.col.setRGB(...d) : e.tint(d));
    let p = Math.min(i.rh || ([`gabled`, `hipped`].includes(i.rs) ? 4 : 0), i.h - 0.5),
      m = i.h - p;
    (t.reduce((e, t) => e + t[0], 0) / a, t.reduce((e, t) => e + t[1], 0) / a);
    let h = (t, n, r) => {
        for (let a = 0; a < t.length; a++) {
          let o = t[a],
            s = t[(a + 1) % t.length];
          if (r && r(o, s)) continue;
          let l = n(o),
            d = n(s),
            p = Math.min(l, d);
          if (i.lm == `bpl` && !f) {
            if ((e.col.clone(), i.id == 0xe6b7ea8 && Math.hypot(s[0] - o[0], s[1] - o[1]) > 40)) {
              let t = (e) => [o[0] + (s[0] - o[0]) * e, o[1] + (s[1] - o[1]) * e];
              (e.wall(...o, ...t(0.41), i.m, 7, K.TRIM, { metric: 4 }),
                e.wall(...t(0.41), ...t(0.59), i.m, 7, K.DOORG, { bay: 4, floor: 99 }),
                e.wall(...t(0.59), ...s, i.m, 7, K.TRIM, { metric: 4 }));
            } else e.wall(...o, ...s, i.m, 7, K.TRIM, { metric: 4 });
            (e.wall(...o, ...s, 7, p - 1.4, c, { bay: 4.2, floor: 99 }), e.wall(...o, ...s, p - 1.4, p, K.TRIM, { metric: 4 }));
          } else e.wall(...o, ...s, i.m, p, c, u);
          if (Math.abs(l - d) > 0.05) {
            let t = l > d ? o : s;
            e.tri(
              [o[0], p, o[1]],
              [t[0], Math.max(l, d), t[1]],
              [s[0], p, s[1]],
              [0, 0],
              [0.5, 0.6],
              [1, 0],
              [K.ARCH, K.BRICK, K.LIME].includes(c) ? K.TRIM : c,
            );
          }
        }
      },
      g = () => {
        e.tint(`#ffffff`);
      };
    if (i.rs == `skillion` && p) {
      let n = ((i.rd || 0) * Math.PI) / 180,
        r = Math.sin(n),
        a = -Math.cos(n),
        o = t.map((e) => e[0] * r + e[1] * a),
        s = Math.min(...o),
        c = Math.max(...o),
        u = (e) => i.h - (p * (e[0] * r + e[1] * a - s)) / (c - s);
      (h(t, u), g(), e.flat(t, u, l));
    } else if ((i.rs == `gabled` || i.rs == `round`) && p && a < 30) {
      let n = 0,
        r = 1,
        o = 0;
      for (let e = 0; e < a; e++) {
        let i = t[e],
          s = t[(e + 1) % a],
          c = Math.hypot(s[0] - i[0], s[1] - i[1]);
        c > n && ((n = c), (r = (s[0] - i[0]) / c), (o = (s[1] - i[1]) / c));
      }
      i.ro && ([r, o] = [-o, r]);
      let s = -o,
        c = r,
        u = t.map((e) => e[0] * s + e[1] * c),
        d = Math.min(...u),
        f = Math.max(...u),
        m = (d + f) / 2,
        _ = (f - d) / 2,
        v = (e) => i.h - (p * Math.abs(e[0] * s + e[1] * c - m)) / _,
        y = (e) => Math.abs(e[0] * s + e[1] * c - m) < 0.02,
        b = e.col.clone();
      for (let n of [1, -1]) {
        let r = a2(t, s * n, c * n, m * n);
        r.length < 3 || (e.col.copy(b), h(r, v, (e, t) => y(e) && y(t)), g(), e.flat(r, v, l));
      }
    } else if (i.rs == `pyramidal` && p) (h(t, () => m), g(), e.cone(t, m, i.h, l));
    else if (i.rs == `dome` && p) (h(t, () => m), g(), e.dome(t, m, p, l));
    else if (i.rs == `hipped` && p) {
      (h(t, () => m), g());
      let n = e.scale(t, 0.45);
      (e.frustum(t, n, m, i.h, l), e.flat(n, i.h, l));
    } else (h(t, () => i.h), g(), e.flat(t, i.h, [K.TILE, K.COPPER, K.SLATE, K.SEATS, K.TRIM, K.WHITE].includes(l) ? l : K.ROOF));
    // an overhang has an underside
    if (look && i.m > 5 && i.lm != `seat`)
      for (let n of tf.triangulateShape(
        t.map((e) => new z(...e)),
        [],
      ))
        e.tri(...n.map((e) => [t[e][0], i.m, t[e][1]]), [0, 0], [1, 0], [1, 1], K.TRIM);
  }
}
function o2(e, t, { pts: n, addSeg: r, addCirc: i, bridges: a, H: o, deckY: s }) {
  let c = {};
  for (let e of t.lparts) c[e.lm] ??= e.y;
  o2parts(e, t.lparts, n, r);
  e.y = 0;
  fieldProps(e, t.props || [], { K, rod: i2, f2: r, p2: i, q: o });
  let l = (e, t, n, r = s2) => {
      let i = Math.cos(r),
        a = Math.sin(r);
      return [
        [-n, -n],
        [n, -n],
        [n, n],
        [-n, n],
      ].map(([n, r]) => [e + n * i - r * a, t + n * a + r * i]);
    },
    u = (t, n, r, i) => {
      for (let [a, o, s, c, u, d, f] of r) {
        let r = c == 4 ? l(t, n, s, i) : e.ring(t, n, s, c, i + 0.39);
        (e.prism(r, a, o, u, K.TRIM, d ? { bay: d, floor: f || 99 } : { metric: 4 }), e.prism(e.scale(r, 1.07), o - 0.5, o, K.TRIM, K.TRIM, { metric: 4 }));
      }
    };
  e.y = c.trinity;
  {
    let t = -260.5;
    (e.tint(`#ffffff`),
      e.prism(l(t, 345, 7.4), 24, 47, K.ARCH, null, { bay: 3.7, floor: 11 }),
      e.prism(l(t, 345, 7.800000000000001), 46, 47.4, K.ASHLAR, K.ASHLAR, { metric: 4 }));
    let n = e.ring(t, 345, 8.88, 8, 0.03600000000000003);
    (e.cone(n, 47.2, 62, K.TILE), e.cone(e.ring(t, 345, 0.5, 6), 61, 65.5, K.GOLD));
    for (let n of l(t, 345, 7.4)) {
      let t = e.ring(...n, 1.75, 8);
      (e.prism(t, 22, 50, K.ASHLAR, null, { metric: 4 }), e.cone(e.scale(t, 1.15), 50, 55.5, K.TILE));
    }
    for (let t of l(-280, 340.5, 5.5)) {
      let n = e.ring(...t, 1.3, 8);
      (e.prism(n, 0, 17, K.ASHLAR, null, { metric: 4 }), e.cone(e.scale(n, 1.15), 17, 21, K.TILE));
    }
  }
  e.y = c.oldsouth;
  {
    (e.col.setRGB(1.02, 0.9, 0.84),
      u(
        -460,
        320.5,
        [
          [0, 34, 4.7, 4, K.ASHLAR],
          [34, 46, 4.6, 4, K.ARCH, 4.6],
          [46, 58, 4.5, 4, K.ARCH, 3],
        ],
        s2,
      ),
      e.tint(`#ffffff`),
      e.cone(l(-460, 320.5, 4.9), 58, 74, K.SLATE));
    for (let t of l(-460, 320.5, 4.4)) {
      let n = e.ring(...t, 0.8, 6);
      (e.prism(n, 56, 61, K.ASHLAR, null, { metric: 4 }), e.cone(n, 61, 65, K.SLATE));
    }
    let t = e.ring(-474.5, 311, 5.2, 8, 0.03600000000000003);
    (e.prism(t, 16, 30, K.ARCH, K.TRIM, { bay: 4, floor: 99 }),
      e.dome(e.scale(t, 1.08), 30, 8, K.COPPER),
      e.cone(e.ring(-474.5, 311, 0.7, 6), 37.5, 43, K.COPPER));
  }
  e.y = c.state;
  {
    let t = 725.5,
      n = -574.5;
    e.col.setRGB(1.05, 1.05, 1.05);
    let r = e.ring(t, n, 8.2, 24);
    e.prism(r, 18, 27.5, K.WHITE, K.WHITE, { metric: 4 });
    for (let r = 0; r < 24; r++) {
      let i = (r / 24) * 6.283;
      e.prism(e.ring(t + Math.cos(i) * 8.7, n + Math.sin(i) * 8.7, 0.38, 6), 20, 27.5, K.WHITE, null, { metric: 4 });
    }
    (e.prism(e.ring(t, n, 9.4, 24), 27.3, 28.5, K.WHITE, K.WHITE, { metric: 4 }),
      e.tint(`#ffffff`),
      e.dome(e.ring(t, n, 8.4, 32), 28.5, 9.6, K.GOLD, 10),
      e.prism(e.ring(t, n, 1.7, 8), 37.6, 41, K.WHITE, K.WHITE, { metric: 4 }),
      e.dome(e.ring(t, n, 1.8, 12), 41, 1.7, K.GOLD, 5),
      e.cone(e.ring(t, n, 0.35, 6), 42.4, 46, K.GOLD));
  }
  {
    let t = [0.981, -0.196],
      n = [0.196, 0.981],
      i = [727.5, -558.5],
      a = (e, r) => [i[0] + t[0] * e + n[0] * r, i[1] + t[1] * e + n[1] * r],
      o = (e, t, n) => [a(-e, t), a(e, t), a(e, n), a(-e, n)];
    e.tint(`#ffffff`);
    let s = o(15, -3, 3.4);
    (e.col.setRGB(1, 0.62, 0.5),
      e.prism(s, -4, 6.6, K.ARCHG, null, { bay: 3.3, floor: 99 }),
      e.col.setRGB(1.05, 1.05, 1.05),
      e.flat(s, 6.6, K.WHITE),
      e.prism(o(15.3, -3, 3.7), 6.4, 6.9, K.WHITE, K.WHITE, { metric: 4 }));
    for (let t = 0; t < 12; t++) {
      let n = a(-13.8 + (t * 27.6) / 11, 2.4);
      (e.prism(e.ring(...n, 0.42, 10), 6.9, 14.4, K.WHITE, null, { metric: 4 }), e.prism(e.ring(...n, 0.58, 8), 14, 14.5, K.WHITE, null, { metric: 4 }));
    }
    (e.prism(o(15.3, -3, 3.3), 14.5, 16.4, K.WHITE, K.WHITE, { metric: 4 }),
      e.prism(o(15.8, -3, 3.8), 16.2, 16.7, K.WHITE, K.WHITE, { metric: 4 }),
      e.tint(`#ffffff`));
    for (let e = 0; e < 4; e++) r(...s[e], ...s[(e + 1) % 4], 20);
  }
  e.y = c.parkst;
  {
    let t = 868.5,
      n = -420.5;
    (e.tint(`#ffffff`),
      u(t, n, [[-3, 25, 4.2, 4, K.BRICK, 3.6, 6]], 0.89),
      e.col.setRGB(1.06, 1.06, 1.06),
      u(
        t,
        n,
        [
          [25, 33, 3.5, 4, K.WHITE],
          [33, 41, 3, 8, K.WHITE],
          [41, 48, 2.2, 8, K.WHITE],
        ],
        0.89,
      ));
    for (let [r, i, a, o] of [
      [34, 3.2, 8, 6],
      [42, 2.4, 8, 5],
      [26, 3.7, 4, 6],
    ])
      for (let s = 0; s < a; s++) {
        let c = 0.89 + ((s + 0.5) / a) * 6.283;
        (e.tint(`#54606a`), e.box(t + Math.cos(c) * i * 0.93, r, n + Math.sin(c) * i * 0.93, 0.35, o, i * 0.42, K.TRIM, c), e.col.setRGB(1.06, 1.06, 1.06));
      }
    (e.cone(e.ring(t, n, 2.1, 8, 0.89), 48, 66, K.WHITE), e.tint(`#ffffff`), e.box(t, 66, n, 0.18, 2, 0.9, K.GOLD, 0.89));
  }
  e.y = o(80, 103);
  {
    let t = () => e.col.setRGB(0.8, 0.62, 0.52);
    (t(),
      u(
        80,
        103,
        [
          [0, 27, 4.3, 4, K.ASHLAR],
          [27, 35, 3.8, 4, K.ARCH, 3.6],
          [35, 43, 2.9, 8, K.ARCH, 2.6],
        ],
        s2,
      ),
      t(),
      e.cone(e.ring(80, 103, 2.8, 8, s2), 43, 58.5, K.TRIM));
    for (let t of l(80, 103, 4)) e.cone(e.ring(...t, 0.6, 6), 27, 31.5, K.TRIM);
    for (let e of [[0, 18.5]]) r(75, 98, 84, 98, 40);
  }
  ((e.y = o(-55.5, 354.5)), e.col.setRGB(0.7, 0.72, 0.75), e.prism(e.ring(-55.5, 354.5, 1.1, 8), 148, 176, K.WHITE, null, { metric: 4 }), (e.y = c.huntington));
  {
    e.tint(`#ffffff`);
    let t = e.ring(-737.5, 724, 16.5, 28);
    for (let n = 0; n < 14; n++) {
      let r = t[n * 2],
        i = [];
      for (let e = 0; e <= 6; e++) {
        let t = ((e / 6) * Math.PI) / 2,
          n = Math.cos(t);
        i.push([-737.5 + (r[0] + 737.5) * n, 148 + Math.sin(t) * 17, 724 + (r[1] - 724) * n]);
      }
      for (let t = 0; t < 6; t++) i2(e, i[t], i[t + 1], 0.8, K.WHITE);
    }
    for (let [n, r] of [
      [148, 1],
      [153, 0.95],
      [158, 0.8],
      [162, 0.57],
    ]) {
      let i = e.scale(t, r);
      for (let t = 0; t < 28; t++) i2(e, [i[t][0], n, i[t][1]], [i[(t + 1) % 28][0], n, i[(t + 1) % 28][1]], 0.5, K.WHITE);
    }
  }
  e.y = 0;
  for (let t of a) {
    let n = (e) => {
        let n = e * t.len;
        for (let e = 1; e < t.q.length; e++) {
          let r = t.q[e - 1],
            i = t.q[e],
            a = Math.hypot(i[0] - r[0], i[1] - r[1]);
          if (n <= a || e == t.q.length - 1) {
            let e = Math.min(1, n / a);
            return [r[0] + (i[0] - r[0]) * e, r[1] + (i[1] - r[1]) * e, (i[0] - r[0]) / a, (i[1] - r[1]) / a];
          }
          n -= a;
        }
      },
      r = Math.max(8, Math.round(t.len / 2)),
      i = t.w / 2;
    for (let a = 0; a < r; a++) {
      let o = n(a / r),
        c = n((a + 1) / r),
        l = s(t, a / r),
        u = s(t, (a + 1) / r),
        d = (e, t, n) => [e[0] - e[3] * i * t, n, e[1] + e[2] * i * t];
      e.tint(`#b9ab95`);
      let f = d(o, 1, l),
        p = d(c, 1, u),
        m = d(c, -1, u),
        h = d(o, -1, l);
      (e.tri(f, p, m, [0, 0], [1, 0], [1, 1], K.TRIM, !0), e.tri(f, m, h, [0, 0], [1, 1], [0, 1], K.TRIM, !0));
      for (let n of [1, -1]) {
        e.tint(t.main ? `#8fb3a4` : `#8b8d8a`);
        let r = d(o, n, l),
          i = d(c, n, u);
        (e.quad([r[0], l - 0.5, r[2]], [i[0], u - 0.5, i[2]], [i[0], u + 0.06, i[2]], [r[0], l + 0.06, r[2]], 0, 0, 1, 0.2, K.WHITE),
          e.quad([i[0], u - 0.5, i[2]], [r[0], l - 0.5, r[2]], [r[0], l + 0.06, r[2]], [i[0], u + 0.06, i[2]], 0, 0, 1, 0.2, K.WHITE),
          i2(e, [r[0], l + 1.1, r[2]], [i[0], u + 1.1, i[2]], 0.1, K.WHITE),
          i2(e, [r[0], l + 0.3, r[2]], [i[0], u + 0.3, i[2]], 0.06, K.WHITE));
        for (let t = 0; t < 4; t++) {
          let n = t / 4,
            a = [r[0] + (i[0] - r[0]) * n, l + (u - l) * n, r[2] + (i[2] - r[2]) * n];
          i2(e, a, [a[0], a[1] + 1.1, a[2]], t ? 0.04 : 0.09, K.WHITE);
        }
      }
    }
    if (t.main) {
      let r = [0.24, 0.76];
      for (let a of [1, -1]) {
        let o = [];
        for (let c of r) {
          let r = n(c),
            u = s(t, c),
            d = r[0] - r[3] * (i + 0.35) * a,
            f = r[1] + r[2] * (i + 0.35) * a;
          (e.tint(`#c9bda8`),
            e.prism(l(d, f, 0.55, Math.atan2(r[3], r[2])), u - 3, u + 3.6, K.ASHLAR, K.TRIM, { metric: 3 }),
            e.prism(l(d, f, 0.72, Math.atan2(r[3], r[2])), u + 3.5, u + 3.9, K.TRIM, K.TRIM, { metric: 3 }),
            e.dome(e.ring(d, f, 0.36, 8), u + 3.9, 0.6, K.TRIM, 4),
            o.push([d, u + 3.4, f]));
        }
        let c = (t, n, r) => {
          let i = null;
          for (let a = 0; a <= 12; a++) {
            let o = a / 12,
              s = [t[0] + (n[0] - t[0]) * o, t[1] + (n[1] - t[1]) * o - r * 4 * o * (1 - o), t[2] + (n[2] - t[2]) * o];
            (e.tint(`#8fb3a4`), i && i2(e, i, s, 0.09, K.WHITE), (i = s));
          }
        };
        c(o[0], o[1], 1.3);
        for (let [e, r] of [
          [0, 0],
          [1, 1],
        ]) {
          let l = n(r);
          c(o[e], [l[0] - l[3] * i * a, s(t, r) + 1.1, l[1] + l[2] * i * a], 0.25);
        }
      }
    }
  }
  e.tint(`#ffffff`);
}
var s2,
  c2,
  l2 = e(() => {
    (e2(), (s2 = -0.354), (c2 = new Set([815753669, 815753678, 815753679, 815753680, 815753681, 0xe52f0cc, 0xe52f0cf, 0xe5557a6, 0xe5630c5])));
  }),
  u2 = t({
    CURB: () => T2,
    D: () => W,
    H: () => q,
    RL: () => g4,
    SURF: () => T4,
    addCirc: () => p2,
    addSeg: () => f2,
    bridges: () => c4,
    buildCity: () => S2,
    collide: () => m2,
    deckY: () => _4,
    heightAt: () => _2,
    isRow: () => a3,
    lie: () => d2,
    mapCanvas: () => C4,
    mapSize: () => S4,
    pip: () => w2,
    pts: () => C2,
    ramps: () => h4,
    roadDist: () => m4,
    segNear: () => E2,
    sight: () => h2,
    streetY: () => g2,
    surface: () => E4,
  });
function d2(e, t, n, r, i = 0) {
  (t4.set(q(t - 1.5, n) - q(t + 1.5, n), 3, q(t, n - 1.5) - q(t, n + 1.5)).normalize(),
    n4.set(Math.cos(r), 0, Math.sin(r)),
    r4.crossVectors(n4, t4).normalize(),
    n4.crossVectors(t4, r4),
    e.position.set(t, q(t, n) + i, n),
    e.quaternion.setFromRotationMatrix(i4.makeBasis(n4, t4, r4)));
}
function f2(e, t, n, r, i = 99, a = 0) {
  let o = (lastSeg = { ax: e, az: t, bx: n, bz: r, h: i, kind: a, tk: tkNow });
  for (let i = Math.floor((Math.min(e, n) - 1) / a4); i <= Math.floor((Math.max(e, n) + 1) / a4); i++)
    for (let e = Math.floor((Math.min(t, r) - 1) / a4); e <= Math.floor((Math.max(t, r) + 1) / a4); e++) {
      let t = i * 4096 + e,
        n = o4.get(t);
      (n || o4.set(t, (n = { s: [], c: [] })), n.s.push(o));
    }
}
var lastSeg;
var tkNow = null; // block that owns the obstacles being registered
function p2(e, t, n) {
  let r = Math.floor(e / a4) * 4096 + Math.floor(t / a4),
    i = o4.get(r);
  (i || o4.set(r, (i = { s: [], c: [] })), i.c.push([e, t, n, tkNow]));
}
function m2(e, t, n = 0) {
  let r = null,
    up = aloft(e.x, e.z, e.y, 1.1),
    onDeck = e.y !== void 0 && deck(e.x, e.z, e.y) > -1e8,
    i = Math.floor(e.x / a4),
    a = Math.floor(e.z / a4);
  for (let o = i - 1; o <= i + 1; o++)
    for (let i = a - 1; i <= a + 1; i++) {
      let a = o4.get(o * 4096 + i);
      if (a) {
        for (let i of a.s) {
          if (n > i.h * 0.55 || (i.dk ? e.y === void 0 || e.y < i.dk[0] - 1.9 || e.y > i.dk[1] + 0.9 : up || (onDeck && i.kind == 2))) continue;
          let [a, o] = E2(e.x, e.z, i.ax, i.az, i.bx, i.bz),
            s = e.x - a,
            c = e.z - o,
            l = Math.hypot(s, c);
          l < t && l > 1e-5 && ((e.x = a + (s / l) * t), (e.z = o + (c / l) * t), (r = { nx: s / l, nz: c / l, kind: i.kind }));
        }
        for (let n of up ? [] : a.c) {
          let i = e.x - n[0],
            a = e.z - n[1],
            o = Math.hypot(i, a),
            s = t + n[2];
          o < s && o > 1e-5 && ((e.x = n[0] + (i / o) * s), (e.z = n[1] + (a / o) * s), (r = { nx: i / o, nz: a / o, kind: 1 }));
        }
      }
    }
  return r;
}
function h2(e, t, n, r) {
  let i = 1,
    a = new Set(),
    o = Math.ceil(Math.hypot(n - e, r - t) / 8) + 1;
  for (let s = 0; s <= o; s++) {
    let c = Math.floor((e + ((n - e) * s) / o) / a4),
      l = Math.floor((t + ((r - t) * s) / o) / a4),
      u = c * 4096 + l;
    if (!a.has(u)) {
      a.add(u);
      for (let a of o4.get(u)?.s || []) {
        if (a.h < 5) continue;
        let o = n - e,
          s = r - t,
          c = a.bx - a.ax,
          l = a.bz - a.az,
          u = o * l - s * c;
        if (Math.abs(u) < 1e-6) continue;
        let d = ((a.ax - e) * l - (a.az - t) * c) / u,
          f = ((a.ax - e) * s - (a.az - t) * o) / u;
        d > 0 && d < i && f >= 0 && f <= 1 && (i = d);
      }
    }
  }
  return i;
}
function g2(e, t) {
  let n = p4(e, t),
    r = q(e, t);
  if (!n) return r;
  let i = m4(e, t);
  if (i <= 0) return r - T2;
  if (i < 1.35)
    for (let i of n.r) {
      let n = (e - i.x) * i.nx + (t - i.z) * i.nz;
      if (Math.abs((t - i.z) * i.nx - (e - i.x) * i.nz) < i.hw && n < 1.35) return r - T2 * (1 - Math.max(0, n) / g4);
    }
  return r;
}
// ---- bridges as a second level. Whoever moves carries its own height (y); a deck counts only for those already up on it
// or just at its foot, so traffic passes freely beneath.
var spanCells = null;
function spanGrid() {
  spanCells = new Map();
  W.pieces = [];
  let at = new Map(),
    K = (p) => Math.round(p[0] * 10) + `,` + Math.round(p[1] * 10),
    add = (p, dx, dz) => (at.get(K(p)) || at.set(K(p), []).get(K(p))).push([dx, dz]);
  // a sidewalk that pinches in for a few metres and widens again keeps its width
  let even = (w) => w.map((v, i) => (v < 0 ? 0 : Math.max(v, Math.min(Math.max(...w.slice(Math.max(0, i - 10), i + 1)), Math.max(...w.slice(i, i + 11))))));
  for (let s of W.spans) s.k == 1 && ((s.l = even(s.l)), (s.r = even(s.r)));
  for (let s of W.spans)
    for (let i = 1; i < s.q.length; i++) {
      let [a, b] = [s.q[i - 1], s.q[i]],
        L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 0.01,
        u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
      (add(a, ...u), add(b, -u[0], -u[1]));
      W.pieces.push({ s, i: i - 1, a, b, L, u, ha: s.h[i - 1], hb: s.h[i], c: s.w / 2, l: s.l[i - 1], r: s.r[i - 1], e: s.e[i - 1], k: s.k });
    }
  // corner directions, shared by pieces that meet two by two
  let miter = (p, u, sg) => {
    let o = at.get(K(p));
    if (o.length != 2) return [-u[1], u[0]];
    let v = o.find((e) => Math.hypot(e[0] - u[0] * sg, e[1] - u[1] * sg) > 1e-6) || o[1],
      d = [u[0] - v[0] * sg, u[1] - v[1] * sg],
      l = Math.hypot(...d);
    if (l < 0.5) return [-u[1], u[0]];
    let n = [-d[1] / l, d[0] / l],
      c = Math.max(0.5, n[0] * -u[1] + n[1] * u[0]);
    return [n[0] / c, n[1] / c];
  };
  for (let p of W.pieces) {
    ((p.na = miter(p.a, p.u, 1)),
      (p.nb = miter(p.b, p.u, -1)),
      (p.ja = at.get(K(p.a)).length),
      (p.jb = at.get(K(p.b)).length),
      (p.ka = K(p.a)),
      (p.kb = K(p.b)));
    let m = p.c + Math.max(p.l, p.r) + 0.3;
    for (let i = Math.floor((Math.min(p.a[0], p.b[0]) - m) / 16); i <= Math.floor((Math.max(p.a[0], p.b[0]) + m) / 16); i++)
      for (let j = Math.floor((Math.min(p.a[1], p.b[1]) - m) / 16); j <= Math.floor((Math.max(p.a[1], p.b[1]) + m) / 16); j++) {
        let k = i * 4096 + j;
        (spanCells.get(k) || spanCells.set(k, []).get(k)).push(p);
      }
  }
}
// highest deck surface at a spot that is not above y + 0.7
var deckHit = null;
function deck(x, z, y = 1e9) {
  spanCells || spanGrid();
  let l = spanCells.get(Math.floor(x / 16) * 4096 + Math.floor(z / 16)),
    best = -1e9,
    cap = -1e9,
    capHit = null,
    caps = null;
  if (l)
    for (let p of l) {
      let [cx, cz, t] = E2(x, z, p.a[0], p.a[1], p.b[0], p.b[1]),
        d = Math.hypot(x - cx, z - cz),
        lat = (x - p.a[0]) * -p.u[1] + (z - p.a[1]) * p.u[0];
      if (d > p.c + (lat > 0 ? p.l : p.r) + 0.12) continue;
      let h = p.ha + (p.hb - p.ha) * t;
      (p.k == 1 || p.k == 2) && (h -= p.k == 2 ? T2 : T2 * Math.max(0, Math.min(1, (p.c + 0.3 - Math.abs(lat)) / 0.3)));
      if (h > y + 0.7) continue;
      // past the end of a piece only the wedge at a bend counts: the spot must lie past the ends of two pieces that meet there
      if ((t <= 0 || t >= 1) && Math.abs((x - cx) * p.u[0] + (z - cz) * p.u[1]) > 0.03) {
        if ((t <= 0 ? p.ja : p.jb) > 1) (caps ||= []).push(t <= 0 ? p.ka : p.kb, h, p);
      } else h > best && ((best = h), (deckHit = p));
    }
  if (caps)
    for (let i = 0; i < caps.length; i += 3)
      for (let j = 0; j < caps.length; j += 3) j != i && caps[j] == caps[i] && caps[i + 1] > cap && ((cap = caps[i + 1]), (capHit = caps[i + 2]));
  if (cap > best + 1.2) ((best = cap), (deckHit = capHit));
  return best;
}
// is this mover up on a deck, clear of the ground?
var aloft = (x, z, y, m = 0.6) => y !== void 0 && y - q(x, z) > m && deck(x, z, y) > y - 1.2,
  nearLevel = (a, b) => a.ly === void 0 || b.ly === void 0 || Math.abs(a.ly - b.ly) < 2.2,
  // the height to start from on a street edge: its deck when the edge is a bridge
  startY = (e) => (e.k & 4096 ? 99 : void 0),
  stepY = (e, k) => ((e.ly = _2(e.x, e.z, k & 4096 && e.ly !== void 0 ? e.ly + 0.8 : e.ly)), e.ly);
// sets a vehicle on its wheels, on the street or on a deck
function seat(o, x, z, h, y, i) {
  if (!aloft(x, z, y, 0.1)) return d2(o, x, z, h, i);
  let c = Math.cos(h),
    s = Math.sin(h),
    a = _2(x + c * 1.4, z + s * 1.4, y + 0.3),
    b = _2(x - c * 1.4, z - s * 1.4, y + 0.3);
  (Math.abs(a - y) > 0.6 && (a = y), Math.abs(b - y) > 0.6 && (b = y));
  (o.position.set(x, y + 0.02, z), o.rotation.set(0, -h, Math.atan2(a - b, 2.8), `YXZ`));
}
// the bridge itself: slab, roadway, sidewalks, railings, piers
function bridgeMesh(x, p) {
  let { s, a, b, ha, hb, u, k, na, nb, L } = p,
    foot = k == 0 || k == 4,
    fied = /Fiedler/.test(s.n),
    apple = /Appleton/.test(s.n),
    P = (o, y = 0) => [a[0] + na[0] * o, ha + y, a[1] + na[1] * o],
    Q = (o, y = 0) => [b[0] + nb[0] * o, hb + y, b[1] + nb[1] * o],
    [ol, or] = [p.c + p.l, -p.c - p.r],
    top = (o1, o2, y) => x.quad(P(o1, y), Q(o1, y), Q(o2, y), P(o2, y), 0, 0, L / 3, Math.abs(o1 - o2) / 3, top.m, !0),
    wall = (o, y0, y1, yb0 = y0) => {
      (x.quad(P(o, y0), Q(o, yb0), Q(o, y1), P(o, y1), 0, 0, 1, 0.3, K.WHITE), x.quad(Q(o, yb0), P(o, y0), P(o, y1), Q(o, y1), 0, 0, 1, 0.3, K.WHITE));
    },
    slab = fied || apple ? `#e6e3dc` : foot ? `#a9a59b` : `#a39e94`,
    th = foot ? 0.5 : 0.85,
    ga = q(...a),
    gb = q(...b),
    low = Math.min(ha - ga, hb - gb);
  top.m = K.WHITE;
  if (k == 4) {
    let n = Math.max(1, Math.round(Math.abs(hb - ha) / 0.165));
    x.tint(`#b4afa4`);
    for (let i = 0; i < n; i++) {
      let at = (o, t, h) => [a[0] + (b[0] - a[0]) * t - u[1] * o, h, a[1] + (b[1] - a[1]) * t + u[0] * o],
        h0 = ha + ((hb - ha) * i) / n,
        h1 = ha + ((hb - ha) * (i + 1)) / n,
        h = (h0 + h1) / 2,
        e = hb > ha ? i / n : (i + 1) / n;
      x.quad(at(ol, i / n, h), at(ol, (i + 1) / n, h), at(or, (i + 1) / n, h), at(or, i / n, h), 0, 0, 1, 1, K.WHITE, !0);
      let r = Math.abs(hb - ha) / n / 2 + 0.02;
      x.quad(at(ol, e, h - 2 * r), at(or, e, h - 2 * r), at(or, e, h), at(ol, e, h), 0, 0, 1, 0.1, K.WHITE);
      x.quad(at(or, e, h - 2 * r), at(ol, e, h - 2 * r), at(ol, e, h), at(or, e, h), 0, 0, 1, 0.1, K.WHITE);
    }
  } else if (foot) (x.tint(fied ? `#d9d5cc` : apple ? `#c9c6be` : `#b7b2a7`), (top.m = K.SLAB), top(ol, or, 0));
  else if (k == 5) (x.tint(`#6f675e`), top(ol, or, 0));
  else {
    let c = p.c;
    (x.tint(k == 2 ? `#55575e` : `#505259`), (top.m = K.TAR), top(c, -c, -T2), (top.m = K.SLAB));
    x.tint(`#bdb8ad`);
    for (let [o, w] of [
      [c, p.l],
      [-c, p.r],
    ])
      (w > 0.05 && top(o, o + Math.sign(o) * w, 0), wall(o, -T2, 0));
    let line = (o, w, col, t0 = 0, t1 = 1) => {
      let A = P(o - w / 2, -T2 + 0.025),
        B = P(o + w / 2, -T2 + 0.025),
        C = Q(o + w / 2, -T2 + 0.025),
        D = Q(o - w / 2, -T2 + 0.025),
        m = (e, t, n) => e.map((v, i) => v + (t[i] - v) * n);
      (x.tint(col), x.quad(m(A, D, t0), m(A, D, t1), m(B, C, t1), m(B, C, t0), 0, 0, 1, 0.1, K.WHITE, !0));
    };
    if (Math.max(ha - ga, hb - gb) < 0.5);
    else if (k == 2) {
      (line(c - 0.3, 0.13, `#e6e3da`), line(0.3 - c, 0.13, `#e6e3da`));
      let n = Math.max(1, Math.round((2 * c) / 3.5));
      if (p.i % 3 == 0) for (let i = 1; i < n; i++) line(-c + (2 * c * i) / n, 0.13, `#e6e3da`);
    } else if (k == 1) {
      if (!s.o && c > 2.8) (line(0.12, 0.1, `#d8a93a`), line(-0.12, 0.1, `#d8a93a`));
      else if (c > 3.2 && p.i % 3 == 0) line(0, 0.12, `#e6e3da`);
      if (s.b && c > 3.6) for (let o of [c - 1.7, 1.7 - c]) line(o, 0.13, `#e6e3da`);
    }
  }
  // sides and underside; low down the bank is walled to the ground
  let ya = ha - ga < 2.3 ? Math.min(-th, ga - ha - 0.5) : -th,
    yb = hb - gb < 2.3 ? Math.min(-th, gb - hb - 0.5) : -th;
  for (let [o, bit] of [
    [ol, 1],
    [or, 2],
  ]) {
    x.tint(slab);
    if (low < 2.3 && low > -1) wall(o, ya, 0, yb);
    else wall(o, -th, 0);
    if (!(p.e & bit) || Math.max(ha - ga, hb - gb) < 0.45) continue;
    let H = k == 2 ? 0.85 : foot ? 1.15 : 1.15;
    if (k == 2) (wall(o, 0, H), (top.m = K.WHITE), top(o - 0.12 * Math.sign(o), o + 0.12 * Math.sign(o), H));
    else {
      let base = fied ? 0.55 : foot ? 0.12 : 0.42;
      (wall(o, 0, base), wall(o - 0.16 * Math.sign(o), 0, base), top(o, o - 0.16 * Math.sign(o), base));
      x.tint(fied || apple ? `#f1efe9` : foot ? `#59625f` : `#4c5653`);
      let i = o - 0.08 * Math.sign(o);
      i2(x, P(i, H), Q(i, H), 0.08, K.WHITE);
      if (!fied) i2(x, P(i, (H + base) / 2), Q(i, (H + base) / 2), 0.045, K.WHITE);
      for (let t of [0, 0.5]) {
        let m = (y) => P(i, y).map((v, n) => v + (Q(i, y)[n] - v) * t);
        i2(x, m(base), m(H), 0.06, K.WHITE);
      }
    }
    let A = P(o - 0.1 * Math.sign(o)),
      B = Q(o - 0.1 * Math.sign(o));
    (f2(A[0], A[2], B[0], B[2], 1.3, 3), (lastSeg.dk = [Math.min(ha, hb), Math.max(ha, hb)]));
  }
  if (low >= 1.2) {
    x.tint(`#8d897f`);
    x.quad(P(or, -th), P(ol, -th), Q(ol, -th), Q(or, -th), 0, 0, 1, 1, K.WHITE);
  }
  // an open end is closed with an abutment wall
  for (let [j, S, y] of [
    [p.ja, P, ya],
    [p.jb, Q, yb],
  ])
    if (j == 1) {
      let [A, B, C, D] = [S(ol, Math.min(y, -th)), S(or, Math.min(y, -th)), S(or, -0.02), S(ol, -0.02)];
      (x.tint(slab), x.quad(A, B, C, D, 0, 0, 1, 1, K.WHITE), x.quad(B, A, D, C, 0, 0, 1, 1, K.WHITE));
    }
  // where three ramps meet
  if (foot && p.jb > 2) {
    x.tint(fied ? `#d9d5cc` : `#b7b2a7`);
    for (let i = 0; i < 10; i++) {
      let c = (i) => [b[0] + Math.cos(i * 0.6283) * p.c, hb - 0.01, b[1] + Math.sin(i * 0.6283) * p.c];
      x.tri([b[0], hb - 0.01, b[1]], c(i), c(i + 1), [0, 0], [1, 0], [0, 1], K.WHITE, !0);
    }
  }
  let mx = (a[0] + b[0]) / 2,
    mz = (a[1] + b[1]) / 2,
    mh = (ha + hb) / 2,
    g = Math.min(q(mx, mz), mh);
  if (k != 4 && p.i % 6 == 3 && mh - g > 2.8 && deck(mx, mz, mh - 1.8) < -1e8) {
    let W_ = foot ? 0.7 : Math.min(9, (ol - or) * 0.62),
      ok =
        [-W_ / 2, 0, W_ / 2].every((o) => E4(mx - u[1] * o, mz + u[0] * o) != 4) &&
        ![-W_ / 2, -W_ / 4, 0, W_ / 4, W_ / 2].some((o) => onLane(mx - u[1] * o, mz + u[0] * o, 1.7, !0)) &&
        // nor through a lower deck or ramp anywhere along the row
        ![-W_ / 2 - 1, -W_ / 4, 0, W_ / 4, W_ / 2 + 1].some((o) =>
          [-1.2, 1.2].some((f) => deck(mx - u[1] * o + u[0] * f, mz + u[0] * o + u[1] * f, mh - 1.8) > -1e8),
        );
    if (ok) {
      let wet = E4(mx, mz) == 2,
        an = Math.atan2(u[1], u[0]);
      (x.tint(wet ? `#a79c8c` : fied || apple ? `#dedbd3` : `#aaa59b`),
        x.box(mx, wet ? -3 : g - 0.5, mz, foot ? 0.7 : wet ? 2.4 : 1.1, mh - th - (wet ? -3 : g - 0.5), W_, wet && k != 2 ? K.ASHLAR : K.WHITE, an));
      foot || x.box(mx, mh - th - 0.5, mz, 1.5, 0.5, W_ + 1.6, K.WHITE, an);
      if (!wet) for (let o = -W_ / 2 + 0.35; o <= W_ / 2; o += 0.9) p2(mx - u[1] * o, mz + u[0] * o, 0.55);
    }
  }
}
var underDeck = (x, z) => [0, 1, 2, 3, 4].some((i) => deck(x + (i ? Math.cos(i * 1.571) * 2 : 0), z + (i ? Math.sin(i * 1.571) * 2 : 0)) > -1e8);
// a road deck passes through the crown of a tree standing here
var inCrown = (x, z) => [0, 1, 2, 3, 4, 5, 6, 7].some((i) => deck(x + Math.cos(i * 0.785) * 3.8, z + Math.sin(i * 0.785) * 3.8) > q(x, z) + 3 && deckHit.k);
// a deck so low here that no car fits below it
var lowDeck = (x, z) =>
  [0, 1, 2, 3, 4].some((i) => {
    let a = x + (i ? Math.cos(i * 1.571) * 2.2 : 0),
      b = z + (i ? Math.sin(i * 1.571) * 2.2 : 0),
      h = deck(a, b, q(a, b) + 2.3);
    return h > -1e8;
  });
// a street between retaining walls has no kerb to park at; l, u is its direction
var inCut = (x, z, l, u) => {
  let g = q(x, z),
    a = Math.max(q(x - u * 12, z + l * 12), q(x - u * 18, z + l * 18)) - g,
    b = Math.max(q(x + u * 12, z - l * 12), q(x + u * 18, z - l * 18)) - g;
  return Math.max(a, b) > 1 && Math.min(a, b) > -0.4 && (Math.max(a, b) > 2.2 || Math.min(a, b) > 0.8);
};
// tracks, platforms and tunnel mouths of one block
function railsIn(x, rails, test) {
  let flat = (a, b, o0, o1, ya, yb, t0 = 0, t1 = 1) => {
    let L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
      n = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L],
      P = (t, o) => [a[0] + (b[0] - a[0]) * t + n[0] * o, ya + (yb - ya) * t, a[1] + (b[1] - a[1]) * t + n[1] * o];
    x.quad(P(t0, o1), P(t1, o1), P(t1, o0), P(t0, o0), 0, 0, 1, 1, K.WHITE, !0);
  };
  for (let e of rails) {
    let left = 0.4;
    for (let i = 1; i < e.h.length; i++) {
      let a = [e.p[i * 2 - 2] / 10, e.p[i * 2 - 1] / 10],
        b = [e.p[i * 2] / 10, e.p[i * 2 + 1] / 10],
        L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (L < 0.05) continue;
      // rails lie flush where a street crosses
      let road = !e.d && E4((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) == T4.ROAD,
        up = road ? -T2 + 0.03 : 0.17,
        ha = e.h[i - 1] / 100,
        hb = e.h[i] / 100;
      x.tint(`#9a958f`);
      for (let o of [-0.74, 0.74]) {
        flat(a, b, o - 0.045, o + 0.045, ha + up, hb + up);
        if (road) continue;
        x.tint(`#5c4a3e`);
        let L = Math.hypot(b[0] - a[0], b[1] - a[1]),
          n = [(-(b[1] - a[1]) / L) * 1, (b[0] - a[0]) / L];
        for (let q of [o - 0.045, o + 0.045]) {
          let A = [a[0] + n[0] * q, a[1] + n[1] * q],
            B = [b[0] + n[0] * q, b[1] + n[1] * q],
            v = [
              [A[0], ha, A[1]],
              [B[0], hb, B[1]],
              [B[0], hb + up, B[1]],
              [A[0], ha + up, A[1]],
            ];
          q > o ? x.quad(v[1], v[0], v[3], v[2], 0, 0, 1, 1, K.WHITE) : x.quad(...v, 0, 0, 1, 1, K.WHITE);
        }
        x.tint(`#9a958f`);
      }
      if (e.k == 1 && !road) (x.tint(`#b7a98d`), flat(a, b, 1.18, 1.32, ha + 0.24, hb + 0.24));
      x.tint(`#54483f`);
      for (; left < L; left += 0.8) {
        let t = left / L;
        road || flat(a, b, -1.25, 1.25, ha + 0.05, hb + 0.05, t, Math.min(1, t + 0.24 / L));
      }
      left -= L;
    }
  }
  for (let f of W.O.platforms) {
    let cx = 0,
      cz = 0,
      n = f.p.length / 2;
    for (let i = 0; i < f.p.length; i += 2) ((cx += f.p[i] / n), (cz += f.p[i + 1] / n));
    if (!test(cx, cz)) continue;
    let up = f.l == `green` ? 0.3 : 1.05,
      pts = C2(f.p),
      deckY = f.y,
      Y = (p) => (deckY ?? q(p[0], p[1])) + up,
      area = pts.reduce((s, p, i) => s + p[0] * pts[(i + 1) % n][1] - pts[(i + 1) % n][0] * p[1], 0);
    area < 0 && pts.reverse();
    let tris = [];
    y2(tris, pts, []);
    x.tint(`#b9b4aa`);
    for (let i = 0; i < tris.length; i += 9) {
      let v = [0, 3, 6].map((o) => [tris[i + o], Y([tris[i + o], tris[i + o + 2]]), tris[i + o + 2]]);
      x.tri(...v, [0, 0], [1, 0], [0, 1], K.WHITE, !0);
    }
    let best = 0,
      dir = [1, 0];
    for (let i = 0; i < n; i++) {
      let a = pts[i],
        b = pts[(i + 1) % n],
        L = Math.hypot(b[0] - a[0], b[1] - a[1]),
        foot = deckY == null ? 0.5 + up : up + 0.7;
      if (L > best) ((best = L), (dir = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]));
      (x.tint(`#8f8a80`), x.quad([b[0], Y(b) - foot, b[1]], [a[0], Y(a) - foot, a[1]], [a[0], Y(a), a[1]], [b[0], Y(b), b[1]], 0, 0, L / 3, 0.4, K.WHITE));
      x.quad([a[0], Y(a) - foot, a[1]], [b[0], Y(b) - foot, b[1]], [b[0], Y(b), b[1]], [a[0], Y(a), a[1]], 0, 0, L / 3, 0.4, K.WHITE);
      // the yellow edge
      let m = L > 12 && [(-(b[1] - a[1]) / L) * 0.35, ((b[0] - a[0]) / L) * 0.35];
      if (m)
        (x.tint(`#e2b53a`),
          x.quad(
            [a[0] + m[0], Y(a) + 0.015, a[1] + m[1]],
            [b[0] + m[0], Y(b) + 0.015, b[1] + m[1]],
            [b[0], Y(b) + 0.015, b[1]],
            [a[0], Y(a) + 0.015, a[1]],
            0,
            0,
            1,
            1,
            K.WHITE,
            !0,
          ));
      deckY == null && f2(...a, ...b, up, 2);
    }
    // a roof on posts down the middle, and legs under a raised station
    let along = pts.map((p) => (p[0] - cx) * dir[0] + (p[1] - cz) * dir[1]),
      lo = Math.min(...along),
      hi = Math.max(...along),
      an = Math.atan2(dir[1], dir[0]),
      inside = (s) => w2(cx + dir[0] * s, cz + dir[1] * s, [pts]),
      tone = { green: `#2e6b4a`, red: `#8f2a2a`, cr: `#6a5a72`, orange: `#b9681e` }[f.l];
    for (let s = lo + 4; s < hi - 3; s += 8) {
      if (!inside(s)) continue;
      let X_ = cx + dir[0] * s,
        Z_ = cz + dir[1] * s,
        y = Y([X_, Z_]);
      (x.tint(`#4d5356`), x.box(X_, y, Z_, 0.22, 3.1, 0.22, K.WHITE, an));
      (x.tint(`#dfe2e2`), x.box(X_, y + 3.1, Z_, 8, 0.16, 2.6, K.WHITE, an), x.tint(tone), x.box(X_, y + 2.92, Z_, 8, 0.2, 2.3, K.WHITE, an));
      if (deckY != null) (x.tint(`#aaa59b`), E4(X_, Z_) != T4.ROAD && x.box(X_, q(X_, Z_) - 0.5, Z_, 0.9, y - up - 0.6 - q(X_, Z_) + 0.5, 0.9, K.WHITE, an));
      else p2(X_, Z_, 0.2);
    }
  }
  // garage doors where a driveway meets a wall
  for (let [a, b, h, w, H] of W.O.garages) {
    if (!test(a, b)) continue;
    let c = Math.cos(h),
      s = Math.sin(h),
      y = q(a + c, b + s) + (m4(a + c, b + s) < 0 ? -T2 : 0),
      P = (f, o, u) => [a + c * f + s * o, y + u, b + s * f - c * o],
      face = (f, o0, o1, u0, u1) => x.quad(P(f, o0, u0), P(f, o1, u0), P(f, o1, u1), P(f, o0, u1), 0, 0, 1, 1, K.WHITE);
    (x.tint(`#77736b`), face(0.06, -w / 2 - 0.22, w / 2 + 0.22, -0.4, H + 0.24));
    x.tint(`#c3c6c6`);
    for (let u = 0; u < H - 0.1; u += 0.5) face(0.09, -w / 2, w / 2, u + 0.03, Math.min(H, u + 0.5));
  }
  for (let f of W.O.wharves) {
    if (!test(f.p[0], f.p[1])) continue;
    let tris = [],
      y = f.y;
    y2(tris, C2(f.p), f.h);
    x.tint(y > 1 ? `#a8957c` : `#b8a88f`);
    for (let i = 0; i < tris.length; i += 9) x.tri(...[0, 3, 6].map((o) => [tris[i + o], y, tris[i + o + 2]]), [0, 0], [1, 0], [0, 1], K.PLANK, !0);
    for (let ring of [f.p, ...f.h].map((e) => C2(e)))
      for (let i = 0; i < ring.length; i++) {
        let a = ring[i],
          b = ring[(i + 1) % ring.length],
          L = Math.hypot(b[0] - a[0], b[1] - a[1]),
          d = y > 1 ? 0.6 : 0.65;
        x.tint(`#6d5d4b`);
        (x.quad([a[0], y - d, a[1]], [b[0], y - d, b[1]], [b[0], y, b[1]], [a[0], y, a[1]], 0, 0, 1, 1, K.WHITE),
          x.quad([b[0], y - d, b[1]], [a[0], y - d, a[1]], [a[0], y, a[1]], [b[0], y, b[1]], 0, 0, 1, 1, K.WHITE));
        x.tint(`#54483b`);
        for (let s = 1; s < L; s += y > 1 ? 7 : 14)
          // (no piles where the quay meets the land)
          q(a[0] + ((b[0] - a[0]) * s) / L, a[1] + ((b[1] - a[1]) * s) / L) < y - 0.4 &&
            x.box(a[0] + ((b[0] - a[0]) * s) / L, -2, a[1] + ((b[1] - a[1]) * s) / L, 0.32, y > 1 ? y + 2.5 : 4, 0.32, K.WHITE);
      }
  }
  for (let [a, b, h, y, wide] of W.O.portals) {
    if (!test(a, b)) continue;
    let c = Math.cos(h),
      s = Math.sin(h),
      H = wide > 1 ? 4.9 : 5.6,
      w = wide > 1 ? wide : wide ? 2.6 : 2.3,
      P = (f, o, u) => [a + c * f - s * o, y + u, b + s * f + c * o];
    x.tint(`#050506`);
    x.quad(P(1.2, w, -0.3), P(1.2, -w, -0.3), P(1.2, -w, H), P(1.2, w, H), 0, 0, 1, 1, K.WHITE);
    x.quad(P(1.2, -w, -0.3), P(1.2, w, -0.3), P(1.2, w, H), P(1.2, -w, H), 0, 0, 1, 1, K.WHITE);
    if (wide > 1) {
      let A = P(1.1, w, 0),
        B = P(1.1, -w, 0);
      (f2(A[0], A[2], B[0], B[2], 4, 3), (lastSeg.dk = [y - 1, y + 3]));
      x.tint(`#ffd9a0`);
      for (let o of [-w * 0.55, w * 0.55])
        for (let u of [0.3])
          x.quad(P(1.19, o + 0.5, H - u), P(1.19, o - 0.5, H - u), P(1.19, o - 0.5, H - u + 0.12), P(1.19, o + 0.5, H - u + 0.12), 0, 0, 1, 1, K.WHITE);
    }
    x.tint(`#a9a296`);
    for (let o of [-w - 0.35, w + 0.35]) x.box(...P(0.6, o, -0.8), 1.8, H + 1.5, 0.7, K.WHITE, h);
    x.box(...P(0.6, 0, H), 1.8, 0.9, 2 * w + 1.4, K.WHITE, h);
  }
}
// one square of bare ground; twisted ones are cut finer so the streets laid on top never dip under them
function cell(out, a, b, c, d) {
  let n = Math.min(6, Math.ceil(Math.sqrt(Math.abs(q(a, c) + q(b, d) - q(a, d) - q(b, c)) * 6))) || 1;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      let x0 = a + ((b - a) * i) / n,
        x1 = a + ((b - a) * (i + 1)) / n,
        z0 = c + ((d - c) * j) / n,
        z1 = c + ((d - c) * (j + 1)) / n,
        A = [x0, q(x0, z0), z0],
        B = [x1, q(x1, z0), z0],
        C = [x1, q(x1, z1), z1],
        D = [x0, q(x0, z1), z1];
      out.push(...A, ...D, ...C, ...A, ...C, ...B);
    }
}
function bridgesIn(x, test) {
  spanCells || spanGrid();
  for (let p of W.pieces) test((p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2) && bridgeMesh(x, p);
  x.tint(`#ffffff`);
}
function _2(e, t, y) {
  if (y !== void 0) {
    let n = deck(e, t, y);
    if (n > -1e8) {
      let r = g2(e, t);
      if (n > r - 0.4) return Math.max(n, r);
    }
  }
  for (let n of c4) {
    if (!n.bb) {
      let e = n.w / 2 + 0.4,
        t = n.q.map((e) => e[0]),
        r = n.q.map((e) => e[1]);
      n.bb = [Math.min(...t) - e, Math.max(...t) + e, Math.min(...r) - e, Math.max(...r) + e];
    }
    if (e < n.bb[0] || e > n.bb[1] || t < n.bb[2] || t > n.bb[3]) continue;
    let r = 0;
    for (let i = 1; i < n.q.length; i++) {
      let a = n.q[i - 1],
        o = n.q[i],
        s = Math.hypot(o[0] - a[0], o[1] - a[1]),
        [c, l, u] = E2(e, t, ...a, ...o);
      if (Math.hypot(c - e, l - t) < n.w / 2 + 0.3) return _4(n, Math.min(1, Math.max(0, (r + u * s) / n.len)));
      r += s;
    }
  }
  return g2(e, t);
}
function v2(e, t, n, r = 0, i = 10) {
  let a = t.length;
  if (a < 2) return;
  let o = (t, n) => {
    for (let a = 0; a < i; a++) {
      let o = (a / i) * 6.2832,
        s = ((a + 1) / i) * 6.2832;
      e.push(t[0], r, t[1], t[0] + Math.cos(s) * n, r, t[1] + Math.sin(s) * n, t[0] + Math.cos(o) * n, r, t[1] + Math.sin(o) * n);
    }
  };
  for (let i = 1; i < a; i++) {
    let a = t[i - 1],
      o = t[i],
      s = o[0] - a[0],
      c = o[1] - a[1],
      l = Math.hypot(s, c);
    if (l < 0.01) continue;
    let u = ((-c / l) * n) / 2,
      d = ((s / l) * n) / 2;
    e.push(a[0] + u, r, a[1] + d, o[0] + u, r, o[1] + d, o[0] - u, r, o[1] - d, a[0] + u, r, a[1] + d, o[0] - u, r, o[1] - d, a[0] - u, r, a[1] - d);
  }
  for (let e of t) o(e, n / 2);
}
// the same line with its corners rounded off a little
function soft(p) {
  if (p.length < 3) return p;
  let o = [p[0]];
  for (let i = 1; i < p.length - 1; i++) {
    let [a, b, c] = [p[i - 1], p[i], p[i + 1]],
      l = Math.hypot(a[0] - b[0], a[1] - b[1]),
      m = Math.hypot(c[0] - b[0], c[1] - b[1]),
      d = Math.min(2.2, l * 0.4, m * 0.4);
    if (d < 0.3) {
      o.push(b);
      continue;
    }
    let A = [b[0] + ((a[0] - b[0]) * d) / l, b[1] + ((a[1] - b[1]) * d) / l],
      C = [b[0] + ((c[0] - b[0]) * d) / m, b[1] + ((c[1] - b[1]) * d) / m];
    for (let t of [0, 0.25, 0.5, 0.75, 1]) o.push([0, 1].map((k) => A[k] * (1 - t) ** 2 + 2 * b[k] * t * (1 - t) + C[k] * t * t));
  }
  return (o.push(p[p.length - 1]), o);
}
function y2(e, t, n) {
  let r = t.map((e) => new z(...e)),
    i = n.map((e) => C2(e).map((e) => new z(...e))),
    a = [...r, ...i.flat()];
  for (let t of tf.triangulateShape(r, i)) {
    let [n, r, i] = t.map((e) => a[e]);
    ((r.x - n.x) * (i.y - n.y) - (r.y - n.y) * (i.x - n.x) > 0 && ([r, i] = [i, r]), e.push(n.x, 0, n.y, r.x, 0, r.y, i.x, 0, i.y));
  }
}
function b2(e, t = !0, n) {
  let r = [],
    i = (e, a, o, s, c, l) => {
      let u = (e - o) ** 2 + (a - s) ** 2,
        d = (o - c) ** 2 + (s - l) ** 2,
        f = (c - e) ** 2 + (l - a) ** 2,
        p = Math.max(u, d, f);
      if (!t || p <= 4 || !(e3(e, a, o, s) || e3(o, s, c, l) || e3(c, l, e, a))) r.push(e, n ?? q(e, a), a, o, n ?? q(o, s), s, c, n ?? q(c, l), l);
      else if (p == u) {
        let t = (e + o) / 2,
          n = (a + s) / 2;
        (i(e, a, t, n, c, l), i(t, n, o, s, c, l));
      } else if (p == d) {
        let t = (o + c) / 2,
          n = (s + l) / 2;
        (i(e, a, o, s, t, n), i(e, a, t, n, c, l));
      } else {
        let t = (c + e) / 2,
          n = (l + a) / 2;
        (i(e, a, o, s, t, n), i(t, n, o, s, c, l));
      }
    };
  for (let t = 0; t < e.length; t += 9) i(e[t], e[t + 2], e[t + 3], e[t + 5], e[t + 6], e[t + 8]);
  return r;
}
// level: water lies flat, whatever the ground under it does
function groundGeo(e, r, level) {
  let t = new pc(),
    n = e.length / 3,
    i = new Float32Array(n * 2),
    a = new Float32Array(n * 3);
  for (let t = 0; t < n; t++) {
    let n = e[t * 3],
      o = e[t * 3 + 2];
    ((i[t * 2] = n / r), (i[t * 2 + 1] = o / r));
    let s = level ? 0 : (q(n - 3, o) - q(n + 3, o)) / 6,
      c = level ? 0 : (q(n, o - 3) - q(n, o + 3)) / 6,
      l = Math.hypot(s, 1, c);
    ((a[t * 3] = s / l), (a[t * 3 + 1] = 1 / l), (a[t * 3 + 2] = c / l));
  }
  return (t.setAttribute(`position`, new H(e, 3)), t.setAttribute(`uv`, new ws(i, 2)), t.setAttribute(`normal`, new ws(a, 3)), t);
}
// drapes flat triangles over the terrain; y = fixed level, null = no subdivision, drop = sink to street level
function drape(t, y, drop) {
  if (y !== `raw`) t = b2(t, y === void 0, typeof y == `number` ? y : void 0);
  if (drop) {
    t = t.slice();
    for (let e = 1; e < t.length; e += 3) t[e] -= T2;
  }
  return t;
}
var slots = {};
function lay(e, name, t, mat, ...rest) {
  let m = x2(e, t, mat, ...rest);
  if (m) {
    slots[name] ??= { mat: m.material, order: m.renderOrder, uv: rest[0] ?? 4, y: rest[2], drop: rest[3] };
    for (let g of m.tiles) reach(g, 1500);
  }
  return m;
}
// hides scenery that is too far away to matter; checked when the rider has moved a little
var reachList = [];
function reach(m, max) {
  m.geometry.boundingSphere || (m.isInstancedMesh ? m.computeBoundingSphere() : m.geometry.computeBoundingSphere());
  let s = m.isInstancedMesh ? m.boundingSphere : m.geometry.boundingSphere;
  let it = { m, x: s.center.x, z: s.center.z, r: s.radius, max };
  reachList.push(it);
  return it;
}
var deco, crumbs;
function x2(e, t, n, r = 4, i = 0.5, a, o) {
  if (!t.length) return;
  if ((a !== `raw` && (t = b2(t, a === void 0, typeof a == `number` ? a : void 0)), o)) {
    t = t.slice();
    for (let e = 1; e < t.length; e += 3) t[e] -= T2;
  }
  let s = (e) => groundGeo(e, r, typeof a == `number`),
    c = new Map();
  for (let e = 0; e < t.length; e += 9) {
    let n = Math.floor((t[e] + t[e + 3] + t[e + 6]) / 3 / 340) + `,` + Math.floor((t[e + 2] + t[e + 5] + t[e + 8]) / 3 / 340),
      r = c.get(n);
    r || c.set(n, (r = []));
    for (let n = 0; n < 9; n++) r.push(t[e + n]);
  }
  let { tint: l, surf, ...u } = n,
    d = new hf({ roughness: 0.95, depthWrite: !1, side: 2, stencilWrite: !0, stencilRef: o ? n3 : 0, stencilFunc: 514, stencilZPass: ni, ...u });
  ((d.customProgramCacheKey = () => `ground` + i + surf),
    (d.onBeforeCompile = (e) => {
      ((e.uniforms.uSnow = r3.snow),
        (e.uniforms.uTrack = r3.track),
        (e.uniforms.uTC = r3.tc),
        Object.assign(e.uniforms, litterU),
        (e.uniforms.uTint = n.tint || { value: new V(1, 1, 1) }),
        (e.vertexShader = e.vertexShader
          .replace(
            `#include <common>`,
            `#include <common>
varying vec2 vW;`,
          )
          .replace(
            `#include <begin_vertex>`,
            `#include <begin_vertex>
vW=position.xz;`,
          )),
        (e.fragmentShader = e.fragmentShader
          .replace(
            `#include <common>`,
            `#include <common>
varying vec2 vW;uniform float uSnow;uniform vec3 uTint;uniform sampler2D uTrack;uniform vec2 uTC;float hN(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float nN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hN(i),hN(i+vec2(1,0)),f.x),mix(hN(i+vec2(0,1)),hN(i+vec2(1,1)),f.x),f.y);}` +
              PRE,
          )
          .replace(
            `#include <map_fragment>`,
            `#include <map_fragment>
diffuseColor.rgb*=(.8+.24*nN(vW*.06)+.18*nN(vW*.37))*uTint;float near=1.-smoothstep(16.,55.,length(vViewPosition));${/fringe|paint/.test(surf) ? SURFACE[surf] : `if(uFine>.5){${SURFACE[surf] || ``}}`}{float k=` +
              i.toFixed(2) +
              `*uSnow;float c=smoothstep(1.-k*1.25,1.12-k,nN(vW*.22)*.55+nN(vW*1.3)*.3+nN(vW*.05)*.25);if(k>.01){vec2 q=abs(vW-uTC);float n=1.-smoothstep(26.,29.,max(q.x,q.y));vec2 tu=vW/64.;float tr=texture2D(uTrack,tu).r*n,rim=(texture2D(uTrack,tu+vec2(.0009,.0007)).r-texture2D(uTrack,tu-vec2(.0009,.0007)).r)*n;diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.88,.91,.96),vec3(.36,.42,.55),tr*.9)+rim*.24,c*(1.-tr*.25));}}`,
          )));
    }));
  let f = [...c.values()].map((t) => {
    let n = new gl(s(t), d);
    return ((n.renderOrder = t3), (n.receiveShadow = !0), e.add(n), n);
  });
  return (t3--, (f[0].tiles = f), f[0]);
}
// true where the lamp posts are known, so none need to be guessed
var lampG = null;
function lampNear(x, z) {
  if (!lampG) {
    lampG = new Set();
    for (let t of [W, ...W.tiles.values()])
      for (let i = 0; i < (t.lamps || []).length; i += 2) lampG.add(Math.floor(t.lamps[i] / 30) * 4096 + Math.floor(t.lamps[i + 1] / 30));
  }
  let i = Math.floor(x / 30),
    j = Math.floor(z / 30);
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (lampG.has((i + a) * 4096 + j + b)) return !0;
  return !1;
}
// true where someone standing still would block a line people ride or walk
var laneBits = null,
  lowBits;
// low: only ways on the ground, not the ones up on a bridge
function onLane(x, z, r = 1.5, low) {
  if (!laneBits) {
    laneBits = new Uint8Array(Math.ceil((MAP.w * MAP.h) / 8) + 8);
    lowBits = new Uint8Array(laneBits.length);
    let e = W.edges,
      t = W.nodes;
    for (let n = 0; n < e.length; n += 4) {
      if (!(e[n + 2] & 12)) continue;
      let a = e[n] * 2,
        b = e[n + 1] * 2,
        l = Math.max(1, Math.ceil(Math.hypot(t[b] - t[a], t[b + 1] - t[a + 1]) / 0.8));
      for (let i = 0; i <= l; i++) {
        let u = Math.floor(t[a] + ((t[b] - t[a]) * i) / l - MAP.x0),
          v = Math.floor(t[a + 1] + ((t[b + 1] - t[a + 1]) * i) / l - MAP.z0),
          k = v * MAP.w + u;
        u >= 0 && v >= 0 && u < MAP.w && v < MAP.h && ((laneBits[k >> 3] |= 1 << (k & 7)), e[n + 2] & 5120 || (lowBits[k >> 3] |= 1 << (k & 7)));
      }
    }
  }
  let bits = low ? lowBits : laneBits,
    u = x - MAP.x0,
    v = z - MAP.z0;
  for (let i = Math.floor(u - r); i <= u + r; i++)
    for (let j = Math.floor(v - r); j <= v + r; j++) {
      let k = j * MAP.w + i;
      if (bits[k >> 3] & (1 << (k & 7)) && Math.hypot(i + 0.5 - u, j + 0.5 - v) < r) return !0;
    }
  return !1;
}
// Places where a path enters or crosses the roadway: no parked car may stand there.
var cuts = null;
function cutsAcross(x, z) {
  if (!cuts) {
    cuts = new Set();
    let e = W.edges,
      t = W.nodes;
    for (let n = 0; n < e.length; n += 4) {
      if (e[n + 2] & 3) continue;
      let a = e[n] * 2,
        b = e[n + 1] * 2,
        l = Math.max(1, Math.ceil(Math.hypot(t[b] - t[a], t[b + 1] - t[a + 1]) / 1.5));
      for (let i = 0; i <= l; i++) {
        let x = t[a] + ((t[b] - t[a]) * i) / l,
          z = t[a + 1] + ((t[b + 1] - t[a + 1]) * i) / l;
        E4(x, z) == 4 && cuts.add(Math.floor(x / 2.5) * 8192 + Math.floor(z / 2.5));
      }
    }
  }
  let i = Math.floor(x / 2.5),
    j = Math.floor(z / 2.5);
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (cuts.has((i + a) * 8192 + j + b)) return !0;
  return !1;
}
function rampsOf(L) {
  let out = [];
  {
    let e = W.edges,
      t = W.nodes;
    for (let n of L) {
      let r = e[n + 2];
      if (!(r & 12) || r & 1024) continue;
      let i = e[n] * 2,
        a = e[n + 1] * 2,
        o = Math.hypot(t[a] - t[i], t[a + 1] - t[i + 1]);
      if (o < 0.05) continue;
      let s = Math.ceil(o / 0.25),
        c = m4(t[i], t[i + 1]) < 0;
      for (let l = 1; l <= s; l++) {
        let u = t[i] + ((t[a] - t[i]) * l) / s,
          d = t[i + 1] + ((t[a + 1] - t[i + 1]) * l) / s,
          f = m4(u, d),
          p = f < 0;
        if (p == c) continue;
        c = p;
        let m = m4(u + 0.3, d) - m4(u - 0.3, d),
          h = m4(u, d + 0.3) - m4(u, d - 0.3),
          g = Math.hypot(m, h);
        if (g < 0.05 || ((m /= g), (h /= g), Math.abs(((t[a] - t[i]) / o) * m + ((t[a + 1] - t[i + 1]) / o) * h) < 0.35)) continue;
        let _ = !(r & 4),
          v = _ ? e[n + 3] / 20 + 0.5 : 1.5,
          y = u - m * f,
          b = d - h * f;
        // the way passes overhead on a bridge: no ramp down here
        if (r & 4096 && deck(y, b, 1e4) > q(y, b) + 1) continue;
        if (p4(y, b)?.r.some((e) => Math.hypot(e.x - y, e.z - b) < Math.max(1.6, e.hw * 0.8))) continue;
        let x = { x: y, z: b, nx: m, nz: h, hw: v, drive: _ };
        out.push(x);
        for (let e = Math.floor((y - v - 2) / f4); e <= Math.floor((y + v + 2) / f4); e++)
          for (let t = Math.floor((b - v - 2) / f4); t <= Math.floor((b + v + 2) / f4); t++) {
            let n = l4.get(d4(e, t));
            n && n.r.push(x);
          }
      }
    }
  }
  return out;
}
// One painter for the surface raster (what is under the wheels), the street map and the far-away ground.
var PAL = {
    ras: [`#000`, `#280000`, `#500000`, `#780000`, `#a00000`, `#c80000`, `#a00000`, `#c80000`],
    map: [`#e6dfd0`, `#b9cf98`, `#8fbcd4`, `#f3eee2`, `#fffdf6`, `#cbbfae`, `#f1eadc`, `#c98d6a`, `#dcd6c8`, `#a9a29a`],
    far: [`#9c9486`, `#69793f`, `#31515f`, `#a89d88`, `#56565b`, `#7f776c`, `#706e6c`, `#7f776c`, `#67656a`, `#5d554e`],
  },
  spill = W.roads.length && {
    roads: W.roads.filter((e) => outOfCore(e.p)),
    paths: W.paths.filter((e) => outOfCore(e.p)),
    greens: W.greens.filter((e) => outOfCore(e.p)),
    waters: W.waters.concat(W.O.waters),
    buildings: W.buildings.filter((e) => outOfCore(e.p)),
    parts: [],
  };
function outOfCore(p) {
  for (let i = 0; i < p.length; i += 2) if (p[i] < W.B.x0 || p[i] > W.B.x1 || p[i + 1] < W.B.z0 || p[i + 1] > W.B.z1) return !0;
  return !1;
}
function paint(c, pal, sets, only = 9) {
  let line = (p, w, col) => {
      ((c.strokeStyle = col), (c.lineWidth = w), (c.lineCap = c.lineJoin = `round`), c.beginPath(), c.moveTo(p[0], p[1]));
      for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
      c.stroke();
    },
    area = (p, h, col) => {
      ((c.fillStyle = col), c.beginPath());
      for (let r of [p, ...h]) {
        c.moveTo(r[0], r[1]);
        for (let i = 2; i < r.length; i += 2) c.lineTo(r[i], r[i + 1]);
        c.closePath();
      }
      c.fill(`evenodd`);
    };
  if (pal[8]) for (let D of sets) for (let e of D.lots || []) area(e.p, e.h, pal[8]);
  for (let D of sets) for (let e of D.greens) area(e.p, e.h, pal[1]);
  for (let D of sets) for (let e of D.waters || []) area(e.p, e.h, pal[2]);
  for (let D of sets) for (let e of D.decks || []) line(e.p, e.w, pal[0]);
  for (let D of sets) for (let e of D.paths) line(e.p, Math.max(e.w, 2.4), pal[3]);
  for (let D of sets) for (let e of D.roads) line(e.p, e.w, e.k ? pal[4] : pal[6]);
  if (pal[9])
    for (let D of sets)
      for (let e of D.rails || [])
        line(
          e.p.map((v) => v / 10),
          e.k ? 2.6 : 2,
          pal[9],
        );
  for (let D of sets) for (let e of D.buildings) area(e.p, [], pal[5]);
  for (let D of sets) for (let e of D.parts || []) e.m < 3 && area(e.p, [], pal[7]);
}
var MAP = { x0: W.O.B.x0, z0: W.O.B.z0, w: W.O.B.x1 - W.O.B.x0, h: W.O.B.z1 - W.O.B.z0, s: 0.6 },
  farGround;
function paintMaps() {
  W.HI = { roads: W.hi.roads, paths: W.hi.paths, greens: [], waters: [], buildings: [] };
  let core = { ...W, parts: W.lparts },
    all = [core, W.HI, { ...spill, roads: [], paths: [], greens: [], waters: W.O.waters, buildings: [] }, ...W.tiles.values()],
    e = document.createElement(`canvas`);
  ((e.width = b4), (e.height = x4));
  let t = e.getContext(`2d`, { willReadFrequently: !0 });
  ((t.fillStyle = PAL.ras[0]), t.fillRect(0, 0, b4, x4), t.translate(-y4.x0, -y4.z0), paint(t, PAL.ras, [core]));
  let a = t.getImageData(0, 0, b4, x4).data;
  for (let e = 0; e < w4.length; e++) w4[e] = Math.round(a[e * 4] / 40);
  farGround = document.createElement(`canvas`);
  for (let [cv, pal, s] of [
    [C4, PAL.map, MAP.s],
    [farGround, PAL.far, 0.4],
  ]) {
    ((cv.width = Math.round(MAP.w * s)), (cv.height = Math.round(MAP.h * s)));
    let c = cv.getContext(`2d`);
    ((c.fillStyle = pal[0]), c.fillRect(0, 0, cv.width, cv.height), c.scale(s, s), c.translate(-MAP.x0, -MAP.z0), paint(c, pal, all));
  }
}
// surface raster of an outer block, painted the first time something asks about it
var rasters = new Map(),
  rcv;
function rasterAt(x, z) {
  let i = Math.floor(x / W.TS),
    j = Math.floor(z / W.TS),
    k = i * 4096 + j,
    m = rasters.get(k);
  if (m) return m;
  let N = W.TS;
  rcv ||= Object.assign(document.createElement(`canvas`), { width: N, height: N }).getContext(`2d`, { willReadFrequently: !0 });
  let c = rcv;
  (c.setTransform(1, 0, 0, 1, 0, 0), (c.fillStyle = PAL.ras[0]), c.fillRect(0, 0, N, N), c.translate(-i * N, -j * N));
  let sets = [spill];
  for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) W.tiles.has(i + a + `,` + (j + b)) && sets.push(W.tiles.get(i + a + `,` + (j + b)));
  paint(c, PAL.ras, sets);
  let d = c.getImageData(0, 0, N, N).data;
  m = new Uint8Array(N * N);
  for (let e = 0; e < m.length; e++) m[e] = Math.round(d[e * 4] / 40);
  rasters.set(k, m);
  return m;
}
var jcache;
function junctions() {
  if (jcache) return jcache;
  let f = new Uint8Array(W.nodes.length / 2);
  for (let e = 0; e < W.edges.length; e += 4) W.edges[e + 2] & 3 && (f[W.edges[e]]++, f[W.edges[e + 1]]++);
  let p = [];
  for (let e = 0; e < f.length; e++) f[e] > 2 && p.push([W.nodes[e * 2], W.nodes[e * 2 + 1]]);
  let m = new Map();
  p.forEach((e) => {
    let t = ((e[0] / 30) | 0) + `,` + ((e[1] / 30) | 0);
    (m.has(t) || m.set(t, []), m.get(t).push(e));
  });
  let h = (e, t, n) => {
    let r = (e / 30) | 0,
      i = (t / 30) | 0;
    for (let a = r - 1; a <= r + 1; a++)
      for (let r = i - 1; r <= i + 1; r++) for (let i of m.get(a + `,` + r) || []) if (Math.hypot(i[0] - e, i[1] - t) < n) return !0;
    return !1;
  };
  return (jcache = { p, near: h });
}
var NO_PAINT = new Proxy({}, { get: () => () => {} });
// whether a spot is out in the driving lanes of any street, and not at its curb: where the two halves of an avenue merge,
// the curb of one is the middle of the other
var laneGrid;
function midRoad(x, z) {
  if (!laneGrid) {
    laneGrid = new Map();
    for (let T of [W, ...W.tiles.values()])
      for (let e of T.roads) {
        if ((e.k != 1 && e.k != 2) || e.hi) continue;
        for (let i = 0; i + 3 < e.p.length; i += 2) {
          let [a, b, c, d] = e.p.slice(i, i + 4),
            s = [a, b, c, d, e.w / 2 - 2.3];
          for (let u = Math.floor((Math.min(a, c) - 8) / 32); u <= Math.floor((Math.max(a, c) + 8) / 32); u++)
            for (let v = Math.floor((Math.min(b, d) - 8) / 32); v <= Math.floor((Math.max(b, d) + 8) / 32); v++) {
              let k = u * 4096 + v;
              (laneGrid.get(k) || laneGrid.set(k, []).get(k)).push(s);
            }
        }
      }
  }
  return (laneGrid.get(Math.floor(x / 32) * 4096 + Math.floor(z / 32)) || []).some(([a, b, c, d, r]) => {
    let [u, v] = E2(x, z, a, b, c, d);
    return Math.hypot(u - x, v - z) < r;
  });
}
// where trees get a pit, and where flowers grow: beds by park paths, tubs by shop doors, baskets on old street lamps
function plant(D, r) {
  let H = (x, z) => Math.abs(Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1,
    near = (l, x, z, d) => l.some((e) => Math.hypot((e.x ?? e[0]) - x, (e.z ?? e[1]) - z) < d);
  for (let t of r.trees) {
    if (E4(t.x, t.z) != 0) continue;
    let b = null;
    for (let e of D.roads)
      if (e.k == 1)
        for (let i = 2; i < e.p.length; i += 2) {
          let [a, c] = E2(t.x, t.z, e.p[i - 2], e.p[i - 1], e.p[i], e.p[i + 1]),
            d = Math.hypot(a - t.x, c - t.z) - e.w / 2;
          d < 5 && (!b || d < b.d) && (b = { d, a: Math.atan2(e.p[i + 1] - e.p[i - 1], e.p[i] - e.p[i - 2]) });
        }
    b && b.d > 0.95 && r.pits.push([t.x, t.z, b.a, H(t.x, t.z) < 0.38]);
  }
  let bench = D.fur?.bench || [];
  for (let e of D.paths) {
    if (e.s || e.b) continue;
    let p = C2(e.p);
    for (let i = 1, at = 7; i < p.length; i++) {
      let [a, b] = [p[i - 1], p[i]],
        l = Math.hypot(b[0] - a[0], b[1] - a[1]),
        u = (b[0] - a[0]) / l,
        v = (b[1] - a[1]) / l;
      for (; at < l; at += 5) {
        let x = a[0] + u * at,
          z = a[1] + v * at,
          garden = x > 20 && x < 410 && z > -300 && z < 70;
        for (let o of [-1, 1]) {
          let h = H(x + o, z);
          if (h > (garden ? 0.62 : 0.14)) continue;
          let L = 2.6 + h * (garden ? 4 : 9),
            w = 1.5 + ((h * 7) % 0.7),
            d = (e.w / 2 + 0.8 + w / 2) * o,
            P = (f, s) => [x + u * f - v * (d + s), z + v * f + u * (d + s)],
            c = P(0, 0);
          if (
            [-0.55, 0, 0.55].some((f) => [-0.6, 0, 0.6].some((s) => E4(...P(f * L, s * w)) != 1)) ||
            near(r.trees, ...c, 2.1) ||
            near(r.beds, ...c, garden ? 7.5 : 24) ||
            near(r.lamps, ...c, 1.9) ||
            onLane(...c, 1)
          )
            continue;
          let hit = !1;
          for (let i = 0; i < bench.length; i += 2) hit ||= Math.hypot(bench[i] - c[0], bench[i + 1] - c[1]) < 2.6;
          hit || r.beds.push([...c, Math.atan2(v, u), L, w]);
        }
      }
      at -= l;
    }
  }
  r.tubs = r.tubs.filter(([x, z], i) => {
    if (E4(x, z) != 0 || m4(x, z) < 2.4 || onLane(x, z, 1.5) || near(r.trees, x, z, 1.4) || near(r.lamps, x, z, 1) || near(r.tubs.slice(0, i), x, z, 1.5))
      return !1;
    return (p2(x, z, 0.44), !0);
  });
  for (let e of r.lamps) a3(e[0], e[1]) && E4(e[0], e[1]) == 0 && H(e[0], e[1]) < 0.5 && r.baskets.push([e[0], e[1], (e[2] || 0) + Math.PI / 2]);
}
// every flat street layer, for the core (D = W) or for one outer block; yields so blocks can be built across frames
function* ground(e, D, put, r, n, t) {
  // outer blocks borrow the materials of the core: no need to paint their textures again
  let paint = D === W ? Ey : NO_PAINT;
  for (let k of [`plates`, `pits`, `beds`, `tubs`, `baskets`, `sills`]) r[k] ??= [];
  let { plates } = r;
  let s = [];
  yield;
  for (let e of D.roads) e.k == 1 && e.p.some((t, n) => n % 2 == 0 && a3(t, e.p[n + 1])) && v2(s, C2(e.p), e.w + 7);
  (put(`brick`, s, { map: paint.brick(), surf: `brick` }, 1.6, 0.62), (s = []));
  yield;
  for (let e of D.greens) (e.k && e.k != 3) || y2(s, C2(e.p), e.h);
  (put(`grass`, s, { map: paint.grass(), tint: t?.grass, surf: `grass` }, 5, 1), (s = []));
  yield;
  for (let e of D.greens) e.k == 1 && y2(s, C2(e.p), e.h);
  (put(`pitch`, s, { map: paint.grass(), color: 0xf0f4e4 }, 5), (s = []));
  yield;
  // sports fields: turf, mown stripes and plastic grass, clay, courts, running track, white lines
  for (let [k, mat] of [
    [0, { map: paint.grass(), color: 0xe8f0d8 }],
    [6, { map: paint.grass(), color: 0xc4e0b0 }],
    [1, { map: paint.path(), color: 0xd09a6c }],
    [2, { map: paint.path(), color: 0x7fae8c }],
    [3, { map: paint.path(), color: 0x6c9cc8 }],
    [4, { map: paint.path(), color: 0xc8705a }],
    [5, { color: 0xeeeee8 }],
  ]) {
    for (let e of D.fields || []) e[0] == k && y2(s, C2(e[1]), e[2]);
    D === W && !s.length && s.push(-984, 0, -744, -984, 0, -743.99, -983.99, 0, -744);
    (put(`field` + k, s, mat, 4, 0.3), (s = []));
  }
  yield;
  for (let [name, k, mat] of [
    [`lot`, 1, { map: paint.asphalt(), color: 0xd6d2cc }],
    [`yard`, 4, { map: paint.path(), color: 0xb9bcc0 }],
    [`dirt`, 3, { map: paint.path(), color: 0xb7966b }],
    [`ballast`, 2, { map: paint.path(), color: 0x8d8278 }],
  ]) {
    for (let e of D.lots) e.k == k && y2(s, C2(e.p), e.h);
    if (k == 2) for (let e of D.rails) e.d || v2(s, C2(e.p.map((v) => v / 10)), 3.5);
    // the core lends its materials to every other block, so it must own at least a speck of each
    D === W && !s.length && s.push(-984, 0, -744, -984, 0, -743.99, -983.99, 0, -744);
    (put(name, s, mat, 4, 0.4), (s = []));
    yield;
  }
  for (let e = 0; e < D.stalls.length; e += 4) {
    let [x, z, a] = [D.stalls[e] / 10, D.stalls[e + 1] / 10, D.stalls[e + 2] / 100],
      c = Math.cos(a),
      n = Math.sin(a);
    v2(
      s,
      [
        [x - n * 1.37 - c * 2.3, z + c * 1.37 - n * 2.3],
        [x - n * 1.37 + c * 2.3, z + c * 1.37 + n * 2.3],
      ],
      0.1,
    );
    // cars nose in; the angle is stored the way kerbside parking stores it
    D.stalls[e + 3] && !lowDeck(x, z) && Math.hypot(q(x + 2, z) - q(x - 2, z), q(x, z + 2) - q(x, z - 2)) < 0.4 && r.parked.push([x, z, Math.PI / 2 - a]);
  }
  D === W && !s.length && s.push(-984, 0, -744, -984, 0, -743.99, -983.99, 0, -744);
  (put(`stall`, s, { color: 0xc9c7c0 }, 4, 0.2), (s = []));
  yield;
  for (let e of D.waters) {
    let t = C2(e.p);
    v2(s, [...t, t[0]], 1);
  }
  put(`rim`, s, { color: 0x9b948a });
  let c = D === W && paint.wave(),
    l = () => ({ color: 2902604, roughness: 0.12, metalness: 0.25, normalMap: c, normalScale: new z(0.16, 0.16), envMapIntensity: 1.3 });
  D === W && ((r.wave = c), (r.ponds = []));
  yield;
  for (let t of D.waters)
    if (t.a > 8) {
      ((s = []), y2(s, C2(t.p), t.h));
      // small basins follow the ground
      let n = put(`pond`, s, l(), 6, 0, t.a > 200 ? t.y : void 0);
      t.a < 2e4 && r.ponds.push(n);
    }
  if (D === W) {
    s = [];
    for (let t of W.O.waters) t.y || y2(s, C2(t.p), t.h);
    let m = put(`sea`, s, l(), 6, 0, 0);
    for (let e of reachList.filter((e) => m.tiles.includes(e.m))) e.max = 4000;
    slots.water = { ...slots.pond, y: void 0 };
    slots.deck = { mat: slots.base.mat, order: t3--, uv: 3 };
  }
  s = [];
  yield;
  // the lawn beside a path is worn down to the soil
  for (let e of D.paths) {
    let p = soft(C2(e.p));
    for (let i = 1; i < p.length; i++) {
      let [a, b] = [p[i - 1], p[i]],
        l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (l < 0.1) continue;
      let u = (b[0] - a[0]) / l,
        v = (b[1] - a[1]) / l,
        N = Math.ceil(l / 5);
      for (let k = 0; k < N; k++)
        for (let o of [-1, 1]) {
          let P = (f, w) => [a[0] + u * f - v * w * o, a[1] + v * f + u * w * o],
            f0 = (k * l) / N - 0.15,
            f1 = ((k + 1) * l) / N + 0.15;
          if (E4(...P((f0 + f1) / 2, e.w / 2 + 0.9)) != 1) continue;
          let [A, B, C, E] = [P(f0, e.w / 2 - 0.2), P(f1, e.w / 2 - 0.2), P(f1, e.w / 2 + 0.55), P(f0, e.w / 2 + 0.55)];
          // (wound so that both sides face up)
          for (let [f, g, h] of [
            [A, B, C],
            [A, C, E],
          ])
            s.push(f[0], 0, f[1], ...(o > 0 ? [h[0], 0, h[1], g[0], 0, g[1]] : [g[0], 0, g[1], h[0], 0, h[1]]));
        }
    }
  }
  D === W && !s.length && s.push(0, 0, 0, 0, 0, 0.01, 0.01, 0, 0);
  (put(`fringe`, s, { color: 0xa3906a, surf: `fringe` }, 4, 1), (s = []));
  yield;
  for (let e of D.paths) v2(s, soft(C2(e.p)), e.w, 0, 16);
  (put(`path`, s, { map: paint.path(), surf: `path` }, 4, 0.66), (s = []));
  yield;
  for (let e of D.roads) e.k && v2(s, C2(e.p), e.w + 0.44);
  (put(`gutter`, s, { color: 0xb9b5ac, surf: `gutter` }, 4, 0.7), (s = []));
  yield;
  for (let e of D.roads) e.k != 1 && e.k != 2 && v2(s, C2(e.p), e.w);
  put(`service`, s, { map: paint.asphalt(), surf: `asphalt` }, 6, 0.2);
  let u = [void 0, !0],
    d = [];
  yield;
  for (let e of D.roads) (e.k == 1 || e.k == 2) && v2(d, C2(e.p), e.w, 0, 24);
  // where a bridge comes down to the ground the street goes on below it, so that no paving shows through
  spanCells || spanGrid();
  for (let p of W.pieces) {
    if (p.k != 1 && p.k != 2) continue;
    let [x, z] = [(p.a[0] + p.b[0]) / 2, (p.a[1] + p.b[1]) / 2],
      [A, B] = [p.ha - q(...p.a), p.hb - q(...p.b)];
    if (Math.max(A, B) > 0.7 || Math.min(A, B) < -0.5 || (D === W ? !inCore(x, z, 0) : inCore(x, z, 0) || W.key(x, z) != D.key)) continue;
    if (E4(x, z) == 2) continue;
    let c = p.c,
      P = (o) => [p.a[0] + p.na[0] * o, 0, p.a[1] + p.na[1] * o],
      Q = (o) => [p.b[0] + p.nb[0] * o, 0, p.b[1] + p.nb[1] * o];
    d.push(...P(c), ...Q(c), ...Q(-c), ...P(c), ...Q(-c), ...P(-c));
  }
  s = [];
  yield;
  for (let e of D.roads) (e.k == 1 || e.k == 2) && v2(s, C2(e.p), e.w + 1.2);
  (put(`shoulder`, s, { color: 4868682 }, 6, 0.2, ...u), put(`asphalt`, d, { map: paint.asphalt(), surf: `asphalt` }, 6, 0.2, ...u), (s = []));
  yield;
  // how far a bike lane must stop short so that it does not lie across the street it meets
  let into = (e, p) => {
    let far = 0;
    for (let o of D.roads) {
      if (o.k != 1 || o.n == e.n || Math.hypot(o.p[0] - p[0][0], o.p[1] - p[0][1]) > 400) continue;
      for (let i = 1, d = 0; i < p.length && d < 30; i++) {
        let l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
        for (let t = 0; t <= l && d + t < 30; t += 2) {
          let x = p[i - 1][0] + ((p[i][0] - p[i - 1][0]) * t) / l,
            z = p[i - 1][1] + ((p[i][1] - p[i - 1][1]) * t) / l;
          if (d + t <= far) continue;
          for (let j = 2; j < o.p.length; j += 2) {
            let [a, b] = E2(x, z, o.p[j - 2], o.p[j - 1], o.p[j], o.p[j + 1]);
            if (Math.hypot(a - x, b - z) < o.w / 2 + 0.8 && d + t < far + 12) far = d + t + 2;
          }
        }
        d += l;
      }
    }
    return far;
  };
  for (let e of D.roads)
    for (let [t, n] of [
      [e.cl, -1],
      [e.cr, 1],
    ])
      if (t && e.k == 1) {
        let t = C2(e.p),
          r = n * (e.w / 2 - (e.w >= 7.4 ? 3 : 0.95)),
          i = t.map((e, n) => {
            let i = t[Math.max(0, n - 1)],
              a = t[Math.min(t.length - 1, n + 1)],
              o = Math.hypot(a[0] - i[0], a[1] - i[1]) || 1;
            return [e[0] - ((a[1] - i[1]) / o) * r, e[1] + ((a[0] - i[0]) / o) * r];
          });
        for (let k of [0, 1]) {
          let J = e.lj?.[(n > 0 ? 2 : 0) + k];
          if (!J) continue;
          // ease over to the lane of the next piece of street
          k && i.reverse();
          let len = i.reduce((e, t, n) => (n ? e + Math.hypot(t[0] - i[n - 1][0], t[1] - i[n - 1][1]) : 0), 0),
            L = Math.min(14, len * 0.5),
            dx = J[0] - i[0][0],
            dz = J[1] - i[0][1],
            out = [],
            at = 0;
          for (let j = 0; j < i.length; j++) {
            let a = i[j],
              b = i[j + 1],
              l = b ? Math.hypot(b[0] - a[0], b[1] - a[1]) : 0,
              c = b && at < L ? Math.max(1, Math.ceil(Math.min(l, L - at) / 2.4)) : 1,
              m = Math.min(l, Math.max(0, L - at));
            for (let h = 0; h < c; h++) {
              let d = (m * h) / c,
                f = Math.max(0, 1 - (at + d) / L),
                g = f * f * (3 - 2 * f),
                u = l ? d / l : 0;
              out.push([a[0] + (b ? (b[0] - a[0]) * u : 0) + dx * g, a[1] + (b ? (b[1] - a[1]) * u : 0) + dz * g]);
            }
            at < L && at + l > L && b && out.push([a[0] + ((b[0] - a[0]) * (L - at)) / l, a[1] + ((b[1] - a[1]) * (L - at)) / l]);
            at += l;
          }
          i = out;
          k && i.reverse();
        }
        for (let k of [0, 1]) {
          if (!((n > 0 ? e.er : e.el) & (k + 1))) continue;
          let p = k ? i.reverse() : i,
            need = Math.max(9, into(e, p)),
            tot = p.reduce((e, t, n) => (n ? e + Math.hypot(t[0] - p[n - 1][0], t[1] - p[n - 1][1]) : 0), 0);
          if (tot > 22) {
            let E = p[0];
            for (; p.length > 2 && Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) <= need;)
              ((need -= Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1])), p.shift());
            let l = Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]),
              u = (p[1][0] - p[0][0]) / l,
              v = (p[1][1] - p[0][1]) / l;
            need = Math.min(need, l * 0.7);
            let P = (p[0] = [p[0][0] + u * need, p[0][1] + v * need]);
            // the pointed end stays short, however far the lane was cut back
            E = [P[0] - u * 6, P[1] - v * 6];
            let side = k ? -n : n,
              A = [P[0] - v * 0.75 * side, P[1] + u * 0.75 * side],
              Bn = [P[0] + v * 0.75 * side, P[1] - u * 0.75 * side],
              T = [E[0] - v * 0.75 * side, E[1] + u * 0.75 * side];
            (A[0] - Bn[0]) * (T[1] - Bn[1]) - (A[1] - Bn[1]) * (T[0] - Bn[0]) > 0
              ? s.push(Bn[0], 0, Bn[1], T[0], 0, T[1], A[0], 0, A[1])
              : s.push(Bn[0], 0, Bn[1], A[0], 0, A[1], T[0], 0, T[1]);
          }
          k && i.reverse();
        }
        v2(s, i, 1.5);
        for (let j = 1, at = 9; j < i.length; j++) {
          let [a, b] = [i[j - 1], i[j]],
            l = Math.hypot(b[0] - a[0], b[1] - a[1]);
          for (; at < l; at += 48) {
            let x = a[0] + ((b[0] - a[0]) * at) / l,
              z = a[1] + ((b[1] - a[1]) * at) / l;
            e.hi || E4(x, z) != 4 || plates.push([x, z, Math.atan2(b[1] - a[1], b[0] - a[0]) + (n > 0 || e.o ? 0 : Math.PI), `bike`]);
          }
          at -= l;
        }
      }
  (put(`bike`, s, { color: 0x3f8a5c, surf: `lane` }, 4, 0.12, ...u), (s = []));
  yield;
  // covers in the street, drains along the curb, valve boxes in the sidewalk
  for (let e of D.roads)
    if (e.k == 1 && !e.hi)
      for (let [step, kind, off] of [
        [41, `cover`, [1.1]],
        [37, `drain`, [e.w / 2 - 0.34, 0.34 - e.w / 2]],
        [29, `valve`, [e.w / 2 + 1.5, -e.w / 2 - 1.2]],
      ])
        for (let t = 2, at = 4 + n() * 30; t < e.p.length; t += 2) {
          let [i, a, o, c] = [e.p[t - 2], e.p[t - 1], e.p[t], e.p[t + 1]],
            l = Math.hypot(o - i, c - a),
            u = (o - i) / l,
            v = (c - a) / l;
          for (; at < l; at += step * (0.75 + n() * 0.6)) {
            let w = off[(n() * off.length) | 0],
              P = (w) => [i + u * at - v * w, a + v * at + u * w],
              [x, z] = P(w);
            if (E4(x, z) != (kind == `valve` ? 0 : 4)) continue;
            if (kind == `drain` && (E4(...P(w * 1.35)) == 4 || p4(x, z)?.r.some((e) => Math.hypot(e.x - x, e.z - z) < 2.4))) continue;
            plates.push([x, z, kind == `cover` ? n() * 6.28 : Math.atan2(v, u), kind]);
          }
          at -= l;
        }
  yield;
  for (let e of D.trail) v2(s, C2(e), 0.55);
  (put(`trail`, s, { color: 0x9c3a2a }, 4, 0.15), put(`trail2`, s, { color: 0x9c3a2a }, 4, 0.15, ...u));
  {
    let t = [-502, 357],
      n = D.roads.filter((e) => W.names[e.n] == `Boylston Street`),
      i = null;
    for (let e of n) {
      let n = C2(e.p);
      for (let r = 1; r < n.length; r++) {
        let [a, o] = E2(...t, ...n[r - 1], ...n[r]),
          s = Math.hypot(a - t[0], o - t[1]);
        (!i || s < i.k) && (i = { k: s, u: a, v: o, a: Math.atan2(n[r][1] - n[r - 1][1], n[r][0] - n[r - 1][0]), w: e.w });
      }
    }
    if (i) {
      r.finish = [i.u, i.v];
      let t = Math.cos(i.a),
        n = Math.sin(i.a),
        a = (e, r, a) => {
          let o = [],
            s = i.u + t * e,
            c = i.v + n * e;
          for (let [e, i] of [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, -1],
            [1, 1],
            [-1, 1],
          ])
            o.push(s + (t * e * r) / 2 - (n * i * a) / 2, 0, c + (n * e * r) / 2 + (t * i * a) / 2);
          return o;
        };
      (put(`finish`, a(0, 3.2, i.w), { color: 2777e3 }, 4, 0.1, ...u),
        put(`finish2`, [...a(-1.9, 0.6, i.w), ...a(1.9, 0.6, i.w)], { color: 0xe9b92f }, 4, 0.1, ...u));
    }
  }
  let h = junctions().near;
  r.junctions ??= junctions().p;
  let g = new Set();
  yield;
  for (let e of D.crossings) {
    let t = C2(e);
    for (let e = 1; e < t.length; e++) {
      let n = Math.hypot(t[e][0] - t[e - 1][0], t[e][1] - t[e - 1][1]),
        r = Math.ceil(n / 2);
      for (let n = 0; n <= r; n++)
        g.add((((t[e - 1][0] + ((t[e][0] - t[e - 1][0]) * n) / r) / 4) | 0) + `,` + (((t[e - 1][1] + ((t[e][1] - t[e - 1][1]) * n) / r) / 4) | 0));
    }
  }
  let _ = (e, t) => {
      let n = (e / 4) | 0,
        r = (t / 4) | 0;
      for (let e = n - 1; e <= n + 1; e++) for (let t = r - 1; t <= r + 1; t++) if (g.has(e + `,` + t)) return !0;
      return !1;
    },
    v = [],
    y = [],
    b = (e, t, n, r, i, a, o) => {
      let s = (-i * o) / 2,
        c = (r * o) / 2,
        l = (r * a) / 2,
        u = (i * a) / 2;
      e.push(
        t - l + s,
        0,
        n - u + c,
        t + l + s,
        0,
        n + u + c,
        t + l - s,
        0,
        n + u - c,
        t - l + s,
        0,
        n - u + c,
        t + l - s,
        0,
        n + u - c,
        t - l - s,
        0,
        n - u - c,
      );
    };
  yield;
  for (let e of D.roads) {
    if (e.k != 1 && e.k != 2) continue;
    let t = C2(e.p),
      i = 0;
    for (let a = 1; a < t.length; a++) {
      let o = t[a - 1],
        s = t[a],
        c = Math.hypot(s[0] - o[0], s[1] - o[1]);
      if (c < 0.1) continue;
      let l = (s[0] - o[0]) / c,
        u = (s[1] - o[1]) / c;
      for (let t = (6 - (i % 6)) % 6; t < c; t += 6) {
        let i = o[0] + l * t,
          a = o[1] + u * t;
        if (!h(i, a, e.w / 2 + 7)) {
          if ((!e.o && e.w > 7.6 && (b(y, i - u * 0.14, a + l * 0.14, l, u, 6.1, 0.12), b(y, i + u * 0.14, a - l * 0.14, l, u, 6.1, 0.12)), e.o && e.w > 8.5))
            for (let t = 1, n = Math.round((e.w - 2.4) / 3.2); t < n; t++) {
              let r = -e.w / 2 + 1.2 + (t * (e.w - 2.4)) / n;
              b(v, i - u * r, a + l * r, l, u, 2.6, 0.13);
            }
          if (e.k == 1)
            for (let t of [-1, 1]) {
              let o = t * (e.w / 2 - 1.05),
                s = i - u * o,
                c = a + l * o;
              e.w > (e.o ? 6.5 : 8.2) &&
                !h(i, a, 14) &&
                !_(s, c) &&
                !cutsAcross(s, c) &&
                E4(s + l * 2.2, c + u * 2.2) == 4 &&
                E4(s - l * 2.2, c - u * 2.2) == 4 &&
                n() < (a3(i, a) ? 0.78 : 0.35) &&
                E4(s, c) == 4 &&
                E4(i - u * 22, a + l * 22) != 2 &&
                E4(i + u * 22, a - l * 22) != 2 &&
                (e.w >= 7.4 || t > 0) &&
                !lowDeck(s, c) &&
                !inCut(i, a, l, u) &&
                !midRoad(s, c) &&
                r.parked.push([s, c, Math.atan2(l, u) + (t < 0 && !e.o ? Math.PI : 0)]);
            }
        }
      }
      for (let t = (27 - (i % 27)) % 27; t < c && e.k == 1; t += 27)
        for (let n of [-1, 1]) {
          let i = n * (e.w / 2 + 0.9),
            a = o[0] + l * t - u * i,
            s = o[1] + u * t + l * i,
            c = E4(a, s);
          c != 4 && c != 5 && c != 2 && !lampNear(a, s) && r.lamps.push([a, s, Math.atan2(-n * -u, -n * l)]);
        }
      i += c;
    }
  }
  yield;
  for (let i = 0, e = D.lamps || []; i < e.length; i += 2) E4(e[i], e[i + 1]) != 4 && E4(e[i], e[i + 1]) != 2 && r.lamps.push([e[i], e[i + 1], 0]);
  for (let e of D.paths)
    if (!e.s && !e.b) {
      let t = C2(e.p),
        n = 12;
      for (let i = 1; i < t.length; i++) {
        let a = t[i - 1],
          o = t[i],
          s = Math.hypot(o[0] - a[0], o[1] - a[1]);
        if (s < 0.1) continue;
        let c = (o[0] - a[0]) / s,
          l = (o[1] - a[1]) / s;
        for (let t = (34 - (n % 34)) % 34; t < s; t += 34) {
          let n = e.w / 2 + 0.6,
            i = a[0] + c * t - l * n,
            o = a[1] + l * t + c * n;
          E4(i, o) == 1 && !lampNear(i, o) && r.lamps.push([i, o, 0]);
        }
        n += s;
      }
    }
  // no lamp post in the middle of a curb ramp: it steps aside, or goes if there is no room
  r.lamps = r.lamps.filter((l) => {
    for (let n = 0; n < 3; n++) {
      let e = p4(l[0], l[1])?.r.find((e) => {
        let a = (l[0] - e.x) * e.nx + (l[1] - e.z) * e.nz,
          b = (l[1] - e.z) * e.nx - (l[0] - e.x) * e.nz;
        return a > -1 && a < 3 && Math.abs(b) < e.hw + 0.35;
      });
      if (!e) return !onLane(l[0], l[1], 0.75) && (n == 0 || (E4(l[0], l[1]) != 4 && E4(l[0], l[1]) != 5 && E4(l[0], l[1]) != 2));
      let b = (l[1] - e.z) * e.nx - (l[0] - e.x) * e.nz,
        d = (b < 0 ? -1 : 1) * (e.hw + 0.6) - b;
      ((l[0] -= e.nz * d), (l[1] += e.nx * d));
    }
    return !1;
  });
  yield;
  for (let e of D.crossings) {
    let t = C2(e);
    for (let e = 1; e < t.length; e++) {
      let n = t[e - 1],
        r = t[e],
        i = Math.hypot(r[0] - n[0], r[1] - n[1]);
      if (i < 1) continue;
      let a = (r[0] - n[0]) / i,
        o = (r[1] - n[1]) / i;
      for (let e = 0.5; e < i; e += 1.05) {
        let t = n[0] + a * e,
          r = n[1] + o * e;
        E4(t, r) == 4 && b(v, t, r, -o, a, 3, 0.5);
      }
      // the line where cars wait, on the side they come from
      for (let g of D.roads) {
        if (g.k != 1 || g.hi) continue;
        for (let j = 2; j < g.p.length; j += 2) {
          let [x0, z0] = [g.p[j - 2], g.p[j - 1]],
            l = Math.hypot(g.p[j] - x0, g.p[j + 1] - z0),
            u = (g.p[j] - x0) / l,
            w = (g.p[j + 1] - z0) / l,
            m = a * w - o * u;
          if (Math.abs(m) < 0.9) continue;
          let f = ((x0 - n[0]) * w - (z0 - n[1]) * u) / m,
            X = n[0] + a * f,
            Z = n[1] + o * f,
            along = (X - x0) * u + (Z - z0) * w;
          // (where the crossing is drawn in two halves, only the first one counts)
          if (f < -0.2 || f > i - 0.01 || along < 0 || along >= l || !lb(X, Z)) continue;
          for (let d of g.o ? [1] : [1, -1]) {
            if (!h(X + u * d * 9, Z + w * d * 9, 8) || h(X - u * d * 12, Z - w * d * 12, 8)) continue;
            let c = g.o ? 0 : (g.w / 4) * d,
              L = (g.o ? g.w : g.w / 2) - 0.9,
              P = [X - u * d * 2.9 - w * c, Z - w * d * 2.9 + u * c];
            [-0.45, 0, 0.45].every((f) => E4(P[0] - w * L * f, P[1] + u * L * f) == 4) && b(v, ...P, -w, u, L, 0.42);
          }
          break;
        }
      }
    }
  }
  (put(`yellow`, y, { color: 0xd9a532, surf: `paint` }, 4, 0.15, null, !0),
    put(`white`, v, { color: 0xd8d6cf, surf: `paint` }, 4, 0.15, null, !0),
    (function (e, t) {
      {
        let k = put(`mask`, t, { colorWrite: !1, stencilRef: n3, stencilFuncMask: 127, stencilZPass: ti }, 6, 0);
        if (D === W) {
          for (let n of k.tiles) ((n.renderOrder = 120), (n.receiveShadow = !1));
          slots.mask.order = 120;
        }
      }
      let n = new Map(),
        r = (e, ...t) => {
          let r = n.get(e);
          (r || n.set(e, (r = [])), r.push(...t));
        },
        i = (e, t, n, i, a, o) => {
          let s = (e + n) / 2,
            c = (t + i) / 2;
          if (m4(s + a * 0.06, c + o * 0.06) < 0) return;
          for (let e of p4(s, c)?.r || [])
            if (Math.abs((s - e.x) * e.nx + (c - e.z) * e.nz) < 0.7 && Math.abs((c - e.z) * e.nx - (s - e.x) * e.nz) < e.hw - 0.1) return;
          let l = q(e, t),
            u = q(n, i),
            d = 0.21000000000000002;
          r(Math.floor(s / 340) + `,` + Math.floor(c / 340), e, l - d, t, n, u - d, i, n, u, i, e, l - d, t, n, u, i, e, l, t);
        };
      for (let [e, t, n, r, a] of D.segs) {
        let o = Math.hypot(n - e, r - t);
        if (o < 0.05) continue;
        let s = (n - e) / o,
          c = (r - t) / o,
          l = Math.ceil(o / 1.2);
        for (let n of [1, -1]) {
          let r = -c * n,
            u = s * n;
          for (let n = 0; n < l; n++) {
            let d = (o * n) / l,
              f = (o * (n + 1)) / l;
            i(e + s * d + r * a, t + c * d + u * a, e + s * f + r * a, t + c * f + u * a, r, u);
          }
        }
        for (let [o, s] of [
          [e, t],
          [n, r],
        ])
          for (let e = 0; e < 24; e++) {
            let t = (e / 24) * 6.2832,
              n = ((e + 1) / 24) * 6.2832,
              r = (t + n) / 2;
            i(o + Math.cos(t) * a, s + Math.sin(t) * a, o + Math.cos(n) * a, s + Math.sin(n) * a, Math.cos(r), Math.sin(r));
          }
      }
      let a = (slots.curb ??= new hf({ color: 0xaaa69d, roughness: 0.9, side: 2, stencilWrite: !0, stencilRef: n3, stencilFunc: 514 }));
      for (let t of n.values()) {
        let n = new pc();
        (n.setAttribute(`position`, new H(t, 3)), n.computeVertexNormals());
        let r = new gl(n, a);
        ((r.renderOrder = 125), (r.receiveShadow = !0), e.add(r), D === W && reach(r, 420));
      }
      let o = [],
        s = [],
        c = (e, t = 6) => {
          let n = new V(e);
          for (let e = 0; e < t; e++) s.push(n.r, n.g, n.b);
        };
      for (let e of D.ramps) {
        let t = (t, n, r = 0) => {
            let i = e.x + e.nx * t - e.nz * n,
              a = e.z + e.nz * t + e.nx * n;
            return [i, q(i, a) - T2 * (1 - Math.max(0, t) / g4) + 0.008 + r, a];
          },
          n = (e, n, r, i, a, s) => {
            let l = t(e, r, s),
              u = t(e, i, s),
              d = t(n, i, s),
              f = t(n, r, s);
            (o.push(...l, ...u, ...d, ...l, ...d, ...f), c(a));
          };
        e.drive || n(0.12, 0.72, -e.hw * 0.62, e.hw * 0.62, `#c9a03a`, 0.004);
        let r = Math.ceil(e.hw);
        for (let t = 0; t < r; t++) n(-0.3, g4, -e.hw + (2 * e.hw * t) / r, -e.hw + (2 * e.hw * (t + 1)) / r, e.drive ? `#8d8a84` : `#b3aea4`, 0);
      }
      if (!o.length) return;
      let l = new pc();
      (l.setAttribute(`position`, new H(o, 3)), l.setAttribute(`color`, new H(s, 3)), l.computeVertexNormals());
      let u = new gl(
        l,
        (slots.ramp ??= new hf({
          vertexColors: !0,
          roughness: 0.95,
          side: 2,
          depthWrite: !1,
          stencilWrite: !0,
          stencilRef: 0,
          stencilFunc: 514,
          stencilZPass: ni,
        })),
      );
      ((u.renderOrder = 110), (u.receiveShadow = !0), e.add(u));
    })(e, d, n));
}
function pal() {
  let S = [`#ffffff`, `#f3dccf`, `#e9cdbf`, `#ffe9d8`, `#dcc6bc`],
    C = [`#ffffff`, `#f4dcd2`, `#ffd9c4`, `#e2c0b2`, `#fff0e4`, `#d9cfc8`, `#c9a79a`],
    w = skin(K, [K.BROWN, K.BRICK, K.LIME, K.GRID, K.GLASS]),
    T = [K.GBROWN, K.GBRICK, K.GLIME, K.LOBBY, K.LOBBY];
  return [S, C, w, T];
}
// the same building with plain walls: what you see of it from a few blocks away
// the cap along the top of a wall
function cope(x, e, u, d, f, c) {
  if (f < 1.2) return;
  let b = (d[1] - u[1]) / f,
    S = -(d[0] - u[0]) / f,
    o = 0.11,
    col = x.col.clone();
  x.tint(e.s == 1 ? `#b9ab98` : e.s == 4 ? `#7d8a92` : `#c9c3b6`);
  let P = (p, y, k) => [p[0] + b * k, y, p[1] + S * k];
  (x.quad(P(u, c - 0.34, o), P(d, c - 0.34, o), P(d, c + 0.06, o), P(u, c + 0.06, o), 0, 0, f / 3, 0.15, K.TRIM),
    x.quad(P(u, c + 0.06, o), P(d, c + 0.06, o), P(d, c + 0.06, -0.25), P(u, c + 0.06, -0.25), 0, 0, f / 3, 0.15, K.TRIM, !0));
  x.col.copy(col);
}
// an iron fire escape down the side of an old brick house, one for some of them
function esc(x, e, u, d, f, g, c, fl) {
  if (e.s != 1 || !e.r || e.k % 4 || f < 5 || c - g < 9 || c - g > 24 || esc.k === e) return;
  esc.k = e;
  let v = (d[0] - u[0]) / f,
    y = (d[1] - u[1]) / f,
    [b, S] = [y, -v],
    [mx, mz] = [(u[0] + d[0]) / 2, (u[1] + d[1]) / 2];
  // room for it, and nothing to ride into
  if (E4(mx + b * 1.6, mz + S * 1.6) == 5 || E4(mx + b * 1.2, mz + S * 1.2) == 4) return;
  let A = Math.atan2(y, v),
    col = x.col.clone(),
    P = (s, h, o) => [mx + v * s + b * o, h, mz + y * s + S * o],
    bar = (s, h, o, w, hh, dd) => x.box(mx + v * s + b * o, h, mz + y * s + S * o, w, hh, dd, K.WHITE, A);
  x.tint(`#2b2d2e`);
  let n = Math.floor((c - g - 4.4) / fl);
  for (let k = 0; k <= n; k++) {
    let h = g + 4.1 + k * fl;
    (bar(0, h, 0.5, 3, 0.06, 0.95), bar(0, h + 0.95, 0.95, 3, 0.05, 0.05), bar(0, h + 0.5, 0.95, 3, 0.04, 0.04));
    for (let s of [-1.48, 1.48]) (bar(s, h + 0.95, 0.5, 0.05, 0.05, 0.95), bar(s, h, 0.95, 0.05, 1, 0.05));
    if (k < n) {
      let t = k % 2 ? 1 : -1;
      for (let [a, q] of [
        [0.35, 0.8],
        [0.8, 0.35],
      ])
        x.quad(P(-1.2 * t, h + 0.06, a), P(-1.2 * t, h + 0.06, q), P(1.1 * t, h + fl, q), P(1.1 * t, h + fl, a), 0, 0, 1, 1, K.WHITE);
    }
  }
  x.col.copy(col);
}
// sheds and kiosks: a steel door, a vent, a lamp over the door, a flat roof that sticks out
function hut(x, e, u, d, f, g, c, front) {
  let v = (d[0] - u[0]) / f,
    y = (d[1] - u[1]) / f,
    [b, S] = [y, -v],
    col = x.col.clone(),
    P = (s, h, o) => [u[0] + v * s + b * o, h, u[1] + y * s + S * o],
    face = (s, w, h0, h1, o, t) => (x.tint(t), x.quad(P(s, h0, o), P(s + w, h0, o), P(s + w, h1, o), P(s, h1, o), 0, 0, 1, 1, K.WHITE));
  cope(x, e, u, d, f, c);
  let H = c - g;
  if (front && f > 1.7 && H > 2.3) {
    let m = f / 2 - 0.5;
    (face(m - 0.09, 1.18, g, g + 2.17, 0.03, `#2f3234`), face(m, 1, g, g + 2.08, 0.045, [`#4f6a72`, `#6d3b32`, `#5c6158`, `#3c4d68`][e.k % 4]));
    face(m + 0.84, 0.07, g + 0.95, g + 1.1, 0.06, `#c9c9c4`);
    H > 2.7 && face(m + 0.36, 0.28, g + 2.3, g + 2.45, 0.08, `#fff3d0`);
  } else if (f > 1.8 && H > 2) for (let k = 0; k < 5; k++) face(f / 2 - 0.45, 0.9, c - 0.95 + k * 0.1, c - 0.9 + k * 0.1, 0.03, `#34383a`);
  x.col.copy(col);
}
// stair heads and machine rooms on the larger roofs
function onRoof(x, e) {
  if (e.m || e.h < 13) return;
  let p = C2(e.p),
    a = 0,
    X = 0,
    Z = 0;
  p.forEach((q, i) => {
    let r = p[(i + 1) % p.length],
      c = q[0] * r[1] - r[0] * q[1];
    ((a += c / 2), (X += (q[0] + r[0]) * c), (Z += (q[1] + r[1]) * c));
  });
  if (Math.abs(a) < 180) return;
  ((X /= 6 * a), (Z /= 6 * a));
  let i = 0;
  p.forEach((q, j) => {
    let [r, s] = [p[(j + 1) % p.length], p[(i + 1) % p.length]];
    Math.hypot(r[0] - q[0], r[1] - q[1]) > Math.hypot(s[0] - p[i][0], s[1] - p[i][1]) && (i = j);
  });
  let q = p[(i + 1) % p.length],
    A = Math.atan2(q[1] - p[i][1], q[0] - p[i][0]),
    z = Math.min(9, Math.sqrt(Math.abs(a)) * 0.26),
    [c, s] = [Math.cos(A), Math.sin(A)],
    holes = (e.o || []).map(C2);
  for (let [o, w, d, h, t] of [
    [0, z * 1.5, z, 2.9, `#a39d92`],
    [z * 1.35, 2.4, 1.8, 1.5, `#c5c8c8`],
    [-z * 1.3, 2.8, 2, 1.2, `#b4b8b8`],
  ]) {
    let ok = [-1, 1].every((f) => [-1, 1].every((g) => w2(X + c * (o + (f * w) / 2) - (s * g * d) / 2, Z + s * (o + (f * w) / 2) + (c * g * d) / 2, p)));
    if (!ok || holes.some((l) => w2(X + c * o, Z + s * o, l))) continue;
    (x.tint(t), x.box(X + c * o, e.h - 0.05, Z + s * o, w, h, d, K.TRIM, A));
  }
  x.tint(`#ffffff`);
}
function raiseFar(x, e) {
  let [S, C, w] = (raise.pal ??= pal()),
    p = e.p,
    n = p.length / 2;
  (x.tint(
    e.s == 0
      ? S[e.k % 5]
      : e.s == 1
        ? C[e.k % C.length]
        : e.s == 4
          ? [`#ffffff`, `#cfe3ea`, `#d9d2c2`][e.k % 3]
          : [`#ffffff`, `#f6ecdc`, `#e6e2dc`, `#efe0cf`][e.k % 4],
  ),
    (x.seed = e.k),
    (x.y = e.y));
  let o = { bay: e.r ? 2.9 : e.s > 2 ? 2.6 : 3.2, floor: e.r ? 3.6 : e.h > 42 ? 3.7 : 3.9 };
  for (let t = 0; t < n; t++) {
    let k = e.e[t],
      r = (t + 1) % n;
    if (k != -1)
      x.wall(
        p[t * 2],
        p[t * 2 + 1],
        p[r * 2],
        p[r * 2 + 1],
        k < -1 ? Math.max(0, -k - 1.6) : -1.5,
        e.h,
        k < -1 && e.r ? (e.s < 2 ? K.SIDE : K.TRIM) : w(e),
        k < -1 && e.r ? (e.s < 2 ? { bay: 4.4, floor: 3.6 } : { metric: 4.5 }) : o,
      );
  }
  (x.tint(`#ffffff`), x.flat(C2(p), e.h, K.ROOF, (e.o || []).map(C2)), onRoof(x, e));
}
function raise(x, e) {
  let [S, C, w, T] = (raise.pal ??= pal());
  {
    let t = C2(e.p),
      n = t.length,
      r =
        e.s == 0
          ? S[e.k % 5]
          : e.s == 1
            ? C[e.k % C.length]
            : e.s == 4
              ? [`#ffffff`, `#cfe3ea`, `#d9d2c2`][e.k % 3]
              : [`#ffffff`, `#f6ecdc`, `#e6e2dc`, `#efe0cf`][e.k % 4];
    (x.tint(r), (x.seed = e.k));
    let i = e.r ? 3.6 : e.h > 42 ? 3.7 : 3.9,
      a = e.r ? 2.9 : e.s > 2 ? 2.6 : 3.2,
      o = Math.min(e.h * 0.5, e.r ? 4.1 : 4.8),
      s = e.m ? 3.3 : 0,
      c = e.h - s;
    x.y = e.y;
    // a hut shows its door on the longest side
    let long = -1,
      hutBrick = e.s == 1 && e.k % 2 == 0,
      porch = !1;
    for (let s = 0, m = 0; s < n && e.h < 4.2; s++) {
      let l = Math.hypot(t[(s + 1) % n][0] - t[s][0], t[(s + 1) % n][1] - t[s][1]) + (e.e[s] == 1 ? 3 : 0);
      e.e[s] >= 0 && l > m && ((m = l), (long = s));
    }
    for (let s = 0; s < n; s++) {
      let l = e.e[s];
      if (l == -1 && !e.m) continue;
      let [u, d] = [t[s], t[(s + 1) % n]],
        f = Math.hypot(d[0] - u[0], d[1] - u[1]);
      if (l == -1) continue;
      let p = l < -1 ? Math.max(0, -l - 1.6) : 0,
        m = q(...u) - e.y,
        h = q(...d) - e.y,
        g = l >= 0 ? Math.max(-6, Math.min(c - 3, q((u[0] + d[0]) / 2, (u[1] + d[1]) / 2) - e.y)) : 0;
      if (
        (l >= 0 && x.wall(...u, ...d, Math.min(m, h, g) - 0.4, g, e.s == 1 ? K.BLANK : K.TRIM, { metric: 4 }),
        l >= 0 && f2(u[0], u[1], d[0], d[1], e.h),
        l < -1 && (!e.r || e.u) && c - p > (e.u ? 2.5 : 5) && f > 2)
      ) {
        x.wall(...u, ...d, p, c, w(e), { bay: a, floor: i });
        continue;
      }
      if (l < -1 || (l == 0 && e.r && f > 9)) {
        e.s < 2 && c - p > 2.6
          ? x.wall(...u, ...d, p, c, K.SIDE, { bay: 4.4, floor: i })
          : x.wall(...u, ...d, p, c, e.s < 2 ? K.BLANK : K.TRIM, { metric: 4.5 });
        l == 0 && (cope(x, e, u, d, f, c), esc(x, e, u, d, f, g, c, i));
        continue;
      }
      if (e.h < 4.2 || f < 0.9) {
        (x.wall(...u, ...d, g, c, hutBrick ? K.BLANK : K.TRIM, { metric: 4 }), e.h < 4.2 && f > 0.5 && hut(x, e, u, d, f, g, c, s == long));
        continue;
      }
      let _ = e.g && l == 1 ? K.SHOP : T[e.s];
      l == 1
        ? (x.wall(...u, ...d, g, g + o, f < 2.3 && !e.g ? w(e) : _, { bay: a, floor: 99, off: f < 4.5 && !e.g ? 0.5 : 0 }),
          x.wall(...u, ...d, g + o, c, w(e), { bay: a, floor: i }))
        : x.wall(...u, ...d, g, c, w(e), { bay: a, floor: i });
      let v = (d[0] - u[0]) / f,
        y = (d[1] - u[1]) / f,
        b = y,
        S = -v;
      l == 1 && e.h < 45 ? 0 : e.m || cope(x, e, u, d, f, c);
      l == 0 && esc(x, e, u, d, f, g, c, i);
      // a canopy over the way in of offices and apartment houses
      if (l == 1 && !porch && !e.r && !e.g && f > 9 && e.h > 9 && E4((u[0] + d[0]) / 2 + b * 3, (u[1] + d[1]) / 2 + S * 3) != 4) {
        porch = !0;
        let A = Math.atan2(y, v),
          [X, Z] = [(u[0] + d[0]) / 2 + b * 0.95, (u[1] + d[1]) / 2 + S * 0.95];
        x.tint([`#3a3f44`, `#6b4a33`, `#d8d4ca`, `#2f4a44`][e.k % 4]);
        x.box(X, g + 2.9, Z, 4.4, 0.22, 1.9, K.WHITE, A);
        x.tint(`#33383b`);
        for (let o of [-1.9, 1.9]) x.box(X + v * o + b * 0.75, g, Z + y * o + S * 0.75, 0.12, 2.9, 0.12, K.WHITE, A);
        x.tint(r);
      }
      if (l == 1 && e.h < 45) {
        let t = (e, t, n, r) => {
          let i = n * 0.6,
            a = [u[0] - v * i + b * n, u[1] - y * i + S * n],
            o = [d[0] + v * i + b * n, d[1] + y * i + S * n];
          (x.quad([a[0], e, a[1]], [o[0], e, o[1]], [o[0], e + t, o[1]], [a[0], e + t, a[1]], 0, 0, f / 3, t / 3, r),
            x.tri([a[0], e + t, a[1]], [o[0], e + t, o[1]], [d[0], e + t, d[1]], [0, 0], [1, 0], [1, 1], r, !0),
            x.tri([a[0], e + t, a[1]], [d[0], e + t, d[1]], [u[0], e + t, u[1]], [0, 0], [1, 1], [0, 1], r, !0),
            x.quad([u[0], e, u[1]], [d[0], e, d[1]], [o[0], e, o[1]], [a[0], e, a[1]], 0, 0, f / 3, 0.2, r));
        };
        if (
          (e.s == 0 ? K.BROWN : K.TRIM,
          t(c - 0.55, 0.55, 0.42, e.s == 0 ? K.ASHLAR : K.TRIM),
          t(c - 0.85, 0.3, 0.2, e.s == 0 ? K.ASHLAR : K.TRIM),
          t(g + o - 0.12, 0.24, 0.12, e.s == 0 ? K.ASHLAR : K.TRIM),
          e.g && f > 4)
        ) {
          let t = [`#7a2f2a`, `#264a3f`, `#2d3c5c`, `#33302d`, `#c9b78f`][(e.k + s) % 5];
          x.tint(t);
          let n = [u[0] + v * 0.4, u[1] + y * 0.4],
            i = [d[0] - v * 0.4, d[1] - y * 0.4];
          (x.quad(
            [n[0] + b * 1.3, g + 2.55, n[1] + S * 1.3],
            [i[0] + b * 1.3, g + 2.55, i[1] + S * 1.3],
            [i[0], g + 3.35, i[1]],
            [n[0], g + 3.35, n[1]],
            0,
            0,
            1,
            1,
            K.WHITE,
          ),
            x.tint(r));
        }
        // window boxes on some of the old houses, a pair of tubs by some shops
        if (raise.r && e.r && e.s < 3 && e.k % 3 == 0 && f > 4.5) {
          let n = Math.max(1, Math.round(f / a)),
            m = Math.max(1, Math.round((c - g - o) / i)),
            H = (c - g - o) / m;
          for (let j = 0; j < Math.min(m, 2); j++)
            for (let k = 0; k < n; k++) {
              let t = (f * (k + 0.5)) / n;
              raise.r.sills.push([u[0] + v * t + b * 0.16, u[1] + y * t + S * 0.16, e.y + g + o + H * (j + 0.158), Math.atan2(y, v), e.k]);
            }
        }
        if (raise.r && e.g && f > 4.5 && (e.k + s) % 5 < 2) for (let t of [0.7, f - 0.7]) raise.r.tubs.push([u[0] + v * t + b * 0.72, u[1] + y * t + S * 0.72]);
        if (e.r && !e.g && f > 4.5) {
          let e = 0.5 / Math.max(1, Math.round(f / a)),
            t = u[0] + v * f * e,
            n = u[1] + y * f * e,
            i = Math.atan2(y, v);
          x.tint(`#b59a86`);
          for (let e = 0; e < 4; e++) {
            let r = 2 - e * 0.5,
              a = t + (b * r) / 2,
              o = n + (S * r) / 2;
            E4(t + b * 2.4, n + S * 2.4) != 4 && x.box(a, g + e * 0.22, o, 2, 0.22, r, K.TRIM, i);
          }
          x.tint(r);
        }
      }
    }
    // the ceiling of a passage
    e.u && (x.tint(`#d8cfbf`), x.flat([...t].reverse(), e.u, K.TRIM), x.tint(r));
    let l = (e.o || []).map(C2);
    for (let t of l)
      for (let n = 0; n < t.length; n++) {
        let r = t[n],
          o = t[(n + 1) % t.length];
        (x.wall(...r, ...o, 0, c, w(e), { bay: a, floor: i }), x.wall(...o, ...r, 0, c, w(e), { bay: a, floor: i }));
      }
    x.tint(`#ffffff`);
    let u = !1;
    if (e.m) {
      let r = e.e.map((e) => (e == -1 || e < -1 ? 0 : 1.5)),
        o = t.map((e, i) => {
          let a = (i + n - 1) % n,
            o = t[a],
            s = t[(i + 1) % n],
            c = Math.hypot(e[0] - o[0], e[1] - o[1]),
            l = Math.hypot(s[0] - e[0], s[1] - e[1]),
            u = [(e[0] - o[0]) / c, (e[1] - o[1]) / c],
            d = [(s[0] - e[0]) / l, (s[1] - e[1]) / l],
            f = [e[0] - u[1] * r[a], e[1] + u[0] * r[a]],
            p = [e[0] - d[1] * r[i], e[1] + d[0] * r[i]],
            m = u[0] * d[1] - u[1] * d[0];
          if (Math.abs(m) < 0.2) return [(f[0] + p[0]) / 2, (f[1] + p[1]) / 2];
          let h = ((p[0] - f[0]) * d[1] - (p[1] - f[1]) * d[0]) / m;
          return [f[0] + u[0] * h, f[1] + u[1] * h];
        }),
        s = (e) => {
          let t = 0;
          for (let n = 0; n < e.length; n++) {
            let r = e[(n + 1) % e.length];
            t += e[n][0] * r[1] - r[0] * e[n][1];
          }
          return t / 2;
        };
      if (s(o) > s(t) * 0.35 && o.every((e, n) => Math.hypot(e[0] - t[n][0], e[1] - t[n][1]) < 4)) {
        u = !0;
        for (let r = 0; r < n; r++) {
          let i = (r + 1) % n,
            s = t[r],
            l = t[i],
            u = Math.hypot(l[0] - s[0], l[1] - s[1]),
            d = e.e[r] >= 0 && u > 2.4;
          x.quad(
            [s[0], c, s[1]],
            [l[0], c, l[1]],
            [o[i][0], e.h, o[i][1]],
            [o[r][0], e.h, o[r][1]],
            0,
            0,
            d ? Math.max(1, Math.round(u / a)) / 2 : u / 5,
            d ? 1 : 0.6,
            d ? K.MANSARD : e.e[r] >= 0 ? K.SLATE : K.BLANK,
          );
        }
        x.flat(o, e.h, K.ROOF);
      } else for (let r = 0; r < n; r++) e.e[r] != -1 && x.wall(...t[r], ...t[(r + 1) % n], c, e.h, w(e), { bay: a, floor: i });
    }
    u || x.flat(t, e.h, K.ROOF, l);
    let d = 0,
      f = 0;
    for (let e of t) ((d += e[0] / n), (f += e[1] / n));
    if (w2(d, f, t)) {
      if (e.r && e.h > 5.5) {
        x.tint(`#c98f7c`);
        let r = t[e.k % n],
          a = 0.6;
        // stay on the roof when the house bends around a corner
        for (
          ;
          a > 0 && ![-0.9, 0.9].every((i) => w2(d + (r[0] - d) * a + i, f + (r[1] - f) * a + i, t) && w2(d + (r[0] - d) * a - i, f + (r[1] - f) * a + i, t));
        )
          a -= 0.15;
        x.box(d + (r[0] - d) * a, e.h - 0.3, f + (r[1] - f) * a, 0.9, 2, 1.7, K.BLANK, e.k);
      } else e.h > 14 && (x.tint(`#b5b1aa`), x.box(d, e.h, f, 5, 2.8, 4, K.TRIM, 0.35));
    }
  }
}
function inCore(x, z, m = 0) {
  return x > y4.x0 - m && x < y4.x1 + m && z > y4.z0 - m && z < y4.z1 + m;
}
function S2(e, t) {
  r3 = i3 = t;
  paintMaps();

  W.segs = u4.filter((e) => e.core);
  W.ramps = h4;
  let n = Sy(7),
    r = { lamps: [], parked: [], trees: [] },
    i = (e, t) => {
      let n = [];
      for (let r = e; r <= t; r += 8) n.push(r);
      return n;
    },
    a = i(-984, 928),
    o = i(-744, 752);
  {
    let t = [];
    for (let e = 1; e < o.length; e++)
      for (let n = 1; n < a.length; n++) {
        cell(t, a[n - 1], a[n], o[e - 1], o[e]);
      }
    let n = lay(e, `base`, t, { map: Ey.paving(), surf: `paving` }, 3, 0.68, `raw`),
      r = new Tc({ colorWrite: !1, side: 2 });
    for (let t of n.tiles) {
      let n = new gl(t.geometry, r);
      ((n.position.y = -0.35), (n.renderOrder = -500), e.add(n), reach(n, 1500));
    }
    slots.depth = r;
    {
    }
  }
  for (let _ of ground(e, W, (...a) => lay(e, ...a), r, n, t));
  let x = new n2();
  raise.r = r;
  for (let e of W.buildings) raise(x, e);
  let xl = new n2();
  ((x.y = 0), o2(xl, W, { pts: C2, addSeg: f2, addCirc: p2, bridges: c4, pip: w2, H: q, deckY: _4 }), (x.y = 0), x.tint(`#ffffff`));
  bridgesIn(x, (a, b) => inCore(a, b, 0));
  railsIn(x, W.rails, (a, b) => inCore(a, b, 0));
  x.y = 0;
  let O = (function (e, t) {
    let n = new hf({ vertexColors: !0, roughness: 0.92, metalness: 0 });
    return (
      (n.onBeforeCompile = (n) => {
        ((n.uniforms.uTex = { value: e }),
          (n.uniforms.uNight = t.night),
          (n.uniforms.uSnow = t.snow),
          (n.uniforms.uBay = { value: Cy.map((e) => new z(...e)) }),
          (n.vertexShader = n.vertexShader
            .replace(
              `#include <common>`,
              `#include <common>
attribute vec2 aLay;flat varying vec2 vLay;varying vec2 vT;varying float vUp;varying vec2 vXZ;`,
            )
            .replace(
              `#include <uv_vertex>`,
              `#include <uv_vertex>
vLay=aLay;vT=uv;vUp=normal.y;vXZ=position.xz;`,
            )),
          (n.fragmentShader = n.fragmentShader
            .replace(
              `#include <common>`,
              `#include <common>
uniform sampler2DArray uTex;uniform float uNight,uSnow;varying float vUp;varying vec2 vXZ;uniform vec2 uBay[${Cy.length}];flat varying vec2 vLay;varying vec2 vT;float gGlass;float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`,
            )
            .replace(
              `#include <map_fragment>`,
              `vec4 tx=texture(uTex,vec3(vT,vLay.x));diffuseColor.rgb*=tx.rgb;gGlass=1.-tx.a;int li=int(vLay.x+.5);${BARE(K)}{if(li==${K.SHOP}){vec2 cid=floor(vT*uBay[li]);vec2 cuv=fract(vT*uBay[li]);vec2 sd=vec2(cid.x+vLay.y*7.13+floor(vXZ.x/9.)*.37,cid.y+vLay.y*3.7+floor(vXZ.y/9.)*.71);float k1=h21(sd+1.7),k2=h21(sd+9.1),k3=h21(sd+23.4);
if(gGlass>.5){vec2 g=vec2((cuv.x-.07)/.86,(cuv.y-.131)/.586);vec3 c=mix(vec3(.72,.47,.22),vec3(.42,.5,.5),step(.6,k2))*(.28+.6*g.y);int ty=int(k1*6.);
if(ty==0){float rw=floor(g.y*4.),it=floor(g.x*12.);float h=h21(vec2(it,rw)+k2*50.);vec2 f=vec2(fract(g.x*12.),fract(g.y*4.));if(f.y<.35+.5*h&&f.x<.82&&g.y<.99)c=mix(c,.12+.6*fract(vec3(h*7.,h*11.+.3,h*17.+.6)),.85);if(f.y>.93)c*=.35;}
else if(ty==1){for(int i=0;i<3;i++){float fx=.2+.3*float(i),h=h21(vec2(float(i),k2*40.));vec2 p=vec2((g.x-fx)*1.25,g.y);float body=smoothstep(.02,.0,abs(p.x)-mix(.075,.05,smoothstep(.25,.62,p.y))-.03*step(.5,p.y)*step(p.y,.62));if(p.y>.08&&p.y<.66&&body>.5)c=.05+.55*fract(vec3(h*5.,h*9.+.2,h*13.+.5));if(length(p-vec2(0.,.73))<.045)c=vec3(.75,.7,.62);}if(g.y<.07)c=vec3(.5,.45,.38);}
else if(ty==2){if(g.y<.3)c=vec3(.16,.08,.035)*(1.+.3*step(.27,g.y));for(int i=0;i<3;i++){vec2 p=vec2((g.x-.2-.3*float(i))*1.25,g.y-.74);c+=vec3(1.,.62,.25)*(.9*smoothstep(.06,.03,length(p))+.25*smoothstep(.3,.0,length(p)));if(abs(p.x)<.005&&p.y>0.)c*=.3;}float b=fract(g.x*9.);if(g.y>.3&&g.y<.42&&b<.4)c=mix(c,vec3(.7,.6,.4),.8);}
else if(ty==3){vec2 q=vec2(fract(g.x*3.),(g.y-.28)/.5);if(q.x>.14&&q.x<.86&&q.y>0.&&q.y<1.){float h=h21(vec2(floor(g.x*3.),k3*30.));c=vec3(.03);if(q.x>.19&&q.x<.81&&q.y>.06&&q.y<.94)c=mix(vec3(.75,.7,.6),.1+.6*fract(vec3(h*3.,h*7.+.4,h*5.+.7)),smoothstep(.45,.2,length(vec2(q.x-.5,(q.y-.5)*.8))));}}
else if(ty==4){float h=h21(vec2(floor(g.x*8.),k3*20.));float t=.28+.35*h;vec2 p=vec2(fract(g.x*8.)-.5,(g.y-t)*3.);if(length(p)<.52)c=mix(vec3(.05,.2,.05),fract(vec3(h*9.+.5,h*3.,h*7.+.2))*.7,step(.45,h));else if(g.y<t&&abs(p.x)<.05)c=vec3(.04,.14,.04);if(g.y<.14)c=vec3(.3,.13,.06);}
else{if(g.y>.25+.5*k3)c=vec3(.62,.58,.5)*(.72+.28*step(.2,fract(g.y*22.)));}
if(cuv.x>.485&&cuv.x<.51)c=vec3(.02);tx.rgb=c;diffuseColor.rgb=c*.85;}
else if(max(tx.r,tx.b)<.05){vec3 pc=k3<.3?vec3(.024,.022,.02):k3<.45?vec3(.015,.06,.035):k3<.6?vec3(.02,.035,.09):k3<.74?vec3(.12,.02,.02):k3<.87?vec3(.42,.38,.3):vec3(.13,.07,.03);diffuseColor.rgb=pc*(.7+tx.r*12.);}
else diffuseColor.rgb*=.75+.4*fract(vec3(k2*3.,k2*5.+.4,k2*7.+.8));}
float sn=uSnow*smoothstep(.35,.8,vUp)*(li==19?.25:1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.95),sn*.93);}`,
            )
            .replace(
              `#include <roughnessmap_fragment>`,
              `float roughnessFactor=mix(roughness,.1,gGlass);if(li==${K.GOLD})roughnessFactor=.28;if(li==${K.MIRROR})roughnessFactor=.05;`,
            )
            .replace(`#include <metalnessmap_fragment>`, `float metalnessFactor=li==${K.GOLD}?1.:li==${K.MIRROR}?.88:gGlass*.35;`)
            .replace(
              `#include <emissivemap_fragment>`,
              `#include <emissivemap_fragment>
      vec2 cellId=floor(vT*uBay[li]);float hh=h21(cellId+vLay.y*17.3+vLay.x);float lit=li==${K.SHOP}?1.:step(li==${K.MIRROR}?.86:.58,hh);
      vec3 warm=mix(vec3(1.,.62,.28),vec3(1.,.86,.66),fract(hh*7.));totalEmissiveRadiance+=gGlass*lit*uNight*warm*(li==${K.SHOP}?tx.rgb*3.2+.25:vec3(.85*(.6+.6*fract(hh*13.))));if(li==${K.GOLD})totalEmissiveRadiance+=uNight*vec3(.5,.3,.06);if(li==${K.SIGN}&&(vT.y>.5||vT.x<.5))totalEmissiveRadiance+=uNight*tx.rgb*(vT.y<.5?2.2:.85);`,
            )));
      }),
      n
    );
  })(
    (function () {
      let e = wy.length,
        t = new Uint8Array(G * G * 4 * e),
        n = document.createElement(`canvas`),
        r = document.createElement(`canvas`);
      n.width = n.height = r.width = r.height = G;
      let i = n.getContext(`2d`, { willReadFrequently: !0 }),
        a = r.getContext(`2d`, { willReadFrequently: !0 });
      wy.forEach((e, n) => {
        (i.clearRect(0, 0, G, G), (a.fillStyle = `#fff`), a.fillRect(0, 0, G, G), e(i, a, Sy(n * 97 + 5)));
        let r = i.getImageData(0, 0, G, G).data,
          o = a.getImageData(0, 0, G, G).data;
        for (let e = 0; e < G; e++) {
          let i = n * G * G * 4 + (1023 - e) * G * 4,
            a = e * G * 4;
          for (let e = 0; e < G; e++, i += 4, a += 4) ((t[i] = r[a]), (t[i + 1] = r[a + 1]), (t[i + 2] = r[a + 2]), (t[i + 3] = o[a]));
        }
      });
      let o = new ia(t, G, G, e);
      return (
        (o.format = wt),
        (o.colorSpace = Cr),
        (o.wrapS = o.wrapT = nt),
        (o.minFilter = ct),
        (o.magFilter = ot),
        (o.generateMipmaps = !0),
        (o.anisotropy = 8),
        (o.needsUpdate = !0),
        o
      );
    })(),
    t,
  );
  r.mat = blocks.mat = O;
  for (let t of W.sights || []) sight(t, x, { K, rod: i2, f2, p2, q });
  x.y = 0;
  for (let t of x.meshes(O)) (e.add(t), blocks.core(t));
  blocks.far(e, t); // after the near versions are known, so that the two are never shown together
  for (let t of xl.meshes(O)) e.add(t);
  for (let e of W.waters)
    if (e.a > 200)
      for (let t of [C2(e.p), ...e.h.map(C2)])
        for (let e = 0; e < t.length; e++) {
          let n = t[e],
            r = t[(e + 1) % t.length],
            i = Math.hypot(r[0] - n[0], r[1] - n[1]),
            a = Math.max(1, Math.ceil(i / 2));
          if (inCore(n[0], n[1], 4))
            for (let e = 0; e < a; e++) {
              let t = n[0] + ((r[0] - n[0]) * e) / a,
                i = n[1] + ((r[1] - n[1]) * e) / a,
                o = n[0] + ((r[0] - n[0]) * (e + 1)) / a,
                s = n[1] + ((r[1] - n[1]) * (e + 1)) / a;
              v4((t + o) / 2, (i + s) / 2, 0.6) || f2(t, i, o, s, 0.3, 2);
            }
        }
  for (let e of c4)
    for (let t = 1; t < e.q.length; t++) {
      let n = e.q[t - 1],
        r = e.q[t],
        i = Math.hypot(r[0] - n[0], r[1] - n[1]),
        a = ((-(r[1] - n[1]) / i) * e.w) / 2,
        o = (((r[0] - n[0]) / i) * e.w) / 2;
      (f2(n[0] + a, n[1] + o, r[0] + a, r[1] + o, 1, 3), f2(n[0] - a, n[1] - o, r[0] - a, r[1] - o, 1, 3));
    }
  for (let e = 0; e < W.trees.length; e += 2) {
    let t = W.trees[e],
      i = W.trees[e + 1];
    if (E4(t, i) == 2 || v4(t, i, 1) || underDeck(t, i) || inCrown(t, i)) continue;
    let a = 99;
    if (Math.abs(t - 250) < 220 && Math.abs(i + 110) < 220)
      for (let e = 0; e < s4.length; e++) {
        let [n, r] = [s4[e], s4[(e + 1) % s4.length]],
          [o, s] = E2(t, i, ...n, ...r);
        a = Math.min(a, Math.hypot(o - t, s - i));
      }
    (r.trees.push({ x: t, z: i, s: 0.75 + n() * 0.6, a: n() * 6.28, w: +(a < 9 && n() < 0.6), c: n() }), p2(t, i, 0.32));
  }
  for (let e of r.lamps) p2(e[0], e[1], 0.12);
  return r;
}
var C2,
  w2,
  T2,
  E2,
  e4,
  q,
  t4,
  n4,
  r4,
  i4,
  a4,
  o4,
  s4,
  c4,
  l4,
  u4,
  d4,
  f4,
  p4,
  m4,
  h4,
  g4,
  _4,
  v4,
  y4,
  b4,
  x4,
  S4,
  C4,
  w4,
  T4,
  E4,
  e3,
  t3,
  n3,
  r3,
  i3,
  a3,
  o3 = e(() => {
    (gv(),
      py(),
      e2(),
      r2(),
      l2(),
      (C2 = (e) => {
        let t = [];
        for (let n = 0; n < e.length; n += 2) t.push([e[n], e[n + 1]]);
        return t;
      }),
      (w2 = (e, t, n) => {
        let r = !1;
        for (let i = 0, a = n.length - 1; i < n.length; a = i++) {
          let o = n[i],
            s = n[a];
          o[1] > t != s[1] > t && e < ((s[0] - o[0]) * (t - o[1])) / (s[1] - o[1]) + o[0] && (r = !r);
        }
        return r;
      }),
      (T2 = 0.17),
      (E2 = (e, t, n, r, i, a) => {
        let o = i - n,
          s = a - r,
          c = o * o + s * s || 1e-9,
          l = Math.max(0, Math.min(1, ((e - n) * o + (t - r) * s) / c));
        return [n + o * l, r + s * l, l];
      }),
      (e4 = W.dem),
      (q = (e, t) => {
        let n = Math.max(0, Math.min(e4.w - 1.001, (e - e4.x0) / e4.s)),
          r = Math.max(0, Math.min(e4.h - 1.001, (t - e4.z0) / e4.s)),
          i = n | 0,
          a = r | 0,
          o = n - i,
          s = r - a,
          c = a * e4.w + i,
          l = e4.d;
        return ((l[c] * (1 - o) + l[c + 1] * o) * (1 - s) + (l[c + e4.w] * (1 - o) + l[c + e4.w + 1] * o) * s) / 100;
      }),
      (t4 = new B()),
      (n4 = new B()),
      (r4 = new B()),
      (i4 = new oa()),
      (a4 = 16),
      (o4 = new Map()),
      (s4 = C2(W.waters.find((e) => /Lagoon/.test(e.n) && !/Storrow/.test(e.n)).p)),
      (c4 = []),
      (l4 = new Map()),
      (u4 = []),
      (d4 = (e, t) => e * 4096 + t),
      (f4 = 16));
    let coreR = new Set(W.roads);
    for (let e of W.allRoads)
      if (e.k == 1 || e.k == 2)
        for (let t = 2; t < e.p.length; t += 2) {
          let n = [e.p[t - 2], e.p[t - 1], e.p[t], e.p[t + 1], e.w / 2],
            r = e.w / 2 + 2;
          ((n.core = coreR.has(e)), u4.push(n));
          for (let e = Math.floor((Math.min(n[0], n[2]) - r) / f4); e <= Math.floor((Math.max(n[0], n[2]) + r) / f4); e++)
            for (let t = Math.floor((Math.min(n[1], n[3]) - r) / f4); t <= Math.floor((Math.max(n[1], n[3]) + r) / f4); t++) {
              let r = d4(e, t),
                i = l4.get(r);
              (i || l4.set(r, (i = { s: [], r: [] })), i.s.push(n));
            }
        }
    ((p4 = (e, t) => l4.get(d4(Math.floor(e / f4), Math.floor(t / f4)))),
      (m4 = (e, t) => {
        let n = p4(e, t),
          r = 9;
        if (n)
          for (let i of n.s) {
            let [n, a] = E2(e, t, i[0], i[1], i[2], i[3]),
              o = Math.hypot(e - n, t - a) - i[4];
            o < r && (r = o);
          }
        return r;
      }),
      (h4 = []),
      (g4 = 1.35));
    h4 = rampsOf(Array.from({ length: W.eCore / 4 }, (e, t) => t * 4));
    for (let e of W.paths)
      if (e.b) {
        let t = C2(e.p),
          n = t.length > 2 ? t[t.length >> 1] : [(t[0][0] + t[1][0]) / 2, (t[0][1] + t[1][1]) / 2];
        if (!W.waters.some((e) => e.a > 3e3 && w2(n[0], n[1], C2(e.p)))) continue;
        let r = w2(n[0], n[1], s4);
        if (!r) continue;
        let i = 0;
        for (let e = 1; e < t.length; e++) i += Math.hypot(t[e][0] - t[e - 1][0], t[e][1] - t[e - 1][1]);
        c4.push({ q: t, main: r, len: i, w: r ? 4.6 : 4, ya: q(...t[0]), yb: q(...t[t.length - 1]) });
      }
    ((_4 = (e, t) => e.ya + (e.yb - e.ya) * t + Math.sin(t * Math.PI) * (e.main ? 1.5 : 0.9)),
      (v4 = (e, t, n) =>
        c4.some((r) => {
          for (let i = 1; i < r.q.length; i++) {
            let [a, o] = E2(e, t, ...r.q[i - 1], ...r.q[i]);
            if (Math.hypot(a - e, o - t) < r.w / 2 + n) return !0;
          }
        })),
      (y4 = W.B),
      (b4 = Math.ceil(y4.x1 - y4.x0)),
      (x4 = Math.ceil(y4.z1 - y4.z0)),
      (S4 = [MAP.w, MAP.h]),
      (C4 = document.createElement(`canvas`)),
      (w4 = new Uint8Array(b4 * x4)),
      (T4 = { PAVE: 0, GRASS: 1, WATER: 2, PATH: 3, ROAD: 4, BLDG: 5 }),
      (E4 = (e, t) => {
        let n = (e - y4.x0) | 0,
          r = (t - y4.z0) | 0;
        if (e >= y4.x0 && t >= y4.z0 && n < b4 && r < x4) return w4[r * b4 + n];
        if (e < MAP.x0 || t < MAP.z0 || e >= MAP.x0 + MAP.w || t >= MAP.z0 + MAP.h) return 0;
        let N = W.TS,
          i = Math.floor(e) % N,
          a = Math.floor(t) % N;
        return rasterAt(e, t)[(a < 0 ? a + N : a) * N + (i < 0 ? i + N : i)];
      }),
      (e3 = (e, t, n, r) => {
        let i = (e - n) ** 2 + (t - r) ** 2;
        if (i < 4) return 0;
        if (i > 3600) return i;
        let tol = i < 49 ? 0.12 : 0.03;
        let a = q(e, t),
          o = q(n, r);
        for (let s of [0.25, 0.5, 0.75]) if (Math.abs(q(e + (n - e) * s, t + (r - t) * s) - a - (o - a) * s) > tol) return i;
        return 0;
      }),
      (t3 = 200),
      (n3 = 128),
      (a3 = (e, t) => (e < 130 && e > -985 && t < 270) || (t > 700 && e > -900 && e < 1000) || (e > 900 && t < -860)));
  });
function s3(e, t = !1) {
  let n = e[0].index !== null,
    r = new Set(Object.keys(e[0].attributes)),
    i = new Set(Object.keys(e[0].morphAttributes)),
    a = {},
    o = {},
    s = e[0].morphTargetsRelative,
    c = new pc();
  c.morphTargetsRelative = s;
  let l = 0;
  for (let u = 0; u < e.length; ++u) {
    let d = e[u],
      f = 0,
      p = 0;
    if (n !== (d.index !== null))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`,
        ),
        null
      );
    for (let e in d.attributes) {
      if (!r.has(e))
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `. All geometries must have compatible attributes; make sure "` +
              e +
              `" attribute exists among all geometries, or in none of them.`,
          ),
          null
        );
      (a[e] === void 0 && (a[e] = []), a[e].push(d.attributes[e]), f++);
    }
    if (f !== r.size)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` + u + `. Make sure all geometries have the same number of attributes.`,
        ),
        null
      );
    if (s !== d.morphTargetsRelative)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. .morphTargetsRelative must be consistent throughout all geometries.`,
        ),
        null
      );
    for (let t in d.morphAttributes) {
      if (!i.has(t))
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `.  .morphAttributes must be consistent throughout all geometries.`,
          ),
          null
        );
      if (d.morphAttributes[t].length !== e[0].morphAttributes[t].length)
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `. All geometries must have the same number of morph targets for the "` +
              t +
              `" morph attribute.`,
          ),
          null
        );
      (o[t] === void 0 && (o[t] = []), o[t].push(d.morphAttributes[t]), p++);
    }
    if (p !== i.size)
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
            u +
            `. Make sure all geometries have the same number of morph attributes.`,
        ),
        null
      );
    if (t) {
      let e;
      if (n) e = d.index.count;
      else if (d.attributes.position !== void 0) e = d.attributes.position.count;
      else
        return (
          console.error(
            `THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index ` +
              u +
              `. The geometry must have either an index or a position attribute`,
          ),
          null
        );
      (c.addGroup(l, e, u), (l += e));
    }
  }
  if (n) {
    let t = 0,
      n = [];
    for (let r = 0; r < e.length; ++r) {
      let i = e[r].index;
      for (let e = 0; e < i.count; ++e) n.push(i.getX(e) + t);
      t += e[r].attributes.position.count;
    }
    c.setIndex(n);
  }
  for (let e in a) {
    let t = c3(a[e]);
    if (!t) return (console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ` + e + ` attribute.`), null);
    c.setAttribute(e, t);
  }
  for (let e in o) {
    let t = o[e][0].length;
    if (t !== 0) {
      ((c.morphAttributes = c.morphAttributes || {}), (c.morphAttributes[e] = []));
      for (let n = 0; n < t; ++n) {
        let t = [];
        for (let r = 0; r < o[e].length; ++r) t.push(o[e][r][n]);
        let r = c3(t);
        if (!r) return (console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the ` + e + ` morphAttribute.`), null);
        c.morphAttributes[e].push(r);
      }
    }
  }
  return c;
}
function c3(e) {
  let t,
    n,
    r,
    i = -1,
    a = 0;
  for (let o = 0; o < e.length; ++o) {
    let s = e[o];
    if ((t === void 0 && (t = s.array.constructor), t !== s.array.constructor))
      return (
        console.error(
          `THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`,
        ),
        null
      );
    if ((n === void 0 && (n = s.itemSize), n !== s.itemSize))
      return (
        console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),
        null
      );
    if ((r === void 0 && (r = s.normalized), r !== s.normalized))
      return (
        console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),
        null
      );
    let c = s.isInterleavedBufferAttribute ? ht : s.gpuType;
    if ((i === -1 && (i = c), i !== c))
      return (
        console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),
        null
      );
    a += s.count * n;
  }
  let o = new t(a),
    s = new ws(o, n, r),
    c = 0;
  for (let t = 0; t < e.length; ++t) {
    let r = e[t];
    if (r.isInterleavedBufferAttribute) {
      let e = c / n;
      for (let t = 0, i = r.count; t < i; t++)
        for (let i = 0; i < n; i++) {
          let n = r.getComponent(t, i);
          s.setComponent(t + e, i, n);
        }
    } else o.set(r.array, c);
    c += r.count * n;
  }
  return (i !== void 0 && (s.gpuType = i), s);
}
(o3(), gv(), new Int32Array(new Float64Array(1).buffer));
var n = t({
  BLUE: () => g3,
  bench: () => T3,
  bikeFar: () => s6,
  capsule: () => m3,
  car: () => S3,
  carFar: () => o6,
  cityBike: () => u6,
  crank: () => b3,
  duck: () => r6,
  duckBoat: () => c6,
  equestrian: () => t6,
  fireEngine: () => l6,
  fork: () => y3,
  frame: () => v3,
  lamp: () => C3,
  lampGlass: () => w3,
  merge: () => p3,
  parkedBike: () => x3,
  part: () => J,
  police: () => a6,
  standing: () => n6,
  swanBoat: () => i6,
  tube: () => Y,
  wheel: () => _3,
});
gv();
var u3 = oa,
  d3 = B,
  f3 = pi;
function J(e, t, n = [0, 0, 0], r = [0, 0, 0], i = [1, 1, 1]) {
  ((e = e.index ? e.toNonIndexed() : e.clone()).deleteAttribute(`uv`),
    e.applyMatrix4(new u3().compose(new d3(...n), new f3().setFromEuler(new ga(...r)), new d3(...i))));
  let a = new V(t),
    o = e.attributes.position.count,
    s = new Float32Array(o * 3);
  for (let e = 0; e < o; e++) s.set([a.r, a.g, a.b], e * 3);
  return (e.setAttribute(`color`, new ws(s, 3)), e);
}
var p3 = (e) => s3(e);
function Y(e, t, n, r, i = n, a = 8) {
  let o = new d3(...e),
    s = new d3(...t),
    c = o.distanceTo(s),
    l = new ad(i, n, c, a);
  return (
    l.applyMatrix4(
      new u3().compose(o.clone().add(s).multiplyScalar(0.5), new f3().setFromUnitVectors(new d3(0, 1, 0), s.clone().sub(o).normalize()), new d3(1, 1, 1)),
    ),
    J(l, r)
  );
}
function m3(e, t, n, r, i = n) {
  return (new d3(...e), new d3(...t), p3([Y(e, t, n, r, i, 10), J(new sf(n, 10, 8), r, e), J(new sf(i, 10, 8), r, t)]));
}
var h3 = (e, t, n, r = [1, 1, 1], i = [0, 0, 0]) => J(new sf(t, 14, 10), n, e, i, r),
  g3 = `#1f6fb2`;
function _3() {
  let e = [
    J(new cf(0.315, 0.026, 8, 32), `#1b1c1e`),
    J(new cf(0.288, 0.012, 6, 32), `#b9bec4`),
    J(new ad(0.035, 0.035, 0.1, 10), `#80858b`, [0, 0, 0], [Math.PI / 2, 0, 0]),
  ];
  for (let t = 0; t < 14; t++) {
    let n = (t / 14) * 6.283;
    e.push(Y([0, 0, t % 2 ? 0.03 : -0.03], [Math.cos(n) * 0.285, Math.sin(n) * 0.285, 0], 0.0022, `#c9cdd2`, 0.0022, 4));
  }
  return p3(e);
}
function v3() {
  let e = g3,
    t = [
      Y([0.4, 0.78, 0], [0.36, 0.62, 0], 0.038, e),
      Y([0.37, 0.66, 0], [0.02, 0.3, 0], 0.05, e, 0.055),
      Y([0.02, 0.3, 0], [-0.16, 0.62, 0], 0.038, e),
      Y([-0.16, 0.62, 0], [-0.2, 0.95, 0], 0.018, `#c3c8cd`),
      Y([0.02, 0.3, 0], [-0.09, 0.45, 0], 0.05, e),
      J(new sf(0.12, 12, 8), `#1c1d1f`, [-0.22, 0.97, 0], [0, 0, 0.05], [1.15, 0.42, 0.85]),
      J(new ad(0.09, 0.09, 0.05, 18), `#26292c`, [0.02, 0.3, 0.05], [Math.PI / 2, 0, 0]),
      J(new nd(0.5, 0.1, 0.03), `#26292c`, [-0.25, 0.32, 0.07]),
    ];
  for (let n of [0.06, -0.06]) t.push(Y([0.02, 0.3, n], [-0.54, 0.33, n], 0.017, e), Y([-0.16, 0.6, n * 0.5], [-0.54, 0.33, n], 0.014, e));
  return (
    t.push(
      ((t, n, r) => {
        let i = new cf(0.37, 0.035, 5, 18, 2.65);
        return (i.rotateZ(n), i.scale(1, 1, 1.5), J(i, e, [t, 0.33, 0]));
      })(-0.54, 0.35, 3),
    ),
    t.push(J(new nd(0.03, 0.05, 0.07), `#e02020`, [-0.93, 0.5, 0])),
    p3(t)
  );
}
function y3() {
  let e = g3,
    t = [],
    n = new cf(0.37, 0.035, 5, 16, 1.9);
  (n.rotateZ(0.75), n.scale(1, 1, 1.5), t.push(J(n, e, [0.54, 0.33, 0])));
  for (let n of [0.06, -0.06]) t.push(Y([0.41, 0.72, n], [0.54, 0.33, n], 0.016, e));
  (t.push(Y([0.41, 0.74, 0], [0.36, 1.02, 0], 0.022, `#c3c8cd`)), t.push(Y([0.36, 1.03, -0.1], [0.36, 1.03, 0.1], 0.016, `#33363a`)));
  for (let e of [1, -1])
    t.push(Y([0.36, 1.03, 0.1 * e], [0.18, 1.07, 0.3 * e], 0.014, `#33363a`), Y([0.18, 1.07, 0.3 * e], [0.07, 1.06, 0.32 * e], 0.02, `#17181a`));
  for (let e of [0.78, 0.86, 0.95])
    for (let n of [1, -1]) t.push(Y([0.44, e, 0.17 * n], [0.76, e, 0.19 * n], 0.008, `#202225`), Y([0.76, e, 0.19], [0.76, e, -0.19], 0.008, `#202225`));
  for (let e = 0; e < 7; e++) {
    let n = -0.18 + e * 0.06;
    t.push(Y([0.76, 0.72, n], [0.76, 0.96, n], 0.006, `#202225`), Y([0.44, 0.72, n], [0.76, 0.72, n], 0.006, `#202225`));
  }
  for (let e = 0; e < 5; e++) for (let n of [1, -1]) t.push(Y([0.46 + e * 0.07, 0.72, 0.18 * n], [0.46 + e * 0.07, 0.96, 0.18 * n], 0.006, `#202225`));
  return (t.push(J(new nd(0.03, 0.05, 0.08), `#fff6d8`, [0.79, 0.8, 0])), p3(t));
}
function b3() {
  let e = [J(new cf(0.085, 0.012, 6, 20), `#9da2a8`, [0, 0, 0.05])];
  for (let t of [1, -1])
    e.push(Y([0, 0, 0.08 * t], [0.165 * t, 0, 0.1 * t], 0.013, `#9da2a8`), J(new nd(0.1, 0.02, 0.09), `#1a1b1d`, [0.165 * t, 0, 0.15 * t]));
  return p3(e);
}
function x3() {
  return p3([v3(), y3(), J(_3(), `#33363a`, [0.54, 0.33, 0]), J(_3(), `#33363a`, [-0.54, 0.33, 0])].map((e) => e));
}
function S3(e) {
  let t = e == 1,
    n = e == 2,
    r = n ? 1.95 : t ? 1.68 : 1.43,
    i = n ? 2.45 : 2.25,
    a = n ? 1.9 : 1.82,
    o = new Ed(),
    s = n ? 0.95 : t ? 0.92 : 0.82;
  (o.moveTo(-i, 0.32),
    o.lineTo(i - 0.05, 0.3),
    o.quadraticCurveTo(i + 0.05, 0.5, i - 0.04, 0.68),
    o.quadraticCurveTo(i - 0.3, 0.8, 1.1, s),
    o.lineTo(-i + 0.25, s + 0.02),
    o.quadraticCurveTo(-i - 0.02, s, -i, 0.6),
    o.closePath());
  let c = (e, t, n) => {
      let r = new nf(e, { depth: t - 2 * n, bevelSize: n, bevelThickness: n, bevelSegments: 2, curveSegments: 5 });
      return (r.translate(0, 0, -(t - 2 * n) / 2), r);
    },
    l = new Ed(),
    u = n ? 1.55 : 1.05,
    d = n ? -i + 0.1 : t ? -i + 0.2 : -1.75;
  (l.moveTo(u, s - 0.05),
    l.lineTo(u - (n ? 0.5 : 0.75), r - 0.06),
    l.quadraticCurveTo(u - 0.95, r, -0.2, r),
    l.lineTo(d + (t || n ? 0.25 : 0.75), r - 0.05),
    l.lineTo(d, s - 0.05),
    l.closePath());
  let f = new Ed();
  (f.moveTo(u - (n ? 0.55 : 0.82), r - 0.09),
    f.quadraticCurveTo(u - 1, r + 0.015, -0.2, r + 0.02),
    f.lineTo(d + (t || n ? 0.24 : 0.74), r - 0.03),
    f.lineTo(d + (t || n ? 0.22 : 0.66), r - 0.12),
    f.closePath());
  let p = [J(c(o, a, 0.07), `#fff`), J(c(l, a - 0.26, 0.05), `#0c1116`), J(c(f, a - 0.24, 0.03), `#fff`)];
  n && p.push(J(new nd(2.3, 0.95, a - 0.1), `#fff`, [-1.05, 1.42, 0]));
  for (let e of [1, -1]) {
    (n || p.push(J(new nd(0.07, r - s, 0.03), `#fff`, [-0.35, (r + s) / 2 - 0.04, e * (a / 2 - 0.12)], [e * -0.06, 0, 0.05])),
      p.push(
        J(new nd(0.05, 0.13, 0.34), `#fffbe8`, [+i, 0.62, e * 0.62]),
        J(new nd(0.05, 0.13, 0.3), `#c21414`, [-i - 0.005, 0.7, e * 0.66]),
        J(new nd(0.1, 0.1, 0.18), `#222`, [0.85, s + 0.1, e * (a / 2 + 0.05)]),
      ));
    for (let t of [1.38, -1.38])
      p.push(
        J(new ad(0.335, 0.335, 0.22, 18), `#141517`, [t, 0.335, e * (a / 2 - 0.1)], [Math.PI / 2, 0, 0]),
        J(new ad(0.2, 0.2, 0.24, 12), `#8f949a`, [t, 0.335, e * (a / 2 - 0.1)], [Math.PI / 2, 0, 0]),
      );
  }
  return (p.push(J(new nd(i * 2 - 0.3, 0.2, a - 0.2), `#121314`, [0, 0.27, 0])), p3(p.map((e) => (e.computeVertexNormals(), e))));
}
function C3() {
  return p3([
    J(new ad(0.13, 0.19, 0.5, 8), `#1f2a26`, [0, 0.25, 0]),
    J(new ad(0.05, 0.075, 3, 8), `#1f2a26`, [0, 1.9, 0]),
    J(new ad(0.14, 0.06, 0.16, 8), `#1f2a26`, [0, 3.42, 0]),
    J(new od(0.2, 0.26, 8), `#1f2a26`, [0, 4.08, 0]),
  ]);
}
var w3 = () => J(new ad(0.18, 0.11, 0.46, 8), `#fff`, [0, 3.72, 0]);
function T3() {
  let e = [];
  for (let t = 0; t < 4; t++) e.push(J(new nd(1.8, 0.04, 0.09), `#4c6b50`, [0, 0.45, -0.16 + t * 0.11]));
  for (let t = 0; t < 3; t++) e.push(J(new nd(1.8, 0.09, 0.035), `#4c6b50`, [0, 0.6 + t * 0.13, -0.24 - t * 0.03]));
  for (let t of [-0.75, 0.75])
    e.push(J(new nd(0.06, 0.45, 0.45), `#22282a`, [t, 0.22, 0]), J(new nd(0.06, 0.5, 0.05), `#22282a`, [t, 0.68, -0.27], [-0.2, 0, 0]));
  return p3(e);
}
var E3 = `#5f6f5c`,
  e6 = `#b8ada0`;
function t6() {
  let e = [
      J(new nd(5.4, 0.5, 3), e6, [0, 0.25, 0]),
      J(new nd(4.6, 0.5, 2.3), e6, [0, 0.75, 0]),
      J(new nd(3.9, 3.2, 1.7), e6, [0, 2.6, 0]),
      J(new nd(4.4, 0.35, 2.1), e6, [0, 4.35, 0]),
    ],
    t = (t, n, r, i) => e.push(m3([t[0], t[1] + 4.5, t[2]], [n[0], n[1] + 4.5, n[2]], r, E3, i));
  (e.push(h3([0, 6.65, 0], 0.62, E3, [1.75, 1, 0.95])),
    t([0.75, 2.35, 0], [1.5, 3.45, 0], 0.42, 0.27),
    t([1.5, 3.5, 0], [2.1, 3.05, 0], 0.24, 0.15),
    t([-0.95, 2.3, 0], [-1.45, 1.2, 0], 0.2, 0.1),
    t([0.8, 1.9, 0.28], [0.85, 1, 0.28], 0.2, 0.12),
    t([0.85, 1, 0.28], [0.8, 0.1, 0.28], 0.12, 0.13),
    t([0.8, 1.9, -0.28], [1.4, 1.45, -0.28], 0.2, 0.12),
    t([1.4, 1.45, -0.28], [1.15, 0.8, -0.28], 0.11, 0.12));
  for (let e of [0.28, -0.28]) {
    let n = e > 0 ? 0.25 : -0.2;
    (t([-0.8, 1.9, e], [-1 + n * 0.5, 1, e], 0.26, 0.13), t([-1 + n * 0.5, 1, e], [-0.85 + n, 0.1, e], 0.12, 0.13));
  }
  (t([-0.05, 2.7, 0], [0.02, 3.65, 0], 0.33, 0.3), e.push(h3([0.05, 8.7, 0], 0.2, E3, [1, 1.2, 1])), e.push(J(new od(0.42, 0.22, 3), E3, [0.05, 8.92, 0])));
  for (let e of [1, -1]) (t([0.05, 2.75, 0.3 * e], [0.5, 2.1, 0.6 * e], 0.2, 0.14), t([0.5, 2.1, 0.6 * e], [0.35, 1.3, 0.6 * e], 0.13, 0.11));
  return (
    t([0.05, 3.55, 0.3], [0.4, 3.05, 0.45], 0.12, 0.1),
    t([0.4, 3.05, 0.45], [0.8, 3.1, 0.3], 0.1, 0.08),
    t([0.05, 3.55, -0.3], [0.55, 3.3, -0.5], 0.12, 0.1),
    e.push(Y([0.5, 7.8, -0.5], [1.35, 8.4, -0.6], 0.03, E3)),
    p3(e)
  );
}
function n6() {
  let e = [J(new nd(2.2, 0.35, 2.2), e6, [0, 0.17, 0]), J(new nd(1.5, 2.3, 1.5), e6, [0, 1.5, 0]), J(new nd(1.8, 0.2, 1.8), e6, [0, 2.72, 0])],
    t = (t, n, r, i) => e.push(m3([t[0], t[1] + 2.8, t[2]], [n[0], n[1] + 2.8, n[2]], r, E3, i));
  for (let e of [0.16, -0.16]) t([e > 0 ? 0.12 : -0.05, 0.1, e], [0, 1.15, e * 0.8], 0.13, 0.18);
  return (
    t([0, 1.15, 0], [0, 2, 0], 0.3, 0.32),
    e.push(h3([0.02, 5.35, 0], 0.19, E3, [1, 1.2, 1])),
    t([0, 2.1, 0.32], [0.12, 1.45, 0.42], 0.12, 0.09),
    t([0.12, 1.45, 0.42], [0.42, 1.5, 0.25], 0.09, 0.07),
    t([0, 2.1, -0.32], [-0.02, 1.2, -0.42], 0.12, 0.08),
    e.push(J(new ad(0.34, 0.5, 1.1, 10), E3, [-0.04, 3.9, 0])),
    p3(e)
  );
}
function r6(e = E3, t = E3) {
  return p3([
    h3([0, 0.2, 0], 0.2, e, [1.4, 0.85, 0.9]),
    h3([-0.24, 0.28, 0], 0.1, e, [1.3, 0.6, 0.8]),
    m3([0.18, 0.28, 0], [0.24, 0.45, 0], 0.075, e, 0.065),
    h3([0.26, 0.5, 0], 0.095, e),
    J(new nd(0.13, 0.035, 0.08), t, [0.38, 0.49, 0]),
    h3([-0.02, 0.23, 0.13], 0.13, e, [1.3, 0.7, 0.5]),
    h3([-0.02, 0.23, -0.13], 0.13, e, [1.3, 0.7, 0.5]),
    h3([0.31, 0.53, 0.06], 0.016, `#111`),
    h3([0.31, 0.53, -0.06], 0.016, `#111`),
  ]);
}
function i6() {
  let e = `#fbfaf5`,
    t = [];
  for (let e of [1.1, -1.1]) t.push(J(new rd(0.38, 6.6, 4, 10), `#e9e4d6`, [0, 0.1, e], [0, 0, Math.PI / 2], [1, 1, 0.9]));
  t.push(J(new nd(7.4, 0.12, 3), `#5d7d58`, [0, 0.5, 0]));
  for (let e = 0; e < 5; e++) {
    let n = 2.7 - e * 1.05;
    t.push(
      J(new nd(0.42, 0.07, 2.5), `#a5683e`, [n, 0.98, 0]),
      J(new nd(0.07, 0.5, 2.5), `#a5683e`, [n - 0.22, 1.2, 0]),
      J(new nd(0.06, 0.45, 2.4), `#3b5b41`, [n, 0.75, 0]),
    );
  }
  t.push(h3([-3, 1.25, 0], 0.95, e, [1.25, 0.95, 0.95]));
  for (let n of [1, -1])
    t.push(h3([-3.25, 1.55, 0.72 * n], 0.85, e, [1.35, 0.85, 0.3], [0.15 * n, 0, 0.3]), h3([-3.8, 1.95, 0.62 * n], 0.5, e, [1.3, 0.7, 0.28], [0, 0, 0.5]));
  let n = new hd(
    [
      [-2.3, 1.5, 0],
      [-1.75, 2.1, 0],
      [-1.95, 2.75, 0],
      [-2.2, 3.2, 0],
      [-1.95, 3.62, 0],
      [-1.6, 3.55, 0],
    ].map((e) => new d3(...e)),
  );
  (t.push(J(new lf(n, 24, 0.2, 10), e)),
    t.push(
      h3([-1.65, 3.58, 0], 0.27, e, [1.2, 0.9, 0.85]),
      J(new od(0.13, 0.5, 8), `#e08a2c`, [-1.18, 3.48, 0], [0, 0, -Math.PI / 2 - 0.15]),
      h3([-1.4, 3.62, 0], 0.12, `#1a1a1a`, [1, 0.8, 1.6]),
    ),
    t.push(m3([-2.6, 1.7, 0], [-2.55, 2.25, 0], 0.2, `#27405e`), h3([-2.5, 2.5, 0], 0.14, `#c68e6b`)));
  let r = [`#a33`, `#36627c`, `#d8b04a`, `#5c7c4a`, `#7a4a78`, `#ddd3c2`];
  for (let e = 0; e < 10; e++) {
    let n = 2.65 - (e >> 1) * 1.05,
      i = (e % 2 ? 0.6 : -0.6) + ((e % 3) - 1) * 0.15;
    t.push(m3([n - 0.05, 1.1, i], [n - 0.08, 1.5, i], 0.16, r[e % 6]), h3([n - 0.06, 1.77, i], 0.12, [`#c68e6b`, `#8a5a3c`, `#e2b18f`][e % 3]));
  }
  return p3(t);
}
function a6() {
  return p3([S3(1).clone(), J(new nd(2, 0.34, 1.86), `#1c4d8f`, [-0.1, 0.66, 0]), J(new nd(0.3, 0.1, 1.15), `#20242a`, [-0.25, 1.74, 0])]);
}
function o6(e) {
  let t = e == 2,
    n = e == 1,
    r = t ? 1.95 : n ? 1.68 : 1.43,
    i = nd,
    a = [
      J(new i(4.45, 0.55, 1.8), `#fff`, [0, 0.6, 0]),
      J(new i(t ? 3.6 : n ? 3 : 2.3, r - 1, 1.55), `#0c1116`, [t ? -0.4 : -0.45, (r + 0.8) / 2, 0]),
      J(new i(t ? 3.3 : n ? 2.7 : 1.6, 0.06, 1.5), `#fff`, [-0.5, r, 0]),
    ];
  for (let e of [1.38, -1.38]) a.push(J(new i(0.6, 0.6, 1.84), `#141517`, [e, 0.32, 0]));
  return p3(a);
}
function s6() {
  let e = (e) => J(new cf(0.32, 0.035, 3, 10), `#222`, [e, 0.33, 0]);
  return p3([
    e(0.54),
    e(-0.54),
    Y([0.4, 0.78, 0], [0.02, 0.3, 0], 0.05, g3, 0.05, 4),
    Y([0.02, 0.3, 0], [-0.2, 0.95, 0], 0.03, g3, 0.03, 4),
    Y([0.4, 0.78, 0], [0.54, 0.33, 0], 0.03, g3, 0.03, 4),
    J(new nd(0.3, 0.24, 0.36), `#222`, [0.6, 0.84, 0]),
    J(new nd(0.06, 0.05, 0.6), `#222`, [0.2, 1.05, 0]),
  ]);
}
function c6() {
  let e = nd,
    t = `#e9b92f`,
    n = [
      J(new e(6.2, 1.05, 2.2), t, [0, 1.15, 0]),
      J(new ad(1.1, 0.55, 1.1, 4), t, [3.35, 1.15, 0], [0, Math.PI / 4, Math.PI / 2], [1, 0.9, 1]),
      J(new e(6.25, 0.16, 2.24), `#2d5c8a`, [0, 1.5, 0]),
      J(new e(5.2, 0.1, 2.2), `#f4f1e8`, [-0.35, 2.95, 0]),
      J(new e(0.07, 1.1, 2), `#9fb8c4`, [2.2, 2.2, 0], [0, 0, 0.15]),
    ];
  for (let e of [-2.8, -1.1, 0.6, 2]) for (let t of [1, -1]) n.push(Y([e, 1.6, t], [e, 2.95, t], 0.035, `#8d9298`));
  for (let e = 0; e < 4; e++)
    for (let t of [0.55, -0.55])
      n.push(
        m3([-2.2 + e * 1.1, 1.6, t], [-2.2 + e * 1.1, 2, t], 0.17, [`#7fa3b8`, `#c9807a`, `#d9b45c`, `#8fae8b`][e]),
        h3([-2.2 + e * 1.1, 2.32, t], 0.12, `#c9946f`),
      );
  for (let e of [2, -1.2, -2.3]) for (let t of [1, -1]) n.push(J(new ad(0.5, 0.5, 0.3, 14), `#17181a`, [e, 0.5, t], [Math.PI / 2, 0, 0]));
  return p3(n);
}
function l6() {
  let e = nd,
    t = `#b3201c`,
    n = `#f3f1ea`,
    r = `#b9bfc4`,
    i = [
      J(new e(2.3, 2.05, 2.4), t, [3.05, 1.5, 0]),
      J(new e(2.2, 0.5, 2.3), n, [3, 2.72, 0]),
      J(new e(0.06, 0.95, 2.1), `#10161c`, [4.21, 2.05, 0]),
      J(new e(5.9, 1.75, 2.4), t, [-1.15, 1.45, 0]),
      J(new e(1.1, 1.55, 2.46), r, [1.35, 1.55, 0]),
      J(new e(5.4, 0.3, 2), `#54595e`, [-1.3, 2.46, 0]),
      J(new e(8.43, 0.24, 2.5), n, [0, 1.12, 0]),
      J(new e(8.45, 0.05, 2.53), `#e2b33a`, [0, 1.3, 0]),
      J(new e(0.35, 0.5, 2.56), r, [4.33, 0.62, 0]),
      J(new e(0.3, 0.22, 1.9), `#2a2f35`, [3.4, 3.06, 0]),
      J(new e(8.3, 0.3, 2.1), `#17191b`, [-0.05, 0.52, 0]),
    ];
  for (let t of [1, -1]) {
    i.push(
      J(new e(0.95, 0.7, 0.04), `#10161c`, [3.45, 2.05, t * 1.2]),
      J(new e(0.85, 0.7, 0.04), `#10161c`, [2.4, 2.05, t * 1.2]),
      Y([-3.9, 2.75, 0.75 * t], [1.1, 2.75, 0.75 * t], 0.045, r),
    );
    for (let n = 0; n < 3; n++) i.push(J(new e(1.25, 0.95, 0.03), `#d9dcdf`, [-3.1 + n * 1.4, 1.79, t * 1.215]));
    for (let e of [3, -2.3])
      i.push(
        J(new ad(0.52, 0.52, 0.32, 18), `#141517`, [e, 0.52, t * 1.02], [Math.PI / 2, 0, 0]),
        J(new ad(0.3, 0.3, 0.34, 12), r, [e, 0.52, t * 1.03], [Math.PI / 2, 0, 0]),
      );
    i.push(J(new e(0.05, 0.22, 0.4), `#fffbe8`, [4.49, 0.95, 0.85 * t]), J(new e(0.05, 0.3, 0.25), `#c21414`, [-4.12, 1.4, +t]));
  }
  for (let e = 0; e < 11; e++) i.push(Y([-3.8 + e * 0.47, 2.75, -0.75], [-3.8 + e * 0.47, 2.75, 0.75], 0.025, r, 0.025, 5));
  return p3(i.map((e) => (e.computeVertexNormals(), e)));
}
function u6() {
  return p3(
    [v3(), y3(), J(_3(), `#33363a`, [0.54, 0.33, 0]), J(_3(), `#33363a`, [-0.54, 0.33, 0])].map((e) => {
      let t = e.attributes.color,
        n = new V(g3);
      for (let e = 0; e < t.count; e++) Math.abs(t.getX(e) - n.r) < 0.01 && Math.abs(t.getZ(e) - n.b) < 0.01 && t.setXYZ(e, 1, 1, 1);
      return e;
    }),
  );
}
(gv(), e2());
var d6 = {
    morning: {
      sun: [0.75, 0.5, 0.42],
      sc: `#fff0d6`,
      si: 3.1,
      top: `#3f7fc4`,
      mid: `#a9cbe6`,
      hor: `#e9e6d8`,
      fog: `#cfdbe2`,
      hemi: [1.15, `#dbe6f0`, `#9a8b76`],
      night: 0,
      exp: 0.92,
      label: `Morning`,
    },
    golden: {
      sun: [-0.8, 0.33, 0.42],
      sc: `#ffc48a`,
      si: 3.6,
      top: `#35659f`,
      mid: `#a7b6c6`,
      hor: `#ffc58c`,
      fog: `#e3c5a6`,
      hemi: [1.25, `#d3d6de`, `#a08468`],
      night: 0.22,
      exp: 0.98,
      label: `Golden hour`,
    },
    night: {
      sun: [0.45, 0.6, -0.5],
      sc: `#8fa9d8`,
      si: 1.1,
      top: `#0a1430`,
      mid: `#1d2f5c`,
      hor: `#54506e`,
      fog: `#262f4a`,
      hemi: [1.5, `#5d74b0`, `#4a4048`],
      night: 1,
      exp: 1.15,
      label: `Night`,
    },
  },
  f6 = new co(),
  p6 = new V();
function m6(e, t, n, r, i, a = !0) {
  let o = new El(t, n, Math.max(1, r.length));
  return (
    r.forEach((e, t) => {
      (f6.position.set(0, 0, 0), f6.rotation.set(0, 0, 0, `XYZ`), f6.scale.set(1, 1, 1));
      let n = i(e, f6, t);
      (f6.updateMatrix(), o.setMatrixAt(t, f6.matrix), n && o.setColorAt(t, p6.set(n)));
    }),
    (o.castShadow = a),
    (o.receiveShadow = !0),
    (o.frustumCulled = !1),
    e.add(o),
    o
  );
}
function h6(e, t, n, r, i, a = !0, o = 200, far = 320) {
  let s = new Map();
  for (let e of r) {
    let t = e.x ?? e[0],
      n = e.z ?? e[1],
      r = ((t / o) | 0) + `,` + ((n / o) | 0) + (t < 0 ? `a` : `b`) + (n < 0 ? `a` : `b`);
    (s.has(r) || s.set(r, []), s.get(r).push(e));
  }
  return [...s.values()].map((r) => {
    let o = m6(e, t, n, r, i, a);
    o.userData.items = r;
    return ((o.frustumCulled = !0), o.computeBoundingSphere(), e === h7 ? reach(o, far) : (e.far ??= []).push([o, far]), o);
  });
}
var g6 = [],
  _6 = (e, t) => {
    for (let n of g6) n(e, t);
  };
// near/far instancing: items come in groups (one per city block) that can be added and dropped while riding
function v6(e, t, n, r, i, a, o, s, c = 500, cap = 1500) {
  let l = (t, n, i) => {
      let a = new El(t, r, n);
      return ((a.castShadow = i), (a.receiveShadow = !0), (a.frustumCulled = !1), (a.count = 0), a.setColorAt(0, p6.set(`#fff`)), e.add(a), a);
    },
    u = l(t, c, !0),
    d = l(n, cap, !1),
    groups = new Map(),
    p = 1e9,
    m = 0,
    api = {
      add(k, list) {
        if (!list.length) return;
        let g = { f: [], x: 0, z: 0, r: 0 };
        list.forEach((e, t) => {
          (f6.position.set(0, 0, 0), f6.rotation.set(0, 0, 0, `XYZ`), f6.scale.set(1, 1, 1));
          let n = a(e, f6, t);
          (f6.updateMatrix(), g.f.push({ x: f6.position.x, z: f6.position.z, m: f6.matrix.clone(), c: new V(n || `#fff`) }));
        });
        for (let e of g.f) ((g.x += e.x / g.f.length), (g.z += e.z / g.f.length));
        for (let e of g.f) g.r = Math.max(g.r, Math.hypot(e.x - g.x, e.z - g.z));
        (groups.set(k, g), (p = 1e9));
      },
      drop(k) {
        groups.delete(k) && (p = 1e9);
      },
    };
  g6.push((e, t) => {
    if (Math.hypot(e - p, t - m) < 8) return;
    ((p = e), (m = t), (u.count = d.count = 0));
    let S = s * reachK;
    for (let g of groups.values()) {
      if (Math.hypot(g.x - e, g.z - t) > S + g.r) continue;
      for (let n of g.f) {
        let r = Math.hypot(n.x - e, n.z - t);
        if (r > S) continue;
        let i = r < o && u.count < c ? u : d;
        i.count < i.instanceMatrix.count && (i.setMatrixAt(i.count, n.m), i.setColorAt(i.count++, n.c));
      }
    }
    for (let e of [u, d]) ((e.visible = e.count > 0), (e.instanceMatrix.needsUpdate = !0), (e.instanceColor.needsUpdate = !0));
  });
  let cells = new Map();
  for (let e of i) {
    let x = e.x ?? e[0],
      z = e.z ?? e[1],
      k = `c` + Math.floor(x / 130) + `,` + Math.floor(z / 130);
    (cells.has(k) || cells.set(k, []), cells.get(k).push(e));
  }
  for (let [k, l] of cells) api.add(k, l);
  return api;
}
function spread(list, add) {
  let m = new Map();
  for (let e of list) {
    let k = `c` + Math.floor((e.x ?? e[0]) / 130) + `,` + Math.floor((e.z ?? e[1]) / 130);
    (m.has(k) || m.set(k, []), m.get(k).push(e));
  }
  for (let [k, l] of m) add(k, l);
}
// ---------------------------------------------------------------------------------------------------------------
// One small event per season: a lit tree and lights in winter, kites in spring, evening fireworks over the river in
// summer, and rowing crews on the Charles in fall.
function moments(scene) {
  let S = `fall`,
    sets = {},
    mat = new hf({ vertexColors: !0, roughness: 0.8 }),
    dot = y6(),
    pts = (n, size, add = !0) => {
      let g = new pc();
      (g.setAttribute(`position`, new ws(new Float32Array(n * 3).fill(-999), 3)), g.setAttribute(`color`, new ws(new Float32Array(n * 3), 3)));
      let p = new Cu(g, new vu({ map: dot, size, vertexColors: !0, transparent: !0, depthWrite: !1, blending: add ? 2 : 1, fog: !1 }));
      return ((p.frustumCulled = !1), p);
    },
    R = Sy(77);
  {
    // winter: a big spruce near the bandstand
    let g = (sets.winter = new lo()),
      [x, z] = [628, -232],
      y = q(x, z),
      l = [Y([0, 0, 0], [0, 2, 0], 0.32, `#4a3527`)];
    for (let i = 0; i < 9; i++) {
      let r = 4.3 * (1 - i / 9.6),
        c = new od(r, 2.5, 18, 2, !0),
        p = c.attributes.position;
      for (let k = 0; k < p.count; k++) p.getY(k) < 0 && p.setY(k, p.getY(k) - 0.28 * Math.abs(Math.sin(k * 2.7)));
      l.push(J(c, [`#24452f`, `#2b5037`, `#1f3d2a`][i % 3], [0, 2.1 + i * 1.32, 0], [0, i, 0]));
    }
    let t = new gl(p3(l.map((e) => (e.computeVertexNormals(), e))), mat);
    ((t.castShadow = !0), t.position.set(x, y, z), g.add(t), p2(x, z, 1.4));
    let n = 420,
      p = pts(n, 0.62),
      P = p.geometry.attributes.position,
      C = p.geometry.attributes.color,
      col = [`#ff9d1f`, `#ff2a1a`, `#1f7dff`, `#23e04a`, `#ffc04a`].map((e) => new V(e));
    for (let i = 0; i < n; i++) {
      let h = i / n,
        r = 4.35 * (1 - h) + 0.12,
        a = i * 2.39996;
      (P.setXYZ(i, x + Math.cos(a) * r, y + 1.3 + h * 13, z + Math.sin(a) * r), C.setXYZ(i, ...col[i % 5].toArray()));
    }
    P.setXYZ(0, x, y + 15, z);
    let star = new gl(new sf(0.36, 8, 6), new Tc({ color: `#ffe9a8` }));
    (star.position.set(x, y + 14.9, z), g.add(p, star));
    g.tick = (dt, t) => (p.material.size = 0.56 + 0.1 * Math.sin(t * 2.2));
  }
  {
    // spring: kites over the Common
    let g = (sets.spring = new lo()),
      K_ = [];
    for (let i = 0; i < 6; i++) {
      let c = [`#e4573d`, `#f2c94a`, `#2f9bd0`, `#7b4d86`, `#38b48b`, `#f28fb1`][i],
        s = new gl(
          p3([
            J(new nd(1.1, 0.02, 1.1), c, [0, 0, 0], [0, Math.PI / 4, 0], [1, 1, 1]),
            J(new nd(0.03, 0.03, 1.55), `#6b4630`),
            J(new nd(1.55, 0.03, 0.03), `#6b4630`),
            ...[1, 2, 3, 4, 5].map((e) => J(new nd(0.18, 0.02, 0.1), i % 2 ? `#fff` : c, [Math.sin(e) * 0.12, -0.1 * e, 0.9 + e * 0.42])),
          ]),
          mat,
        ),
        [x, z] = [470 + ((i * 53) % 150), -250 + ((i * 37) % 110)],
        l = new pc();
      (l.setAttribute(`position`, new ws(new Float32Array(6), 3)), s.scale.setScalar(1.35));
      let line = new THREE.Line(l, new THREE.LineBasicMaterial({ color: `#f4efe2`, transparent: !0, opacity: 0.55 }));
      ((line.frustumCulled = !1), g.add(s, line), K_.push({ s, l, x, z, i }));
    }
    g.tick = (dt, t) => {
      for (let { s, l, x, z, i } of K_) {
        let a = -0.6 + 0.25 * Math.sin(t * 0.3 + i),
          h = 22 + i * 2 + Math.sin(t * 0.7 + i * 2) * 2.2,
          X = x + Math.cos(a) * 15 + Math.sin(t * 0.9 + i) * 1.6,
          Z = z + Math.sin(a) * 15,
          y = q(x, z);
        (s.position.set(X, y + h, Z),
          s.rotation.set(0.75 + 0.12 * Math.sin(t * 2 + i), -a - 1.57, 0.25 * Math.sin(t * 1.3 + i), `YXZ`),
          l.attributes.position.array.set([x, y + 1.3, z, X, y + h, Z]),
          (l.attributes.position.needsUpdate = !0));
      }
    };
    g.people = K_.map((e) => ({ x: e.x, z: e.z, h: -0.6, act: `photo`, kid: 0, s: e.i % 2 ? 0.72 : 1 }));
  }
  {
    // summer nights: fireworks from a barge off the Hatch Shell
    let g = (sets.summer = new lo()),
      N = 900,
      p = pts(N, 7.5),
      P = p.geometry.attributes.position.array,
      C = p.geometry.attributes.color.array,
      v = new Float32Array(N * 3),
      life = new Float32Array(N),
      base = new Float32Array(N * 3),
      wait = 1,
      k = 0,
      cols = [`#ffd27a`, `#ff5a4d`, `#7fc4ff`, `#a7ff9d`, `#ffffff`, `#e49bff`].map((e) => new V(e));
    g.add(p);
    g.night = !0;
    g.tick = (dt) => {
      if ((wait -= dt) < 0) {
        wait = 0.35 + R() * 0.9;
        let x = -140 + (R() - 0.5) * 190,
          z = -720 + (R() - 0.5) * 60,
          y = 85 + R() * 55,
          c = cols[(R() * 6) | 0],
          s = 38 + R() * 30;
        for (let i = 0; i < 150; i++, k = (k + 1) % N) {
          let u = R() * 2 - 1,
            a = R() * 6.283,
            r = Math.sqrt(1 - u * u),
            w = s * (0.86 + R() * 0.2);
          (P.set([x, y, z], k * 3), v.set([r * Math.cos(a) * w, u * w, r * Math.sin(a) * w], k * 3), (life[k] = 2 + R() * 0.8), base.set(c.toArray(), k * 3));
        }
      }
      let d = Math.exp(-dt * 1.35);
      for (let i = 0; i < N; i++) {
        if ((life[i] -= dt) <= 0) {
          P[i * 3 + 1] = -999;
          continue;
        }
        let f = Math.min(1, life[i] * 0.8);
        for (let j = 0; j < 3; j++) ((v[i * 3 + j] *= d), (P[i * 3 + j] += v[i * 3 + j] * dt), (C[i * 3 + j] = base[i * 3 + j] * f * f));
        v[i * 3 + 1] -= 4.5 * dt;
      }
      p.geometry.attributes.position.needsUpdate = p.geometry.attributes.color.needsUpdate = !0;
    };
  }
  {
    // fall: eights out on the river
    let g = (sets.fall = new lo()),
      line = [];
    for (let x = -2250; x < 60; x += 60) {
      let best = null,
        a = null;
      for (let z = -1500; z < 200; z += 10) {
        let w = E4(x, z) == 2 && E4(x, z + 5) == 2;
        w && a === null && (a = z);
        !w && a !== null && ((!best || z - a > best[1] - best[0]) && (best = [a, z]), (a = null));
      }
      best && best[1] - best[0] > 110 && line.push([x, best[0] + (best[1] - best[0]) * 0.55]);
    }
    let path = line.map((e, i) => [e[0], (line[Math.max(0, i - 1)][1] + e[1] + line[Math.min(line.length - 1, i + 1)][1]) / 3]),
      hull = p3([J(new sf(1, 16, 6), `#f2efe6`, [0, 0.05, 0], [0, 0, 0], [8.6, 0.24, 0.31]), J(new nd(10.5, 0.03, 0.34), `#8a2f2a`, [0.2, 0.2, 0])]),
      crew = p3(
        [...Array(9)].flatMap((e, i) => [
          m3([4 - i, 0.25, 0], [3.86 - i, 0.78, 0], 0.17, i ? `#a8432f` : `#1f3f7a`, 0.14),
          h3([3.84 - i, 1.02, 0], 0.115, [`#d9a27e`, `#8a5a3a`, `#e8bf9d`][i % 3]),
        ]),
      ),
      oars = p3(
        [...Array(8)]
          .map((e, i) => Y([3 - i, 0.42, 0], [3 - i, 0.12, (i % 2 ? 1 : -1) * 3.5], 0.025, `#e8e2d2`))
          .concat([...Array(8)].map((e, i) => J(new nd(0.2, 0.04, 0.5), `#f2b134`, [3 - i, 0.1, (i % 2 ? 1 : -1) * 3.6]))),
      ),
      boats =
        path.length > 3
          ? [0, 1, 2, 3].map((i) => {
              let b = new lo(),
                c = new gl(crew, mat),
                o = new gl(oars, mat);
              (b.add(new gl(hull, mat), c, o), g.add(b));
              return { b, c, o, s: 300 + i * 430, i };
            })
          : [],
      len = 60 * (path.length - 1);
    g.tick = (dt, t) => {
      for (let e of boats) {
        let ph = t * 3 + e.i,
          fwd = e.i % 2 ? 1 : -1;
        e.s = (e.s + dt * (4.2 + 0.9 * Math.sin(ph)) * fwd + len) % len;
        let k = Math.floor(e.s / 60),
          f = (e.s % 60) / 60,
          a = path[k],
          b = path[Math.min(k + 1, path.length - 1)];
        (e.b.position.set(a[0] + (b[0] - a[0]) * f, 0.06, a[1] + (b[1] - a[1]) * f + (e.i % 2 ? 16 : -16)),
          (e.b.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]) + (fwd < 0 ? Math.PI : 0)));
        ((e.c.position.x = 0.22 * Math.sin(ph)),
          (e.o.rotation.y = 0.0),
          (e.o.position.x = 0.5 * Math.sin(ph)),
          (e.o.position.y = 0.09 * Math.max(0, Math.cos(ph))));
      }
    };
  }
  for (let k in sets) ((sets[k].visible = !1), scene.add(sets[k]));
  let folk_ = [];
  return {
    sets,
    set(s) {
      S = s;
      for (let k in sets) sets[k].visible = k == s;
      for (let e of folk_) m9.extra.splice(m9.extra.indexOf(e), 1);
      folk_ = (sets[s].people || []).map((e, i) => ({ i: i * 7 + 3, seed: 900, job: null, dog: -1, amp: 0, ph: 0, m: 0, sp: 0, e: 1, ...e }));
      for (let e of folk_) (m9.dress(e), (e.look.held = null), m9.extra.push(e));
    },
    tick(dt, t) {
      let g = sets[S];
      if (g.night) g.visible = l7.night.value > 0.5;
      g.visible && g.tick(dt, t);
    },
  };
}
var fest = null,
  benches = new Map(),
  scenes = () => {};
// people who stay put: resting on benches, chatting on corners, taking pictures of the sights
function folk(m9) {
  let live = new Map(),
    last = [1e9, 1e9],
    hash = (x, z) => {
      let n = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
      return n - Math.floor(n);
    },
    walk = bucket(x6.filter((e) => !e.x && !(e.k & (1024 | 2048)) && e.l > 7)),
    make = (x, z, h, act, k, more = {}) => {
      let e = {
        x,
        z,
        h,
        act,
        s: 0.92 + hash(k, 3) * 0.14,
        i: (hash(k, 7) * 9000) | 0,
        seed: 500,
        job: null,
        dog: -1,
        amp: 0,
        ph: 0,
        m: 0,
        sp: 0,
        e: 1,
        ...more,
      };
      return (m9.dress(e), e);
    },
    build = (type, a) => {
      let k = hash(a.x, a.z) * 1e4;
      if (type == 0) {
        let o = [],
          n = k % 1 < 0.45 ? 2 : 1;
        for (let i = 0; i < n; i++) {
          let l = n == 1 ? (k % 1 < 0.7 ? 0.42 : -0.42) : i ? 0.42 : -0.42;
          let e = make(a.x - Math.sin(a.a) * l, a.z + Math.cos(a.a) * l, a.a, `sit`, k + i * 17);
          (n == 2 && ((e.gaze = i ? 0.7 : -0.7), (e.look.held = null)), o.push(e));
        }
        return o;
      }
      let g = type == 1 ? (k % 1 < 0.3 ? 3 : 2) : 2,
        o = [];
      for (let i = 0; i < g; i++) {
        let t = a.a + (i / g) * 6.283,
          r = type == 1 ? (g == 3 ? 0.62 : 0.5) : 1.5;
        o.push(make(a.x + Math.cos(t) * r, a.z + Math.sin(t) * r, t + Math.PI, type == 1 ? `talk` : i ? `photo` : k % 1 < 0.5 ? `wave` : `talk`, k + i * 31));
      }
      return o;
    };
  return (p) => {
    if (Math.hypot(p.x - last[0], p.z - last[1]) < 12) return;
    last = [p.x, p.z];
    let want = new Map(),
      add = (type, a, d) => want.set(type + `:` + a.x.toFixed(1) + `,` + a.z.toFixed(1), [type, a, d]);
    for (let l of benches.values())
      for (let e of l) {
        let d = Math.hypot(e.x - p.x, e.z - p.z);
        d < 120 && hash(e.x, e.z) < 0.38 && add(0, e, d);
      }
    let I = Math.floor(p.x / NB),
      J_ = Math.floor(p.z / NB);
    for (let i = I - 1; i <= I + 1; i++)
      for (let j = J_ - 1; j <= J_ + 1; j++)
        for (let e of walk.get(i * 4096 + j) || []) {
          let k = hash(e.a * 1.7, e.b * 0.9);
          if (k > 0.075) continue;
          let [a, b] = tb(e.a),
            [c, d] = tb(e.b),
            o = (e.w || 3) / 2 + 0.75,
            x = (a + c) / 2 - ((d - b) / e.l) * o * (k > 0.04 ? 1 : -1),
            z = (b + d) / 2 + ((c - a) / e.l) * o * (k > 0.04 ? 1 : -1),
            D = Math.hypot(x - p.x, z - p.z);
          D < 110 && m4(x, z) > 1.1 && !onLane(x, z) && ![T4.BLDG, T4.WATER, T4.ROAD].includes(E4(x, z)) && add(1, { x, z, a: k * 80 }, D);
        }
    for (let e of x7) {
      if (Math.abs(e[1] - p.x) > 170 || Math.abs(e[2] - p.z) > 170) continue;
      let n = pb.snap(e[1] + Math.cos(e[1]) * e[3] * 0.7, e[2] + Math.sin(e[1]) * e[3] * 0.7),
        x = W.nodes[n * 2] + 1.6,
        z = W.nodes[n * 2 + 1] + 1.2;
      m4(x, z) > 1.8 && ![T4.BLDG, T4.WATER, T4.ROAD].includes(E4(x, z)) && add(2, { x, z, a: Math.atan2(e[2] - z, e[1] - x) }, Math.hypot(x - p.x, z - p.z));
    }
    let keep = [...want].sort((e, t) => e[1][2] - t[1][2]).slice(0, 26),
      ks = new Set(keep.map((e) => e[0]));
    for (let [k, l] of live)
      if (!ks.has(k)) {
        for (let e of l) m9.extra.splice(m9.extra.indexOf(e), 1);
        live.delete(k);
      }
    for (let [k, [t, a]] of keep)
      if (!live.has(k) && Math.hypot(a.x - p.x, a.z - p.z) > 5) {
        let l = build(t, a);
        (live.set(k, l), m9.extra.push(...l));
      }
  };
}
var PARK = [`sedan`, `suv`, `hatch`, `pickup`],
  PARK_MIX = [0, 1, 2, 0, 1, 3, 2, 0, 1, 1];
var reachK = 1, // 1 = full view distance; Lighter graphics lowers it
  kits = new Map(),
  kit = (k, f) => {
    let g = kits.get(k);
    return (g || (kits.set(k, (g = f())), (g.shared = !0)), g);
  };
// ---------------------------------------------------------------------------------------------------------------
// City blocks. The core around the Common is always loaded; every other 260 m block is built when the rider gets
// close (a few milliseconds per frame), and thrown away again far behind. Beyond that, plain-walled buildings and a
// painted ground stand in, so the whole skyline is always there.
var blocks = {
  live: new Map(),
  farM: new Map(),
  coreM: new Map(),
  job: null,
  mat: null,
  R: 430,
  last: [1e9, 1e9],
  core(m) {
    let [i, j] = m.key.split(`,`).map(Number);
    this.coreM.set(m.key, { m, x: (i + 0.5) * t2, z: (j + 0.5) * t2 });
  },
  far(e, env) {
    // distant buildings, one mesh per block
    let x = new n2();
    for (let e of W.buildings) raiseFar(x, e);
    for (let m of x.meshes(this.mat)) this.addFar(e, m, this.coreM.get(m.key));
    for (let t of W.tiles.values()) {
      let x = new n2();
      x.one = t.key;
      for (let e of t.buildings) raiseFar(x, e);
      if (t.parts.length) (o2parts(x, t.parts, C2, () => {}), (x.y = 0));
      for (let e of t.sights || []) sight(e, x, { K, rod: i2, f2() {}, p2() {}, q });
      for (let m of x.meshes(this.mat)) this.addFar(e, m, t);
    }
    // distant ground: a coarse terrain grid wearing a painted map
    let tex = new Tu(farGround);
    ((tex.colorSpace = Cr), (tex.anisotropy = 8), (tex.flipY = !1));
    let D = W.dem,
      // lowered wherever the coarse grid would cut above the true ground, or it would paint over sunken roads
      lows = new Map(),
      low = (x, z) => {
        let k = x * 1e5 + z,
          v = lows.get(k);
        if (v === undefined) {
          let e = 0,
            c = (a, b) => qOf(D.lo, x + a, z + b),
            h = c(0, 0);
          for (let i of [-1, 1])
            for (let j of [-1, 1]) {
              let A = c(24 * i, 0),
                B = c(0, 24 * j),
                C = c(24 * i, 24 * j);
              for (let u = 0; u <= 1; u += 1 / 3)
                for (let w = 0; w <= 1; w += 1 / 3)
                  e = Math.max(e, (h * (1 - u) + A * u) * (1 - w) + (B * (1 - u) + C * u) * w - q(x + 24 * i * u, z + 24 * j * w));
            }
          lows.set(k, (v = h - e - (e > 0.02 ? 0.1 : 0)));
        }
        return v;
      },
      // the mask under it stays below the deepest cut nearby, or it would cover sunken roads
      deep = new Map(),
      under = (x, z) => {
        let k = x * 1e5 + z,
          v = deep.get(k);
        if (v === undefined) {
          v = low(x, z) - 2.5;
          for (let a = -24; a <= 24; a += 8) for (let b = -24; b <= 24; b += 8) v = Math.min(v, q(x + a, z + b) - 0.6);
          deep.set(k, v);
        }
        return v;
      },
      lines = (a, b, c, d) => {
        let v = [a, c, d, b];
        for (let e = Math.ceil(a / 24) * 24; e < b; e += 24) v.push(e);
        return [...new Set(v)].sort((e, t) => e - t);
      },
      X = [MAP.x0 - 5200, MAP.x0 - 1400, ...lines(MAP.x0, MAP.x0 + MAP.w, -984, 928), MAP.x0 + MAP.w + 1400, MAP.x0 + MAP.w + 5200],
      Z = [MAP.z0 - 5200, MAP.z0 - 1400, ...lines(MAP.z0, MAP.z0 + MAP.h, -744, 752), MAP.z0 + MAP.h + 1400, MAP.z0 + MAP.h + 5200],
      cells = new Map();
    for (let i = 1; i < X.length; i++)
      for (let j = 1; j < Z.length; j++) {
        let [a, b, c, d] = [X[i - 1], X[i], Z[j - 1], Z[j]],
          mx = (a + b) / 2,
          mz = (c + d) / 2;
        if (mx > -984 && mx < 928 && mz > -744 && mz < 752) continue;
        let k = Math.floor(mx / 1040) + `,` + Math.floor(mz / 1040),
          l = cells.get(k);
        (l || cells.set(k, (l = [])), l.push(a, low(a, c), c, a, low(a, d), d, b, low(b, d), d, a, low(a, c), c, b, low(b, d), d, b, low(b, c), c));
      }
    let m = new hf({ map: tex, roughness: 0.95, side: 2, depthWrite: !1, stencilWrite: !0, stencilRef: 0, stencilFunc: 514, stencilZPass: ni });
    m.onBeforeCompile = (e) => {
      ((e.uniforms.uSnow = env.snow),
        (e.fragmentShader = e.fragmentShader
          .replace(`#include <common>`, `#include <common>\nuniform float uSnow;`)
          .replace(
            `#include <map_fragment>`,
            `#include <map_fragment>\nfloat wet=smoothstep(.02,.07,diffuseColor.b-diffuseColor.r);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.86,.92),uSnow*.8*(1.-wet));`,
          )));
    };
    for (let l of cells.values()) {
      let g = groundGeo(l, 1),
        u = g.attributes.uv.array;
      for (let i = 0; i < u.length / 2; i++) ((u[i * 2] = (l[i * 3] - MAP.x0) / MAP.w), (u[i * 2 + 1] = (l[i * 3 + 2] - MAP.z0) / MAP.h));
      let f = new gl(g, m),
        d = new gl(
          groundGeo(
            l.map((v, i) => (i % 3 == 1 ? under(l[i - 1], l[i + 1]) : v)),
            1,
          ),
          slots.depth,
        );
      ((f.renderOrder = 201), (f.matrixAutoUpdate = !1), (d.renderOrder = -499), e.add(f, d));
    }
    // a way that crosses the shoreline on solid ground keeps a gap of a few meters in the wall
    let crossed = ([a, b, c, d]) => {
      let l = Math.hypot(c - a, d - b) || 1,
        x = ((c - a) / l) * 1.2,
        z = ((d - b) / l) * 1.2;
      for (let s of ub.get(Math.floor((a + c) / 32) * 4096 + Math.floor((b + d) / 32)) || []) {
        let side = (px, pz, qx, qz, rx, rz) => (qx - px) * (rz - pz) - (qz - pz) * (rx - px),
          [e, f, g, h] = s;
        if (
          side(a - x, b - z, c + x, d + z, e, f) * side(a - x, b - z, c + x, d + z, g, h) < 0 &&
          side(e, f, g, h, a - x, b - z) * side(e, f, g, h, c + x, d + z) < 0
        )
          return !0;
      }
      return !1;
    };
    // shoreline pieces by block, for walls that keep the rider out of the harbor
    for (let w of W.waters.filter((e) => e.a > 1e6).concat(W.O.waters))
      for (let r of [w.p, ...w.h])
        for (let i = 0; i < r.length; i += 2) {
          let a = r[i],
            b = r[i + 1],
            c = r[(i + 2) % r.length],
            d = r[(i + 3) % r.length],
            n = Math.max(1, Math.ceil(Math.hypot(c - a, d - b) / 2));
          if (n > 900) continue;
          for (let k = 0; k < n; k++) {
            let p = [a + ((c - a) * k) / n, b + ((d - b) * k) / n, a + ((c - a) * (k + 1)) / n, b + ((d - b) * (k + 1)) / n];
            crossed(p) || W.tiles.get(W.key((p[0] + p[2]) / 2, (p[1] + p[3]) / 2))?.shore.push(p);
          }
        }
    for (let e of E6)
      if (ob.has(e.b) && e.b >= W.nCore) {
        let [x, z] = tb(e.b);
        W.tiles.get(W.key(x, z))?.sig.push(e);
      }
  },
  addFar(e, m, t) {
    ((m.castShadow = !1), e.add(m), this.farM.set((t?.m ? `core ` : ``) + m.key, { m, k: m.key, c: t?.m && t, x: t?.x ?? 0, z: t?.z ?? 0 }));
  },
  around(i, j) {
    let o = [];
    for (let a = -1; a < 2; a++)
      for (let b = -1; b < 2; b++) {
        let t = W.tiles.get(i + a + `,` + (j + b));
        t && o.push(t);
      }
    return o;
  },
  *build(t) {
    let g = new lo(),
      rnd = Sy(((t.i * 73 + t.j * 179) & 1023) + 11),
      r = { lamps: [], parked: [], trees: [] },
      put = (name, tris) => {
        if (!tris.length) return;
        let s = slots[name],
          l = drape(tris, s.y, s.drop),
          m = new gl(groundGeo(l, s.uv, typeof s.y == `number`), s.mat);
        ((m.renderOrder = s.order), (m.receiveShadow = name != `mask`), (m.matrixAutoUpdate = !1), g.add(m));
      };
    g.name = t.key;
    for (let e of this.around(t.i, t.j)) e.ramps ??= rampsOf(e.E);
    yield;
    t.segs = [];
    for (let e of t.roads) if (e.k == 1 || e.k == 2) for (let i = 2; i < e.p.length; i += 2) t.segs.push([e.p[i - 2], e.p[i - 1], e.p[i], e.p[i + 1], e.w / 2]);
    E4(t.x, t.z);
    yield;
    // base terrain, without the bridges
    {
      let N = W.TS,
        lines = (a, c, d) => {
          let v = [a, a + N];
          for (let e of [c, d]) e > a && e < a + N && v.push(e);
          for (let e = Math.ceil((a + 0.1) / 8) * 8; e < a + N; e += 8) v.push(e);
          return [...new Set(v)].sort((e, t) => e - t);
        },
        X = lines(t.i * N, -984, 928),
        Z = lines(t.j * N, -744, 752),
        l = [];
      for (let i = 1; i < X.length; i++)
        for (let j = 1; j < Z.length; j++) {
          let [a, b, c, d] = [X[i - 1], X[i], Z[j - 1], Z[j]],
            x = (a + b) / 2,
            z = (c + d) / 2;
          if (x > -984 && x < 928 && z > -744 && z < 752) continue;
          cell(l, a, b, c, d);
        }
      if (l.length) {
        let s = slots.base,
          m = new gl(groundGeo(l, s.uv, typeof s.y == `number`), s.mat),
          d = new gl(m.geometry, slots.depth);
        ((m.renderOrder = s.order), (m.receiveShadow = !0), (d.position.y = -0.35), (d.renderOrder = -500), g.add(m, d));
      }
    }
    yield;
    tkNow = t.key;
    tkNow = null;
    yield;
    for (let _ of ground(g, t, put, r, rnd)) yield;
    yield;
    let x = new n2(),
      k = 0;
    x.one = t.key;
    raise.r = r;
    for (let e of t.buildings) {
      ((tkNow = t.key), raise(x, e), (tkNow = null));
      if (++k % 6 == 0) yield;
    }
    tkNow = t.key;
    if (t.parts.length) o2parts(x, t.parts, C2, f2);
    x.y = 0;
    for (let e of t.sights || []) sight(e, x, { K, rod: i2, f2, p2, q });
    if (t.props) fieldProps(x, t.props, { K, rod: i2, f2, p2, q });
    bridgesIn(x, (a, b) => W.key(a, b) == t.key && !inCore(a, b, 0));
    railsIn(x, t.rails, (a, b) => W.key(a, b) == t.key && !inCore(a, b, 0));
    for (let p of t.shore) inCore(p[0], p[1], -2) || f2(...p, 0.3, 2);
    tkNow = null;
    yield;
    for (let m of x.meshes(this.mat)) ((m.name = `walls`), g.add(m));
    yield;
    tkNow = t.key;
    for (let e = 0; e < t.trees.length; e += 2) {
      let [a, b] = [t.trees[e], t.trees[e + 1]];
      if (E4(a, b) == 2 || E4(a, b) == 5 || underDeck(a, b) || inCrown(a, b)) continue;
      (r.trees.push({ x: a, z: b, s: 0.7 + rnd() * 0.55, a: rnd() * 6.28, w: 0, c: rnd() }), p2(a, b, 0.32));
    }
    for (let e of r.lamps) p2(e[0], e[1], 0.12);
    f9.add(t.key, r.trees);
    tkNow = null;
    yield;
    tkNow = t.key;
    i9.put(g, t.key, r, t.docks, t.roads);
    plant(t, r);
    tkNow = null;
    yield;
    deco.put(g, r);
    yield;
    tkNow = t.key;
    s9.put(g, t.key, t, t.sig);
    tkNow = null;
    yield;
    o9.put(g, t.key, t.signs);
    for (let [m, max] of g.far || []) (m.isInstancedMesh ? m.computeBoundingSphere() : m.geometry.computeBoundingSphere(), (m.max = max));
    return g;
  },
  finish(t, g) {
    (h7.add(g), this.live.set(t.key, { t, g }), (this.last = [1e9, 0]));
  },
  drop(k) {
    let { g } = this.live.get(k);
    (this.live.delete(k), h7.remove(g), i9.drop(k, g), s9.drop(k), o9.drop(k), f9.drop(k), (g.gone = !0));
    g.traverse((e) => {
      (e.geometry && !e.geometry.shared && e.geometry.dispose(), e.isInstancedMesh && e.dispose());
    });
    for (let [c, o] of o4)
      if (o.s.some((e) => e.tk == k) || o.c.some((e) => e[3] == k))
        ((o.s = o.s.filter((e) => e.tk != k)), (o.c = o.c.filter((e) => e[3] != k)), o.s.length + o.c.length || o4.delete(c));
  },
  want(x, z) {
    let l = [];
    for (let t of W.tiles.values()) {
      let d = Math.hypot(Math.max(0, Math.abs(t.x - x) - 130), Math.max(0, Math.abs(t.z - z) - 130));
      d < this.R * reachK && !this.live.has(t.key) && l.push([d, t]);
    }
    return l.sort((e, t) => e[0] - t[0]);
  },
  // everything within a short ride, right now (used for jumps and at the start)
  sync(x, z, R = 200) {
    if (!f9) return;
    this.job = null;
    for (let [d, t] of this.want(x, z)) {
      if (d > R) break;
      let it = this.build(t),
        r;
      do r = it.next();
      while (!r.done);
      this.finish(t, r.value);
    }
  },
  tick(x, z, ms) {
    if (!f9 || !o9) return;
    if (this.job) {
      let t0 = performance.now(),
        r;
      do r = this.job.it.next();
      while (!r.done && performance.now() - t0 < ms);
      if (r.done) (this.finish(this.job.t, r.value), (this.job = null));
    }
    if (Math.hypot(x - this.last[0], z - this.last[1]) < 10) return this.job || this.next(x, z);
    this.last = [x, z];
    for (let [k, { t }] of this.live) if (Math.hypot(t.x - x, t.z - z) > 860 * reachK) this.drop(k);
    // near or far version of each block
    let F = 470 * reachK;
    // (a block on the rim of the core has both a core half and an outer half)
    for (let f of this.farM.values()) {
      let d = Math.hypot(Math.max(0, Math.abs(f.x - x) - 130), Math.max(0, Math.abs(f.z - z) - 130)),
        c = f.c,
        L = this.live.get(f.k);
      if (c) ((c.m.visible = d < F), (f.m.visible = d >= F && d < 2600 * reachK));
      else f.m.visible = !L && d < 2600 * reachK;
    }
    for (let e of reachList)
      e.m.visible = !e.m.userData.off && Math.hypot(e.x - x, e.z - z) - e.r < e.max * reachK && !(e.m.lim >= 0 && e.m.lim >= l7.night.value);
    for (let { g } of this.live.values())
      for (let [m, max] of g.far || []) {
        let c = (m.isInstancedMesh ? m : m.geometry).boundingSphere;
        m.visible = !m.userData.off && Math.hypot(c.center.x - x, c.center.z - z) - c.radius < max * reachK && !(m.lim >= 0 && m.lim >= l7.night.value);
      }
    this.job || this.next(x, z);
  },
  next(x, z) {
    let w = this.want(x, z)[0];
    w && (this.job = { t: w[1], it: this.build(w[1]) });
  },
  local(x, z, k, core) {
    let t = [];
    for (let e of this.around(Math.floor(x / W.TS), Math.floor(z / W.TS))) t.push(...e[k]);
    return inCore(x, z, 60) ? core.concat(t) : t;
  },
  roadsNear(x, z) {
    return this.local(x, z, `roads`, W.roads);
  },
  signsNear(x, z) {
    return this.local(x, z, `signs`, W.signs);
  },
};
function qOf(l, e, t) {
  let n = Math.max(0, Math.min(e4.w - 1.001, (e - e4.x0) / e4.s)),
    r = Math.max(0, Math.min(e4.h - 1.001, (t - e4.z0) / e4.s)),
    i = n | 0,
    a = r | 0,
    o = n - i,
    s = r - a,
    c = a * e4.w + i;
  return ((l[c] * (1 - o) + l[c + 1] * o) * (1 - s) + (l[c + e4.w] * (1 - o) + l[c + e4.w + 1] * o) * s) / 100;
}

function y6() {
  let e = document.createElement(`canvas`);
  e.width = e.height = 64;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(32, 32, 0, 32, 32, 32);
  return (
    n.addColorStop(0, `rgba(255,255,255,1)`),
    n.addColorStop(0.3, `rgba(255,255,255,.35)`),
    n.addColorStop(1, `rgba(255,255,255,0)`),
    (t.fillStyle = n),
    t.fillRect(0, 0, 64, 64),
    new Tu(e)
  );
}
// light fallen on the ground below a lamp: bright at the foot, fading evenly outwards
function pools() {
  let e = document.createElement(`canvas`);
  e.width = e.height = 128;
  let t = e.getContext(`2d`),
    n = t.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (let [k, a] of [
    [0, 0.8],
    [0.12, 0.62],
    [0.3, 0.34],
    [0.55, 0.13],
    [0.8, 0.03],
    [1, 0],
  ])
    n.addColorStop(k, `rgba(255,255,255,${a})`);
  return ((t.fillStyle = n), t.fillRect(0, 0, 128, 128), new Tu(e));
}
function b6(e, t, n) {
  let r = new hf({ vertexColors: !0, roughness: 0.6, metalness: 0.1 }),
    i = new hf({ vertexColors: !0, roughness: 0.5, metalness: 0.35 }),
    a = carPaint(),
    o = Sy(12),
    s = [`#c9ccd0`, `#1d2024`, `#7d8389`, `#f0f0ec`, `#2c4568`, `#7a1f22`, `#3f4a42`, `#a39a88`, `#4d5359`],
    c = (e, t) => t.position.set(e[0], _2(e[0], e[1]), e[1]),
    parked = PARK.map((k, n) =>
      v6(
        e,
        car(k),
        car(k, !0),
        a,
        [],
        (e, t) => (d2(t, e[0], e[1], Math.atan2(Math.cos(e[2]), Math.sin(e[2])), m4(e[0], e[1]) < 0 ? -T2 : 0), s[(o() * 9) | 0]),
        38,
        260,
        36,
        500,
      ),
    ),
    lampL = v6(e, C3(), J(new ad(0.06, 0.09, 3.5, 4), `#1f2a26`, [0, 1.75, 0]), r, [], c, 60, 360, 120, 1500),
    l = new Tc({ color: `#fff` }),
    f = y6(),
    soft = pools(),
    glow = new vu({ map: f, color: `#ffbf73`, size: 4.2, transparent: !0, depthWrite: !1, blending: 2 }),
    pool = new Tc({ map: soft, color: `#ffb469`, transparent: !0, opacity: 1, depthWrite: !1, blending: 2 }),
    bikes = v6(e, x3(), s6(), r, [], (e, t) => (c(e, t), (t.rotation.y = -e[2])), 32, 220, 60, 900),
    night = 0,
    glows = new Set(),
    show = () => {
      for (let e of glows) e.visible = e.lim < night;
    },
    // lamps, parked cars and bike docks of the core or of one block
    put = (e, k, t, docks, roads) => {
      let own = e !== h7;
      PARK.forEach((_, n) => {
        let r = t.parked.filter((e) => PARK_MIX[((((e[0] * 3.7 + e[1] * 1.9) % 10) + 10) % 10) | 0] == n);
        if (own) parked[n].add(k, r);
        else spread(r, (k, l) => parked[n].add(k, l));
      });
      for (let e of t.parked) {
        let t = Math.sin(e[2]),
          n = Math.cos(e[2]);
        for (let r of [-1.4, 0, 1.4]) p2(e[0] + t * r, e[1] + n * r, 0.95);
      }
      if (own) lampL.add(k, t.lamps);
      else spread(t.lamps, (k, l) => lampL.add(k, l));
      if (t.lamps.length) {
        h6(e, kit(`glass`, w3), l, t.lamps, (e, t) => void c(e, t), !1, 220, 360);
        let u = new Float32Array(t.lamps.length * 3);
        t.lamps.forEach((e, t) => u.set([e[0], _2(e[0], e[1]) + 3.75, e[1]], t * 3));
        let d = new pc();
        d.setAttribute(`position`, new ws(u, 3));
        let p = new Cu(d, glow);
        ((p.lim = 0.1), e.add(p));
        for (let m of h6(
          e,
          kit(`pool`, () => new of(19, 19).rotateX(-Math.PI / 2)),
          pool,
          t.lamps,
          (e, t) => void d2(t, e[0], e[1], 0, 0.06),
          !1,
          260,
          300,
        ))
          ((m.renderOrder = 300), (m.receiveShadow = !1), (m.lim = 0.5), glows.add(m));
        (glows.add(p), show());
      }
      let h = [],
        g = [];
      for (let e of docks) {
        let t = null;
        for (let n of roads)
          if (n.k == 1)
            for (let r = 2; r < n.p.length; r += 2) {
              let [i, a] = E2(e.x, e.z, n.p[r - 2], n.p[r - 1], n.p[r], n.p[r + 1]),
                o = Math.hypot(i - e.x, a - e.z);
              (!t || o < t.k) && (t = { k: o, a: Math.atan2(n.p[r + 1] - n.p[r - 1], n.p[r] - n.p[r - 2]) });
            }
        t ||= { a: 0 };
        let n = Math.cos(t.a),
          r = Math.sin(t.a);
        e.a = t.a;
        let i = Math.min(e.c, 11),
          at = (a, m) => [e.x + n * ((a - (i - 1) / 2) * 0.85 + m), e.z + r * ((a - (i - 1) / 2) * 0.85 + m)],
          fits = (x, z) => {
            let k = E4(x, z);
            return k != 5 && k != 2 && !onLane(x, z, 1.1);
          },
          move = 0,
          most = -1;
        // the row slides along the curb until no path or ramp runs through it; what still blocks one stays out
        for (let m of [0, 2, -2, 4, -4, 6, -6, 8, -8, 10, -10]) {
          let k = 0;
          for (let a = 0; a < i; a++) k += fits(...at(a, m));
          k > most && ((most = k), (move = m));
        }
        let from = null,
          to = null,
          close = () => {
            from && f2(from[0] - n * 0.35, from[1] - r * 0.35, to[0] + n * 0.35, to[1] + r * 0.35, 1.2, 1);
            from = null;
          };
        for (let a = 0; a < i; a++) {
          let [s, c] = at(a, move);
          if (!fits(s, c)) {
            close();
            continue;
          }
          ((from ||= [s, c]), (to = [s, c]));
          ((a * 7 + e.c) % 5 && h.push([s, c, t.a + Math.PI / 2]), g.push([s - r * 0.9, c + n * 0.9, 0]));
        }
        close();
      }
      if (own) bikes.add(k, h);
      else spread(h, (k, l) => bikes.add(k, l));
      g.length &&
        h6(
          e,
          kit(`dock`, () => J(new nd(0.14, 0.75, 0.3), `#3b4248`, [0, 0.37, 0])),
          r,
          g,
          (e, t) => void c(e, t),
          !1,
          200,
          160,
        );
    };
  put(e, `core`, t, W.docks, W.roads);
  let _ = [],
    v = new gl(t6(), i),
    y = W.statues.find((e) => /Washington/.test(e.n));
  (v.position.set(y.x, q(y.x, y.z), y.z), (v.rotation.y = Math.PI - -0.354), (v.castShadow = v.receiveShadow = !0), e.add(v));
  for (let e of [-1.6, 0, 1.6]) p2(y.x + Math.cos(-0.354) * e, y.z + Math.sin(-0.354) * e, 1.75);
  for (let e of W.statues)
    /Glover|Collins|Garrison|Morison|Hamilton|Soldiers|Ether|White|Brooks|Fallen/.test(e.n) &&
      E4(e.x, e.z) != 4 &&
      _.push([e.x, e.z, /Soldiers/.test(e.n) ? 3 : 1.05]);
  m6(e, n6(), i, _, (e, t) => {
    (c(e, t), t.scale.setScalar(e[2]), (t.rotation.y = 0.354));
  });
  for (let e of _) p2(e[0], e[1], 1.3 * e[2]);
  let b = [...Array(9)].map((e, t) => [205 - t * (t ? 0.95 : 0) - (t ? 0.6 : 0), -262 + t * 0.33, t ? 0.8 : 1.6]);
  m6(e, r6(), i, b, (e, t) => {
    (c(e, t), t.scale.setScalar(e[2]), (t.rotation.y = 0.33));
  });
  let x = new hf({ color: `#b9b0a1`, roughness: 0.8 }),
    S = new hf({ color: `#7fa7ad`, roughness: 0.1, metalness: 0.2 });
  for (let [t, n, r] of [
    [-315, 322, 7],
    [752, -398, 4],
  ]) {
    let i = new lo(),
      a = new gl(new cf(r, 0.35, 8, 40).rotateX(Math.PI / 2), x);
    a.position.y = 0.25;
    let o = new gl(new id(r, 36).rotateX(-Math.PI / 2), S);
    o.position.y = 0.32;
    let s = new gl(new ad(0.25, 0.5, 2.6, 12), x);
    s.position.y = 1.3;
    let c = new gl(new ad(1.5, 0.3, 0.5, 20), x);
    ((c.position.y = 2.4),
      i.add(a, o, s, c),
      i.position.set(t, q(t, n), n),
      i.traverse((e) => {
        e.castShadow = e.receiveShadow = !0;
      }),
      e.add(i),
      p2(t, n, r + 0.3));
  }
  let C = document.createElement(`canvas`);
  ((C.width = 256), (C.height = 64));
  let w = C.getContext(`2d`);
  ((w.fillStyle = `#1d5c3a`),
    w.fillRect(0, 0, 256, 64),
    (w.fillStyle = `#fff`),
    (w.font = `bold 40px Arial`),
    (w.textAlign = `center`),
    w.fillText(`SUBWAY`, 128, 47));
  let T = new Tu(C);
  T.colorSpace = Cr;
  let E = W.subway.filter((e) => E4(e.x, e.z) != 5 && E4(e.x, e.z) != 4);
  (m6(e, p3([J(new ad(0.06, 0.06, 3, 8), `#2a2f33`, [0, 1.5, 0])]), r, E, (e, t) => {
    t.position.set(e.x, q(e.x, e.z), e.z);
  }),
    m6(e, new nd(1.7, 0.45, 0.1), new hf({ map: T, emissive: `#fff`, emissiveMap: T, emissiveIntensity: 0.25 }), E, (e, t) => {
      (t.position.set(e.x, q(e.x, e.z) + 2.85, e.z), (t.rotation.y = 0.354));
    }));
  for (let e of E) p2(e.x, e.z, 0.2);
  let D = new gl(new sf(1.6, 12, 8), new Tc({ color: `#5fa8ff`, fog: !1 }));
  (D.position.set(-55.5, 177.5 + q(-55.5, 354.5), 354.5), e.add(D));
  let O = W.waters.find((e) => /Lagoon/.test(e.n) && !/Storrow/.test(e.n)),
    k = C2(O.p),
    A = O.h.map(C2),
    j = c4.find((e) => e.main)?.q || [],
    M = (e, t) => {
      if (!w2(e, t, k) || A.some((n) => w2(e, t, n))) return 0;
      let n = 99;
      for (let r of [k, ...A])
        for (let i = 0; i < r.length; i++) {
          let [a, o] = [r[i], r[(i + 1) % r.length]],
            [s, c] = E2(e, t, ...a, ...o);
          n = Math.min(n, Math.hypot(s - e, c - t));
        }
      for (let r = 1; r < j.length; r++) {
        let [i, a] = E2(e, t, ...j[r - 1], ...j[r]);
        n = Math.min(n, Math.hypot(i - e, a - t) - 6);
      }
      return n;
    },
    ee = null,
    te = [];
  for (let e = 100; e < 420; e += 5)
    for (let t = -290; t < 60; t += 5) {
      let n = M(e, t);
      n > 6 && te.push([e, t, n]);
    }
  for (let e = 0; e < te.length; e += 2)
    for (let t = e + 1; t < te.length; t += 3) {
      let n = te[e],
        r = te[t],
        i = Math.hypot(n[0] - r[0], n[1] - r[1]);
      if ((ee && i <= ee.l) || i < 25) continue;
      let a = !0;
      for (let e = 0.1; e < 1 && a; e += 0.1) M(n[0] + (r[0] - n[0]) * e, n[1] + (r[1] - n[1]) * e) < 7 && (a = !1);
      a && (ee = { a: n, b: r, l: i });
    }
  let ne = [];
  if (ee) {
    let t = i6();
    for (let n = 0; n < 3; n++) {
      let n = new gl(t, r);
      ((n.castShadow = !0), e.add(n), ne.push(n));
    }
  }
  return {
    put,
    drop(k, g) {
      for (let e of [...parked, lampL, bikes]) e.drop(k);
      g.traverse((e) => glows.delete(e));
    },
    setNight(e) {
      ((night = e), show(), l.color.set(e > 0.5 ? `#ffd9a0` : e > 0.1 ? `#ffe2b8` : `#d9d6cb`), (glow.opacity = Math.min(1, e)));
    },
    bestC: ee,
    season(e) {
      ne.forEach((t) => (t.visible = !!e.boats));
    },
    tick(e) {
      if (!ee) return;
      let { a: t, b: n, l: r } = ee,
        i = (t[0] + n[0]) / 2,
        a = (t[1] + n[1]) / 2,
        o = (n[0] - t[0]) / r,
        s = (n[1] - t[1]) / r;
      ne.forEach((t, n) => {
        let c = (e * 2.1) / r + n * 2.094,
          l = (Math.cos(c) * r) / 2,
          u = Math.sin(c) * 4,
          d = (-Math.sin(c) * r) / 2,
          f = Math.cos(c) * 4;
        (t.position.set(i + o * l - s * u, O.y + Math.sin(e * 1.1 + n) * 0.03, a + s * l + o * u), (t.rotation.y = -Math.atan2(s * d + o * f, o * d - s * f)));
      });
    },
  };
}
var x6 = [],
  S6 = W.edges,
  C6 = W.nodes,
  w6 = new Map(),
  T6 = new Map(),
  E6 = [],
  eb = [],
  tb = (e) => [C6[e * 2], C6[e * 2 + 1]],
  nb = (e, t, n) => {
    let r = e.get(t);
    r ? r.push(n) : e.set(t, [n]);
  },
  rb = (e, t) =>
    (e & 1024 ? 14 : e & 16 ? 1.25 : (e & 12) == 4 ? 3.2 : e & 32 ? 0.7 : e & 512 ? 1.45 : !(e & 3) && e & 4 ? 1 : e & 128 ? 2.7 : e & 64 ? 1.1 : 1.3) *
    (t && e & 256 ? 9 : 1),
  ib = -0.354,
  ab = (e, t) => (Math.abs(e * Math.cos(ib) + t * Math.sin(ib)) > Math.abs(-e * Math.sin(ib) + t * Math.cos(ib)) ? 0 : 1),
  ob = new Set(W.signals),
  obG,
  sb = 0,
  cb = (e) => {
    let t = sb % 27;
    return e ? t > 13.5 && t < 23 : t < 9.5;
  },
  lb = (e, t) => {
    if (!obG) {
      obG = new Map();
      for (let n of ob) nb(obG, Math.floor(C6[n * 2] / 20) * 4096 + Math.floor(C6[n * 2 + 1] / 20), n);
    }
    for (let a = -1; a < 2; a++)
      for (let b = -1; b < 2; b++)
        for (let n of obG.get((Math.floor(e / 20) + a) * 4096 + Math.floor(t / 20) + b) || []) if (Math.hypot(C6[n * 2] - e, C6[n * 2 + 1] - t) < 20) return !0;
    return !1;
  };
for (let e = 0; e < S6.length; e += 4) {
  let [t, n, r, i] = [S6[e], S6[e + 1], S6[e + 2], S6[e + 3] / 10],
    a = Math.hypot(C6[t * 2] - C6[n * 2], C6[t * 2 + 1] - C6[n * 2 + 1]);
  r & 12 && (nb(w6, t, [n, a * rb(r, 0), r, a, i]), nb(w6, n, [t, a * rb(r, 1), r, a, i]));
  let o = (e, t, n) => {
    let o = { a: e, b: t, l: a, w: i, two: n, k: r };
    (nb(T6, e, o), E6.push(o));
  };
  if ((r & 1 && o(t, n, (r & 3) == 3), r & 2 && o(n, t, (r & 3) == 3), r & 4 && !(r & 3) && a > 0.4)) {
    let [e, o] = tb(t),
      [s, c] = tb(n),
      l = { a: t, b: n, l: a, k: r, w: i, x: !!(r & 16) };
    (l.x && ((l.ax = ab(s - e, c - o)), (l.mx = (e + s) / 2), (l.mz = (o + c) / 2), (l.sig = lb(l.mx, l.mz))),
      x6.push(l),
      r & 8 &&
        !(r & 1040) &&
        Math.min(e, s) > 430 &&
        Math.max(e, s) < 850 &&
        Math.min(o, c) > -500 &&
        Math.max(o, c) < 40 &&
        eb.push({ a: t, b: n, l: a, w: 3 }));
  }
}
var NB = 120,
  bucket = (list) => {
    let m = new Map();
    for (let e of list) {
      let [x, z] = tb(e.a);
      nb(m, Math.floor(x / NB) * 4096 + Math.floor(z / NB), e);
    }
    return m;
  },
  // a random street piece that starts within reach of the rider
  pick = (m, t, R) => {
    if (m.cx === undefined || Math.hypot(t.x - m.cx, t.z - m.cz) > 40 || m.R != R) {
      ((m.cx = t.x), (m.cz = t.z), (m.R = R), (m.near = []));
      let n = Math.ceil(R / NB),
        i = Math.floor(t.x / NB),
        j = Math.floor(t.z / NB);
      for (let a = i - n; a <= i + n; a++) for (let b = j - n; b <= j + n; b++) for (let e of m.get(a * 4096 + b) || []) m.near.push(e);
    }
    return m.near[(Math.random() * m.near.length) | 0];
  };
// how far right of the middle a bike keeps on a street: in the bike lane, or where one would be
function keepRight(k, w) {
  return !(k & 3) || k & 4096 || w < 5.2 ? 0 : w >= 7.4 ? w / 2 - 3 : w / 2 - 1.7;
}
// some streets have their only bike lane on the left: 1 when that is so for a rider going from a to b
var leftGrid;
function laneLeft([a, b], [c, d]) {
  if (!leftGrid) {
    leftGrid = new Map();
    for (let T of [W, ...W.tiles.values()])
      for (let e of T.roads)
        if (e.k == 1 && e.o && !e.cl != !e.cr)
          for (let i = 0; i + 3 < e.p.length; i += 2) {
            let p = e.p.slice(i, i + 4);
            for (let u = Math.floor((Math.min(p[0], p[2]) - 2) / 32); u <= Math.floor((Math.max(p[0], p[2]) + 2) / 32); u++)
              for (let v = Math.floor((Math.min(p[1], p[3]) - 2) / 32); v <= Math.floor((Math.max(p[1], p[3]) + 2) / 32); v++)
                nb(leftGrid, u * 4096 + v, [...p, e.cl ? 1 : -1]);
          }
  }
  let x = (a + c) / 2,
    z = (b + d) / 2,
    L = Math.hypot(c - a, d - b) || 1;
  for (let [e, f, g, h, s] of leftGrid.get(Math.floor(x / 32) * 4096 + Math.floor(z / 32)) || []) {
    let [u, v] = E2(x, z, e, f, g, h),
      o = ((c - a) * (g - e) + (d - b) * (h - f)) / L / (Math.hypot(g - e, h - f) || 1);
    if (Math.hypot(u - x, v - z) < 1.5 && Math.abs(o) > 0.9) return o * s > 0 ? 1 : 0;
  }
  return 0;
}
// whether a bike could roll straight from one spot to another: no wall, water, post or ledge between them
function rolls(a, b, y) {
  let l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n = Math.ceil(l / 0.5);
  for (let i = 1; i <= n; i++) {
    let o = { x: a[0] + ((b[0] - a[0]) * i) / n, z: a[1] + ((b[1] - a[1]) * i) / n, y };
    let top = deck(o.x, o.z);
    // (nor under the low end of a ramp)
    if (m2(o, 0.5) || (top > y + 0.6 && top < y + 2.3)) return !1;
    let h = _2(o.x, o.z, y);
    if (Math.abs(h - y) > 0.3 || (E4(o.x, o.z) == 5 && deck(o.x, o.z, y) < -1e8)) return !1;
    y = h;
  }
  return !0;
}
// a route starts by going on, not by going back to the last corner first
function ahead(p) {
  if (!$ || Math.hypot(p[0][0] - $.x, p[0][1] - $.z) > 0.5) return;
  let y = $.y ?? _2(p[0][0], p[0][1]),
    best = 0;
  for (let i = 1, d = 0; i < p.length - 1 && i < 14; i++) {
    d += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    let l = Math.hypot(p[i][0] - p[0][0], p[i][1] - p[0][1]);
    if (d > 32) break;
    if (l > 1 && l < 16 && rolls(p[0], p[i], y)) best = i;
  }
  best > 1 && p.splice(1, best - 1);
}
// moves each leg of a route to its own side of the street (null: a leg off the street network)
function aside(p, side) {
  let n = p.length,
    dir = (i) => {
      let l = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]);
      return l > 0.01 ? [(p[i + 1][0] - p[i][0]) / l, (p[i + 1][1] - p[i][1]) / l, l] : null;
    },
    D = [],
    out = [];
  for (let i = 0; i < n - 1; i++) D.push(dir(i));
  let to = (i) => (D[i] && side[i] != null ? [-D[i][1] * side[i], D[i][0] * side[i]] : null);
  for (let i = 0; i < n; i++) {
    let a = i > 0 ? to(i - 1) : null,
      b = i < n - 1 ? to(i) : null,
      x = 0,
      z = 0;
    if (i && i < n - 1) {
      if (a && b) {
        let c = Math.max(0.5, (1 + D[i - 1][0] * D[i][0] + D[i - 1][1] * D[i][1]) / 2);
        ((x = (a[0] + b[0]) / 2 / c), (z = (a[1] + b[1]) / 2 / c));
      } else if (a || b) [x, z] = a || b;
    }
    // next to a leg with another offset, this one reaches its own within a few meters
    if (a && D[i - 1][2] > 14 && side[i] != null && Math.abs(side[i] - side[i - 1]) > 0.3)
      out.push([p[i][0] - D[i - 1][0] * 5 + a[0], p[i][1] - D[i - 1][1] * 5 + a[1]]);
    out.push([p[i][0] + x, p[i][1] + z]);
    if (b && i && D[i][2] > 14 && side[i - 1] != null && Math.abs(side[i] - side[i - 1]) > 0.3)
      out.push([p[i][0] + D[i][0] * 5 + b[0], p[i][1] + D[i][1] * 5 + b[1]]);
  }
  return out;
}
// nudges a route line off walls and street furniture near the rider, and rounds its corners
function relax(p) {
  for (let i = 1, d = 0; i < p.length && d < 220; i++) {
    let [a, b] = p[i - 1],
      [c, e] = p[i],
      l = Math.hypot(c - a, e - b);
    d += l > 6 ? 4 : l;
    l > 6 && p.splice(i, 0, [a + ((c - a) * 4) / l, b + ((e - b) * 4) / l]);
    if (i < p.length - 1) {
      let o = { x: p[i][0], z: p[i][1] };
      if (m2(o, 0.9) && Math.hypot(o.x - p[i][0], o.z - p[i][1]) < 1.6 && h2(...p[i], o.x, o.z) >= 1) p[i] = [o.x, o.z];
    }
  }
}
var ub = new Map();
for (let e = 0; e < S6.length; e += 4) {
  if (!(S6[e + 2] & 12)) continue;
  let t = [...tb(S6[e]), ...tb(S6[e + 1])];
  for (let e = Math.floor((Math.min(t[0], t[2]) - 8) / 16); e <= Math.floor((Math.max(t[0], t[2]) + 8) / 16); e++)
    for (let n = Math.floor((Math.min(t[1], t[3]) - 8) / 16); n <= Math.floor((Math.max(t[1], t[3]) + 8) / 16); n++) nb(ub, e * 4096 + n, t);
}
var db = (e, t) => {
    let n = { d: 8, u: e, v: t, s: null };
    for (let r of ub.get(Math.floor(e / 16) * 4096 + Math.floor(t / 16)) || []) {
      let [i, a] = E2(e, t, ...r),
        o = Math.hypot(i - e, a - t);
      o < n.d && (n = { d: o, u: i, v: a, s: r });
    }
    return n;
  },
  fb = (e, t, n, r) => {
    let i = db(e, t);
    if (i.d >= n || !i.s) return [e, t];
    let a = Math.hypot(i.s[2] - i.s[0], i.s[3] - i.s[1]) || 1,
      o = -(i.s[3] - i.s[1]) / a,
      s = (i.s[2] - i.s[0]) / a;
    (e - i.u) * o + (t - i.v) * s < 0 && ((o = -o), (s = -s));
    for (let e of [1, -1, 1.4, -1.4]) {
      let t = i.u + o * n * e,
        a = i.v + s * n * e;
      if (db(t, a).d >= n * 0.98 && r(t, a)) return [t, a];
    }
    return null;
  },
  pb = {
    main: null,
    avoid(e) {
      let t = new Map(),
        n = 0;
      for (let [r, i] of w6)
        if (r >= W.nCore)
          for (let a of i) {
            let [s, c] = tb(r),
              [l, u] = tb(a[0]),
              d = Math.ceil(a[3] / 1.5),
              f = 0;
            for (let t = 1; t < d; t++) f += +(E4(s + ((l - s) * t) / d, c + ((u - c) * t) / d) == 5);
            f > 1 && !(a[2] & 4096) && ((a[1] += 25 + a[3] * 3), n++);
          }
        else
          for (let a of i) {
            let i = a[0],
              o = r < i ? r + `_` + i : i + `_` + r;
            if (!t.has(o)) {
              let [s, c] = tb(r),
                [l, u] = tb(i),
                d = Math.max(1, Math.ceil(a[3] * 2)),
                f = !1;
              for (let t = 0; t <= d && !f; t++) {
                let n = s + ((l - s) * t) / d,
                  r = c + ((u - c) * t) / d,
                  i = { x: n, z: r };
                f = !!e(i, 0.35) && Math.hypot(i.x - n, i.z - r) > 0.25;
              }
              (t.set(o, f), f && n++);
            }
            t.get(o) && !(a[2] & 4096) && (a[1] += 25 + a[3] * 3);
          }
      return n;
    },
    snap(e, t) {
      let n = -1,
        r = 1e9;
      for (let i of pb.main) {
        let a = (C6[i * 2] - e) ** 2 + (C6[i * 2 + 1] - t) ** 2;
        a < r && ((r = a), (n = i));
      }
      return n;
    },
    init() {
      let e = new Set(),
        t = new Set();
      for (let n of w6.keys()) {
        if (t.has(n)) continue;
        let r = new Set([n]),
          i = [n];
        for (; i.length;) for (let [e] of w6.get(i.pop())) r.has(e) || (r.add(e), i.push(e));
        (r.forEach((e) => t.add(e)), r.size > e.size && (e = r));
      }
      pb.main = e;
    },
    // the nearest way that can be reached without going through a wall
    // (y: how high the rider is, who may be on a bridge or under one)
    edge(e, t, y) {
      let near = [],
        reach = 1e9;
      for (let i = 0; i < S6.length; i += 4) {
        if (!(S6[i + 2] & 12) || (S6[i + 2] & 1024 && y === void 0) || !pb.main.has(S6[i])) continue;
        let a = S6[i] * 2,
          o = S6[i + 1] * 2;
        if (Math.min(C6[a], C6[o]) - e > reach || e - Math.max(C6[a], C6[o]) > reach) continue;
        let [s, c] = E2(e, t, C6[a], C6[a + 1], C6[o], C6[o + 1]),
          l = Math.hypot(s - e, c - t);
        if (l > reach || (S6[i + 2] & 1024 && l > 1.5)) continue;
        if (y !== void 0 && l < 12 && Math.abs((S6[i + 2] & 4096 ? deck(s, c, y + 0.5) : q(s, c)) - y) > 0.9 + l * 0.1) continue;
        near.push([l, S6[i], S6[i + 1], s, c]);
        reach = Math.min(reach, l + 60);
      }
      near.sort((a, b) => a[0] - b[0]);
      for (let i = 0; i < near.length && i < 60; i++) {
        let [l, a, b, s, c] = near[i];
        if (l < 1 || h2(e, t, s, c) >= 1) return Object.assign([a, b], { at: [s, c] });
      }
      return near.length ? Object.assign([near[0][1], near[0][2]], { at: near[0].slice(3) }) : null;
    },
    // the rest of a route for a rider who is still on it; null for one who has left it
    follow(r, x, z) {
      let b = null,
        p = r.p;
      for (let i = 1, d = 0; i < p.length && d < 70; i++) {
        let [a, c] = E2(x, z, ...p[i - 1], ...p[i]),
          l = Math.hypot(a - x, c - z);
        // of two stretches about as near, the later one
        (!b || l < b[0] - (l < 3 ? -1 : 0)) && (b = [l, i, a, c]);
        d += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      }
      if (!b || b[0] > 7) return null;
      // below a bridge or on top of one, the line alone does not say which of the two the route means: work it out anew
      let top = deck(b[2], b[3]),
        low = q(b[2], b[3]);
      if (
        top > low + 1.6 &&
        $.y !== void 0 &&
        Math.abs(_2(x, z, $.y) - (deck(b[2], b[3], $.y + 0.5) > -1e8 ? deck(b[2], b[3], $.y + 0.5) : low)) < 1 &&
        $.y < top - 1.6
      )
        return null;
      let o = [[x, z], ...(b[0] > 1.5 ? [[b[2], b[3]]] : []), ...p.slice(b[1])];
      if (o.length < 3) return null;
      (relax(o), ahead(o));
      let len = 0;
      for (let i = 1; i < o.length; i++) len += Math.hypot(o[i][0] - o[i - 1][0], o[i][1] - o[i - 1][1]);
      let f = Math.min(1, len / Math.max(1, r.len));
      return { ...r, p: o, len, safe: r.safe * f, bad: r.bad * f, climb: r.climb * f };
    },
    route(e, t, n, r, i) {
      let a = (e, t, n) => Math.hypot(C6[e * 2] - t, C6[e * 2 + 1] - n),
        o = ($ && Math.hypot(e - $.x, t - $.z) < 0.5 && pb.edge(e, t, $.y ?? _2(e, t))) || pb.edge(e, t),
        s = pb.edge(n, r),
        c = new Map(),
        l = new Map(),
        u = [],
        d = i ? 1 : 0.7,
        f = (e) => {
          u.push(e);
          let t = u.length - 1;
          for (; t;) {
            let e = (t - 1) >> 1;
            if (u[e][0] <= u[t][0]) break;
            (([u[e], u[t]] = [u[t], u[e]]), (t = e));
          }
        },
        p = () => {
          let e = u[0],
            t = u.pop();
          if (u.length) {
            u[0] = t;
            let e = 0;
            for (;;) {
              let t = e;
              for (let n of [2 * e + 1, 2 * e + 2]) n < u.length && u[n][0] < u[t][0] && (t = n);
              if (t == e) break;
              (([u[t], u[e]] = [u[e], u[t]]), (e = t));
            }
          }
          return e;
        };
      if (o.every((e) => s.includes(e)))
        return {
          p: [
            [e, t],
            [n, r],
          ],
          len: Math.hypot(n - e, r - t),
          safe: 0,
          climb: 0,
        };
      let far = (at, x, z) => Math.hypot(at[0] - x, at[1] - z) > 1.5;
      for (let i of o) (c.set(i, a(i, ...o.at)), f([c.get(i) + a(i, n, r) * d, i]));
      let m = null,
        h = 1e9,
        g = new Set();
      for (; u.length;) {
        let [e, t] = p();
        if (e > h) break;
        if (s.includes(t)) {
          let e = c.get(t) + a(t, ...s.at);
          e < h && ((h = e), (m = t));
        }
        if (!g.has(t)) {
          g.add(t);
          for (let [e, o, s, u, w] of w6.get(t)) {
            let p = c.get(t) + (i ? u : o);
            p < (c.get(e) ?? 1e9) && (c.set(e, p), l.set(e, [t, s, u, w]), f([p + a(e, n, r) * d, e]));
          }
        }
      }
      let _ = [],
        side = [],
        stub = ([a, b]) => {
          let e = w6.get(a)?.find((e) => e[0] == b);
          return e ? keepRight(e[2], e[4]) : 0;
        },
        v = 0,
        y = 0,
        b = 0;
      for (let e = m; e != null;) {
        _.push(tb(e));
        let t = l.get(e);
        if (!t) break;
        let n = t[1];
        side.push(keepRight(n, t[3]) * (laneLeft(tb(t[0]), tb(e)) ? -1 : 1));
        ((n & 32 || (!(n & 3) && n & 8)) && (v += t[2]), n & 128 && !(n & 32) && (y += t[2]), n & 1024 && (b += t[2]), (e = t[0]));
      }
      // join the way at its nearest point, not at its far end
      far(o.at, e, t) && (_.push(o.at), side.push(stub(o)));
      (_.push([e, t]), side.push(null), _.reverse(), side.reverse());
      far(s.at, n, r) && (_.push(s.at), side.push(stub(s)));
      (_.push([n, r]), side.push(null));
      let x = 0,
        S = 0;
      for (let e = 1; e < _.length; e++) ((x += Math.hypot(_[e][0] - _[e - 1][0], _[e][1] - _[e - 1][1])), (S += Math.max(0, q(..._[e]) - q(..._[e - 1]))));
      _ = aside(_, side);
      relax(_);
      ahead(_);
      return { p: _, len: x, safe: v, bad: y, steps: b, climb: S };
    },
  },
  mb = (e, t) => {
    let [n, r] = tb(e.a),
      [i, a] = tb(e.b),
      o = (i - n) / e.l,
      s = (a - r) / e.l,
      c =
        t < 0
          ? (e.two ? e.w > 8.2 : e.w > 6.5)
            ? Math.max(0.9, e.w / 2 - 2.6)
            : Math.max(0.5, e.w / 2 - 0.95)
          : e.w == 3
            ? 0
            : e.two
              ? Math.max(0.95, Math.min(e.w / 4 - 0.2, e.w / 2 - 3))
              : e.w > 9.2
                ? (t % 2 ? 1 : -1) * Math.min(1.7, e.w / 2 - 3)
                : 0,
      l = ((e) => Math.min(4.5, e.l * 0.45))(e);
    return { dx: o, dz: s, s: [n + o * l - s * c, r + s * l + o * c], f: [i - o * l - s * c, a - s * l + o * c] };
  },
  hb = (list) => {
    let e = [];
    for (let t of list) {
      if (t.l < 1) continue;
      let [n, r] = tb(t.a),
        [i, a] = tb(t.b),
        o = (i - n) / t.l,
        s = (a - r) / t.l;
      for (let n of [1, 3, 5, 8]) {
        let r = i - o * n - s * (t.w / 2 + 0.55),
          c = a - s * n + o * (t.w / 2 + 0.55);
        if (m4(r, c) < 0.25 || [2, 4, 5].includes(E4(r, c))) continue;
        let l = ab(o, s);
        e.some((e) => e.ax == l && Math.hypot(e.x - r, e.z - c) < 9) || e.push({ x: r, z: c, a: Math.atan2(-s, -o), ax: l });
        break;
      }
    }
    return e;
  },
  gb = (e, t, n) => {
    let r = e.q[e.q.length - 1],
      i = r ? Math.hypot(t - r[0], n - r[1]) : 0;
    (r && i < 0.02) || e.q.push([t, n, r ? r[2] + i : 0]);
  },
  _b = (e, t) => {
    let n = e.q,
      r = 1;
    for (; r < n.length - 1 && n[r][2] < t;) r++;
    let i = n[r - 1],
      a = n[r],
      o = (t - i[2]) / (a[2] - i[2] || 1);
    return [i[0] + (a[0] - i[0]) * o, i[1] + (a[1] - i[1]) * o];
  },
  vb = (e, t, n) => {
    let r = mb(t, n);
    ((e.e = t),
      (e.q = []),
      (e.stops = []),
      gb(e, ...r.s),
      gb(e, ...r.f),
      (e.s = 1.4),
      (e.sig = -99),
      ob.has(t.b) && e.stops.push([e.q[e.q.length - 1][2], ab(r.dx, r.dz)]));
  },
  // where along its path this bus will stop on the street piece that ends at node i of its line
  busStops = (e, i, l) => {
    let R = e.rt,
      base = e.q[e.q.length - 1][2],
      cut = Math.min(4.5, l * 0.45);
    for (let [s, n] of R.s) s > R.at[i - 1] && s <= R.at[i] && e.bs.push([base + Math.max(0, Math.min(l - 2 * cut, s - R.at[i - 1] - cut)), n]);
  },
  yb = (e, t, n) => {
    let r = e.e,
      i = mb(r, n),
      next = e.rt && !e.off && (t.get(r.b) || []).find((t) => t.b == e.rt.n[e.ni + 1]),
      // nobody turns into a street that leads nowhere
      a = (t.get(r.b) || []).filter((e) => (n >= 0 ? !e.dead : e.k & 8 && !e.deadB)),
      o = a.filter((e) => e.b != r.a && (t.get(e.b) || []).some((t) => t.b != e.a)),
      s = o.length ? o : a.filter((e) => e.b != r.a);
    // a bus keeps to its line; past the last mapped piece it drives on like any other car
    if (e.rt && !e.off && !next) {
      if (intoTunnel(e)) return !0;
      ((e.off = !0), s.length || (s = (t.get(r.b) || []).filter((e) => e.b != r.a)));
    }
    next && (s = [next]);
    if (!s.length) return !1;
    let c = s[(Math.random() * s.length) | 0];
    if (!next && Math.random() < 0.62) {
      let e = -2;
      for (let t of s) {
        let r = mb(t, n),
          a = i.dx * r.dx + i.dz * r.dz + (n < 0 ? (t.k & 32 ? 0.5 : t.k & 128 ? -0.9 : 0) : 0);
        a > e && ((e = a), (c = t));
      }
    }
    let l = mb(c, n),
      u = i.dx * l.dz - i.dz * l.dx,
      d = i.f,
      f = l.s,
      p = [(d[0] + f[0]) / 2, (d[1] + f[1]) / 2];
    if (Math.abs(u) > 0.28) {
      let e = ((f[0] - d[0]) * l.dz - (f[1] - d[1]) * l.dx) / u;
      e > 0 && e < 14 && (p = [d[0] + i.dx * e, d[1] + i.dz * e]);
    }
    for (let t = 1; t <= 7; t++) {
      let n = t / 7,
        r = 1 - n;
      gb(e, r * r * d[0] + 2 * r * n * p[0] + n * n * f[0], r * r * d[1] + 2 * r * n * p[1] + n * n * f[1]);
    }
    next && busStops(e, ++e.ni, c.l);
    gb(e, ...l.f);
    n >= 0 && c.halt && e.stops.push([Math.max(e.q[e.q.length - 1][2] - c.halt[0], e.q[e.q.length - 2][2]), 2 + c.halt[1]]);
    for (e.e = c, ob.has(c.b) && e.stops.push([e.q[e.q.length - 1][2], ab(l.dx, l.dz)]); e.q.length > 40 && e.q[2][2] < e.s - 8;) e.q.shift();
    return !0;
  },
  // the street ends at a road tunnel: the car drives on into the dark
  tunnelAt = (p, a) => {
    for (let [x, z, h, y, wide] of W.O.portals || []) {
      if (!(wide > 1)) continue;
      let c = Math.cos(h),
        n = Math.sin(h),
        go = (x - a[0]) * c + (z - a[1]) * n,
        side = (a[1] - z) * c - (a[0] - x) * n;
      if (go > -12 && go < 28 && Math.abs(side) < wide + 2 && (a[0] - p[0]) * c + (a[1] - p[1]) * n > 0)
        return { x, z, y, c, n, go, k: Math.max(1.5 - wide, Math.min(wide - 1.5, side)) };
    }
  },
  intoTunnel = (e) => {
    let a = e.q[e.q.length - 1],
      p = e.q[e.q.length - 2],
      t = a.tun === void 0 && p && tunnelAt(p, a);
    if (!t) return !1;
    let { x, z, y, c, n, go, k } = t;
    go > 3 && gb(e, x - n * k, z + c * k);
    gb(e, x - n * k + c * 9, z + c * k + n * 9);
    e.q[e.q.length - 1].tun = y;
    return !0;
  },
  bb = new Map();
{
  let e = eb;
  for (let t = 0; t < 40; t++) {
    let t = new Map();
    for (let n of e) (t.set(n.a, (t.get(n.a) || 0) + 1), t.set(n.b, (t.get(n.b) || 0) + 1));
    let n = e.filter((e) => t.get(e.a) > 1 && t.get(e.b) > 1);
    if (n.length == e.length) break;
    e = n;
  }
  for (let t of e) (nb(bb, t.a, t), nb(bb, t.b, { ...t, a: t.b, b: t.a }));
}
// Streets that only lead to a dead end are marked, so that no car drives in there just to disappear.
// Tunnels and the edge of the map are real ways out.
{
  let into = new Map(),
    way = W.O.halts || [];
  for (let e of E6) nb(into, e.b, e);
  let prune = (flag, use) => {
    let bad = (e) => use(e) && !e[flag] && !e.out && !(T6.get(e.b) || []).some((t) => t.b != e.a && use(t) && !t[flag]),
      todo = E6.filter(bad);
    while (todo.length) {
      let e = todo.pop();
      if (!bad(e)) continue;
      e[flag] = !0;
      for (let t of into.get(e.a) || []) bad(t) && todo.push(t);
    }
  };
  for (let e of E6) {
    let [x, z] = tb(e.b);
    e.out = Math.min(x - W.O.B.x0, W.O.B.x1 - x, z - W.O.B.z0, W.O.B.z1 - z) < 25 || !!tunnelAt(tb(e.a), [x, z]);
  }
  prune(`dead`, () => !0);
  prune(`deadB`, (e) => e.k & 8);
  for (let i = 0; i < way.length; i += 4) {
    let e = (T6.get(way[i]) || []).find((e) => e.b == way[i + 1]);
    e && (e.halt = [way[i + 2], way[i + 3]]);
  }
}
var xb = [...bb.values()].flat();
// a stop (0) or yield (1) sign that faces +x
function signPost(k) {
  let P = [Q(new S8(0.03, 0.035, 2.5, 6), `#8b9194`, [0, 1.25, 0])],
    disc = (r, x, col, n, a) => Q(new S8(r, r, 0.02, n).rotateY(a).rotateZ(-Math.PI / 2), col, [x, 2.45, 0]);
  if (k) return w8([...P, disc(0.44, 0.045, `#c1272d`, 3, Math.PI / 2), disc(0.24, 0.06, `#f4f4f0`, 3, Math.PI / 2)]);
  P.push(disc(0.4, 0.045, `#f4f4f0`, 8, Math.PI / 8), disc(0.37, 0.055, `#bf1e2a`, 8, Math.PI / 8));
  // S T O P, as strokes [y, z, height, width] in a 1 x 0.6 letter box
  let L = [
    [
      [1, 0, 0, 1],
      [0.5, 0, 0, 1],
      [0, 0, 0, 1],
      [0.75, -0.5, 0.5, 0],
      [0.25, 0.5, 0.5, 0],
    ],
    [
      [1, 0, 0, 1],
      [0.5, 0, 1, 0],
    ],
    [
      [1, 0, 0, 1],
      [0, 0, 0, 1],
      [0.5, -0.5, 1, 0],
      [0.5, 0.5, 1, 0],
    ],
    [
      [1, 0, 0, 1],
      [0.5, 0, 0, 1],
      [0.5, -0.5, 1, 0],
      [0.75, 0.5, 0.5, 0],
    ],
  ];
  // seen from the front (+x), left is +z
  L.forEach((l, i) =>
    l.forEach(([y, z, h, w]) => P.push(Q(new x8(0.012, 0.03 + h * 0.2, 0.03 + w * 0.09), `#ffffff`, [0.07, 2.35 + y * 0.2, (1.5 - i) * 0.155 - z * 0.09]))),
  );
  return w8(P);
}
var jetTex,
  jetMat,
  jetOff = !1;
// fountains: a stone basin, a pool that is already there, or jets out of the pavement
function waterworks(e, list, stone, kit) {
  if (!list.length) return;
  if (!jetMat) {
    let c = document.createElement(`canvas`);
    c.width = 32;
    c.height = 128;
    let g = c.getContext(`2d`);
    for (let i = 0; i < 260; i++) {
      g.fillStyle = `rgba(235,246,252,${0.25 + Math.random() * 0.6})`;
      g.fillRect(Math.random() * 32, Math.random() * 128, 1 + Math.random() * 3, 3 + Math.random() * 12);
    }
    jetTex = new Tu(c);
    jetTex.wrapS = jetTex.wrapT = 1e3;
    jetMat = new Tc({ map: jetTex, transparent: !0, depthWrite: !1, side: 2, opacity: 0.8 });
    jetMat.visible = !jetOff;
  }
  let P = [],
    U = [],
    arc = (x, y, z, a, reach, up, w) => {
      // a jet as two crossed ribbons along a throw
      let at = (t) => [x + Math.cos(a) * reach * t, y + 4 * up * t * (1 - t), z + Math.sin(a) * reach * t];
      for (let i = 0; i < 10; i++)
        for (let [dx, dz, dy] of [
          [-Math.sin(a), Math.cos(a), 0],
          [Math.cos(a) * 0.6, Math.sin(a) * 0.6, 0.6],
        ]) {
          let p = at(i / 10),
            q = at((i + 1) / 10),
            wp = w * (0.5 + (0.9 * i) / 10),
            wq = w * (0.5 + (0.9 * (i + 1)) / 10),
            V = [
              [p[0] - dx * wp, p[1] - dy * wp, p[2] - dz * wp, 0, i / 6],
              [p[0] + dx * wp, p[1] + dy * wp, p[2] + dz * wp, 1, i / 6],
              [q[0] + dx * wq, q[1] + dy * wq, q[2] + dz * wq, 1, (i + 1) / 6],
              [q[0] - dx * wq, q[1] - dy * wq, q[2] - dz * wq, 0, (i + 1) / 6],
            ];
          for (let k of [0, 1, 2, 0, 2, 3]) (P.push(V[k][0], V[k][1], V[k][2]), U.push(V[k][3], V[k][4]));
        }
    },
    S = [];
  for (let i = 0; i < list.length; i += 4) {
    let [x, z, r, k] = list.slice(i, i + 4),
      y = q(x, z);
    k == 1 && E4(x, z) != 2 && (k = 0);
    if (k == 2) {
      // paving that follows the lawn
      let g = new THREE.RingGeometry(0.01, r * 1.35, 28, 3).rotateX(-Math.PI / 2),
        v = g.attributes.position;
      for (let i = 0; i < v.count; i++) v.setY(i, q(x + v.getX(i), z + v.getZ(i)) - y + 0.05);
      S.push(Q(g, `#b5b0a6`, [x, y, z]));
    }
    if (k == 0) {
      S.push(
        Q(new S8(r, r + 0.1, 0.62, 20, 1, !0), `#b9b2a4`, [x, y + 0.2, z]),
        Q(new S8(r - 0.28, r - 0.28, 0.62, 20, 1, !0).scale(-1, 1, 1), `#8f8a7f`, [x, y + 0.2, z]),
        Q(new THREE.RingGeometry(r - 0.28, r, 20).rotateX(-Math.PI / 2), `#cfc8ba`, [x, y + 0.51, z]),
        Q(new S8(r - 0.27, r - 0.27, 0.02, 20), `#5f8f9c`, [x, y + 0.36, z]),
        Q(new S8(0.14, 0.24, 1.1, 10), `#a39c8e`, [x, y + 0.55, z]),
        Q(new S8(r * 0.42, 0.14, 0.16, 16), `#b9b2a4`, [x, y + 1.15, z]),
      );
      p2(x, z, r + 0.15);
      arc(x, y + 1.2, z, 0.3, 0.12, 0.7, 0.1);
      for (let j = 0; j < 8; j++) arc(x + Math.cos(j * 0.785) * r * 0.36, y + 1.2, z + Math.sin(j * 0.785) * r * 0.36, j * 0.785, r * 0.34, 0.12, 0.11);
    } else if (k == 1) {
      arc(x, y, z, 0.3, 0.2, 2.2, 0.16);
      for (let j = 0; j < 8; j++) arc(x, y, z, j * 0.785, r * 0.7, 1.3, 0.1);
    } else for (let j = 0; j < 9; j++) arc(x + ((j % 3) - 1) * r * 0.6, y, z + (((j / 3) | 0) - 1) * r * 0.6, j, 0.12, 0.8 + (j % 4) * 0.25, 0.07);
  }
  if (S.length) {
    let m = new gl(w8(S), stone);
    ((m.castShadow = m.receiveShadow = !0), e.add(m));
  }
  let g = new pc();
  (g.setAttribute(`position`, new ws(new Float32Array(P), 3)), g.setAttribute(`uv`, new ws(new Float32Array(U), 2)));
  let m = new gl(g, jetMat);
  ((m.name = `jets`), (m.renderOrder = 5), e.add(m));
}
// stands at the edge of the map and is seen from everywhere, so it is always there
function zakimBridge(e) {
  let S = [836, -1668],
    d = [-0.643, -0.766],
    y = deck(S[0] + 9, S[1] - 7);
  y < 0 && (y = 10);
  let m = new gl(zakim(y, 227), new hf({ vertexColors: !0, roughness: 0.75 }));
  (m.position.set(S[0], 0, S[1]), (m.rotation.y = -Math.atan2(d[1], d[0])), (m.name = `zakim`), e.add(m));
}
// The T and the commuter rail: whole trains that keep to their tracks, slow down for stations, wait at the platform
// and disappear into the tunnels.
function rapid(e, env) {
  let paintM = carPaint({ roughness: 0.4, metalness: 0.25 }),
    winM = new hf({ color: 0x1b2730, roughness: 0.12, metalness: 0.4, emissive: 0xffd9a0, emissiveIntensity: 0 }),
    mk = (g, m) => {
      let i = new El(g, m, 34);
      return ((i.frustumCulled = !1), (i.castShadow = !0), (i.count = 0), (i.visible = !1), e.add(i), i);
    },
    M = {},
    T = W.O.trains.map((t, n) => {
      let q_ = C2(t.p.map((v) => v / 10)),
        L = [0];
      for (let i = 1; i < q_.length; i++) L.push(L[i - 1] + Math.hypot(q_[i][0] - q_[i - 1][0], q_[i][1] - q_[i - 1][1]));
      let cr = t.l == `cr`,
        kinds = Array.from({ length: t.c }, (_, i) => (cr ? (i ? `coach` : `loco`) : t.l)),
        off = [],
        len = 0;
      for (let k of kinds) (off.push(len + TRAIN[k][0] / 2), (len += TRAIN[k][0] + 0.4));
      let end = L.at(-1);
      return {
        t,
        n,
        q: q_,
        L,
        end,
        kinds,
        off,
        len,
        cr,
        s: len + (end - len) * ((n * 0.37) % 1),
        v: 0,
        dir: 1,
        wait: 0,
        done: -1,
        max: t.l == `green` ? 8.5 : cr ? 15 : 12,
        cars: kinds.map((k) => ({ k, on: !1 })),
      };
    }),
    at = (t, s) => {
      s = Math.max(0, Math.min(t.end - 0.01, s));
      let a = 0,
        b = t.L.length - 1;
      for (; b - a > 1;) {
        let m = (a + b) >> 1;
        t.L[m] <= s ? (a = m) : (b = m);
      }
      let f = (s - t.L[a]) / (t.L[b] - t.L[a] || 1);
      return [
        t.q[a][0] + (t.q[b][0] - t.q[a][0]) * f,
        t.q[a][1] + (t.q[b][1] - t.q[a][1]) * f,
        (t.t.h[a] + (t.t.h[b] - t.t.h[a]) * f) / 100,
        t.t.v[a] == `1` && t.t.v[b] == `1`,
      ];
    };
  return {
    T,
    // is any train closer than r to a spot on this level?
    near(x, z, y, r = 9) {
      for (let t of T)
        for (let c of t.cars)
          if (
            c.on &&
            Math.abs(c.y - y) < 3 &&
            Math.abs((x - c.x) * -Math.sin(c.h) + (z - c.z) * Math.cos(c.h)) < 2.4 &&
            Math.abs((x - c.x) * Math.cos(c.h) + (z - c.z) * Math.sin(c.h)) < TRAIN[c.k][0] / 2 + r
          )
            return !0;
      return !1;
    },
    tick(dt, me, cars) {
      for (let k in M) for (let m of M[k]) m.count = 0;
      winM.emissiveIntensity = env.night.value * 1.1;
      for (let t of T) {
        // s is the front of the train; commuter trains run back the way they came
        let goal = t.max,
          front = t.dir > 0 ? t.s : t.s - t.len;
        if (t.wait > 0) ((t.wait -= dt), (goal = 0));
        else
          for (let s of t.t.s) {
            let g = Math.min(t.end, s + t.len / 2),
              d = (Math.max(t.len, g) - t.s) * t.dir;
            if (t.done == s) continue;
            if (d < 1.2 && d > -4) ((t.done = s), (t.wait = 14), (goal = 0));
            else if (d > 0) goal = Math.min(goal, Math.sqrt(d * 1.7) + 0.25);
          }
        let lim = t.dir > 0 ? t.end - t.s : t.s - t.len;
        if (t.cr) goal = Math.min(goal, Math.sqrt(Math.max(0, lim) * 1.7) + 0.2);
        // someone on the track ahead
        for (let a of [6, 14, 24]) {
          let [x, z, y, open] = at(t, front + t.dir * a);
          if (!open) continue;
          if (Math.abs(($.y ?? q(me.x, me.z)) - y) < 2.5 && Math.hypot(me.x - x, me.z - z) < 3.2) goal = 0;
          for (let c of cars) if (c.e && Math.abs(c.x - x) < 4 && Math.abs(c.z - z) < 4 && Math.abs((c.ly ?? y) - y) < 2.5) goal = 0;
        }
        t.v += Math.max(-2.6 * dt, Math.min(0.9 * dt, goal - t.v));
        t.v = Math.max(0, t.v);
        t.s += t.v * dt * t.dir;
        if (lim < 0.6) {
          if (t.cr) ((t.wait = 25 + t.n * 3), (t.dir *= -1), (t.done = -1), (t.s = Math.max(t.len, Math.min(t.end, t.s))));
          else ((t.s = t.len), (t.done = -1), (t.wait = 20 + ((t.n * 7) % 20)));
        }
        t.cars.forEach((c, i) => {
          let m = t.s - t.off[i],
            hl = TRAIN[c.k][0] / 2 - 3.4,
            a = at(t, m + hl),
            b = at(t, m - hl);
          c.x = (a[0] + b[0]) / 2;
          c.z = (a[1] + b[1]) / 2;
          c.on = (a[3] || b[3]) && Math.hypot(c.x - me.x, c.z - me.z) < 1300 * (reachK < 1 ? 0.6 : 1);
          if (!c.on) return;
          c.y = (a[2] + b[2]) / 2;
          c.h = Math.atan2(a[1] - b[1], a[0] - b[0]);
          let g = (M[c.k] ||= (({ body, win }) => [mk(body, paintM), mk(win, winM)])(train(c.k)));
          if (g[0].count > 33) return;
          (f6.position.set(c.x, c.y + 0.17, c.z), f6.rotation.set(0, -c.h, Math.atan2(a[2] - b[2], 2 * hl), `YXZ`), f6.scale.set(1, 1, 1), f6.updateMatrix());
          for (let m of g) m.setMatrixAt(m.count++, f6.matrix);
        });
      }
      for (let k in M) for (let m of M[k]) ((m.visible = m.count > 0), (m.instanceMatrix.needsUpdate = !0));
      // a train is solid
      for (let t of T)
        for (let c of t.cars) {
          if (!c.on || Math.abs(c.y - ($.y ?? c.y)) > 3) continue;
          let dx = $.x - c.x,
            dz = $.z - c.z,
            f = dx * Math.cos(c.h) + dz * Math.sin(c.h),
            o = -dx * Math.sin(c.h) + dz * Math.cos(c.h);
          if (Math.abs(f) < TRAIN[c.k][0] / 2 + 0.6 && Math.abs(o) < 2.1) {
            let g = (o < 0 ? -2.1 : 2.1) - o;
            (($.x -= Math.sin(c.h) * g), ($.z += Math.cos(c.h) * g), ($.v *= 0.3));
          }
        }
    },
  };
}
function Sb(e, t, n = 58) {
  let r = new hf({ vertexColors: !0, roughness: 0.25, metalness: 0.25 }),
    kinds = [`sedan`, `suv`, `van`, `police`, `duck`, `fire`, `hatch`, `pickup`, `taxi`, `truck`, `bus`],
    len = kinds.map((e) => SIZE[e]?.[0] ?? (e == `duck` ? 3.6 : 4.3)),
    gloss = carPaint(),
    mix = [0, 1, 6, 8, 0, 1, 7, 2, 1, 0, 0, 6, 8, 1, 9, 0, 6, 1, 0, 2, 1, 8, 7, 6, 1, 0, 9],
    fars = kinds.map((k) => (SIZE[k] ? car(k, !0) : null)),
    mk = (t, m, sh) => {
      let a = new El(t, m, n);
      return ((a.castShadow = sh), (a.receiveShadow = !0), (a.frustumCulled = !1), (a.count = 0), a.setColorAt(0, p6), e.add(a), a);
    },
    iFar = fars.map((g) => g && mk(g, gloss, !1)),
    i = kinds
      .map((k) => (k == `duck` ? c6() : k == `fire` ? l6() : car(k)))
      .map((t, i) => {
        let a = new El(t, i == 4 || i == 5 ? r : gloss, n);
        return ((a.castShadow = a.receiveShadow = !0), (a.frustumCulled = !1), (a.count = 0), a.setColorAt(0, p6), e.add(a), a);
      }),
    a = [],
    o = [`#e8e8e4`, `#17191c`, `#8b9196`, `#2f4a70`, `#7c2025`, `#b9b3a4`, `#f2f2ee`, `#34403a`],
    sB = bucket(E6.filter((e) => e.l > 12 && !(e.k & 8192) && !e.dead)),
    cars_c = xb.filter((e) => e.l > 8),
    l = !1,
    LB = [],
    signs = [],
    writeSign = (c, r) => {
      let m = signs[c];
      if (!m) {
        let g = new pc(),
          P = [],
          U = [];
        // front, back (number only) and the door side
        for (let [q, w] of [
          [[4.78, 2.56, 0.95, 4.78, 2.56, -0.95, 4.78, 2.88, -0.95, 4.78, 2.88, 0.95], 1],
          [[-4.78, 2.62, -0.42, -4.78, 2.62, 0.42, -4.78, 2.9, 0.42, -4.78, 2.9, -0.42], 0.27],
          [[1.2, 2.5, 1.262, 2.9, 2.5, 1.262, 2.9, 2.78, 1.24, 1.2, 2.78, 1.24], 1],
        ])
          for (let k of [0, 1, 2, 0, 2, 3]) (P.push(q[k * 3], q[k * 3 + 1], q[k * 3 + 2]), U.push(k == 1 || k == 2 ? w : 0, k > 1 ? 1 : 0));
        (g.setAttribute(`position`, new ws(new Float32Array(P), 3)), g.setAttribute(`uv`, new ws(new Float32Array(U), 2)));
        let cv = document.createElement(`canvas`);
        ((cv.width = 512), (cv.height = 88));
        let tx = new Tu(cv);
        tx.colorSpace = `srgb`;
        m = signs[c] = new gl(g, new Tc({ map: tx }));
        ((m.matrixAutoUpdate = !1), (m.frustumCulled = !1), (m.cv = cv), (m.tx = tx), e.add(m));
      }
      let g = m.cv.getContext(`2d`);
      ((g.fillStyle = `#14110c`), g.fillRect(0, 0, 512, 88), (g.fillStyle = `#ffb22e`), (g.textBaseline = `middle`), (g.textAlign = `center`));
      ((g.font = `700 64px sans-serif`),
        g.fillText(r.r, 70, 48, 124),
        (g.font = `600 44px sans-serif`),
        g.fillText(r.d.replace(/ via .*/, ``), 324, 48, 356),
        (m.tx.needsUpdate = !0));
    },
    board = (e, t, n) => {
      e.e = null;
      if (sb < (e.nap || 0)) return;
      for (let i = 0; i < 14; i++) {
        let o = pick(LB, t, 330);
        if (!o) break;
        let [x, z] = tb(o.a),
          c = Math.hypot(x - t.x, z - t.z);
        if (c > 330 || c < (n ? 25 : 130) || a.some((t) => t !== e && t.e && (t.rt === o.rt || Math.hypot(t.x - x, t.z - z) < 18))) continue;
        ((e.rt = o.rt), (e.off = !1), (e.ni = o.i), (e.bs = []), (e.dwell = 0), vb(e, o.g, e.i), ([e.x, e.z] = _b(e, e.s)), (e.ly = _2(e.x, e.z, startY(o.g))));
        let [l, u] = _b(e, e.s + 1);
        ((e.h = Math.atan2(u - e.z, l - e.x)), (e.v = 2), (e.wait = 0), writeSign(e.i, e.rt));
        return;
      }
      e.nap = sb + 2;
    },
    u = (e, t, n) => {
      if (e.t == 10) return board(e, t, n);
      for (let i = 0; i < 30; i++) {
        let i = e.park ? cars_c[(Math.random() * cars_c.length) | 0] : pick(sB, t, 330);
        if (!i) break;
        let [o, s] = tb(i.a),
          c = Math.hypot(o - t.x, s - t.z);
        if ((!e.park && (c > 330 || c < (n ? 25 : 130))) || (e.park && c < 40) || a.some((t) => t !== e && t.e && Math.hypot(t.x - o, t.z - s) < 12)) continue;
        (vb(e, i, e.i), ([e.x, e.z] = _b(e, e.s)), (e.ly = _2(e.x, e.z, startY(i))));
        let [l, u] = _b(e, e.s + 1);
        ((e.h = Math.atan2(u - e.z, l - e.x)), (e.v = 2), (e.wait = 0));
        return;
      }
      e.e = null;
    };
  for (let r of W.O.buses) {
    r.at = [0];
    for (let i = 1; i < r.n.length; i++) {
      let [x, z] = tb(r.n[i - 1]),
        [X, Z] = tb(r.n[i]);
      r.at.push(r.at[i - 1] + Math.hypot(X - x, Z - z));
      let g = (T6.get(r.n[i - 1]) || []).find((e) => e.b == r.n[i]);
      g && g.l > 9 && LB.push({ a: r.n[i - 1], i, g, rt: r });
    }
  }
  LB = bucket(LB);
  for (let e = 0; e < n; e++) {
    let t = [9, 17, 26, 36, 44, 50].includes(e) ? 10 : e == 20 || e == 41 || e == n - 1 ? 3 : e == 6 || e == 33 ? 4 : e == 12 ? 5 : mix[e % mix.length];
    a.push({
      i: e,
      t,
      park: e == n - 1,
      col: new V(
        t == 9
          ? [`#5a3a20`, `#2f4a70`, `#e8e8e4`][e % 3]
          : t == 8
            ? [`#f4f4f0`, `#f3c33c`, `#2e6f5e`][e % 3]
            : (t >= 3 && t < 6) || t == 10
              ? `#ffffff`
              : t == 2
                ? [`#f2f2ee`, `#e9ebec`, `#2f4a70`][e % 3]
                : o[(e * 5 + (e >> 3)) % 8],
      ),
      hl: len[t],
      dy: 0,
      max: e == n - 1 ? 2.4 : t == 4 || t == 5 || t > 8 ? 6 : 6.5 + Math.random() * 3,
    });
  }
  let d = [`#2e6f5e`, `#d8d4c8`, `#a63a2c`, `#2b2f35`, `#d9a037`, `#5d7fa3`, `#7b4d86`, `#3c4a2f`].map((e) => new V(e)),
    rk = [
      `bike`,
      `bike`,
      `escooter`,
      `cargo`,
      `bike`,
      `courier`,
      `moped`,
      `bike`,
      `escooter`,
      `bike`,
      `courier`,
      `board`,
      `bike`,
      `cargo`,
      `moped`,
      `bike`,
      `escooter`,
      `courier`,
      `bike`,
      `bike`,
      `moped`,
      `escooter`,
    ],
    fleet = { bike: u6(), courier: u6(), board: small(PROPS.board), escooter: small(RIDES.escooter), moped: small(RIDES.moped), cargo: small(RIDES.cargo) },
    f = {},
    p = rk.map((k, t) => ({
      i: t + 300,
      n: t,
      job: `bike`,
      kind: k,
      ride: k == `escooter` || k == `moped` || k == `board` ? k : null,
      s: 1,
      on: !1,
      ph: Math.random() * 6,
      v: 0,
      max: k == `moped` ? 7.5 : k == `escooter` ? 5.4 : k == `cargo` ? 3.9 : k == `courier` ? 5.8 : k == `board` ? 4.2 : 3.6 + Math.random() * 2,
      e: null,
      lean: 0,
      pitch: 0,
      tr: [{}, {}],
    }));
  for (let k in fleet) {
    let m = (f[k] = new El(fleet[k], k == `bike` || k == `courier` ? r : gloss, 12));
    ((m.castShadow = !0), (m.frustumCulled = !1), m.setColorAt(0, p6), e.add(m));
  }
  let m = bucket(E6.filter((e) => e.l > 10 && e.k & 8 && e.k & 96 && !e.deadB)),
    h = (e, t, n) => {
      e.on = !1;
      for (let r = 0; r < 30; r++) {
        let r = pick(m, t, 230);
        if (!r) return;
        let [i, a] = tb(r.a),
          o = Math.hypot(i - t.x, a - t.z);
        if (o > 230 || o < (n ? 20 : 80) || p.some((t) => t !== e && t.on && Math.hypot(t.x - i, t.z - a) < 8)) continue;
        (vb(e, r, -1), ([e.x, e.z] = _b(e, e.s)), (e.ly = _2(e.x, e.z, startY(r))));
        let [s, c] = _b(e, e.s + 1);
        ((e.h = Math.atan2(c - e.z, s - e.x)), (e.v = 3), (e.w = 0), (e.on = !0), (e.tr = [{}, {}]));
        return;
      }
    },
    g = (e, t, n) => {
      if (l && e.n % 3) {
        e.on = !1;
        return;
      }
      if ((!e.on || Math.hypot(e.x - t.x, e.z - t.z) > 260) && (h(e, t), !e.on)) return;
      let r = 0;
      for (; e.q[e.q.length - 1][2] < e.s + 16 && r++ < 12 && yb(e, T6, -1););
      if (e.s > e.q[e.q.length - 1][2] - 2) {
        e.on = !1;
        return;
      }
      let i = e.max * (1 - Math.max(-0.3, Math.min(0.55, e.gr * 5 || 0))),
        o = Math.cos(e.h),
        s = Math.sin(e.h),
        c = _b(e, e.s + 4),
        u = Math.atan2(c[1] - e.z, c[0] - e.x) - e.h;
      Math.abs(Math.atan2(Math.sin(u), Math.cos(u))) > 0.25 && (i *= 0.65);
      let m = (t, n, r, a) => {
        let c = t - e.x,
          l = n - e.z,
          u = c * o + l * s,
          d = Math.abs(-c * s + l * o);
        u > 0 && u < 7 + a && d < r && (i = Math.min(i, Math.max(0, (u - a) * 1.2)));
      };
      for (; e.stops.length && e.stops[0][0] < e.s + 0.5;) ((e.sig = e.stops[0][0]), e.stops.shift());
      let g = e.stops[0];
      if (g && g[0] - e.sig > 26 && !cb(g[1])) {
        let t = g[0] - e.s - 1.6;
        t < 14 && t > -1.5 && (i = Math.min(i, Math.max(0, t) * 0.9));
      }
      if (e.w < 5) {
        for (let t of a)
          if (t.e && nearLevel(t, e) && Math.abs(t.x - e.x) < 14 && Math.abs(t.z - e.z) < 14)
            for (let e of [-0.7, 0, 0.7]) m(t.x + Math.cos(t.h) * e * t.hl, t.z + Math.sin(t.h) * e * t.hl, 1.1, 2.4);
      }
      for (let t of p) t !== e && t.on && nearLevel(t, e) && m(t.x, t.z, 0.7, 2.4);
      if ((nearLevel(t, e) && m(t.x, t.z, 0.9, 2.6), (e.w = e.v < 0.25 ? e.w + n : 0), e.w > 25)) {
        e.on = !1;
        return;
      }
      ((e.v = Math.max(0, e.v + Math.max(-5 * n, Math.min(1.6 * n, i - e.v)))), (e.s += e.v * n));
      let _ = _b(e, Math.max(e.q[0][2], e.s - 0.54)),
        v = _b(e, e.s + 0.54);
      ((e.x = (_[0] + v[0]) / 2), (e.z = (_[1] + v[1]) / 2));
      let y = e.h;
      Math.hypot(v[0] - _[0], v[1] - _[1]) > 0.3 && (e.h = Math.atan2(v[1] - _[1], v[0] - _[0]));
      let b = Math.atan2(Math.sin(e.h - y), Math.cos(e.h - y)) / Math.max(n, 0.001);
      ((e.lean += (Math.max(-0.35, Math.min(0.35, (e.v * b) / 9.8)) - e.lean) * Math.min(1, n * 5)),
        stepY(e, e.e.k),
        (e.up = aloft(e.x, e.z, e.ly, 0.1)),
        (e.gr = e.up
          ? Math.max(-0.3, Math.min(0.3, (_2(e.x + o * 0.6, e.z + s * 0.6, e.ly) - _2(e.x - o * 0.6, e.z - s * 0.6, e.ly)) / 1.2))
          : (q(e.x + o * 0.6, e.z + s * 0.6) - q(e.x - o * 0.6, e.z - s * 0.6)) / 1.2),
        (e.pitch = Math.atan(e.gr)),
        e.v > 0.6 && e.gr > -0.03 && (e.ph -= (1.5 + e.v * 0.95) * n),
        (e.road = !0),
        f6.position.set(e.x, e.ly, e.z),
        f6.rotation.set(e.lean, -e.h, e.pitch, `YXZ`),
        f6.scale.set(1, 1, 1),
        f6.updateMatrix(),
        f[e.kind].setMatrixAt(f[e.kind].count, f6.matrix),
        f[e.kind].setColorAt(f[e.kind].count++, d[(e.n * 3) % 8]));
    },
    _ = (t, n) => {
      let r = new pc();
      (r.setAttribute(`position`, new ws(new Float32Array(t * 3).fill(-999), 3)), r.setAttribute(`color`, new ws(new Float32Array(t * 3), 3)));
      let i = new Cu(r, new vu({ map: y6(), size: n, vertexColors: !0, transparent: !0, depthWrite: !1, blending: 2 }));
      return ((i.frustumCulled = !1), e.add(i), i);
    },
    v = _(n * 4, 2.4),
    y = v.geometry.attributes.position.array,
    b = v.geometry.attributes.color.array;
  for (let e = 0; e < n; e++) for (let t = 0; t < 4; t++) b.set(t < 2 ? [1, 0.92, 0.75] : [0.9, 0.06, 0.04], (e * 4 + t) * 3);
  let x = _(8, 2.2),
    S = x.geometry.attributes.position.array,
    C = x.geometry.attributes.color.array;
  return {
    cars: a,
    riders: p,
    season(e) {
      l = !!e.bare;
    },
    init(e) {
      (a.forEach((t) => u(t, e, !0)), p.forEach((t) => h(t, e, !0)));
    },
    tick(e, n, r = []) {
      ((sb += e), i.forEach((e) => (e.count = 0)), iFar.forEach((e) => e && (e.count = 0)), S.fill(-999));
      let o = 0,
        s = r.filter((e) => e.x !== void 0 && e.road);
      (a.forEach((t, c) => {
        let d = () => {
          (y.fill(-999, c * 12, c * 12 + 12), signs[c] && (signs[c].visible = !1));
        };
        if ((!t.e || (!t.park && Math.hypot(t.x - n.x, t.z - n.z) > 360)) && (u(t, n), !t.e)) return d();
        let f = t.park ? bb : T6,
          m = 0;
        for (; t.q[t.q.length - 1][2] < t.s + 22 && m++ < 12 && (t.q[t.q.length - 1].tun === void 0 ? yb(t, f, c) || intoTunnel(t) : !1););
        let h = t.q[t.q.length - 1][2];
        if (t.s > h - 2) return ((t.e = null), d());
        let g = t.max,
          _ = _b(t, t.s + 6),
          v = Math.atan2(_[1] - t.z, _[0] - t.x),
          b = Math.abs(Math.atan2(Math.sin(v - t.h), Math.cos(v - t.h)));
        g *= b > 0.22 ? 0.5 : 1;
        let x = Math.cos(t.h),
          w = Math.sin(t.h),
          T = t.hl,
          E = 0,
          D = !1,
          O = (e, n, r, i) => {
            let a = e - t.x,
              o = n - t.z,
              s = a * x + o * w,
              c = Math.abs(-a * w + o * x);
            if (s > 0 && s < 9 + t.v * 0.9 + T && c < r) {
              let e = Math.max(0, (s - i) * 1.3);
              if (e < g) return ((g = e), !0);
            }
            return !1;
          };
        for (; t.stops.length && t.stops[0][0] < t.s + 1;) (t.stops[0][1] < 2 && (t.sig = t.stops[0][0]), t.stops.shift());
        let k = t.stops[0];
        if (k && k[1] > 1) {
          // a stop sign: halt at the line, look, and go when nobody is coming; a yield sign: slow down
          let d = k[0] - t.s - T - 1;
          if (k[1] == 3) d < 12 && (g = Math.min(g, 3.2));
          else if (d < -3) (t.stops.shift(), (t.held = 0));
          else if (d < 24) {
            ((g = Math.min(g, Math.sqrt(Math.max(0, d) * 4.5))), (E = 1));
            if (d < 1 && t.v < 0.4) {
              t.held = (t.held || 0) + e;
              let busy =
                t.held < 6 &&
                a.some((o) => {
                  if (o === t || !o.e || o.v < 2) return !1;
                  let X = t.x + Math.cos(t.h) * (T + 6) - o.x,
                    Z = t.z + Math.sin(t.h) * (T + 6) - o.z;
                  return Math.hypot(X, Z) < 20 && X * Math.cos(o.h) + Z * Math.sin(o.h) > 0 && Math.abs(Math.sin(o.h - t.h)) > 0.6;
                });
              t.held > 1.2 && !busy && (t.stops.shift(), (t.held = 0));
            }
          }
        } else if (k && k[0] - t.sig > 26 && !cb(k[1])) {
          let e = k[0] - t.s - T - 2.2;
          if (e < 22 && e > -2.5) {
            let t = Math.sqrt(Math.max(0, e) * 4.5);
            t < g && ((g = t), (E = 1));
          }
        }
        if (t.rt) {
          for (; t.bs.length && t.bs[0][0] < t.s - 1;) t.bs.shift();
          let d = t.bs.length ? t.bs[0][0] - t.s : 99;
          t.dwell > 0 ? ((t.dwell -= e), (g = 0), (E = 1)) : d < 0.7 ? (t.bs.shift(), (t.dwell = 9)) : d < 24 && (g = Math.min(g, Math.sqrt(d * 4) + 0.15));
        }
        if (t.wait < 7)
          for (let e of a)
            e !== t &&
              e.e &&
              nearLevel(e, t) &&
              Math.abs(e.x - t.x) < 16 &&
              Math.abs(e.z - t.z) < 16 &&
              O(e.x, e.z, 1.75, T + 1.3 + e.hl) &&
              e.red &&
              e.red < 12 &&
              E != 1 &&
              (E = e.red + 1);
        for (let e of t.park ? r : s) e.x !== void 0 && nearLevel(e, t) && Math.abs(e.x - t.x) < 16 && Math.abs(e.z - t.z) < 16 && O(e.x, e.z, 1.6, T + 1.4);
        if (t.wait < 4) for (let e of p) e.on && nearLevel(e, t) && Math.abs(e.x - t.x) < 16 && Math.abs(e.z - t.z) < 16 && O(e.x, e.z, 1.25, T + 1.9);
        // a train on the crossing
        if (railway && t.wait < 25 && railway.near(t.x + x * (T + 7), t.z + w * (T + 7), t.ly ?? 0, 6) && !railway.near(t.x, t.z, t.ly ?? 0, 2)) g = 0;
        ((D = nearLevel(n, t) && O(n.x, n.z, 1.7, T + 1.7)), (t.red = E), (t.wait = t.v < 0.3 && !E ? t.wait + e : Math.max(0, t.wait - e * 2)));
        let dtOf = e;
        {
          let e = Math.hypot(t.x - n.x, t.z - n.z),
            // a car held up for long turns off elsewhere, but not while the rider is looking, unless the two block each other
            seen = e < 110 && t.wait < 10 && Math.cos(Math.atan2(t.z - n.z, t.x - n.x) - (n.h || 0)) > 0.35;
          // a rider pushing against a car that stands at a light would be stuck there for good
          t.nose = e < 5 && t.v < 0.3 && (n.pedal || n.wheel) && Math.abs(n.v || 0) < 0.8 ? (t.nose || 0) + dtOf : 0;
          if (t.nose > 6 || (!seen && ((e < 6 && D && t.wait > 3 && (Math.abs(n.v || 0) < 0.8 || t.wait > 10)) || (t.wait > 14 && e > 45) || t.wait > 30)))
            return (u(t, n), t.e ? void 0 : d());
        }
        ((t.v = Math.max(0, t.v + Math.max(-9 * e, Math.min(3 * e, g - t.v)))), (t.s += t.v * e));
        let A = _b(t, Math.max(t.q[0][2], t.s - t.hl * 0.6)),
          j = _b(t, t.s + t.hl * 0.6);
        ((t.x = (A[0] + j[0]) / 2), (t.z = (A[1] + j[1]) / 2), Math.hypot(j[0] - A[0], j[1] - A[1]) > 0.5 && (t.h = Math.atan2(j[1] - A[1], j[0] - A[0])));
        let near_ = Math.hypot(t.x - n.x, t.z - n.z),
          ty = t.t == 4 && l ? 2 : t.t,
          M = near_ > 75 && iFar[ty] ? iFar[ty] : i[ty];
        (stepY(t, t.e.k),
          (t.up = aloft(t.x, t.z, t.ly, 0.1)),
          (t.dy += ((m4(t.x, t.z) < 0 ? -T2 : 0) - t.dy) * Math.min(1, e * 12)),
          seat(f6, t.x, t.z, t.h, t.ly, 0.02 + t.dy),
          t.q[t.q.length - 1].tun < f6.position.y && t.s > h - 13 && (f6.position.y = t.q[t.q.length - 1].tun),
          f6.scale.set(1, 1, 1),
          f6.updateMatrix(),
          M.setMatrixAt(M.count, f6.matrix),
          t.rt && ((signs[c].visible = near_ < 120), signs[c].matrix.copy(f6.matrix)),
          M.setColorAt(M.count, t.col),
          M.count++);
        let ee = t.up ? t.ly : q(t.x, t.z);
        for (let e = 0; e < 4; e++) {
          let n = e < 2 ? t.hl : -t.hl,
            r = e % 2 ? 0.62 : -0.62,
            i = t.x + Math.cos(t.h) * n - Math.sin(t.h) * r,
            a = t.z + Math.sin(t.h) * n + Math.cos(t.h) * r;
          y.set([i, (t.up ? t.ly : q(i, a)) + 0.68, a], (c * 4 + e) * 3);
        }
        if (t.t == 5 && o < 8)
          for (let e of [-0.7, 0.7]) {
            let n = 0.1 + 0.9 * Math.max(0, Math.sin(sb * 5 + (e > 0 ? 3.14 : 0))) ** 2;
            (S.set([t.x + x * 3.4 - w * e, ee + 3.1, t.z + w * 3.4 + x * e], o * 3), C.set([n, 0.12 * n, 0.1 * n], o * 3), o++);
          }
        if (t.t == 3 && (t.park || c == 20) && o < 8)
          for (let e of [-0.42, 0.42]) {
            let n = 0.06 + 0.94 * Math.max(0, Math.sin(sb * 6 + (e > 0 ? 3.14 : 0))) ** 2;
            (S.set([t.x - x * 0.25 - w * e, ee + 1.86, t.z - w * 0.25 + x * e], o * 3),
              C.set(e > 0 ? [0.1 * n, 0.35 * n, +n] : [+n, 0.1 * n, 0.12 * n], o * 3),
              o++);
          }
      }),
        Object.values(f).forEach((e) => (e.count = 0)));
      for (let t of p) g(t, n, e);
      for (let e of Object.values(f)) ((e.visible = e.count > 0), (e.instanceMatrix.needsUpdate = e.instanceColor.needsUpdate = !0));
      for (let e of [...i, ...iFar]) e && ((e.visible = e.count > 0), (e.instanceMatrix.needsUpdate = !0), (e.instanceColor.needsUpdate = !0));
      v.visible = t.night.value > 0.5;
      for (let e of [v, x]) ((e.geometry.attributes.position.needsUpdate = !0), (e.geometry.attributes.color.needsUpdate = !0));
    },
  };
}
(gv(), o3());
var Cb = !1,
  wb = (e, t) => (Cb ? Math.max(t, Math.round(e * 0.5)) : e),
  Tb = class extends sf {
    constructor(e, t = 10, n = 8, ...r) {
      super(e, wb(t, 5), wb(n, 3), ...r);
    }
  },
  Eb = class extends ad {
    constructor(e, t, n, r = 8, ...i) {
      super(e, t, n, wb(r, 4), ...i);
    }
  },
  e8 = class extends cf {
    constructor(e, t, n = 6, r = 16, ...i) {
      super(e, t, wb(n, 3), wb(r, 7), ...i);
    }
  },
  t8 = nd,
  X = `#fff`,
  n8 = Math.PI * 2,
  r8 = (e, t, n = X, r = [1, 1, 1], i = 10) => J(new Tb(t, i, Math.ceil(i * 0.75)), n, e, [0, 0, 0], r),
  i8 = (e, t = X, n = 1.3, r = 14) =>
    J(
      new af(
        e.map((e) => new z(...e)),
        wb(r, 7),
      ),
      t,
      [0, 0, 0],
      [0, 0, 0],
      [1, 1, n],
    ),
  { tube: a8, capsule: o8, part: Z, merge: s8 } = n,
  c8 = 0.43,
  l8 = 0.42,
  u8 = 0.075,
  d8 = 0.285,
  f8 = 0.25,
  p8 = 0.93,
  m8 = 0.47,
  h8 = () => {
    let e = (e = `#cfcfcf`) => Z(new e8(0.066, 0.018, 6, 14), e, [0.005, 0.515, 0], [Math.PI / 2, 0, 0.12], [1, 1.1, 1]),
      t = Z(new t8(0.006, 0.44, 0.012), `#8d8d8d`, [0.128, 0.25, 0], [0, 0, -0.02]);
    return {
      jacket: s8([
        i8(
          [
            [0.02, -0.09],
            [0.128, -0.08],
            [0.13, 0.02],
            [0.124, 0.16],
            [0.136, 0.32],
            [0.128, 0.43],
            [0.075, 0.505],
            [0.05, 0.53],
          ],
          X,
          1.42,
        ),
        e(),
        t,
        r8([0, 0.44, 0.155], 0.062),
        r8([0, 0.44, -0.155], 0.062),
      ]),
      fitted: s8([
        i8(
          [
            [0.02, -0.08],
            [0.128, -0.06],
            [0.118, 0.04],
            [0.1, 0.15],
            [0.122, 0.31],
            [0.11, 0.42],
            [0.062, 0.5],
            [0.045, 0.53],
          ],
          X,
          1.36,
        ),
        Z(new Tb(0.066, 8, 6), X, [0.07, 0.32, 0.062]),
        Z(new Tb(0.066, 8, 6), X, [0.07, 0.32, -0.062]),
        r8([0, 0.435, 0.132], 0.052),
        r8([0, 0.435, -0.132], 0.052),
      ]),
      broad: s8([
        i8(
          [
            [0.02, -0.1],
            [0.15, -0.08],
            [0.168, 0.05],
            [0.172, 0.16],
            [0.156, 0.32],
            [0.14, 0.43],
            [0.08, 0.505],
            [0.05, 0.53],
          ],
          X,
          1.36,
        ),
        e(),
        r8([0, 0.44, 0.172], 0.068),
        r8([0, 0.44, -0.172], 0.068),
      ]),
      hoodie: s8([
        i8(
          [
            [0.02, -0.08],
            [0.138, -0.07],
            [0.142, 0.03],
            [0.134, 0.18],
            [0.14, 0.32],
            [0.13, 0.43],
            [0.08, 0.505],
            [0.05, 0.53],
          ],
          X,
          1.4,
        ),
        Z(new e8(0.078, 0.034, 7, 14, 4.6), `#e2e2e2`, [-0.03, 0.5, 0], [Math.PI / 2, 0, 0.85]),
        Z(new t8(0.02, 0.1, 0.2), `#d6d6d6`, [0.135, 0.06, 0]),
        r8([0, 0.44, 0.158], 0.064),
        r8([0, 0.44, -0.158], 0.064),
      ]),
      coat: s8([
        i8(
          [
            [0.205, -0.46],
            [0.17, -0.2],
            [0.136, 0],
            [0.12, 0.14],
            [0.138, 0.32],
            [0.13, 0.43],
            [0.075, 0.505],
            [0.05, 0.53],
          ],
          X,
          1.36,
        ),
        e(`#bdbdbd`),
        Z(new t8(0.008, 0.8, 0.02), `#7d7d7d`, [0.155, 0.02, 0], [0, 0, -0.09]),
        Z(new e8(0.123, 0.012, 5, 16), `#6d6d6d`, [0, 0.13, 0], [Math.PI / 2, 0, 0], [1, 1.36, 1]),
        r8([0, 0.44, 0.155], 0.062),
        r8([0, 0.44, -0.155], 0.062),
      ]),
      skirt: i8(
        [
          [0.24, -0.46],
          [0.2, -0.3],
          [0.15, -0.08],
          [0.112, 0.06],
        ],
        X,
        1.25,
        16,
      ),
      head: s8([
        Z(new Eb(0.046, 0.054, 0.13, 10), `#eee`, [0, -0.06, 0]),
        r8([0.008, 0.095, 0], 0.098, X, [1, 1.2, 0.86], 14),
        r8([0.03, 0.035, 0], 0.066, X, [1, 0.8, 0.92]),
        r8([0.105, 0.088, 0], 0.0155, `#f0dfd6`, [1.1, 1.35, 0.9], 8),
        r8([0.085, 0.066, 0.045], 0.022, `#fbe3da`, [0.4, 0.8, 1], 8),
        r8([0.085, 0.066, -0.045], 0.022, `#fbe3da`, [0.4, 0.8, 1], 8),
        r8([0, 0.088, 0.086], 0.019, `#f0e0d8`, [0.7, 1.15, 0.45], 6),
        r8([0, 0.088, -0.086], 0.019, `#f0e0d8`, [0.7, 1.15, 0.45], 6),
        ...[1, -1].flatMap((e) => [
          r8([0.0925, 0.112, 0.034 * e], 0.0145, `#eef2f8`, [0.42, 0.85, 1.12], 10),
          r8([0.0985, 0.112, 0.0335 * e], 0.0078, `#16181d`, [0.45, 1.05, 1], 8),
          Z(new t8(0.008, 0.007, 0.036), `#4a3a30`, [0.098, 0.139, 0.035 * e], [e * 0.16, 0, 0]),
          Z(new t8(0.006, 0.0065, 0.02), `#a5584c`, [0.0905, 0.0385, 0.0165 * e], [e * -0.45, 0, 0]),
        ]),
        Z(new t8(0.006, 0.008, 0.022), `#a5584c`, [0.0935, 0.0345, 0]),
      ]),
      short: s8([r8([-0.018, 0.118, 0], 0.104, X, [1.02, 1.08, 0.94], 12), Z(new t8(0.05, 0.03, 0.15), X, [0.062, 0.19, 0], [0, 0, -0.5])]),
      bob: s8([
        r8([-0.02, 0.12, 0], 0.108, X, [1.02, 1.08, 0.98], 12),
        r8([-0.045, 0.045, 0.055], 0.062, X, [1, 1.3, 0.75]),
        r8([-0.045, 0.045, -0.055], 0.062, X, [1, 1.3, 0.75]),
        r8([-0.07, 0.04, 0], 0.062, X, [0.7, 1.3, 1.2]),
      ]),
      long: s8([
        r8([-0.02, 0.12, 0], 0.108, X, [1.02, 1.08, 0.98], 12),
        Z(new Eb(0.075, 0.1, 0.34, 10), X, [-0.075, -0.07, 0], [0, 0, -0.06], [0.55, 1, 1.15]),
      ]),
      bun: s8([r8([-0.018, 0.118, 0], 0.105, X, [1.02, 1.08, 0.94], 12), r8([-0.1, 0.2, 0], 0.048, X, [1, 1, 1.05])]),
      curly: s8([
        r8([-0.03, 0.14, 0], 0.125, X, [1, 1, 1.05]),
        ...[0, 1, 2, 3, 4, 5, 6].map((e) =>
          r8([-0.03 + Math.cos(e * 0.9) * 0.085, 0.15 + Math.sin(e * 1.7) * 0.05, Math.sin(e * 0.9) * 0.1], 0.055, `#eee`, [1, 1, 1], 6),
        ),
      ]),
      beard: s8([r8([0.028, 0.03, 0], 0.074, X, [1, 0.85, 0.98]), r8([-0.03, 0.09, 0], 0.1, X, [0.9, 0.75, 0.97])]),
      pony: s8([r8([-0.018, 0.118, 0], 0.105, X, [1.02, 1.08, 0.94], 12), o8([-0.11, 0.15, 0], [-0.17, 0.02, 0], 0.034, X, 0.016)]),
      thigh: s8([Z(new Eb(0.082, 0.06, c8, 10), X, [0, -0.215, 0]), r8([0, 0, 0], 0.084), r8([0, -0.43, 0], 0.059)]),
      shorts: s8([Z(new Eb(0.09, 0.088, 0.27, 10), X, [0, -0.125, 0]), r8([0, 0, 0], 0.09)]),
      shin: s8([Z(new Eb(0.057, 0.04, l8, 9), X, [0, -0.21, 0]), r8([-0.012, -0.12, 0], 0.052, X, [1, 1.7, 1], 8)]),
      shoe: s8([
        Z(new rd(0.042, 0.13, 3, 8), X, [0.045, -0.018, 0], [0, 0, Math.PI / 2], [0.85, 1, 1]),
        Z(new t8(0.225, 0.018, 0.082), `#e8e8e8`, [0.045, -0.055, 0]),
        r8([-0.01, 0.012, 0], 0.045),
      ]),
      uarm: s8([Z(new Eb(0.05, 0.042, d8, 9), X, [0, -0.1425, 0]), r8([0, 0, 0], 0.052), r8([0, -0.285, 0], 0.042)]),
      farm: Z(new Eb(0.04, 0.03, f8, 8), X, [0, -0.125, 0]),
      hand: s8([r8([0.005, -0.25 - 0.035, 0], 0.034, X, [0.9, 1.35, 0.55], 8), r8([0.026, -0.27, 0], 0.013, X, [1, 1.7, 1], 6)]),
      beanie: s8([
        Z(new Tb(0.115, 14, 8, 0, n8, 0, 1.62), X, [-0.012, 0.128, 0], [0, 0, 0.12]),
        Z(new e8(0.107, 0.019, 6, 18), `#dcdcdc`, [-0.01, 0.14, 0], [Math.PI / 2, 0.12, 0], [1, 0.95, 1]),
        r8([-0.02, 0.255, 0], 0.032, `#f2f2f2`),
      ]),
      cap: s8([
        Z(new Tb(0.112, 14, 7, 0, n8, 0, 1.55), X, [-0.01, 0.13, 0]),
        Z(new Eb(0.085, 0.085, 0.012, 14, 1, !1, 0, Math.PI), `#e0e0e0`, [0.07, 0.14, 0], [0, 0, -0.12], [1.15, 1, 0.95]),
      ]),
      sunhat: s8([
        Z(new Eb(0.2, 0.2, 0.01, 20), X, [-0.005, 0.15, 0], [0, 0, -0.05]),
        Z(new Tb(0.112, 14, 7, 0, n8, 0, 1.5), X, [-0.01, 0.145, 0]),
        Z(new e8(0.108, 0.01, 5, 18), `#7a5a48`, [-0.008, 0.165, 0], [Math.PI / 2, 0, 0]),
      ]),
      helmet: s8([
        Z(new Tb(0.13, 16, 8, 0, n8, 0, 1.6), X, [-0.012, 0.128, 0], [0, 0, -0.05], [1.12, 0.9, 0.95]),
        ...[-1, 0, 1].map((e) => Z(new t8(0.18, 0.012, 0.018), `#777`, [-0.012, 0.236 - Math.abs(e) * 0.012, e * 0.045], [e * 0.3, 0, -0.05])),
      ]),
      fire: s8([
        Z(new Tb(0.128, 16, 8, 0, n8, 0, 1.6), X, [-0.012, 0.135, 0]),
        Z(new Eb(0.17, 0.18, 0.014, 18), X, [-0.035, 0.135, 0], [0, 0, 0.13], [1.25, 1, 0.95]),
        Z(new t8(0.02, 0.22, 0.018), X, [0, 0.24, 0], [0, 0, 1.5]),
        Z(new t8(0.012, 0.075, 0.06), `#ffe08a`, [0.118, 0.19, 0], [0, 0, 0.2]),
      ]),
      phones: s8([
        Z(new e8(0.108, 0.01, 6, 16, Math.PI), X, [-0.01, 0.11, 0], [0, Math.PI / 2, 0]),
        r8([-0.01, 0.095, 0.098], 0.034, `#bbb`, [1, 1.1, 0.5], 8),
        r8([-0.01, 0.095, -0.098], 0.034, `#bbb`, [1, 1.1, 0.5], 8),
      ]),
      glasses: s8(
        [1, -1].flatMap((e) => [
          Z(new e8(0.02, 0.0035, 5, 12), X, [0.105, 0.112, 0.035 * e], [0, Math.PI / 2, 0]),
          a8([0.1, 0.115, 0.056 * e], [0, 0.115, 0.09 * e], 0.003, X, 0.003, 4),
        ]),
      ),
      pack: s8([
        Z(new rd(0.095, 0.16, 4, 10), X, [-0.175, 0.24, 0], [0, 0, 0], [0.75, 1, 1.2]),
        Z(new t8(0.05, 0.13, 0.17), `#d2d2d2`, [-0.245, 0.18, 0]),
        ...[1, -1].flatMap((e) => [
          a8([0.1, 0.4, 0.1 * e], [0.115, 0.16, 0.11 * e], 0.013, `#9a9a9a`, 0.013, 5),
          a8([-0.1, 0.47, 0.1 * e], [0.1, 0.4, 0.1 * e], 0.013, `#9a9a9a`, 0.013, 5),
        ]),
      ]),
      satchel: s8([
        Z(new t8(0.24, 0.2, 0.07), X, [0, -0.06, 0.235]),
        Z(new t8(0.25, 0.09, 0.075), `#d5d5d5`, [0, 0, 0.237]),
        a8([0.03, 0.03, 0.2], [0.06, 0.42, -0.09], 0.011, `#a5a5a5`, 0.011, 5),
        a8([-0.03, 0.03, 0.2], [-0.08, 0.44, -0.09], 0.011, `#a5a5a5`, 0.011, 5),
      ]),
      scarf: s8([
        Z(new e8(0.07, 0.032, 7, 16), X, [0.01, 0.52, 0], [Math.PI / 2, 0, 0.1], [1, 1.1, 1]),
        Z(new t8(0.03, 0.24, 0.07), `#e9e9e9`, [0.135, 0.38, 0.04], [0.06, 0, -0.05]),
      ]),
      tote: s8([
        Z(new t8(0.24, 0.26, 0.06), X, [0.02, -0.49, 0]),
        a8([-0.05, -0.37, 0], [0, -0.28, 0], 0.007, `#bbb`, 0.007, 4),
        a8([0.08, -0.37, 0], [0, -0.28, 0], 0.007, `#bbb`, 0.007, 4),
      ]),
      cup: s8([
        Z(new Eb(0.034, 0.026, 0.1, 10), X, [0.05, -0.295, 0], [0, 0, -Math.PI / 2]),
        Z(new Eb(0.037, 0.037, 0.014, 10), `#5a4334`, [0.102, -0.295, 0], [0, 0, -Math.PI / 2]),
      ]),
      phone: Z(new t8(0.012, 0.13, 0.065), `#22262c`, [0.03, -0.32, 0], [0, 0, 0.25]),
      bands: s8([
        Z(new e8(0.143, 0.02, 5, 18), `#e9e23a`, [0, 0.24, 0], [Math.PI / 2, 0, 0], [1, 1.4, 0.9]),
        Z(new e8(0.2, 0.02, 5, 18), `#e9e23a`, [0, -0.4, 0], [Math.PI / 2, 0, 0], [1, 1.36, 0.9]),
      ]),
      ...Object.fromEntries(Object.entries(PROPS).map(([k, f]) => [k, small(f)])),
    };
  },
  g8 = [`#f0c8a8`, `#e3b08a`, `#c98f68`, `#a56c47`, `#7c4e33`, `#583625`],
  _8 = [`#2a1d16`, `#3f2a1d`, `#5a3a24`, `#8a5a32`, `#c9a063`, `#a2452a`, `#1b1614`, `#a9a6a1`, `#dcd9d3`],
  v8 = [`#f1efe9`, `#2a2623`, `#6b4630`, `#3d5272`, `#b7b2a8`, `#8c3030`],
  y8 = [`#2f3d52`, `#7a3b2e`, `#3f5a4a`, `#c9a24a`, `#25282d`, `#8a7a66`, `#5b4a78`, `#b7472f`];
function b8(e, t = 104) {
  let n = new hf({ vertexColors: !0, roughness: 0.82 }),
    r =
      ((n.onBeforeCompile = (e) => {
        // cool greys and whites keep their own colour: metal, rubber, eyes
        e.vertexShader = e.vertexShader.replace(
          `#include <color_vertex>`,
          `#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\nif(color.b>color.r*1.03)vColor.rgb=color.rgb;\n#endif`,
        );
      }),
      h8()),
    i = ((Cb = !0), h8()),
    a = t + 80,
    o = new Set([`thigh`, `shorts`, `shin`, `shoe`, `uarm`, `farm`, `hand`]),
    s = {},
    c = {},
    l = new Set([`glasses`, `phone`, `cup`, `bands`]);
  let propMat = carPaint({ roughness: 0.7, metalness: 0.05 });
  for (let t in r) {
    let mt = PROPS[t] ? propMat : n;
    let u = new El(r[t], mt, a * (o.has(t) ? 2 : 1));
    ((u.castShadow = !l.has(t)),
      (u.receiveShadow = !0),
      (u.frustumCulled = !1),
      u.setColorAt(0, new V(X)),
      (u.count = 0),
      e.add(u),
      (s[t] = u),
      (u.name = `ppl:` + t));
    let d = new El(i[t], mt, u.instanceMatrix.count);
    ((d.castShadow = !1), (d.receiveShadow = !0), (d.frustumCulled = !1), d.setColorAt(0, new V(X)), (d.count = 0), e.add(d), (c[t] = d));
  }
  Cb = !1;
  let u = s,
    d = new Map(),
    f = (e) => {
      if (e.isColor) return e;
      let t = d.get(e);
      return (t || d.set(e, (t = new V(e))), t);
    },
    p = (e, t, n) => {
      let r = u[e];
      r.count >= r.instanceMatrix.count || (r.setMatrixAt(r.count, t), r.setColorAt(r.count++, f(n)));
    },
    m = { coats: [`#888`], pants: [`#444`], bareArms: 0, bareLegs: 0, hats: 0 },
    h = !1,
    g = !1,
    _ = (e, t) => {
      let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
      return n - Math.floor(n);
    },
    v = (e, t) => e[Math.min(e.length - 1, (t * e.length) | 0)],
    y = (e) => {
      let t = (e.i ?? 0) + (e.seed || 0),
        n = (e) => _(t + 1, e),
        r = (e.look = {}),
        i = (e.fem = n(1) < 0.5),
        a = !e.kid && n(2) < 0.16,
        o = e.job;
      ((r.skin = v(g8, n(3))),
        (r.hc = v(a ? [`#a9a6a1`, `#dcd9d3`, `#8c8883`] : _8.slice(0, 7), n(4))),
        (r.shoe = v(v8, n(5))),
        (r.coat = v(m.coats, n(6))),
        (r.pants = v(m.pants, n(7))),
        (r.ac = v(y8, n(8))),
        (r.a2 = v(y8, n(9))),
        (r.wide = (i ? 0.9 : 1) + (n(10) - 0.4) * 0.3 + (h ? 0.09 : 0)),
        (r.deep = r.wide + (n(11) < 0.22 ? 0.2 * n(12) : 0)),
        (r.leg = r.wide * 0.98),
        (r.arm = (i ? 0.86 : 1) * (h ? 1.14 : 1)),
        (r.hair = i
          ? v([`long`, `bob`, `bun`, `pony`, `curly`, `long`], n(13))
          : v([`short`, `short`, `curly`, `beard`, `short`, `bun`], n(13) * (a ? 0.6 : 1))),
        (r.beard = !i && !e.kid && n(14) < 0.3),
        (r.torso = o
          ? `jacket`
          : r.deep > 1.16
            ? `broad`
            : h
              ? n(15) < 0.45
                ? `coat`
                : n(15) < 0.6
                  ? `hoodie`
                  : `jacket`
              : n(15) < 0.3
                ? `hoodie`
                : i
                  ? n(15) < 0.8
                    ? `fitted`
                    : `coat`
                  : n(15) < 0.75
                    ? `jacket`
                    : `fitted`),
        g && r.torso != `broad` && (r.torso = i ? `fitted` : `jacket`),
        (r.bareA = n(16) < m.bareArms),
        (r.bareL = n(17) < m.bareLegs),
        (r.skirt = i && !h && !o && r.torso != `coat` && n(18) < (g ? 0.4 : 0.2)),
        (r.hat = n(19) < m.hats ? (h ? `beanie` : g && i && n(20) < 0.6 ? `sunhat` : `cap`) : null),
        (r.hatc = v(y8, n(21))),
        (r.acc = []),
        n(22) < 0.24 ? r.acc.push(`pack`) : n(22) < 0.4 && r.acc.push(`satchel`),
        ((h && n(23) < 0.7) || (!g && n(23) < 0.18)) && r.acc.push(`scarf`),
        !h && n(24) < 0.12 && r.acc.push(`phones`),
        (a || n(25) < 0.2) && r.acc.push(`glasses`),
        (r.held = e.dog >= 0 ? null : n(26) < 0.13 ? `cup` : n(26) < 0.25 ? `phone` : n(26) < 0.4 ? `tote` : null),
        (r.sway = 0.8 + n(27) * 0.5),
        (r.bounce = 0.85 + n(28) * 0.4),
        (r.hunch = a ? 0.13 : n(29) * 0.05),
        (r.gloves = h ? v(y8, n(30)) : null),
        o == `run` &&
          ((r.torso = i ? `fitted` : `jacket`),
          (r.coat = v([`#e4573d`, `#2f9bd0`, `#d7e04a`, `#f28fb1`, `#38b48b`, `#f5f5f0`], n(6))),
          (r.pants = v([`#1f2430`, `#2c3a52`, `#33333a`], n(7))),
          (r.shoe = v([`#ff6b3d`, `#d7f04a`, `#4fc3f7`, `#f5f5f5`], n(5))),
          (r.acc = n(24) < 0.4 ? [`phones`] : []),
          (r.held = null),
          (r.bareA = !h && n(16) < 0.8),
          (r.bareL = !h),
          (r.skirt = !1),
          (r.hat = h ? `beanie` : n(19) < 0.3 ? `cap` : null),
          (r.hair = i ? `pony` : r.hair),
          (r.deep = r.wide = i ? 0.88 : 0.96)),
        o == `bike` &&
          ((r.hat = `helmet`),
          (r.hatc = v([`#f2f2ee`, `#e4573d`, `#2b2f35`, `#2f9bd0`, `#e8c33a`], n(21))),
          (r.held = null),
          (r.skirt = !1),
          r.torso == `coat` && (r.torso = `jacket`),
          r.hair == `curly` || r.hair == `bun`) &&
          (r.hair = `short`),
        o == `push` && ((r.held = null), (r.acc = [n(31) < 0.62 ? `stroller` : `twin`]), (r.bareL = !1)),
        e.pram && ((r.held = null), (r.acc = [`jogger`])),
        e.ride == `kick` &&
          ((r.held = null), (r.acc = [`kick`]), (r.skirt = !1), (r.hat = `helmet`), (r.hair = r.hair == `curly` || r.hair == `bun` ? `short` : r.hair)),
        o == `board` && ((r.held = null), (r.acc = [`board`]), (r.skirt = !1), (r.torso = `hoodie`), n(31) < 0.5 && ((r.hat = `helmet`), (r.hair = `short`))),
        o == `chair` && ((r.held = null), (r.acc = [`chair`]), (r.skirt = !1), r.torso == `coat` && (r.torso = `jacket`)),
        o == `cane` && ((r.held = `cane`), (r.hc = `#d3d0ca`), (r.hunch = 0.17), (r.skirt = !1)),
        o == `case` && ((r.held = `case`), (r.a3 = v(y8, n(31)))),
        e.kind == `courier` && ((r.acc = [`cube`]), (r.ac = v([`#e4573d`, `#2f9b6a`, `#2f7fd0`, `#f0a02c`], n(31)))),
        (e.kind == `escooter` || e.kind == `board`) && n(31) < 0.45 && (r.hat = null),
        e.act && (r.skirt = !1),
        e.act == `photo` && (r.held = `phone`),
        o == `fire` &&
          ((r.torso = `coat`),
          (r.coat = `#b79a63`),
          (r.pants = `#b79a63`),
          (r.shoe = `#1d1c1b`),
          (r.hat = `fire`),
          (r.hatc = e.i % 3 ? `#22201e` : `#b3281e`),
          (r.acc = [`bands`]),
          (r.held = null),
          (r.bareA = r.bareL = r.skirt = !1),
          (r.gloves = `#4a4034`),
          (r.wide = 1.08),
          (r.deep = 1.08),
          (r.hair = `short`)),
        o == `skate` && ((r.held = null), (r.skirt = !1)),
        (r.th = r.pants),
        (r.sh = r.bareL || r.skirt ? r.skin : r.pants));
    },
    b = oa,
    x = new b(),
    S = new b(),
    C = new b(),
    w = new b(),
    T = new b(),
    E = new b(),
    D = new ga(),
    O = new pi(),
    k = new B(),
    A = new B(),
    j = (e, t, n, r, i, a, o, s = 1, c = 1, l = 1) => e.compose(k.set(t, n, r), O.setFromEuler(D.set(i, a, o, `YXZ`)), A.set(s, c, l)),
    M = 0,
    ee = 0,
    te = 0,
    ne = -1e9,
    re = 0,
    N = (e) => {
      let t = e.x - M,
        n = e.z - ee;
      if (t * Math.cos(te) + n * Math.sin(te) < ne) return;
      let r = e.look;
      if (!r) return;
      let i = t * t + n * n > 1500,
        a = e.ph || 0,
        ride = e.ride || (e.act == `sit` ? `sit` : null),
        o = ride ? 0 : e.job == `bike` ? 1 : Math.min(1.15, (e.amp ?? 0.5) * 2),
        l = e.job == `run` ? o : 0,
        d = e.job == `bike` && !ride,
        turn = ride == `board` ? 1.2 : 0,
        roll = 0,
        grip = null,
        f = 1 - Math.min(1, o);
      u = i ? c : s;
      let m = (l ? 0.42 + 0.22 * l : 0.42 * r.sway) * o,
        h = [0, 0],
        g = [0, 0],
        _ = [0, 0],
        v = p8,
        y = 0,
        b = r.hunch + l * 0.16 + (d ? 0.5 : 0);
      if (d) {
        ((y = -0.17), (v = 0.99));
        for (let e of [0, 1]) {
          let t = a + e * Math.PI,
            n = 0.02 + Math.cos(t) * 0.165 - y,
            r = 0.3 + Math.sin(t) * 0.165 + 0.1 - v,
            i = Math.acos(Math.min(0.845, Math.hypot(n, r)) / 0.85);
          ((h[e] = Math.atan2(n, -r) + i), (g[e] = 2 * i), (_[e] = 0.1));
        }
      } else if (ride) {
        let w = Math.sin(a),
          mv = Math.min(1, (e.v || 0) / 1.2);
        if (ride == `kick`) {
          let push = Math.min(1, (e.m || 0) * 1.2);
          ((v = 1.02),
            (y = -0.03),
            (b = 0.12 + push * 0.12),
            (h = [0.12, -0.1 + w * 0.55 * push]),
            (g = [0.2, 0.15 + push * Math.max(0, Math.cos(a)) * 0.7]),
            (grip = [0.24, 1.02]));
        } else if (ride == `escooter`) ((v = 1.11), (y = -0.1), (b = 0.05), (h = [0.24, -0.14]), (g = [0.12, 0.12]), (grip = [0.36, 1.13]));
        else if (ride == `moped`) ((v = 0.9), (y = -0.3), (b = 0.08), (h = [1.3, 1.3]), (g = [1.05, 1.05]), (grip = [0.22, 1.08]));
        else if (ride == `chair`) ((v = 0.57), (y = -0.1), (b = 0.06 + Math.max(0, w) * 0.1 * mv), (h = [1.5, 1.5]), (g = [1.25, 1.25]));
        else if (ride == `sit`) ((v = 0.55), (y = -0.02), (b = -0.06 + r.hunch), (h = [1.47, 1.4]), (g = [1.42, 1.5 + 0.12 * Math.sin((e.i || 0) * 3)]));
        else ((v = 0.96), (roll = 0.27), (h = [0.2, 0.2]), (g = [0.4, 0.4]), (b = 0.2));
        _ = [g[0] - h[0], g[1] - h[1]];
      } else {
        let e = 0;
        for (let t of [0, 1]) {
          let n = a + t * Math.PI,
            r = Math.cos(n);
          h[t] = Math.sin(n) * m + l * 0.12 + f * (t ? 0.02 : -0.02);
          let i = Math.max(0, r + 0.25) / 1.25;
          ((g[t] = 0.06 + f * 0.02 + (l ? 1.25 * l : 0.82 * o) * i * i + (l ? 0.25 * l * Math.max(0, -r) : 0.14 * o * Math.max(0, -Math.sin(+n + 0.6)))),
            (_[t] = -(h[t] - g[t]) * (r > 0 ? 0.45 : 0.85)),
            (e = Math.max(e, c8 * Math.cos(h[t]) + l8 * Math.cos(h[t] - g[t]))));
        }
        v = e + u8 + (l ? Math.abs(Math.sin(a)) * 0.05 * l : 0);
      }
      let D = e.job == `bike` ? 1 : e.s,
        O = Math.sin(a) * 0.13 * o * !d,
        k = (d ? e.lean || 0 : Math.cos(a) * 0.022 * o) + f * Math.sin(re * 0.5 + (e.i || 0)) * 0.018,
        A = e.y ?? e.ly ?? _2(e.x, e.z);
      if ((j(x, e.x, A, e.z, 0, -e.h, 0, D, D, D), (d || e.job == `bike`) && (j(E, 0, 0, 0, k, 0, e.pitch || 0), x.multiply(E)), !e.guide)) {
        for (let t of r.acc) PROPS[t] && t != `cube` && p(t, x, r.ac);
        (r.held == `case` && p(`case`, x, r.a3), turn && x.multiply(j(E, 0, 0, 0, 0, turn, 0)));
        (C.copy(x).multiply(j(E, y, v, 0, d ? 0 : k, -O, -b)),
          S.copy(C).multiply(j(E, 0, 0, 0, 0, 0, 0, r.deep * (1 + f * Math.sin(re * 1.7 + (e.i || 0)) * 0.012), 1, r.wide)),
          p(r.torso, S, r.coat));
        for (let e of r.acc)
          (e == `pack` || e == `satchel` || e == `scarf` || e == `bands` || e == `cube`) && p(e, S, e == `scarf` ? r.a2 : e == `bands` ? X : r.ac);
        r.skirt && (w.copy(x).multiply(j(E, y, v, 0, 0, 0, (h[0] + h[1]) * 0.3, 1, 1, 1)), p(`skirt`, w, r.a2));
        let t = e.job == `bike` ? 0 : e.act == `photo` ? 0.02 : r.held == `phone` ? -0.42 : (e.nod || 0) * 0.1,
          n = turn + (e.gaze || 0) + f * Math.sin(re * 0.37 + (e.i || 0) * 2.1) * 0.5;
        if (
          (w.copy(C).multiply(j(E, 0, 0.575, 0, 0, -n + O, b * 0.85 + t)),
          e.kid && w.multiply(j(E, 0, 0, 0, 0, 0, 0, 1.18, 1.18, 1.18)),
          p(`head`, w, r.skin),
          (r.hat == `fire` && i) || p(r.hat && r.hair == `curly` ? `short` : r.hair, w, r.hc),
          r.beard && r.hair != `beard` && !i && p(`beard`, w, r.hc),
          r.hat && p(r.hat, w, r.hatc),
          !i)
        )
          for (let e of r.acc) (e == `phones` || e == `glasses`) && p(e, w, e == `glasses` ? `#2b2623` : r.a2);
      }
      for (let t of [0, 1]) {
        let n = t ? -1 : 1;
        if (
          (w.copy(x).multiply(j(E, y, v, 0.078 * n * r.leg, -roll * n, 0, h[t], r.leg, 1, r.leg)),
          e.guide
            ? p(`thigh`, w, e.legc)
            : r.bareL && !r.skirt
              ? (p(`thigh`, w, r.skin), T.copy(w).multiply(j(E, 0, 0, 0, 0, 0, 0, 1.04, 1, 1.04)), p(`shorts`, T, r.pants))
              : p(`thigh`, w, r.skirt ? r.skin : r.pants),
          T.copy(w).multiply(j(E, 0, -0.43, 0, 0, 0, -g[t])),
          p(`shin`, T, e.guide ? e.legc : r.sh),
          T.multiply(j(E, 0, -0.42, 0, 0, 0, _[t])),
          p(`shoe`, T, e.guide ? `#2a2420` : r.shoe),
          e.guide)
        )
          continue;
        let s = -Math.sin(a + t * Math.PI) * (l ? 0.75 * l : 0.5 * o) + 0.03,
          c = l ? 1.55 : 0.2 + 0.22 * o * Math.max(0, s),
          u = 0.1 + r.deep * 0.04;
        if (d) {
          let e = Math.sin(b) * m8,
            t = Math.cos(b) * m8,
            n = y + e,
            r = v + t,
            i = 0.13 - n + 0,
            a = 1.09 - r,
            o = Math.acos(Math.min(0.5249999999999999, Math.hypot(i, a)) / 0.5349999999999999);
          ((s = Math.atan2(i, -a) - o * 0.9), (c = 1.8 * o), (u = 0.16));
        } else if (grip) {
          let e = y + Math.sin(b) * m8,
            t = v + Math.cos(b) * m8,
            n = grip[0] - e,
            r = grip[1] - t,
            i = Math.acos(Math.min(0.53, Math.hypot(n, r)) / 0.535);
          ((s = Math.atan2(n, -r) - i * 0.9), (c = 1.8 * i), (u = 0.12));
        } else if (ride == `chair`) ((s = 0.05 + Math.sin(a) * 0.45 * (e.m || 0)), (c = 0.75), (u = 0.22));
        else if (ride == `board`) ((s = 0.1 + 0.1 * n), (c = 0.3), (u = 0.55));
        else if (e.act == `photo`) ((s = 1.25 - t * 0.12), (c = 0.62), (u = -0.16));
        else if (e.act == `wave` && t) ((s = 2.75 + 0.12 * Math.sin(re * 5)), (c = 0.35), (u = 0.25 + 0.2 * Math.sin(re * 5)));
        else if (e.act == `talk` && !r.held) {
          let q = Math.max(0, Math.sin(re * 0.45 + (e.i || 0) * 2.4 + t * 0.9));
          ((s = 0.05 + q * (0.5 + 0.22 * Math.sin(re * 3.1 + t))), (c = 0.2 + q * (1.25 + 0.3 * Math.sin(re * 2.3 + t * 2))), (u = 0.12 + q * 0.12));
        } else if (ride == `sit` && !(r.held == `phone` && !t) && !(r.held == `cup` && !t)) ((s = 0.5), (c = 0.75), (u = 0.05));
        else
          r.held == `cane` && !t
            ? ((s = 0.2 + s * 0.3), (c = 0.08))
            : r.held == `case` && t
              ? ((s = -0.42), (c = 0.12), (u = 0.12))
              : r.held == `phone` && !t
                ? ((s = 0.62), (c = 1.5))
                : r.held == `cup` && !t
                  ? ((s = 0.25 + s * 0.2), (c = 1.45))
                  : r.held == `tote` && t
                    ? ((s *= 0.35), (c = 0.1))
                    : e.job == `push` || e.pram
                      ? ((s = 0.5 + s * 0.05), (c = 0.62))
                      : e.dog >= 0 && !t
                        ? ((s = 0.3 + s * 0.25), (c = 0.55))
                        : e.hold && e.hold == n && ((s = 0.15), (c = 0.1), (u = 0.42));
        (w.copy(C).multiply(j(E, 0, 0.43999999999999995, 0.185 * n * r.wide, -u * n, 0, s + b, r.arm, 1, r.arm)),
          p(`uarm`, w, r.coat),
          w.multiply(j(E, 0, -0.285, 0, u * n * 0.6, 0, c)),
          p(`farm`, w, r.bareA ? r.skin : r.coat),
          i ||
            (p(`hand`, w, r.gloves || r.skin),
            r.held && (r.held == `tote`) == !!t && r.held != `case` && p(r.held, w, r.held == `cup` ? `#f4f1ea` : r.held == `tote` ? r.ac : X)));
      }
    },
    ie = W.statues.find((e) => /Washington/.test(e.n)),
    ae = x6.filter((e) => {
      if (e.k & 2048) return !1;
      if (e.x || e.a >= W.nCore) return !0;
      let [t, n] = tb(e.a),
        [r, i] = tb(e.b);
      if (ie) {
        let [e, a] = E2(ie.x, ie.z, t, n, r, i);
        if (Math.hypot(e - ie.x, a - ie.z) < 2.4) return !1;
      }
      let a = Math.max(2, Math.ceil(e.l)),
        o = 0;
      for (let e = 0; e <= a; e++) E4(t + ((r - t) * e) / a, n + ((i - n) * e) / a) == 4 && o++;
      return o <= 1 || o / a < 0.12;
    }),
    oe = new Map();
  for (let e of ae) (nb(oe, e.a, e), nb(oe, e.b, e));
  let se = ae.filter((e) => !e.x && e.l > 3 && !(e.k & 1024)),
    seB = bucket(se),
    P = bucket(se.filter((e) => (e.k & 12) == 12 || (e.a >= W.nCore && e.l > 12))),
    F = [...Array(t)].map((e, t) => {
      let n =
          t % 10 == 3
            ? `run`
            : t % 13 == 5
              ? `push`
              : t % 26 == 9
                ? `kick`
                : t % 26 == 21
                  ? `board`
                  : t % 52 == 14
                    ? `chair`
                    : t % 26 == 1
                      ? `cane`
                      : t % 13 == 11
                        ? `case`
                        : null,
        r = t % 6 == 4 && t > 0 && t % 26 != 4 ? t - 1 : -1;
      return {
        i: t,
        job: r >= 0 ? null : n,
        mate: r,
        kid: r >= 0 && t % 18 == 4,
        pram: t % 40 == 13,
        ride: r >= 0 ? (t % 36 == 22 ? `kick` : null) : n == `kick` || n == `board` || n == `chair` ? n : null,
        v:
          n == `run`
            ? 2.6 + Math.random() * 0.8
            : n == `board`
              ? 3.3
              : n == `kick`
                ? 2.4
                : n == `cane`
                  ? 0.75
                  : n == `chair`
                    ? 1.3
                    : 1.05 + Math.random() * 0.45,
        s: 0.91 + Math.random() * 0.16,
        o: Math.random() - 0.5,
        ph: Math.random() * 6,
        dog: t % 8 == 0 && !n ? ((t / 8) % 4) | 0 : -1,
        e: null,
        sp: 0,
        lat: 0,
        lv: 0,
        side: 0,
        amp: 0,
        m: 0,
      };
    });
  for (let e of F)
    if ((e.kid && (e.s = 0.66 + Math.random() * 0.1), e.job == `kick` && (e.s = 0.82), e.mate >= 0)) {
      e.dog = -1;
      let t = F[e.mate];
      ((t.job = t.job == `run` ? null : t.job),
        t.ride && (t.ride = t.job = null),
        (t.job && t.job != `kick`) || (t.v = 1.1 + Math.random() * 0.2),
        e.ride && ((e.kid = !0), (e.s = 0.7)),
        e.kid && !e.ride && (e.hold = -1));
    }
  let ce = (e, t, n) => {
      let r = e.job == `run` || e.job == `board` ? P : seB;
      for (let i = 0; i < 25; i++) {
        let i = pick(r, t, 150);
        if (!i) break;
        let [a, o] = tb(i.a),
          s = Math.hypot(a - t.x, o - t.z);
        if (!(s > 150 || s < (n ? 6 : 60))) {
          ((e.e = i), (e.from = i.a), (e.t = Math.random() * i.l), (e.x = void 0), (e.w = 0), (e.nx = null));
          return;
        }
      }
      e.e = null;
    },
    le = [],
    ue = (e, t) => Math.atan2(Math.sin(t - e), Math.cos(t - e)),
    de = (e, t, n) => {
      let r = e.look,
        i = e.job == `run`;
      ((e.ph += ((t * n) / e.s) * (e.ride ? 1.5 : i ? 2.5 : 4.5 / r.sway)),
        (e.m += (Math.min(1, t / (i ? 2.4 : 0.95)) - e.m) * Math.min(1, n * 5)),
        (e.amp = e.m * 0.5));
    },
    fe = (e, t) => tb(e.a == t ? e.b : e.a),
    pe = (e, t, n, r, i) => {
      let a = t - e.x,
        o = n - e.z,
        s = Math.hypot(a, o),
        c = r * Math.min(1, s / 0.8);
      s < 0.22 && (c = 0);
      let l = s > 0.15 ? ue(e.h, Math.atan2(o, a)) : 0,
        u = e.job == `run` ? 3.4 : 2.8;
      return (
        (e.hv = (e.hv || 0) + (Math.max(-u, Math.min(u, l * 4.2)) - (e.hv || 0)) * Math.min(1, i * 9)),
        (c > 0.05 || Math.abs(l) > 0.5) && (e.h += e.hv * i),
        (c *= Math.max(0.12, Math.cos(Math.min(1.5, Math.abs(l))))),
        (e.sp += (c - e.sp) * Math.min(1, i * 3.2)),
        (e.x += Math.cos(e.h) * e.sp * i),
        (e.z += Math.sin(e.h) * e.sp * i),
        (e.gaze = Math.max(-0.6, Math.min(0.6, (e.gaze || 0) + (l * 0.6 - (e.gaze || 0)) * Math.min(1, i * 4)))),
        s
      );
    },
    me = null;
  return {
    ps: F,
    extra: le,
    dress: y,
    riders: [],
    onStep(e) {
      me = e;
    },
    season(e, t) {
      ((m = e),
        (h = !!e.bare),
        (g = t == `summer`),
        F.forEach(y),
        le.forEach((e) => (e.guide ? (e.look = { leg: 1, hunch: 0, sway: 1, acc: [] }) : y(e))),
        this.riders.forEach(y));
    },
    tick(e, t, n, r, i = [], a = !0) {
      ((re = n), (M = t.x), (ee = t.z), (te = t.h), (ne = a ? -1e9 : -12));
      for (let e in s) s[e].count = c[e].count = 0;
      let o = Math.abs(t.v || 0);
      for (let n of F) {
        if (n.mate >= 0 || ((!n.e || (n.x !== void 0 && Math.hypot(n.x - t.x, n.z - t.z) > 165)) && (ce(n, t, r), !n.e))) continue;
        let a = !1;
        for (let t = 0; t < 6; t++) {
          let t = tb(n.from),
            r = fe(n.e, n.from),
            o = n.e.l,
            s = (r[0] - t[0]) / o,
            c = (r[1] - t[1]) / o;
          n.x === void 0 &&
            ((n.x = t[0] + s * n.t - c * n.o),
            (n.z = t[1] + c * n.t + s * n.o),
            (n.h = Math.atan2(c, s)),
            (n.lat = n.o),
            (n.lv = 0),
            (n.sp = n.v),
            (n.m = 1),
            (n.placed = 1),
            (n.ly = _2(n.x, n.z, startY(n.e))));
          let l = t[0] + s * Math.min(n.t, o) - c * n.lat,
            u = t[1] + c * Math.min(n.t, o) + s * n.lat,
            d = Math.hypot(l - n.x, u - n.z),
            f = n.job == `run` ? 2.2 : 1.5;
          if (((n.cx = l), (n.cz = u), (n.dx_ = s), (n.dz_ = c), d >= f)) break;
          if (n.t < o) {
            n.t = Math.min(o, n.t + f - d + 0.02);
            continue;
          }
          let p = n.e.a == n.from ? n.e.b : n.e.a;
          if (!n.nx) {
            let e = n.e,
              i = (oe.get(p) || []).filter((t) => t !== e && !(t.k & 1024)),
              a = -1;
            for (let o of i) {
              let i = fe(o, p),
                s = ((r[0] - t[0]) * (i[0] - r[0]) + (r[1] - t[1]) * (i[1] - r[1])) / (e.l * o.l),
                c = (o.x && e.x ? 9 : o.x ? 0.9 : 1.4) * (1.25 + s) * Math.random();
              c > a && ((a = c), (n.nx = o));
            }
            ((n.nx ||= e), (n.w = 0));
          }
          let m = n.nx,
            h = !0;
          if (m.x && !n.e.x) {
            m.sig && (h = cb(m.ax) && sb % 13.5 < 6);
            for (let e of i) h && e.e && e.v > 1 && nearLevel(e, n) && Math.hypot(e.x - m.mx, e.z - m.mz) < 11 && (h = !1);
            n.w > 45 && (h = !0);
          }
          if (!h) {
            ((n.w += e), (a = !0));
            break;
          }
          ((n.e = m), (n.from = p), (n.t = 0), (n.nx = null));
        }
        let s = n.dx_,
          c = n.dz_,
          l = (n.e.k & 12) == 4 ? 1.15 : Math.max(1, Math.min(2.3, (n.e.w || 3) / 2 - 0.35)),
          u = n.lat + 0,
          d = n.o * Math.min(2, l * 1.3),
          f = 1,
          p = !1,
          m = (e, t, r, i) => {
            let a = e - n.x,
              o = t - n.z,
              f = a * s + o * c;
            if (f < -1 || f > i) return;
            let m = (e - n.cx) * -c + (t - n.cz) * s + n.lat;
            Math.abs(m - d) >= r ||
              ((n.side && n.sideOf === r) ||
                ((n.side = u >= m ? 1 : -1),
                Math.abs(m + n.side * r) > l + 0.2 && Math.abs(m - n.side * r) < Math.abs(m + n.side * r) && (n.side *= -1),
                (n.sideOf = r)),
              (d = m + n.side * r),
              (p = !0));
          };
        if ((nearLevel(t, n) && m(t.x, t.z, o > 2 ? 1.55 : 1.3, o > 2 ? 9 : 6), !p))
          for (let e of F) {
            if (e === n || e.x === void 0 || e.mate == n.i || !nearLevel(e, n)) continue;
            let t = e.x - n.x,
              r = e.z - n.z;
            if (!(t * t + r * r > 20)) {
              if (Math.cos(e.h - n.h) > 0.3 && e.sp >= n.sp - 0.15) t * s + r * c > 0 && t * t + r * r < 0.7 && (f = 0.75);
              else if ((m(e.x, e.z, 0.8, 4.2), p)) break;
            }
          }
        (p || (n.side = 0),
          (d = Math.max(-l - 0.35, Math.min(l + 0.35, d))),
          (n.lv += ((d - n.lat) * 7 - n.lv * 5.2) * e),
          (n.lat += n.lv * e),
          (n.road = n.e.x || m4(n.x, n.z) < 0));
        let h = n.x,
          g = n.z;
        if (pe(n, n.cx, n.cz, n.v * (n.e.x ? 1.3 : 1) * f * (a && n.job == `run` ? 0.8 : 1), e) > 7 && !r) {
          n.x = void 0;
          continue;
        }
        let _ = n.x - t.x,
          v = n.z - t.z,
          y = Math.hypot(_, v);
        if (y < 0.8 && y > 0.01 && nearLevel(n, t)) {
          let t = Math.min(1, e * 6) * (0.8 - y);
          ((n.x += (_ / y) * t), (n.z += (v / y) * t));
        }
        (stepY(n, n.e.k), he(n, Math.hypot(n.x - h, n.z - g) / Math.max(e, 0.001), e), N(n));
      }
      for (let n of F) {
        if (n.mate < 0) continue;
        let r = F[n.mate];
        if (!r.e || r.x === void 0) continue;
        let i = n.kid ? 0.62 : 0.78,
          a = Math.cos(r.h),
          o = Math.sin(r.h);
        ((n.x === void 0 || Math.hypot(n.x - r.x, n.z - r.z) > 5) && ((n.x = r.x - o * i), (n.z = r.z + a * i), (n.h = r.h), (n.m = 1), (n.sp = r.sp)),
          (n.e = r.e),
          (n.road = r.road));
        let s = n.x,
          c = n.z,
          l = Math.hypot(r.x - t.x, r.z - t.z) < 3.2,
          u = r.x + a * (l ? 0.25 : 0.95) - o * (l ? 0.3 : i),
          d = r.z + o * (l ? 0.25 : 0.95) + a * (l ? 0.3 : i),
          f = (u - n.x) * a + (d - n.z) * o - (l ? 0.25 : 0.95);
        (pe(n, u, d, Math.max(0, r.sp + f * 1.3), e), r.sp < 0.1 && (n.h += ue(n.h, r.h) * Math.min(1, e * 2)));
        let p = n.x - t.x,
          m = n.z - t.z,
          h = Math.hypot(p, m);
        if (h < 0.8 && h > 0.01 && nearLevel(n, t)) {
          let t = Math.min(1, e * 6) * (0.8 - h);
          ((n.x += (p / h) * t), (n.z += (m / h) * t));
        }
        ((n.ly = _2(n.x, n.z, r.ly === void 0 ? void 0 : r.ly + 0.2)), he(n, Math.hypot(n.x - s, n.z - c) / Math.max(e, 0.001), e), N(n));
      }
      for (let e of le) !e.off && Math.hypot(e.x - t.x, e.z - t.z) < 170 && (me && e.job != `skate` && ge(e), N(e));
      for (let e of this.riders) e.on && N(e);
      for (let e of [s, c])
        for (let t in e) {
          let n = e[t];
          ((n.visible = n.count > 0), n.visible && (n.instanceMatrix.needsUpdate = n.instanceColor.needsUpdate = !0));
        }
    },
  };
  function he(e, t, n) {
    (de(e, Math.min(t, 5), n), me && ge(e));
  }
  function ge(e) {
    let t = Math.floor((e.ph || 0) / Math.PI + 0.5);
    if ((e.pn === void 0 && (e.pn = t), t !== e.pn && ((e.pn = t), (e.amp || 0) > 0.08))) {
      let n = (t % 2 ? -1 : 1) * 0.085;
      me(e.x + Math.cos(e.h) * 0.2 - Math.sin(e.h) * n, e.z + Math.sin(e.h) * 0.2 + Math.cos(e.h) * n, e.h, 0.15 * e.s, 0.058);
    }
  }
}
(gv(), o3(), e2());
var x8 = nd,
  S8 = ad,
  C8 = sf,
  { part: Q, merge: w8, tube: T8 } = n,
  E8 = `#1b211f`,
  ex = () => {
    let e = [
      Q(new x8(1, 0.045, 0.03), E8, [0, 0.14, 0]),
      Q(new x8(1, 0.045, 0.03), E8, [0, 0.86, 0]),
      Q(new S8(0.03, 0.035, 1.1, 6), E8, [-0.5, 0.53, 0], [0, 0, 0], [0.5, 1, 1]),
      Q(new C8(0.05, 6, 5), E8, [-0.5, 1.1, 0], [0, 0, 0], [0.5, 1, 1]),
    ];
    for (let t = 0; t < 14; t++) {
      let n = -0.465 + t * 0.0715;
      e.push(Q(new x8(0.0075, 0.86, 0.016), E8, [n, 0.52, 0]), Q(new od(0.02, 0.08, 3, 1, !0), E8, [n, 0.985, 0], [0, 0, 0], [0.45, 1, 1]));
    }
    return w8(e);
  },
  tx = () => {
    let e = [Q(new x8(1, 0.06, 0.04), E8, [0, 0.14, 0]), Q(new x8(1, 0.06, 0.04), E8, [0, 0.86, 0]), Q(new x8(0.03, 1.1, 0.06), E8, [-0.5, 0.53, 0])];
    for (let t = 0; t < 4; t++) e.push(Q(new x8(0.012, 0.9, 0.02), E8, [-0.3 + t * 0.25, 0.5, 0]));
    return w8(e);
  },
  nx = () => {
    let e = [
      Q(new S8(0.045, 0.05, 1, 7), `#23302a`, [-0.5, 0.5, 0], [0, 0, 0], [0.45, 1, 1]),
      Q(new C8(0.06, 7, 5), `#23302a`, [-0.5, 1.02, 0], [0, 0, 0], [0.45, 1, 1]),
    ];
    for (let t = 0; t < 8; t++) {
      let n = (e) => 0.86 - 0.32 * (1 - (2 * e - 1) ** 2),
        r = t / 8,
        i = (t + 1) / 8;
      e.push(T8([r - 0.5, n(r), 0], [i - 0.5, n(i), 0], 0.017, `#4b5550`, 0.017, 4));
    }
    return w8(e);
  },
  rx = () => {
    let e = [Q(new S8(0.03, 0.03, 1, 6), `#8f979b`, [-0.5, 0.5, 0], [0, 0, 0], [0.45, 1, 1]), Q(new x8(1, 0.03, 0.03), `#8f979b`, [0, 0.98, 0])];
    for (let t = 0; t < 9; t++) for (let n of [1, -1]) e.push(Q(new x8(0.006, 1.02, 0.006), `#9aa2a6`, [-0.44 + t * 0.11, 0.5, 0], [0, 0, 0.1 * n]));
    for (let t = 0; t < 6; t++) e.push(Q(new x8(1, 0.006, 0.006), `#9aa2a6`, [0, 0.12 + t * 0.16, 0]));
    return w8(e);
  },
  ix = () => {
    let e = [
      Q(new S8(0.29, 0.24, 0.05, 14), `#232a27`, [0, 0.04, 0]),
      Q(new cf(0.31, 0.028, 6, 18), `#232a27`, [0, 0.88, 0], [Math.PI / 2, 0, 0]),
      Q(new S8(0.25, 0.21, 0.72, 12), `#3b3f44`, [0, 0.44, 0]),
      Q(new C8(0.24, 10, 6, 0, 6.29, 0, 1.5), `#d9d6cc`, [0, 0.76, 0], [0, 0, 0], [1, 0.5, 1]),
    ];
    for (let t = 0; t < 16; t++) {
      let n = (t / 16) * 6.283;
      e.push(T8([Math.cos(n) * 0.26, 0.05, Math.sin(n) * 0.26], [Math.cos(n) * 0.31, 0.88, Math.sin(n) * 0.31], 0.01, `#232a27`, 0.01, 4));
    }
    return w8(e);
  };
gv();
var ax = B,
  ox = sf,
  sx = nd,
  cx = ad,
  { part: lx, merge: ux, tube: dx } = n,
  fx = (e, t, n) => {
    let r = new Ed(e.map((e) => new z(...e))),
      i = new nf(r, { depth: t, bevelEnabled: !1 });
    return (i.rotateX(Math.PI / 2), i.translate(0, n, 0), i);
  },
  px = (e, t = `#f4f5f6`) => {
    let n = [
      lx(new cx(1.95, 1.95, 27, 18), t, [1, 0, 0], [0, 0, Math.PI / 2]),
      lx(new ox(1.95, 18, 10), t, [14.5, 0, 0], [0, 0, 0], [2.1, 1, 1]),
      lx(new cx(1.95, 0.5, 9, 16), t, [-16.6, 0.22, 0], [0, 0, -Math.PI / 2 - 0.05]),
      lx(new sx(1.1, 0.55, 2.7), `#1d242c`, [16.6, 0.85, 0], [0, 0, -0.45]),
    ];
    for (let e of [1, -1])
      (n.push(
        lx(
          fx(
            [
              [4.5, 1.5 * e],
              [-3.5, 17 * e],
              [-6, 17 * e],
              [-4.6, 6 * e],
              [-4.8, 1.5 * e],
            ],
            0.42,
            -0.7,
          ),
          `#d3d8dd`,
        ),
        lx(
          fx(
            [
              [-16, 0.6 * e],
              [-19.6, 6.4 * e],
              [-21.2, 6.4 * e],
              [-20.2, 0.6 * e],
            ],
            0.28,
            0.9,
          ),
          `#d3d8dd`,
        ),
        lx(new cx(1.15, 0.95, 4.2, 14), `#c3c9cf`, [2, -2, 5.8 * e], [0, 0, -Math.PI / 2]),
        lx(new cx(1, 1, 0.1, 14), `#23282e`, [4.12, -2, 5.8 * e], [0, 0, Math.PI / 2]),
        lx(new sx(2.6, 1, 0.2), `#c3c9cf`, [0.6, -1, 5.8 * e]),
      ),
        n.push(lx(new sx(24, 0.34, 0.06), `#39434d`, [1, 0.55, 1.93 * e])));
    let r = new Ed(
        [
          [-14.5, 1.4],
          [-19.4, 8.4],
          [-22, 8.4],
          [-20.8, 1.2],
        ].map((e) => new z(...e)),
      ),
      i = new nf(r, { depth: 0.36, bevelEnabled: !1 });
    return (i.translate(0, 0, -0.18), n.push(lx(i, e)), ux(n.map((e) => (e.computeVertexNormals(), e))));
  };
gv();
var mx = 2048,
  hx = 4,
  gx = 64 / hx,
  _x = 700;
gv();
var vx = B,
  yx = sf,
  bx = nd,
  xx = ad,
  Sx = (e, t, n, r = [1, 1, 1], i = [0, 0, 0]) => J(new yx(t, 16, 12), n, e, i, r),
  Cx = {
    kid: { f: `Girl`, m: `Boy`, scale: 0.8 },
    adult: { f: `Woman`, m: `Man`, scale: 1 },
    parent: { f: `Mom`, m: `Dad`, scale: 1 },
    older: { f: `Grandma`, m: `Grandpa`, scale: 0.97 },
  },
  wx = {
    kid: { f: [`#e2557a`, `#f7d154`, `#4b6aa8`], m: [`#2f8fce`, `#f28c2e`, `#3d4a5c`] },
    adult: { f: [`#c9483a`, `#f0e6d0`, `#2b3a55`], m: [`#2f6b57`, `#e8dcc0`, `#37404f`] },
    parent: { f: [`#6a4c8c`, `#f3e3c8`, `#33405a`], m: [`#37577d`, `#e9ddc6`, `#5a5044`] },
    older: { f: [`#8c4a66`, `#efe2cc`, `#4a4652`], m: [`#7b5b3a`, `#e7dcc4`, `#4d5148`] },
  },
  Tx = { spring: { kid: `#ffd23f`, adult: `#f0b429`, parent: `#5bb0a5`, older: `#7f9fc0` }, winter: { kid: null, adult: null, parent: null, older: null } },
  Ex = `#d09a76`;
function e5(e, { f: t, old: n, kid: r, puff: i }) {
  let a = t ? 0.92 : 1.06,
    o = n ? 1.16 : 1,
    s = i ? 1.16 : 1,
    c = [
      [0.02, -0.03],
      [0.135 * (t ? 1.08 : 1) * s, -0.01],
      [0.155 * (t ? 1.07 : 1) * o * s, 0.08],
      [(t ? 0.122 : 0.142) * o * s, 0.22],
      [(t ? 0.145 : 0.165) * s, 0.34],
      [0.168 * a * s, 0.43],
      [0.14 * a * s, 0.505],
      [0.075, 0.55],
      [0.055, 0.575],
    ].map((e) => new z(...e)),
    l = [J(new af(c, 22), e, [0, 0, 0], [0, 0, 0], [0.74, 1, 1.12]), m3([0, 0.46, 0.13 * a], [0, 0.46, -0.13 * a], 0.068 * s, e)];
  if (i)
    for (let t = 0; t < 4; t++)
      l.push(J(new cf((0.148 + (t == 3 ? 0.008 : 0)) * s * (n ? 1.05 : 1), 0.022, 6, 20), e, [0, 0.08 + t * 0.105, 0], [Math.PI / 2, 0, 0], [0.76, 1.12, 1]));
  return l;
}
var t5 = (e, t) => (e.scale(t, t, t), e);
function n5(e, { who: t = `adult`, g: n = `f`, season: r = `fall` } = {}) {
  let i = new lo(),
    a = {},
    o = n == `f`,
    s = t == `older`,
    c = t == `kid`,
    l = wx[t][n],
    u = r == `winter`,
    d = r == `summer`,
    f = r == `spring`,
    p = l[0],
    m = l[0],
    h = l[2],
    g = l[2],
    _ = l[0],
    v = Ex,
    y = `#f0ede5`,
    b = `#8a4b33`;
  (f && (p = m = _ = Tx.spring[t]),
    d && ((g = _ = Ex), (h = c ? l[2] : o ? `#5b7ea6` : `#b9a57e`), (p = m = o || c ? l[0] : `#e9e4d6`), s && (h = `#a89878`)),
    u && ((v = l[1]), (y = `#5b3d28`), (b = `#2a2320`)));
  let x = (t, n) => {
      let r = new gl(p3(n), e);
      ((r.castShadow = !0), i.add(r), (a[t] = r));
    },
    S = e5(p, { f: o, old: s, kid: c, puff: u });
  if (
    (S.push(J(new xx(0.045, 0.05, 0.11, 12), Ex, [0.01, 0.58, 0])),
    u
      ? S.push(
          J(new cf(0.072, 0.036, 8, 18), l[1], [0.008, 0.565, 0], [Math.PI / 2, 0, 0]),
          J(new bx(0.05, 0.24, 0.075), l[1], [0.115, 0.43, 0.045], [0, 0.1, 0.1]),
          J(new bx(0.05, 0.17, 0.07), l[1], [0.12, 0.46, -0.03], [0, 0, 0.1]),
        )
      : r == `fall`
        ? S.push(J(new cf(0.066, 0.024, 8, 18), l[1], [0.008, 0.557, 0], [Math.PI / 2, 0, 0]))
        : f && S.push(J(new cf(0.075, 0.032, 8, 16, 4.4), p, [-0.025, 0.545, 0], [Math.PI / 2, 0, 0.95])),
    d && (c || !o))
  )
    for (let e of [0.2, 0.3]) S.push(J(new cf(e == 0.2 ? 0.141 : 0.158, 0.007, 5, 24), l[1], [0, e, 0], [Math.PI / 2, 0, 0], [0.77, 1.13, 3]));
  if (
    (c
      ? S.push(J(new rd(0.105, 0.12, 4, 12), l[1], [-0.18, 0.31, 0], [0, 0, 0], [0.7, 1, 1.1]), J(new bx(0.04, 0.09, 0.13), l[0], [-0.255, 0.26, 0]))
      : t == `adult` &&
        S.push(
          J(new rd(0.115, 0.18, 4, 12), o ? `#4a5a63` : `#8a5a35`, [-0.195, 0.32, 0], [0, 0, 0], [0.7, 1, 1.1]),
          J(new bx(0.04, 0.13, 0.16), l[1], [-0.275, 0.26, 0]),
        ),
    c || t == `adult`)
  )
    for (let e of [1, -1])
      S.push(Y([0.09, 0.45, 0.1 * e], [0.1, 0.2, 0.12 * e], 0.013, `#333b40`), Y([-0.1, 0.5, 0.1 * e], [0.09, 0.45, 0.1 * e], 0.013, `#333b40`));
  (x(`torso`, S),
    x(
      `head`,
      (function (e) {
        let { f: t, old: n, kid: r, hat: i } = e,
          a = n ? `#d9d7d2` : r ? (t ? `#6b3d22` : `#8a5a2e`) : t ? `#4a2a1c` : `#2f221b`,
          o = r ? 1.12 : 1,
          s = [
            Sx([0, 0.11, 0], 0.1, Ex, [1, 1.2, 0.88]),
            Sx([0.018, 0.055, 0], 0.07, Ex, [1, 0.9, 0.9]),
            Sx([0.1, 0.095, 0], 0.017, Ex, [1.1, 1.1, 0.9]),
            Sx([-0.022, 0.12, 0], 0.106, a, [1, 1.12, 0.95]),
            Sx([0.022, 0.1, 0], 0.094, Ex, [1, 1.14, 0.88]),
          ];
        for (let e of [1, -1])
          (s.push(
            Sx([0.093, 0.125, 0.036 * e], 0.0125, `#fff`, [0.6, 1, 1]),
            Sx([0.1, 0.125, 0.036 * e], 0.0075, `#2a1c14`),
            J(new bx(0.008, 0.007, 0.03), a, [0.1, 0.152, 0.036 * e]),
            Sx([0, 0.1, 0.09 * e], 0.02, Ex, [0.7, 1.1, 0.5]),
          ),
            r && s.push(Sx([0.085, 0.08, 0.045 * e], 0.013, `#e08f78`, [0.4, 0.8, 1])));
        if ((s.push(J(new bx(0.006, 0.008, 0.038), `#a8564a`, [0.092, 0.058, 0])), t)) {
          if (n) s.push(Sx([-0.115, 0.12, 0], 0.05, a));
          else if (r)
            for (let e of [1, -1])
              s.push(m3([-0.05, 0.06, 0.095 * e], [-0.08, -0.1, 0.12 * e], 0.027, a, 0.016), Sx([-0.05, 0.062, 0.095 * e], 0.022, `#f7d154`));
          else s.push(m3([-0.1, 0.11, 0], [-0.17, -0.02, 0], 0.036, a, 0.03), m3([-0.17, -0.02, 0], [-0.17, -0.17, 0], 0.03, a, 0.012));
        }
        if (n) {
          for (let e of [1, -1])
            s.push(
              J(new cf(0.021, 0.0028, 6, 16), `#3a332c`, [0.103, 0.125, 0.036 * e], [0, Math.PI / 2, 0]),
              Y([0.1, 0.128, 0.057 * e], [0, 0.128, 0.093 * e], 0.0025, `#3a332c`),
            );
          t || s.push(m3([0.097, 0.074, -0.024], [0.097, 0.074, 0.024], 0.011, a));
        } else !t && !r && e.beard && s.push(Sx([0.03, 0.04, 0], 0.075, a, [0.95, 0.72, 0.95]));
        if (i) {
          s.push(J(new xx(0.112, 0.112, 0.062, 20), i, [-0.005, 0.135, 0], [0, 0, -0.12], [1, 1, 0.94]));
          for (let e of [1, -1]) s.push(Sx([-0.005, 0.1, 0.1 * e], 0.034, i, [1, 1.1, 0.5]));
        }
        let c = e.helmet;
        s.push(
          J(new yx(0.135, 20, 10, 0, 6.2832, 0, 1.62), c, [-0.006, 0.142, 0], [0, 0, -0.07], [1.1, 0.82, 0.94]),
          J(new xx(0.142, 0.142, 0.016, 20), `#2b2f35`, [-0.006, 0.142, 0], [0, 0, -0.07], [1.06, 1, 0.92]),
        );
        for (let e of [-1, 0, 1]) s.push(J(new bx(0.17, 0.012, 0.02), `#2b2f35`, [-0.01, 0.246 - Math.abs(e) * 0.014, e * 0.05], [e * 0.35, 0, -0.07]));
        for (let e of [1, -1]) s.push(Y([0.01, 0.13, 0.095 * e], [0.03, 0.005, 0.035 * e], 0.004, `#2b2f35`));
        return s.map((e) => (o == 1 ? e : t5(e, o)));
      })({
        f: o,
        old: s,
        kid: c,
        hat: u ? l[1] : null,
        helmet: c ? l[1] : t == `parent` ? `#33415a` : s ? `#e9e4d8` : o ? `#f3efe6` : `#c4452f`,
        beard: t == `parent`,
      }),
    ));
  let C = (e, t, n, r, i, a = 0.55) =>
      x(
        e,
        i && i !== r
          ? [J(new xx(t * 0.9, t, a, 12), r, [0, a / 2, 0]), J(new xx(n, t * 0.82, 1 - a, 12), i, [0, a + (1 - a) / 2, 0])]
          : [J(new xx(n, t, 1, 12), r, [0, 0.5, 0])],
      ),
    w = u ? 1.2 : 1,
    T = o ? 0.92 : 1;
  for (let e of [`L`, `R`]) {
    (C(`th` + e, 0.088 * T * (d ? 1.05 : 1), 0.062 * (d ? 1.15 : 1) * T, h, d ? Ex : null, 0.72),
      d ? C(`sh` + e, 0.052 * T, 0.036, Ex, `#f4f2ec`, 0.88) : C(`sh` + e, 0.06 * T, 0.046, g),
      C(`ua` + e, 0.054 * w * T, 0.046 * w * T, m, d ? Ex : null, 0.6),
      C(`fa` + e, (d ? 0.038 : 0.045 * w) * T, (d ? 0.028 : 0.036 * w) * T, _),
      x(`kn` + e, [Sx([0, 0, 0], d ? 0.055 * T : 0.062 * T, d ? Ex : h)]),
      x(`el` + e, [Sx([0, 0, 0], (d ? 0.038 : 0.047 * w) * T, d ? Ex : m)]),
      x(`hd` + e, [Sx([0, 0, 0], u ? 0.05 : 0.04, v, [1.15, 0.8, 0.9])]));
    let t = [J(new rd(0.044, 0.14, 4, 8), y, [0.045, 0.02, 0], [0, 0, Math.PI / 2]), J(new bx(0.24, 0.02, 0.085), b, [0.05, -0.025, 0])];
    (u && t.push(J(new xx(0.055, 0.055, 0.13, 10), y, [-0.02, 0.07, 0])), x(`ft` + e, t));
  }
  let E = new lo();
  if (((i.child = E), t == `parent`)) {
    let t = u ? `#c94f7c` : f ? `#ffd23f` : d ? `#f28c2e` : `#4f9bd0`,
      n = [
        J(new bx(0.26, 0.05, 0.26), `#3a4048`, [-0.52, 0.86, 0]),
        J(new bx(0.05, 0.42, 0.27), `#3a4048`, [-0.67, 1.05, 0], [0, 0, 0.12]),
        J(new bx(0.24, 0.13, 0.03), `#3a4048`, [-0.52, 0.93, 0.13]),
        J(new bx(0.24, 0.13, 0.03), `#3a4048`, [-0.52, 0.93, -0.13]),
        Y([-0.45, 0.84, 0.05], [-0.18, 0.6, 0.02], 0.012, `#8d949b`),
        Y([-0.45, 0.84, -0.05], [-0.18, 0.6, -0.02], 0.012, `#8d949b`),
        Sx([-0.55, 1.02, 0], 0.1, t, [0.9, 1.25, 1.05]),
        Sx([-0.53, 1.25, 0], 0.088, Ex, [1, 1.1, 0.9]),
        J(new yx(0.112, 16, 8, 0, 6.2832, 0, 1.6), `#f28c2e`, [-0.54, 1.27, 0], [0, 0, -0.05], [1.08, 0.85, 0.95]),
        m3([-0.5, 1.09, 0.1], [-0.38, 1, 0.09], 0.03, t, 0.026),
        m3([-0.5, 1.09, -0.1], [-0.38, 1, -0.09], 0.03, t, 0.026),
      ];
    for (let e of [1, -1])
      n.push(
        Sx([-0.447, 1.255, 0.03 * e], 0.009, `#2a1c14`),
        m3([-0.48, 0.92, 0.07 * e], [-0.36, 0.88, 0.085 * e], 0.038, d ? Ex : `#4a5878`),
        m3([-0.36, 0.88, 0.085 * e], [-0.36, 0.7, 0.09 * e], 0.032, d ? Ex : `#4a5878`),
        Sx([-0.34, 0.68, 0.09 * e], 0.04, `#f0ede5`, [1.4, 0.8, 0.9]),
      );
    let r = new gl(p3(n), e);
    ((r.castShadow = !0), E.add(r));
  }
  let D = new vx(0, 1, 0),
    O = new vx(),
    k = (e, t, n) => {
      O.subVectors(n, t);
      let r = O.length();
      (e.position.copy(t), e.quaternion.setFromUnitVectors(D, O.multiplyScalar(1 / r)), e.scale.set(1, r, 1));
    },
    A = (e, t, n, r, i, a) => {
      let o = new vx().subVectors(t, e),
        s = Math.min(o.length(), n + r - 0.002),
        c = (n * n - r * r + s * s) / (2 * s),
        l = Math.sqrt(Math.max(0, n * n - c * c));
      o.normalize();
      let u = i.clone().addScaledVector(o, -i.dot(o)).normalize();
      return a.copy(e).addScaledVector(o, c).addScaledVector(u, l);
    },
    j = new vx(),
    M = new vx(),
    ee = new vx(),
    te = o ? 0.92 : 1.04;
  return (
    i.add(E),
    (i.headMesh = a.head),
    (i.pose = (e, n, r, i = 0, o = 0, P = {}) => {
      let wk = P.wk || 0,
        ft = (P.ft || 0) * (1 - wk),
        ph = P.wph || 0,
        mix = (e, t, n) => e + (t - e) * n,
        c = mix(mix(1.02 + i * 0.09, 0.9, ft), 0.87 + Math.abs(Math.cos(ph)) * 0.02, wk),
        bx_ = mix(mix(-0.17, 0.0, ft), -0.12, wk),
        bz = -0.44 * wk - 0.05 * ft,
        l = mix(mix((s ? 0.16 : t == `parent` ? 0.2 : 0.3) + r * 0.24, 0.1, ft), 0.14, wk);
      (a.torso.position.set(bx_, c, bz), a.torso.rotation.set(0, 0, -l));
      let u = (e) => new vx(bx_ + Math.sin(l) * e, c + Math.cos(l) * e, bz);
      (a.head.position.copy(u(0.6)), a.head.rotation.set(0, -n * 0.6 + o, -0.05));
      for (let [t, r, i] of [
        [`R`, 1, 0],
        [`L`, -1, Math.PI],
      ]) {
        M.set(bx_, +c, bz + 0.085 * r);
        let o = e + i;
        (ee.set(0.02 + Math.cos(o) * 0.165, 0.3 + Math.sin(o) * 0.165 + 0.1, 0.15 * r),
          r < 0 && ee.lerp(j.set(0.06, 0.085, -0.33), ft),
          wk > 0.01 && ee.lerp(j.set(bx_ + 0.02 + 0.27 * Math.sin(ph + i), 0.085 + 0.1 * Math.max(0, Math.cos(ph + i)), bz + 0.1 * r), wk),
          A(M, ee, 0.44, 0.44, new vx(1, 0.25, 0.05 * r), j),
          k(a[`th` + t], M, j),
          k(a[`sh` + t], j, ee),
          a[`kn` + t].position.copy(j),
          a[`ft` + t].position.copy(ee).add(new vx(0.02, -0.05, 0)),
          (a[`ft` + t].rotation.z = -0.1 + Math.cos(o) * 0.15));
        let s = u(0.46);
        s.z = bz + 0.185 * r * te;
        let l = Math.cos(-n),
          d = Math.sin(-n),
          f = 0.31 * r,
          p = new vx(0.4 + -0.3 * l + f * d, 1.09, 0.3 * d + f * l);
        r > 0 && wk && p.lerp(ee.clone().set(-0.16, 1.02, -0.04), wk);
        (A(s, p, 0.29, 0.27, new vx(-0.3, -1, 0.5 * r), j),
          k(a[`ua` + t], s, j),
          k(a[`fa` + t], j, p),
          a[`el` + t].position.copy(j),
          a[`hd` + t].position.copy(p));
      }
    }),
    i
  );
}
var r5 = Sx,
  i5 = (e) =>
    p3([
      r5([0, 0.09, 0], 0.13, e ? `#a9a59c` : `#8f6f4a`, [1.55, 0.8, 0.95]),
      r5([0.13, 0.1, 0], 0.095, e ? `#5a3524` : `#a07d55`, [1, 0.95, 0.95]),
      r5([-0.19, 0.13, 0], 0.05, e ? `#1d1d1d` : `#c9b08a`, [1.4, 0.6, 0.8]),
      r5([0.19, 0.24, 0], 0.062, e ? `#1f6b4a` : `#9a7a52`, [1.1, 1, 0.9]),
      J(new xx(0.05, 0.055, 0.02, 10), e ? `#fff` : `#9a7a52`, [0.175, 0.18, 0]),
      J(new bx(0.075, 0.018, 0.045), e ? `#d9b53a` : `#c98a3a`, [0.275, 0.235, 0]),
      r5([-0.03, 0.12, 0.08], 0.08, e ? `#8d8a82` : `#7a5d3e`, [1.5, 0.6, 0.4]),
      r5([-0.03, 0.12, -0.08], 0.08, e ? `#8d8a82` : `#7a5d3e`, [1.5, 0.6, 0.4]),
    ]);
gv();
var a5 = { morning: [`#8fc4ea`, `#f3ead2`], golden: [`#6d84a8`, `#ffb26b`], night: [`#0e1a3a`, `#4a4a72`] },
  o5 = { spring: [`#f3bccf`, `#f7d3df`, `#9bbf55`], summer: [`#5a8f3c`, `#6fa347`, `#4a7c34`], fall: [`#e0862e`, `#d9a637`, `#c2542a`], winter: [] },
  s5 = { spring: `#8fbf62`, summer: `#7fb04e`, fall: `#a9a457`, winter: `#eef3f8` },
  c5 = { spring: `#bfe0ea`, summer: `#8fcbee`, fall: `#f1d6a8`, winter: `#b9cbdc` },
  l5 = {
    spring: {
      label: `Spring`,
      grass: [1, 1.18, 0.92],
      snow: 0,
      leaves: [`#9bbf55`, `#8ab648`, `#a9c866`, `#7fae45`, `#f2b8cc`, `#f7d3df`, `#f6eef0`, `#ec9dbb`, `#93bb50`, `#86b04a`],
      willow: [`#b5cc5c`, `#a4c04f`],
      drift: { c: `#f7cbd9`, n: 110, s: 0.11, v: 0.7 },
      boats: 1,
      ducks: 1,
      ice: 0,
      coats: [`#7fa3b8`, `#d9b45c`, `#8fae8b`, `#c9807a`, `#e3ddcf`, `#5d7391`, `#a88fb0`, `#4f6b5c`],
      pants: [`#3f5270`, `#6f6a60`, `#8b7a5f`, `#2e3340`],
      bareArms: 0.15,
      bareLegs: 0.1,
      hats: 0,
    },
    summer: {
      label: `Summer`,
      grass: [0.86, 1.12, 0.78],
      snow: 0,
      leaves: [`#4f7a34`, `#5a8639`, `#446e2e`, `#638f40`, `#527d35`, `#6b9444`, `#4a7431`, `#5d8a3c`, `#577f36`, `#6a8f3f`],
      willow: [`#83a347`, `#769a40`],
      drift: null,
      boats: 1,
      ducks: 1,
      ice: 0,
      coats: [`#f0efe8`, `#5fa6c4`, `#e58d5a`, `#f0c95c`, `#d9616b`, `#7cc0a5`, `#33527a`, `#e9b7c0`],
      pants: [`#4b6587`, `#c2b18e`, `#7c8a70`, `#2f3646`],
      bareArms: 0.85,
      bareLegs: 0.65,
      hats: 0.25,
    },
    fall: {
      label: `Fall`,
      grass: [1, 1, 1],
      snow: 0,
      leaves: [`#6f8f3a`, `#87993a`, `#7a8f35`, `#b79a35`, `#d9a637`, `#e0862e`, `#cc5f2a`, `#a94a2b`, `#93983a`, `#cfa03a`],
      willow: [`#9fae4a`, `#b8b24c`],
      drift: { c: `#d98a35`, n: 120, s: 0.13, v: 0.9 },
      boats: 1,
      ducks: 1,
      ice: 0,
      coats: [`#6b7a8c`, `#9a4436`, `#caa14a`, `#3a4a3e`, `#d9d2c4`, `#4d4a63`, `#8a6a4a`, `#5f8a86`],
      pants: [`#2c3548`, `#3b3a38`, `#6a5b4a`, `#1f2226`],
      bareArms: 0,
      bareLegs: 0,
      hats: 0.1,
    },
    winter: {
      label: `Winter`,
      grass: [0.95, 0.86, 0.72],
      snow: 1,
      leaves: [`#6b5d50`],
      willow: [`#8a7a55`],
      bare: 1,
      drift: { c: `#ffffff`, n: 900, s: 0.085, v: 1.5 },
      boats: 0,
      ducks: 0,
      ice: 1,
      coats: [`#27303f`, `#6e2a2a`, `#3b4a45`, `#4a4038`, `#8a8f96`, `#1f3a5c`, `#7a5a3a`, `#54304a`],
      pants: [`#23262e`, `#2f2d2b`, `#3a3f4a`, `#1a1c20`],
      bareArms: 0,
      bareLegs: 0,
      hats: 0.85,
    },
  };
(gv(), o3(), e2());
var u5 = new co();
new V();
var d5 = new V(`#fff`),
  f5 = Math.PI * 2,
  p5 = (e, t, n) => e + Math.atan2(Math.sin(t - e), Math.cos(t - e)) * n,
  m5 = J,
  h5 = p3,
  g5 = Y,
  _5 = (e, t) => E4(e, t) == T4.GRASS,
  v5 = (e, t) => _5(e, t) && _5(e + 1.2, t) && _5(e - 1.2, t) && _5(e, t + 1.2) && _5(e, t - 1.2),
  y5 = (e, t, n, r, i) => {
    for (let a = 0; a < 200; a++) {
      let o = i() * f5,
        s = Math.sqrt(i()) * n * (1 + a / 100),
        c = e + Math.cos(o) * s,
        l = t + Math.sin(o) * s;
      if (r(c, l)) return [c, l];
    }
    return null;
  };
(gv(), o3());
var b5 = [
    [`#1c2b3a`, `#fdf6e6`],
    [`#7a2f22`, `#fff3dc`],
    [`#1f4f7a`, `#ffffff`],
    [`#2a2623`, `#e9c877`],
    [`#24443a`, `#f6ecd2`],
    [`#3a3632`, `#e8ddc4`],
  ],
  x5 = [
    [`#1c2b3a`, `#fdf6e6`],
    [`#f6efe0`, `#1c2b3a`],
    [`#24443a`, `#f6ecd2`],
    [`#5a2638`, `#fbe9dc`],
    [`#22262b`, `#ffffff`],
    [`#e9e2d2`, `#7a2f22`],
  ],
  S5,
  C5,
  w5,
  T5,
  E5,
  e7 = !0,
  t7 = 0,
  n7 = {
    start() {
      if (S5) S5.resume();
      else
        try {
          S5 = new (window.AudioContext || window.webkitAudioContext)();
          let e = S5.createBuffer(1, S5.sampleRate * 2, S5.sampleRate),
            t = e.getChannelData(0);
          for (let e = 0; e < t.length; e++) t[e] = Math.random() * 2 - 1;
          this.noise = e;
          let n = (t, n, r) => {
            let i = S5.createBufferSource();
            ((i.buffer = e), (i.loop = !0));
            let a = S5.createBiquadFilter();
            ((a.type = n), (a.frequency.value = t), (a.Q.value = r));
            let o = S5.createGain();
            return ((o.gain.value = 0), i.connect(a).connect(o).connect(S5.destination), i.start(), [a, o]);
          };
          (([C5, T5] = n(500, `bandpass`, 0.6)), ([w5, E5] = n(130, `lowpass`, 0.5)), (E5.gain.value = 0.06));
          let r = n(210, `lowpass`, 0.8),
            i = S5.createOscillator(),
            a = S5.createGain();
          ((i.frequency.value = 12),
            r[1].disconnect(),
            (this.hm = S5.createGain()),
            (this.hm.gain.value = 0.5),
            (a.gain.value = 0.5),
            r[1].connect(this.hm).connect(S5.destination),
            i.connect(a).connect(this.hm.gain),
            i.start(),
            (this.hg = r[1]));
        } catch {
          S5 = null;
        }
    },
    set(e) {
      ((e7 = e), S5 && (e ? S5.resume() : S5.suspend()));
    },
    get on() {
      return e7;
    },
    // what the tires run over decides the sound: a hiss on tar, crunch on gravel, a soft rustle on grass, ticks over joints
    ride(e, t, n, on = 4, at = 0) {
      if (S5 && e7 && (this.roll(e, n, on, at), t && e > 1)) for (t7 += n * e * 3.2; t7 > 1;) (t7--, this.blip(2600, 0.012, 0.018, `square`));
    },
    roll(e, n, on, at) {
      let [g, f, k] = on == 1 ? [1.5, 190, 22] : on == 5 || on == 3 ? [1.35, 620, 60] : on == 4 ? [1, 350, 55] : [1.1, 300, 48],
        u = Math.min(1, n * 6);
      ((T5.gain.value += (Math.min(0.1, e * e * 7e-4 * g) - T5.gain.value) * u), (C5.frequency.value += (f + e * k - C5.frequency.value) * u));
      if (on == 0 && e > 1.2 && Math.floor(at / 1.5) != this.joint) ((this.joint = Math.floor(at / 1.5)), this.blip(150, 0.035, 0.035, `triangle`, 0, 90));
      if (on == 1 && e > 1 && Math.random() < n * e * 1.6) this.blip(1400 + Math.random() * 1800, 0.014, 0.006, `square`);
    },
    blip(e, t, n = 0.1, r = `sine`, i = 0, a = e) {
      if (!S5 || !e7) return;
      let o = S5.createOscillator(),
        s = S5.createGain(),
        c = S5.currentTime + i;
      ((o.type = r),
        o.frequency.setValueAtTime(e, c),
        o.frequency.exponentialRampToValueAtTime(a, c + t),
        s.gain.setValueAtTime(n, c),
        s.gain.exponentialRampToValueAtTime(1e-4, c + t),
        o.connect(s).connect(S5.destination),
        o.start(c),
        o.stop(c + t + 0.02));
    },
    bell() {
      for (let e of [0, 0.13]) (this.blip(2093, 0.7, 0.09, `sine`, e), this.blip(5240, 0.35, 0.03, `sine`, e));
    },
    good() {
      [523, 659, 784, 1047].forEach((e, t) => this.blip(e, 0.5, 0.08, `triangle`, t * 0.09));
    },
    pick() {
      [659, 988].forEach((e, t) => this.blip(e, 0.3, 0.08, `triangle`, t * 0.08));
    },
    thump(e = 1) {
      this.blip(130, 0.2, 0.25 * e, `sine`, 0, 45);
    },
    heli(e) {
      this.hg && e7 && (this.hg.gain.value = Math.min(0.22, Math.max(0, 1 - e / 520) ** 2 * 0.3));
    },
    quack() {
      (this.blip(520, 0.13, 0.07, `sawtooth`, 0, 330), this.blip(470, 0.15, 0.07, `sawtooth`, 0.17, 300));
    },
  },
  r7 = `modulepreload`,
  i7 = {},
  a7 = {},
  o7 = function (e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
      e[t] = void 0;
      return;
    }
    let i = r.then(
      () => {
        e[t] = void 0;
      },
      (n) => {
        throw (delete e[t], n);
      },
    );
    return ((e[t] = i), i);
  },
  s7 = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a = i?.nonce || i?.getAttribute(`nonce`);
      r = (function (e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      })(
        t
          .map((t) => {
            var r;
            t = (function (e) {
              return `/` + e;
            })(t, n);
            let i = ((r = t), import.meta.resolve ? new URL(import.meta.resolve(r)) : new URL(r, import.meta.url)),
              o = i.pathname.endsWith(`.css`);
            return o7(i7, i.href, () => {
              if (e === void 0) {
                e = { all: new Set(), styles: new Set() };
                let t = document.getElementsByTagName(`link`);
                for (let n = t.length - 1; n >= 0; n--) {
                  let r = t[n];
                  (e.all.add(r.href), r.rel === `stylesheet` && e.styles.add(r.href));
                }
              }
              let t = o ? e.styles : e.all,
                n = o ? a7[i.href] : void 0;
              if (!n && t.has(i.href)) return;
              let r = document.createElement(`link`);
              if (
                ((r.rel = o ? `stylesheet` : r7),
                o || (r.as = `script`),
                (r.crossOrigin = ``),
                (r.href = i.href),
                a && r.setAttribute(`nonce`, a),
                n && delete a7[i.href],
                n?.isConnected ? n.replaceWith(r) : document.head.appendChild(r),
                o)
              )
                return new Promise((e, t) => {
                  let n = (a) => {
                    (r.removeEventListener(`load`, n),
                      r.removeEventListener(`error`, n),
                      a.type === `error` ? ((a7[i.href] = r), t(Error(`Unable to preload CSS for ${i}`))) : e(a));
                  };
                  (r.addEventListener(`load`, n), r.addEventListener(`error`, n));
                });
            });
          })
          .filter((e) => e !== void 0),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented)) throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  };
(gv(), o3());
var c7 = (e) => document.querySelector(e),
  l7 = {
    night: { value: 0 },
    time: { value: 0 },
    snow: { value: 0 },
    grass: { value: new V(1, 1, 1) },
    leaf: { value: 1 },
    track: { value: null },
    tc: { value: new z(1e6, 1e6) },
  },
  u7 = matchMedia(`(prefers-reduced-motion:reduce)`).matches,
  d7 = {
    get() {
      try {
        return JSON.parse(localStorage.getItem(`hub-ride`) || `{}`);
      } catch {
        return {};
      }
    },
    set(e) {
      try {
        localStorage.setItem(`hub-ride`, JSON.stringify(e));
      } catch {}
    },
  },
  f7 = Object.assign({ stars: [], ducks: [], seen: [], who: `adult`, sex: `f`, season: `fall`, units: `mph` }, d7.get()),
  p7 = c7(`#c`),
  m7 = new hv({ canvas: p7, antialias: !0, stencil: !0, powerPreference: `high-performance` });
((m7.shadowMap.enabled = !0), (m7.shadowMap.type = 1), (m7.toneMapping = 4));
var h7 = new vo(),
  g7 = new bp(58, 1, 0.12, 4200),
  _7 = Math.min(devicePixelRatio || 1, 1.5);
function v7() {
  let e = innerWidth || 1280,
    t = innerHeight || 720;
  (m7.setPixelRatio(_7), m7.setSize(e, t, !1), (g7.aspect = e / t), g7.updateProjectionMatrix());
}
addEventListener(`resize`, v7);
var y7 = () => new Promise((e) => setTimeout(e, 20)),
  b7 = async (e, t) => {
    ((c7(`#loadtxt`).textContent = e), (c7(`#bar i`).style.width = t + `%`), await y7());
  },
  x7 = [
    [`Public Garden`, 255, -60, 60, `Opened in 1837 as the first public botanical garden in America.`],
    [`Lagoon Bridge`, 0, 0, 16, `A pocket-sized suspension bridge from 1867.`],
    [`Swan Boats`, 235, -118, 22, `Pedal-powered, and family run since 1877.`],
    [`George Washington`, 127.6, -94.3, 18, `He faces Commonwealth Avenue, as if about to ride it.`],
    [`Boston Common`, 560, -330, 90, `Set aside in 1634. The oldest public park in the country.`],
    [`Massachusetts State House`, 735, -530, 45, `Charles Bulfinch finished it in 1798. The dome is covered in gold leaf.`],
    [`Park Street Church`, 862, -400, 32, `The steeple rises 217 feet over the corner of the Common.`],
    [`Arlington Street Church`, 84, 80, 30, `Finished in 1861, with windows by Tiffany.`],
    [`Commonwealth Avenue Mall`, -180, 20, 30, `A long green walk lined with trees and statues.`],
    [`Trinity Church`, -292, 350, 32, `H. H. Richardson’s 1877 masterpiece, standing on thousands of wooden piles.`],
    [`Boston Public Library`, -388, 388, 32, `The McKim building opened in 1895. Over the door: Free to all.`],
    [`Old South Church`, -452, 336, 26, `Its bell tower is a landmark at the end of the marathon.`],
    [`200 Clarendon`, -215, 372, 38, `The old Hancock Tower. At 790 feet it is the tallest in New England.`],
    [`Newbury Street`, -150, 100, 30, `Eight blocks of shops tucked into old rowhouses.`],
    [`Berkeley Building`, -40, 330, 45, `The light on top tells the weather. Steady blue means clear.`],
    [`Make Way for Ducklings`, 204, -262, 14, `Nancy Schön’s bronze family has marched here since 1987.`],
    [`The Embrace`, 670, -215, 20, `A 2023 bronze honoring Martin Luther King Jr. and Coretta Scott King, who met in Boston.`],
    [`Frog Pond`, 550, -343, 42, `A place to splash in summer and skate in winter.`],
    [`Parkman Bandstand`, 576, -151, 20, `Speeches, concerts and Shakespeare since 1912.`],
    [`Granary Burying Ground`, 868, -455, 32, `Paul Revere, Samuel Adams and John Hancock are buried here.`],
    [`54th Regiment Memorial`, 740, -498, 14, `Saint-Gaudens’ tribute to one of the first Black regiments of the Civil War.`],
    [`Acorn Street`, 300, -513, 26, `Cobblestones, gas lamps, and more photographs than any other lane in town.`],
    [`Cheers on Beacon Street`, 102, -322, 17, `The basement pub that inspired the television show.`],
    [`Marathon finish line`, -503, 361, 14, `Twenty-six miles from Hopkinton, painted across Boylston Street.`],
    [`Hatch Shell`, -100, -455, 38, `Home of the Boston Pops on the Fourth of July.`],
    [`Prudential Tower`, -800, 610, 60, `The first giant of the skyline, from the 1960s.`],
    [`Central Burying Ground`, 580, 18, 30, `A quiet corner of the Common, in use from 1756.`],
    [`Gibson House Museum`, -133, -185, 14, `A Victorian rowhouse kept as the family left it.`],
  ],
  S7 = !1,
  C7 = null,
  w7 = `fall`,
  T7 = () => f7.units == `kmh`,
  E7 = (e) =>
    T7()
      ? e < 950
        ? Math.round(e / 10) * 10 + ` m`
        : (e / 1e3).toFixed(1) + ` km`
      : e < 300
        ? Math.round((e * 3.281) / 50) * 50 + ` ft`
        : (e / 1609.3).toFixed(1) + ` mi`,
  e9 = (e) => (T7() ? Math.round(e) + ` m` : Math.round(e * 3.281) + ` ft`),
  t9 = [
    {
      t: `Hot cannoli`,
      a: [-40, 75],
      b: [-388, 388],
      an: `Newbury Street`,
      bn: `the Public Library steps`,
      item: `#f0dcb4`,
      go: `Six cannoli, still warm. The reading room crowd is waiting at the library. Don’t let the shells go soft.`,
      ok: `Still crisp. The librarians are pretending not to eat in the building.`,
    },
    {
      t: `Very overdue`,
      a: [-388, 388],
      b: [738, -532],
      an: `the Public Library`,
      bn: `the State House`,
      item: `#7a2f2a`,
      go: `A senator’s book is 41 years overdue, and we have forgiven it. Take this one up the hill as a gift.`,
      ok: `Delivered under the gold dome. The senator promises to read faster.`,
    },
    {
      t: `Violin for Trinity`,
      a: [862, -398],
      b: [-292, 352],
      an: `Park Street Church`,
      bn: `Trinity Church`,
      item: `#6b3f22`,
      go: `The soloist left this in the pew. Rehearsal at Trinity starts any minute. Mind the bumps.`,
      ok: `In tune, and just in time. You can hear the first notes from the square.`,
    },
    {
      t: `Make way for ducklings`,
      a: [222, -250],
      an: `the Charles Street gate`,
      bn: `the Public Garden`,
      ducks: 8,
      item: `#e7c24a`,
      go: `Eight ducklings have wandered off around the Garden. Ride close to each one and it will follow you home.`,
      ok: `All eight accounted for. Their mother is not surprised.`,
    },
    {
      t: `One if by bike`,
      a: [-448, 338],
      b: [0, 0],
      an: `Old South Church`,
      bn: `the lagoon bridge`,
      item: `#ffc24a`,
      go: `The lamp on the lagoon bridge has gone out. Carry this lantern there before dark.`,
      ok: `The bridge is lit again. That’s the whole Back Bay on your side.`,
    },
  ],
  n9,
  r9,
  i9,
  a9,
  o9,
  s9,
  c9,
  l9,
  u9,
  d9,
  f9,
  p9,
  railway,
  m9,
  h9,
  g9 = null,
  _9 = -9,
  v9 = `title`,
  y9 = `golden`,
  $ = { x: 112, z: -70, h: -2.8, v: 0, st: 0, lean: 0, ck: 0, y: 0, vy: 0, hop: 0, shake: 0, pitch: 0 },
  b9 = new lo(),
  x9 = new lo(),
  S9 = new lo(),
  C9,
  w9,
  T9,
  E9,
  eS,
  tS,
  nS = new hf({ vertexColors: !0, roughness: 0.8 });
function rS() {
  (C9 && (x9.remove(C9), C9.traverse((e) => e.geometry?.dispose())),
    (C9 = n5(nS, { who: f7.who, sex: f7.sex, season: w7 })),
    x9.add(C9),
    x9.scale.setScalar(Cx[f7.who].scale),
    (hS = !0));
}
var iS = {},
  aS = { x: 0, go: 0, br: 0 },
  oS = {
    ArrowUp: `w`,
    ArrowDown: `s`,
    ArrowLeft: `a`,
    ArrowRight: `d`,
    w: `w`,
    a: `a`,
    s: `s`,
    d: `d`,
    W: `w`,
    A: `a`,
    S: `s`,
    D: `d`,
    Shift: `sp`,
    " ": `hop`,
  };
(addEventListener(`keydown`, (e) => {
  let t = oS[e.key];
  if ((t && ((iS[t] = 1), e.preventDefault()), e.repeat)) return;
  if (v9 == `title` && e.key == `Enter` && !c7(`#start`).disabled) return mw();
  let n = e.key.toLowerCase();
  if (PH.on) return void ((n == `p` || n == `escape`) && PH.toggle());
  (v9 == `ride` || n == `m` || n == `escape`) &&
    (n == `b` && sS(),
    n == `c` && (dS = (dS + 1) % 3),
    n == `t` && TC({ morning: `golden`, golden: `night`, night: `morning` }[y9]),
    n == `m` && wC(),
    n == `r` &&
      (function () {
        let e = pb.snap($.x, $.z);
        (($.x = W.nodes[e * 2]), ($.z = W.nodes[e * 2 + 1]), ($.v = 0), ($.y = $.gy = _2($.x, $.z, nodeUp(e) ? 99 : $.y)), ($.walk = !1), ($.mount = null));
      })(),
    n == `p` && PH.toggle(),
    n == `h` && c7(`#help`).classList.toggle(`hide`),
    n == `escape` && c7(`#bigmap`).classList.contains(`show`) && wC(),
    e.key == ` ` && $.y <= $.gy + 0.01 && ($.vy = 3.4));
}),
  addEventListener(`keyup`, (e) => {
    let t = oS[e.key];
    t && (iS[t] = 0);
  }),
  addEventListener(`blur`, () => {
    for (let e in iS) iS[e] = 0;
  }));
function sS() {
  n7.bell();
}
var upN = null,
  nodeUp = (e) => {
    if (!upN) {
      upN = new Set();
      for (let t = 0; t < W.edges.length; t += 4) W.edges[t + 2] & 4096 && (upN.add(W.edges[t]), upN.add(W.edges[t + 1]));
    }
    return upN.has(e);
  };
var cS = (e, t) => {
    let n = _2(e, t, $.y) - q(e, t);
    return n > -0.22 && n < 0 ? n : 0;
  },
  lS = (e, t) => _2(e, t, $.y) - cS(e, t);
function uS(e, t = 0.016) {
  let n = Math.cos($.h) * 0.54,
    r = Math.sin($.h) * 0.54,
    i = hS ? 1 : 1 - Math.exp(-t * (7 + Math.abs($.v) * 2.2)),
    a = Math.max(0, $.y - ($.gy ?? $.y));
  // a wheel rides up on an edge before its axle gets there
  let ux = Math.cos($.h) * ($.v < 0 ? -1 : 1),
    uz = Math.sin($.h) * ($.v < 0 ? -1 : 1),
    roll = (x, z, old) => {
      let b = cS(x, z);
      for (let d of [0.08, 0.15, 0.21, 0.26]) b = Math.max(b, cS(x + ux * d, z + uz * d) - 0.33 + Math.sqrt(0.1089 - d * d));
      return old + (b - old) * (b > old ? Math.max(i, 1 - Math.exp(-t * (14 + Math.abs($.v) * 9))) : i);
    };
  (($.oF = roll($.x + n, $.z + r, $.oF || 0)), ($.oB = roll($.x - n, $.z - r, $.oB || 0)));
  let o = lS($.x + n, $.z + r) + $.oF,
    s = lS($.x - n, $.z - r) + $.oB,
    c = (o + s) / 2 + a;
  // a small ledge is rolled over, up or down, not snapped to
  let dg = ($.pg ?? $.gy) - $.gy,
    low = c - a,
    step = low - ($.cg ?? low),
    far = Math.abs($.v) * t * 0.3 + 0.015;
  // leaving a ledge: the height over the ground grew because the ground fell away, not because the bike rose
  (dg > 0.08 && dg < 1.1 && ($.dr = ($.dr || 0) + dg), ($.dr = hS ? 0 : Math.min($.dr || 0, a)), (c -= $.dr));
  (($.pg = $.gy), ($.cg = low), (hS || Math.abs(step) > 1.6) && ($.ease = 0));
  !hS && Math.abs(step) > far && Math.abs(step) < 1.6 && ($.ease = Math.max(-0.95, Math.min(0.95, ($.ease || 0) - step + Math.sign(step) * far)));
  (($.ease = ($.ease || 0) * Math.exp(-t * (5 + Math.abs($.v)))), (c += $.ease));
  (($.vy_ = c),
    ($.cy = hS || $.cy === void 0 ? c : $.cy + (c - $.cy) * (1 - Math.exp(-t * 5.5))),
    b9.position.set($.x, c + ($.bob || 0) + ($.sus || 0) + ($.lift || 0) * 0.54, $.z),
    b9.rotation.set(0, -$.h, 0),
    x9.rotation.set(
      $.lean + ($.wob || 0) - ($.ft || 0) * 0.07 * (1 - ($.wk || 0)),
      0,
      Math.atan2(o - s, 1.08) + ($.sus || 0) * 0.5 + Math.min(0.12, a * 0.5) + ($.lift || 0),
    ),
    (S9.rotation.y = -$.st),
    (w9.rotation.z = T9.rotation.z = -($.w || 0)),
    (E9.rotation.z = $.ck),
    C9.pose($.ck, $.st, Math.min(1, Math.abs($.v) / 11), iS.sp && $.pedal ? 1 : 0, gS && Math.abs($.v) < 0.5 ? 0 : 0, $));
}
var dS = 0,
  fS = new B(),
  pS = new B(),
  mS = new B(),
  hS = !0,
  gS = 0,
  _S = 0,
  vS = null;
(p7.addEventListener(`pointerdown`, (e) => {
  v9 == `ride` && e.pointerType == `mouse` && (vS = [e.clientX, e.clientY]);
}),
  addEventListener(`pointermove`, (e) => {
    vS &&= ((gS += (e.clientX - vS[0]) * 0.005), (_S = Math.max(-0.25, Math.min(0.7, _S + (e.clientY - vS[1]) * 0.003))), [e.clientX, e.clientY]);
  }),
  addEventListener(`pointerup`, () => (vS = null)));
var yS = 0,
  bS = `find`,
  xS = 0,
  SS = 0,
  CS = null,
  wS = [],
  TS = new lo(),
  ES = new hf({ vertexColors: !0, roughness: 0.8 });
function eC(e, t) {
  ((CS = e == null ? null : { x: e, z: t }), (TS.visible = !!CS), CS && TS.position.set(e, _2(e, t), t), (_9 = -9));
}
function tC(e) {
  let t = pb.snap(...e);
  return [W.nodes[t * 2], W.nodes[t * 2 + 1]];
}
function nC(e) {
  ((yS = e),
    (bS = `find`),
    (eS.visible = !1),
    wS.forEach((e) => h7.remove(e.m)),
    (wS = []),
    e >= t9.length ? ((S7 = !1), eC(null)) : ((S7 = !0), (C7 = null), eC(...t9[e].A)),
    sC());
}
function rC() {
  ((S7 = !1), (bS = `find`), (eS.visible = !1), wS.forEach((e) => h7.remove(e.m)), (wS = []), eC(null), sC());
}
function iC() {
  let e = [0, 1, 2, 3, 4].findIndex((e) => !f7.stars[e]);
  nC(e < 0 ? 0 : e);
}
function aC(e, t, n) {
  S7 && rC();
  let r = tC([t, n]);
  ((C7 = { n: e, x: r[0], z: r[1] }), eC(C7.x, C7.z), (g9 = pb.route($.x, $.z, C7.x, C7.z)), (_9 = aw), sC());
}
var oC = (e) => `${(e / 60) | 0}:${String((e % 60) | 0).padStart(2, `0`)}`;
function sC() {
  let e = t9[yS],
    t = c7(`#errand`),
    n = f7.stars.reduce((e, t) => e + (t || 0), 0);
  S7
    ? ((t.innerHTML = `<small>Errand ${yS + 1} of ${t9.length}</small><b>${e.t}</b><p>${bS == `find` ? `Pick up at ` + e.an : e.ducks ? `Find the ducklings: ${wS.filter((e) => e.got).length} of ${e.ducks}` : `Take it to ` + e.bn}</p><p class="tm"></p><div class="bs"><button id="stoperr">Stop errands</button></div>`),
      (c7(`#stoperr`).onclick = rC))
    : C7
      ? ((t.innerHTML = `<small>Riding to</small><b>${C7.n}</b><p class="rt">${cC()}</p><div class="bs"><button id="stopgo">Cancel route</button></div>`),
        (c7(`#stopgo`).onclick = () => {
          ((C7 = null), eC(null), sC());
        }))
      : ((t.innerHTML = `<b>Free ride</b><p>${n ? n + ` of 15 errand stars. ` : ``}Go anywhere you like.</p><div class="bs"><button id="pick">Pick a place</button><button id="doerr">I want to do some errands</button></div>`),
        (c7(`#pick`).onclick = () => wC()),
        (c7(`#doerr`).onclick = iC));
}
function cC() {
  let e = g9;
  if (!e) return ``;
  let t = Math.round((e.safe / Math.max(1, e.len)) * 100);
  return `${E7(e.len)}, ${t}% on bike lanes and paths${e.climb > 4 ? `, ${e9(e.climb)} of climbing` : ``}`;
}
function lC(e, t, n = 7e3) {
  let r = c7(`#say`);
  ((r.innerHTML = `<b>${e}</b><p>${t}</p>`), r.classList.add(`show`), clearTimeout(lC.t), (lC.t = setTimeout(() => r.classList.remove(`show`), n)));
}
function uC() {
  let e = null,
    t = 1e9;
  for (let n of wS)
    if (!n.got) {
      let r = Math.hypot(n.x - $.x, n.z - $.z);
      r < t && ((t = r), (e = n));
    }
  e ? eC(e.x, e.z) : dC();
}
function dC() {
  let e = t9[yS],
    t = xS <= SS * 1.08 ? 3 : xS <= SS * 1.5 ? 2 : 1;
  ((f7.stars[yS] = Math.max(f7.stars[yS] || 0, t)),
    d7.set(f7),
    n7.good(),
    lC(`${`★`.repeat(t)}${`☆`.repeat(3 - t)}  ${e.t}`, `${e.ok} <i>${oC(xS)}${t < 3 ? ` (three stars under ${oC(SS * 1.08)})` : ``}</i>`, 9e3));
  let n = yS;
  eS.visible = !1;
  let r = wS;
  ((wS = []), r.forEach((e) => setTimeout(() => h7.remove(e.m), 9e3)), nC(n + 1));
}
var fC = [],
  pC = [],
  mC = -9,
  hC = -99,
  gC = 0,
  _C = [
    `“Good day! Follow the red bricks: two and a half miles, sixteen sites, and not one shortcut.”`,
    `“This Common was set aside in 1634. Cows grazed here before soldiers camped here.”`,
    `“That dome was wood, then Paul Revere’s copper, and now gold.”`,
    `“In the Granary lie Revere, Adams and Hancock. Mind the squirrels, they have no respect.”`,
    `“Ring that bell of yours, cyclist! The colonists would have loved one.”`,
  ],
  vC = [];
function yC(e, t) {
  (vC.push([e, t]), vC.length == 1 && bC());
}
function bC() {
  let [e, t] = vC[0],
    n = c7(`#toast`);
  ((n.innerHTML = `<b>${e}</b><span>${t}</span>`),
    n.classList.add(`show`),
    setTimeout(() => {
      (n.classList.remove(`show`),
        setTimeout(() => {
          (vC.shift(), vC.length && bC());
        }, 500));
    }, 5200));
}
var xC = c7(`#mini`),
  SC = xC.getContext(`2d`);
function CC(e, t, n, r, i, a, o, s) {
  (e.save(),
    (e.fillStyle = `#e6dfd0`),
    e.fillRect(0, 0, t, n),
    e.translate(t / 2, n / 2),
    e.scale(r, r),
    e.rotate(o),
    e.translate(-i, -a),
    (e.imageSmoothingEnabled = !0),
    e.drawImage(C4, MAP.x0, MAP.z0, MAP.w, MAP.h),
    g9 &&
      ((e.strokeStyle = `#e8620c`),
      (e.lineWidth = (s ? 5 : 4.5) / r),
      (e.lineJoin = e.lineCap = `round`),
      e.beginPath(),
      e.moveTo($.x, $.z),
      g9.p.slice(1).forEach((t) => e.lineTo(...t)),
      e.stroke()),
    (e.fillStyle = `#1f6fb2`));
  for (let t of W.allDocks) (e.beginPath(), e.arc(t.x, t.z, 3.2 / r, 0, 7), e.fill());
  (CS && ((e.fillStyle = `#e8620c`), (e.strokeStyle = `#fff`), (e.lineWidth = 2 / r), e.beginPath(), e.arc(CS.x, CS.z, 7 / r, 0, 7), e.fill(), e.stroke()),
    e.save(),
    e.translate($.x, $.z),
    e.rotate($.h),
    e.scale(1 / r, 1 / r),
    (e.fillStyle = `#16283c`),
    (e.strokeStyle = `#fff`),
    (e.lineWidth = 2.5),
    e.beginPath(),
    e.moveTo(11, 0),
    e.lineTo(-8, 7),
    e.lineTo(-4, 0),
    e.lineTo(-8, -7),
    e.closePath(),
    e.stroke(),
    e.fill(),
    e.restore(),
    e.restore());
  {
    let r = s ? 0 : t / 2 - t * 0.085,
      i = o - Math.PI / 2,
      a = t * 0.062;
    (e.save(),
      s
        ? e.translate(30 * (t / e.canvas.clientWidth || 1), 40 * (t / e.canvas.clientWidth || 1))
        : e.translate(t / 2 + Math.cos(i) * r, n / 2 + Math.sin(i) * r));
    let c = s ? 16 * (t / e.canvas.clientWidth || 1) : a;
    ((e.fillStyle = `#a8432f`),
      (e.strokeStyle = `#fbf6ea`),
      (e.lineWidth = c * 0.22),
      e.beginPath(),
      e.arc(0, 0, c, 0, 7),
      e.fill(),
      e.stroke(),
      e.save(),
      e.rotate(i + Math.PI / 2),
      e.beginPath(),
      e.moveTo(0, -c * 1.75),
      e.lineTo(c * 0.55, -c * 0.9),
      e.lineTo(-c * 0.55, -c * 0.9),
      e.closePath(),
      e.fill(),
      e.restore(),
      (e.fillStyle = `#fff`),
      (e.font = `700 ${c * 1.35}px "Avenir Next","Segoe UI",sans-serif`),
      (e.textAlign = `center`),
      (e.textBaseline = `middle`),
      e.fillText(`N`, 0, c * 0.08),
      e.restore());
  }
}
// ---- the big map: drag to pan, wheel or pinch to zoom, tap for a place or a pin
var MV = { x: 0, z: 0, k: 0, sel: null, pts: new Map(), moved: 0 };
function mapFit() {
  let c = c7(`#bigmap canvas`),
    n = Math.min(devicePixelRatio || 1, 2),
    r = c.getBoundingClientRect();
  ((c.width = r.width * n), (c.height = r.height * n), (MV.w = r.width), (MV.h = r.height), (MV.n = n));
  MV.min = Math.min(r.width / MAP.w, r.height / MAP.h);
}
function mapDraw() {
  let c = c7(`#bigmap canvas`),
    i = c.getContext(`2d`),
    n = MV.n,
    hw_ = MV.w / 2 / MV.k,
    hh = MV.h / 2 / MV.k;
  MV.k = Math.max(MV.min, Math.min(3, MV.k));
  ((MV.x = Math.max(MAP.x0, Math.min(MAP.x0 + MAP.w, MV.x))), (MV.z = Math.max(MAP.z0, Math.min(MAP.z0 + MAP.h, MV.z))));
  CC(i, c.width, c.height, MV.k * n, MV.x, MV.z, 0, !0);
  let X = (x) => (x - MV.x) * MV.k * n + c.width / 2,
    Z = (z) => (z - MV.z) * MV.k * n + c.height / 2,
    used = [],
    fits = (x, y, w, h) => {
      if (used.some((e) => Math.abs(e[0] - x) < e[2] + w && Math.abs(e[1] - y) < e[3] + h)) return !1;
      return (used.push([x, y, w, h]), !0);
    };
  ((i.textAlign = `center`), (i.textBaseline = `middle`), (i.lineJoin = `round`), (i.strokeStyle = `rgba(255,253,246,.92)`));
  if (MV.k < 1.1) {
    let s = Math.max(12, Math.min(20, 13 + MV.k * 12));
    i.font = `700 ${s * n}px Rockwell,"Roboto Slab",Georgia,serif`;
    for (let [t, x, z] of AREAS)
      (fits(X(x), Z(z), (i.measureText(t).width / 2) * 1.02, s * 0.6 * n),
        (i.lineWidth = 5 * n),
        i.strokeText(t, X(x), Z(z)),
        (i.fillStyle = `#4a6076`),
        i.fillText(t, X(x), Z(z)));
  }
  i.font = `600 ${12.5 * n}px "Avenir Next",Avenir,"Segoe UI",sans-serif`;
  x7.forEach((e, l) => {
    let x = X(e[1]),
      y = Z(e[2]),
      on = MV.sel?.i === l;
    if (x < -40 || y < -20 || x > c.width + 40 || y > c.height + 20) return;
    ((i.fillStyle = f7.seen.includes(l) ? `#a8432f` : `#16283c`),
      (i.lineWidth = 2.5 * n),
      i.beginPath(),
      i.arc(x, y, (on ? 7 : 4.5) * n, 0, 7),
      i.stroke(),
      i.fill());
    let w = i.measureText(e[0]).width / 2 + 4 * n;
    for (let dy of [15, -15])
      if (on || fits(x, y + dy * n, w, 8 * n)) return ((i.lineWidth = 4 * n), i.strokeText(e[0], x, y + dy * n), i.fillText(e[0], x, y + dy * n));
  });
  if (MV.sel && MV.sel.i === void 0)
    ((i.fillStyle = `#e8620c`), (i.lineWidth = 3 * n), i.beginPath(), i.arc(X(MV.sel.x), Z(MV.sel.z), 7 * n, 0, 7), i.stroke(), i.fill());
  if (MV.k > 1) {
    i.font = `500 ${11.5 * n}px "Avenir Next",Avenir,"Segoe UI",sans-serif`;
    let names = new Set();
    for (let r of W.allRoads.concat(W.hi.roads)) {
      let t = W.names[r.n];
      if (!t || r.k != 1 || names.has(t)) continue;
      for (let e = 2; e < r.p.length; e += 2) {
        let [a, b, d, f] = [r.p[e - 2], r.p[e - 1], r.p[e], r.p[e + 1]],
          x = (a + d) / 2,
          z = (b + f) / 2;
        if (Math.abs(x - MV.x) > hw_ || Math.abs(z - MV.z) > hh || Math.hypot(d - a, f - b) * MV.k < 60) continue;
        let w = i.measureText(t).width / 2;
        if (!fits(X(x), Z(z), w * 0.8, w * 0.45)) continue;
        let g = Math.atan2(f - b, d - a);
        (Math.abs(g) > Math.PI / 2 && (g += Math.PI),
          i.save(),
          i.translate(X(x), Z(z)),
          i.rotate(g),
          (i.lineWidth = 3.5 * n),
          i.strokeText(t, 0, 0),
          (i.fillStyle = `#5b6470`),
          i.fillText(t, 0, 0),
          i.restore(),
          names.add(t));
        break;
      }
    }
  }
}
function mapPick(s) {
  MV.sel = s;
  let e = c7(`#mp`);
  e.classList.toggle(`show`, !!s);
  if (!s) return mapDraw();
  ((e.querySelector(`b`).textContent = s.n || `Dropped pin`),
    (e.querySelector(`p`).textContent = s.t || `Anywhere on the map works. You start from the nearest street or path.`),
    mapDraw());
}
function wC(mode) {
  let e = c7(`#bigmap`),
    book = mode === `book`,
    was = e.classList.contains(`show`);
  if (was && !(book || mode === `map`)) return void e.classList.remove(`show`);
  (e.classList.add(`show`),
    e.classList.toggle(`book`, book),
    c7(`#tabmap`).setAttribute(`aria-pressed`, !book),
    c7(`#tabbook`).setAttribute(`aria-pressed`, book));
  if (book) return stampBook();
  mapFit();
  was || ((MV.x = $.x), (MV.z = $.z), (MV.k = Math.max(MV.min * 1.35, 0.42)));
  mapPick(null);
}
function jump(x, z) {
  let e = tC([x, z]);
  (window.__g.tele(e[0], e[1], Math.atan2(z - e[1], x - e[0])),
    ($.walk = !1),
    ($.mount = null),
    ($.stuck = 0),
    blocks.tick($.x, $.z, 0),
    CS && ((g9 = pb.route($.x, $.z, CS.x, CS.z)), (_9 = aw)));
}
{
  let c = c7(`#bigmap canvas`),
    at = (e) => {
      let r = c.getBoundingClientRect();
      return [(e.clientX - r.left - MV.w / 2) / MV.k + MV.x, (e.clientY - r.top - MV.h / 2) / MV.k + MV.z];
    },
    zoom = (f, e) => {
      let a = e ? at(e) : [MV.x, MV.z],
        k = Math.max(MV.min, Math.min(3, MV.k * f)),
        g = MV.k / k;
      ((MV.x = a[0] + (MV.x - a[0]) * g), (MV.z = a[1] + (MV.z - a[1]) * g), (MV.k = k), mapDraw());
    };
  ((c.onpointerdown = (e) => {
    (c.setPointerCapture(e.pointerId), MV.pts.size || (MV.moved = 0), MV.pts.set(e.pointerId, [e.clientX, e.clientY]));
  }),
    (c.onpointermove = (e) => {
      let p = MV.pts.get(e.pointerId);
      if (!p) return;
      let q_ = [e.clientX, e.clientY],
        o = [...MV.pts].find((t) => t[0] != e.pointerId)?.[1];
      ((MV.moved += Math.hypot(q_[0] - p[0], q_[1] - p[1])), MV.pts.set(e.pointerId, q_));
      if (MV.moved < 6) return;
      let s = o ? 0.5 : 1;
      ((MV.x -= ((q_[0] - p[0]) / MV.k) * s), (MV.z -= ((q_[1] - p[1]) / MV.k) * s));
      o
        ? zoom(Math.hypot(q_[0] - o[0], q_[1] - o[1]) / Math.max(1, Math.hypot(p[0] - o[0], p[1] - o[1])), {
            clientX: (q_[0] + o[0]) / 2,
            clientY: (q_[1] + o[1]) / 2,
          })
        : mapDraw();
    }),
    (c.onpointercancel = c.onpointerup =
      (e) => {
        MV.pts.delete(e.pointerId);
        if (e.type == `pointercancel` || MV.moved >= 6 || MV.pts.size) return;
        let [x, z] = at(e),
          b = null,
          d = 24 / MV.k;
        x7.forEach((e, i) => {
          let t = Math.hypot(e[1] - x, e[2] - z);
          t < d && ((d = t), (b = { n: e[0], x: e[1], z: e[2], t: e[4], i }));
        });
        mapPick(b || { x, z });
      }),
    c.addEventListener(`wheel`, (e) => (e.preventDefault(), zoom(Math.exp(-e.deltaY * 0.0016), e)), { passive: !1 }),
    (c7(`#zin`).onclick = () => zoom(1.5)),
    (c7(`#zout`).onclick = () => zoom(1 / 1.5)),
    (c7(`#go`).onclick = () => {
      let s = MV.sel;
      (wC(), aC(s.n || `your pin`, s.x, s.z));
    }),
    (c7(`#jump`).onclick = () => {
      let s = MV.sel;
      (wC(), jump(s.x, s.z));
    }),
    (c7(`#tabmap`).onclick = () => wC(`map`)),
    (c7(`#tabbook`).onclick = () => wC(`book`)),
    addEventListener(`resize`, () => c7(`#bigmap`).classList.contains(`show`) && !c7(`#bigmap`).classList.contains(`book`) && (mapFit(), mapDraw())));
}
// ---- stamp book: one ink stamp for every place visited, grouped by neighborhood
function stampBook() {
  let g = new Map(AREAS.map((e) => [e[0], []]));
  x7.forEach((e, i) => {
    let b = AREAS.reduce((t, n) => (Math.hypot(n[1] - e[1], n[2] - e[2]) < Math.hypot(t[1] - e[1], t[2] - e[2]) ? n : t));
    g.get(b[0]).push([e, i]);
  });
  let h = `<h2>${f7.seen.length} of ${x7.length} stamps</h2><p class="lead">Ride up to a place and it gets stamped. Tap any place to see it on the map.</p>`;
  for (let [n, l] of g) {
    if (!l.length) continue;
    let got = l.filter((e) => f7.seen.includes(e[1])).length;
    h +=
      `<h3>${n} <span>${got}/${l.length}</span></h3><div class="stamps">` +
      l
        .map(([e, i]) => `<button data-i="${i}" class="${f7.seen.includes(i) ? `got` : ``}" style="--t:${((i * 37) % 13) - 6}deg"><b>${e[0]}</b></button>`)
        .join(``) +
      `</div>`;
  }
  c7(`#book`).innerHTML = h;
  c7(`#book`).onclick = (e) => {
    let t = e.target.closest(`button`);
    if (!t) return;
    let i = +t.dataset.i,
      p = x7[i];
    (wC(`map`), (MV.x = p[1]), (MV.z = p[2]), (MV.k = 0.9), mapPick({ n: p[0], x: p[1], z: p[2], t: p[4], i }));
  };
}
// ---- photo mode: time stops, the camera is yours
var PH = {
  on: !1,
  toggle() {
    ((PH.on = !PH.on), document.body.classList.toggle(`photo`, PH.on));
    if (PH.on) {
      let d = g7.position.clone().sub(new B($.x, $.cy + 1.1, $.z));
      ((PH.r = Math.min(9, Math.max(2.2, d.length()))),
        (PH.a = Math.atan2(d.z, d.x)),
        (PH.e = Math.asin(Math.max(-0.2, Math.min(1.2, d.y / d.length())))),
        (PH.f = 46),
        (PH.y = 1.1),
        (PH.d = 1));
      for (let e in iS) iS[e] = 0;
    } else (c7(`#shot`).classList.remove(`show`), (hS = !0));
  },
  frame() {
    if (!PH.d) return;
    PH.d = 0;
    let c = Math.cos(PH.e) * PH.r,
      x = $.x + Math.cos(PH.a) * c,
      z = $.z + Math.sin(PH.a) * c,
      y = Math.max(q(x, z) + 0.25, $.cy + PH.y + Math.sin(PH.e) * PH.r);
    (g7.position.set(x, y, z),
      (g7.fov = PH.f),
      g7.updateProjectionMatrix(),
      g7.lookAt($.x, $.cy + PH.y, $.z),
      (m7.shadowMap.needsUpdate = !0),
      m7.render(h7, g7));
  },
  async snap() {
    let k = _7;
    ((_7 = Math.max(2, devicePixelRatio || 1)), v7(), (PH.d = 1), PH.frame());
    let b = await new Promise((e) => p7.toBlob(e, `image/jpeg`, 0.93));
    ((_7 = k), v7(), (PH.d = 1), n7.blip?.(1800, 0.05, 0.05, `square`));
    if (!b) return;
    let i = c7(`#shot img`);
    (i.src && URL.revokeObjectURL(i.src), (i.src = URL.createObjectURL(b)), c7(`#shot`).classList.add(`show`));
  },
};
{
  let pts = new Map();
  (p7.addEventListener(`pointerdown`, (e) => PH.on && pts.set(e.pointerId, [e.clientX, e.clientY])),
    addEventListener(`pointermove`, (e) => {
      let p = PH.on && pts.get(e.pointerId);
      if (!p) return;
      let o = [...pts].find((t) => t[0] != e.pointerId)?.[1];
      if (o) PH.r = Math.max(1.4, Math.min(24, (PH.r * Math.hypot(p[0] - o[0], p[1] - o[1])) / Math.max(1, Math.hypot(e.clientX - o[0], e.clientY - o[1]))));
      else ((PH.a += (e.clientX - p[0]) * 0.006), (PH.e = Math.max(-0.12, Math.min(1.35, PH.e + (e.clientY - p[1]) * 0.005))));
      (pts.set(e.pointerId, [e.clientX, e.clientY]), (PH.d = 1));
    }));
  for (let t of [`pointerup`, `pointercancel`]) addEventListener(t, (e) => pts.delete(e.pointerId));
  (p7.addEventListener(`wheel`, (e) => PH.on && ((PH.r = Math.max(1.4, Math.min(24, PH.r * Math.exp(e.deltaY * 0.001)))), (PH.d = 1)), { passive: !0 }),
    (c7(`#photob`).onclick = () => PH.toggle()),
    (c7(`#phx`).onclick = () => PH.toggle()),
    (c7(`#phgo`).onclick = () => PH.snap()),
    (c7(`#shotx`).onclick = () => c7(`#shot`).classList.remove(`show`)),
    (c7(`#phz`).oninput = (e) => ((PH.f = 90 - e.target.value), (PH.d = 1))));
}
function TC(e) {
  ((y9 = e), r9.set(e), i9.setNight(l7.night.value), o9.setNight(l7.night.value), (tS.intensity = l7.night.value > 0.5 ? 60 : 0), EC(`t`, e), u9.time(e));
}
var EC = (e, t) => document.querySelectorAll(`[data-${e}]`).forEach((n) => n.setAttribute(`aria-pressed`, n.dataset[e] == t));
function ew(e) {
  w7 = f7.season = e;
  let t = l5[e];
  ((l7.snow.value = t.snow),
    (l7.leaf.value = +(e == `fall`)),
    l7.grass.value.setRGB(...t.grass),
    f9.season(t),
    i9.season(t),
    p9.season(t),
    m9.season(t, e),
    l9.set(!0),
    deco.season(e),
    (blocks.last = [1e9, 1e9]),
    a9.setSeason(e, t),
    (jetOff = !!t.ice),
    jetMat && (jetMat.visible = !jetOff),
    fest?.set(e));
  for (let e of n9.ponds)
    (e.material.color.set(t.ice ? 0xcfdde4 : 2902604),
      (e.material.roughness = t.ice ? 0.42 : 0.12),
      (e.material.metalness = t.ice ? 0 : 0.25),
      e.material.normalScale.setScalar(t.ice ? 0.02 : 0.16));
  (d9.set(t.drift), rS(), EC(`season`, e), u9.season(e), d7.set(f7));
}
function tw(e, t) {
  ((f7.who = e), (f7.sex = t), rS(), u9.who(e, t), d7.set(f7));
}
function gfx(e, save = !0) {
  ((reachK = e == `light` ? 0.6 : 1),
    (litterU.uFine.value = +(e != `light`)),
    (gfx.cap = e == `light` ? 0.9 : 1.5),
    (_7 = Math.min(devicePixelRatio || 1, gfx.cap)),
    v7(),
    (blocks.last = [1e9, 1e9]),
    f9 && f9(1e6, 1e6),
    EC(`gfx`, e));
  save && ((f7.gfx = e), d7.set(f7));
}
function nw(e) {
  ((f7.units = e), EC(`units`, e), (c7(`#unit`).textContent = e == `kmh` ? `km/h` : `mph`), d7.set(f7), v9 == `ride` && sC());
}
var rw = 0,
  iw = 0,
  aw = 0,
  ow = 0,
  sw = 60,
  cw = 0;
// The wheels meet a curb one at a time. With some speed the rider lifts the front wheel and lets the back one bump
// up; from a standstill they put a foot down, lift the front up, roll on, and hitch the back wheel after it.
// A glancing hit scrapes along the edge. Returns true when the bike is held for this step.
function curb(ox, oz, dt, keys) {
  let dir = $.v < 0 ? -1 : 1,
    c = Math.cos($.h),
    s = Math.sin($.h),
    A = 0.54 * dir,
    dx = $.x - ox,
    dz = $.z - oz,
    m = $.mount,
    hop = $.y - ($.gy ?? $.y),
    h = (a) => _2($.x + c * a, $.z + s * a, $.y),
    f0 = _2(ox + c * A, oz + s * A, $.y),
    f1 = h(A),
    b0 = _2(ox - c * A, oz - s * A, $.y),
    b1 = h(-A),
    up = f1 - f0 - hop,
    upB = b1 - b0 - hop,
    flat = (x, z) => _2(x, z, $.y) - q(x, z) < 0.01;
  if (up > 0.26 && up < 1.2 && flat($.x + c * A, $.z + s * A)) up = 0.17;
  if (m) {
    m.t += dt;
    if (keys.back && m.step) return (($.mount = null), !1);
    if (m.t > 3.5) $.mount = null;
    if (m.step && !m.front) {
      // foot down, then the front wheel goes up
      if (!keys.go) m.t = Math.min(m.t, 0.3);
      $.lift = Math.max(0, Math.min(0.17, (m.t - 0.35) * 0.6));
      if (m.t < 0.72) return (($.x = ox), ($.z = oz), ($.v = 0), !0);
      $.v = 0.95;
      up > 0.07 && ((m.front = m.t), n7.thump(0.2));
      return !1;
    }
    if (m.step) {
      $.lift *= Math.exp(-dt * 7);
      if (upB > 0.07)
        return (
          (m.hold = (m.hold || 0) + dt),
          m.hold < 0.32 ? (($.x = ox), ($.z = oz), ($.v = 0), !0) : (($.v = 1.3), ($.kick = 0.05), n7.thump(0.25), ($.mount = null), !1)
        );
      return (keys.go && ($.v = Math.max($.v, 0.95)), !1);
    }
    if (upB > 0.07)
      (($.kick = 0.045 + Math.min(0.05, Math.abs($.v) * 0.008)), ($.v *= 0.93), n7.thump(0.35 + Math.min(0.4, Math.abs($.v) * 0.06)), ($.mount = null));
  }
  if (!m && up > 0.07 && flat($.x + c * A, $.z + s * A)) {
    // which way does the edge face?
    let gx = 0,
      gz = 0;
    for (let i = 0; i < 12; i++) {
      let a = (i / 12) * 6.283,
        H = _2($.x + c * A + Math.cos(a) * 0.3, $.z + s * A + Math.sin(a) * 0.3, $.y);
      ((gx += Math.cos(a) * H), (gz += Math.sin(a) * H));
    }
    let gl_ = Math.hypot(gx, gz) || 1,
      into = ((c * gx + s * gz) / gl_) * dir,
      sp = Math.abs($.v);
    if (into < 0.34 && into > -0.2 && sp > 0.6 && ($.rub = ($.rub || 0) + dt) < 0.45) {
      let side = Math.sign(c * gz - s * gx) * dir;
      (($.x = ox + dx * 0.9 - (gx / gl_) * 0.012), ($.z = oz + dz * 0.9 - (gz / gl_) * 0.012), ($.h -= side * dt * 1.6), ($.v *= 1 - dt * 0.9));
      $.rub < dt * 2 && n7.thump(0.25);
      return !1;
    }
    $.rub = 0;
    if (sp < 2.3)
      return (
        ($.x = ox),
        ($.z = oz),
        ($.v = 0),
        sp > 0.9 && n7.thump(0.3),
        keys.go && dir > 0
          ? ($.mount = { t: 0, step: !0 })
          : dir < 0 && keys.back && (($.push = ($.push || 0) + dt) > 0.4 ? (($.push = 0), ($.x += dx * 3), ($.z += dz * 3)) : 0),
        !0
      );
    (($.mount = { t: 0 }),
      ($.v *= 0.8 + 0.1 * Math.min(1, into)),
      ($.kick = 0.02),
      n7.thump(0.25 + Math.min(0.5, sp * 0.06)),
      ($.shake = Math.max($.shake, 0.012)));
  } else if (!up || up < 0.02) $.rub = Math.max(0, ($.rub || 0) - dt * 0.5);
  // off the edge: front wheel drops, then the back
  if (f1 - f0 < -0.07 && hop < 0.05) (($.kick = -0.022), n7.thump(0.18), ($.mount = null));
  if (b1 - b0 < -0.07 && hop < 0.05) (($.kick = -0.03), n7.thump(0.26));
  // see a curb coming with some speed: weight back, front wheel light
  if (!m?.step) {
    let near = 0;
    if ($.v > 2.3 && hop < 0.05) for (let a = 0.2; a < 0.75; a += 0.18) h(A + a) - f1 > 0.07 && flat($.x + c * (A + a), $.z + s * (A + a)) && (near = 1);
    let want = near ? 0.13 : 0;
    $.lift = ($.lift || 0) + (want - ($.lift || 0)) * Math.min(1, dt * (near ? 16 : 7));
  }
  return !1;
}
function lw(e, t = !0) {
  ((aw += e),
    (l7.time.value = aw),
    h9 && h9.wave.offset.set(aw * 0.012, aw * 0.008),
    v9 == `ride`
      ? ((function (e) {
          let t = iS.w || aS.go ? 1 : 0,
            n = iS.s || aS.br ? 1 : 0,
            r = iS.sp || aS.go > 1,
            i = $.up ? (deckHit.k % 4 ? T4.ROAD : T4.PATH) : E4($.x, $.z),
            a = i == T4.GRASS,
            o = lS($.x + Math.cos($.h) * 0.7, $.z + Math.sin($.h) * 0.7) - lS($.x - Math.cos($.h) * 0.7, $.z - Math.sin($.h) * 0.7),
            s = Math.max(-0.3, Math.min(0.3, o / 1.4));
          $.gr = ($.gr || 0) + (s - ($.gr || 0)) * Math.min(1, e * 6);
          let c = { kid: 0.88, older: 0.88, parent: 0.94, adult: 1 }[f7.who],
            S_ = { go: t, back: n },
            l = ($.walk ? 1.25 : r ? 11.5 : 7.6) * c * (a && !$.walk ? 0.62 : 1) * (1 - Math.max(-0.6, Math.min(0.55, $.gr * 4.2))),
            u = t ? (r ? 4.6 : 3.4) * Math.max(0, 1 - $.v / l) : 0;
          (($.v += u * e),
            $.y <= $.gy + 0.05 && (t || Math.abs($.v) > 0.25) && !n && ($.v -= 9.8 * $.gr * ($.gr > 0 ? 0.45 : 0.6) * e),
            ($.v -= (n && $.v > 0 ? 9 : 0) * e),
            n && $.v <= 0.05
              ? ($.v = Math.max(-1.6, $.v - 2.5 * e))
              : $.v > 0
                ? ($.v = Math.max(0, $.v - (0.25 + $.v * $.v * 0.006 + ($.v > l ? 3 : 0)) * e))
                : $.v < 0 && !n && ($.v = Math.min(0, $.v + 4 * e)));
          let d = Math.max(-1, Math.min(1, +!!iS.d - !!iS.a + aS.x)),
            f = 0.62 / (1 + Math.abs($.v) * 0.16);
          $.st += (d * f - $.st) * Math.min(1, e * (d ? 5.5 : 8));
          let p = ($.v * Math.tan($.st)) / 1.08;
          $.h += p * e;
          let m = Math.max(-0.55, Math.min(0.55, Math.atan(($.v * p) / 9.8) * 1.15));
          $.lean += (m - $.lean) * Math.min(1, e * 8);
          let h = Math.max(1, Math.ceil((Math.abs($.v) * e) / 0.25)),
            g = !1;
          for (let t = 0; t < h; t++) {
            let t = $.x,
              n = $.z,
              r = _2(t, n, $.y);
            (($.x += (Math.cos($.h) * $.v * e) / h), ($.z += (Math.sin($.h) * $.v * e) / h));
            if (curb(t, n, e / h, S_)) {
              g = !0;
              break;
            }
            let o = m2($, $.walk ? 0.3 : 0.5, $.y - r);
            for (let e of m9.extra)
              if (e.act && Math.abs(e.x - $.x) < 1 && Math.abs(e.z - $.z) < 1) {
                let t = $.x - e.x,
                  n = $.z - e.z,
                  r = Math.hypot(t, n),
                  // people who stand still let a rider on foot squeeze by
                  R = $.slip > 0 ? 0.35 : 0.8;
                r < R && r > 0.01 && (($.x += (t / r) * (R - r)), ($.z += (n / r) * (R - r)), (o = { nx: t / r, nz: n / r, kind: 5 }));
              }
            o && ($.touch = 1);
            for (let e of p9.riders)
              if (e.on && nearLevel(e, $) && Math.abs(e.x - $.x) < 2 && Math.abs(e.z - $.z) < 2) {
                let t = $.x - e.x,
                  n = $.z - e.z,
                  r = Math.hypot(t, n);
                r < 0.95 && r > 0.01 && (($.x += (t / r) * (0.95 - r)), ($.z += (n / r) * (0.95 - r)), (o = { nx: t / r, nz: n / r, kind: 5 }));
              }
            for (let e of p9.cars)
              if (!(!e.e || !nearLevel(e, $) || Math.abs(e.x - $.x) > 7 || Math.abs(e.z - $.z) > 7))
                for (let k = -2; k < 3; k++) {
                  let t = (k * (e.hl - 0.95)) / 2,
                    n = $.x - e.x - Math.cos(e.h) * t,
                    r = $.z - e.z - Math.sin(e.h) * t,
                    i = Math.hypot(n, r);
                  i < 1.45 && i > 0.01 && (($.x += (n / i) * (1.45 - i)), ($.z += (r / i) * (1.45 - i)), (o = { nx: n / i, nz: r / i, kind: 4 }));
                }
            if (o) {
              let e = -(Math.cos($.h) * o.nx + Math.sin($.h) * o.nz) * Math.sign($.v || 1);
              if (e > 0.15) {
                let t = Math.abs($.v) * e;
                (t > 2.5 && (n7.thump(), ($.shake = Math.min(0.09, t * 0.012)), ($.bumps = ($.bumps || 0) + 1)), ($.v *= 1 - Math.min(0.96, e * 1.15)));
                let n = Math.cos($.h) * o.nz - Math.sin($.h) * o.nx;
                $.h += Math.sign(n || 1) * Math.min(0.5, e) * 0.12;
              }
              break;
            }
          }
          // held up against something: get off and walk the bike through, back on once there is room
          $.stuck = $.touch && t && Math.abs($.v) < 1.3 ? ($.stuck || 0) + e : Math.max(0, ($.stuck || 0) - e * 0.7);
          $.slip = $.walk && $.stuck > 1.5 ? 2.5 : Math.max(0, ($.slip || 0) - e);
          if (!$.walk && $.stuck > 0.55) (($.walk = !0), ($.free = 0));
          else if ($.walk) {
            let r = m2({ x: $.x, z: $.z, y: $.y }, 0.56, 0);
            (($.free = r || $.touch ? 0 : $.free + e), $.free > 0.7 && (($.walk = !1), ($.stuck = 0)));
          }
          $.touch = 0;
          let still = $.y <= $.gy + 0.05 && !$.walk && (($.mount && $.mount.step && $.mount.t < 1.2) || (Math.abs($.v) < 0.45 && !t));
          (($.ft = ($.ft || 0) + (+still - ($.ft || 0)) * Math.min(1, e * (still ? 6 : 9))),
            ($.wk = ($.wk || 0) + (+!!$.walk - ($.wk || 0)) * Math.min(1, e * 5)),
            ($.wph = ($.wph || 0) + $.v * e * 4.2));
          (($.x = Math.max(MAP.x0 + 12, Math.min(MAP.x0 + MAP.w - 12, $.x))),
            ($.z = Math.max(MAP.z0 + 12, Math.min(MAP.z0 + MAP.h - 12, $.z))),
            $.gy,
            ($.gy = _2($.x, $.z, $.y)),
            ($.vy -= 9.8 * e),
            ($.y += $.vy * e),
            ($.y <= $.gy || ($.vy <= 0 && $.y - $.gy < 0.15 && $.vy > -1.2)) && (($.y = $.gy), ($.vy = 0)),
            ($.ly = $.y),
            ($.up = aloft($.x, $.z, $.y, 0.1)),
            ($.pitch += (Math.atan(s) - $.pitch) * Math.min(1, e * 8)));
          let _ = t && $.v >= 0;
          (($.w = ($.w || 0) + ($.v * e) / 0.33),
            _ && !$.walk && !$.mount?.step && ($.ck -= Math.min(9.5, 2 + $.v * 0.85) * e),
            ($.pedal = _ && !$.walk),
            // on foot, wheeling the bike forward
            ($.wheel = t && !!$.walk),
            n7.ride(Math.abs($.v), !_, e, $.walk ? 4 : i, $.dist || 0),
            crumbs?.roll(e, i),
            ($.dist = ($.dist || 0) + Math.abs($.v) * e));
          let v = i == T4.GRASS ? 0.0105 : i == T4.ROAD ? 0.0018 : i == T4.PATH ? 0.0032 : 0.0026,
            y = $.dist;
          (($.rough = ($.rough || 0) + (v * Math.min(1, Math.abs($.v) / 3) - ($.rough || 0)) * Math.min(1, e * 3)),
            ($.bob = $.rough * (Math.sin(y * 2.9) + 0.55 * Math.sin(y * 5.3 + 1.2) + 0.3 * Math.sin(y * 8.1 + 0.4))),
            ($.wob = a ? $.rough * 0.9 * Math.sin(y * 1.7) : 0),
            ($.kv = ($.kv || 0) + (($.kick || 0) * 9 - ($.sus || 0) * 190 - ($.kv || 0) * 17) * e),
            ($.kick &&= (($.kv += $.kick * 9), 0)),
            ($.sus = ($.sus || 0) + $.kv * e));
        })(e),
        (function (e, t) {
          bS == `carry` && (xS += e);
          let n = S7 && t9[yS];
          if (
            (C7 &&
              CS &&
              Math.hypot($.x - CS.x, $.z - CS.z) < 9 &&
              (lC(`You made it`, C7.n + (C7.n.endsWith(`.`) ? `` : `.`), 5e3), n7.good(), (C7 = null), eC(null), sC()),
            CS && n)
          ) {
            let e = Math.hypot($.x - CS.x, $.z - CS.z);
            bS == `find` && e < 5 && Math.abs($.v) < 9
              ? (function () {
                  let e = t9[yS];
                  if (
                    ((bS = `carry`),
                    (xS = 0),
                    n7.pick(),
                    lC(e.t, e.go, 8500),
                    (eS.visible = !e.ducks),
                    eS.material.color.set(e.item),
                    eS.material.emissive.set(yS == 4 ? `#ff9a20` : `#000`),
                    e.ducks)
                  ) {
                    SS = 170;
                    let t = [],
                      n = [...pb.main].filter((e) => {
                        let t = W.nodes[e * 2],
                          n = W.nodes[e * 2 + 1];
                        return Math.hypot(t - 250, n + 95) < 150 && t > 120 && t < 390 && [T4.PATH, T4.GRASS].includes(E4(t, n));
                      });
                    for (let r = 0; r < e.ducks; r++) {
                      let e = null,
                        r = -1;
                      for (let i of n) {
                        let n = W.nodes[i * 2],
                          a = W.nodes[i * 2 + 1],
                          o = Math.min(Math.hypot(n - $.x, a - $.z), ...t.map((e) => Math.hypot(e[0] - n, e[1] - a)), 999);
                        o > r && ((r = o), (e = [n, a]));
                      }
                      t.push(e);
                    }
                    let r = r6(`#f0c93e`, `#e07a1f`);
                    for (let e of t) {
                      let t = new gl(r, ES);
                      ((t.castShadow = !0),
                        t.position.set(e[0], _2(...e), e[1]),
                        t.scale.setScalar(1.15),
                        h7.add(t),
                        wS.push({ x: e[0], z: e[1], m: t, got: !1 }));
                    }
                    uC();
                  } else ((SS = pb.route($.x, $.z, ...e.B).len / 7), eC(...e.B));
                  sC();
                })()
              : bS == `carry` && !n.ducks && e < 5 && dC();
          }
          (!fC.length || Math.hypot(fC[0][0] - $.x, fC[0][1] - $.z) > 0.45) && (fC.unshift([$.x, $.z]), (fC.length = Math.min(fC.length, 60)));
          let r = !1;
          for (let n of wS)
            if ((!n.got && Math.hypot(n.x - $.x, n.z - $.z) < 4 && ((n.got = !0), (r = !0), (n.n = wS.filter((e) => e.got).length), n7.quack()), n.got)) {
              let r = fC[Math.min(fC.length - 1, 2 + n.n * 2)] || fC[0],
                i = n.m.position.x,
                a = n.m.position.z,
                o = Math.min(1, e * 7);
              ((n.m.position.x += (r[0] - i) * o), (n.m.position.z += (r[1] - a) * o));
              let s = n.m.position.x - i,
                c = n.m.position.z - a,
                l = Math.hypot(s, c);
              (l > 0.002 && (n.m.rotation.y = -Math.atan2(c, s)),
                (n.m.position.y = _2(n.m.position.x, n.m.position.z) + Math.abs(Math.sin(t * 14 + n.n)) * Math.min(0.12, l * 3)));
            } else ((n.m.rotation.y = t * 0.8), (n.m.position.y = _2(n.x, n.z) + Math.abs(Math.sin(t * 3)) * 0.12));
          r && (sC(), uC(), sC());
          for (let e = 0; e < x7.length; e++) {
            let t = x7[e];
            if (!f7.seen.includes(e) && Math.hypot(t[1] - $.x, t[2] - $.z) < t[3]) {
              (f7.seen.push(e), d7.set(f7), yC(t[0], t[4]), (c7(`#found`).textContent = `${f7.seen.length} of ${x7.length} places`));
              break;
            }
          }
          if (CS && t - _9 > 2) {
            ((_9 = t), (g9 = (g9 && g9.to === CS && pb.follow(g9, $.x, $.z)) || pb.route($.x, $.z, CS.x, CS.z)), g9 && (g9.to = CS));
            let e = c7(`#errand .rt`);
            e && (e.textContent = cC());
          }
          (CS || (g9 = null),
            t - mC > 0.5 &&
              ((mC = t),
              (function () {
                let e = null,
                  t = 26;
                for (let n of blocks.roadsNear($.x, $.z)) {
                  if (n.n == null || n.n < 0 || !W.names[n.n]) continue;
                  let r = n.p;
                  for (let i = 2; i < r.length; i += 2) {
                    if (Math.min(r[i - 2], r[i]) - $.x > t || $.x - Math.max(r[i - 2], r[i]) > t) continue;
                    let [a, o] = E2($.x, $.z, r[i - 2], r[i - 1], r[i], r[i + 1]),
                      s = Math.hypot(a - $.x, o - $.z);
                    s < t && ((t = s), (e = W.names[n.n]));
                  }
                }
                if (!e) {
                  let t = 1e9;
                  for (let n of x7) {
                    let r = Math.hypot(n[1] - $.x, n[2] - $.z) - n[3];
                    r < t && ((t = r), (e = t < 60 ? n[0] : null));
                  }
                }
                let n = null,
                  r = 24;
                for (let e of blocks.signsNear($.x, $.z)) {
                  let t = Math.hypot(e.x - $.x, e.z - $.z) + (e.k >= 4 ? 5 : 0);
                  t < r && ((r = t), (n = e.n));
                }
                let i = Math.round(($.gr || 0) * 100);
                ((c7(`#where`).innerHTML = `<b></b><span></span>`),
                  (c7(`#where b`).textContent = e || `Boston`),
                  (c7(`#where span`).textContent =
                    (n ? `by ` + n : ``) +
                    (n ? ` · ` : ``) +
                    `elevation ` +
                    e9($.gy) +
                    (Math.abs(i) >= 2 ? `, ${i > 0 ? `climbing` : `downhill`} ${Math.abs(i)}%` : ``)));
              })()),
            a9.near($) && Math.abs($.v) < 4 && t - hC > 16 && ((hC = t), lC(`Freedom Trail guide`, _C[gC++ % _C.length], 8e3)));
        })(e, aw),
        (function (e) {
          !vS && Math.abs($.v) > 1 && ((gS *= 1 - Math.min(1, e * 1.6)), (_S *= 1 - Math.min(1, e * 1.6)));
          let t = $.h + gS,
            n = [4.7, 8.5, 0][dS] + Math.abs($.v) * 0.09,
            r = [1.95, 3.6, 0][dS] + _S * 4;
          if (dS == 2) {
            (g7.position.set($.x + Math.cos($.h) * 0.12, $.cy + 1.72 * Cx[f7.who].scale, $.z + Math.sin($.h) * 0.12),
              g7.up.set(0, 1, 0),
              g7.lookAt($.x + Math.cos(t) * 12, $.cy + 1.45 * Cx[f7.who].scale + _S * -6 + Math.tan($.pitch) * 12, $.z + Math.sin(t) * 12),
              g7.rotateZ(-$.lean * 0.4),
              C9.children.forEach((e) => (e.visible = e !== C9.children[1])),
              (hS = !0));
            return;
          }
          C9.children.forEach((e) => (e.visible = !0));
          let i = n,
            a = h2($.x, $.z, $.x - Math.cos(t) * (i + 0.6), $.z - Math.sin(t) * (i + 0.6));
          ((i = Math.max(1.3, Math.min(i, (i + 0.6) * a - 0.6))), mS.set($.x - Math.cos(t) * i, $.cy + r, $.z - Math.sin(t) * i));
          let o = hS ? 1 : 1 - Math.exp(-e * 9);
          (fS.lerp(mS, o),
            mS.set($.x + Math.cos(t) * 2.4, $.cy + 1.25 * Cx[f7.who].scale - _S * 2 + Math.tan($.pitch) * 0.5, $.z + Math.sin(t) * 2.4),
            pS.lerp(mS, hS ? 1 : 1 - Math.exp(-e * 13)),
            (hS = !1),
            ($.shake *= Math.exp(-e * 7)),
            (fS.y = Math.max(fS.y, q(fS.x, fS.z) + 0.7)),
            g7.position.copy(fS));
          for (let t of p9.cars)
            t.e &&
              nearLevel(t, $) &&
              Math.abs(t.x - fS.x) < 3 &&
              Math.abs(t.z - fS.z) < 3 &&
              ((fS.y += ($.y + 3 - fS.y) * Math.min(1, e * 10)), (g7.position.y = fS.y));
          (u7 || (g7.position.y += Math.sin(performance.now() * 0.028) * $.shake), g7.lookAt(pS));
          let s = 58 + Math.min(12, Math.abs($.v) * 1.05);
          Math.abs(g7.fov - s) > 0.1 && ((g7.fov += (s - g7.fov) * Math.min(1, e * 4)), g7.updateProjectionMatrix());
        })(e))
      : (function (e) {
          let t = Cx[f7.who].scale,
            n = innerHeight <= 520 && g7.aspect > 1,
            r = g7.aspect < 1,
            i = $.h + 0.42 + Math.sin(e * 0.16) * 0.16 + uw,
            a = (r ? 5.2 : 4.7) * (0.55 + 0.45 * t),
            o = $.cy ?? $.y;
          g7.position.set($.x + Math.cos(i) * a, o + 1.35, $.z + Math.sin(i) * a);
          let s = r ? 0 : n ? 1.15 : -1.15;
          (g7.lookAt($.x + Math.sin(i) * s, o + (r ? 0.55 : 1.02), $.z - Math.cos(i) * s),
            g7.fov != 46 && ((g7.fov = 46), g7.updateProjectionMatrix()),
            (fw.x = $.x),
            (fw.z = $.z));
        })(aw, e),
    uS(aw, e),
    railway.tick(e, v9 == `ride` ? $ : { x: g7.position.x, z: g7.position.z }, p9.cars),
    p9.tick(e, v9 == `ride` ? $ : { x: g7.position.x, z: g7.position.z }, pC),
    scenes(v9 == `ride` ? $ : fw),
    fest?.tick(e, aw),
    m9.tick(e, $, aw, !1, p9.cars, v9 != `ride` || Math.abs(gS) > 0.25 || window.__free),
    a9.tick(e, $, aw),
    s9.tick(),
    c9.tick(e, aw, g7),
    n7.heli(c9.near),
    crumbs?.tick(e),
    (function (e) {
      if (!l9.on) return;
      let t = Math.cos($.h),
        n = Math.sin($.h);
      $.y <= $.gy + 0.03 && !$.up
        ? (l9.roll(($.tF ||= {}), $.x + t * 0.54, $.z + n * 0.54, 0.034), l9.roll(($.tB ||= {}), $.x - t * 0.54, $.z - n * 0.54, 0.034))
        : (($.tF = {}), ($.tB = {}));
      // everybody leaves tracks in snow; on a lawn only the rider's own are worth drawing
      if (!l7.snow.value) return l9.tick($, e);
      for (let e of p9.riders)
        if (e.on && !e.up) {
          let t = Math.cos(e.h) * 0.54,
            n = Math.sin(e.h) * 0.54;
          (l9.roll(e.tr[0], e.x + t, e.z + n, 0.032), l9.roll(e.tr[1], e.x - t, e.z - n, 0.032));
        }
      for (let e of p9.cars)
        if (e.e && !e.up && Math.abs(e.x - $.x) < 34 && Math.abs(e.z - $.z) < 34) {
          let t = Math.cos(e.h),
            n = Math.sin(e.h),
            r = (e.tr ||= [{}, {}]);
          for (let i of [0, 1]) {
            let a = i ? 0.76 : -0.76;
            l9.roll(r[i], e.x - t * 1.4 - n * a, e.z - n * 1.4 + t * a, 0.11, 0.85);
          }
        }
      for (let e of m9.ps)
        if (e.dog >= 0 && e.dx !== void 0 && e.e && (e.px === void 0 && ((e.px = e.dx), (e.pz = e.dz)), Math.hypot(e.dx - e.px, e.dz - e.pz) > 0.21)) {
          ((e.px = e.dx), (e.pz = e.dz), (e.pk = !e.pk));
          let t = e.pk ? 0.06 : -0.06;
          l9.dot(e.dx - Math.sin(e.dh) * t, e.dz + Math.cos(e.dh) * t, e.dh, 0.055, 0.045, 0.8);
        }
      l9.tick($, e);
    })(e),
    d9.tick(e, aw),
    (h7.userData.carousel.rotation.y += e * 0.25),
    i9.tick(aw),
    TS.visible && TS.children[1].scale.setScalar(1 + Math.sin(aw * 3) * 0.06));
  let n = v9 == `ride` ? $ : { x: fw.x, z: fw.z };
  if (
    (r9.follow(n),
    f9(n.x, n.z, _7 < 0.9 ? 48 : 66),
    _6(n.x, n.z),
    blocks.tick(n.x, n.z, v9 == `ride` ? 5 : 12),
    t &&
      ((m7.shadowMap.autoUpdate = !1),
      (m7.shadowMap.needsUpdate = (rw = (rw + 1) % (reachK < 1 ? 6 : 3)) == 0 || hS),
      m7.render(h7, g7),
      v9 == `ride` && cw++ % 2 == 0))
  ) {
    c7(`#spd`).textContent = Math.round(Math.abs($.v) * (T7() ? 3.6 : 2.237));
    let e = c7(`#errand .tm`);
    e && bS == `carry` && (e.textContent = oC(xS));
    let t = xC.width;
    CC(SC, t, t, t / 230, $.x + Math.cos($.h) * 32, $.z + Math.sin($.h) * 32, -$.h - Math.PI / 2);
  }
}
var uw = 0,
  dw = null;
{
  let e = c7(`#title`);
  (e.addEventListener(`pointerdown`, (t) => {
    t.target.closest(`button,#opts,.cred`) || ((dw = t.clientX), e.setPointerCapture(t.pointerId));
  }),
    e.addEventListener(`pointermove`, (e) => {
      dw !== null && ((uw -= (e.clientX - dw) * 0.008), (dw = e.clientX));
    }));
  for (let t of [`pointerup`, `pointercancel`]) e.addEventListener(t, () => (dw = null));
}
var fw = { x: 200, z: -90 };
function pw(e) {
  requestAnimationFrame(pw);
  let t = (e - iw) / 1e3;
  if (((iw = e), window.__hold)) return;
  if (PH.on) return PH.frame();
  let n = Math.min(0.05, t || 0.016);
  ((sw += (1 / Math.max(0.001, t) - sw) * 0.04),
    t < 0.3 &&
      v9 == `ride` &&
      (ow = sw < 36 ? ow + n : 0) > 3 &&
      (_7 > 0.65 ? ((_7 = Math.max(0.65, _7 * 0.82)), v7()) : reachK > 0.6 && ((reachK = Math.max(0.6, reachK - 0.2)), (blocks.last = [1e9, 1e9])),
      (ow = 0),
      (sw = 50)),
    lw(n));
}
function mw() {
  ((v9 = `ride`), document.body.classList.add(`ride`), n7.start(), (hS = !0), sC(), setTimeout(() => c7(`#help`).classList.add(`hide`), 14e3), p7.focus());
}
((async () => {
  (v7(),
    await b7(`Laying brick sidewalks`, 12),
    (h9 = n9 = S2(h7, l7)),
    await b7(`Planting the trees`, 55),
    (f9 = (function (e, t, n) {
      let r = Ey.leaf(),
        i = Ey.willow(),
        a = Sy(5),
        o = B,
        s = (e, t, n) => {
          let r = [],
            i = [],
            a = [],
            s = new pi(),
            c = new ga();
          for (let l = 0; l < e; l++) {
            let { c: u, rot: d, w: f = t, h: p = t } = n(l, e);
            s.setFromEuler(c.set(...d));
            let m = [
                [-1, -1],
                [1, -1],
                [1, 1],
                [-1, 1],
              ].map(([e, t]) => new o((e * f) / 2, (t * p) / 2, 0).applyQuaternion(s).add(u)),
              h = m.map((e) =>
                e
                  .clone()
                  .sub(new o(0, 5.6, 0))
                  .normalize(),
              );
            for (let e of [0, 1, 2, 0, 2, 3]) (r.push(...m[e].toArray()), i.push(...h[e].toArray()), a.push([0, 1, 1, 0][e], [0, 0, 1, 1][e]));
          }
          let l = new pc();
          return (l.setAttribute(`position`, new H(r, 3)), l.setAttribute(`normal`, new H(i, 3)), l.setAttribute(`uv`, new H(a, 2)), l);
        },
        c = (e) => () => {
          let t = a() * 6.283,
            n = Math.acos(1 - a() * 1.7),
            r = 3.3 * Math.cbrt(0.25 + 0.75 * a()) * e;
          return { c: new o(Math.sin(n) * Math.cos(t) * r, 7.3 + Math.cos(n) * r * 0.95, Math.sin(n) * Math.sin(t) * r), rot: [a() * 3, a() * 6.28, a() * 3] };
        },
        l = (e, t) => {
          let n = (e / t) * 6.283 * 3.1,
            r = 1 + a() * 2.9,
            i = 3.6 + a() * 1.4;
          return {
            c: new o(Math.cos(n) * r, 8.6 - r * 0.55 - i / 2 + a() * 0.6, Math.sin(n) * r),
            rot: [0, -n + Math.PI / 2 + (a() - 0.5) * 0.8, 0],
            w: 2.4,
            h: i,
          };
        },
        u = { near: s(74, 2.3, c(1)), far: s(16, 4.6, c(0.72)), wn: s(64, 2, l), wf: s(20, 2.6, l) },
        d = (e) => {
          let t = [Y([0, 0, 0], [0.05, 3.6, 0], 0.24, `#5b4d40`, 0.16, e ? 8 : 5)];
          if (e)
            for (let e = 0; e < 6; e++) {
              let n = e * 1.05,
                r = 1.6 + a();
              t.push(Y([0.05, 2.9 + e * 0.25, 0], [Math.cos(n) * r, 5.4 + a() * 1.6, Math.sin(n) * r], 0.1, `#5b4d40`, 0.035, 5));
            }
          return p3(t);
        },
        f = (e) => {
          let t = new hf({ map: e, alphaTest: 0.42, side: 2, roughness: 0.85, envMapIntensity: 0.5 });
          return (
            (t.onBeforeCompile = (e) => {
              ((e.uniforms.uT = n.time),
                (e.vertexShader = e.vertexShader
                  .replace(
                    `#include <common>`,
                    `#include <common>
uniform float uT;`,
                  )
                  .replace(
                    `#include <begin_vertex>`,
                    `#include <begin_vertex>
float sw=sin(uT*1.3+instanceMatrix[3].x*.3+position.y*.6+position.x)*.05*max(0.,position.y-3.);transformed.x+=sw;transformed.z+=sw*.6;`,
                  )),
                (e.fragmentShader = e.fragmentShader
                  .replace(`#include <normal_fragment_begin>`, r1.normal_fragment_begin.replace(`gl_FrontFacing ? 1.0 : - 1.0`, `1.0`))
                  .replace(
                    `#include <emissivemap_fragment>`,
                    `#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*.07;`,
                  )));
            }),
            t
          );
        },
        p = f(r),
        m = f(i),
        h = new hf({ vertexColors: !0, roughness: 1 }),
        g = (t, n, r, i) => {
          let a = new El(t, n, r);
          return ((a.castShadow = i), (a.receiveShadow = !0), (a.frustumCulled = !1), (a.count = 0), a.setColorAt(0, p6.set(`#fff`)), e.add(a), a);
        },
        _ = 4200,
        v = {
          bn: g(d(!0), h, 900, !0),
          bf: g(d(!1), h, _, !1),
          near: g(u.near, p, 900, !0),
          far: g(u.far, p, _, !1),
          wn: g(u.wn, m, 200, !0),
          wf: g(u.wf, m, 200, !1),
        };
      let groups = new Map(),
        seas = null;
      let prep = (t) => {
        for (let e of t)
          (f6.position.set(e.x, q(e.x, e.z) - 0.05, e.z),
            f6.rotation.set(0, e.a, 0),
            f6.scale.set(e.s, e.s * (0.92 + e.c * 0.25), e.s),
            f6.updateMatrix(),
            (e.m = f6.matrix.clone()),
            (e.col = new V()));
        if (seas) for (let n of t) n.col.set(n.w ? seas.willow[(n.c * 2) | 0] : seas.leaves[(n.c * seas.leaves.length) | 0]);
        let g = { t, x: 0, z: 0, r: 0 };
        for (let e of t) ((g.x += e.x / t.length), (g.z += e.z / t.length));
        for (let e of t) g.r = Math.max(g.r, Math.hypot(e.x - g.x, e.z - g.z));
        return g;
      };
      spread(t, (k, l) => groups.set(k, prep(l)));
      let y = 1e9,
        b = 0,
        x = !1,
        S = (e, t) => {
          let n = [Y([0, 0, 0], [0.05, 3.6, 0], 0.24, `#5b4d40`, 0.16, t)],
            r = Sy(9);
          for (let i = 0; i < e; i++) {
            let a = i * 2.4,
              o = 2.7 + (i / e) * 2.4,
              s = 1.5 + r() * 1.5,
              c = [Math.cos(a) * s, o + 1.7 + r() * 1.8, Math.sin(a) * s];
            if ((n.push(Y([0.05, o, 0], c, 0.085, `#5b4d40`, 0.035, 4)), t > 5))
              for (let e = 0; e < 3; e++) {
                let t = a + (e - 1) * 0.8 + r() * 0.4,
                  i = [0.55, 0.75, 1][e],
                  s = [c[0] * i + 0.05, o + (c[1] - o) * i, c[2] * i];
                n.push(
                  Y(s, [s[0] + Math.cos(t) * (0.8 + r() * 0.6), s[1] + 0.7 + r() * 0.8, s[2] + Math.sin(t) * (0.8 + r() * 0.6)], 0.032, `#66574a`, 0.01, 3),
                );
              }
          }
          return p3(n);
        },
        C = [v.bn.geometry, v.bf.geometry],
        w = [S(17, 8), S(9, 4)],
        T = (e, n, r = 95) => {
          if (Math.hypot(e - y, n - b) < 12) return;
          ((y = e), (b = n));
          for (let e in v) v[e].count = 0;
          let i = (e, t, n) => {
            e.count >= e.instanceMatrix.count || (e.setMatrixAt(e.count, t.m), n && e.setColorAt(e.count, t.col), e.count++);
          };
          let lim = 620 * reachK;
          for (let g of groups.values()) {
            let gd = Math.hypot(g.x - e, g.z - n);
            if (gd > lim + g.r) continue;
            for (let a of g.t) {
              let k_ = Math.hypot(a.x - e, a.z - n);
              if (k_ > lim) continue;
              let t = k_ < r;
              (i(t ? v.bn : v.bf, a), x || i(a.w ? (t ? v.wn : v.wf) : t ? v.near : v.far, a, 1));
            }
          }
          for (let e in v) ((v[e].visible = v[e].count > 0), (v[e].instanceMatrix.needsUpdate = !0), (v[e].instanceColor.needsUpdate = !0));
        };
      return (
        (T.season = (e) => {
          ((x = !!e.bare), (v.bn.geometry = x ? w[0] : C[0]), (v.bf.geometry = x ? w[1] : C[1]));
          seas = e;
          for (let g of groups.values()) for (let n of g.t) n.col.set(n.w ? e.willow[(n.c * 2) | 0] : e.leaves[(n.c * e.leaves.length) | 0]);
          y = 1e9;
        }),
        (T.add = (k, l) => {
          l.length && (groups.set(k, prep(l)), (y = 1e9));
        }),
        (T.drop = (k) => {
          groups.delete(k) && (y = 1e9);
        }),
        T
      );
    })(h7, n9.trees, l7)),
    await b7(`Lighting the lamps`, 68),
    (r9 = (function (e, t, n) {
      let r = {
          top: { value: new V() },
          mid: { value: new V() },
          hor: { value: new V() },
          sun: { value: new B() },
          sc: { value: new V() },
          night: n.night,
          t: n.time,
        },
        i = new pf({
          uniforms: r,
          side: 1,
          depthWrite: !1,
          fog: !1,
          stencilWrite: !0,
          stencilRef: 0,
          stencilFunc: 514,
          vertexShader: `varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);gl_Position.z=gl_Position.w*.99999;}`,
          fragmentShader: `varying vec3 vD;uniform vec3 top,mid,hor,sun,sc;uniform float night,t;
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
  void main(){vec3 d=normalize(vD);float y=max(d.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.12,.75,y));float s=max(dot(d,sun),0.);c+=sc*(pow(s,8.)*.22+pow(s,60.)*.35)*(1.-night*.8);c+=sc*smoothstep(.9994,.9998,s)*(night>.6?2.:12.);
  if(d.y>.02){vec2 p=d.xz/(d.y+.12);float k=smoothstep(.5,.82,fb(p*1.1+t*.004));float sh=fb(p*1.1+sun.xz*.12+3.);vec3 cc=mix(mix(hor,vec3(1.),.45),mix(mid,hor,.3)*.8,sh);cc=mix(cc,mid*1.4,step(.6,night));c=mix(c,cc,k*.75*smoothstep(.02,.2,d.y));if(night>.6){vec2 g=floor(d.xz/(d.y+.4)*190.);c+=step(.9975,h(g))*(1.-k)*.8*h(g+3.);}}
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`,
        }),
        a = new gl(new sf(100, 32, 20), i);
      ((a.renderOrder = 400), (a.frustumCulled = !1), e.add(a));
      let o = new Tp(),
        s = new cp();
      ((o.castShadow = !0),
        o.shadow.mapSize.set(2048, 2048),
        Object.assign(o.shadow.camera, { left: -75, right: 75, top: 75, bottom: -75, near: 10, far: 900 }),
        (o.shadow.bias = -4e-4),
        (o.shadow.normalBias = 0.06),
        e.add(o, o.target, s),
        (e.fog = new _o(`#fff`, 250, 2100)));
      let c = new S1(t),
        l = new vo(),
        u = a.clone();
      l.add(u);
      let d = new gl(new id(90, 24), new Tc());
      ((d.rotation.x = -Math.PI / 2), (d.position.y = -3), l.add(d));
      let f,
        p = new B();
      return {
        sun: o,
        set(i) {
          let a = d6[i];
          (p.set(...a.sun).normalize(),
            r.top.value.set(a.top),
            r.mid.value.set(a.mid),
            r.hor.value.set(a.hor),
            r.sun.value.copy(p),
            r.sc.value.set(a.sc),
            (n.night.value = a.night),
            o.color.set(a.sc),
            (o.intensity = a.si),
            (s.intensity = a.hemi[0]),
            s.color.set(a.hemi[1]),
            s.groundColor.set(a.hemi[2]),
            e.fog.color.set(a.fog),
            d.material.color.set(a.fog).multiplyScalar(0.45),
            (t.toneMappingExposure = a.exp));
          let u = t.toneMapping;
          ((t.toneMapping = 0),
            f?.dispose(),
            (f = c.fromScene(l, 0.02, 0.1, 300)),
            (t.toneMapping = u),
            (e.environment = f.texture),
            (e.environmentIntensity = 0.42));
        },
        follow(e) {
          let t = 0.29296875,
            n = Math.round(e.x / t) * t,
            r = Math.round(e.z / t) * t,
            i = Math.round(q(n, r) / t) * t;
          (o.target.position.set(n, i, r), o.position.set(n, i, r).addScaledVector(p, 420));
        },
      };
    })(h7, m7, l7)),
    (i9 = b6(h7, n9, l7)),
    (deco = dresser({ kit, many: h6, lie: d2, q, drop: T2, scene: h7 }, l7)),
    plant(W, n9),
    deco.put(h7, n9),
    await b7(`Waking up the neighbors`, 80),
    pb.init(),
    (l9 = (function (e, t) {
      let n = new ra(mx, mx, { depthBuffer: !1, wrapS: nt, wrapT: nt, magFilter: ot, minFilter: ot, generateMipmaps: !1 });
      t.track.value = n.texture;
      let r = new Cp(0, 1, 1, 0, -1, 1),
        i = new vo(),
        a = new of(1, 1),
        o = new vl(new Float32Array(_x * 4), 4),
        s = new vl(new Float32Array(_x * 2), 2),
        c = new Ep();
      ((c.index = a.index),
        c.setAttribute(`position`, a.attributes.position),
        c.setAttribute(`uv`, a.attributes.uv),
        c.setAttribute(`a`, o),
        c.setAttribute(`b`, s),
        (c.instanceCount = 0));
      let l = new gl(
        c,
        new pf({
          depthTest: !1,
          depthWrite: !1,
          transparent: !0,
          blending: 5,
          blendEquation: 104,
          blendSrc: 201,
          blendDst: 201,
          vertexShader: `attribute vec4 a;attribute vec2 b;varying vec2 u;varying float s;void main(){u=uv*2.-1.;s=b.y;vec2 p=u*a.zw,q=vec2(p.x*cos(b.x)-p.y*sin(b.x),p.x*sin(b.x)+p.y*cos(b.x))+a.xy;gl_Position=vec4(q/64.*2.-1.,0.,1.);}`,
          fragmentShader: `varying vec2 u;varying float s;void main(){float e=s>1.?1.:smoothstep(1.,.55,length(u));float v=min(s,1.)*(s>1.?smoothstep(1.,.5,abs(u.y)):e);gl_FragColor=vec4(v,v,v,1.);}`,
        }),
      );
      l.frustumCulled = !1;
      let u = new gl(
        new of(2, 2),
        new pf({
          depthTest: !1,
          depthWrite: !1,
          transparent: !0,
          blending: 5,
          blendEquation: 102,
          blendSrc: 201,
          blendDst: 201,
          uniforms: { k: { value: 1 / 255 } },
          vertexShader: `void main(){gl_Position=vec4(position.xy,0.,1.);}`,
          fragmentShader: `uniform float k;void main(){gl_FragColor=vec4(vec3(k),0.);}`,
        }),
      );
      ((u.frustumCulled = !1), i.add(u, l));
      let d = 0,
        f = 1e9,
        p = 1e9,
        m = 0,
        h = !1,
        g = (e) => ((e % 64) + 64) % 64,
        _ = new V(0),
        v = new V();
      (new ta(), new ta());
      let y = (e, t, n, r, i, a) => {
          d >= _x || (o.setXYZW(d, e, t, n, r), s.setXY(d++, i, a));
        },
        b = (e, n) => Math.abs(e - t.tc.value.x) < 30 && Math.abs(n - t.tc.value.y) < 30,
        x = () => {
          let t = e.getRenderTarget();
          e.getClearColor(v);
          let r = e.getClearAlpha();
          (e.setRenderTarget(n), e.setClearColor(_, 1), e.clear(!0, !1, !1), e.setClearColor(v, r), e.setRenderTarget(t));
        },
        S = (t, r) => {
          let i = e.getRenderTarget(),
            a = ((((t % gx) + gx) % gx) * mx) / gx,
            o = mx / gx;
          e.getClearColor(v);
          let s = e.getClearAlpha();
          ((n.scissorTest = !0),
            r ? n.scissor.set(0, a, mx, o) : n.scissor.set(a, 0, o, mx),
            e.setRenderTarget(n),
            e.setClearColor(_, 1),
            e.clear(!0, !1, !1),
            e.setClearColor(v, s),
            (n.scissorTest = !1),
            n.scissor.set(0, 0, mx, mx),
            e.setRenderTarget(i));
        };
      return {
        get on() {
          return h;
        },
        set(e) {
          ((h = e), (f = 1e9), (d = 0));
        },
        dot(e, t, n, r, i, a = 0.9) {
          h && b(e, t) && y(g(e), g(t), r, i, n, Math.min(1, a));
        },
        roll(e, t, n, r, i = 0.95) {
          if (!h) return;
          if (e.x === void 0 || Math.hypot(t - e.x, n - e.z) > 2.5) {
            ((e.x = t), (e.z = n));
            return;
          }
          let a = Math.hypot(t - e.x, n - e.z);
          a < 0.12 || (b(t, n) && y(g((t + e.x) / 2), g((n + e.z) / 2), a / 2 + 0.03, r, Math.atan2(n - e.z, t - e.x), 1 + i), (e.x = t), (e.z = n));
        },
        tick(a, g) {
          if (!h) {
            t.tc.value.set(1e6, 1e6);
            return;
          }
          t.tc.value.set(a.x, a.z);
          let _ = Math.floor(a.x / hx),
            v = Math.floor(a.z / hx);
          for ((Math.abs(_ - f) > 6 || Math.abs(v - p) > 6) && (x(), (f = _), (p = v)); f < _;) (f++, S(f + gx / 2 - 1, 0));
          for (; f > _;) (f--, S(f - gx / 2, 0));
          for (; p < v;) (p++, S(p + gx / 2 - 1, 1));
          for (; p > v;) (p--, S(p - gx / 2, 1));
          if (((m += g), (u.visible = m > 0.7), u.visible && (m = 0), !d && !u.visible)) return;
          ((c.instanceCount = d), (l.visible = d > 0), (o.needsUpdate = s.needsUpdate = !0));
          let y = e.getRenderTarget(),
            b = e.autoClear;
          ((e.autoClear = !1), e.setRenderTarget(n), e.render(i, r), e.setRenderTarget(y), (e.autoClear = b), (d = 0));
        },
      };
    })(m7, l7)),
    (s9 = (function (e, t) {
      Sy(31);
      let n = new hf({ vertexColors: !0, roughness: 0.62, metalness: 0.12 }),
        r = new hf({ vertexColors: !0, roughness: 0.95 }),
        root = e,
        lod = {},
        far_ = {
          f0: [ex, tx, 22, 150, 300, 1400],
          f1: [nx, () => Q(new x8(1, 0.05, 0.03), `#4b5550`, [0, 0.7, 0]), 28, 90, 300, 1000],
          f3: [rx, tx, 30, 130, 260, 1400],
          bench: [T3, () => Q(new x8(1.8, 0.5, 0.45), `#3d5540`, [0, 0.35, 0]), 45, 180, 120, 500],
        },
        sigs = [];
      let near = (k, id, list, fn) => {
          let h = (lod[id] ??= v6(root, far_[id][0](), far_[id][1](), n, [], (e, t) => e.fn(e, t), ...far_[id].slice(2)));
          for (let e of list) e.fn = fn;
          k == `core` ? spread(list, (k, l) => h.add(k, l)) : h.add(k, list);
        },
        nh6 = (e, id, geo, m, list, fn, sh = !0) => list.length && h6(e, kit(id, geo), m, list, fn, sh, 130, 170);
      // fences, benches, bins, hydrants, shelters and signal heads of the core or of one block
      let furnish = (e, key, D, sigE) => {
        let i = [[], [], [], [], []];
        for (let e = 0; e < D.fences.length; e += 6) {
          let [t, n, r, a, o, s] = D.fences.slice(e, e + 6),
            c = Math.hypot(r - t, a - n);
          c < 0.3 ||
            E4((t + r) / 2, (n + a) / 2) == 2 ||
            [0, 0.25, 0.5, 0.75, 1].some((e) => db(t + (r - t) * e, n + (a - n) * e).d < 0.6) ||
            (i[o].push({ x: (t + r) / 2, z: (n + a) / 2, a: t, b: n, c: r, d: a, l: c, h: s / 10 }), f2(t, n, r, a, s / 10, o == 1 ? 6 : 1));
        }
        let a = (e, t) => {
          let n = q(e.a, e.b),
            r = q(e.c, e.d);
          (t.position.set(e.x, (n + r) / 2 - 0.02, e.z),
            t.rotation.set(0, -Math.atan2(e.d - e.b, e.c - e.a), Math.atan2(r - n, e.l), `YXZ`),
            t.scale.set(e.l * 1.005, e.h, 1));
        };
        (near(key, `f0`, i[0], a),
          near(key, `f1`, i[1], a),
          near(key, `f3`, i[3], a),
          nh6(
            e,
            `u1`,
            () =>
              w8([
                Q(new x8(1.01, 1.35, 0.36), `#a59d90`, [0, 0.28, 0]),
                Q(new x8(1.02, 0.1, 0.46), `#bdb6a8`, [0, 0.99, 0]),
                ...[0, 1, 2, 3].flatMap((e) =>
                  [0, 1].map((t) =>
                    Q(new x8(0.44, 0.2, 0.375), [`#998f80`, `#b0a899`, `#a39a8a`, `#8f877a`][(e + t * 2) % 4], [
                      -0.25 + t * 0.5 + (e % 2 ? 0.06 : -0.03),
                      0.12 + e * 0.24,
                      0,
                    ]),
                  ),
                ),
              ]),
            r,
            i[2],
            a,
          ),
          nh6(
            e,
            `u2`,
            () =>
              w8([
                Q(new x8(1.02, 0.3, 0.05), `#b3b8ba`, [0, 0.8, 0]),
                Q(new x8(1.02, 0.06, 0.1), `#9da3a6`, [0, 0.8, 0.02]),
                Q(new x8(0.06, 1, 0.1), `#7f8587`, [-0.4, 0.45, -0.05]),
              ]),
            n,
            i[4],
            a,
            !1,
          ));
        let o = [];
        for (let e of D.paths) for (let t = 2; t < e.p.length; t += 2) o.push([e.p[t - 2], e.p[t - 1], e.p[t], e.p[t + 1]]);
        for (let e of D.roads) for (let t = 2; t < e.p.length; t += 2) o.push([e.p[t - 2], e.p[t - 1], e.p[t], e.p[t + 1]]);
        let s = new Map();
        for (let e of o)
          for (let t = Math.floor((Math.min(e[0], e[2]) - 12) / 24); t <= Math.floor((Math.max(e[0], e[2]) + 12) / 24); t++)
            for (let n = Math.floor((Math.min(e[1], e[3]) - 12) / 24); n <= Math.floor((Math.max(e[1], e[3]) + 12) / 24); n++) {
              let r = t * 4096 + n;
              (s.has(r) || s.set(r, []), s.get(r).push(e));
            }
        let c = (e, t) => {
            let n = 1e9,
              r = 0;
            for (let i of s.get(Math.floor(e / 24) * 4096 + Math.floor(t / 24)) || []) {
              let [a, o] = E2(e, t, ...i),
                s = Math.hypot(a - e, o - t);
              s < n && s > 0.05 && ((n = s), (r = Math.atan2(o - t, a - e)));
            }
            return r;
          },
          l = { bench: 1.25, rack: 1.25, bin: 1.05, post: 1.05, fountain: 1 },
          u = (e) => {
            let t = D.fur[e] || [],
              n = [];
            for (let r = 0; r < t.length; r += 2)
              if (E4(t[r], t[r + 1]) != 5 && E4(t[r], t[r + 1]) != 2 && m4(t[r], t[r + 1]) > 0.1) {
                let i = fb(t[r], t[r + 1], l[e] || 0.9, (e, t) => E4(e, t) != 5 && E4(e, t) != 2 && m4(e, t) > 0.3);
                i && n.push({ x: i[0], z: i[1], a: c(...i) });
              }
            return n;
          },
          d =
            (e = 0) =>
            (t, n) => {
              (n.position.set(t.x, q(t.x, t.z), t.z), (n.rotation.y = -t.a + e));
            },
          f = (e, t) => e.forEach((e) => p2(e.x, e.z, t)),
          p = u(`bench`);
        (near(key, `bench`, p, d(Math.PI / 2)), f(p, 0.5));
        let m = u(`bin`),
          h = m.filter((e, t) => t % 5 < 2),
          g = m.filter((e, t) => t % 5 >= 2);
        (nh6(
          e,
          `u3`,
          () =>
            w8([
              Q(new x8(0.72, 1.18, 0.68), `#2f6b4a`, [0, 0.66, 0]),
              Q(new x8(0.76, 0.08, 0.72), `#23513a`, [0, 1.28, 0], [0, 0, 0.04]),
              Q(new x8(0.03, 0.2, 0.46), `#15211b`, [0.37, 1.02, 0]),
              Q(new x8(0.02, 0.34, 0.4), `#e8ead8`, [0.365, 0.58, 0]),
              Q(new x8(0.74, 0.1, 0.7), `#1a1f1c`, [0, 0.05, 0]),
            ]),
          n,
          h,
          d(),
        ),
          nh6(e, `u4`, () => ix(), n, g, d()),
          f(m, 0.34),
          nh6(
            e,
            `u5`,
            () =>
              w8(
                [
                  [0, 0, 0.3],
                  [0.42, 0.12, 0.25],
                  [0.15, 0.42, 0.27],
                ].flatMap(([e, t, n]) => [
                  Q(new C8(n, 10, 7), `#1d1f22`, [e, n * 0.72, t], [0, e * 3, 0], [1.05, 0.85, 1]),
                  Q(new od(0.07, 0.16, 6), `#1d1f22`, [e, n * 1.6, t]),
                ]),
              ),
            n,
            m.filter((e, t) => t % 6 == 1 && E4(e.x, e.z) == 0),
            (e, t) => {
              let n = e.x - Math.sin(e.a) * 0.75,
                r = e.z + Math.cos(e.a) * 0.75;
              (t.position.set(n, _2(n, r), r), (t.rotation.y = e.a * 3));
            },
          ));
        let _ = u(`hydrant`);
        (nh6(
          e,
          `u6`,
          () =>
            w8([
              Q(new S8(0.12, 0.14, 0.5, 10), `#2a2c2e`, [0, 0.27, 0]),
              Q(new S8(0.17, 0.17, 0.05, 10), `#2a2c2e`, [0, 0.03, 0]),
              Q(new C8(0.135, 10, 6, 0, 6.29, 0, 1.6), `#d8dadb`, [0, 0.52, 0]),
              Q(new S8(0.035, 0.035, 0.08, 5), `#d8dadb`, [0, 0.68, 0]),
              Q(new S8(0.055, 0.055, 0.38, 8), `#d8dadb`, [0, 0.38, 0], [Math.PI / 2, 0, 0]),
              Q(new S8(0.075, 0.075, 0.18, 8), `#d8dadb`, [0.12, 0.34, 0], [0, 0, Math.PI / 2]),
            ]),
          n,
          _,
          d(),
        ),
          f(_, 0.2));
        let v = u(`post`);
        (nh6(
          e,
          `u7`,
          () =>
            w8([
              Q(new x8(0.5, 0.82, 0.52), `#1f4f94`, [0, 0.67, 0]),
              Q(new S8(0.26, 0.26, 0.5, 16, 1, !1, 0, Math.PI), `#1f4f94`, [0, 1.08, 0], [Math.PI / 2, Math.PI / 2, 0]),
              Q(new x8(0.02, 0.12, 0.4), `#e9ecef`, [0.255, 0.86, 0]),
              Q(new x8(0.03, 0.05, 0.34), `#16386b`, [0.25, 1.12, 0]),
              ...[
                [0.2, 0.2],
                [0.2, -0.2],
                [-0.2, 0.2],
                [-0.2, -0.2],
              ].map(([e, t]) => Q(new x8(0.05, 0.28, 0.05), `#17345f`, [e, 0.14, t])),
            ]),
          n,
          v,
          d(),
        ),
          f(v, 0.36));
        let y = u(`rack`);
        (nh6(
          e,
          `u8`,
          () =>
            w8(
              [-0.45, 0.45]
                .map((e) => Q(new cf(0.34, 0.026, 7, 14, Math.PI), `#8d9498`, [0, 0.5, e], [0, 0, 0], [1, 1, 1]))
                .concat([-0.45, 0.45].flatMap((e) => [-0.34, 0.34].map((t) => Q(new S8(0.026, 0.026, 0.5, 7), `#8d9498`, [t, 0.25, e])))),
            ),
          n,
          y,
          d(Math.PI / 2),
        ),
          f(y, 0.5));
        let b = u(`stop`);
        (nh6(
          e,
          `u9`,
          () =>
            w8([
              Q(new S8(0.035, 0.035, 2.7, 7), `#7b8287`, [0, 1.35, 0]),
              Q(new x8(0.03, 0.62, 0.42), `#f2f2ee`, [0, 2.45, 0]),
              Q(new x8(0.034, 0.2, 0.42), `#f2b134`, [0, 2.64, 0]),
              Q(new x8(0.036, 0.13, 0.13), `#1c1c1c`, [0, 2.4, 0]),
            ]),
          n,
          b,
          d(),
        ),
          f(b, 0.12));
        let x = u(`bollard`);
        (nh6(
          e,
          `u10`,
          () =>
            w8([
              Q(new S8(0.07, 0.085, 0.92, 10), `#2a302e`, [0, 0.46, 0]),
              Q(new C8(0.08, 10, 6), `#2a302e`, [0, 0.94, 0]),
              Q(new S8(0.074, 0.074, 0.05, 10), `#d9d9d2`, [0, 0.76, 0]),
            ]),
          n,
          x,
          d(),
        ),
          f(x, 0.12));
        // stop and yield signs
        let SS = [[], []];
        for (let i = 0, l = D.stopS || []; i < l.length; i += 4) SS[l[i + 3]].push({ x: l[i], z: l[i + 1], a: l[i + 2] });
        for (let k of [0, 1]) (nh6(e, `sign` + k, () => signPost(k), n, SS[k], d()), f(SS[k], 0.1));
        waterworks(e, D.jets || [], n, kit);
        let S = u(`fountain`);
        (nh6(
          e,
          `u11`,
          () =>
            w8([
              Q(new S8(0.15, 0.2, 0.85, 12), `#4f5a55`, [0, 0.42, 0]),
              Q(new S8(0.24, 0.16, 0.12, 14), `#b5bbbd`, [0, 0.9, 0]),
              Q(new S8(0.02, 0.02, 0.1, 6), `#d5d8da`, [0.12, 1, 0]),
            ]),
          n,
          S,
          d(),
        ),
          f(S, 0.25));
        let C = b
          .filter((e) => {
            let t = e.x - Math.cos(e.a) * 1.4,
              n = e.z - Math.sin(e.a) * 1.4;
            return [
              [0, 0],
              [0, 2],
              [0, -2],
              [-1.6, 0],
              [-1.6, 2],
              [-1.6, -2],
            ].every(([r, i]) => {
              let a = t + Math.cos(e.a) * r - Math.sin(e.a) * i,
                o = n + Math.sin(e.a) * r + Math.cos(e.a) * i;
              return E4(a, o) == 0 && m4(a, o) > 0.2;
            });
          })
          // never across a path: its back wall would close it off
          .filter((e) =>
            [-1.5, 0, 1.5].every((t) => !onLane(e.x - Math.cos(e.a) * 2.1 - Math.sin(e.a) * t, e.z - Math.sin(e.a) * 2.1 + Math.cos(e.a) * t, 0.9)),
          )
          .map((e) => ({ ...e, x: e.x - Math.cos(e.a) * 1.6, z: e.z - Math.sin(e.a) * 1.6 }));
        nh6(
          e,
          `u12`,
          () =>
            w8([
              Q(new x8(1.5, 0.09, 4), `#3a4046`, [0, 2.5, 0], [0, 0, 0.03]),
              Q(new x8(0.03, 2, 3.7), `#9fb9c4`, [-0.62, 1.3, 0]),
              Q(new x8(1.1, 2, 0.03), `#9fb9c4`, [-0.08, 1.3, -1.85]),
              ...[
                [-0.62, -1.85],
                [-0.62, 1.85],
                [0.5, -1.85],
              ].map(([e, t]) => Q(new x8(0.07, 2.5, 0.07), `#3a4046`, [e, 1.25, t])),
              Q(new x8(0.36, 0.06, 2.6), `#6e747a`, [-0.38, 0.48, 0]),
              Q(new x8(0.05, 1.6, 1), `#f2b134`, [-0.6, 1.35, 1.1]),
            ]),
          n,
          C,
          d(),
        );
        for (let e of C)
          for (let t of [-1.5, -0.5, 0.5, 1.5]) p2(e.x - Math.cos(e.a) * 0.5 - Math.sin(e.a) * t, e.z - Math.sin(e.a) * 0.5 + Math.cos(e.a) * t, 0.35);
        let w = hb(sigE);
        (nh6(
          e,
          `u13`,
          () =>
            w8([
              Q(new S8(0.06, 0.085, 3.4, 9), `#23292a`, [0, 1.7, 0]),
              Q(new S8(0.13, 0.16, 0.35, 9), `#23292a`, [0, 0.17, 0]),
              Q(new x8(0.24, 0.92, 0.3), `#1b1e1f`, [0, 3.62, 0]),
              Q(new x8(0.02, 1.1, 0.48), `#d9b12c`, [0.04, 3.62, 0]),
              Q(new x8(0.03, 1.02, 0.4), `#1b1e1f`, [0.05, 3.62, 0]),
              Q(new x8(0.3, 0.3, 0.16), `#1b1e1f`, [0, 2.55, 0.16]),
              Q(new x8(0.1, 0.16, 0.05), `#d9b12c`, [0, 1.15, 0.1]),
              ...[0, 1, 2].map((e) =>
                Q(new S8(0.12, 0.12, 0.16, 10, 1, !0, 0, Math.PI), `#141617`, [0.17, 3.9 - e * 0.28, 0], [Math.PI / 2, Math.PI / 2, Math.PI / 2]),
              ),
            ]),
          n,
          w,
          d(),
        ),
          f(w, 0.13));
        if (w.length) {
          let E = new El(
              kit(`bulb`, () => new C8(0.085, 8, 6)),
              sigMat,
              w.length * 4,
            ),
            D = new co();
          w.forEach((e, t) => {
            let c = Math.cos(e.a),
              s = Math.sin(e.a);
            for (let n of [0, 1, 2, 3])
              (D.position.set(e.x + (n < 3 ? c * 0.12 : -s * 0.22), q(e.x, e.z) + (n < 3 ? 3.9 - n * 0.28 : 2.55), e.z + (n < 3 ? s * 0.12 : c * 0.22)),
                D.scale.setScalar(n < 3 ? 1 : 1.15),
                D.updateMatrix(),
                E.setMatrixAt(t * 4 + n, D.matrix),
                E.setColorAt(t * 4 + n, O.set(`#111`)));
          });
          (E.computeBoundingSphere(), e.add(E), sigs.push({ w, E, key }), (phase = ``));
        }
        benches.set(key, p);
        return { bench: p, C };
      };
      let sigMat = new Tc({ toneMapped: !1 }),
        O = new V(),
        phase = ``;
      furnish(
        e,
        `core`,
        W,
        E6.filter((e) => ob.has(e.b) && e.b < W.nCore),
      );
      let [A, j] = W.firehouse,
        M = null;
      for (let e of W.roads)
        if (e.k == 1)
          for (let t = 2; t < e.p.length; t += 2) {
            let n = [e.p[t - 2], e.p[t - 1], e.p[t], e.p[t + 1]],
              [r, i] = E2(A, j, ...n),
              a = Math.hypot(r - A, i - j);
            (!M || a < M.k) && (M = { k: a, u: r, v: i, a: Math.atan2(n[3] - n[1], n[2] - n[0]), w: e.w });
          }
      let ee = (A - M.u) / M.k,
        te = (j - M.v) / M.k,
        ne = M.u + ee * (M.w / 2 - 1.45),
        re = M.v + te * (M.w / 2 - 1.45),
        N = new gl(l6(), n);
      (N.position.set(ne, _2(ne, re), re), (N.rotation.y = -M.a), (N.castShadow = N.receiveShadow = !0), e.add(N));
      for (let e of [-3, -1.5, 0, 1.5, 3]) p2(ne + Math.cos(M.a) * e, re + Math.sin(M.a) * e, 1.3);
      return {
        crew: [-3.4, -1.2, 0.2, 2.6].map((e, t) => ({
          i: t,
          job: `fire`,
          s: 1.02 + (t % 2) * 0.03,
          ph: 0,
          amp: 0,
          x: M.u + ee * (M.w / 2 + 1.5 + (t % 2) * 0.7) + Math.cos(M.a) * e,
          z: M.v + te * (M.w / 2 + 1.5 + (t % 2) * 0.7) + Math.sin(M.a) * e,
          h: M.a + [0.4, 0.3, 2.9, 3.6][t],
        })),
        station: [ne, re],
        put: furnish,
        drop(k) {
          for (let e in lod) lod[e].drop(k);
          benches.delete(k);
          sigs = sigs.filter((e) => e.key != k);
        },
        tick() {
          jetTex && (jetTex.offset.y = -((sb * 0.9) % 1));
          // green, then amber, then red; people may walk along with the cars, and get a blinking hand before it ends
          let st = [0, 1].map((a) => {
              let c = (sb % 27) - a * 13.5,
                t = c < 0 ? c + 27 : c;
              return [t < 9.5 ? 2 : t < 12.5 ? 1 : 0, t < 6 ? 2 : t < 9.5 && t % 1 < 0.5 ? 1 : t < 9.5 ? 0 : 1];
            }),
            e = st.join();
          if (e === phase) return;
          phase = e;
          for (let { w, E } of sigs) {
            w.forEach((e, n) => {
              let [car, foot] = st[+e.ax];
              (E.setColorAt(n * 4, O.set(car == 0 ? `#ff3b22` : `#2a0a08`)),
                E.setColorAt(n * 4 + 1, O.set(car == 1 ? `#ffc02e` : `#2a1e06`)),
                E.setColorAt(n * 4 + 2, O.set(car == 2 ? `#35ff8a` : `#06240f`)),
                E.setColorAt(n * 4 + 3, O.set(foot == 2 ? `#f4f8ff` : foot ? `#ff8a2a` : `#1a1411`)));
            });
            E.instanceColor.needsUpdate = !0;
          }
        },
      };
    })(h7, n9)),
    (c9 = (function (e, t) {
      let n = new hf({ vertexColors: !0, roughness: 0.42, metalness: 0.15, fog: !1 }),
        r = [px(`#1f3f7a`), px(`#b3282d`), px(`#1f7a86`), px(`#e08a2c`)],
        i = [
          [
            [4600, 120, -900],
            [2300, 420, -820],
            [0, 820, -1100],
            [-2600, 1250, -1700],
            [-5200, 1700, -2100],
          ],
          [
            [4600, 120, -900],
            [2700, 430, -260],
            [900, 760, 900],
            [-900, 1080, 2600],
            [-2400, 1400, 4600],
          ],
          [
            [-4600, 1150, 1500],
            [-1500, 820, 520],
            [1100, 520, -380],
            [3e3, 260, -760],
            [4700, 70, -980],
          ],
          [
            [-3e3, 1350, -4300],
            [-700, 900, -2500],
            [1500, 560, -1500],
            [3200, 280, -1100],
            [4700, 70, -980],
          ],
        ].map((e) => new hd(e.map((e) => new ax(...e)))),
        a = [0, 1, 2, 3].map((t) => {
          let i = new gl(r[t], n);
          return ((i.frustumCulled = !1), e.add(i), { m: i, r: t, t: [0.36, -0.35, 0.2, -0.7][t], v: [108, 102, 84, 82][t] });
        }),
        o = new ax(),
        s = new ax(),
        c = new ax(),
        l = ((t, n) => {
          let r = new pc();
          (r.setAttribute(`position`, new ws(new Float32Array(60), 3)), r.setAttribute(`color`, new ws(new Float32Array(60), 3)));
          let i = new Cu(r, new vu({ size: n, sizeAttenuation: !1, vertexColors: !0, transparent: !0, depthWrite: !1, fog: !1, blending: 2 }));
          return ((i.frustumCulled = !1), e.add(i), i);
        })(20, 3.2),
        u = l.geometry.attributes.position,
        d = l.geometry.attributes.color,
        f = [
          [-5, -0.6, 17, 0.1, 1, 0.3],
          [-5, -0.6, -17, 1, 0.1, 0.1],
          [-20, 8.6, 0, 1, 1, 1],
          [6, -1.8, 0, 1, 0.95, 0.8],
        ],
        p = new lo(),
        m = new gl(
          ux([
            lx(new ox(1.5, 18, 12), `#b8322c`, [0.6, 1.7, 0], [0, 0, 0], [1.7, 1, 0.95]),
            lx(new ox(1.515, 26, 14, 0, 6.2832, 0, 0.98).rotateZ(-1.0), `#17212b`, [0.6, 1.7, 0], [0, 0, 0], [1.7, 1, 0.95]),
            lx(new e8(1.525, 0.035, 5, 14, 0.98), `#8f2620`, [0.6, 1.7, 0], [0, 0, 0.09], [1.7, 1, 0.95]),
            ...[1, -1].map((e) => lx(new sx(0.95, 0.62, 0.05), `#17212b`, [0.25, 2.05, 1.345 * e], [e * -0.2, 0, 0])),
            lx(new sx(2.7, 0.24, 2.8), `#f4f4f0`, [0.1, 1.35, 0]),
            dx([-1.4, 2, 0], [-7.2, 2.5, 0], 0.42, `#b8322c`, 0.17),
            lx(new sx(1.1, 2, 0.12), `#f4f4f0`, [-7.4, 3.1, 0], [0, 0, 0.5]),
            lx(new sx(0.7, 0.08, 2.2), `#f4f4f0`, [-6.2, 2.45, 0]),
            lx(new sx(1.7, 0.6, 1.1), `#8f2620`, [-0.2, 3.05, 0]),
            lx(new cx(0.12, 0.12, 0.7, 8), `#2a2d30`, [0, 3.6, 0]),
            ...[1, -1].flatMap((e) => [
              dx([-1.6, 0.15, 1.15 * e], [2.3, 0.15, 1.15 * e], 0.07, `#2a2d30`),
              dx([1.1, 0.15, 1.15 * e], [0.9, 0.95, 0.7 * e], 0.05, `#2a2d30`),
              dx([-0.7, 0.15, 1.15 * e], [-0.5, 0.95, 0.7 * e], 0.05, `#2a2d30`),
            ]),
          ]),
          n,
        ),
        h = new gl(
          ux([0, 1, 2, 3].map((e) => lx(new sx(5.6, 0.05, 0.3), `#22262a`, [Math.cos(e * 1.5708) * 2.8, 0, Math.sin(e * 1.5708) * 2.8], [0, -e * 1.5708, 0]))),
          n,
        ),
        g = new gl(new id(5.6, 32).rotateX(-Math.PI / 2), new Tc({ color: `#20262c`, transparent: !0, opacity: 0.16, depthWrite: !1, side: 2, fog: !1 })),
        _ = new gl(lx(new sx(1.7, 0.14, 0.05), `#22262a`, [0, 0, 0]), n);
      ((h.position.y = g.position.y = 3.95),
        _.position.set(-7.5, 2.9, 0.2),
        p.add(m, h, g, _),
        p.scale.setScalar(1.25),
        p.traverse((e) => (e.frustumCulled = !1)),
        e.add(p));
      let v = new hd(
          [
            [288, 92, -1100],
            [40, 150, -840],
            [-420, 175, -560],
            [-560, 170, -120],
            [-160, 160, 180],
            [330, 165, 60],
            [720, 170, -240],
            [760, 165, -640],
            [520, 130, -960],
          ].map((e) => new ax(...e)),
          !0,
        ),
        y = v.getLength(),
        b = 0.02,
        x = 0,
        S = 0,
        C = 1e9;
      return {
        jets: a,
        heli: p,
        get near() {
          return C;
        },
        tick(e, n, r) {
          let l = 0,
            m = (e, t, n) => {
              (c.set(t[0], t[1], t[2]).applyMatrix4(e.matrixWorld), u.setXYZ(l, c.x, c.y, c.z), d.setXYZ(l++, t[3] * n, t[4] * n, t[5] * n));
            },
            g = t.night.value;
          for (let t of a) {
            if (((t.t += (e * t.v) / i[t.r].getLength()), t.t > 1 && (t.t = -0.25 - Math.random() * 0.6), (t.m.visible = t.t > 0), t.t <= 0)) {
              for (let e = 0; e < 4; e++) d.setXYZ(l++, 0, 0, 0);
              continue;
            }
            (i[t.r].getPointAt(t.t, o), i[t.r].getTangentAt(t.t, s), i[t.r].getTangentAt(Math.min(1, t.t + 0.03), c));
            let r = Math.max(-0.4, Math.min(0.4, (s.x * c.z - s.z * c.x) * 6));
            (t.m.position.copy(o),
              t.m.rotation.set(r, -Math.atan2(s.z, s.x), Math.asin(s.y) + (t.r < 2 ? 0.06 : 0.05), `YZX`),
              t.m.updateMatrixWorld(),
              f.forEach((e, r) => m(t.m, e, r == 2 ? +((n * 1.1 + t.r * 0.3) % 1 < 0.08) : r == 3 ? (t.r > 1 ? 0.9 : g * 0.5) : 0.25 + g * 0.75)));
          }
          ((x = Math.max(0, x - e)) || (b = (b + (e * (b < 0.004 || b > 0.996 ? 6 : 30)) / y) % 1),
            v.getPointAt(b, o),
            v.getTangentAt(b, s),
            v.getTangentAt((b + 0.02) % 1, c),
            (S += (Math.max(-0.35, Math.min(0.35, (s.x * c.z - s.z * c.x) * 2.2)) - S) * Math.min(1, e * 1.5)),
            p.position.copy(o),
            (p.position.y += Math.sin(n * 0.8) * 0.6),
            p.rotation.set(S, -Math.atan2(s.z, s.x), -0.09, `YZX`),
            (h.rotation.y = n * 31),
            (_.rotation.z = n * 40),
            p.updateMatrixWorld(),
            m(p, [-7.4, 4.1, 0, 1, 0.15, 0.1], +(n % 1 < 0.12)),
            m(p, [1.5, 0.4, 1, 0.1, 1, 0.3], 0.3 + g * 0.6),
            m(p, [1.5, 0.4, -1, 1, 0.1, 0.1], 0.3 + g * 0.6),
            m(p, [2.6, 0.7, 0, 1, 1, 0.9], 0.2 + g * 0.8),
            (C = p.position.distanceTo(r.position)),
            (u.needsUpdate = d.needsUpdate = !0));
        },
      };
    })(h7, l7)),
    x7.push([`Engine 7, Ladder 17`, ...s9.station, 24, `The firehouse on Columbus Avenue. The crew is out front today.`]));
  let { bridges: e } = await s7(
      async () => {
        let { bridges: e } = await Promise.resolve().then(() => (o3(), u2));
        return { bridges: e };
      },
      void 0,
    ),
    t = e.find((e) => e.main)?.q,
    n = t ? [(t[0][0] + t[t.length - 1][0]) / 2, (t[0][1] + t[t.length - 1][1]) / 2] : [230, -80];
  ((n9.bridge = n), (x7[1][1] = n[0]), (x7[1][2] = n[1]), (t9[4].b = n));
  for (let e of t9) ((e.A = tC(e.a)), e.b && (e.B = tC(e.b)));
  t9[4].B = n;
  let r = Math.atan2(-94.3 - n[1], 127.6 - n[0]);
  (tC([n[0] + Math.cos(r) * 2, n[1] + Math.sin(r) * 2]),
    ($.x = n[0]),
    ($.z = n[1]),
    ($.h = r),
    ($.y = $.gy = _2($.x, $.z)),
    (p9 = Sb(h7, l7)),
    (railway = rapid(h7, l7)),
    zakimBridge(h7),
    (m9 = b8(h7)),
    (a9 = (function (e, t, n, r) {
      let i = Sy(77),
        a = new hf({ vertexColors: !0, roughness: 0.85 }),
        o = new hf({ vertexColors: !0, roughness: 0.8, side: 2 }),
        s = new hf({ vertexColors: !0, roughness: 0.42, metalness: 0.45 }),
        c = (t, n, r = !0) => {
          let i = new El(t, a, n);
          return ((i.castShadow = r), (i.receiveShadow = !0), (i.frustumCulled = !1), (i.count = 0), i.setColorAt(0, d5), e.add(i), i);
        },
        l = (e, t) => {
          e.count >= e.instanceMatrix.count || (u5.updateMatrix(), e.setMatrixAt(e.count, u5.matrix), e.setColorAt(e.count++, t || d5));
        },
        u = {},
        d = (e, ...t) => {
          (u[e] ||= []).push(...t);
        },
        f = `fall`,
        p = {},
        m = (e, t, n, r) =>
          e.flatMap(([e, a], o) =>
            [...Array(t)].map(() => {
              let t = y5(e, a, n, r, i) || [e, a];
              return { f: o, x: t[0], z: t[1], hx: t[0], hz: t[1], tx: t[0], tz: t[1], h: i() * f5, w: i() * 5, ph: i() * 6, v: 0 };
            }),
          ),
        h = m(
          [
            [560, -215],
            [215, -35],
            [-170, -425],
            [640, -60],
          ],
          8,
          13,
          v5,
        ),
        g = c(
          p3([
            r5([0, 0.42, 0], 0.17, `#85745f`, [1.65, 0.92, 0.95]),
            r5([0.1, 0.38, 0], 0.14, `#d2c5b0`, [1, 0.9, 0.95]),
            r5([-0.27, 0.43, 0], 0.07, `#f4f1ea`, [1.2, 0.7, 0.9]),
            r5([-0.33, 0.46, 0], 0.05, `#1d1a18`, [1.4, 0.5, 0.8]),
            m3([0.2, 0.5, 0], [0.27, 0.82, 0], 0.05, `#1a1817`, 0.036),
            r5([0.3, 0.86, 0], 0.05, `#1a1817`, [1.3, 0.95, 0.85]),
            r5([0.285, 0.835, 0], 0.043, `#f4f1ea`, [0.8, 0.7, 1.12]),
            J(new od(0.022, 0.08, 6), `#1a1817`, [0.39, 0.855, 0], [0, 0, -Math.PI / 2]),
            Y([0.02, 0.3, 0.06], [0.02, 0.02, 0.06], 0.012, `#2a2622`),
            Y([0.02, 0.3, -0.06], [0.02, 0.02, -0.06], 0.012, `#2a2622`),
            J(new bx(0.1, 0.012, 0.07), `#2a2622`, [0.05, 0.01, 0.06]),
            J(new bx(0.1, 0.012, 0.07), `#2a2622`, [0.05, 0.01, -0.06]),
            r5([-0.05, 0.47, 0.12], 0.13, `#6d5d4b`, [1.5, 0.6, 0.4]),
            r5([-0.05, 0.47, -0.12], 0.13, `#6d5d4b`, [1.5, 0.6, 0.4]),
          ]),
          h.length,
        ),
        _ = m(
          [
            [540, -330],
            [660, -330],
            [180, -190],
            [330, -150],
            [-260, 20],
            [600, -120],
            [260, -10],
            [760, -330],
          ],
          4,
          26,
          v5,
        ),
        v = c(
          p3([
            r5([0, 0.1, 0], 0.065, `#8f8479`, [1.5, 1, 0.9]),
            r5([0.02, 0.075, 0], 0.05, `#e6dfd4`, [1.3, 0.8, 0.8]),
            r5([0.12, 0.15, 0], 0.042, `#8f8479`, [1.2, 1, 0.9]),
            J(new od(0.013, 0.035, 5), `#8f8479`, [0.105, 0.2, 0.02]),
            J(new od(0.013, 0.035, 5), `#8f8479`, [0.105, 0.2, -0.02]),
            r5([0.158, 0.155, 0], 0.008, `#1a1a1a`),
            m3([-0.09, 0.1, 0], [-0.16, 0.2, 0], 0.035, `#a59c92`, 0.05),
            m3([-0.16, 0.2, 0], [-0.12, 0.32, 0], 0.05, `#b3aba2`, 0.035),
            m3([0.06, 0.08, 0.035], [0.08, 0.01, 0.035], 0.014, `#8f8479`),
            m3([0.06, 0.08, -0.035], [0.08, 0.01, -0.035], 0.014, `#8f8479`),
            m3([-0.05, 0.08, 0.04], [-0.03, 0.01, 0.045], 0.02, `#8f8479`),
            m3([-0.05, 0.08, -0.04], [-0.03, 0.01, -0.045], 0.02, `#8f8479`),
          ]),
          _.length,
        ),
        y = m(
          [
            [-330, 345],
            [845, -330],
            [560, -170],
            [640, -300],
            [-470, 372],
            [90, -90],
          ],
          12,
          7,
          (e, t) => [T4.PAVE, T4.PATH].includes(E4(e, t)),
        ),
        b = c(
          p3([
            r5([0, 0.13, 0], 0.065, `#8b929c`, [1.6, 0.95, 0.95]),
            r5([0.085, 0.2, 0], 0.034, `#4f6b66`),
            m3([0.05, 0.15, 0], [0.08, 0.2, 0], 0.034, `#6a5f7c`, 0.028),
            r5([-0.13, 0.125, 0], 0.035, `#4a4f58`, [1.8, 0.4, 0.9]),
            J(new od(0.008, 0.025, 5), `#2a2a2a`, [0.125, 0.195, 0], [0, 0, -Math.PI / 2]),
            Y([0.01, 0.08, 0.02], [0.01, 0, 0.02], 0.005, `#c4604a`),
            Y([0.01, 0.08, -0.02], [0.01, 0, -0.02], 0.005, `#c4604a`),
          ]),
          y.length,
        ),
        x = c(J(new bx(0.12, 0.008, 0.17), `#a7aeb8`, [0, 0, 0.095]), y.length * 2, !1),
        S = (e, t, n, r, i, a, o, s) => {
          let c = Math.hypot(e.x - n.x, e.z - n.z);
          if (c > 140) return !1;
          if (((e.w -= t), c < a && Math.abs(n.v || 0) > 0.4)) {
            let t = Math.atan2(e.z - n.z, e.x - n.x) + Math.sin(e.ph) * 0.7;
            ((e.tx = e.x + Math.cos(t) * 4), (e.tz = e.z + Math.sin(t) * 4), (e.v = r), (e.w = 2));
          } else if (e.w < 0) {
            e.w = s * (0.4 + Math.random() * 1.4);
            let t = y5(e.hx, e.hz, 9, o, Math.random);
            t && Math.random() < 0.7 ? (([e.tx, e.tz] = t), (e.v = i)) : (e.v = 0);
          }
          let l = e.tx - e.x,
            u = e.tz - e.z,
            d = Math.hypot(l, u);
          if (d > 0.15 && e.v > 0) {
            let n = e.x + (l / d) * e.v * t,
              i = e.z + (u / d) * e.v * t;
            return (
              o(n, i) || (((e, t) => [T4.PAVE, T4.PATH, T4.GRASS].includes(E4(e, t)))(n, i) && e.v == r) ? ((e.x = n), (e.z = i)) : (e.v = 0),
              (e.h = p5(e.h, Math.atan2(u, l), Math.min(1, t * 7))),
              (e.ph += t * e.v * 6),
              e.v
            );
          }
          return ((e.v = 0), 0);
        },
        C = W.waters.find((e) => /Lagoon/.test(e.n) && !/Storrow/.test(e.n)).y,
        w = (e, t) => {
          for (let n = 0; n < 8; n++) if (E4(e + Math.cos(n * 0.785) * 2.6, t + Math.sin(n * 0.785) * 2.6) != T4.WATER) return !1;
          return E4(e, t) == T4.WATER;
        },
        T = [...Array(14)].map((e, t) => {
          let n = y5(230, -90, 90, w, i) || [215, -100];
          return { x: n[0], z: n[1], tx: n[0], tz: n[1], h: i() * f5, ph: i() * 6, v: 0.45, male: t % 2 == 0, w: 0 };
        }),
        E = T[13];
      ((E.male = !1), (E.v = 0.5), (E.tr = []));
      let D = c(i5(!0), 14),
        O = c(i5(!1), 14),
        k = c(
          p3([
            r5([0, 0.06, 0], 0.06, `#efcf55`, [1.35, 0.9, 0.95]),
            r5([0.07, 0.13, 0], 0.04, `#efcf55`),
            J(new bx(0.03, 0.01, 0.025), `#d9822e`, [0.115, 0.125, 0]),
            r5([-0.02, 0.085, 0], 0.045, `#8a6a35`, [1.3, 0.5, 0.9]),
          ]),
          8,
        );
      d(`ducks`, D, O, k);
      let A = [0, 1, 2, 3].map((e) => {
          var t, n, r;
          return c(
            ((t = [`#c99a5b`, `#2b2522`, `#f0ebe0`, `#8a5a38`][e]),
            (n = [1, 0.95, 0.62, 0.7][e]),
            (r = p3([
              r5([0, 0.42, 0], 0.15, t, [1.75, 0.95, 0.92]),
              r5([0.2, 0.44, 0], 0.13, t, [1, 1.1, 0.95]),
              m3([0.24, 0.5, 0], [0.34, 0.64, 0], 0.075, t, 0.07),
              r5([0.38, 0.68, 0], 0.088, t, [1.15, 1, 0.95]),
              r5([0.47, 0.655, 0], 0.05, e == 2 ? t : `#8f7350`, [1.4, 0.8, 0.85]),
              r5([0.535, 0.665, 0], 0.017, `#151515`),
              r5([0.44, 0.72, 0.045], 0.011, `#151515`),
              r5([0.44, 0.72, -0.045], 0.011, `#151515`),
              r5([0.35, 0.68, 0.085], 0.045, e == 2 ? `#e3d9c6` : `#5c4028`, [0.8, 1.35, 0.35]),
              r5([0.35, 0.68, -0.085], 0.045, e == 2 ? `#e3d9c6` : `#5c4028`, [0.8, 1.35, 0.35]),
              m3([-0.24, 0.48, 0], [-0.4, 0.66, 0], 0.032, t, 0.018),
              J(new cf(0.078, 0.012, 6, 14), [`#c4362c`, `#e9b92f`, `#2f7fb8`, `#4a9a5a`][e], [0.285, 0.575, 0], [0, 1.2, 0.9]),
            ])).scale(n, n, n),
            r),
            14,
          );
        }),
        j = c(p3([Y([0, 0, 0], [0, -0.36, 0], 0.034, `#fff`, 0.022, 7)]), 180, !1),
        M = [`#c99a5b`, `#2b2522`, `#f0ebe0`, `#8a5a38`].map((e) => new V(e)),
        ee = [1, 0.95, 0.62, 0.7];
      new B();
      let te = new oa(),
        ne = new co(),
        re = new _u(new pc(), new ou({ color: `#7a2f2a` }));
      (re.geometry.setAttribute(`position`, new ws(new Float32Array(240), 3)), (re.frustumCulled = !1), e.add(re));
      let N = 0,
        ie = (e, t, n, r, i, a, o) => {
          let s = ee[e];
          if ((u5.position.set(t, _2(t, n) - (o ? 0.24 * s : 0), n), u5.rotation.set(0, -r, 0), u5.scale.set(1, 1, 1), l(A[e]), te.copy(u5.matrix), !o))
            for (let [t, n, r] of [
              [0.2, 0.08, 0],
              [0.2, -0.08, 3.1],
              [-0.22, 0.08, 3.1],
              [-0.22, -0.08, 0],
            ])
              (ne.position.set(t * s, 0.38 * s, n * s),
                ne.rotation.set(0, 0, Math.sin(i + r) * 0.5 * a),
                ne.scale.setScalar(s),
                ne.updateMatrix(),
                ne.matrix.premultiply(te),
                j.count < 180 && (j.setMatrixAt(j.count, ne.matrix), j.setColorAt(j.count++, M[e])));
        },
        ae = m(
          [
            [600, -60],
            [530, -235],
            [650, -170],
            [-150, -410],
            [200, -30],
            [320, -180],
            [700, -400],
          ],
          3,
          20,
          (e, n) => v5(e, n) && !t.some((t) => Math.hypot(t.x - e, t.z - n) < 1.6),
        ),
        oe = [`#f0c9b8`, `#cfe0ea`, `#f3e3b2`, `#d9cbe6`, `#cfe3cc`, `#f2f0ea`],
        se = [`#a8432f`, `#1f6fb2`, `#5f8a56`, `#d9a637`];
      (ae.forEach((e, t) => {
        ((e.h = i() * f5), (e.dog = t % 3 == 0 ? ((t / 3) % 4) | 0 : -1));
      }),
        d(
          `warm`,
          m6(e, new nd(2.1, 0.03, 1.7), new hf({ roughness: 1 }), ae, (e, t, n) => (d2(t, e.x, e.z, e.h, 0.05), se[n % 4]), !1),
          m6(
            e,
            p3([
              J(
                new af(
                  [
                    [0.02, 0.05],
                    [0.16, 0.06],
                    [0.17, 0.2],
                    [0.15, 0.36],
                    [0.165, 0.52],
                    [0.07, 0.62],
                  ].map((e) => new z(...e)),
                  14,
                ),
                `#fff`,
                [-0.05, 0, 0],
                [0, 0, -0],
                [0.8, 1, 1.1],
              ),
              m3([0, 0.13, 0.09], [0.42, 0.2, 0.13], 0.075, `#cfd3da`, 0.06),
              m3([0.42, 0.2, 0.13], [0.72, 0.06, 0.1], 0.055, `#cfd3da`, 0.045),
              m3([0, 0.13, -0.09], [0.42, 0.2, -0.13], 0.075, `#cfd3da`, 0.06),
              m3([0.42, 0.2, -0.13], [0.72, 0.06, -0.1], 0.055, `#cfd3da`, 0.045),
              m3([-0.05, 0.5, 0.19], [-0.24, 0.28, 0.24], 0.045, `#fff`, 0.04),
              m3([-0.24, 0.28, 0.24], [-0.3, 0.05, 0.22], 0.036, Ex, 0.03),
              m3([-0.05, 0.5, -0.19], [0.14, 0.32, -0.18], 0.045, `#fff`, 0.04),
              m3([0.14, 0.32, -0.18], [0.32, 0.3, -0.08], 0.036, Ex, 0.03),
              J(new xx(0.045, 0.05, 0.1, 8), Ex, [-0.05, 0.65, 0]),
              r5([-0.03, 0.79, 0], 0.1, Ex, [1, 1.15, 0.9]),
              r5([-0.06, 0.82, 0], 0.107, `#4a3223`, [1, 1.05, 0.95]),
            ]),
            a,
            ae,
            (e, t, n) => (d2(t, e.x, e.z, e.h, 0.05), oe[n % 6]),
          ),
        ));
      let P = C2(W.tour),
        F = [0];
      for (let e = 1; e < P.length; e++) F.push(F[e - 1] + Math.hypot(P[e][0] - P[e - 1][0], P[e][1] - P[e - 1][1]));
      let ce = F[F.length - 1],
        le = (e) => {
          e = Math.max(0, Math.min(ce, e));
          let t = 1;
          for (; t < P.length - 1 && F[t] < e;) t++;
          let n = (e - F[t - 1]) / (F[t] - F[t - 1] || 1);
          return [
            P[t - 1][0] + (P[t][0] - P[t - 1][0]) * n,
            P[t - 1][1] + (P[t][1] - P[t - 1][1]) * n,
            Math.atan2(P[t][1] - P[t - 1][1], P[t][0] - P[t - 1][0]),
          ];
        },
        ue = [
          [700, -290],
          [740, -497],
          [862, -440],
          [880, -475],
        ].map(([e, t]) => {
          let n = 0,
            r = 1e9;
          for (let i = 0; i < ce; i += 2) {
            let a = le(i),
              o = Math.hypot(a[0] - e, a[1] - t);
            o < r && ((r = o), (n = i));
          }
          return n;
        });
      for (let e = 60; e < ce - 20; e += 95) ue.every((t) => Math.abs(t - e) > 45) && ue.push(e);
      let de = [
          [0.12, 1],
          [0.62, -1],
        ].map(([t, r], o) => {
          let s = new gl(
            (function () {
              let e = `#7c2f2a`;
              return p3([
                J(
                  new af(
                    [
                      [0.3, 0.5],
                      [0.27, 0.7],
                      [0.17, 1.02],
                      [0.185, 1.2],
                      [0.18, 1.38],
                      [0.07, 1.48],
                    ].map((e) => new z(...e)),
                    18,
                  ),
                  e,
                  [0, 0, 0],
                  [0, 0, 0],
                  [0.8, 1, 1.05],
                ),
                J(new bx(0.03, 0.75, 0.16), `#eadfc4`, [0.17, 1.03, 0], [0, 0, 0.13]),
                r5([0.13, 1.4, 0], 0.06, `#fff`, [0.8, 1.3, 1]),
                J(new xx(0.05, 0.055, 0.1, 10), Ex, [0, 1.5, 0]),
                r5([0.01, 1.64, 0], 0.105, Ex, [1, 1.15, 0.9]),
                r5([-0.03, 1.66, 0], 0.112, `#e9e6df`, [1, 1.05, 1]),
                m3([-0.1, 1.6, 0], [-0.14, 1.45, 0], 0.035, `#e9e6df`, 0.02),
                r5([0.108, 1.66, 0.035], 0.011, `#222`),
                r5([0.108, 1.66, -0.035], 0.011, `#222`),
                J(new xx(0.11, 0.125, 0.11, 14), `#1d1a18`, [0, 1.79, 0]),
                J(new xx(0.24, 0.24, 0.025, 3), `#1d1a18`, [0, 1.77, 0], [0, Math.PI / 2, 0]),
                ...[0, 1, 2].map((e) =>
                  J(
                    new bx(0.36, 0.1, 0.02),
                    `#1d1a18`,
                    [Math.cos(e * 2.094 + Math.PI / 3) * 0.115, 1.81, Math.sin(e * 2.094 + Math.PI / 3) * 0.115],
                    [0, -e * 2.094 - Math.PI / 3 + Math.PI / 2, 0],
                  ),
                ),
                m3([0, 1.36, 0.21], [0.22, 1.52, 0.3], 0.055, e, 0.05),
                m3([0.22, 1.52, 0.3], [0.28, 1.8, 0.3], 0.048, e, 0.045),
                r5([0.28, 1.86, 0.3], 0.045, Ex),
                J(new bx(0.13, 0.2, 0.13), `#2a2420`, [0.28, 2.06, 0.3]),
                J(new bx(0.1, 0.14, 0.14), `#ffd27a`, [0.28, 2.06, 0.3]),
                J(new od(0.1, 0.1, 4), `#2a2420`, [0.28, 2.21, 0.3], [0, Math.PI / 4, 0]),
                m3([0, 1.36, -0.21], [-0.02, 1.08, -0.26], 0.055, e, 0.05),
                m3([-0.02, 1.08, -0.26], [0.12, 0.92, -0.22], 0.048, e, 0.04),
                r5([0.14, 0.9, -0.21], 0.04, Ex),
              ]);
            })(),
            a,
          );
          ((s.castShadow = !0), e.add(s));
          let c = { guide: !0, k: 0, s: 1.02, legc: new V(`#f1ece0`), look: { leg: 1, hunch: 0, sway: 1, acc: [] }, x: 0, z: 0, h: 0, ph: 0, amp: 0, mv: 0 },
            l = [...Array(9)].map((e, t) => ({
              i: t * 3 + o * 5 + 1,
              k: (t * 5 + o) % 4,
              s: t % 5 == 4 ? 0.68 : 0.92 + i() * 0.14,
              kid: t % 5 == 4,
              x: 0,
              z: 0,
              h: 0,
              ph: i() * 6,
              amp: 0,
              lat: ((t % 3) - 1) * 0.85 + (i() - 0.5) * 0.3,
              back: 2.6 + ((t / 3) | 0) * 1.15 + i() * 0.4,
            }));
          return (n.extra.push(c, ...l), { g: s, gd: c, fol: l, s: t * ce, dir: r, wait: 0, last: -1 });
        }),
        fe = W.waters.find((e) => /Frog Pond/.test(e.n)),
        pe = C2(fe.p),
        [me, he] = (() => {
          let e = [0, 0],
            t = 0,
            n = pe.map((e) => e[0]),
            r = pe.map((e) => e[1]);
          for (let i = Math.min(...n); i < Math.max(...n); i += 1.5)
            for (let n = Math.min(...r); n < Math.max(...r); n += 1.5) {
              if (!w2(i, n, pe)) continue;
              let r = 1e9;
              for (let e = 0; e < pe.length; e++) {
                let [t, a] = E2(i, n, ...pe[e], ...pe[(e + 1) % pe.length]);
                r = Math.min(r, Math.hypot(t - i, a - n));
              }
              r > t && ((t = r), (e = [i, n]));
            }
          return [e, t];
        })(),
        ge = [...Array(11)].map((e, t) => ({
          i: t * 3 + 1,
          k: t % 4,
          s: t % 4 == 3 ? 0.7 : 0.95,
          kid: t % 4 == 3,
          job: `skate`,
          off: !0,
          sk: 0.35 + (t % 4) * 0.17,
          sp: 0.12 + (t % 4) * 0.02,
          a: ((t + i() * 0.5) / 11) * f5,
          x: 0,
          z: 0,
          h: 0,
          ph: 0,
          amp: 0.45,
          y: fe.y,
        }));
      n.extra.push(...ge);
      let _e = () => he,
        ve = [
          [600, -250],
          [250, -190],
          [-60, 14],
        ]
          .map(([e, t]) => y5(e, t, 12, v5, i))
          .filter(Boolean);
      d(
        `cold`,
        m6(
          e,
          p3([
            r5([0, 0.35, 0], 0.42, `#f4f7fb`),
            r5([0, 0.92, 0], 0.3, `#f4f7fb`),
            r5([0, 1.36, 0], 0.21, `#f4f7fb`),
            J(new od(0.035, 0.2, 8), `#e27a22`, [0.28, 1.36, 0], [0, 0, -Math.PI / 2]),
            r5([0.19, 1.43, 0.07], 0.022, `#1a1a1a`),
            r5([0.19, 1.43, -0.07], 0.022, `#1a1a1a`),
            J(new xx(0.17, 0.17, 0.2, 14), `#23262e`, [0, 1.63, 0]),
            J(new xx(0.27, 0.27, 0.025, 16), `#23262e`, [0, 1.54, 0]),
            J(new cf(0.2, 0.05, 6, 16), `#b8332a`, [0, 1.17, 0], [Math.PI / 2, 0, 0]),
            Y([0, 1, 0.25], [0.1, 1.25, 0.62], 0.017, `#5b4433`),
            Y([0, 1, -0.25], [0.1, 1.2, -0.62], 0.017, `#5b4433`),
          ]),
          a,
          ve,
          (e, t) => {
            (t.position.set(e[0], q(...e) - 0.05, e[1]), (t.rotation.y = i() * f5));
          },
        ),
      );
      let xe = [...Array(9)].map((e, t) => ({ x: -700 + t * 150, z: -690 + (t % 3) * -55, a: i() * 6 })),
        Se = W.waters.find((e) => /Charles River/.test(e.n))?.y ?? 0,
        Ce = new pc();
      (Ce.setAttribute(`position`, new H([0.25, 0.9, 0, 0.25, 6.8, 0, -2.3, 0.9, 0, 0.4, 1, 0, 0.35, 5.6, 0, 1.9, 0.8, 0], 3)),
        Ce.computeVertexNormals(),
        Ce.setAttribute(`color`, new H(Array(18).fill(1), 3)));
      let we = h5([m5(new sf(1, 12, 6), `#f7f5ef`, [0, 0.2, 0], [0, 0, 0], [2.5, 0.45, 0.75]), g5([0.3, 0.3, 0], [0.3, 7, 0], 0.04, `#c9ccd0`), Ce]),
        Te = new El(we, o, 9);
      ((Te.frustumCulled = !1),
        e.add(Te),
        d(`warm`, Te),
        (function (e, t, n, r, i, a) {
          let o = (t, n, r, i, a = 0, o = 0) => {
              let s = new gl(t, n);
              return (s.position.set(r, q(r, i) + o, i), (s.rotation.y = -a), (s.castShadow = s.receiveShadow = !0), e.add(s), s);
            },
            s = ad,
            c = nd,
            l = new hf({ vertexColors: !0, roughness: 0.6, side: 2 });
          {
            let e = [];
            for (let t = 0; t < 5; t++)
              e.push(
                m5(
                  new sf(15 - t * 2.1, 28, 14, 0, Math.PI, 0, Math.PI / 2),
                  [`#e8e2d2`, `#d9cfb8`][t % 2],
                  [-t * 1.1 - 0.5, 1.4, 0],
                  [0, -Math.PI / 2, 0],
                  [1, 0.92, 0.62],
                ),
              );
            for (let t = 0; t < 5; t++)
              e.push(m5(new cf(15 - t * 2.1, 0.28, 6, 40, Math.PI), `#c9bda2`, [-t * 1.1 - 0.5, 1.4, 0], [0, Math.PI / 2, 0], [1, 0.92, 1]));
            e.push(m5(new c(13, 2.4, 32), `#a99f8c`, [-3.4, 0.2, 0]), m5(new c(6, 0.1, 26), `#8a6a4a`, [-1, 1.45, 0]));
            for (let t = 0; t < 4; t++) e.push(m5(new c(0.5, 0.35 * (4 - t), 32), `#b8ae9b`, [3.35 + t * 0.5, 0.17 * (4 - t) - 0.1, 0]));
            let t = 1.81;
            o(h5(e.map((e) => e)), l, -96, -479, t);
            for (let e = -15; e <= 15; e += 2)
              for (let n of [2.6, -3, -8]) p2(-96 + Math.cos(t) * n - Math.sin(t) * e, -479 + Math.sin(t) * n + Math.cos(t) * e, 1.6);
          }
          {
            let e = [
              m5(new s(6.4, 6.7, 1.4, 32), `#c9c0ae`, [0, 0.5, 0]),
              m5(new s(5.9, 5.9, 0.7, 32), `#ded6c4`, [0, 7, 0]),
              m5(new s(6.3, 6.1, 0.25, 32), `#cfc6b2`, [0, 7.45, 0]),
              m5(new sf(5.3, 28, 10, 0, f5, 0, Math.PI / 2), `#8fa596`, [0, 7.5, 0], [0, 0, 0], [1, 0.55, 1]),
              m5(new s(0.25, 0.4, 1, 10), `#c9c0ae`, [0, 10.8, 0]),
            ];
            for (let t = 0; t < 10; t++) {
              let n = (t / 10) * f5;
              e.push(
                m5(new s(0.33, 0.4, 5.5, 12), `#ece6d8`, [Math.cos(n) * 5.1, 3.9, Math.sin(n) * 5.1]),
                m5(new c(1, 0.25, 1), `#ded6c4`, [Math.cos(n) * 5.1, 1.3, Math.sin(n) * 5.1]),
              );
            }
            (o(h5(e), t, 576, -151), p2(576, -151, 6.7));
          }
          {
            let t = 472,
              n = -329,
              i = 1e9;
            for (let e = 446; e <= 500; e += 1.5)
              for (let r = -356; r <= -302; r += 1.5) {
                let a = Math.hypot(e - 472, r + 329);
                a < i &&
                  db(e, r).d > 7.7 &&
                  [0, 1, 2, 3, 4, 5, 6, 7].every((t) => _5(e + Math.cos(t * 0.785) * 7, r + Math.sin(t * 0.785) * 7)) &&
                  ((i = a), (t = e), (n = r));
              }
            let a = [m5(new s(6.6, 6.6, 0.4, 32), `#b8543c`, [0, 0.2, 0]), m5(new s(1.3, 1.3, 4, 16), `#e9d9b2`, [0, 2.2, 0])];
            for (let e = 0; e < 16; e++)
              a.push(m5(new s(0.4, 7.1, 2.3, 3, 1, !0, 0, f5 / 16), e % 2 ? `#c4452f` : `#f5ecd6`, [0, 5.3, 0], [0, (e / 16) * f5, 0]));
            for (let e = 0; e < 16; e++)
              a.push(
                m5(
                  new c(2.7, 0.7, 0.12),
                  e % 2 ? `#f2b134` : `#1f6fb2`,
                  [Math.sin(((e + 0.5) / 16) * f5) * 6.9, 4, Math.cos(((e + 0.5) / 16) * f5) * 6.9],
                  [0, ((e + 0.5) / 16) * f5, 0],
                ),
              );
            for (let e = 0; e < 12; e++) {
              let t = (e / 12) * f5,
                n = Math.cos(t) * 4.9,
                r = Math.sin(t) * 4.9,
                i = [`#f3ead8`, `#8a5a38`, `#3a3230`, `#d9b27a`][e % 4],
                o = 1.35 + (e % 3) * 0.22,
                c = [0, -t - Math.PI / 2, 0],
                l = (e, i) => [n - Math.sin(t) * e, o + i, r + Math.cos(t) * e];
              a.push(
                m5(new s(0.04, 0.04, 3.8, 6), `#d9b53a`, [n, 2.2, r]),
                m5(new sf(0.32, 10, 8), i, [n, o, r], c, [2, 0.95, 0.85]),
                m5(new sf(0.2, 8, 6), i, l(0.72, 0.5), [0, -t - Math.PI / 2, 0.7], [1, 1.9, 0.75]),
                m5(new sf(0.16, 8, 6), i, l(1, 0.85), c, [1.7, 0.9, 0.8]),
              );
              for (let e of [0.4, -0.4]) a.push(g5(l(e, -0.2), l(e * 1.5, -0.85), 0.06, i));
            }
            a.push(m5(new sf(0.4, 10, 8), `#d9b53a`, [0, 6.6, 0]));
            let l = o(h5(a), r, t, n);
            ((l.userData.spin = 1), (e.userData.carousel = l), p2(t, n, 6.8));
          }
          {
            let e = [],
              r = (t, n, r) => {
                let i = new hd(t.map((e) => new B(...e)));
                for (let t = 0; t < 14; t++) {
                  let a = i.getPoint(t / 14),
                    o = i.getPoint((t + 1) / 14);
                  e.push(m3(a.toArray(), o.toArray(), n + ((r - n) * t) / 14, `#8a5a35`, n + ((r - n) * (t + 1)) / 14));
                }
              };
            (r(
              [
                [-3, 0, -0.8],
                [-3.3, 2.6, -0.9],
                [-1.6, 4.9, -0.5],
                [1, 5, 0.4],
                [2.7, 3.3, 0.9],
              ],
              0.85,
              0.55,
            ),
              r(
                [
                  [3, 0, 0.8],
                  [3.3, 2.6, 0.7],
                  [1.8, 4.4, 1],
                  [-0.6, 4, 1],
                  [-2.4, 2.6, 0.8],
                ],
                0.85,
                0.5,
              ),
              r(
                [
                  [-2.4, 2.6, 0.8],
                  [-2.9, 1.9, 0.6],
                  [-2.6, 1.3, 0.5],
                ],
                0.45,
                0.25,
              ),
              r(
                [
                  [2.7, 3.3, 0.9],
                  [3.1, 2.7, 0.2],
                  [2.9, 2, -0.2],
                ],
                0.5,
                0.25,
              ),
              o(h5(e), n, 670, -215, 0.9).scale.setScalar(1.05));
            for (let e of [-3, 3]) p2(670 + Math.cos(0.9) * e, -215 + Math.sin(0.9) * e, 1.2);
            o(m5(new s(11, 11, 0.06, 40), `#8f8b84`, [0, 0, 0]), t, 670, -215, 0, 0);
          }
          let u = [];
          for (let e of W.greens.filter((e) => e.k == 3)) {
            let t = C2(e.p),
              n = t.map((e) => e[0]),
              r = t.map((e) => e[1]);
            for (let e = Math.min(...n); e < Math.max(...n); e += 3.4)
              for (let n = Math.min(...r); n < Math.max(...r); n += 4.6) {
                let r = e + (i() - 0.5) * 1.4,
                  a = n + (i() - 0.5) * 0.7;
                i() < 0.72 && w2(r, a, t) && v5(r, a) && db(r, a).d > 0.95 && u.push([r, a, 0.75 + i() * 0.5, (i() - 0.5) * 0.25]);
              }
          }
          m6(
            e,
            h5([
              m5(new c(0.09, 0.75, 0.52), `#8d8f8c`, [0, 0.33, 0]),
              m5(new s(0.17, 0.17, 0.09, 12), `#8d8f8c`, [0, 0.72, 0], [0, 0, Math.PI / 2]),
              m5(new s(0.11, 0.11, 0.09, 10), `#8d8f8c`, [0, 0.68, 0.17], [0, 0, Math.PI / 2]),
              m5(new s(0.11, 0.11, 0.09, 10), `#8d8f8c`, [0, 0.68, -0.17], [0, 0, Math.PI / 2]),
            ]),
            t,
            u,
            (e, t) => (
              t.position.set(e[0], q(e[0], e[1]) - 0.05, e[1]),
              t.rotation.set(0, e[3] + 0.35, e[3] * 0.5),
              t.scale.setScalar(e[2]),
              [`#fff`, `#d9d6cc`, `#b9bdb9`][((e[2] * 50) % 3) | 0]
            ),
          );
          for (let e of u) p2(e[0], e[1], 0.3);
          {
            let e = [905, -478];
            _5(...e) &&
              (o(
                h5([
                  m5(new c(2.4, 1.2, 2.4), `#b9b4a8`, [0, 0.6, 0]),
                  m5(new s(0.45, 0.95, 6.5, 4), `#c4bfb2`, [0, 4.4, 0], [0, Math.PI / 4, 0]),
                  m5(new od(0.45, 0.7, 4), `#c4bfb2`, [0, 8, 0], [0, Math.PI / 4, 0]),
                ]),
                t,
                ...e,
              ),
              p2(...e, 1.5));
          }
        })(e, a, s, o, i, fe));
      let Ee = () => {
        for (let e of u.ducks) e.visible = !!p.ducks;
        for (let e of u.warm) e.visible = f != `winter`;
        for (let e of u.cold) e.visible = f == `winter`;
        ge.forEach((e) => (e.off = f != `winter`));
      };
      return {
        tours: de,
        stops: ue,
        setSeason(e, t) {
          ((f = e), (p = t), Ee());
        },
        near: (e) => de.find((t) => Math.hypot(t.gd.x - e.x, t.gd.z - e.z) < 8),
        tick(e, t, r) {
          for (let e of [g, v, b, x, D, O, k, ...A, j]) e.count = 0;
          N = 0;
          for (let n of h) {
            let i = S(n, e, t, 2.4, 0.45, 4.5, (e, t) => _5(e, t), 5);
            i !== !1 &&
              (u5.position.set(n.x, _2(n.x, n.z), n.z),
              u5.rotation.set(Math.sin(n.ph) * 0.07 * !!i, -n.h, !i && Math.sin(r * 0.5 + n.f + n.ph) > 0.35 ? -0.38 : 0, `YXZ`),
              u5.scale.setScalar(1),
              l(g));
          }
          for (let n of _) {
            let r = S(n, e, t, 4.2, 2.6, 5.5, (e, t) => _5(e, t), 2.4);
            r !== !1 &&
              (u5.position.set(n.x, _2(n.x, n.z) + (r ? Math.abs(Math.sin(n.ph * 0.6)) * 0.12 : 0), n.z),
              u5.rotation.set(0, -n.h, r ? Math.cos(n.ph * 0.6) * 0.2 : 0, `YXZ`),
              u5.scale.setScalar(1.15),
              l(v));
          }
          for (let n of y) {
            let i = Math.hypot(n.x - t.x, n.z - t.z);
            if (i > 150) continue;
            if (!n.fly && i < 4.6 && Math.abs(t.v || 0) > 1) {
              let e = y5(n.hx, n.hz, 16, (e, n) => [0, 3].includes(E4(e, n)) && Math.hypot(e - t.x, n - t.z) > 9, Math.random) || [n.hx, n.hz];
              n.fly = {
                t: -Math.random() * 0.25,
                T: 2.6 + Math.random() * 1.4,
                x0: n.x,
                z0: n.z,
                x1: e[0],
                z1: e[1],
                s: (Math.random() - 0.5) * 12,
                u: 3 + Math.random() * 3,
              };
            }
            let a = 0,
              o = 0;
            if (n.fly) {
              let t = n.fly;
              t.t += e;
              let r = Math.max(0, Math.min(1, t.t / t.T)),
                i = r * r * (3 - 2 * r),
                s = n.x,
                c = n.z,
                l = t.x1 - t.x0,
                u = t.z1 - t.z0,
                d = Math.hypot(l, u) || 1;
              ((n.x = t.x0 + l * i - (u / d) * Math.sin(r * Math.PI) * t.s),
                (n.z = t.z0 + u * i + (l / d) * Math.sin(r * Math.PI) * t.s),
                (a = Math.sin(r ** 0.7 * Math.PI) * t.u),
                (o = 1),
                Math.hypot(n.x - s, n.z - c) > 0.005 && (n.h = Math.atan2(n.z - c, n.x - s)),
                r >= 1 && ((n.fly = null), (n.hx = n.x), (n.hz = n.z), (n.tx = n.x), (n.tz = n.z)));
            } else S(n, e, t, 1, 0.35, 0, (e, t) => [0, 3].includes(E4(e, t)), 2);
            let s = _2(n.x, n.z) + a;
            if (
              (u5.position.set(n.x, s, n.z),
              u5.rotation.set(0, -n.h, !o && Math.sin(r * 2.2 + n.ph) > 0.5 ? -0.5 * Math.abs(Math.sin(r * 9 + n.ph)) : o ? 0.25 : 0, `YXZ`),
              u5.scale.setScalar(1.1),
              l(b),
              o)
            )
              for (let e of [1, -1])
                (u5.rotation.set(Math.sin(r * 38 + n.ph) * 0.9 * e + (e < 0 ? Math.PI : 0), -n.h, 0, `YXZ`), (u5.position.y = s + 0.16), l(x));
          }
          if (p.ducks && Math.hypot(t.x - 230, t.z + 95) < 230)
            for (let t of T) {
              let n = t.tx - t.x,
                i = t.tz - t.z;
              if (Math.hypot(n, i) < 1)
                for (let e = 0; e < 12; e++) {
                  let e = y5(t.x, t.z, 24, w, Math.random);
                  if (!e) break;
                  let n = !0;
                  for (let r = 1; r < 8 && n; r++) n = w(t.x + ((e[0] - t.x) * r) / 8, t.z + ((e[1] - t.z) * r) / 8);
                  if (n) {
                    [t.tx, t.tz] = e;
                    break;
                  }
                }
              else {
                let r = Math.atan2(i, n);
                t.h = p5(t.h, r, Math.min(1, e * 1.6));
                let a = t.v * e * (Math.cos(r - t.h) > 0.5 ? 1 : 0.4),
                  o = t.x + Math.cos(t.h) * a,
                  s = t.z + Math.sin(t.h) * a;
                E4(o, s) == T4.WATER ? ((t.x = o), (t.z = s)) : ((t.tx = t.x), (t.tz = t.z), (t.h += 1));
              }
              if (
                (u5.position.set(t.x, C + 0.02 + Math.sin(r * 1.7 + t.ph) * 0.012, t.z),
                u5.rotation.set(0, -t.h, 0, `YXZ`),
                u5.scale.setScalar(t == E ? 1.25 : 1.1),
                l(t.male ? D : O),
                t == E)
              ) {
                let e = t.tr;
                (!e.length || Math.hypot(e[0][0] - t.x, e[0][1] - t.z) > 0.1) && (e.unshift([t.x, t.z, t.h]), (e.length = Math.min(e.length, 60)));
                for (let t = 0; t < 8; t++) {
                  let n = e[Math.min(e.length - 1, 6 + t * 4)];
                  n &&
                    (u5.position.set(n[0] + Math.sin(r + t * 2) * 0.05, C + 0.01 + Math.sin(r * 3 + t) * 0.01, n[1]),
                    u5.rotation.set(0, -n[2], 0),
                    u5.scale.setScalar(1.25),
                    l(k));
                }
              }
            }
          let i = re.geometry.attributes.position.array;
          for (let t of n.ps) {
            if (t.dog < 0 || t.x === void 0 || !t.e) continue;
            let n = t.x + Math.cos(t.h) * 1 - Math.sin(t.h) * 0.55,
              a = t.z + Math.sin(t.h) * 1 + Math.cos(t.h) * 0.55;
            (t.dx === void 0 || Math.hypot(t.dx - n, t.dz - a) > 5) && ((t.dx = n), (t.dz = a), (t.dh = t.h));
            let o = Math.min(1, e * 3.5);
            ((t.dx += (n - t.dx) * o),
              (t.dz += (a - t.dz) * o),
              (t.dh = p5(t.dh, t.h + (t.m < 0.4 ? Math.sin(r * 0.7 + t.i) : 0), Math.min(1, e * 4))),
              ie(t.dog, t.dx, t.dz, t.dh, t.ph * 1.7, t.m));
            let s = ee[t.dog];
            N < 40 &&
              i.set(
                [
                  t.x + Math.cos(t.h) * 0.12 - Math.sin(t.h) * 0.24 * t.s,
                  _2(t.x, t.z) + 0.86 * t.s,
                  t.z + Math.sin(t.h) * 0.12 + Math.cos(t.h) * 0.24 * t.s,
                  t.dx + Math.cos(t.dh) * 0.28 * s,
                  _2(t.dx, t.dz) + 0.58 * s,
                  t.dz + Math.sin(t.dh) * 0.28 * s,
                ],
                N++ * 6,
              );
          }
          if ((re.geometry.setDrawRange(0, N * 2), (re.geometry.attributes.position.needsUpdate = !0), f != `winter`))
            for (let e of ae)
              e.dog >= 0 && Math.hypot(e.x - t.x, e.z - t.z) < 150 && ie(e.dog, e.x - Math.sin(e.h) * 1.5, e.z + Math.cos(e.h) * 1.5, e.h + 0.5, 0, 0, !0);
          for (let n of de) {
            let i = n.wait <= 0;
            if (!i) n.wait -= e;
            else {
              let t = n.s;
              ((n.s += n.dir * 1.05 * e), (n.s < 8 || n.s > ce - 8) && ((n.dir *= -1), (n.s = Math.max(8, Math.min(ce - 8, n.s)))));
              for (let e of ue) e !== n.last && (t - e) * (n.s - e) <= 0 && ((n.wait = 14), (n.last = e));
            }
            let a = (r, i, a) => {
              let o = le(i),
                s = o[0] - Math.sin(o[2]) * a,
                c = o[1] + Math.cos(o[2]) * a;
              (!r.x || Math.hypot(r.x - s, r.z - c) > 12) && ((r.x = s), (r.z = c));
              let l = Math.min(1, e * 2.2),
                u = r.x,
                d = r.z;
              ((r.x += (s - r.x) * l), (r.z += (c - r.z) * l));
              let f = r.x - t.x,
                p = r.z - t.z,
                m = Math.hypot(f, p);
              m < 1.8 && m > 0.01 && ((r.x += (f / m) * (1.8 - m) * 0.3), (r.z += (p / m) * (1.8 - m) * 0.3));
              let h = e ? Math.hypot(r.x - u, r.z - d) / e : 0;
              return (
                (r.amp += (Math.min(0.5, h * 0.5) - r.amp) * Math.min(1, e * 6)),
                (r.ph += ((Math.min(1.6, h) * 4.5) / (r.look?.sway || 1)) * e),
                (r.road = E4(r.x, r.z) == T4.ROAD),
                h > 0.25 ? o[2] + (n.dir < 0 ? Math.PI : 0) : null
              );
            };
            a(n.gd, n.s, 0);
            let o = (e) => e + Math.PI,
              s = le(n.s)[2] + (n.dir < 0 ? Math.PI : 0);
            n.gd.h = p5(n.gd.h, i ? s : o(s), Math.min(1, e * 4));
            for (let t of n.fol) (a(t, n.s - n.dir * t.back, t.lat), (t.h = p5(t.h, i ? s : Math.atan2(n.gd.z - t.z, n.gd.x - t.x), Math.min(1, e * 4))));
            (n.g.position.set(n.gd.x, _2(n.gd.x, n.gd.z) + Math.abs(Math.cos(n.gd.ph)) * 0.05 * n.gd.amp, n.gd.z),
              n.g.rotation.set(0, -n.gd.h, i ? 0 : Math.sin(r * 2) * 0.03),
              (n.g.visible = Math.hypot(n.gd.x - t.x, n.gd.z - t.z) < 220));
          }
          if (f == `winter`)
            for (let t of ge) {
              t.a += t.sp * e;
              let n = _e(t.a) * t.sk,
                r = me[0] + Math.cos(t.a) * n,
                i = me[1] + Math.sin(t.a) * n;
              ((t.h = e ? p5(t.h, Math.atan2(i - t.z, r - t.x), Math.min(1, e * 6)) : t.h), (t.x = r), (t.z = i), (t.ph += e * 2.4));
            }
          Te.visible &&
            (xe.forEach((e, t) => {
              let n = e.a + r * 0.012,
                i = e.x + Math.cos(n) * 45,
                a = e.z + Math.sin(n) * 14;
              (u5.position.set(i, Se + Math.sin(r * 0.9 + t) * 0.05, a),
                u5.rotation.set(Math.sin(r * 0.6 + t) * 0.06 + 0.1, -n - Math.PI / 2, 0),
                u5.scale.setScalar(1.25),
                u5.updateMatrix(),
                Te.setMatrixAt(t, u5.matrix));
            }),
            (Te.instanceMatrix.needsUpdate = !0));
          for (let e of [g, v, b, x, D, O, k, ...A, j]) ((e.instanceMatrix.needsUpdate = !0), (e.instanceColor.needsUpdate = !0));
        },
      };
    })(h7, n9.trees, m9)),
    (o9 = (function (root, t) {
      let glowN = 0,
        mats = new Map();
      let put = (e, key, L) => {
        if (!L.length) return;
        let n = L.length,
          r = Math.ceil(n / 4) | 0,
          i = 2048,
          a = i / 4,
          o = 44;
        Math.ceil((r * o) / i);
        let s = Math.floor(i / o) * 4,
          c = [];
        for (let t = 0; t * s < n; t++) {
          let r = document.createElement(`canvas`);
          r.width = i;
          let l = Math.min(s, n - t * s);
          r.height = Math.ceil(l / 4) * o;
          let u = r.getContext(`2d`);
          ((u.textBaseline = `middle`), (u.textAlign = `center`));
          let d = [],
            f = [],
            p = [];
          for (let e = 0; e < l; e++) {
            let n = L[t * s + e],
              [c, l] = n.k == 0 ? x5[(n.n.length * 7 + n.n.charCodeAt(0)) % 6] : b5[n.k],
              m = (e % 4) * a,
              h = ((e / 4) | 0) * o;
            ((u.fillStyle = c), u.fillRect(m, h, a, o), (u.fillStyle = l));
            let g = o * 0.66,
              _ = () => (u.font = `${n.k == 3 || n.k == 4 ? `` : `600 `}${g}px ${n.k >= 3 ? `Georgia,serif` : `"Avenir Next","Segoe UI",Arial,sans-serif`}`);
            _();
            let v = u.measureText(n.n).width,
              y = Math.min(1, (a * 0.94) / v);
            (u.save(),
              u.translate(m + a / 2, h + o * 0.53),
              u.scale(Math.max(y, 0.6), 1),
              y < 0.6 && ((g *= y / 0.6), _()),
              u.fillText(n.n, 0, 0),
              u.restore());
            let b = Math.min(a, Math.max(v * 1.12, o * 3)) / o,
              x = (m + a / 2 - Math.min(a, Math.max(v * 1.12, o * 3)) / 2 + 1) / i,
              S = (m + a / 2 + Math.min(a, Math.max(v * 1.12, o * 3)) / 2 - 1) / i,
              C = 1 - (h + o - 1) / r.height,
              w = 1 - (h + 1) / r.height,
              T = Math.cos(n.a),
              E = Math.sin(n.a),
              D = -T;
            !((e) => E4(n.x + E * e, n.z + D * e) != 5)(1.6) && E4(n.x - E * 1.6, n.z - D * 1.6) != 5 && ((E = -E), (D = -D));
            let O = Math.max(n.y, q(n.x, n.z)) + (n.k == 3 || n.k == 5 ? 4.35 : 3.72),
              k = Math.min(0.72, Math.max(0.36, (n.w * 0.98) / b)),
              A = Math.min(n.w * 0.98, k * b),
              j = D,
              M = -E,
              ee = (e, t, n, r, i, a, o, s) => {
                let c = [e[0] - t * r, s - i, e[1] - n * r],
                  l = [e[0] + t * r, s - i, e[1] + n * r],
                  u = [l[0], s + i, l[2]],
                  m = [c[0], s + i, c[2]];
                d.push(...c, ...l, ...u, ...c, ...u, ...m);
                for (let e = 0; e < 6; e++) f.push(a, 0, o);
                p.push(x, C, S, C, S, w, x, C, S, w, x, w);
              };
            if ((ee([n.x + E * 0.16, n.z + D * 0.16], j, M, A / 2, k / 2, E, D, O), n.k <= 3)) {
              let e = Math.min(2, Math.max(1.1, 0.55 * b * 0.62)),
                t = [n.x + E * (0.3 + e / 2), n.z + D * (0.3 + e / 2)],
                r = O + 0.95;
              for (let n of [1, -1]) ee([t[0] + j * 0.03 * n, t[1] + M * 0.03 * n], -E * n, -D * n, e / 2, 0.275, j * n, M * n, r);
            }
          }
          let m = new pc();
          (m.setAttribute(`position`, new H(d, 3)), m.setAttribute(`normal`, new H(f, 3)), m.setAttribute(`uv`, new H(p, 2)));
          let h = new Tu(r);
          ((h.colorSpace = Cr), (h.anisotropy = 8));
          let g = new hf({ map: h, emissive: `#fff`, emissiveMap: h, emissiveIntensity: 0.12, roughness: 0.7 }),
            _ = new gl(m, g);
          (e.add(_), key.startsWith(`core`) ? reach(_, 420) : (e.far ??= []).push([_, 300]), (g.emissiveIntensity = 0.12 + glowN * 0.75), c.push(g));
        }
        mats.set(key, c);
      };
      spread(W.signs, (k, l) => put(root, `core` + k, l));
      return {
        put,
        drop(k) {
          for (let e of mats.get(k) || []) (e.map.dispose(), e.dispose());
          mats.delete(k);
        },
        setNight(e) {
          glowN = e;
          for (let c of mats.values()) for (let t of c) t.emissiveIntensity = 0.12 + e * 0.75;
        },
      };
    })(h7, matchMedia(`(pointer:coarse)`).matches)),
    m9.extra.push(...s9.crew),
    (scenes = folk(m9)),
    x7.push(...MORE),
    (fest = moments(h7)),
    (m9.riders = p9.riders),
    m9.onStep((e, t, n, r, i) => l7.snow.value && l9.dot(e, t, n, r, i)),
    (pC = [...m9.ps, ...m9.extra]),
    (u9 = (function (e, t) {
      let n = (e) => document.querySelector(e),
        r = (e, t, n) => `<button class="card" ${e} aria-pressed="false"><span class="pic">${t}</span><span class="nm">${n}</span></button>`,
        i = [
          [`kid`, `f`],
          [`adult`, `f`],
          [`parent`, `f`],
          [`older`, `f`],
          [`kid`, `m`],
          [`adult`, `m`],
          [`parent`, `m`],
          [`older`, `m`],
        ];
      ((n(`#p-who`).innerHTML = i.map(([e, t]) => r(`data-who="${e}" data-sex="${t}"`, `<img alt="">`, Cx[e][t])).join(``)),
        (n(`#p-season`).innerHTML = [`spring`, `summer`, `fall`, `winter`]
          .map((e) =>
            r(
              `data-season="${e}"`,
              ((e) =>
                `<svg viewBox="0 0 96 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="96" height="72" fill="${c5[e]}"/><path d="M0 58Q30 50 52 55T96 52V72H0Z" fill="${s5[e]}"/><path d="M48 60V34M48 46L36 32M48 42L61 29M48 36L44 22${e == `winter` ? `M36 32L30 26M36 32L38 23M61 29L68 24M61 29L59 20` : ``}" stroke="#5b4636" stroke-width="${e == `winter` ? 3 : 4.5}" fill="none" stroke-linecap="round"/>${
                  o5[e].length
                    ? [
                        [34, 28, 13],
                        [60, 26, 14],
                        [47, 18, 15],
                        [47, 31, 12],
                      ]
                        .map(([t, n, r], i) => `<circle cx="${t}" cy="${n}" r="${r}" fill="${o5[e][i % 3]}"/>`)
                        .join(``)
                    : [
                        [14, 14],
                        [27, 40],
                        [76, 12],
                        [84, 34],
                        [66, 44],
                        [20, 28],
                        [48, 8],
                      ]
                        .map(([e, t]) => `<circle cx="${e}" cy="${t}" r="2" fill="#fff"/>`)
                        .join(``)
                }${
                  e == `fall`
                    ? `<path d="M22 60l4-3 2 4zM66 62l5-2 0 5zM78 46l4-3 1 4z" fill="#d9772e"/>`
                    : e == `spring`
                      ? [
                          [18, 60],
                          [28, 64],
                          [70, 62],
                          [80, 58],
                        ]
                          .map(([e, t], n) => `<circle cx="${e}" cy="${t}" r="2.6" fill="${n % 2 ? `#f6c445` : `#e8455a`}"/>`)
                          .join(``)
                      : ``
                }</svg>`)(e),
              e[0].toUpperCase() + e.slice(1),
            ),
          )
          .join(``)),
        (n(`#p-time`).innerHTML = [
          [`morning`, `Morning`],
          [`golden`, `Golden hour`],
          [`night`, `Night`],
        ]
          .map(([e, t]) =>
            r(
              `data-t="${e}"`,
              `<svg viewBox="0 0 96 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g${e}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a5[e][0]}"/><stop offset="1" stop-color="${a5[e][1]}"/></linearGradient></defs><rect width="96" height="72" fill="url(#g${e})"/>${
                e == `night`
                  ? `<path d="M66 14a11 11 0 1 0 9 17 9 9 0 0 1-9-17z" fill="#f4ecd0"/>` +
                    [
                      [16, 14],
                      [34, 24],
                      [46, 10],
                      [26, 36],
                      [84, 42],
                    ]
                      .map(([e, t]) => `<circle cx="${e}" cy="${t}" r="1.3" fill="#fff"/>`)
                      .join(``)
                  : `<circle cx="${e == `morning` ? 68 : 30}" cy="${e == `morning` ? 22 : 44}" r="${e == `morning` ? 9 : 12}" fill="${e == `morning` ? `#fff3c4` : `#ffe0a0`}"/>`
              }<path d="M0 72V54h10v-8h12v10h8V36h9v18h9V28l5-8 5 8v26h8V42h12v12h8v-6h10v24z" fill="${e == `night` ? `#0a1226` : e == `golden` ? `#4a3a48` : `#5e7488`}"/>${
                e == `night`
                  ? [
                      [14, 52],
                      [33, 42],
                      [51, 34],
                      [70, 48],
                      [88, 58],
                      [33, 52],
                    ]
                      .map(([e, t]) => `<rect x="${e}" y="${t}" width="2.6" height="3.4" fill="#ffd27a"/>`)
                      .join(``)
                  : ``
              }</svg>`,
              t,
            ),
          )
          .join(``)));
      let a = [...document.querySelectorAll(`[role=tab]`)],
        o = (e) => {
          for (let t of a) {
            let r = t === e;
            (t.setAttribute(`aria-selected`, r), (t.tabIndex = r ? 0 : -1), (n(`#` + t.getAttribute(`aria-controls`)).hidden = !r));
          }
        };
      a.forEach((e, t) => {
        ((e.onclick = () => o(e)),
          (e.onkeydown = (e) => {
            let n = e.key == `ArrowRight` ? 1 : e.key == `ArrowLeft` ? -1 : 0;
            if (n) {
              (e.preventDefault(), e.stopPropagation());
              let r = a[(t + n + a.length) % a.length];
              (o(r), r.focus());
            }
          }));
      });
      let s = new ra(176, 176, { samples: 4 }),
        c = new vo(),
        l = new bp(27, 1, 0.1, 20),
        u = new hf({ vertexColors: !0, roughness: 0.75 }),
        d = new Tp(`#fff1dc`, 2.6);
      (d.position.set(3, 4, 2.4), c.add(d, new cp(`#e8f1ff`, `#b59a80`, 1.9)));
      let f = new Uint8Array(123904),
        p = document.createElement(`canvas`);
      p.width = p.height = 176;
      let m = p.getContext(`2d`),
        h = Uint8Array.from({ length: 256 }, (e, t) => Math.round(255 * (t / 255 <= 0.0031308 ? (12.92 * t) / 255 : 1.055 * (t / 255) ** (1 / 2.4) - 0.055))),
        g = new V(),
        _ = (t, n, r) => {
          let i = n5(u, { who: t, sex: n, g: n, season: r });
          (i.pose(0.6, 0, 0, 0, 0.12), c.add(i));
          let a = t == `parent` ? 2.75 : 2.15;
          (l.position.set(0.1 + a * 0.86, 1.72, a * 0.52), l.lookAt(t == `parent` ? -0.13 : 0.04, 1.44, 0));
          let o = e.getRenderTarget(),
            d = e.toneMapping,
            _ = e.getClearAlpha(),
            v = e.shadowMap.autoUpdate,
            y = e.shadowMap.needsUpdate;
          (e.getClearColor(g),
            (e.toneMapping = 0),
            (e.shadowMap.autoUpdate = !1),
            (e.shadowMap.needsUpdate = !1),
            e.setClearColor(0, 0),
            e.setRenderTarget(s),
            e.clear(),
            e.render(c, l),
            e.readRenderTargetPixels(s, 0, 0, 176, 176, f),
            e.setRenderTarget(o),
            e.setClearColor(g, _),
            (e.toneMapping = d),
            (e.shadowMap.autoUpdate = v),
            (e.shadowMap.needsUpdate = y),
            c.remove(i),
            i.traverse((e) => e.geometry?.dispose()));
          let b = m.createImageData(176, 176);
          for (let e = 0; e < 176; e++)
            for (let t = 0; t < 176; t++) {
              let n = ((175 - e) * 176 + t) * 4,
                r = (e * 176 + t) * 4,
                i = f[n + 3] || 1;
              for (let e = 0; e < 3; e++) b.data[r + e] = h[Math.min(255, (f[n + e] * 255) / i)];
              b.data[r + 3] = f[n + 3];
            }
          return (m.putImageData(b, 0, 0), p.toDataURL());
        },
        v = 0;
      return {
        who(e, t) {
          (((e, t) => document.querySelectorAll(e).forEach((e) => e.setAttribute(`aria-pressed`, t(e))))(
            `#p-who .card`,
            (n) => n.dataset.who == e && n.dataset.sex == t,
          ),
            (n(`#v-who`).textContent = Cx[e][t]));
        },
        time(e) {
          n(`#v-time`).textContent = { morning: `Morning`, golden: `Golden hour`, night: `Night` }[e];
        },
        season(e) {
          n(`#v-season`).textContent = e[0].toUpperCase() + e.slice(1);
          let t = ++v;
          [...document.querySelectorAll(`#p-who .card`)].forEach((n, r) =>
            setTimeout(
              () => {
                t == v && (n.querySelector(`img`).src = _(n.dataset.who, n.dataset.sex, e));
              },
              30 + r * 45,
            ),
          );
        },
      };
    })(m7, () => w7)),
    // bits thrown up by the back wheel: leaves and grass on a lawn, dust on a path, snow in winter; nothing on a clean street
    (crumbs = (function () {
      let N = 48,
        p = new Float32Array(N * 3).fill(-999),
        c = new Float32Array(N * 3),
        v = [...Array(N)].map(() => ({ t: 0, x: 0, y: 0, z: 0, g: 0 })),
        g = new pc(),
        k = new V(),
        at = 0,
        due = 0,
        busy = !1;
      (g.setAttribute(`position`, new ws(p, 3)), g.setAttribute(`color`, new ws(c, 3)));
      let m = new Cu(g, new vu({ size: 0.055, vertexColors: !0, transparent: !0, opacity: 0.85, depthWrite: !1 }));
      ((m.frustumCulled = !1), (m.visible = !1), h7.add(m));
      return {
        roll(e, on) {
          let s = Math.abs($.v),
            snow = l7.snow.value > 0.5,
            kind = snow
              ? [`#ffffff`, `#e6edf5`]
              : on == 1
                ? w7 == `fall`
                  ? [`#c9822e`, `#a9502a`, `#6b8a3c`]
                  : [`#6b8a3c`, `#55722f`, `#7a6a48`]
                : on == 5 || on == 3
                  ? [`#a89c86`, `#8f8574`]
                  : null;
          if (!kind || s < 2.4 || $.up || $.y > $.gy + 0.03 || u7) return;
          for (due += e * Math.min(s, 8) * (on == 1 || snow ? 2.6 : 1.3); due > 1; due--) {
            let i = at++ % N,
              q = v[i],
              [a, b] = [Math.cos($.h), Math.sin($.h)],
              o = (Math.random() - 0.5) * 0.1;
            (p.set([$.x - a * 0.72 - b * o, $.y + 0.05, $.z - b * 0.72 + a * o], i * 3),
              k.set(kind[(Math.random() * kind.length) | 0]),
              c.set([k.r, k.g, k.b], i * 3),
              (q.t = 0.55),
              (q.x = -a * s * 0.12 + (Math.random() - 0.5) * 0.9),
              (q.z = -b * s * 0.12 + (Math.random() - 0.5) * 0.9),
              (q.y = 0.7 + Math.random() * 0.9),
              (q.g = $.y));
            busy = !0;
          }
        },
        tick(e) {
          if (!busy) return;
          busy = !1;
          for (let i = 0; i < N; i++) {
            let q = v[i];
            if (q.t <= 0) continue;
            ((q.t -= e), (q.y -= 6 * e), (busy = !0));
            if (q.t <= 0) p[i * 3 + 1] = -999;
            else ((p[i * 3] += q.x * e), (p[i * 3 + 1] = Math.max(q.g + 0.02, p[i * 3 + 1] + q.y * e)), (p[i * 3 + 2] += q.z * e));
          }
          m.visible = busy;
          g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = !0;
        },
      };
    })()),
    (d9 = (function () {
      let e = new Float32Array(2700),
        t = [];
      for (let n = 0; n < 900; n++) (e.set([Math.random() * 44, Math.random() * 16, Math.random() * 44], n * 3), t.push(Math.random()));
      let n = new pc();
      n.setAttribute(`position`, new ws(e, 3));
      let c = document.createElement(`canvas`);
      c.width = c.height = 32;
      let g = c.getContext(`2d`);
      ((g.fillStyle = `#fff`), g.beginPath(), g.ellipse(16, 16, 15, 9, 0.7, 0, 7), g.fill());
      let r = new vu({ size: 0.13, map: new Tu(c), alphaTest: 0.4, transparent: !0, opacity: 0.92, depthWrite: !1 }),
        i = new Cu(n, r);
      ((i.frustumCulled = !1), h7.add(i));
      let a = null,
        o = (e, t, n) => e - Math.floor((e - t + n / 2) / n) * n;
      return {
        set(e) {
          ((a = e), (i.visible = !!e), e && (r.color.set(e.c), (r.size = e.s), n.setDrawRange(0, e.n)));
        },
        tick(r, i) {
          if (!a) return;
          let s = g7.position;
          for (let n = 0; n < a.n; n++) {
            let c = n * 3;
            ((e[c] = o(e[c] + (0.5 + Math.sin(i * 0.9 + t[n] * 9) * 0.8) * r, s.x, 44)),
              (e[c + 1] = o(e[c + 1] - a.v * (0.6 + t[n] * 0.8) * r, s.y + 4, 16)),
              (e[c + 2] = o(e[c + 2] + Math.cos(i * 0.7 + t[n] * 7) * 0.7 * r, s.z, 44)));
          }
          n.attributes.position.needsUpdate = !0;
        },
      };
    })()),
    pb.avoid(m2),
    (w7 = f7.season),
    (function () {
      let e = new hf({ vertexColors: !0, roughness: 0.42, metalness: 0.2 }),
        t = (t) => {
          let n = new gl(t, e);
          return ((n.castShadow = !0), n);
        };
      (x9.add(t(v3())), (T9 = t(_3())).position.set(-0.54, 0.33, 0), (E9 = t(b3())).position.set(0.02, 0.3, 0), x9.add(T9, E9), (S9.position.x = 0.4));
      let n = t(y3());
      ((n.position.x = -0.4),
        (w9 = t(_3())).position.set(0.14, 0.33, 0),
        (eS = new gl(new nd(0.24, 0.16, 0.3), new hf({ roughness: 0.7 }))).position.set(0.2, 0.83, 0),
        (eS.castShadow = !0),
        (eS.visible = !1),
        S9.add(n, w9, eS),
        x9.add(S9),
        b9.add(x9),
        rS(),
        (tS = new Sp(`#ffe9c4`, 0, 38, 0.5, 0.6, 1.2)).position.set(0.9, 1, 0),
        tS.target.position.set(9, 0, 0),
        b9.add(tS, tS.target),
        h7.add(b9));
    })(),
    (function () {
      let e = new ad(1.7, 1.7, 46, 28, 1, !0),
        t = new pf({
          transparent: !0,
          depthWrite: !1,
          side: 2,
          blending: 2,
          uniforms: { t: l7.time },
          vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader: `varying vec2 u;uniform float t;void main(){float a=pow(1.-u.y,2.4)*(.55+.18*sin(u.y*60.-t*5.));gl_FragColor=vec4(1.,.62,.16,a*.75);}`,
        }),
        n = new gl(e, t);
      n.position.y = 23;
      let r = new gl(new cf(2.3, 0.09, 8, 48).rotateX(Math.PI / 2), new Tc({ color: `#ffab2e` }));
      ((r.position.y = 0.15), TS.add(n, r), h7.add(TS));
    })(),
    (TS.visible = !1),
    p9.init($),
    ew(f7.season),
    tw(f7.who, f7.sex),
    nw(f7.units),
    m9.tick(0.01, $, 0, !0),
    (c7(`#found`).textContent = `${f7.seen.length} of ${x7.length} places`),
    TC(`golden`),
    await b7(`Pumping the tires`, 94),
    lw(0.016),
    await b7(`Ready`, 100),
    (c7(`#start`).disabled = !1),
    gfx(f7.gfx || `full`, !1),
    document.body.classList.add(`ready`),
    requestAnimationFrame(pw));
})().catch((e) => {
  (console.error(e), (c7(`#loadtxt`).textContent = `This browser could not start the 3D view. Try turning on graphics acceleration.`));
}),
  (c7(`#start`).onclick = mw),
  (c7(`#snd`).onclick = (e) => {
    (n7.set(!n7.on), (e.target.textContent = n7.on ? `Sound on` : `Sound off`));
  }),
  c7(`#opts`).addEventListener(`click`, (e) => {
    let t = e.target.closest(`button`);
    if (!t || !u9) return;
    let n = t.dataset;
    n.t ? TC(n.t) : n.season ? ew(n.season) : n.who ? tw(n.who, n.sex) : n.units ? nw(n.units) : n.gfx && gfx(n.gfx);
  }));
var hw = (e) => {
  if ((c7(`#sheet`).classList.toggle(`show`, e), e)) {
    c7(`#sheet .in`).prepend(c7(`#opts`));
    for (let e in iS) iS[e] = 0;
  }
};
((c7(`#setb`).onclick = () => hw(!0)),
  (c7(`#done`).onclick = () => hw(!1)),
  (c7(`#sheet`).onclick = (e) => {
    e.target.id == `sheet` && hw(!1);
  }),
  addEventListener(`keydown`, (e) => {
    e.key == `Escape` && hw(!1);
  }),
  (c7(`#mapb`).onclick = () => wC()),
  (c7(`#mapx`).onclick = () => wC()),
  (xC.onclick = () => wC()));
{
  let e = c7(`#stick`),
    t = e.firstElementChild,
    n = null,
    r = (n) => {
      let r = e.getBoundingClientRect(),
        i = Math.max(-1, Math.min(1, (n.clientX - r.left - r.width / 2) / (r.width / 2)));
      ((aS.x = i * Math.abs(i)), (t.style.transform = `translateX(${i * 38}px)`));
    };
  ((e.onpointerdown = (t) => {
    ((n = t.pointerId), e.setPointerCapture(n), r(t));
  }),
    (e.onpointermove = (e) => {
      e.pointerId == n && r(e);
    }),
    (e.onpointerup = e.onpointercancel =
      () => {
        ((n = null), (aS.x = 0), (t.style.transform = ``));
      }));
  for (let [e, t, n] of [
    [`#tgo`, `go`, 2],
    [`#tbr`, `br`, 1],
  ]) {
    let r = c7(e);
    ((r.onpointerdown = (e) => {
      (r.setPointerCapture(e.pointerId), (aS[t] = n));
    }),
      (r.onpointerup = r.onpointercancel = () => (aS[t] = 0)));
  }
  ((c7(`#tbell`).onpointerdown = sS), matchMedia(`(pointer:coarse)`).matches && document.body.classList.add(`touch`));
}
window.__g = {
  // what the wheels could hit within r meters
  solids: (x, z, r = 2) => {
    let out = new Set();
    for (let i = Math.floor((x - r) / a4); i <= Math.floor((x + r) / a4); i++)
      for (let j = Math.floor((z - r) / a4); j <= Math.floor((z + r) / a4); j++) {
        let c = o4.get(i * 4096 + j);
        for (let e of c?.s || []) (([a, b]) => Math.hypot(a - x, b - z) < r && out.add(e))(E2(x, z, e.ax, e.az, e.bx, e.bz));
        for (let e of c?.c || []) Math.hypot(e[0] - x, e[1] - z) < r + e[2] && out.add(e);
      }
    return [...out];
  },
  W,
  hAt: _2,
  get trains() {
    return railway;
  },
  get fest() {
    return fest;
  },
  mAt: m4,
  CITY: u2,
  blocks,
  get cars_() {
    return p9;
  },
  get street() {
    return s9;
  },
  get air() {
    return c9;
  },
  get tracks() {
    return l9;
  },
  setSeason: ew,
  setWho: tw,
  setUnits: nw,
  rideTo: aC,
  startErrands: iC,
  stopErrands: rC,
  get ppl() {
    return m9;
  },
  get carsAll() {
    return p9.cars;
  },
  get life() {
    return a9;
  },
  get scenery() {
    return n9;
  },
  get route() {
    return g9;
  },
  P: $,
  keys: iS,
  tick: lw,
  cam: g7,
  scene: h7,
  renderer: m7,
  nav: pb,
  ERR: t9,
  PLACES: x7,
  save: f7,
  setTime: TC,
  start: mw,
  errand: nC,
  get s() {
    return {
      mode: v9,
      cur: yS,
      phase: bS,
      tm: xS,
      par: SS,
      target: CS,
      view: dS,
      quality: _7,
      fps: sw,
      duck: wS.map((e) => e.got),
      cars: p9.cars.filter((e) => e.e).length,
      info: { ...m7.info.render },
      best: i9.bestC,
    };
  },
  setView: (e) => {
    ((dS = e), (hS = !0));
  },
  tele(e, t, n, up) {
    (($.x = e),
      ($.z = t),
      n != null && ($.h = n),
      ($.v = 0),
      blocks.sync(e, t),
      ($.y = $.gy = $.ly = _2(e, t, up)),
      (hS = !0),
      f9(1e6, 1e6),
      m9.ps.forEach((e) => (e.e = null)),
      m9.tick(0.01, $, aw, !0));
  },
};
