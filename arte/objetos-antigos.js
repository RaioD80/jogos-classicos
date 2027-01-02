// Objetos dos jogos dos consoles mais antigos. Mesmo formato do objetos.js: base em y = 0, k é o kit de peças.
import { T, textura, acaso } from "./base.js";
import { Shape, comFuros, redondo } from "../pecas.js";
import { cor, emPe, esfera, grupo, liso, pintura, terra, torno } from "./objetos.js";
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

// ---------- Astrosmash ----------

/** Pedra do espaço, cheia de calombos e crateras. */
export function pedraEspacial(k, g, c = "#ff6a3c", r = 2.2, semente = 1) {
  const a = (i) => acaso(i + semente * 13.7), geo = esfera(r, 64), p = geo.attributes.position, v = new T.Vector3(), marcas = Array.from({ length: 15 }, (_, i) => [new T.Vector3(a(i) - .5, a(i + 20) - .5, a(i + 40) - .5).normalize(), .36 + a(i + 60) * .5, i % 3 ? -1 : 1]), claro = new T.Color(c), escuro = claro.clone().multiplyScalar(.5), tom = new T.Color(), cores = []; [[.3, .34, .9, .5], [-.46, -.1, .84, .36], [.1, -.5, .8, .3]].forEach(([x, y, z, l], i) => { marcas[i] = [new T.Vector3(x + a(i) * .2, y + a(i + 5) * .2, z).normalize(), l, -1]; });
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let d = 1, s = 0; marcas.forEach(([n, l, lado]) => { const t = v.distanceTo(n) / l; if (lado > 0) { if (t < 1.5) d += (1 - (t / 1.5) ** 2) * .17; } else if (t < 1) { d -= (1 - t * t) * .17; s = Math.max(s, Math.min(1, (1 - t * t) * 1.7)); } else if (t < 1.3) d += (1.3 - t) * .16; }); p.setXYZ(i, v.x * r * d, v.y * r * d, v.z * r * d); tom.copy(claro).lerp(escuro, s * .8); cores.push(tom.r, tom.g, tom.b); }
  geo.setAttribute("color", new T.Float32BufferAttribute(cores, 3)); geo.computeVertexNormals(); return k.por(g, geo, cor("#ffffff", .62, { vertexColors: true }), 0, r * .96, 0);
}
/** O canhão do jogo: base azul com esteira e o cano para cima. */
export function canhaoEspacial(k, g) {
  const azul = cor("#3f7fe6", .28), claro = cor("#cfe6ff", .24), preto = cor("#1a2540", .5), ferro = cor("#9fb4d4", .3, { metalness: .4 }), luz = brilho("#ffe14a", .7, .3); k.laje(g, redondo(10, 5, 2.3), 1.3, preto, 0, 0, 0, null, .2, 4); [-3.4, -1.7, 0, 1.7, 3.4].forEach((x) => emPe(k.tubo(g, .56, .3, ferro, x, 0, 0), .66, 2.34));
  k.laje(g, redondo(10.6, 5.4, 2.5), .7, claro, 0, 1.3, 0, null, .2, 4); k.laje(g, redondo(7.8, 4.2, 1.9), 1.1, azul, 0, 2, 0, null, .26, 4); const d = k.por(g, esfera(1.9, 32), azul, 0, 3.1, 0); d.scale.y = .86; [-2.6, 2.6].forEach((x) => { const e = k.por(g, esfera(.5, 18), luz, x, 3.1, .9); e.scale.y = .8; });
  k.tubo(g, .62, 3.2, claro, 0, 4, 0, null, .8, .06); [4.6, 6.9].forEach((y) => k.tubo(g, .92, .46, azul, 0, y, 0, null, .92, .1)); k.tubo(g, .36, .3, luz, 0, 7.3, 0);
}
/** A bomba que desce girando: miolo vermelho e quatro pontas brancas. */
export function bombaGiratoria(k, g, r = 1.5) { const branco = cor("#f6f4ff", .26), m = brilho("#ff3b3b", .5, .3); k.por(g, esfera(r, 30), m, 0, r * 1.9, 0); const t = grupo(g, 0, r * 1.9, 0); [0, 1, 2, 3].forEach((i) => { const b = grupo(t); b.rotation.z = i * Math.PI / 2 + .4; k.caixa(b, r * .62, r * 1.2, r * .62, branco, 0, r * .72, 0, null, r * .14); const e = k.por(b, esfera(r * .34, 16), branco, 0, r * 1.95, 0); e.castShadow = true; }); const o = k.por(t, new T.TorusGeometry(r * 1.02, r * .15, 12, 40), branco); o.rotation.x = .5; }
/** Tiro de luz, subindo. */
export const tiro = (k, g, h = 3, c = "#ffe14a") => { k.caixa(g, .52, h, .52, brilho(c, .9, .3), 0, 0, 0, null, .2); };

// ---------- Donkey Kong ----------

