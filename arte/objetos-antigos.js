// Objetos dos jogos dos consoles mais antigos. Mesmo formato do objetos.js: base em y = 0, k é o kit de peças.
import { T, textura, acaso } from "./base.js";
import { comFuros, redondo } from "../pecas.js";
import { cor, esfera, grupo, liso, pintura, terra, torno } from "./objetos.js";
import { brilho, chapa, poligono } from "./objetos-portateis.js";

const TAU = Math.PI * 2;

// ---------- Pong ----------

const LUZ = "#fffdf0";
/** Raquete do jogo: uma barra branca em pé. */
export const raquete = (k, g, alto = 8, c = LUZ) => { k.caixa(g, 1.7, alto, 1.7, brilho(c, .42, .3), 0, 0, 0, null, .12); };
/** Bola quadrada com o rastro. dir: o passo de cada quadrado do rastro. */
export function bolaQuadrada(k, g, t = 1.9, dir = [-1.5, .5, 0], rastro = ["#c9c4ae", "#8d8976", "#57554a"]) {
  k.caixa(g, t, t, t, brilho(LUZ, .5, .3), 0, 0, 0, null, .12); let [x, y, z] = [0, 0, 0];
  rastro.forEach((c, i) => { const q = t * (.8 - i * .17); x += dir[0]; y += dir[1]; z += dir[2]; k.caixa(g, q, q, q, brilho(c, .3, .5), x, y + (t - q) / 2, z, null, .1); });
}
const DIGITOS = ["111101101101111", "010110010010111", "111001111100111", "111001111001111", "101101111001001", "111100111001111", "111100111101111", "111001001001001", "111101111101111", "111101111001111"];
/** Número do placar, feito de quadrados. t: o lado de cada quadrado. */
export function digito(k, g, n, t = 1.4, c = LUZ) { const m = brilho(c, .42, .3); [...DIGITOS[n]].forEach((v, i) => v === "1" && k.caixa(g, t + .02, t + .02, t * .5, m, (i % 3 - 1) * t, (4 - Math.floor(i / 3)) * t, 0, null, .03)); }
/** Televisão de tubo dos anos 70, com o jogo na tela. pintar(g, w, h) desenha a tela. */
export function tvDeTubo(k, g, pintar, c = "#f26a22") {
  const m = cor(c, .32), claro = cor("#f6e8c8", .4), preto = cor("#1a181c", .4); k.laje(g, redondo(11, 5, 1.2), 8.6, m, 0, .8, 0, null, .8, 6); k.laje(g, redondo(8, 3, .9), 6, m, 0, 1.9, -3.2, null, .6, 4); [-3.6, 3.6].forEach((x) => k.tubo(g, .4, .9, preto, x, 0, .4, null, .3));
  chapa(k, g, redondo(7.3, 6.7, 1.3), .4, claro, -1.3, 5.1, 2.6, .14); const t = textura(640, 560, pintar), tela = k.por(g, new T.PlaneGeometry(6.2, 5.6, 16, 12), new T.MeshStandardMaterial({ color: "#000000", emissive: "#ffffff", emissiveMap: t, roughness: .2 }), -1.3, 5.1, 2.84); const p = tela.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, .26 * (1 - ((p.getX(i) / 3.1) ** 2 + (p.getY(i) / 2.8) ** 2) / 2));
  [[6.9, .68], [5, .44], [3.8, .44]].forEach(([y, r]) => { const b = k.tubo(g, r, .5, preto, 4, y, 2.5, null, r); b.rotation.x = Math.PI / 2; const a = k.tubo(g, r * .72, .1, claro, 4, y, 2.98, null, r * .72); a.rotation.x = Math.PI / 2; }); [0, 1, 2].forEach((i) => k.caixa(g, 1.5, .16, .1, preto, 4, 1.9 + i * .4, 2.5));
  [-1, 1].forEach((l) => { const h = k.tubo(g, .1, 7, cor("#dfe3ea", .2, { metalness: .7 }), l * .5, 9.2, 0, null, .1); h.rotation.z = -l * .5; h.position.x = l * .3; }); k.por(g, esfera(.7, 20), preto, 0, 9.3, 0);
}

export const PISOS = {
  quadra: () => ({ tampo: { map: textura(1024, 536, (c) => { liso(c, 1024, 536, "#16151a"); c.fillStyle = "#fffdf0"; for (let i = 0; i < 16; i++) c.fillRect(498, i * 34 + 4, 20, 20); c.fillRect(0, 500, 1024, 16); }), w: 40, h: 21, brilho: .5 }, frente: { map: textura(64, 256, (c) => ["#7a2f12", "#c8481a", "#f0932b", "#ffc94a", "#f6e3b8"].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, i * 38, 64, 70); })), w: 8, h: 5 } }),
};
