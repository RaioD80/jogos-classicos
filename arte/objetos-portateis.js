// Objetos dos jogos dos portáteis. Mesmo formato do objetos.js: base em y = 0, k é o kit de peças.
import { T, textura, acaso } from "./base.js";
import { Shape, comFuros } from "../pecas.js";
import { cor, emPe, esfera, grupo, liso, pintura, terra, torno } from "./objetos.js";

const TAU = Math.PI * 2;
export const brilho = (c, forca = 1, r = .3) => cor(c, r, { emissive: c, emissiveIntensity: forca });
/** Forma vista de frente, em pé, com a base onde a forma começar. */
export const chapa = (k, g, forma, esp, m, x = 0, y = 0, z = 0, quina = .06) => emPe(k.laje(g, forma, esp, m, 0, 0, 0, null, quina, 3), y, z - esp / 2).translateX(x);
export const poligono = (...pontos) => { const s = new Shape(); pontos.forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](x, y)); s.closePath(); return s; };

// ---------- Tetris ----------

/** As sete peças: cor, cor clara e os quadradinhos de cada uma. */
export const TETRAS = {
  I: ["#1fb8e0", "#8ceaff", [[0, 0], [0, 1], [0, 2], [0, 3]]], O: ["#f2b90f", "#ffea80", [[0, 0], [1, 0], [0, 1], [1, 1]]], T: ["#9a3fe0", "#d9a0ff", [[0, 1], [1, 1], [2, 1], [1, 0]]], S: ["#35b43c", "#a4f08c", [[0, 0], [1, 0], [1, 1], [2, 1]]],
  Z: ["#e02f36", "#ff9a90", [[0, 1], [1, 1], [1, 0], [2, 0]]], J: ["#2f5fe0", "#9cb8ff", [[0, 0], [1, 0], [1, 1], [1, 2]]], L: ["#f07a1c", "#ffc890", [[0, 0], [1, 0], [0, 1], [0, 2]]],
};
/** Peça do jogo feita de cubos. l: lado do cubo. */
export function tetra(k, g, tipo, l = 1.7) {
  const [c, luz, casas] = TETRAS[tipo], m = cor(c, .3), claro = cor(luz, .3), larg = Math.max(...casas.map(([x]) => x)) + 1;
  casas.forEach(([x, y]) => { const px = (x + .5 - larg / 2) * l; k.caixa(g, l * .98, l * .98, l * .98, m, px, y * l, 0, null, l * .1); k.caixa(g, l * .5, l * .5, l * 1.04, claro, px, y * l + l * .24, 0, null, l * .06); });
}
/** Torre com a cúpula em forma de cebola, listrada em espiral. */
export function cupula(k, g, { alt = 8, r = 1.8, cores = ["#e0342c", "#fff3d8"], parede = "#c8553a", detalhe = "#fff0d0" } = {}) {
  const p = cor(parede, .7), d = cor(detalhe, .6), ouro = cor("#ffc42e", .22, { metalness: .6, emissive: "#8a5200", emissiveIntensity: .3 }), vao = cor("#3a1a34", .8), base = r * .84;
  k.caixa(g, base * 2.5, alt * .46, base * 2.5, p, 0, 0, 0, null, .12); k.caixa(g, base * 2.7, .5, base * 2.7, d, 0, alt * .46 - .2, 0, null, .12); k.tubo(g, base, alt * .56, p, 0, alt * .44, 0, null, base * .92, .06); [.56, .92].forEach((v) => k.tubo(g, base * 1.1, .4, d, 0, alt * v, 0, null, base * 1.1, .12));
  [-1, 1].forEach((l) => { k.caixa(g, base * .62, alt * .24, .3, vao, l * base * .6, alt * .1, base * 1.2, null, .1); }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .3; const j = k.caixa(g, base * .34, alt * .18, .3, vao, Math.sin(a) * base * .9, alt * .66, Math.cos(a) * base * .9, null, .08); j.rotation.y = a; }
  const map = textura(512, 256, (c, w, h) => { liso(c, w, h, cores[0]); const n = 8, q = w / n; c.fillStyle = cores[1]; for (let i = -n; i < n * 2; i++) { c.beginPath(); c.moveTo(i * q, h); c.lineTo(i * q + q * .46, h); c.lineTo(i * q + q * .46 + q * 2, 0); c.lineTo(i * q + q * 2, 0); c.fill(); } });
  k.por(g, torno([[.7, 0], [.98, .22], [1.16, .62], [1.2, .98], [1.08, 1.42], [.78, 1.84], [.46, 2.16], [.24, 2.46], [.1, 2.8], [0, 3]].map(([a, b]) => [a * r, b * r]), 40), pintura(map, .32), 0, alt, 0); k.tubo(g, .1, r * .9, ouro, 0, alt + r * 2.8, 0); k.por(g, esfera(r * .17, 16), ouro, 0, alt + r * 3.1, 0); k.por(g, esfera(r * .1, 12), ouro, 0, alt + r * 3.6, 0);
}

