// What the ground is made of, and the small things on it: textures, wear, litter, covers, drains, tree pits and flowers.
import * as THREE from "three";

const speck = (c, t, r, n, colors, a) => {
  for (let i = 0; i < n; i++) {
    c.fillStyle = colors[(r() * colors.length) | 0];
    const s = 0.8 + r() * a;
    c.fillRect(r() * t, r() * t, s, s);
  }
};
// draws something so that it also wraps round the edges of the tile
const wrap = (c, t, x, y, m, fn) => {
  for (const a of [0, x < m ? t : x > t - m ? -t : 0])
    for (const b of [0, y < m ? t : y > t - m ? -t : 0]) {
      if ((a && a === 0) || (b && b === 0)) continue;
      c.save();
      c.translate(x + a, y + b);
      fn();
      c.restore();
    }
};
// (make: canvas size, painter -> repeating texture)
export const textures = (make) => ({
  asphalt: () =>
    make(1024, (c, t, r) => {
      c.fillStyle = "#56565a";
      c.fillRect(0, 0, t, t);
      speck(c, t, r, 6e4, ["#4b4b4f", "#606064", "#6a6a6d", "#45454a", "#58585c"], 1.6);
      // single pale and dark stones in the tar
      speck(c, t, r, 5200, ["#85837e", "#7b7a78", "#37373b", "#8f8b83"], 2.2);
    }),
  paving: () =>
    make(1024, (c, t, r) => {
      c.fillStyle = "#aca596";
      c.fillRect(0, 0, t, t);
      speck(c, t, r, 42e3, ["#a19a8b", "#b6af9f", "#a8a192", "#beb7a8"], 1.6);
      speck(c, t, r, 900, ["#8a8376", "#948d80"], 2.4);
      const h = t / 2;
      for (let i = 0; i < 2; i++)
        for (const [x, y, w, d] of [
          [i * h, 0, 5, t],
          [0, i * h, t, 5],
        ]) {
          // a tooled joint: dark groove, worn light edges
          c.fillStyle = "rgba(255,250,238,.16)";
          c.fillRect(x - (w < t ? 7 : 0), y - (d < t ? 7 : 0), w < t ? w + 14 : w, d < t ? d + 14 : d);
          c.fillStyle = "#7d7668";
          c.fillRect(x, y, w, d);
        }
    }),
  brick: () =>
    make(1024, (c, t, r) => {
      c.fillStyle = "#6d5b4e";
      c.fillRect(0, 0, t, t);
      speck(c, t, r, 12e3, ["#7c6a5c", "#5e4d42", "#8a7868"], 2);
      const k = new THREE.Color(),
        w = t / 8,
        h = t / 16;
      for (let i = 0; i < 16; i++)
        for (let j = 0; j < 8; j++) {
          const x = j * w + (i % 2 ? w / 2 : 0),
            y = i * h;
          k.set(r() < 0.12 ? "#7c3f33" : r() < 0.1 ? "#a8705a" : "#94523f").offsetHSL((r() - 0.5) * 0.02, (r() - 0.5) * 0.1, (r() - 0.5) * 0.08);
          for (const o of x + w > t ? [0, -t] : [0]) {
            c.fillStyle = "#" + k.getHexString();
            c.beginPath();
            c.roundRect(x + o + 3, y + 3, w - 6, h - 6, 5);
            c.fill();
            c.fillStyle = "rgba(255,225,200,.13)";
            c.fillRect(x + o + 6, y + 4, w - 12, 3);
            c.fillStyle = "rgba(20,8,5,.2)";
            c.fillRect(x + o + 6, y + h - 8, w - 12, 4);
          }
        }
      speck(c, t, r, 16e3, ["rgba(0,0,0,.12)", "rgba(255,230,210,.1)", "rgba(0,0,0,.2)"], 2);
    }),
  grass: () =>
    make(1024, (c, t, r) => {
      c.fillStyle = "#4f6a2e";
      c.fillRect(0, 0, t, t);
      speck(c, t, r, 16e3, ["#466127", "#587534", "#3f5823"], 4);
      // blades, the later ones lighter and on top
      const tone = ["#4a6629", "#55722f", "#607f37", "#6c8b40", "#789648", "#84a052"];
      c.lineCap = "round";
      for (let i = 0; i < 15e3; i++) {
        const x = r() * t,
          y = r() * t,
          a = -1.57 + (r() - 0.5) * 2.4,
          l = 7 + r() * 13,
          col = tone[Math.min(5, ((i / 15e3) * 4 + r() * 2.4) | 0)],
          b = (r() - 0.5) * 7;
        wrap(c, t, x, y, 22, () => {
          c.strokeStyle = col;
          c.lineWidth = 1.1 + (l - 7) * 0.07;
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(Math.cos(a) * l * 0.5 + b, Math.sin(a) * l * 0.5, Math.cos(a) * l, Math.sin(a) * l);
          c.stroke();
        });
      }
    }),
  path: () =>
    make(1024, (c, t, r) => {
      c.fillStyle = "#8f897e";
      c.fillRect(0, 0, t, t);
      speck(c, t, r, 5e4, ["#857f75", "#99938a", "#a29c90", "#7c766c"], 2);
      speck(c, t, r, 3600, ["#b5ae9f", "#6c665d", "#a8977f"], 3.2);
    }),
});

