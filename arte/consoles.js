// Consoles e controles simplificados, sem logotipos. Medidas próximas de centímetros / 3,5.
import { T, caixa, cil, laje, perfil, redondo, adesivo, texto, cor, por } from "./base.js";

const grupo = () => new T.Group();
const cruz = (g, x, y, z, t, c) => { caixa(g, t, .22, t * .34, c, x, y, z); caixa(g, t * .34, .23, t, c, x, y, z); };
const botao = (g, x, y, z, r, c, h = .22) => cil(g, r, r, h, c, x, y, z);
const rotulo = (g, t, c, alt, x, y, z, o) => { const tex = texto(t, c); return adesivo(g, alt * tex.userData.prop, alt, tex, x, y, z, o); };
const curva = (p) => { const s = new T.Shape(); s.moveTo(...p[0]); p.slice(1).forEach((c) => s.bezierCurveTo(...c)); return s; };

export function atari() {
  const g = grupo();
  caixa(g, 8.6, .5, 5.7, "#1d1c26");
  perfil(g, [[2.85, .5], [2.85, 1.25], [.55, 1.55], [.3, 1.85], [-1.4, 2.75], [-2.85, 2.75], [-2.85, .5]], 8.6, "#34323e");
  caixa(g, 8.66, .85, .12, "#a85a2c", 0, .42, 2.9);
  [.12, .34, .58].forEach((y) => caixa(g, 8.67, .05, .125, "#7c3d1c", 0, .42 + y, 2.9, { colado: true }));
  caixa(g, .1, .85, 5.7, "#8a4722", 4.32, .42, 0);
  const inc = Math.atan2(.3, 2.3);
  for (let i = 0; i < 6; i++) caixa(g, 8.3, .1, .2, "#23222c", 0, 1.27 + i * .052, 2.55 - i * .37, { rx: inc });
  const p = grupo(); p.position.set(0, 2.32, -.55); p.rotation.x = Math.atan2(.9, 1.7); g.add(p);
  caixa(p, 7.9, .05, 1.55, "#d9772b"); caixa(p, 7.6, .07, 1.3, "#1b1a24");
  caixa(p, 2.8, .1, .5, "#07070c", 0, .02, -.2);
  [-3.2, -2.2, 2.2, 3.2].forEach((x) => cil(p, .11, .13, .7, "#f1ead2", x, .06, .05));
  return g;
}
export function joystick() {
  const g = grupo();
  laje(g, redondo(3.4, 3.4, .5), 1.15, "#35333f", 0, 0, 0, .18);
  cil(g, .55, .95, .45, "#23222c", 0, 1.12, 0); cil(g, .3, .36, 2.7, "#3d3b49", 0, 1.5, 0); cil(g, .34, .34, .2, "#53505f", 0, 4.15, 0);
  botao(g, -1.08, 1.13, 1.0, .42, "#e8392f", .28);
  return g;
}

export function nes() {
  const g = grupo(), claro = "#d9d0d3", escuro = "#7d7686";
  caixa(g, 9.5, 1.5, 7.6, escuro); caixa(g, 10, 1.9, 8, claro, 0, 1.5);
  caixa(g, 1.9, 1.92, 8.06, "#24232d", 2.55, 1.5); caixa(g, 1.92, 1.45, .1, "#1b1a23", 2.45, .02, 3.8);
  for (let i = 0; i < 6; i++) caixa(g, 1.4, .12, .32, "#a79fae", 2.55, 3.4, -3 + i * .75);
  caixa(g, 6, .04, .08, escuro, -1.7, 3.4, .2, { colado: true });
  [-3.4, -2.2].forEach((x) => caixa(g, .95, .45, .15, "#a8a0ad", x, .6, 3.8)); caixa(g, .2, .2, .16, "#ff4b3e", -4.3, .72, 3.8);
  rotulo(g, "8 BITS", "#d8362c", .8, -2.8, 2.4, 4.02);
  return g;
}
export function controleNes() {
  const g = grupo();
  laje(g, redondo(6.4, 2.9, .25), .8, "#d9d0d3", 0, 0, 0, .1);
  caixa(g, 5.9, .06, 2.1, "#24232d", 0, .78, .15);
  cruz(g, -2, .8, .2, 1.15, "#55525f");
  [-.45, 0, .45, .9].forEach((z, i) => caixa(g, 1.5, .06, .25, i === 2 ? "#d9d0d3" : "#8b8494", -.35, .82, z - .1));
  [1.25, 2.3].forEach((x) => { caixa(g, .9, .06, .9, "#d9d0d3", x, .82, .4); botao(g, x, .86, .4, .34, "#e8392f", .16); });
  return g;
}

