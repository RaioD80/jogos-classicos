// A pré-história do Bonk's Adventure: o cabeçudo, os dinossauros, a carne e a ilha do vulcão. Base em y = 0, k é o kit de peças.
import { T, textura, acaso } from "./base.js";
import { lombo } from "../bichos.js";
import { cor, grupo, liso, pintura, torno } from "./objetos.js";
import { bola as B, ceu, fumaca, morro, nuvem, poligono, sol } from "./fundos.js";
import { bola, tubo } from "./objetos-raros.js";

const PAR = [-1, 1], MARFIM = "#fff6de";
const olhao = (k, g, x, y, z, r, olha, iris = "#1d1712") => { bola(k, g, cor("#ffffff", .2), r, x, y, z, 1, 1.24, .5); bola(k, g, cor(iris, .2), r * .56, x + olha, y - r * .04, z + r * .36, 1, 1.24, .5); bola(k, g, cor("#ffffff", .1), r * .2, x + olha + r * .2, y + r * .34, z + r * .62, 1, 1, .5, 12); };

/** O cabeçudo: cabeça enorme, dois dentes e roupa de pele. soco: levanta o punho. */
export function cabecudo(k, g, { soco = true } = {}) {
  const pele = cor("#f6bd8c", .46), escura = cor("#de9461", .5), preto = cor("#2a1a14", .5), b = (...a) => bola(k, g, ...a), t = (...a) => tubo(k, g, ...a);
  PAR.forEach((l) => { b(pele, 1, l * 1.05, .6, .45, 1, .62, 1.42); [-.5, 0, .5].forEach((d) => b(pele, .33, l * 1.05 + d, .42, 1.72 - Math.abs(d) * .3, 1, .9, 1, 16)); t(pele, .55, [[l * .9, 1.8, 0], [l * 1, 1.2, .1], [l * 1.05, .7, .2]]); });
  const oncinha = pintura(textura(1024, 320, (c) => { liso(c, 1024, 320, "#f08a26"); for (let i = 0; i < 70; i++) { const x = acaso(i * 3) * 1024, y = 20 + acaso(i * 3 + 1) * 280, r = 9 + acaso(i * 3 + 2) * 13; B(c, "#7a3312", x, y, r * 1.2, r); B(c, "#c9601a", x + 2, y + 1, r * .5, r * .4); } }), .7);
  k.por(g, torno([[1.5, 1.15], [2.02, 1.5], [1.98, 2.5], [1.6, 3.5], [1, 4], [0, 4.1]]), oncinha, 0, 0, 0); for (let i = 0; i < 12; i++) { const a = i * .5236, q = k.por(g, new T.ConeGeometry(.5, .8, 8), cor("#e67c1e", .7), Math.cos(a) * 1.72, 1.2, Math.sin(a) * 1.72); q.rotation.x = Math.PI; } t(cor("#e67c1e", .7), .36, [[-1.5, 3, 1], [-1.1, 3.9, 1], [-.9, 4.5, .4]]);
  const punho = (x, y, z) => { b(pele, .78, x, y, z, 1, .94, 1); [-.42, -.14, .14, .42].forEach((d) => b(pele, .25, x + d, y + .1, z + .62, .9, 1.1, .8, 14)); b(pele, .27, x - Math.sign(x) * .5, y + .34, z + .5, 1.3, .8, .8, 14); };
  t(pele, .5, [[-1.6, 3.4, .2], [-2.7, 2.8, .7], [-3.1, 3, 1.4]]); punho(-3.16, 3.1, 1.6); t(pele, .5, soco ? [[1.6, 3.4, .2], [2.9, 3.2, .8], [3.9, 4.4, 1.5]] : [[1.6, 3.4, .2], [2.7, 2.8, .7], [3.1, 3, 1.4]]); punho(...(soco ? [4, 4.8, 1.6] : [3.16, 3.1, 1.6]));
  b(pele, 3.16, 0, 7, .1, 1.05, .98, 1, 40); PAR.forEach((l) => { b(pele, .7, l * 3.24, 6.5, -.1, .55, 1, .8); b(escura, .4, l * 3.44, 6.5, .1, .4, 1, .8, 16); b(cor("#f58f72", .6), .5, l * 2.02, 5.96, 2.3, 1, .62, .4); olhao(k, g, l * .8, 7.2, 2.94, .78, -l * .1); const s = t(preto, .2, [[l * 1.86, 8.7, 2.3], [l * 1.1, 8.46, 2.78], [l * .3, 7.98, 3.06]]); s.castShadow = false; });
  b(cor("#f0a06c", .46), .6, 0, 6.3, 3.24, 1.16, .9, .9); t(preto, .1, [[-1.5, 5.7, 2.6], [-.8, 5.3, 2.86], [0, 5.18, 2.96], [.8, 5.3, 2.86], [1.5, 5.7, 2.6]]); PAR.forEach((l) => k.caixa(g, .6, .68, .26, cor("#ffffff", .25), l * .34, 4.58, 2.86, null, .1));
}
/** O dinossauro de chapéu dourado, o chefe da fase. */
export function chefao(k, g, { pele = "#3ab2bc", escuro = "#217a8c", bravo = true } = {}) {
  const m = cor(pele, .44), e = cor(escuro, .5), creme = cor("#ffe7a8", .55), marfim = cor(MARFIM, .3), b = (...a) => bola(k, g, ...a), t = (...a) => tubo(k, g, ...a);
  k.por(g, lombo([[.4, 2.6, -1.4, 1.9], [2.4, 1.5, -2.6, 1.3], [4.4, 1.1, -2.9, .8], [6, 1.9, -2.5, .42], [6.9, 3.2, -2, .06]]), m, 0, 0, 0); b(m, 3.6, 0, 4.3, 0, 1, 1.14, .96, 40); b(creme, 2.9, 0, 4, 1.16, 1, 1.12, .84, 36); [2.4, 3.5, 4.6].forEach((y, i) => t(cor("#e8c070", .6), .09, [[-1.7 - (i === 1) * .3, y + .1, 3.0], [0, y - .1, 3.62], [1.7 + (i === 1) * .3, y + .1, 3.0]]));
  PAR.forEach((l) => { b(m, 1.66, l * 2.1, .96, 1.1, 1.06, .6, 1.5); [-.8, 0, .8].forEach((d) => { const u = k.por(g, new T.ConeGeometry(.3, .8, 14), marfim, l * 2.1 + d, .6, 3.4 - Math.abs(d) * .3); u.rotation.x = Math.PI / 2; }); t(m, .62, [[l * 3, 5.9, 1], [l * 3.9, 5, 2.2], [l * 3.1, 4.9, 3.3]]); [-.3, .05, .4].forEach((d) => { const u = k.por(g, new T.ConeGeometry(.16, .5, 12), marfim, l * 3 - l * .3, 4.8 + d, 3.9); u.rotation.x = Math.PI / 2; }); });
  b(m, 2.6, 0, 7.7, 1.6, 1.12, .52, 1.16, 32); b(cor("#b3283c", .4), 2.2, 0, 8.2, 1.9, 1.12, .46, 1.16, 28); b(cor("#ff8f9c", .4), 1.3, 0, 7.96, 3.3, 1.2, .3, 1); b(m, 2.84, 0, 9.5, 1, 1.14, .8, 1.14, 36); for (let i = 0; i < 11; i++) { const a = -.24 + i * .362, q = k.por(g, new T.ConeGeometry(.28, .74, 10), marfim, Math.cos(a) * 2.92, 8.32, 1 + Math.sin(a) * 2.9); q.rotation.x = Math.PI; }
  PAR.forEach((l) => { olhao(k, g, l * 1.04, 10.5, 3.3, .84, -l * .12, "#c8242c"); const s = k.por(g, lombo([[l * 2.1, 11.5, 2.7, .1], [l * 1.1, bravo ? 11.1 : 11.6, 3.6, .3], [l * .1, bravo ? 10.5 : 11.3, 4.1, .1]], { n: 16, lados: 10 }), e, 0, 0, 0); s.castShadow = false; b(e, .2, l * .6, 9.2, 4.24, 1.2, .8, .6, 12); });
  const c = grupo(g, 0, 11.5, .9), ouro = new T.MeshStandardMaterial({ color: "#ffc531", roughness: .24, metalness: .5, emissive: "#a86000", emissiveIntensity: .32 }); k.por(c, torno([[2.5, -.5], [2.66, -.3], [2.66, .1], [2.5, .3], [2.24, .34], [2.16, 1.1], [1.7, 1.94], [.9, 2.4], [0, 2.5]]), ouro, 0, 0, 0); bola(k, c, cor("#f2383c", .25), .66, 0, 2.9, 0); k.por(c, new T.TorusGeometry(2.34, .1, 10, 44), cor("#c97a10", .4), 0, .36, 0).rotation.x = Math.PI / 2;
  [[2.2, 7.4, -2.9, .7], [3.2, 5.4, -2.4, .9], [3.3, 3.4, -2.6, .8]].forEach(([x, y, z, r]) => b(cor("#ff8f2e", .5), r, x, y, z, .8, 1.1, .8, 18));
}
/** Filhote verde com um pedaço de casca de ovo na cabeça. */
export function filhote(k, g, { pele = "#63c94e", escuro = "#3a8f38" } = {}) {
  const m = cor(pele, .46), b = (...a) => bola(k, g, ...a); k.por(g, lombo([[0, 1.5, -.8, .9], [.5, .8, -1.8, .5], [1.2, .9, -2.5, .05]]), m, 0, 0, 0); b(m, 1.5, 0, 2.1, 0, 1, 1.12, .95); b(cor("#fff0bf", .5), 1.16, 0, 2, .56, 1, 1.06, .8); PAR.forEach((l) => { b(m, .72, l * .86, .44, .5, 1, .6, 1.4); tubo(k, g, m, .3, [[l * 1.2, 2.7, .4], [l * 1.8, 2.5, 1], [l * 1.6, 2.9, 1.6]]); olhao(k, g, l * .56, 4.7, 1.34, .46, -l * .08); b(cor(escuro, .5), .11, l * .26, 4.04, 2.1, 1, 1, .6, 10); });
  b(m, 1.5, 0, 4.4, .2, 1.05, .96, 1); b(m, .96, 0, 3.94, 1.2, 1.16, .7, 1.1); tubo(k, g, cor(escuro, .5), .08, [[-.8, 3.8, 1.9], [0, 3.56, 2.2], [.8, 3.8, 1.9]]);
  const casca = k.por(g, new T.SphereGeometry(1.64, 30, 14, 0, Math.PI * 2, 0, 1.22), cor("#fffbea", .4, { side: T.DoubleSide }), 0, 4.84, .1); casca.scale.y = 1.2; for (let i = 0; i < 12; i++) { const a = i * .5236, q = k.por(g, new T.ConeGeometry(.42, .62, 4), cor("#fffbea", .4), Math.cos(a) * 1.5, 5.4, .1 + Math.sin(a) * 1.5); q.rotation.x = Math.PI; } [[-.7, 6.3, 1, .24], [.5, 6.5, .9, .18], [.9, 5.9, 1.14, .22]].forEach(([x, y, z, r]) => b(cor("#f0a860", .5), r, x, y, z, 1, 1, .5, 12));
}
/** Carne no osso, em pé e meio torta. */
export function carne(k, g) {
  const q = grupo(g, 0, 0, 0); q.rotation.z = -.42; q.position.set(-.7, .5, 0); const osso = cor(MARFIM, .4); k.tubo(q, .36, 5.4, osso, 0, 0, 0, null, .36, .1); [[-.34, 0], [.34, 0], [-.34, 5.5], [.34, 5.5]].forEach(([x, y]) => bola(k, q, osso, .5, x, y, 0));
  k.por(q, torno([[.5, .9], [1.6, 1.1], [2.2, 1.9], [2.2, 3.1], [1.7, 4], [.8, 4.5], [.3, 4.6]]), cor("#b8502a", .42), 0, 0, 0); k.por(q, torno([[0, .78], [.9, .8], [1.5, .98], [1.6, 1.12]]), cor("#f6a98a", .5), 0, 0, 0); [[-.9, 3.2, 1.7, .5], [.7, 2.5, 1.94, .62], [-.2, 3.9, 1.4, .34]].forEach(([x, y, z, r]) => bola(k, q, cor("#e08a52", .3), r, x, y, z, 1.3, .5, .3, 14));
}
/** Osso deitado. */
export const osso = (k, g, t = 1) => { const m = cor(MARFIM, .45); k.por(g, new T.CylinderGeometry(.34 * t, .34 * t, 3 * t, 20), m, 0, .46 * t, 0).rotation.z = Math.PI / 2; PAR.forEach((l) => PAR.forEach((n) => bola(k, g, m, .46 * t, l * 1.6 * t, .46 * t, n * .34 * t))); };