// how each surface ages, on top of its texture. vW: metres on the map, nN: smooth noise, hN: random per spot, near: 1 close by
export const PRE = `
uniform vec3 uLitA,uLitB,uLitC;uniform float uLit,uFine;
vec3 lit(vec3 base,vec2 p,float s,float dens,float near){
 p+=(vec2(nN(p*1.9),nN(p*1.9+17.))-.5)*.55;vec2 g=p/s,i=floor(g),f=fract(g)-.5;float h=hN(i+3.1),k=hN(i+5.5);
 f-=(vec2(hN(i+7.7),hN(i+1.3))-.5)*.5;float a=h*91.;f=mat2(cos(a),-sin(a),sin(a),cos(a))*f;
 float d=length(vec2(f.x,f.y*(1.9+k)))+abs(f.y)*.25,w=fwidth(g.x)+fwidth(g.y);
 float m=(1.-smoothstep(.2,.22+w,d))*step(h,dens)*near;
 vec3 c=k<.4?uLitA:k<.75?uLitB:uLitC;return mix(base,c*(.75+.5*hN(i+9.2)),m);}
`;
const litter = (k) =>
  `{float dn=uLit*${k}*smoothstep(.35,.8,nN(vW*.13+4.)*.6+nN(vW*.5)*.4);if(dn>.004){diffuseColor.rgb=lit(diffuseColor.rgb,vW,.21,dn,near);diffuseColor.rgb=lit(diffuseColor.rgb,vW.yx*mat2(.8,.6,-.6,.8)+5.,.17,dn*.8,near);}}`;