export function snes(rotuloCartucho) {
  const g = grupo(), a = "#c3b8cf", b = "#a79bb8", s = "#8d80a3";
  caixa(g, 10, 1.3, 8.4, b);
  perfil(g, [[4.2, 1.3], [4.2, 1.55], [3.5, 2.1], [-4.2, 2.3], [-4.2, 1.3]], 10, a);
  [-3.2, 3.2].forEach((x) => caixa(g, .08, .9, 8.2, s, x, 1.42, 0));
  caixa(g, 6, .5, 4.4, a, 0, 2.2, -1.9);
  caixa(g, 5.2, .2, 1.3, "#5d5272", 0, 2.6, -1.9);
  [-1.65, 1.65].forEach((x) => { caixa(g, 2.3, .12, 1.3, s, x, 2.12, 1.45); caixa(g, 1.9, .34, .85, "#7146b8", x, 2.18, 1.45); });
  caixa(g, 1.6, .55, .12, "#4b425c", -2, .4, 4.2); caixa(g, 1.6, .55, .12, "#4b425c", 1.2, .4, 4.2);
  // Cartucho
  caixa(g, 5, 2.4, .9, b, 0, 2.7, -1.9); [-2.1, 2.1].forEach((x) => caixa(g, .8, 2.1, 1.1, a, x, 2.7, -1.9));
  if (rotuloCartucho) adesivo(g, 3.1, 1.75, rotuloCartucho, 0, 4, -1.44);
  return g;
}
export function controleSnes() {
  const g = grupo(), r = 1.75, t = .62, s = new T.Shape();
  s.absarc(-2.7, 0, r, t, 2 * Math.PI - t); s.absarc(2.7, 0, r, Math.PI + t, 3 * Math.PI - t);
  laje(g, s, .95, "#c3b8cf", 0, 0, 0, .2);
  cruz(g, -2.7, .93, 0, 1.6, "#45404f");
  cil(g, 1.35, 1.35, .06, "#8d80a3", 2.7, .93, 0);
  [[0, -.72, "#b79be8"], [-.75, 0, "#b79be8"], [.75, 0, "#7146b8"], [0, .72, "#7146b8"]].forEach(([x, z, c]) => botao(g, 2.7 + x, .97, z, .36, c));
  [-.45, .45].forEach((x) => caixa(g, .7, .14, .24, "#45404f", x, .93, .35, { ry: .5 }));
  return g;
}