/** Viga de aço com treliça. comp: o comprimento. A base fica em y = 0. */
export function viga(k, g, comp = 14, { h = 1.7, c = "#e8386a", esp = .9 } = {}) {
  const m = cor(c, .4), claro = cor("#ff8aa8", .36), n = Math.max(2, Math.round(comp / 1.6)), p = comp / n, a = .36, b = h - .36, f = .2, furos = []; for (let i = 0; i < n; i++) { const x = -comp / 2 + i * p; furos.push(poligono([x + f, a], [x + p - f, a], [x + p / 2, b - .1])); if (i) furos.push(poligono([x - p / 2 + f, b], [x + p / 2 - f, b], [x, a + .1])); }
  chapa(k, g, comFuros(poligono([-comp / 2, .1], [comp / 2, .1], [comp / 2, h - .1], [-comp / 2, h - .1]), ...furos), esp * .34, m, 0, 0, 0, .04); k.caixa(g, comp, .26, esp, m, 0, 0, 0, null, .05); k.caixa(g, comp, .26, esp, claro, 0, h - .26, 0, null, .05);
}
/** Escada de obra, em pé. */
export const escada = (k, g, h = 8, c = "#4fd8ee") => { const m = cor(c, .34); [-.95, .95].forEach((x) => k.caixa(g, .32, h, .32, m, x, 0, 0, null, .08)); for (let y = .6; y < h - .2; y += 1.05) k.caixa(g, 1.9, .24, .24, cor("#b4f2fa", .3), 0, y, 0, null, .06); };
/** Barril de tábuas com cintas azuis. rola: deitado, com a tampa para a frente. */
export function barrilDaObra(k, g, rola = false) {
  const t = textura(512, 128, (c) => { for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? "#e0913e" : "#cf7f30"; c.fillRect(i * 32, 0, 32, 128); c.fillStyle = "#8a4a18"; c.fillRect(i * 32 + 29, 0, 3, 128); } }), e = cor("#3f8ae8", .3), q = grupo(g); k.por(q, torno([[0, 0], [1.25, 0], [1.55, .9], [1.66, 1.85], [1.55, 2.8], [1.25, 3.7], [0, 3.7]], 36), pintura(t, .6), 0, 0, 0); [[.42, 1.48], [1.3, 1.7], [2.14, 1.7], [3.02, 1.5]].forEach(([y, r]) => k.tubo(q, r, .28, e, 0, y, 0, null, r, .06));
  const tampa = k.por(q, new T.CircleGeometry(1.2, 40), pintura(textura(256, 256, (c) => { liso(c, 256, 256, "#f0b060"); c.fillStyle = "#b56c26"; [50, 102, 154, 206].forEach((x) => c.fillRect(x, 0, 5, 256)); c.strokeStyle = "#8a4a18"; c.lineWidth = 26; c.beginPath(); c.moveTo(60, 60); c.lineTo(196, 196); c.moveTo(196, 60); c.lineTo(60, 196); c.stroke(); }), .6), 0, 3.72, 0); tampa.rotation.x = -Math.PI / 2; if (rola) { q.rotation.x = Math.PI / 2; q.position.set(0, 1.7, -1.85); } return q;
}
/** Gorila cinza da obra, com os braços para o alto. */
export function gorilaDaObra(k, g) {
  const pelo = cor("#66729a", .6), claro = cor("#b9c3de", .5), preto = cor("#1c2036", .3), branco = cor("#ffffff", .2), b = (m, r, x, y, z, sx = 1, sy = 1, sz = 1) => { const e = k.por(g, esfera(r, 30), m, x, y, z); e.scale.set(sx, sy, sz); return e; }; b(pelo, 3.1, 0, 3.9, 0, 1.14, 1.06, .88); b(claro, 2.2, 0, 3.3, 1.3, 1, .98, .74);
  [-1, 1].forEach((l) => {
    b(pelo, 1.6, l * 2.1, 1.3, .6, 1.08, .82, 1.24); b(claro, 1, l * 2.5, .55, 2.1, 1.05, .56, 1.3); b(claro, 1.5, l * 1.25, 5.6, 1.5, 1, .72, .62); b(pelo, 1.6, l * 3, 6.2, 0); k.por(g, new T.TubeGeometry(new T.CatmullRomCurve3([[l * 2.9, 6.2, 0], [l * 4.7, 6.9, .3], [l * 5, 8.7, .6], [l * 4.4, 10.2, .8]].map((q) => new T.Vector3(...q))), 30, 1.08, 18), pelo, 0, 0, 0); b(claro, 1.36, l * 4.3, 10.9, .9, 1, 1, .94); [0, 1, 2].forEach((i) => b(pelo, .42, l * 4.3 - .8 + i * .8, 11.1, 2, 1, 1.3, .7));
    b(pelo, .6, l * 2.05, 8.4, .2); b(claro, .34, l * 2.15, 8.4, .56); b(claro, .92, l * .74, 8.95, 1.5, 1, 1, .6); b(branco, .5, l * .7, 8.95, 2, 1, 1.1, .5); b(preto, .25, l * .6, 8.9, 2.26, 1, 1.1, .5); const s = k.caixa(g, 1.15, .32, .4, preto, l * .78, 9.5, 2.04, null, .14); s.rotation.z = l * .3;
  });
  b(pelo, 2, 0, 8.5, .3, 1.02, 1, .94); b(pelo, .9, 0, 10.2, 0, .9, .8, .9); b(claro, 1.5, 0, 7.55, 1.5, 1.1, .8, .84); b(preto, .9, 0, 7.3, 2.4, 1, .48, .5); k.caixa(g, 1.1, .24, .3, branco, 0, 7.42, 2.68, null, .06); [-.28, .28].forEach((x) => b(preto, .15, x, 8.2, 2.62, 1, .8, .5));
}
/** Marreta amarela em pé, apoiada na cabeça. */
export const marreta = (k, g) => { const m = cor("#ffc928", .28), e = cor("#fff0a8", .24); k.caixa(g, 4, 2.3, 2.3, m, 0, 0, 0, null, .2); [-1.9, 1.9].forEach((x) => k.caixa(g, .5, 2.6, 2.6, e, x, -.0, 0, null, .16)); k.tubo(g, .42, 5.2, cor("#b0642a", .6), 0, 2.2, 0, null, .48, .08); k.tubo(g, .56, .9, cor("#e8386a", .5), 0, 6.5, 0, null, .56, .14); };
/** Papagaio no poleiro, dentro de uma gaiola dourada. */
export function gaiola(k, g) {
  const ouro = cor("#ffcf4a", .24, { metalness: .5 }), verde = cor("#35c04a", .5), b = (m, r, x, y, z, sx = 1, sy = 1, sz = 1) => { const e = k.por(g, esfera(r, 24), m, x, y, z); e.scale.set(sx, sy, sz); }; k.tubo(g, 2.1, .4, ouro, 0, 0, 0, null, 2.2, .1); [1.9, 3.8].forEach((y) => { const a = k.por(g, new T.TorusGeometry(2, .1, 10, 44), ouro, 0, y, 0); a.rotation.x = Math.PI / 2; });
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, x = Math.cos(a), z = Math.sin(a); k.por(g, new T.TubeGeometry(new T.CatmullRomCurve3([[2 * x, .3, 2 * z], [2 * x, 3.8, 2 * z], [1.5 * x, 5.2, 1.5 * z], [0, 5.9, 0]].map((q) => new T.Vector3(...q))), 18, .075, 8), ouro, 0, 0, 0); } const argola = k.por(g, new T.TorusGeometry(.42, .11, 10, 26), ouro, 0, 6.3, 0); argola.castShadow = true;
  k.tubo(g, .12, 3.6, ouro, -1.8, 1.5, 0).rotation.z = -Math.PI / 2; b(verde, 1, 0, 2.6, 0, .86, 1.16, .8); b(cor("#ff4a3a", .5), .74, .1, 3.9, .1); b(cor("#ffffff", .3), .3, .36, 4, .58, 1, 1, .5); b(cor("#1c2036", .3), .14, .42, 4, .74); b(cor("#ffcf3a", .4), .36, .78, 3.76, .3, 1.1, .8, .7); b(cor("#2f6ae8", .5), .7, -.5, 2.4, .5, .5, 1.1, .6); const c = k.caixa(g, .6, 1.7, .3, cor("#2f6ae8", .5), -.5, .6, -.2, null, .12); c.rotation.z = -.3;
}