const twice = (k, s) => `diffuseColor.rgb*=mix(vec3(1.),texture2D(map,vW.yx*${s}+.37).rgb/max(textureLod(map,vec2(.5),12.).rgb,vec3(.01)),${k});`;
export const SURFACE = {
  asphalt: `${twice(".5", ".071")}
{float p=nN(vW*.09+7.);diffuseColor.rgb*=1.-.2*smoothstep(.6,.625,p)+.12*smoothstep(.4,.36,p);
float px=length(fwidth(vW)),z=(nN(vW*.9)-.5)*.05+(nN(vW*3.)-.5)*.012,
c=dot(vW,vec2(.083,.031))+(nN(vW*.07)-.5)*1.1+z,d=dot(vW,vec2(-.029,.071))+(nN(vW*.06+20.)-.5)*1.1+z,C=abs(fract(c)-.5)/max(fwidth(c),1e-6)*px,E=abs(fract(d)-.5)/max(fwidth(d),1e-6)*px;
float k=max((1.-smoothstep(.01,.018+px,C))*smoothstep(.48,.6,nN(vW*.05+3.)),(1.-smoothstep(.007,.014+px,E))*smoothstep(.55,.68,nN(vW*.06+31.)));
diffuseColor.rgb*=1.-.5*k*near;
diffuseColor.rgb*=1.-.22*smoothstep(.72,.9,nN(vW*.55+50.));}${litter(".035")}`,
  paving: `{vec2 s=floor(vW/1.5);float h=hN(s);diffuseColor.rgb*=.93+.13*h;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.04,.99,.9),hN(s+4.));
float st=smoothstep(.62,.85,nN(vW*.7+11.)*.7+nN(vW*3.1)*.3);diffuseColor.rgb*=1.-.16*st;
vec2 g=fract(vW*2.3+.5)-.5;float gum=step(.965,hN(floor(vW*2.3+.5)))*(1.-smoothstep(.07,.1,length(g)));diffuseColor.rgb*=1.-.28*gum*near;}
{float up=dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz),b=smoothstep(.975,.945,up+(nN(vW*.6)-.5)*.02),n=nN(vW*.9)*.6+nN(vW*5.)*.4;
diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.085,.022),vec3(.14,.15,.06),n),b);}${litter(".22")}`,
  brick: `{float a=nN(vW*.17+2.);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.8,.84,.86),smoothstep(.45,.8,a));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.13,.06),.35*smoothstep(.66,.9,nN(vW*.31+17.)*.7+nN(vW*2.3)*.3));}${litter(".3")}`,
  grass: `${twice(".55", ".137")}
{float a=nN(vW*.045+1.),b=nN(vW*.21+8.);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.22,1.06,.84),smoothstep(.5,.85,a)*.8);
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.72,.86,.74),smoothstep(.55,.85,b)*.75);
vec2 q=abs(vW-uTC);float n=1.-smoothstep(26.,29.,max(q.x,q.y));diffuseColor.rgb*=1.-.34*texture2D(uTrack,vW/64.).r*n;
vec2 g=vW*3.1,i=floor(g);float cl=step(.9,hN(i+2.))*smoothstep(.6,.75,nN(vW*.3+40.))*(1.-smoothstep(.04,.07+fwidth(g.x),length(fract(g)-.5)));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.62,.56),cl*near*(1.-uSnow)*.6);}${litter(".62")}`,
  path: `${twice(".5", ".19")}
{float a=nN(vW*.24+5.);diffuseColor.rgb*=1.-.13*smoothstep(.5,.85,a);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.05,.98,.88),nN(vW*.08));}${litter(".34")}`,
  // where feet and wheels have worn the lawn beside a path: patches of soil, grass showing through
  fringe: `{float e=nN(vW*7.)*.35+nN(vW*19.)*.4+nN(vW*.9+9.)*.25;if(e<.5)discard;diffuseColor.rgb*=.9+.4*nN(vW*31.);}${litter(".5")}`,
  // paint rubs off: what lies below shows through
  paint: `{float e=nN(vW*3.3)*.45+nN(vW*11.)*.35+nN(vW*.4+6.)*.2;if(near>.3&&e<.27)discard;diffuseColor.rgb*=.86+.2*nN(vW*5.);}`,
  lane: `{float e=nN(vW*6.)*.5+nN(vW*19.)*.5;diffuseColor.rgb*=.78+.34*e;diffuseColor.rgb*=1.-.3*smoothstep(.6,.85,nN(vW*.5+12.));}${litter(".08")}`,
  gutter: `diffuseColor.rgb*=.82+.3*nN(vW*7.)*near+.1*nN(vW*.9);`,
};