export function mega() {
  const g = grupo(), p = "#2b2a36";
  laje(g, redondo(11, 8.2, 1), 1.5, p, 0, 0, 0, .15);
  laje(g, redondo(10.2, 7, 1), .5, "#353443", 0, 1.45, -.4, .12);
  cil(g, 3.35, 3.5, .5, "#1d1c26", .6, 1.9, -.6); cil(g, 3, 3, .12, "#434253", .6, 2.38, -.6); cil(g, 2.6, 2.6, .1, "#2b2a36", .6, 2.48, -.6);
  caixa(g, 4.2, .12, .9, "#0b0b12", .6, 2.55, -1);
  rotulo(g, "16 BITS", "#ffd23f", .85, .6, 2.62, .75, { rx: -Math.PI / 2 });
  caixa(g, .5, .2, 1.8, "#0b0b12", -4, 1.92, -.3); caixa(g, .5, .32, .6, "#8b8a9b", -4, 1.92, .1);
  caixa(g, 1, .25, .6, "#e8392f", -3.9, 1.9, 1.7);
  [-3.4, -1.5].forEach((x) => caixa(g, 1.5, .6, .12, "#0b0b12", x, .42, 4.06));
  caixa(g, 2.4, .12, .08, "#e8392f", 3, .75, 4.08);
  return g;
}
export function controleMega() {
  const g = grupo();
  const s = curva([[-2.2, 1.5], [-.8, 1.1, .8, 1.1, 2.2, 1.5], [3.9, 1.7, 4.3, -.2, 3.7, -1.6], [3.2, -2.6, 2.1, -1.9, 1.4, -1], [.6, -.6, -.6, -.6, -1.4, -1], [-2.1, -1.9, -3.2, -2.6, -3.7, -1.6], [-4.3, -.2, -3.9, 1.7, -2.2, 1.5]]);
  laje(g, s, 1, "#2f2e3b", 0, 0, 0, .2);
  cil(g, 1.05, 1.05, .08, "#1d1c26", -2.4, .97, 0); cruz(g, -2.4, 1, 0, 1.3, "#5a586b");
  [[1.35, .45], [2.2, .1], [3.05, -.25]].forEach(([x, z]) => botao(g, x, .97, z, .38, "#6b697d"));
  caixa(g, .8, .14, .26, "#6b697d", .3, .97, -.55);
  return g;
}

export function ps1() {
  const g = grupo(), a = "#bdb9c6", b = "#a19dad";
  laje(g, redondo(10.6, 7.6, .4), 1.1, b, 0, 0, 0, .06); laje(g, redondo(10.6, 7.6, .4), .75, a, 0, 1.1, 0, .1);
  cil(g, 3.15, 3.25, .28, "#cac6d2", 0, 1.82, -.5); cil(g, 2.5, 2.5, .06, a, 0, 2.08, -.5); cil(g, .8, .8, .08, "#8b8799", 0, 2.12, -.5);
  [-4.1, 4.1].forEach((x) => { cil(g, .85, .85, .12, b, x, 1.82, 2.2); cil(g, .62, .62, .2, "#d6d3dc", x, 1.85, 2.2); });
  caixa(g, .35, .1, .2, "#4fd08a", -4.1, 1.84, .8);
  [-2.1, 2.1].forEach((x) => { caixa(g, 3, .6, .12, "#5f5b6d", x, .22, 3.76); caixa(g, 3, .22, .12, "#4a4757", x, .95, 3.76); });
  return g;
}
export function controlePs(c = "#bdb9c6", escuro = "#5f5b6d", sticks = false) {
  const g = grupo();
  const s = curva([[-2.4, 1.5], [-1, 1.2, 1, 1.2, 2.4, 1.5], [4, 1.7, 4.4, .2, 4.2, -1.8], [4.1, -3.6, 2.7, -3.3, 2.3, -1.7], [1.8, -1, -1.8, -1, -2.3, -1.7], [-2.7, -3.3, -4.1, -3.6, -4.2, -1.8], [-4.4, .2, -4, 1.7, -2.4, 1.5]]);
  laje(g, s, 1, c, 0, 0, 0, .22);
  cruz(g, -2.5, .97, -.1, 1.45, escuro);
  [[0, -.62, "#3fc48c"], [.62, 0, "#ee5a52"], [0, .62, "#6d8df2"], [-.62, 0, "#ee8fc4"]].forEach(([x, z, k]) => { botao(g, 2.5 + x, .97, z - .1, .34, escuro); botao(g, 2.5 + x, 1.17, z - .1, .16, k, .06); });
  [-.45, .45].forEach((x) => caixa(g, .5, .12, .22, escuro, x, .97, -.1));
  if (sticks) [-1.15, 1.15].forEach((x) => { cil(g, .75, .75, .08, "#14131b", x, .97, .85); cil(g, .5, .55, .5, "#55525f", x, 1, .85); });
  return g;
}

