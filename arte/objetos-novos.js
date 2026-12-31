// Objetos dos jogos que entraram depois. Mesmo formato do objetos.js: base em y = 0, k é o kit de peças.
import { T, textura, acaso } from "./base.js";
import { curvas, Shape } from "../pecas.js";
import { cor, conversivel, emPe, esfera, grama, grupo, liso, pedrinhas, pintura, roda, terra, torno } from "./objetos.js";

const TAU = Math.PI * 2;
const brilho = (c, forca = 1, r = .3) => cor(c, r, { emissive: c, emissiveIntensity: forca });
const capsula = (k, g, r, comp, m, x, y, z, rx = 0, rz = 0) => { const c = k.por(g, new T.CapsuleGeometry(r, comp, 6, 18), m, x, y, z); c.rotation.set(rx, 0, rz); return c; };
/** Forma vista de frente, em pé, com a base onde a forma começar. */
const chapa = (k, g, forma, esp, m, x = 0, y = 0, z = 0, quina = .06) => emPe(k.laje(g, forma, esp, m, 0, 0, 0, null, quina, 3), y, z - esp / 2).translateX(x);

// ---------- Alex Kidd ----------

/** Mão gigante do jogo de pedra, papel e tesoura, com o punho colorido. */
export function mao(k, g, tipo, punho = "#e5352b", pele = "#f6c49a") {
  const m = cor(pele, .55), s = cor("#d98a5a", .6), p = cor(punho, .4); k.tubo(g, 1.15, 2.6, m, 0, 0, 0, null, 1.05, .2); k.tubo(g, 1.55, 1.3, p, 0, .5, 0, null, 1.55, .3); k.tubo(g, 1.62, .3, cor("#fff6dc", .5), 0, .95, 0, null, 1.62, .1);
  const palma = k.caixa(g, 3.1, 2.9, 1.7, m, 0, 2.5, 0, null, .66), dedo = (x, y, comp, rz = 0) => capsula(k, g, .46, comp, m, x, y, .1, 0, rz);
  if (tipo === "papel") { [[-1.14, 6.1, 1.5, .1], [-.38, 6.5, 1.9, .03], [.4, 6.4, 1.8, -.04], [1.14, 6, 1.3, -.12]].forEach((d) => dedo(...d)); capsula(k, g, .5, 1.3, m, -2, 4.2, .2, 0, .85); return; }
  const fechado = tipo === "pedra" ? [-1.14, -.38, .38, 1.14] : [.4, 1.14]; fechado.forEach((x) => { capsula(k, g, .5, .7, m, x, 4.6, .82, .5); capsula(k, g, .46, .5, m, x, 3.9, 1.12, .1); }); capsula(k, g, .5, 1.3, m, tipo === "pedra" ? -.5 : .2, 3.3, 1.2, 0, 1.25); k.caixa(g, 2.4, .1, .1, s, 0, 2.7, .86, null, .04);
  if (tipo === "tesoura") { dedo(-1.3, 6.3, 2.2, .24); dedo(-.3, 6.6, 2.3, -.1); }
}
export function blocoEstrela(k, g, l = 2.8) {
  const lado = textura(256, 256, (c) => { liso(c, 256, 256, "#7a3d10"); c.fillStyle = "#e08a2e"; c.fillRect(10, 10, 236, 236); c.fillStyle = "#ffc25e"; c.fillRect(10, 10, 236, 18); c.fillRect(10, 10, 18, 236); c.fillStyle = "#a8580f"; c.fillRect(10, 228, 236, 18); c.fillRect(228, 10, 18, 236); [["#8a4a10", 6], ["#fff6c8", 0]].forEach(([f, d]) => { c.fillStyle = f; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? 34 : 80; c.lineTo(130 + d + Math.cos(a) * r, 136 + d + Math.sin(a) * r); } c.fill(); }); });
  k.por(g, new T.BoxGeometry(l, l, l), pintura(lado, .45), 0, l / 2, 0);
}
/** Bolinho de arroz com a folha de alga. */
export function bolinhoDeArroz(k, g) {
  const f = curvas([-1.9, .5], [-1.7, 0, -1.2, 0, -.9, 0], [-.3, 0, .3, 0, .9, 0], [1.2, 0, 1.7, 0, 1.9, .5], [2, .9, 1, 2.8, .6, 3.2], [.3, 3.55, -.3, 3.55, -.6, 3.2], [-1, 2.8, -2, .9, -1.9, .5]);
  chapa(k, g, f, 1.5, cor("#fffaf0", .85), 0, 0, 0, .38); k.caixa(g, 1.7, 1.75, 1.66, cor("#1f3a2c", .8), 0, -.02, 0, null, .12); [-.42, .42].forEach((x) => { const o = k.por(g, esfera(.15, 12), cor("#17131a", .3), x, 2.15, .74); o.scale.z = .5; });
}
/** Motinho vermelha, vista de lado. A frente aponta para +z. */
export function motinho(k, g, c = "#e5352b") {
  const m = cor(c, .16, { metalness: .15 }), claro = cor("#fff3d2", .4), aco = cor("#d6dbe4", .2, { metalness: .8 }), preto = cor("#1a1a20", .6); [-2.3, 2.3].forEach((z) => roda(k, g, 0, 1, z, 1, .6)); k.perfil(g, [[-2.9, 1.7], [-1, 1.1], [1.2, 1.1], [2, 2.6], [1.3, 3], [.5, 2.1], [-1.4, 2.2], [-3.2, 2.5]], 1.5, m, 0, 0, 0, null, .24);
  k.caixa(g, 1.3, .5, 2.3, preto, 0, 2.15, -1.6, null, .22); k.caixa(g, 1.56, .24, 2.6, claro, 0, 1.55, -.9, null, .1); const f = k.caixa(g, .5, 2.6, .5, aco, 0, .9, 2.1, null, .14); f.rotation.x = -.24; k.caixa(g, .84, .3, 1.7, m, 0, 1.96, 2.3, null, .14); const gu = k.tubo(g, .12, 2.8, preto, 1.4, 3.5, 1.4); gu.rotation.z = Math.PI / 2; [-1.4, 1].forEach((x) => { const e = k.tubo(g, .19, .5, cor("#fff3d2", .5), x + .45, 3.5, 1.4); e.rotation.z = Math.PI / 2; });
  const v = k.caixa(g, 1.5, 1.2, .1, cor("#bfe6f7", .05), 0, 3.05, 1.9, null, .1); v.rotation.x = -.42; emPe(k.tubo(g, .42, .3, brilho("#fff0b0", .8), 0, 0, 0), 2.62, 2.3); [-.5].forEach(() => { const e = k.tubo(g, .2, 3, aco, .9, 1, .4); e.rotation.x = -Math.PI / 2; });
}