// ---- covers, drains and lane symbols share one picture
function plates() {
  const N = 256,
    cv = document.createElement("canvas");
  cv.width = cv.height = N * 2;
  const c = cv.getContext("2d");
  // a cast iron cover in its ring, with a raised pattern and lettering
  c.save();
  c.translate(128, 128);
  const disc = (r, f) => {
    c.fillStyle = f;
    c.beginPath();
    c.arc(0, 0, r, 0, 7);
    c.fill();
  };
  disc(124, "#6f6d69");
  disc(110, "#1c1b1b");
  disc(106, "#55504b");
  c.save();
  c.beginPath();
  c.arc(0, 0, 66, 0, 7);
  c.clip();
  for (let i = -5; i < 6; i++)
    for (let j = -5; j < 6; j++) {
      c.fillStyle = (i + j) % 2 ? "#37332f" : "#7c756c";
      c.fillRect(i * 15 - 6, j * 15 - 6, 12, 12);
    }
  c.restore();
  c.strokeStyle = "#857e74";
  c.lineWidth = 4;
  for (const r of [70, 101]) {
    c.beginPath();
    c.arc(0, 0, r, 0, 7);
    c.stroke();
  }
  c.fillStyle = "#8d867b";
  c.font = "bold 21px sans-serif";
  c.textAlign = "center";
  [..."BOSTON  ·  SEWER  ·  "].forEach((l, i, a) => {
    c.save();
    c.rotate((i / a.length) * 6.283);
    c.fillText(l, 0, -78);
    c.restore();
  });
  for (const a of [0, Math.PI]) {
    c.fillStyle = "#151413";
    c.beginPath();
    c.arc(Math.cos(a) * 54, Math.sin(a) * 54, 6, 0, 7);
    c.fill();
  }
  c.restore();
  // storm drain
  c.fillStyle = "#6b6863";
  c.fillRect(N + 4, 52, 248, 152);
  c.fillStyle = "#3f3c39";
  c.fillRect(N + 14, 62, 228, 132);
  for (let i = 0; i < 11; i++)
    for (const y of [68, 132]) {
      c.fillStyle = "#0b0b0c";
      c.fillRect(N + 22 + i * 20, y, 11, 56);
      c.fillStyle = "#86807a";
      c.fillRect(N + 33 + i * 20, y, 2, 56);
    }
  // the rider on the lane, with two chevrons ahead
  c.save();
  c.translate(128, N + 128);
  c.strokeStyle = c.fillStyle = "#e9e8e2";
  c.lineWidth = 9;
  c.lineJoin = c.lineCap = "round";
  for (const x of [-44, 44]) {
    c.beginPath();
    c.arc(x, 78, 27, 0, 7);
    c.stroke();
  }
  const line = (...p) => {
    c.beginPath();
    p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.stroke();
  };
  line([-44, 78], [-22, 38], [26, 38], [-4, 78], [-44, 78]);
  line([-4, 78], [-26, 30]);
  line([44, 78], [22, 26], [36, 22]);
  line([-22, 24], [4, -2], [26, 22]);
  c.beginPath();
  c.arc(18, -22, 11, 0, 7);
  c.fill();
  for (const y of [-62, -98]) line([-34, y + 24], [0, y], [34, y + 24]);
  c.restore();
  // small square valve box
  c.fillStyle = "#615e59";
  c.fillRect(N + 32, N + 32, 192, 192);
  c.fillStyle = "#2b2928";
  c.fillRect(N + 48, N + 48, 160, 160);
  c.fillStyle = "#6f6a62";
  c.fillRect(N + 54, N + 54, 148, 148);
  c.fillStyle = "#3a3734";
  c.font = "bold 44px sans-serif";
  c.textAlign = "center";
  c.fillText("WATER", N + 128, N + 144, 130);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const flat = (w, d, i) => {
  const g = new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2).rotateY(-Math.PI / 2),
    u = g.attributes.uv;
  for (let k = 0; k < u.count; k++) u.setXY(k, (u.getX(k) + (i % 2)) / 2, (u.getY(k) + (i < 2 ? 1 : 0)) / 2);
  return g;
};
const part = (g, color, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => {
  g = g.index ? g.toNonIndexed() : g;
  g.deleteAttribute("uv");
  const c = new THREE.Color(color),
    n = g.attributes.position.count,
    a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  g.setAttribute("color", new THREE.BufferAttribute(a, 3));
  return g.applyMatrix4(
    new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...s)),
  );
};
const join = (l) => {
  const g = new THREE.BufferGeometry();
  for (const [k, n] of [
    ["position", 3],
    ["normal", 3],
    ["color", 3],
  ]) {
    const a = new Float32Array(l.reduce((s, e) => s + e.attributes[k].array.length, 0));
    let o = 0;
    for (const e of l) (a.set(e.attributes[k].array, o), (o += e.attributes[k].array.length));
    g.setAttribute(k, new THREE.BufferAttribute(a, n));
  }
  return g;
};
const Box = THREE.BoxGeometry,
  Cyl = THREE.CylinderGeometry;