export function n64() {
  const g = grupo(), a = "#4a4857", b = "#383645";
  laje(g, redondo(10.8, 7.4, 1.6), 1.7, b, 0, 0, 0, .25);
  [-3.7, 3.7].forEach((x) => laje(g, redondo(3.3, 3.4, 1.1), 2.1, a, x, 0, 2.35, .3));
  laje(g, redondo(9.4, 5.6, 1.9), 1.1, a, 0, 1.6, -.8, .3);
  caixa(g, 5, .14, 1, "#14131b", 0, 2.66, -1.3); caixa(g, 1.5, .1, .7, b, 0, 2.66, .5);
  [-2.7, 2.7].forEach((x) => caixa(g, .7, .3, .9, "#6b697d", x, 2.6, .4));
  caixa(g, .25, .16, .2, "#ff4b3e", 0, .9, 3.7);
  [-4.2, -2.9, 2.9, 4.2].forEach((x) => por(g, new T.CylinderGeometry(.48, .48, .15, 24), "#c9c5d2", x, .85, 4.05, { rx: Math.PI / 2 }));
  return g;
}
export function controleN64() {
  const g = grupo();
  const s = curva([[-3.2, 1.4], [-1.5, 2.1, 1.5, 2.1, 3.2, 1.4], [4.6, .9, 4.6, -.6, 4.2, -1.7], [4, -3.4, 2.7, -3.4, 2.5, -1.8], [2.3, -.9, 1.2, -.8, 1, -1.5], [.9, -4, -.9, -4, -1, -1.5], [-1.2, -.8, -2.3, -.9, -2.5, -1.8], [-2.7, -3.4, -4, -3.4, -4.2, -1.7], [-4.6, -.6, -4.6, .9, -3.2, 1.4]]);
  laje(g, s, 1, "#c9c5d2", 0, 0, 0, .22);
  cruz(g, -2.9, .97, .1, 1.35, "#8b8799");
  cil(g, .8, .8, .08, "#8b8799", 0, .97, .6); cil(g, .42, .5, .55, "#e4e1e9", 0, 1, .6);
  botao(g, 0, .97, -.65, .36, "#ee4b40");
  botao(g, 1.6, .97, .1, .38, "#3f9e4f"); botao(g, 2.15, .97, .85, .38, "#3f6fe0");
  [[0, -.5], [.5, 0], [0, .5], [-.5, 0]].forEach(([x, z]) => botao(g, 3.15 + x, .97, z - .45, .25, "#ffca28"));
  return g;
}

export function ps2() {
  const g = grupo(), p = "#23222e";
  caixa(g, 5, .5, 7.4, "#2d3a86");
  caixa(g, 4.4, 12.6, 7, p, 0, .5);
  caixa(g, 2.5, 12.6, .5, "#2d2c3a", -.95, .5, 3.7);
  for (let i = 0; i < 4; i++) caixa(g, .1, 12.1, .06, "#12111a", -1.75 + i * .5, .75, 3.96, { colado: true });
  caixa(g, .5, 5.6, .12, "#12111a", 1.35, 6.4, 3.5); caixa(g, .6, 1, .1, "#12111a", 1.35, 3.6, 3.5); caixa(g, .6, 1, .1, "#12111a", 1.35, 1.8, 3.5);
  caixa(g, .22, .7, .14, "#4f8bff", 1.35, 12, 3.5); caixa(g, .22, .3, .14, "#4fd08a", 1.35, 11.3, 3.5);
  for (let i = 0; i < 9; i++) caixa(g, .06, .16, 5, "#12111a", 2.2, 2 + i * .55, 0, { colado: true });
  return g;
}
