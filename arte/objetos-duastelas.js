// Objetos dos jogos do DS e do 3DS. Mesmo formato do objetos.js: base em y = 0, k é o kit de peças.
import { T, textura, acaso } from "./base.js";
import { Shape, comFuros } from "../pecas.js";
import { cor, esfera, grupo, liso, pintura, terra, torno } from "./objetos.js";
import { brilho, chapa, poligono } from "./objetos-portateis.js";

const TAU = Math.PI * 2;
const bola = (k, g, m, r, x, y, z, sx = 1, sy = 1, sz = 1, gz = 0) => { const e = k.por(g, esfera(r, 28), m, x, y, z); e.scale.set(sx, sy, sz); e.rotation.z = gz; return e; };

// ---------- Nintendogs ----------

/** Filhote sentado, de boca aberta. Cores: pelo, orelha, clara (peito, focinho e patas) e coleira. */
export function filhote(k, g, { pelo = "#c67a34", orelha = "#7a3f1c", clara = "#fff1da", coleira = "#e0302c", empe = false } = {}) {
  const p = cor(pelo, .85), o = cor(orelha, .85), c = cor(clara, .85), preto = cor("#1c1216", .2), rosa = cor("#ff7f92", .5);
  bola(k, g, p, 1.9, 0, 2.6, -.4, 1, 1.32, 1.05); bola(k, g, c, 1.36, 0, 2.8, .72, .9, 1.34, .72); k.cabo(g, [[0, 1.2, -2], [.8, 1.6, -3], [1.8, 2.8, -3.2], [2.1, 4, -2.8]], .36, p); bola(k, g, c, .46, 2.12, 4.2, -2.7);
  [-1, 1].forEach((l) => { bola(k, g, p, 1.22, l * 1.5, 1.2, -.1, .86, 1, 1.3); bola(k, g, c, .64, l * 1.8, .46, 1.5, 1, .74, 1.5); k.tubo(g, .56, 3, c, l * .76, 0, 1.36, null, .62, .1); bola(k, g, c, .72, l * .78, .5, 1.86, 1, .74, 1.3); });
  k.tubo(g, 1.24, .56, cor(coleira, .5), 0, 4.46, .2, null, 1.2, .14); bola(k, g, brilho("#ffcf3a", .4, .2), .34, 0, 4.3, 1.5, 1, 1, .5);
  bola(k, g, p, 1.94, 0, 6.5, .5, 1.1, .97, 1); bola(k, g, c, .84, 0, 7.1, 1.5, .5, 1.5, .84); bola(k, g, c, 1.06, 0, 5.86, 2.06, 1.1, .78, .96); bola(k, g, preto, .4, 0, 6.3, 3, 1.3, .86, .8); bola(k, g, cor("#7a2430", .6), .6, 0, 5.24, 2.3, 1.05, .7, .9); bola(k, g, rosa, .46, 0, 4.98, 2.74, .9, .5, 1.1);
  [-1, 1].forEach((l) => { bola(k, g, preto, .42, l * .86, 6.86, 2.04); bola(k, g, cor("#ffffff", .2, { emissive: "#ffffff", emissiveIntensity: .5 }), .15, l * .86 - .12, 7.06, 2.4); empe ? bola(k, g, o, .8, l * 1.3, 8.3, .2, .62, 1.2, .5, -l * .3) : bola(k, g, o, 1, l * 2.06, 6, .3, .42, 1.6, .94, l * .2); });
}
/** Osso de brinquedo deitado. t: tamanho. */
export function osso(k, g, c = "#fff3d8", t = 1) {
  const m = cor(c, .6), p = grupo(g, 0, .74 * t, 0); p.scale.setScalar(t); const b = k.tubo(p, .52, 3.2, m, 1.6, 0, 0); b.rotation.z = Math.PI / 2; [-1, 1].forEach((l) => [-.54, .54].forEach((d) => bola(k, p, m, .76, l * 1.9, 0, d, 1, .92, 1)));
}
/** Casinha de cachorro com a placa de osso. */
export function casaDoCachorro(k, g, { parede = "#e9a94a", telha = "#d8362e" } = {}) {
  const m = cor(parede, .75), s = cor("#c27f2c", .8), t = cor(telha, .5), b = cor("#fff4dc", .6), vao = cor("#3a1c14", .9), frente = poligono([-3.2, 0], [3.2, 0], [3.2, 4.4], [0, 7.4], [-3.2, 4.4]), porta = new Shape(); porta.moveTo(-1.7, .7); porta.lineTo(1.7, .7); porta.lineTo(1.7, 2.9); porta.absarc(0, 2.9, 1.7, 0, Math.PI, false); porta.closePath();
  k.caixa(g, 7, .7, 6.4, s, 0, 0, 0, null, .12); chapa(k, g, comFuros(frente, porta), .5, m, 0, .5, 2.9); chapa(k, g, frente, .5, m, 0, .5, -2.7); [-1, 1].forEach((l) => k.caixa(g, .5, 4.4, 5.6, m, l * 3, .5, .1, null, .06)); k.caixa(g, 5.6, 4, .3, vao, 0, .6, 1.4); [1.9, 3.3].forEach((y) => [-1, 1].forEach((l) => k.caixa(g, 1.3, .12, .1, s, l * 2.4, y, 3.16)));
  [-1, 1].forEach((l) => { const a = k.caixa(g, 5.5, .6, 7.2, t, l * 2.16, 6.22, .1, null, .16); a.rotation.z = -l * .755; }); k.caixa(g, 1, .5, 7.3, cor("#a8241e", .5), 0, 7.86, .1, null, .2); const q = grupo(g, 0, 6.1, 3.5); q.scale.setScalar(.42); q.rotation.x = Math.PI / 2; osso(k, q, "#fff4dc");
}
/** Tigela cheia de ração. */
export function tigela(k, g, c = "#2f8fd8") {
  k.por(g, torno([[0, .2], [1.7, .2], [2, 0], [2.1, .2], [1.7, 1.5], [1.56, 1.64], [1.4, 1.5], [1.3, 1.1], [0, 1.1]]), cor(c, .3)); for (let i = 0; i < 22; i++) { const a = i * 2.4, q = Math.sqrt(i / 22) * 1.26; bola(k, g, cor(i % 3 ? "#9a5a2a" : "#c07a3a", .8), .32, Math.cos(a) * q, 1.36 + (1 - q) * .3, Math.sin(a) * q); }
}
/** Cerca branca de jardim. n: quantas ripas. */
export function cerca(k, g, n = 8, alt = 3.4, c = "#fffaf0") {
  const m = cor(c, .6), p = 1.3, ripa = poligono([-.42, 0], [.42, 0], [.42, alt - .5], [0, alt], [-.42, alt - .5]); [.8, 2.1].forEach((y) => k.caixa(g, n * p, .4, .24, m, 0, y * alt / 3.4, -.2, null, .05)); for (let i = 0; i < n; i++) chapa(k, g, ripa, .26, m, (i - (n - 1) / 2) * p, 0, .06);
}
export function disco(k, g, c = "#19b0c4", anel = "#ffe04a") { k.por(g, torno([[2.2, 0], [2.34, .1], [2.3, .4], [2, .62], [0, .66]]), cor(c, .4)); k.por(g, torno([[1.5, .6], [1.5, .72], [1.1, .72], [1.1, .6]]), cor(anel, .4)); }