// ---------- Castlevania: Aria of Sorrow ----------

/** Torre estreita de castelo, com o telhado em ponta e janelas acesas. */
export function torreGotica(k, g, alt = 11, r = 1.7, { c = "#6a6394", s = "#4a4370", telha = "#2f2958" } = {}) {
  const m = cor(c, .85), e = cor(s, .85), t = cor(telha, .6), luz = brilho("#ffb74a", 1.2); k.tubo(g, r * 1.2, .8, e, 0, 0, 0, null, r * 1.12, .1); k.tubo(g, r, alt, m, 0, .4, 0, null, r * .92, .04); [.34, .68].forEach((p) => k.tubo(g, r * 1.05, .3, e, 0, alt * p, 0, null, r * 1.05, .08));
  k.tubo(g, r * .96, .9, e, 0, alt * .94, 0, null, r * 1.36, .06); k.tubo(g, r * 1.36, .7, m, 0, alt * .94 + .8, 0, null, r * 1.36, .08); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; k.caixa(g, r * .5, .7, .4, e, Math.sin(a) * r * 1.2, alt * .94 + 1.4, Math.cos(a) * r * 1.2, null, .06).rotation.y = a; }
  const y = alt * .94 + 1.6; k.por(g, new T.ConeGeometry(r * 1.16, r * 3.2, 8), t, 0, y + r * 1.6, 0); k.tubo(g, .07, 1.2, cor("#c9a24a", .3, { metalness: .6 }), 0, y + r * 3.1, 0); [[.16, 0], [.5, .5], [.5, -.6], [.82, 0]].forEach(([p, a]) => { const j = k.caixa(g, r * .34, r * .8, .24, luz, Math.sin(a) * r * .97, alt * p, Math.cos(a) * r * .97, null, .12); j.rotation.y = a; });
}
export function morcego(k, g, c = "#2b1b42", t = 1) {
  const m = cor(c, .7), olho = brilho("#ff4a3a", 1.6), asa = new Shape(); asa.moveTo(0, .5); asa.lineTo(1.1, 1.5); asa.lineTo(2.9, 1.3); asa.lineTo(3.5, .1); asa.quadraticCurveTo(2.9, .5, 2.5, -.4); asa.quadraticCurveTo(1.9, .2, 1.4, -.7); asa.quadraticCurveTo(.9, -.1, 0, -.6); asa.closePath();
  g.scale.multiplyScalar(t); [-1, 1].forEach((l) => { const a = grupo(g, l * .3, 1, 0, l * -.24); a.scale.x = l; chapa(k, a, asa, .16, cor("#46305f", .7, { side: T.DoubleSide }), 0, 0, 0, .04); }); const b = k.por(g, esfera(.74, 20), m, 0, 1, 0); b.scale.set(.9, 1.1, .9); [-.32, .32].forEach((x) => { const o = k.por(g, new T.ConeGeometry(.24, .7, 4), m, x, 1.95, 0); o.rotation.z = -x * .6; k.por(g, esfera(.13, 10), olho, x * .8, 1.2, .6); });
}
/** Alma que voa: bola acesa com a cauda. */
export function alma(k, g, c = "#ff4438", r = .9) {
  const m = brilho(c, 1.1), n = 9; for (let i = 0; i < n; i++) { const v = i / n, e = k.por(g, esfera(r * (1 - v * .86), 18), i ? cor(c, .4, { emissive: c, emissiveIntensity: 1.1 - v * .8 }) : m, v * v * r * 2.6, r + v * r * 3.1, -v * .5); e.scale.y = 1.15; } k.por(g, esfera(r * .56, 16), brilho("#fff8e8", 1.6), 0, r, r * .62);
}
/** Castiçal de pé, com três velas acesas. */
export function castical(k, g, alt = 6.4) {
  const ouro = cor("#c9973a", .26, { metalness: .6, emissive: "#5a3200", emissiveIntensity: .3 }), cera = cor("#f6ecd2", .6), fogo = brilho("#ffb03a", 1.8); k.por(g, torno([[0, 0], [1.5, 0], [1.4, .3], [.5, .7], [.26, 1.2], [.26, alt * .5], [.5, alt * .54], [.24, alt * .6], [.24, alt * .8], [0, alt * .8]]), ouro);
  k.cabo(g, [[-1.9, alt * .84, 0], [-1.8, alt * .66, 0], [-.7, alt * .58, 0], [0, alt * .68, 0], [.7, alt * .58, 0], [1.8, alt * .66, 0], [1.9, alt * .84, 0]], .17, ouro); [[-1.9, 0], [0, .5], [1.9, 0]].forEach(([x, d]) => { const y = alt * .84 + d; k.tubo(g, .5, .22, ouro, x, y - .1, 0, null, .6, .06); k.tubo(g, .27, 1.3, cera, x, y, 0, null, .27, .06); const f = k.por(g, esfera(.24, 14), fogo, x, y + 1.7, 0); f.scale.y = 1.9; });
}
/** Pedaço de parede com a janela de vitral. */
export function vitral(k, g, w = 6.4, alt = 11) {
  const m = cor("#5d5688", .9), s = cor("#443d6a", .9), arco = (a, b, y0) => { const q = new Shape(); q.moveTo(-a, y0); q.lineTo(a, y0); q.lineTo(a, b * .62); q.quadraticCurveTo(a * .9, b * .86, 0, b); q.quadraticCurveTo(-a * .9, b * .86, -a, b * .62); q.closePath(); return q; }, topo = poligono([-w / 2, 0], [w / 2, 0], [w / 2, alt * .7], [w * .36, alt * .78], [w * .34, alt * .92], [w * .14, alt * .96], [0, alt * 1.05], [-w * .2, alt], [-w * .3, alt * .86], [-w / 2, alt * .82]);
  chapa(k, g, comFuros(topo, arco(w * .3, alt * .84, 1.6)), 1.3, m, 0, 0, 0, .12); chapa(k, g, comFuros(arco(w * .36, alt * .9, 1.1), arco(w * .29, alt * .83, 1.7)), .4, s, 0, 0, .8, .08); k.caixa(g, w * 1.06, .7, 1.8, s, 0, 0, 0, null, .1);
  const vidro = textura(256, 512, (c, W, H) => { const q = ["#c92a4a", "#f2a52a", "#3a5fd8", "#7a35c0", "#2fa889"]; for (let i = 0; i < 6; i++) for (let j = 0; j < 12; j++) { c.fillStyle = q[(i * 2 + j * 3 + Math.floor(acaso(i * 7 + j) * 3)) % 5]; c.beginPath(); const x = i * 43, y = j * 43; j % 2 ? c.rect(x, y, 43, 43) : (c.moveTo(x, y), c.lineTo(x + 43, y), c.lineTo(x + 21, y + 43), c.closePath()); c.fill(); if (!(j % 2)) { c.fillStyle = q[(i + j) % 5]; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 21, y + 43); c.lineTo(x, y + 43); c.fill(); c.beginPath(); c.moveTo(x + 43, y); c.lineTo(x + 43, y + 43); c.lineTo(x + 21, y + 43); c.fill(); } } c.strokeStyle = "#1a1430"; c.lineWidth = 6; for (let i = 0; i <= 6; i++) { c.beginPath(); c.moveTo(i * 43, 0); c.lineTo(i * 43, H); c.stroke(); } for (let j = 0; j <= 12; j++) { c.beginPath(); c.moveTo(0, j * 43); c.lineTo(W, j * 43); c.stroke(); } c.fillStyle = "#1a1430"; c.beginPath(); c.arc(128, 170, 66, 0, 7); c.fill(); c.fillStyle = "#ffe08a"; c.beginPath(); c.arc(128, 170, 56, 0, 7); c.fill(); c.fillStyle = "#c92a4a"; c.beginPath(); c.arc(128, 170, 30, 0, 7); c.fill(); });
  const v = k.por(g, new T.PlaneGeometry(w * .62, alt * .74), new T.MeshStandardMaterial({ map: vidro, roughness: .3, emissive: "#ffffff", emissiveMap: vidro, emissiveIntensity: .7 }), 0, alt * .46, -.2); v.castShadow = false; k.caixa(g, .24, alt * .72, .4, s, 0, 1.4, .1); [.34, .56].forEach((p) => k.caixa(g, w * .6, .24, .4, s, 0, alt * p, .1));
}