// ---------- Tênis ----------

/** Rede de tênis, com a fita branca em cima. w: a largura. */
export function redeDeTenis(k, g, w = 12, h = 3.6) {
  const fio = k.liso("#173b34", .7), fita = k.plastico("#fffaf0", .5); [-1, 1].forEach((l) => { k.tubo(g, .26, h + .2, k.metal("#e3e6ea", .28), l * w / 2, 0, 0); k.por(g, esfera(.34, 18), k.plastico("#e3a62e", .36), l * w / 2, h + .3, 0); });
  const n = Math.round(w / .8); k.repetir(g, k.gCaixa(.1, h - .4, .08, .01), fio, Array.from({ length: n - 1 }, (_, i) => [-w / 2 + (i + 1) * w / n, .1, 0])); k.repetir(g, k.gCaixa(w, .1, .08, .01), fio, [0, 1, 2, 3].map((i) => [0, .2 + i * .78, 0])); k.caixa(g, w, .56, .2, fita, 0, h - .5, 0, null, .08); k.caixa(g, .5, h - .4, .18, fita, 0, 0, .02, null, .04);
}
/** Raquete de madeira de 1972, em pé. */
export function raqueteDeMadeira(k, g, pau = "#c98a4a") {
  const m = k.plastico(pau, .3, .05), corda = k.liso("#fff6e0", .6), aro = k.por(g, new T.TorusGeometry(2.3, .26, 16, 48), m, 0, 8.3, 0); aro.scale.set(.82, 1.08, 1); aro.castShadow = true;
  k.repetir(g, k.gCaixa(.12, 4.6, .06, .01), corda, [-1.1, 0, 1.1].map((x) => [x, 6 + Math.abs(x) * .28, 0, 0, 0, 0, 1 - Math.abs(x) * .17])); k.repetir(g, k.gCaixa(3.6, .12, .06, .01), corda, [-1.5, -.5, .5, 1.5].map((y) => [0, 8.3 + y, .02, 0, 0, 0, 1 - Math.abs(y) * .16]));
  [-1, 1].forEach((l) => { const b = k.caixa(g, .4, 2.3, .42, m, l * .62, 4.2, 0, null, .12); b.rotation.z = -l * .42; }); k.caixa(g, .6, 2.2, .46, m, 0, 2.6, 0, null, .14); k.caixa(g, .74, 2.9, .6, k.plastico("#7a2f1c", .7, .1), 0, 0, 0, null, .2); k.repetir(g, k.gCaixa(.78, .07, .64, .02), k.liso("#4a1a0e", .8), [0, 1, 2, 3, 4, 5].map((i) => [0, .3 + i * .44, 0, 0, 0, .12]));
}
/** Jogador do Odyssey: um quadrado de luz. */
export const quadradoDeLuz = (k, g, t = 3.4) => { k.caixa(g, t, t, t, brilho(LUZ, .5, .3), 0, 0, 0, null, .2); };