// ---------- Luigi's Mansion 2 ----------

/** Fantasma que flutua, com a boca aberta. c: cor. gritando: boca maior. */
export function fantasma(k, g, c = "#4fd4ea", { claro = "#d6fbff", gritando = true } = {}) {
  const m = cor(c, .45, { emissive: c, emissiveIntensity: .55, side: T.DoubleSide }), geo = torno([[1.96, 0], [1.9, .8], [1.86, 1.9], [1.9, 3], [1.76, 4], [1.36, 4.86], [.76, 5.36], [0, 5.52]], 60), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), q = Math.max(0, 1 - y / 2.2); p.setXYZ(i, x * (1 + .1 * q), y + Math.sin(a * 7) * .5 * q, z * (1 + .1 * q)); } geo.computeVertexNormals(); k.por(g, geo, m);
  const preto = cor("#120f2a", .4), olho = brilho("#fff3b0", .9), luz = brilho(claro, .7); [-1, 1].forEach((l) => { bola(k, g, olho, .54, l * .68, 3.76, 1.46, .86, 1.12, .5); bola(k, g, preto, .24, l * .62, 3.68, 1.76, .9, 1.2, .5); const s = k.caixa(g, .9, .2, .2, preto, l * .7, 4.36, 1.56, null, .06); s.rotation.z = l * .34; bola(k, g, m, .54, l * 2.2, 2.7, .7, 1.2, .8, .8, l * .5); });
  bola(k, g, preto, .8, 0, 2.5, 1.5, 1, gritando ? .92 : .4, .5); bola(k, g, cor("#ff6f8e", .5), .46, 0, 2.14, 1.76, 1, .5, .5); bola(k, g, luz, .4, -.7, 4.8, .9, 1.2, .5, .5, .5);
}
/** Casarão torto, com a torre e as janelas acesas. */
export function mansao(k, g, { parede = "#6b57a8", telha = "#2c2358", luz = "#ffd04a" } = {}) {
  const m = cor(parede, .85), s = cor("#4c3c82", .85), t = cor(telha, .6), v = brilho(luz, 1.3), mad = cor("#3a2a5c", .8), j = (x, y, z, w = .9, h = 1.7, ry = 0) => { const q = grupo(g, x, y, z); q.rotation.y = ry; const a = new Shape(), b = (r, e) => { const f = new Shape(); f.moveTo(-r, -e); f.lineTo(r, -e); f.lineTo(r, h * .5); f.absarc(0, h * .5, r, 0, Math.PI, false); f.closePath(); return f; }; void a; chapa(k, q, b(w * .74, .26), .24, mad, 0, 0, 0); chapa(k, q, b(w * .5, 0), .3, v, 0, .02, .06); k.caixa(q, .12, h + .3, .12, mad, 0, 0, .24); k.caixa(q, w, .12, .12, mad, 0, h * .42, .24); };
  const telhado = (w, d, x, y, z, a) => { const f = poligono([-w / 2, 0], [w / 2, 0], [w * .16, a * .5], [0, a], [-w * .16, a * .5]); chapa(k, g, f, d, t, x, y, z, .1); };
  k.caixa(g, 9, .8, 5.6, s, 0, 0, 0, null, .14); k.caixa(g, 7.6, 6.4, 4.4, m, .4, .7, 0, null, .12); [2.6, 4.6, 6.6].forEach((y) => k.caixa(g, 7.7, .16, 4.5, s, .4, y, 0, null, .04)); telhado(9, 5.2, .4, 7, 0, 4.4); chapa(k, g, poligono([-1.7, 0], [1.7, 0], [1.7, 2], [0, 3.8], [-1.7, 2]), 5, m, 1.7, 6.8, .3); telhado(4.4, 5.4, 1.7, 8.7, .4, 2.9); j(1.7, 7.4, 2.86, 1, 1.5);
  k.tubo(g, 1.7, 10.6, m, -3.4, .6, .6, null, 1.6, .06); [3.4, 6.4, 9.4].forEach((y) => k.tubo(g, 1.78, .26, s, -3.4, y, .6, null, 1.78, .06)); k.tubo(g, 1.6, .7, s, -3.4, 11, .6, null, 2.1, .08); k.por(g, new T.ConeGeometry(2.3, 4.8, 10), t, -3.4, 14, .6); k.tubo(g, .09, 1.5, cor("#d9a93a", .3, { metalness: .6 }), -3.4, 16.1, .6); bola(k, g, cor("#d9a93a", .3, { metalness: .6 }), .2, -3.4, 17.7, .6);
  j(-3.4, 7.2, 2.2, .9, 1.4); j(-3.4, 4.3, 2.24, .9, 1.4); j(3, 4.6, 2.3); j(.9, 4.6, 2.3); j(3.1, 1.7, 2.3); k.caixa(g, 2.2, 3.4, .4, mad, .4, .7, 2.2, null, .1); k.caixa(g, 1.6, 2.9, .5, cor("#a8482c", .6), .4, .7, 2.24, null, .1); bola(k, g, v, .16, .9, 2.1, 2.6); [0, 1].forEach((i) => k.caixa(g, 3 - i * .4, .4, 1.3 - i * .5, s, .4, .02 + i * .38, 3 - i * .2, null, .06)); [-.9, 1.7].forEach((x) => k.tubo(g, .15, 3.4, s, x, .8, 3.1)); k.caixa(g, 3.4, .3, 1.5, t, .4, 4.1, 2.9, null, .08); k.caixa(g, 1, 2.6, 1, s, 3.4, 9, -1, null, .08);
}
/** O aspirador de fantasmas: tanque vermelho, mangueira e o bocal. */
export function aspirador(k, g) {
  const v = cor("#d8362a", .34), e = cor("#9a1f1c", .5), creme = cor("#f4e6c4", .5), preto = cor("#201c30", .5), aco = cor("#aeb6c6", .3, { metalness: .4 }), ouro = cor("#f2b92c", .3, { emissive: "#7a4a00", emissiveIntensity: .35 });
  k.caixa(g, 4.6, 6, 3.4, v, 0, .5, 0, null, 1.3); k.caixa(g, 4.8, .7, 3.6, e, 0, 1.5, 0, null, .3); k.caixa(g, 3.2, .8, 2.6, preto, 0, 0, 0, null, .2); const t = k.tubo(g, 1.36, .4, creme, 0, 4.1, 1.6, null, 1.3, .1); t.rotation.x = Math.PI / 2; const u = k.tubo(g, .92, .3, preto, 0, 4.1, 1.94, null, .86, .08); u.rotation.x = Math.PI / 2; for (let i = 0; i < 3; i++) { const h = k.caixa(g, 1.5, .16, .1, creme, 0, 4.02, 2.24, null, .04); h.rotation.z = i * Math.PI / 3; }
  k.tubo(g, .8, 1, aco, 0, 6.2, 0, null, .6, .14); bola(k, g, brilho("#6fe8ff", 1.3), .5, 0, 7.4, 0); [-1, 1].forEach((l) => k.caixa(g, .5, 4.8, .5, cor("#6b4a2a", .7), l * 1.7, 1, -1.7, null, .16));
  const c = [[2, 1.8, .6], [3.6, 1.4, 1], [4.6, 1.2, 2], [4.4, 1.2, 3.4], [3, 1.4, 4.2], [1.4, 1.5, 4.4]]; k.cabo(g, c, .56, cor("#5a5f74", .5)); const curva = new T.CatmullRomCurve3(c.map((p) => new T.Vector3(...p))); for (let i = 0; i < 15; i++) { const q = curva.getPoint(i / 14), d = curva.getTangent(i / 14), r = k.por(g, new T.TorusGeometry(.58, .13, 8, 18), aco, q.x, q.y, q.z); r.lookAt(q.x + d.x, q.y + d.y, q.z + d.z); }
  const b = grupo(g, 1.5, 1.5, 4.4); b.rotation.z = Math.PI / 2 - .06; k.por(b, torno([[.5, -.2], [.56, 1.8], [.8, 2.4], [1.4, 3.5], [1.3, 3.6], [.7, 2.5], [.3, 2.4]]), ouro); k.tubo(b, .66, .5, preto, 0, .3, 0, null, .66, .12);
}
/** Lápide rachada, com mato embaixo. */
export function lapide(k, g, c = "#8f8fb4") {
  const m = cor(c, .9), s = cor("#5f5f88", .9), f = new Shape(); f.moveTo(-1.6, 0); f.lineTo(1.6, 0); f.lineTo(1.6, 2.9); f.absarc(0, 2.9, 1.6, 0, Math.PI, false); f.closePath(); k.caixa(g, 4.2, .6, 1.9, s, 0, 0, 0, null, .12); const q = grupo(g, 0, .5, 0); q.rotation.z = .05; chapa(k, q, f, .9, m, 0, 0, 0, .12); [[1.4, 2.9], [1.8, 2.3], [1.1, 1.7]].forEach(([w, y]) => k.caixa(q, w, .2, .1, s, 0, y, .5)); [[.7, 3.9, .7, -.5], [1, 3.4, .6, .4]].forEach(([x, y, l, a]) => { const r = k.caixa(q, .12, l, .1, s, x, y, .5); r.rotation.z = a; }); [-1.7, 1.5, .5].forEach((x, i) => [-.3, 0, .3].forEach((d) => { const p = k.por(g, new T.ConeGeometry(.16, 1.1, 5), cor("#2f7a5c", .8), x + d, .7, 1 + i * .1); p.rotation.z = -d; }));
}
/** Portão de ferro entre dois pilares com lampião. */
export function portao(k, g, larg = 7) {
  const p = cor("#7a76a4", .9), s = cor("#55517e", .9), ferro = cor("#26223f", .5), luz = brilho("#ffd36a", 1.6); [-1, 1].forEach((l) => { const x = l * larg / 2; k.caixa(g, 1.7, .7, 1.7, s, x, 0, 0, null, .1); k.caixa(g, 1.3, 4.6, 1.3, p, x, .5, 0, null, .1); [1.8, 3.4].forEach((y) => k.caixa(g, 1.36, .14, 1.36, s, x, y, 0)); k.caixa(g, 1.8, .5, 1.8, s, x, 5, 0, null, .1); k.tubo(g, .5, .9, luz, x, 5.6, 0, null, .6, .1); k.por(g, new T.ConeGeometry(.86, .8, 6), ferro, x, 6.8, 0); });
  const n = 7; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (larg - 1.8) / n, h = 4.2 + Math.cos((i / (n - 1) - .5) * Math.PI) * 1.2; k.tubo(g, .13, h, ferro, x, .2, 0); const c = k.por(g, new T.ConeGeometry(.24, .6, 6), ferro, x, h + .4, 0); void c; } [1, 3.6].forEach((y) => k.caixa(g, larg - 1.2, .2, .2, ferro, 0, y, 0));
}
/** Lanterna deitada, acesa. A luz sai para o lado direito. */
export function lanterna(k, g, c = "#1fa24a") {
  const m = cor(c, .4), e = cor("#0f6a34", .5), aco = cor("#c3c8d4", .3, { metalness: .4 }), p = grupo(g, 0, 1.36, 0); p.rotation.z = -Math.PI / 2; k.tubo(p, .82, 4.6, m, 0, -3.4, 0, null, .82, .1); k.tubo(p, .9, .6, e, 0, -3.7, 0, null, .84, .14); [-2.2, -1.6, -1, -.4].forEach((y) => k.tubo(p, .88, .24, e, 0, y, 0, null, .88, .06));
  k.por(p, torno([[.82, 1.1], [.96, 1.3], [1.36, 2.3], [1.4, 3], [1.3, 3.1], [1.2, 3]]), aco); k.tubo(p, 1.24, .12, brilho("#fff0a0", 1.6), 0, 2.9, 0); k.caixa(p, .5, .9, .3, cor("#d8362a", .4), 0, .1, .84, null, .1);
}

export const PISOS = {
  jardim: () => ({ tampo: { map: textura(256, 256, (c) => { liso(c, 256, 256, "#2f8a5c"); for (let i = 0; i < 150; i++) { c.fillStyle = i % 3 ? "#3a9a68" : "#24704c"; c.fillRect(acaso(i) * 256, acaso(i + 90) * 256, 14, 12); } [[60, 60, 40, 28], [170, 90, 46, 30], [90, 180, 44, 32], [210, 210, 38, 26]].forEach(([x, y, a, b]) => { c.fillStyle = "#4c4878"; c.beginPath(); c.ellipse(x, y + 5, a, b, 0, 0, 7); c.fill(); c.fillStyle = "#7f7cab"; c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fill(); }); }), w: 9, h: 9 }, frente: { map: terra("#33285c", "#54468a", "#1d1640"), w: 11, h: 5.4 } }),
};