export const PISOS = {
  tabuleiro: () => ({ tampo: { map: textura(256, 256, (c) => { liso(c, 256, 256, "#2c3c86"); c.fillStyle = "#3a4da0"; [[0, 0], [128, 128]].forEach(([x, y]) => c.fillRect(x + 4, y + 4, 120, 120)); c.fillStyle = "#24316f"; [[128, 0], [0, 128]].forEach(([x, y]) => c.fillRect(x + 4, y + 4, 120, 120)); }), w: 4.4, h: 4.4, brilho: .4 }, frente: { map: textura(512, 256, (c) => { liso(c, 512, 256, "#8a2f34"); for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { c.fillStyle = (i + j) % 3 ? "#c04a40" : "#d8604c"; c.fillRect(i * 102 - (j % 2) * 51 + 5, j * 52 + 5, 92, 42); } c.fillStyle = "#ffe6c0"; c.fillRect(0, 0, 512, 26); }), w: 12, h: 5 } }),
  cripta: () => ({ tampo: { map: textura(512, 512, (c) => { liso(c, 512, 512, "#3a3462"); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { c.fillStyle = ["#57508a", "#4f4880", "#605896"][Math.floor(acaso(i * 5 + j * 3) * 3)]; c.fillRect(i * 128 - (j % 2) * 64 + 5, j * 128 + 5, 118, 118); c.fillRect(i * 128 + 453, j * 128 + 5, 118, 118); } }), w: 10, h: 10 }, frente: { map: terra("#2d2750", "#4a427a", "#1d1838"), w: 11, h: 5.4 } }),
};