// ---------- NiGHTS ----------

/** Lua minguante, em pé. */
export function lua(k, g, c = "#ffe9a0", r = 2.4) {
  const s = new Shape(); s.absarc(0, r, r, .7, TAU - .7, false); s.absarc(r * .62, r, r * .73, TAU - 1.05, 1.05, true); s.closePath(); chapa(k, g, s, .7, brilho(c, .5, .4), 0, 0, 0, .16);
}
/** Chapéu de bobo da corte, com duas pontas caídas. */
export function chapeuDeBobo(k, g, c = "#8a3fe0", c2 = "#ff5fb4") {
  const ouro = cor("#ffc83a", .24, { metalness: .5, emissive: "#a85a00", emissiveIntensity: .3 }), ponta = (lado, x) => { const pontos = [[0, 1.6], [.9, 3.6], [2.1, 4.7], [3.3, 4.3], [3.9, 3]], curva = new T.CatmullRomCurve3(pontos.map(([a, b]) => new T.Vector3(a * lado, b, 0))), n = 26, geo = new T.TubeGeometry(curva, n, 1, 20), p = geo.attributes.position, v = new T.Vector3(), w = new T.Vector3(); for (let i = 0; i < p.count; i++) { const t = Math.floor(i / 21) / n; curva.getPointAt(t, v); w.fromBufferAttribute(p, i).sub(v).multiplyScalar(1.62 * (1 - t) ** .8 + .2).add(v); p.setXYZ(i, w.x, w.y, w.z); } geo.computeVertexNormals(); k.por(g, geo, cor(x, .5), 0, 0, 0); k.por(g, esfera(.52), ouro, 3.95 * lado, 2.6, 0); };
  ponta(-1, c); ponta(1, c2); k.tubo(g, 1.95, 1, ouro, 0, 0, 0, null, 1.8, .24); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, d = k.por(g, new T.ConeGeometry(.42, 1, 4), cor(i % 2 ? c : c2, .5), Math.sin(a) * 1.95, 0, Math.cos(a) * 1.95); d.rotation.set(Math.PI, a, 0); d.position.y = .1; }
}
/** Torre com relógio e telhado em ponta. */
export function torreDoRelogio(k, g, alt = 10, c = "#c9b4f0", telha = "#5a2fb0") {
  const m = cor(c, .8), s = cor("#9a80d0", .8), t = cor(telha, .5), luz = brilho("#ffd86a", 1.1), face = textura(256, 256, (q) => { liso(q, 256, 256, "#fff6dc"); q.fillStyle = "#3a1a78"; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; q.beginPath(); q.arc(128 + Math.sin(a) * 98, 128 - Math.cos(a) * 98, i % 3 ? 7 : 13, 0, 7); q.fill(); } q.strokeStyle = "#3a1a78"; q.lineCap = "round"; [[2.2, 56, 16], [.05, 82, 11]].forEach(([a, l, e]) => { q.lineWidth = e; q.beginPath(); q.moveTo(128, 128); q.lineTo(128 + Math.sin(a) * l, 128 - Math.cos(a) * l); q.stroke(); }); });
  k.caixa(g, 4.6, 1, 4.6, s, 0, 0, 0, null, .14); k.caixa(g, 3.6, alt, 3.6, m, 0, .6, 0, null, .12); [.3, .62].forEach((p) => k.caixa(g, 3.84, .3, 3.84, s, 0, alt * p, 0, null, .08)); [.16, .42].forEach((p) => [-.7, .7].forEach((x) => k.caixa(g, .56, 1.1, 3.72, luz, x, alt * p, 0, null, .24))); k.caixa(g, 4.4, 4, 4.4, m, 0, alt * .72, 0, null, .16); k.caixa(g, 4.8, .4, 4.8, s, 0, alt * .72 + 3.8, 0, null, .1);
  emPe(k.tubo(g, 1.72, .2, cor("#ffc83a", .3, { metalness: .5 }), 0, 0, 0), alt * .72 + 2, 2.14); k.por(g, new T.CircleGeometry(1.5, 40), brilhoDaFace(face), 0, alt * .72 + 2, 2.36); const r = k.por(g, new T.ConeGeometry(3.6, 4.6, 4), t, 0, alt * .72 + 6.4, 0); r.rotation.y = Math.PI / 4; k.por(g, esfera(.4), cor("#ffc83a", .24, { metalness: .5 }), 0, alt * .72 + 9, 0);
}
const brilhoDaFace = (map) => new T.MeshStandardMaterial({ map, roughness: .6, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: .35 });