// a clump of flowers: where the heads are
const HEADS = [
  [0, 0.34, 0, 0],
  [0.15, 0.29, 0.06, 1],
  [-0.12, 0.3, 0.11, 2],
  [0.05, 0.27, -0.16, 3],
  [-0.16, 0.25, -0.08, 4],
  [0.17, 0.23, -0.12, 5],
  [0.02, 0.24, 0.2, 6],
  [-0.05, 0.31, -0.03, 7],
];
const leaf = (a, l, w, up, col) => {
  const g = new THREE.BufferGeometry(),
    c = Math.cos(a),
    s = Math.sin(a),
    P = (f, o, y) => [c * f - s * o, y, s * f + c * o],
    A = P(0.02, 0, 0),
    B = P(l * 0.55, w, up),
    C = P(l * 0.55, -w, up),
    D = P(l, 0, up * 0.75);
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([...A, ...B, ...C, ...C, ...B, ...D]), 3));
  g.setAttribute(
    "normal",
    new THREE.BufferAttribute(
      new Float32Array(
        Array(6)
          .fill([c * 0.3, 0.95, s * 0.3])
          .flat(),
      ),
      3,
    ),
  );
  return part(g, col);
};
const greens = ["#4d7a35", "#5c8a3e", "#3f6a2e", "#6b9747"];
const kits = {
  cover: () => flat(0.76, 0.76, 0),
  drain: () => flat(0.66, 0.84, 1),
  bike: () => flat(1.2, 2.4, 2),
  valve: () => flat(0.26, 0.26, 3),
  pit: () =>
    join([
      part(new Box(1.44, 0.05, 1.44), "#4a382a", [0, 0, 0]),
      ...[0, 1, 2, 3].map((i) =>
        part(
          new Box(1.6, 0.09, 0.12),
          i % 2 ? "#9b958b" : "#a8a298",
          [Math.cos(i * 1.571) * 0.74, 0.005, Math.sin(i * 1.571) * 0.74],
          [0, 1.571 - i * 1.571, 0],
        ),
      ),
      ...[...Array(14)].map((_, i) =>
        part(
          new Box(0.1, 0.03, 0.05),
          ["#5d4735", "#3b2c21", "#6a5340"][i % 3],
          [Math.cos(i * 2.4) * (0.3 + (i % 4) * 0.1), 0.03, Math.sin(i * 2.4) * (0.3 + (i % 4) * 0.1)],
          [0, i, 0],
        ),
      ),
    ]),
  bed: () =>
    join([
      part(new THREE.SphereGeometry(1, 18, 6, 0, 6.2832, 0, 1.5708), "#46352a", [0, -0.03, 0], [0, 0, 0], [1, 0.13, 1]),
      part(new THREE.TorusGeometry(1, 0.035, 5, 20), "#6d6257", [0, 0.01, 0], [Math.PI / 2, 0, 0]),
    ]),
  tub: () =>
    join([
      part(new Cyl(0.42, 0.33, 0.46, 14), "#8e877b", [0, 0.25, 0]),
      part(new Cyl(0.46, 0.45, 0.08, 14), "#a39b8e", [0, 0.48, 0]),
      part(new Cyl(0.35, 0.36, 0.04, 14), "#7d766b", [0, 0.03, 0]),
      part(new Cyl(0.4, 0.4, 0.02, 12), "#3d2e23", [0, 0.515, 0]),
    ]),
  basket: () =>
    join([
      part(new Box(0.95, 0.035, 0.035), "#1f2a26", [0, 3.02, 0]),
      ...[-0.45, 0.45].flatMap((x) => [
        part(new THREE.SphereGeometry(0.21, 10, 5, 0, 6.2832, 1.5708, 1.5708), "#4b3a2b", [x, 2.64, 0]),
        part(new Box(0.012, 0.38, 0.012), "#1f2a26", [x, 2.83, 0.12], [0.3, 0, 0]),
        part(new Box(0.012, 0.38, 0.012), "#1f2a26", [x, 2.83, -0.12], [-0.3, 0, 0]),
      ]),
    ]),
  sill: () =>
    join([
      part(new Box(1.25, 0.2, 0.2), "#3b4a3f", [0, 0, 0.02]),
      part(new Box(1.17, 0.02, 0.14), "#3d2e23", [0, 0.1, 0.02]),
      ...[...Array(12)].map((_, i) => leaf(i * 2.4, 0.2, 0.05, 0.16 + (i % 3) * 0.04, greens[i % 4]).translate(-0.5 + i * 0.09, 0.08, 0.03)),
    ]),
  spray: () =>
    join(
      [...Array(13)].map((_, i) =>
        part(
          new THREE.ConeGeometry(0.075, 0.05, 6, 1, true),
          i % 3 ? "#ffffff" : "#e9dfd8",
          [-0.54 + i * 0.09, 0.22 + Math.sin(i * 5.1) * 0.07, 0.07 + Math.cos(i * 3.7) * 0.07],
          [Math.PI - 0.5 + Math.sin(i * 3) * 0.4, i, 0],
        ),
      ),
    ),
  leaves: () =>
    join([
      ...[...Array(11)].map((_, i) => leaf(i * 2.4, 0.16 + (i % 4) * 0.035, 0.035, 0.12 + (i % 3) * 0.05, greens[i % 4])),
      ...HEADS.map(([x, y, z]) => part(new THREE.ConeGeometry(0.022, 0.022, 4, 1, true), "#e3b23a", [x, y + 0.022, z])),
      ...HEADS.map(([x, y, z]) => part(new Cyl(0.005, 0.006, y, 3, 1, true), "#56803a", [x * 0.85, y / 2, z * 0.85])),
    ]),
  heads: () =>
    join(
      HEADS.flatMap(([x, y, z, i]) => [
        part(new THREE.ConeGeometry(0.066, 0.035, 7, 1, true), "#ffffff", [x, y, z], [Math.PI + Math.sin(i * 3) * 0.35, i, Math.cos(i * 5) * 0.35]),
        part(
          new THREE.ConeGeometry(0.046, 0.03, 6, 1, true),
          "#e4dcd8",
          [x, y + 0.012, z],
          [Math.PI + Math.sin(i * 3) * 0.35, i + 0.4, Math.cos(i * 5) * 0.35],
        ),
      ]),
    ),
  shrub: () =>
    join(
      [...Array(7)].map((_, i) =>
        part(
          new THREE.IcosahedronGeometry(0.15 + (i % 3) * 0.02, 0),
          ["#2f4d30", "#3a5a38", "#294429"][i % 3],
          [Math.cos(i * 2.4) * 0.14, 0.14 + (i % 3) * 0.09, Math.sin(i * 2.4) * 0.14],
          [i, i * 2, 0],
        ),
      ),
    ),
};
// what blooms when: a bed keeps to one or two colors of its list
const BLOOM = {
  spring: [
    ["#e23b4e", "#f4c63a"],
    ["#f4c63a", "#fff6da"],
    ["#e86fa0", "#fbd7e4"],
    ["#8d5bc0", "#f2eefb"],
    ["#f07b2e", "#f7d04a"],
    ["#d8344a", "#ffffff"],
  ],
  summer: [
    ["#e8455a", "#ffffff"],
    ["#f6c445", "#f2803a"],
    ["#f58aa8", "#b564c4"],
    ["#7a62c9", "#e9e3fa"],
    ["#ef5a8a", "#f9d14c"],
    ["#ffffff", "#e0506a"],
  ],
  fall: [
    ["#d9722a", "#e9a13a"],
    ["#e6b32e", "#f0cf63"],
    ["#8e2f3e", "#c65a3a"],
    ["#7f5aa6", "#b79ad0"],
    ["#c7472c", "#e9a13a"],
    ["#f1ead8", "#d78b3a"],
  ],
  winter: null,
};
const LITTER = {
  fall: [1, "#c9822e", "#a9502a", "#c9a43c"],
  spring: [0.42, "#f0c4d2", "#f6dde5", "#e9a9bf"],
  summer: [0.05, "#8a8a45", "#a59a55", "#6f8040"],
  winter: [0, "#6b5d50", "#6b5d50", "#6b5d50"],
};
export const litterU = {
  uLit: { value: 1 },
  uFine: { value: 1 },
  uLitA: { value: new THREE.Color() },
  uLitB: { value: new THREE.Color() },
  uLitC: { value: new THREE.Color() },
};