// ---------- Pinball Challenge ----------

/** Pino de bater da mesa de pinball: o chapéu acende quando a bola encosta. */
export function pinoDeBater(k, g, c = "#ff4a5e", t = 1) {
  const claro = cor("#fff6e2", .3), ferro = cor("#d5dbe6", .22, { metalness: .6 }), topo = textura(512, 512, (x) => { liso(x, 512, 512, c); x.translate(256, 256); x.fillStyle = "#fff6e2"; x.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU - TAU / 4, r = i % 2 ? 96 : 214; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.fill(); x.fillStyle = c; x.beginPath(); x.arc(0, 0, 74, 0, TAU); x.fill(); x.fillStyle = "#ffe14a"; x.beginPath(); x.arc(0, 0, 44, 0, TAU); x.fill(); });
  const e = grupo(g); e.scale.setScalar(t); k.tubo(e, 2.3, .4, cor("#2a1a5e", .4), 0, 0, 0, null, 2.4, .1); k.tubo(e, 1.35, 2.1, claro, 0, .3, 0, null, 1.6, .1); k.tubo(e, 2.05, .26, ferro, 0, .95, 0, null, 2.05, .1); k.tubo(e, 1.95, .3, brilho("#ffe14a", .7, .3), 0, 2.2, 0, null, 1.8, .1);
  k.por(e, torno([[0, 0], [2.35, 0], [2.5, .16], [2.42, .44], [1.9, .8], [1.1, 1.02], [.9, 1.05]], 48), brilho(c, .34, .24), 0, 2.45, 0); const d = k.por(e, new T.CircleGeometry(1.86, 40), new T.MeshStandardMaterial({ map: topo, roughness: .26, emissive: "#ffffff", emissiveMap: topo, emissiveIntensity: .3 }), 0, 3.52, .02); d.rotation.x = -Math.PI / 2;
}
/** Palheta da mesa de pinball, com a borracha em volta. lado: 1 aponta para a direita. */
export function palheta(k, g, c = "#ff4a5e", lado = 1) {
  const fora = (r, q) => { const s = new Shape(), x = 5.4 * lado, d = Math.asin((r - q) / 5.4); if (lado > 0) { s.absarc(0, 0, r, Math.PI / 2 - d, -Math.PI / 2 + d, false); s.absarc(x, 0, q, -Math.PI / 2 + d, Math.PI / 2 - d, false); } else { s.absarc(x, 0, q, Math.PI / 2 + d, -Math.PI / 2 - d, false); s.absarc(0, 0, r, -Math.PI / 2 - d, Math.PI / 2 + d, false); } s.closePath(); return s; };
  k.laje(g, fora(1.12, .7), 1, cor("#fffaf0", .28), 0, .3, 0, null, .16, 4); k.laje(g, fora(1.34, .9), .5, cor(c, .42), 0, .52, 0, null, .16, 4); k.tubo(g, .5, .3, cor("#d5dbe6", .22, { metalness: .6 }), 0, 1.3, 0, null, .5, .08);
}
/** Bola de aço, com o brilho das luzes da mesa. */
export const bolaDeAco = (k, g, r = 1.5) => { const t = textura(512, 256, (c) => { const d = c.createLinearGradient(0, 0, 0, 256); [[0, "#ffffff"], [.3, "#dfe6f4"], [.47, "#9aa6c6"], [.53, "#3a3270"], [.72, "#7a5ab0"], [1, "#2a1c52"]].forEach(([p, q]) => d.addColorStop(p, q)); c.fillStyle = d; c.fillRect(0, 0, 512, 256); }); return k.por(g, esfera(r, 40), cor("#ffffff", .1, { map: t, metalness: .25 }), 0, r, 0); };
/** Parede de tijolos de luz. linhas: uma cor por fila, de cima para baixo. faltam: os que já caíram, em "fila,coluna". */
export function paredeDeTijolos(k, g, linhas, n = 7, faltam = [], { w = 2.5, h = 1.15, d = 1.2 } = {}) { linhas.forEach((c, j) => { const m = brilho(c, .34, .32); for (let i = 0; i < n; i++) if (!faltam.includes(`${j},${i}`)) k.caixa(g, w - .16, h - .14, d, m, (i - (n - 1) / 2) * w, (linhas.length - 1 - j) * h, 0, null, .14); }); }

