// More wall pictures for the wall mesher of game.js: apartments, offices, lofts, side walls.
// Each painter gets the color canvas, the mask canvas (black = glass), a random source and the brick painter.
const S = 1024;
export const LAYERS = ["PANEL", "BAND", "LOFT", "SIDE", "CURTAIN"];
export const BAYS = [
  [2, 2],
  [2, 2],
  [2, 2],
  [2, 2],
  [4, 4],
];
const glass = (c, m, r, x, y, w, h, top = "#6d7f8b", bot = "#232d33") => {
  const g = c.createLinearGradient(x, y, x + w * 0.35, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, bot);
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
  const k = r();
  if (k < 0.5) {
    // a blind pulled part of the way down, or a curtain
    c.fillStyle = `rgba(${k < 0.25 ? "222,216,202" : "176,172,166"},.5)`;
    if (k < 0.3) c.fillRect(x, y, w, h * (0.15 + r() * 0.5));
    else c.fillRect(x, y, w * 0.18, h);
  }
  m.fillStyle = "#000";
  m.fillRect(x, y, w, h);
};
const bar = (c, m, col, x, y, w, h) => {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
  m.fillStyle = "#fff";
  m.fillRect(x, y, w, h);
};
const speck = (c, r, n, a) => {
  for (let i = 0; i < n; i++) {
    c.fillStyle = `rgba(${r() < 0.5 ? "0,0,0" : "255,255,255"},${r() * a})`;
    c.fillRect(r() * S, r() * S, 1 + r() * 3, 1 + r() * 3);
  }
};
export const PAINT = [
  // newer apartment houses: panels in two tones, tall windows, every other one with a balcony
  (c, m, r) => {
    const tone = ["#c8c2b4", "#8a8f90", "#b08a63", "#c8c2b4"];
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 2; i++) {
        const x = i * 512,
          y = j * 512;
        c.fillStyle = tone[i + j * 2];
        c.fillRect(x, y, 512, 512);
        c.fillStyle = "rgba(0,0,0,.22)";
        for (let k = 1; k < 4; k++) c.fillRect(x, y + k * 128, 512, 3);
        c.fillRect(x + 110, y, 3, 512);
        c.fillStyle = "#ddd8cc";
        c.fillRect(x, y + 486, 512, 26);
        c.fillStyle = "rgba(0,0,0,.28)";
        c.fillRect(x, y, 512, 10);
        bar(c, m, "#2b2e30", x + 140, y + 70, 300, 400);
        glass(c, m, r, x + 152, y + 82, 130, 376);
        glass(c, m, r, x + 296, y + 82, 132, 376);
        bar(c, m, "#2b2e30", x + 152, y + 320, 130, 8);
        if ((i + j) % 2) {
          // balcony rail in front
          bar(c, m, "#3a3e40", x + 104, y + 330, 372, 12);
          for (let k = 0; k < 24; k++) bar(c, m, "#3a3e40", x + 108 + k * 15.6, y + 340, 4, 140);
          bar(c, m, "#8d8a83", x + 96, y + 476, 388, 30);
        }
      }
    speck(c, r, 5e3, 0.05);
  },
  // offices with long rows of windows between bands of stone
  (c, m, r) => {
    for (let j = 0; j < 2; j++) {
      const y = j * 512;
      c.fillStyle = "#b9b1a2";
      c.fillRect(0, y, S, 512);
      c.fillStyle = "rgba(0,0,0,.14)";
      for (let i = 0; i < 4; i++) c.fillRect(i * 256, y + 310, 4, 202);
      c.fillStyle = "rgba(255,255,255,.25)";
      c.fillRect(0, y + 312, S, 7);
      bar(c, m, "#2d3336", 0, y + 24, S, 284);
      for (let i = 0; i < 8; i++) glass(c, m, r, i * 128 + 6, y + 34, 116, 264, "#6f8794", "#26343c");
      c.fillStyle = "rgba(0,0,0,.45)";
      c.fillRect(0, y + 24, S, 26);
      c.fillStyle = "rgba(0,0,0,.12)";
      c.fillRect(0, y + 480, S, 32);
    }
    speck(c, r, 7e3, 0.05);
  },
  // brick lofts: wide factory windows with many small panes under a shallow arch of brick
  (c, m, r, brick) => {
    brick(c, r, "#8c4a38");
    speck(c, r, 5e3, 0.07);
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 2; i++) {
        const x = i * 512 + 84,
          y = j * 512 + 96,
          w = 344,
          h = 330;
        c.fillStyle = "#6f392c";
        for (let k = 0; k < 19; k++) c.fillRect(x - 10 + k * 19.2, y - 44, 15, 40);
        c.fillStyle = "#a59c8d";
        c.fillRect(x - 16, y + h + 4, w + 32, 18);
        bar(c, m, "#23302c", x - 5, y - 5, w + 10, h + 10);
        for (let a = 0; a < 6; a++)
          for (let b = 0; b < 4; b++) {
            const t = r();
            glass(c, m, () => 0.9, x + 4 + a * 57, y + 4 + b * 82, 51, 75, t < 0.15 ? "#8fa3ab" : "#5d6d76", t < 0.15 ? "#5b6b72" : "#26323a");
          }
        c.fillStyle = "rgba(0,0,0,.35)";
        c.fillRect(x - 5, y - 5, w + 10, 16);
      }
    // brick piers between the bays
    c.fillStyle = "rgba(0,0,0,.13)";
    for (const x of [0, 512, 1018]) c.fillRect(x, 0, 6, S);
    c.fillStyle = "rgba(0,0,0,.18)";
    c.fillRect(0, 500, S, 12);
    c.fillRect(0, 1012, S, 12);
  },
  // the side of a row house: few small windows, one bricked up, stains
  (c, m, r, brick) => {
    brick(c, r, "#8a4936");
    speck(c, r, 7e3, 0.08);
    for (const [x, y, k] of [
      [190, 150, 1],
      [700, 150, 0],
      [190, 662, 1],
      [700, 662, 1],
    ]) {
      c.fillStyle = "#b3a58f";
      c.fillRect(x - 8, y + 232, 148, 14);
      c.fillRect(x - 8, y - 26, 148, 24);
      if (k) {
        bar(c, m, "#d8d2c4", x, y, 132, 230);
        glass(c, m, r, x + 9, y + 9, 114, 212);
        bar(c, m, "#d8d2c4", x + 9, y + 110, 114, 9);
      } else {
        c.fillStyle = "#7a4536";
        c.fillRect(x, y, 132, 230);
        c.fillStyle = "rgba(200,185,170,.35)";
        for (let i = 1; i < 11; i++) c.fillRect(x, y + i * 21, 132, 2);
      }
    }
    for (let i = 0; i < 9; i++) {
      const x = r() * S,
        g = c.createLinearGradient(0, 0, 0, S);
      g.addColorStop(0, `rgba(25,18,14,${0.1 + r() * 0.16})`);
      g.addColorStop(1, "rgba(25,18,14,.02)");
      c.fillStyle = g;
      c.fillRect(x, 0, 12 + r() * 60, S);
    }
  },
  // towers of pale glass: clear panes, tinted bands between the floors, thin upright fins
  (c, m, r) => {
    c.fillStyle = "#9fb1bb";
    c.fillRect(0, 0, S, S);
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 4; i++) {
        const x = i * 256,
          y = j * 256,
          v = r() * 20;
        c.fillStyle = `rgb(${96 + v},${122 + v},${138 + v})`;
        c.fillRect(x, y + 186, 256, 66);
        for (let k = 0; k < 2; k++) glass(c, m, r, x + 6 + k * 126, y + 8, 120, 174, "#a9c3d1", "#4c6676");
        bar(c, m, "#d4dbde", x, y, 6, 256);
        bar(c, m, "#8697a0", x, y + 182, 256, 5);
      }
  },
];
// which picture a building wears; the same from near and from far
export const skin = (K, w) => (e) => {
  const k = e.k % 6;
  if (e.s == 1 && !e.r && e.h > 8) return k % 2 ? K.LOFT : K.BRICK;
  if (e.s == 2 && e.h > 14) return [K.LIME, K.PANEL, K.LIME, K.BAND, K.LIME, K.LIME][k];
  if (e.s == 3) return [K.GRID, K.PANEL, K.BAND, K.GRID, K.PANEL, K.BAND][k];
  if (e.s == 4) return k % 2 ? K.CURTAIN : K.GLASS;
  return w[e.s];
};
// surfaces without a picture: tar, planks and concrete on decks and quays, drawn from the place on the map
export const BARE = (K) => `
if(li>=${K.TAR}){vec2 p=mod(vXZ,128.);float n=vN(p*.35)*.6+vN(p*2.3)*.4,f=h21(mod(floor(p*38.),97.)*1.37+floor(p*.39)),nr=1.-smoothstep(5.,22.,length(vViewPosition));vec3 t=vec3(1.);
if(li==${K.TAR})t=vec3(.82+.3*n)+nr*(.5*step(.93,f)-.22*step(f,.25));
else if(li==${K.PLANK}){float s=p.x/.24,i=floor(s),x=fract(s),w=fwidth(s);t=vec3(.74+.42*h21(vec2(i,floor(p.y/3.7+h21(vec2(i,3.))*9.))))*(.9+.2*vN(vec2(p.x*9.,p.y*.8)))*(1.-.55*(1.-smoothstep(.05,.09+w,min(x,1.-x)))*(1.-smoothstep(.3,1.,w)));}
else{vec2 s=p/1.6,g=min(fract(s),1.-fract(s));float w=fwidth(s.x)+fwidth(s.y);t=vec3(.84+.24*n)*(1.-.35*(1.-smoothstep(.006,.014+w,min(g.x,g.y)))*nr);}
diffuseColor.rgb*=t/tx.rgb;gGlass=0.;}`;
