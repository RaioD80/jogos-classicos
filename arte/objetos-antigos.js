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

// ---------- Come-Come ----------

/** O bichinho redondo de antenas, com a boca aberta. */
export function comilao(k, g, { c = "#2f8fff", r = 3 } = {}) {
  const t = grupo(g, 0, 0, 0), m = cor(c, .34), branco = cor("#ffffff", .2), preto = cor("#0e1020", .25), bola = (x, y, z, a, b, d, q) => { const e = k.por(t, esfera(1, 30), q, x * r, y * r, z * r); e.scale.set(a * r, b * r, d * r); return e; };
  bola(0, 1.12, 0, 1, .98, .96, m); [-.48, .48].forEach((x) => bola(x, .16, .2, .36, .18, .5, cor("#1c5fc8", .4))); bola(0, .9, .62, .62, .42, .42, cor("#4a0f24", .5)); bola(0, .66, .8, .36, .16, .24, cor("#ff6a8a", .35)); [-.2, .2].forEach((x) => k.caixa(t, .28 * r, .18 * r, .1 * r, branco, x * r, 1.14 * r, .97 * r, null, .05 * r));
  [-.36, .36].forEach((x) => { bola(x, 1.58, .7, .28, .32, .2, branco); bola(x + .05, 1.55, .87, .13, .17, .08, preto); bola(x + .1, 1.64, .94, .045, .05, .03, branco); k.cabo(t, [[x * .7 * r, 2 * r, 0], [x * 1.2 * r, 2.4 * r, .05 * r], [x * 2 * r, 2.56 * r, .1 * r]], .07 * r, m); bola(x * 2.1, 2.58, .1, .17, .17, .17, cor("#ffd23f", .3, { emissive: "#ff9a1a", emissiveIntensity: .3 })); });
}
/** Monstro do labirinto: cabeça redonda, olhos grandes e pernas de polvo. */
export function polvinho(k, g, c = "#ff5a48", r = 2.3) {
  const m = cor(c, .34), branco = cor("#ffffff", .2), preto = cor("#0e1020", .25); const e = k.por(g, esfera(r, 30), m, 0, r * 1.5, 0); e.scale.set(1, 1.02, .94);
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + .45, x = Math.cos(a), z = Math.sin(a); k.cabo(g, [[x * r * .5, r * 1.1, z * r * .5], [x * r * .92, r * .5, z * r * .9], [x * r * 1.26, r * .17, z * r * 1.2], [x * r * 1.5, r * .34, z * r * 1.42]], r * .17, m); const p = k.por(g, esfera(r * .17, 12), m, x * r * 1.5, r * .34, z * r * 1.42); p.castShadow = true; }
  [-.36, .36].forEach((x) => { const o = k.por(g, esfera(r * .33, 20), branco, x * r, r * 1.66, r * .74); o.scale.z = .6; const q = k.por(g, esfera(r * .17, 16), preto, x * r - .06 * r, r * 1.6, r * .95); q.scale.z = .5; k.cabo(g, [[x * .8 * r, r * 2.36, 0], [x * 1.5 * r, r * 2.7, 0], [x * 1.1 * r, r * 3, 0]], r * .08, m); });
}
/** Parede acesa do labirinto. pontos: o caminho, em [x, z]. */
export function paredeAcesa(k, g, pontos, c = "#8a5af0", { h = 1.9, t = 1 } = {}) { const m = brilho(c, .38, .34); pontos.slice(1).forEach(([x, z], i) => { const [a, b] = pontos[i]; k.caixa(g, Math.abs(x - a) + t, h, Math.abs(z - b) + t, m, (x + a) / 2, 0, (z + b) / 2, null, .22); }); }
/** Pontinho que foge: um quadrado amarelo ou uma barrinha branca. */
export const pontinho = (k, g, forte = false, t = 1) => { k.caixa(g, (forte ? 1.25 : 1.5) * t, (forte ? 1.25 : .7) * t, .9 * t, brilho(forte ? "#ffcf2a" : "#f4f2ff", .5, .3), 0, 0, 0, null, .12 * t); };

export const PISOS = {
  labirinto: () => ({ tampo: { map: textura(1024, 536, (c) => { liso(c, 1024, 536, "#170f2c"); c.strokeStyle = "#3a2a78"; c.lineWidth = 7; for (let i = 0; i <= 12; i++) { c.beginPath(); c.moveTo(i * 86, 0); c.lineTo(i * 86, 536); c.stroke(); } for (let j = 0; j <= 6; j++) { c.beginPath(); c.moveTo(0, j * 86 + 10); c.lineTo(1024, j * 86 + 10); c.stroke(); } }), w: 40, h: 21, brilho: .45 }, frente: { map: textura(64, 256, (c) => ["#8a5af0", "#5a34c0", "#3a1f8a", "#241260", "#170f2c"].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, i * 34, 64, 90); })), w: 8, h: 5 } }),
  quadra: () => ({ tampo: { map: textura(1024, 536, (c) => { liso(c, 1024, 536, "#16151a"); c.fillStyle = "#fffdf0"; for (let i = 0; i < 16; i++) c.fillRect(498, i * 34 + 4, 20, 20); c.fillRect(0, 500, 1024, 16); }), w: 40, h: 21, brilho: .5 }, frente: { map: textura(64, 256, (c) => ["#7a2f12", "#c8481a", "#f0932b", "#ffc94a", "#f6e3b8"].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, i * 38, 64, 70); })), w: 8, h: 5 } }),
};