// ---------- Mine Storm ----------

/** Risco de luz entre dois pontos, com a ponta mais brilhante. */
const risco = (k, g, a, b, r, m) => { const p = new T.Vector3(...a), q = new T.Vector3(...b), t = k.por(g, new T.CylinderGeometry(r, r, p.distanceTo(q), 10), m, 0, 0, 0); t.position.copy(p).add(q).multiplyScalar(.5); t.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.sub(p).normalize()); };
/** Desenho em pé, feito de riscos de luz: o mesmo contorno na frente e atrás, com as pontas ligadas. contorno: [x, y]. ligar: de quantas em quantas pontas. */
export function aramado(k, g, contorno, { c = "#dff0ff", luz = "#4aa8ff", fundo = .9, r = .13, ligar = 1, y = 0 } = {}) {
  const m = brilho(c, .9, .3), fraco = brilho(luz, .8, .3), n = contorno.length; contorno.forEach(([a, b], i) => { const [d, e] = contorno[(i + 1) % n]; risco(k, g, [a, b + y, fundo / 2], [d, e + y, fundo / 2], r, m); risco(k, g, [a, b + y, -fundo / 2], [d, e + y, -fundo / 2], r * .8, fraco); if (i % ligar === 0) risco(k, g, [a, b + y, fundo / 2], [a, b + y, -fundo / 2], r * .7, fraco); k.por(g, esfera(r * 1.7, 12), m, a, b + y, fundo / 2); });
}
const pontas = (n, r, dentro, giro = 0) => Array.from({ length: n * 2 }, (_, i) => { const a = i / n / 2 * TAU + giro, q = i % 2 ? r * dentro : r; return [Math.cos(a) * q, Math.sin(a) * q]; });
/** Mina do espaço, só no contorno. tipo: 0 tem quatro pontas; 1, uma cruz no meio; 2, seis pontas. */
export function minaDeLuz(k, g, tipo = 0, r = 2.2, luz = "#4aa8ff") { aramado(k, g, tipo === 2 ? pontas(6, r, .54, .26) : pontas(4, r, .42, tipo ? .785 : 0), { luz, fundo: r * .4, r: r * .06, y: r }); if (tipo === 1) { const m = brilho("#dff0ff", .9, .3); risco(k, g, [-r * .34, r, 0], [r * .34, r, 0], r * .06, m); risco(k, g, [0, r * .66, 0], [0, r * 1.34, 0], r * .06, m); } }
/** A nave do jogo: uma seta de luz, com a chama atrás. */
export function naveDeLuz(k, g, t = 1, luz = "#ffcf3a") { aramado(k, g, [[0, 3 * t], [1.9 * t, -2.4 * t], [0, -1.1 * t], [-1.9 * t, -2.4 * t]], { luz, fundo: .9 * t, r: .14 * t }); const m = brilho("#ff8a3a", .9, .3); risco(k, g, [-.8 * t, -1.9 * t, 0], [0, -3.7 * t, 0], .11 * t, m); risco(k, g, [.8 * t, -1.9 * t, 0], [0, -3.7 * t, 0], .11 * t, m); }

// ---------- Centipede ----------