/** A ilha: céu claro, vulcão soltando fumaça, morros e mato. base: onde começa o chão. */
export function ilha(g, w, base, e = 1, { vulcao = .7, quente = 1 } = {}) {
  ceu(g, w, base + 6, [[0, "#3f9bf2"], [.55, "#8fd0fb"], [1, "#e6f7ff"]]); sol(g, w * .13, base * .22, 14 * e, "#fff6c0", "#fff6c8"); nuvem(g, w * .3, base * .16, 1 * e); nuvem(g, w * .04, base * .44, .6 * e);
  const x = w * vulcao, a = 128 * e, l = 108 * e, y = base - a, b = 15 * e; fumaca(g, x, y - 3 * e, "#cbb6d8", 7, 8 * e, 7 * e); fumaca(g, x - 3 * e, y - 5 * e, "#e9def0", 5, 6 * e, 6 * e); poligono(g, "#a67fb6", [[x - l, base], [x - l * .5, base - a * .46], [x - b, y], [x + b, y], [x + l * .46, base - a * .5], [x + l, base]]); poligono(g, "#7d5a94", [[x + b * .2, base], [x + b * .5, y], [x + b, y], [x + l * .46, base - a * .5], [x + l, base]]); B(g, "#5b3a70", x, y, b * 1.08, 5 * e); B(g, "#ffb52e", x, y, b * .84, 3.4 * e);
  [[-.7, 46, 4], [-.16, 74, 5], [.36, 38, 4], [.72, 60, 4]].forEach(([p, c, r], i) => { const x0 = x + p * b; g.strokeStyle = i % 2 ? "#ffc23a" : "#ff8a26"; g.lineWidth = r * e * quente; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y + 1 * e); g.bezierCurveTo(x0 + p * 12 * e, y + c * .3 * e, x0 - 5 * e, y + c * .6 * e, x0 + p * 18 * e, y + c * e); g.stroke(); });
  [[0, 150, 62], [.5, 130, 46], [1, 150, 62]].forEach(([p, lg, al]) => morro(g, w * p, base + 4, lg * e, al * e, "#5fb7a0", "#8ad6ba", "#459a86")); [[.24, 120, 40], [.76, 120, 34]].forEach(([p, lg, al]) => morro(g, w * p, base + 4, lg * e, al * e, "#3f9d78", "#66c294", "#2d8062")); for (let i = 0; i < 18; i++) { const q = (i + .5) / 18 * w, r = (10 + acaso(i * 5) * 7) * e; B(g, "#1f7d4a", q, base + 1, 14 * e, r * 1.25); B(g, "#35a75c", q - 3 * e, base - r * .5, 7 * e, r * .4); }
}
const TERRA = (c, w, h, alto) => { liso(c, w, h, "#b5682c"); for (let i = 0; i < 26; i++) { c.fillStyle = i % 2 ? "#9a5220" : "#cf8242"; c.fillRect(acaso(i * 3) * w, alto + acaso(i * 3 + 1) * (h - alto), 14 + acaso(i) * 22, 7); } [[46, 170, 22, 15], [214, 142, 18, 12], [120, 216, 24, 15]].forEach(([x, y, a, b]) => { B(c, "#8a4a1e", x + 2, y + 3, a, b); B(c, "#dca35e", x, y, a, b); B(c, "#f0c488", x - a * .3, y - b * .35, a * .4, b * .3); }); };
export const PISOS = {
  selva: () => ({
    tampo: { map: textura(1024, 536, (c) => { liso(c, 1024, 536, "#62c23e"); for (let i = 0; i < 42; i++) B(c, i % 2 ? "#55b236" : "#74d24c", acaso(i * 3) * 1024, acaso(i * 3 + 1) * 536, 40 + acaso(i) * 50, 16 + acaso(i + 9) * 14); for (let i = 0; i < 420; i++) { c.fillStyle = ["#8fe562", "#3f9a30", "#4fb038"][i % 3]; c.fillRect(acaso(i + 70) * 1024, acaso(i + 600) * 536, 5, 15); } [[140, 380], [420, 470], [700, 300], [890, 430], [300, 200]].forEach(([x, y], i) => { [0, 1, 2, 3, 4].forEach((n) => B(c, i % 2 ? "#ffffff" : "#ff8ac0", x + Math.cos(n * 1.257) * 11, y + Math.sin(n * 1.257) * 8, 8, 6)); B(c, "#ffd93a", x, y, 6, 5); }); }), w: 40, h: 21, brilho: .92 },
    frente: { map: textura(256, 256, (c) => { TERRA(c, 256, 256, 60); c.fillStyle = "#3f9a30"; c.fillRect(0, 0, 256, 34); for (let i = 0; i < 16; i++) poligono(c, "#3f9a30", [[i * 16, 30], [i * 16 + 8, 48 + (i % 3) * 7], [i * 16 + 16, 30]]); c.fillStyle = "#7ade52"; c.fillRect(0, 0, 256, 15); }), w: 8, h: 5 },
  }),
};