// ---------- Crazy Taxi ----------

export function taxi(k, g) {
  // Amarelo mais escuro que o da tinta: a luz da cena clareia, e um tom vivo aqui sairia bege.
  conversivel(k, g, "#c8aa00"); g.traverse((m) => { if (m.material?.color?.getHexString() === "c8aa00") Object.assign(m.material, { metalness: 0, roughness: .34 }); }); const x = textura(512, 64, (c) => { liso(c, 512, 64, "#ffe9a8"); c.fillStyle = "#15151b"; for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) c.fillRect(i * 32, j * 32, 32, 32); });
  [-1, 1].forEach((l) => { const f = k.por(g, new T.PlaneGeometry(8.2, .62), pintura(x, .4), l * 2.06, 1.5, 0); f.rotation.y = l * Math.PI / 2; }); k.caixa(g, 1.9, .66, .5, brilho("#fff6dc", .5), 0, 2.78, 1.16, null, .14); k.letreiro(g, "TAXI", .5, "#15151b", 0, 2.86, 1.42, { de: "frente", peso: 900 });
  [["#2fb8e8", "#f6c49a", -.7], ["#ff5fa2", "#c98a5a", .75]].forEach(([c, p, a]) => { capsula(k, g, .52, .7, cor(c, .7), a, 2.3, -.5); k.por(g, esfera(.56), cor(p, .6), a, 3.5, -.45); const h = k.por(g, esfera(.6), cor(a < 0 ? "#2fae4a" : "#4a2a1a", .8), a, 3.72, -.6); h.scale.set(1, .8, 1); if (a < 0) for (let i = 0; i < 5; i++) { const e = k.por(g, new T.ConeGeometry(.18, .7, 6), cor("#46d060", .7), a + (i - 2) * .2, 4.3, -.6); e.rotation.z = (2 - i) * .24; } });
}
/** Seta gorda, em pé, apontando para a direita. */
export function setaGorda(k, g, c = "#2fd45a", t = 1) {
  const f = curvas([-2.6 * t, .9 * t], [-1.4 * t, .9 * t, -.6 * t, .9 * t, .2 * t, .9 * t], [.2 * t, .6 * t, .2 * t, .2 * t, .2 * t, -.2 * t], [1.2 * t, .6 * t, 2 * t, 1.2 * t, 2.8 * t, 1.9 * t], [2 * t, 2.6 * t, 1.2 * t, 3.2 * t, .2 * t, 4 * t], [.2 * t, 3.6 * t, .2 * t, 3.2 * t, .2 * t, 2.9 * t], [-.6 * t, 2.9 * t, -1.4 * t, 2.9 * t, -2.6 * t, 2.9 * t], [-2.6 * t, 2.2 * t, -2.6 * t, 1.6 * t, -2.6 * t, .9 * t]); chapa(k, g, f, 1.1 * t, brilho(c, .4, .3), 0, 0, 0, .2 * t);
}