/** Centopeia: gomos redondos com perninhas. pontos: o centro de cada gomo, com a cabeça primeiro. vira: o giro da cabeça. */
export function centopeia(k, g, pontos, { r = 1.6, cores = ["#62d84a", "#35ac3c"], pe = "#ff7a2a", vira = 0 } = {}) {
  const corpo = cores.map((c) => cor(c, .26)), perna = cor(pe, .3), branco = cor("#ffffff", .18), preto = cor("#15121f", .22), verm = cor("#ff3d5a", .25);
  [...pontos].reverse().forEach(([x, y, z], j) => {
    const i = pontos.length - 1 - j, q = grupo(g, x, y, z, i ? 0 : vira), R1 = i ? r * (1 - Math.max(0, i - pontos.length + 3) * .12) : r * 1.2; k.por(q, esfera(R1, 36), corpo[i % 2], 0, 0, 0); if (i) { const b = k.por(q, esfera(R1 * .3, 16), cor("#ffe27a", .3), 0, R1 * .34, R1 * .86); b.scale.z = .4; }
    (i ? [-.5, .5] : []).forEach((a) => { k.cabo(q, [[a * R1, -R1 * .7, R1 * .5], [a * R1 * 1.1, -R1 * 1.14, R1 * .9], [a * R1 * 1.2, -R1 * 1.5, R1 * .82]], R1 * .1, perna); const p = k.por(q, esfera(R1 * .24, 16), perna, a * R1 * 1.2, -R1 * 1.52, R1 * .94); p.scale.set(1, .7, 1.4); });
    if (i) return; [-.42, .42].forEach((a) => { const o = k.por(q, esfera(R1 * .36, 22), branco, a * R1, R1 * .3, R1 * .78); o.scale.z = .6; const p = k.por(q, esfera(R1 * .19, 18), preto, a * R1 * .96, R1 * .26, R1 * 1); p.scale.z = .5; k.cabo(q, [[a * R1 * .8, R1 * .8, 0], [a * R1 * 1.1, R1 * 1.34, .05], [a * R1 * 1.9, R1 * 1.6, .1]], R1 * .075, preto); k.por(q, esfera(R1 * .17, 16), verm, a * R1 * 1.96, R1 * 1.62, .1); }); k.cabo(q, [[-R1 * .36, -R1 * .22, R1 * .95], [0, -R1 * .42, R1 * .96], [R1 * .36, -R1 * .22, R1 * .95]], R1 * .06, preto);
  });
}
/** Aranha de patas compridas. */
export function aranha(k, g, c = "#b04aff", r = 1.5) {
  const m = cor(c, .28), pata = cor("#ffd23f", .32), branco = cor("#ffffff", .18), preto = cor("#15121f", .22), y = r * 1.5; k.por(g, esfera(r, 30), m, 0, y, 0).scale.set(1.1, .92, .96);
  [-1, 1].forEach((l) => [[-.5, 1.5, .1], [0, 1.9, .5], [.5, 2.1, 1], [.8, 1.7, 1.5]].forEach(([b, a, z]) => k.cabo(g, [[l * r * .7, y + b * .2 * r, z * r * .3], [l * r * (1.1 + a * .35), y + r * (1.2 - z * .3), z * r * .6], [l * r * (1.3 + a * .55), y + r * .2, z * r * .9], [l * r * (1.2 + a * .7), r * .08, z * r * 1.1]], r * .11, pata)));
  [-.4, .4].forEach((a) => { const o = k.por(g, esfera(r * .34, 20), branco, a * r, y + r * .2, r * .8); o.scale.z = .6; const p = k.por(g, esfera(r * .17, 16), preto, a * r * .9, y + r * .14, r * 1); p.scale.z = .5; }); k.cabo(g, [[-r * .3, y - r * .36, r * .84], [0, y - r * .24, r * .92], [r * .3, y - r * .36, r * .84]], r * .06, preto);
}
/** O atirador do jogador: uma bala branca de olhos vermelhos. */
export function atirador(k, g, t = 1) {
  const q = grupo(g, 0, 0, 0, 0, t), branco = cor("#f4f0ff", .24), roxo = cor("#8a5af0", .3), verm = brilho("#ff3d5a", .5, .3); k.por(q, torno([[0, 0], [1.5, 0], [1.66, .2], [1.5, .9], [1.1, 1.2]], 36), roxo); k.por(q, torno([[1.1, 1.1], [1.16, 2.1], [.86, 3.2], [.46, 3.9], [.4, 4.5], [0, 4.56]], 36), branco); k.tubo(q, .52, .36, roxo, 0, 4.2, 0, null, .52, .08); [-.5, .5].forEach((x) => { const o = k.por(q, esfera(.32, 18), verm, x, 2.1, .94); o.scale.z = .6; });
}
/** Jardim à noite, com a sombra de cogumelos e capim. Repete a cada w. */
export const jardimNoturno = (g, w, base, e = 1) => {
  const d = g.createLinearGradient(0, 0, 0, base); [[0, "#1b1150"], [.55, "#5b2392"], [1, "#d0559c"]].forEach(([p, c]) => d.addColorStop(p, c)); g.fillStyle = d; g.fillRect(0, 0, w, base); for (let i = 0; i < 40; i++) { g.fillStyle = "#ffffffcc"; g.beginPath(); g.arc(acaso(i + 3) * w, acaso(i + 90) * base * .6, (.5 + acaso(i + 40)) * e, 0, 7); g.fill(); }
  const cogu = (x, a, l, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - l * .17, base + 5); g.lineTo(x - l * .11, base - a * .55); g.lineTo(x + l * .11, base - a * .55); g.lineTo(x + l * .17, base + 5); g.fill(); g.beginPath(); g.ellipse(x, base - a * .5, l / 2, a * .5, 0, Math.PI, 0); g.fill(); }, capim = (c, n, alt, s) => { g.fillStyle = c; for (let i = 0; i < n; i++) { const x = (i + .5) * w / n, q = (acaso(i + s) - .5) * 12 * e, a = alt * e * (.6 + acaso(i * 3 + s) * .6); g.beginPath(); g.moveTo(x - 4 * e, base + 5); g.quadraticCurveTo(x - 2 * e, base - a * .5, x + q, base - a); g.quadraticCurveTo(x + 3 * e, base - a * .4, x + 4 * e, base + 5); g.fill(); } };
  [[.16, 92, 84], [.5, 70, 66], [.84, 104, 92]].forEach(([x, a, l]) => cogu(x * w, a * e, l * e, "#8a3aa8")); capim("#6a2a94", Math.round(w / e / 9), 34, 5); [[.32, 54, 54], [.67, 46, 46]].forEach(([x, a, l]) => cogu(x * w, a * e, l * e, "#4b1f80")); capim("#36166a", Math.round(w / e / 8), 20, 31);
};