// all the small things of one block. g: what game.js lends (ground heights, surfaces, instancing)
export function dresser(g, env) {
  const snowy = (m, k) => {
      m.onBeforeCompile = (s) => {
        s.uniforms.uSnow = env.snow;
        s.fragmentShader = s.fragmentShader
          .replace("#include <common>", "#include <common>\nuniform float uSnow;")
          .replace(
            "#include <color_fragment>",
            `#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.88,.93),uSnow*smoothstep(.35,.8,dot(normalize(vNormal),(viewMatrix*vec4(0.,1.,0.,0.)).xyz))*${k});`,
          );
      };
      return m;
    },
    flatMat = snowy(new THREE.MeshStandardMaterial({ map: plates(), alphaTest: 0.5, roughness: 0.7, metalness: 0.15, depthWrite: false }), ".45"),
    solid = snowy(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), ".95"),
    plant = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: 2 }),
    live = new Set();
  const firs = snowy(plant.clone(), ".7");
  let season = "fall";
  const color = (e) => {
      const b = BLOOM[season];
      return b ? b[e[3] % b.length][e[4] ? 1 : 0] : "#ffffff";
    },
    K = new THREE.Color();
  return {
    season(name) {
      season = name;
      const [n, a, b, c] = LITTER[name];
      litterU.uLit.value = n;
      litterU.uLitA.value.set(a);
      litterU.uLitB.value.set(b);
      litterU.uLitC.value.set(c);
      for (const o of live) {
        if (o.m.parent?.gone) {
          live.delete(o);
          continue;
        }
        o.m.userData.off = o.winter ? name != "winter" : name == "winter";
        if (!o.head || name == "winter") continue;
        o.list.forEach((e, i) => o.m.setColorAt(i, K.set(color(o.sill ? [0, 0, 0, e[5], 0] : e))));
        o.m.instanceColor.needsUpdate = true;
      }
    },
    // r.plates: [x, z, angle, kind], r.pits: [x, z, angle, flowers], r.beds: [x, z, angle, length, width], r.tubs: [x, z]
    put(e, r) {
      const by = (k) => r.plates.filter((p) => p[3] == k),
        lie = (up) => (p, t) => void g.lie(t, p[0], p[1], p[2], up),
        clumps = [];
      for (const k of ["cover", "drain", "bike", "valve"])
        for (const m of g.many(e, g.kit("gr-" + k, kits[k]), flatMat, by(k), lie(k == "valve" ? 0.012 : 0.012 - g.drop), false, 130, k == "bike" ? 260 : 150))
          m.renderOrder = 210;
      g.many(e, g.kit("gr-pit", kits.pit), solid, r.pits, lie(0.0), false, 130, 190);
      g.many(
        e,
        g.kit("gr-bed", kits.bed),
        solid,
        r.beds,
        (b, t) => (g.lie(t, b[0], b[1], b[2], 0.01), t.scale.set(b[3] / 2, 1, b[4] / 2), undefined),
        false,
        130,
        240,
      );
      g.many(e, g.kit("gr-tub", kits.tub), solid, r.tubs, (b, t) => void t.position.set(b[0], g.q(b[0], b[1]), b[1]), true, 130, 200);
      g.many(
        e,
        g.kit("gr-basket", kits.basket),
        solid,
        r.baskets,
        (b, t) => (t.position.set(b[0], g.q(b[0], b[1]), b[1]), void (t.rotation.y = -b[2])),
        false,
        130,
        170,
      );
      const hash = (x, z) => Math.abs(Math.round(x * 7.3 + z * 3.1)),
        add = (x, z, y, h, i, s = 1) => clumps.push([x, z, y, h, i % 3 == 1, s]);
      for (const [x, z, a, L, w] of r.beds) {
        const h = hash(x, z),
          c = Math.cos(a),
          s = Math.sin(a);
        let i = 0;
        for (let f = -L / 2 + 0.3; f < L / 2 - 0.15; f += 0.36)
          for (let o = -w / 2 + 0.24; o < w / 2 - 0.1; o += 0.34, i++) {
            const d = (f / (L / 2)) ** 2 + (o / (w / 2)) ** 2;
            if (d > 0.86) continue;
            const u = f + Math.sin(i * 7.7) * 0.06,
              v = o + Math.cos(i * 5.3) * 0.06;
            // one color inside, another around it
            clumps.push([x + c * u - s * v, z + s * u + c * v, 0.1 * (1 - d), h, d > 0.42, 0.95 + Math.sin(i * 3.1) * 0.18]);
          }
      }
      for (const [x, z] of r.tubs)
        for (let i = 0; i < 5; i++)
          add(x + (i ? Math.cos(i * 1.571) * 0.2 : 0), z + (i ? Math.sin(i * 1.571) * 0.2 : 0), 0.5 + (i ? 0 : 0.06), hash(x, z), i ? 1 : 0, 1.05);
      for (const [x, z, a] of r.baskets)
        for (const o of [-0.45, 0.45])
          for (let i = 0; i < 2; i++) add(x + Math.cos(a) * (o + i * 0.1 - 0.05), z + Math.sin(a) * (o + i * 0.1 - 0.05), 2.6, hash(x, z), i, 0.9);
      for (const [x, z, a, f] of r.pits)
        if (f) for (let i = 0; i < 6; i++) add(x + Math.cos(a + 0.785 + i * 1.047) * 0.5, z + Math.sin(a + 0.785 + i * 1.047) * 0.5, 0.01, hash(x, z), i, 0.8);
      const stand = (b, t) => (t.position.set(b[0], g.q(b[0], b[1]) + b[2], b[1]), t.scale.setScalar(b[5]), (t.rotation.y = b[0] * 9 + b[1] * 5));
      const keep = (list, o) => {
        for (const m of list) {
          // (instances are sorted into cells: remember which are in this one)
          const it = { m, list: m.userData.items, ...o };
          m.userData.off = o.winter ? season != "winter" : season == "winter";
          live.add(it);
        }
      };
      keep(
        g.many(e, g.kit("gr-leaves", kits.leaves), plant, clumps, (b, t) => void stand(b, t), false, 130, 130),
        {},
      );
      keep(
        g.many(e, g.kit("gr-heads", kits.heads), plant, clumps, (b, t) => (stand(b, t), color(b)), false, 130, 200),
        { head: true },
      );
      const sit = (b, t) => (t.position.set(b[0], b[2], b[1]), (t.rotation.y = -b[3]));
      g.many(e, g.kit("gr-sill", kits.sill), solid, r.sills, (b, t) => void sit(b, t), false, 130, 150);
      keep(
        g.many(
          e,
          g.kit("gr-spray", kits.spray),
          plant,
          r.sills.map((b) => [b[0], b[1], b[2], b[3], 0, b[4]]),
          (b, t) => (sit(b, t), color([0, 0, 0, b[5], 0])),
          false,
          130,
          170,
        ),
        { head: true, sill: true },
      );
      // in winter the tubs hold small evergreens
      keep(
        g.many(
          e,
          g.kit("gr-shrub", kits.shrub),
          firs,
          clumps.filter((b) => b[2] > 0.5 && b[2] < 2),
          (b, t) => void stand(b, t),
          false,
          130,
          170,
        ),
        { winter: true },
      );
    },
  };
}