// ---------- Columns ----------

/** Coluna grega com os caracóis no alto. */
export function colunaGrega(k, g, alt = 10, c = "#f6ecd6") {
  const m = cor(c, .7), s = cor("#d6c49c", .75), forma = new Shape(); for (let i = 0; i <= 144; i++) { const a = i / 144 * TAU, r = 1.24 - .13 * Math.abs(Math.sin(a * 8)) ** .7; forma[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
  k.caixa(g, 3.7, .56, 3.7, m, 0, 0, 0, null, .1); k.tubo(g, 1.66, .5, m, 0, .56, 0, null, 1.6, .2); k.tubo(g, 1.44, .36, s, 0, 1.02, 0, null, 1.4, .14); k.laje(g, forma, alt - 3, m, 0, 1.3, 0, null, .02); k.tubo(g, 1.44, .4, s, 0, alt - 1.76, 0, null, 1.44, .14); k.caixa(g, 3.1, .7, 2.6, m, 0, alt - 1.36, 0, null, .2); k.caixa(g, 3.9, .56, 3.1, m, 0, alt - .56, 0, null, .1);
  [-1, 1].forEach((l) => { emPe(k.tubo(g, .82, 2.8, m, 0, 0, 0, null, .82, .12), alt - 1.36, -1.4).translateX(l * 1.6); [[.56, s, .06], [.36, m, .12], [.16, s, .18]].forEach(([r, q, e]) => emPe(k.tubo(g, r, .06, q, 0, 0, 0), alt - 1.36, 1.38 + e).translateX(l * 1.6)); });
}
const PEDRAS = [["#ff2f48", 6], ["#22c950", 4], ["#2f6fff", 4], ["#ffc21c", 8], ["#b53cff", 8]];
/** Pedra preciosa lapidada, deitada de frente. tipo: 0 rubi, 1 esmeralda, 2 safira, 3 topázio, 4 ametista. */
export function joia(k, g, tipo, r = 1.3) {
  const [c, lados] = PEDRAS[tipo], m = cor(c, .06, { metalness: .1, emissive: c, emissiveIntensity: .34, flatShading: true }), p = grupo(g, 0, r, 0); p.rotation.x = Math.PI / 2; const giro = tipo === 1 ? Math.PI / 4 : 0, e = tipo === 1 ? 1.3 : 1.08, por = (geo, y) => { const q = k.por(p, geo, m, 0, y, 0); q.rotation.y = giro; };
  por(new T.CylinderGeometry(r * .6 * e, r * e, r * .42, lados), r * .3); por(new T.CylinderGeometry(r * e, r * .5 * e, r * .6, lados), -r * .21);
}
/** Três pedras, uma em cima da outra. */
export const trio = (k, g, tipos, r = 1.3) => tipos.forEach((t, i) => joia(k, grupo(g, 0, i * r * 2.24, 0), t, r));
export function anfora(k, g, c = "#c8642e") {
  const m = cor(c, .6), p = cor("#1d1412", .6), ouro = cor("#f0c878", .6); k.por(g, torno([[0, 0], [1, 0], [1.1, .3], [.6, .7], [1.7, 2], [2, 3.4], [1.5, 4.7], [.7, 5.4], [.62, 6.3], [1.05, 6.6], [1.05, 6.9], [.7, 6.9]]), m); [[2.7, 1.93], [3.9, 1.93]].forEach(([y, r]) => k.por(g, new T.TorusGeometry(r, .1, 8, 40), p, 0, y, 0).rotation.x = Math.PI / 2);
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, q = k.caixa(g, .34, .34, .12, i % 2 ? p : ouro, Math.sin(a) * 1.98, 3.15, Math.cos(a) * 1.98); q.rotation.y = a; } [-1, 1].forEach((l) => k.cabo(g, [[l * .62, 6.2, 0], [l * 1.7, 6.1, 0], [l * 2, 5.2, 0], [l * 1.62, 4.4, 0]], .2, p));
}

// ---------- Chão de cada jogo ----------

const ladrilhos = (junta, cores, n, veios) => textura(512, 512, (c) => { liso(c, 512, 512, junta); const l = 512 / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { c.fillStyle = cores[(i + j) % cores.length]; c.fillRect(i * l + 3, j * l + 3, l - 6, l - 6); } c.strokeStyle = veios; c.lineWidth = 3; for (let i = 0; i < 26; i++) { let x = acaso(i) * 512, y = acaso(i * 3) * 512; c.beginPath(); c.moveTo(x, y); for (let q = 0; q < 4; q++) c.lineTo(x += 8 + acaso(i + q) * 26, y += (acaso(i * 7 + q) - .4) * 34); c.stroke(); } });
export const PISOS = {
  sonho: () => ({ tampo: { map: grama("#2f9a78", "#5fd0a0", "#217a66"), w: 9, h: 9 }, frente: { map: terra("#5a3a9c", "#8a62d0", "#3c2474"), w: 11, h: 5.4 }, franja: "#34a884" }),
  marmore: () => ({ tampo: { map: ladrilhos("#8f7a9c", ["#f4ead8", "#cdb8d6"], 2, "#ffffff55"), w: 6, h: 6, brilho: .4 }, frente: { map: textura(512, 256, (c) => { liso(c, 512, 256, "#b09ac0"); c.fillStyle = "#e6d8e8"; c.fillRect(0, 0, 512, 46); c.fillStyle = "#8f7aa4"; c.fillRect(0, 46, 512, 8); c.strokeStyle = "#7a6494"; c.lineWidth = 13; for (let i = 0; i < 4; i++) { const x = i * 128; c.beginPath(); c.moveTo(x, 190); c.lineTo(x + 104, 190); c.lineTo(x + 104, 92); c.lineTo(x + 32, 92); c.lineTo(x + 32, 146); c.lineTo(x + 68, 146); c.stroke(); } }), w: 9, h: 5 } }),
  avenida: () => ({ tampo: { map: pedrinhas("#666a7c", "#74788a", "#595d6e"), w: 10, h: 10, brilho: .7 }, frente: { map: terra("#8a7a6a", "#ac9a86", "#6a5c50"), w: 11, h: 5.4 } }),
};