export const PISOS = {
  canteiro: () => ({ tampo: { map: textura(1024, 536, (c) => {
    liso(c, 1024, 536, "#3f9c62"); for (let i = 0; i < 1500; i++) { const x = acaso(i) * 1024, y = acaso(i + 3000) * 536, a = 10 + acaso(i + 6000) * 15; c.strokeStyle = ["#5cb878", "#2f8350", "#79cc86"][i % 3]; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (acaso(i + 9000) - .5) * 13, y - a); c.stroke(); }
    for (let i = 0; i < 46; i++) { const x = acaso(i + 50) * 1024, y = 60 + acaso(i + 150) * 460, q = ["#ffe27a", "#ff9ad0", "#ffffff"][i % 3]; for (let j = 0; j < 5; j++) { c.fillStyle = q; c.beginPath(); c.arc(x + Math.cos(j * 1.257) * 8, y + Math.sin(j * 1.257) * 6, 5.6, 0, TAU); c.fill(); } c.fillStyle = "#ff8a3a"; c.beginPath(); c.arc(x, y, 4.4, 0, TAU); c.fill(); }
  }), w: 40, h: 21 }, frente: { map: textura(256, 256, (c) => { ["#8a4f6a", "#743f5c", "#5f314e", "#4b2540"].forEach((q, i) => { c.fillStyle = q; c.beginPath(); c.moveTo(0, i * 60); for (let x = 0; x <= 256; x += 16) c.lineTo(x, i * 60 + Math.sin(x / 256 * TAU * 2 + i * 2) * 8); c.lineTo(256, 256); c.lineTo(0, 256); c.fill(); }); c.fillStyle = "#3f9c62"; c.fillRect(0, 0, 256, 12); for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(i * 16, 8); c.lineTo(i * 16 + 8, 26 + (i % 3) * 9); c.lineTo(i * 16 + 16, 8); c.fill(); } for (let i = 0; i < 12; i++) { c.fillStyle = "#c98aa4"; c.beginPath(); c.ellipse(16 + (i * 67) % 232, 64 + (i * 43) % 176, 8 + i % 4 * 2, 6, 0, 0, TAU); c.fill(); } }), w: 12, h: 6 } }),
  vetor: () => ({ tampo: { map: textura(1024, 536, (c) => { liso(c, 1024, 536, "#0c1c58"); for (let p = 0; p < 2; p++) { c.strokeStyle = p ? "#8fd0ff" : "#2a5ad0"; c.lineWidth = p ? 4 : 13; for (let i = 0; i <= 12; i++) { c.beginPath(); c.moveTo(i * 85.3, 0); c.lineTo(i * 85.3, 536); c.stroke(); } for (let j = 0; j <= 6; j++) { c.beginPath(); c.moveTo(0, j * 85 + 12); c.lineTo(1024, j * 85 + 12); c.stroke(); } } }), w: 40, h: 21, brilho: .8 }, frente: { map: textura(256, 256, (c) => { ["#f0c93a", "#e0443a", "#1d3fa8", "#122a78", "#0a1848"].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, [0, 30, 52, 110, 170][i], 256, 256); }); }), w: 8, h: 5 } }),
  pinball: () => ({ tampo: { map: textura(1024, 536, (c) => {
    liso(c, 1024, 536, "#2c1f78"); const volta = (x, y, r, q, l) => { c.strokeStyle = q; c.lineWidth = l; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }; [[250, 560, 330], [800, 560, 300]].forEach(([x, y, r]) => ["#ff5a7a", "#ff9a3c", "#ffe14a", "#3ad6c0"].forEach((q, i) => volta(x, y, r - i * 24, q, 15)));
    const luz = (x, y, r, q) => { c.fillStyle = "#170f45"; c.beginPath(); c.arc(x, y, r + 7, 0, TAU); c.fill(); c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.arc(x - r * .3, y - r * .3, r * .34, 0, TAU); c.fill(); }; for (let i = 0; i < 9; i++) luz(66 + i * 112, 40 + (i % 2) * 44, 17, ["#ffe14a", "#ff5a7a", "#3ad6c0"][i % 3]); [[460, 300], [524, 250], [588, 300], [524, 350]].forEach(([x, y], i) => luz(x, y, 24, ["#ff9a3c", "#ffe14a", "#3ad6c0", "#ff5a7a"][i]));
    c.fillStyle = "#ffe14a"; [[380, 470], [668, 470]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x, y - 40); c.lineTo(x + 30, y + 22); c.lineTo(x, y + 6); c.lineTo(x - 30, y + 22); c.fill(); });
  }), w: 40, h: 21, brilho: .7 }, frente: { map: textura(256, 256, (c) => { ["#ffe14a", "#ff9a3c", "#ff5a7a", "#8a2f9a", "#2c1f78"].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, i * 26, 256, 256); }); c.fillStyle = "#170f45"; c.fillRect(0, 148, 256, 120); for (let i = 0; i < 4; i++) { c.fillStyle = "#fff3b0"; c.beginPath(); c.arc(32 + i * 64, 186, 12, 0, TAU); c.fill(); } }), w: 8, h: 5 } }),
  obra: () => ({ tampo: { map: textura(1024, 536, (c) => { liso(c, 1024, 536, "#d8305e"); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? "#e23c6a" : "#cb2a56"; c.fillRect(0, i * 90, 1024, 84); c.fillStyle = "#8a1636"; c.fillRect(0, i * 90 + 84, 1024, 6); for (let j = 0; j < 17; j++) { c.fillStyle = "#8a1636"; c.beginPath(); c.arc(j * 62 + 24, i * 90 + 20, 7, 0, 7); c.fill(); c.fillStyle = "#ff9ab4"; c.beginPath(); c.arc(j * 62 + 22, i * 90 + 17, 5, 0, 7); c.fill(); } } }), w: 40, h: 21 }, frente: { map: textura(256, 256, (c) => { liso(c, 256, 256, "#1a0a22"); c.fillStyle = "#ff8aa8"; c.fillRect(0, 0, 256, 26); c.strokeStyle = "#e8386a"; c.lineWidth = 26; c.beginPath(); c.moveTo(-8, 190); c.lineTo(128, 26); c.lineTo(264, 190); c.stroke(); c.fillStyle = "#e8386a"; c.fillRect(0, 168, 256, 34); c.fillStyle = "#8a1636"; c.fillRect(0, 202, 256, 54); }), w: 5, h: 5 } }),
  cratera: () => ({ tampo: { map: textura(1024, 536, (c) => {
    liso(c, 1024, 536, "#b8743c"); for (let i = 0; i < 420; i++) { c.fillStyle = i % 2 ? "#a5642f" : "#c98850"; c.beginPath(); c.ellipse(acaso(i) * 1024, acaso(i + 500) * 536, 3 + acaso(i + 900) * 9, 2 + acaso(i + 900) * 5, 0, 0, TAU); c.fill(); }
    [[130, 400, 74], [420, 486, 50], [640, 150, 60], [820, 430, 84], [330, 120, 46], [960, 200, 50], [560, 330, 40]].forEach(([x, y, r]) => { c.fillStyle = "#dba068"; c.beginPath(); c.ellipse(x, y, r * 1.16, r * .74, 0, 0, TAU); c.fill(); c.fillStyle = "#74401c"; c.beginPath(); c.ellipse(x, y, r, r * .6, 0, 0, TAU); c.fill(); c.fillStyle = "#97592a"; c.beginPath(); c.ellipse(x + r * .1, y + r * .13, r * .82, r * .44, 0, 0, TAU); c.fill(); });
  }), w: 40, h: 21 }, frente: { map: textura(256, 256, (c) => { ["#9a5a2a", "#7f461e", "#693716", "#552b10"].forEach((q, i) => { c.fillStyle = q; c.beginPath(); c.moveTo(0, i * 52); for (let x = 0; x <= 256; x += 16) c.lineTo(x, i * 52 + Math.sin(x / 256 * TAU * 2 + i * 2) * 9); c.lineTo(256, 256); c.lineTo(0, 256); c.fill(); }); }), w: 12, h: 6 } }),
  labirinto: () => ({ tampo: { map: textura(1024, 536, (c) => { liso(c, 1024, 536, "#170f2c"); c.strokeStyle = "#3a2a78"; c.lineWidth = 7; for (let i = 0; i <= 12; i++) { c.beginPath(); c.moveTo(i * 86, 0); c.lineTo(i * 86, 536); c.stroke(); } for (let j = 0; j <= 6; j++) { c.beginPath(); c.moveTo(0, j * 86 + 10); c.lineTo(1024, j * 86 + 10); c.stroke(); } }), w: 40, h: 21, brilho: .45 }, frente: { map: textura(64, 256, (c) => ["#8a5af0", "#5a34c0", "#3a1f8a", "#241260", "#170f2c"].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, i * 34, 64, 90); })), w: 8, h: 5 } }),
  tenis: () => ({ tampo: { map: textura(1024, 536, (c) => { liso(c, 1024, 536, "#b8481a"); c.fillStyle = "#c2521f"; for (let i = 0; i < 9; i += 2) c.fillRect(i * 114, 0, 114, 536); c.fillStyle = "#fff8e8"; c.fillRect(0, 462, 1024, 17); c.fillRect(0, 120, 1024, 12); c.fillRect(498, 120, 14, 350); }), w: 40, h: 21, brilho: .96 }, frente: { map: textura(64, 256, (c) => { ["#e07a48", "#a8472a", "#7a2f1c"].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, [0, 30, 120][i], 64, 256); }); c.fillStyle = "#8f3a22"; [[10, 60], [40, 90], [22, 150], [50, 190]].forEach(([x, y]) => c.fillRect(x, y, 12, 8)); }), w: 8, h: 5 } }),
  quadra: () => ({ tampo: { map: textura(1024, 536, (c) => { liso(c, 1024, 536, "#16151a"); c.fillStyle = "#fffdf0"; for (let i = 0; i < 16; i++) c.fillRect(498, i * 34 + 4, 20, 20); c.fillRect(0, 500, 1024, 16); }), w: 40, h: 21, brilho: .5 }, frente: { map: textura(64, 256, (c) => ["#7a2f12", "#c8481a", "#f0932b", "#ffc94a", "#f6e3b8"].forEach((q, i) => { c.fillStyle = q; c.fillRect(0, i * 38, 64, 70); })), w: 8, h: 5 } }),
};
