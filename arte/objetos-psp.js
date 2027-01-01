// Objetos dos jogos do PSP e do PS Vita. Mesmo formato do objetos.js: base em y = 0, k é o kit de peças.
import { T, textura, acaso } from "./base.js";
import { cor, esfera, grupo, liso, pintura, terra, torno } from "./objetos.js";
import { brilho, chapa, poligono } from "./objetos-portateis.js";

const TAU = Math.PI * 2;
const bola = (k, g, m, r, x, y, z, sx = 1, sy = 1, sz = 1, gz = 0) => { const e = k.por(g, esfera(r, 28), m, x, y, z); e.scale.set(sx, sy, sz); e.rotation.z = gz; return e; };

// ---------- Patapon ----------

const PRETO = "#1d1428";
/** Guerreiro de um olho só. tipo: capitao, lanca, escudo ou arco. passo: o tamanho da passada. */
export function guerreiro(k, g, tipo = "lanca", passo = 1) {
  const p = cor(PRETO, .6), b = brilho("#ffffff", .35, .35), Y = 3.7, madeira = cor("#a8652f", .7), ponta = cor("#dfe8f2", .25, { metalness: .5 });
  bola(k, g, p, 2.1, 0, Y, 0, 1, 1.04, .94); bola(k, g, b, 1.5, .24, Y, 1.02, 1, 1.04, .7); bola(k, g, cor("#120b1a", .15), .8, .52, Y - .02, 1.72, 1, 1.06, .6); bola(k, g, brilho("#ffffff", .9), .22, .24, Y + .42, 2.16, 1, 1, .5);
  [-1, 1].forEach((l) => { k.cabo(g, [[l * .7, Y - 1.5, 0], [l * (.9 + passo * .2), 1.5, .1], [l * (.9 + passo * .5), .5, .2]], .25, p); bola(k, g, p, .56, l * (1 + passo * .5) + .2, .3, .36, 1.4, .56, 1.3); });
  [[-1.2, 1.5, .5], [-.2, 1.9, .12], [.8, 1.75, -.3]].slice(0, tipo === "capitao" ? 1 : 3).forEach(([x, y, gz]) => { const c = k.tubo(g, .05, 1.8, p, x, Y + y - .5, -.1, null, .62); c.rotation.z = gz; });
  const braco = (x, y, z = 1) => { k.cabo(g, [[x > 0 ? 1.5 : -1.5, Y - .4, .5], [x * .8, (Y - .6 + y) / 2, z * .9], [x, y, z]], .22, p); bola(k, g, p, .38, x, y, z); };
  if (tipo === "capitao") { braco(2.5, 3.5); k.tubo(g, .16, 11.6, madeira, 2.6, 1, 1.1, null, .13); bola(k, g, brilho("#ffd23a", .3), .36, 2.6, 12.7, 1.1); chapa(k, g, poligono([0, 0], [5.4, .5], [4.3, 2.1], [5.4, 3.8], [0, 4.3]), .2, brilho("#ffc92a", .2, .6), 2.76, 7.9, 1.1); const d = (r, c, z, dx = 0) => { const q = k.por(g, new T.CircleGeometry(r, 32), brilho(c, .25, .5), 4.9 + dx, 10.02, z); return q; }; d(1.24, "#e8402e", 1.24); d(.78, "#ffffff", 1.27); d(.38, PRETO, 1.3, .16); }
  if (tipo === "lanca") { braco(2.4, 4.1); const l = grupo(g, 2.5, 4.1, 1.1); l.rotation.z = -.2; k.tubo(l, .15, 9.6, madeira, 0, -3.6, 0, null, .13); chapa(k, l, poligono([0, 0], [.72, .7], [0, 2.5], [-.72, .7]), .24, ponta, 0, 5.8, 0); k.tubo(l, .26, .34, cor("#e8402e", .5), 0, 5.6, 0); }
  if (tipo === "escudo") { const e = grupo(g, 2.3, 3.4, 1.7, -.3); bola(k, e, cor("#7a4526", .7), 1.5, 0, 0, 0, .95, 1.6, .34); bola(k, e, cor("#d08a44", .6), 1.16, 0, 0, .22, .95, 1.66, .3); bola(k, e, cor("#ffd23a", .35, { metalness: .4 }), .46, 0, 0, .5, 1, 1, .5); braco(-2.4, 4.6, .8); const m = grupo(g, -2.5, 4.7, .9); m.rotation.z = .5; k.tubo(m, .15, 4, madeira, 0, -.8, 0); chapa(k, m, poligono([-.1, 0], [-1.7, -.5], [-1.9, 1.9], [-.1, 1.4]), .26, ponta, 0, 1.7, 0); }
  if (tipo === "arco") { braco(2.5, 3.7, 1.3); const a = grupo(g, 2.5, 3.7, 1.4); k.cabo(a, [[-.9, 3.6, 0], [.3, 2.3, 0], [.7, 0, 0], [.3, -2.3, 0], [-.9, -3.6, 0]], .18, madeira); k.cabo(a, [[-.9, 3.6, 0], [-.9, 0, 0], [-.9, -3.6, 0]], .05, cor("#fff6e0", .6)); k.tubo(a, .09, 3.2, madeira, -.9, 0, .1).rotation.z = -Math.PI / 2; const f = k.tubo(a, .03, .9, ponta, 2.2, 0, .1, null, .32); f.rotation.z = -Math.PI / 2; }
}
/** Tambor deitado, com a palavra pintada no couro. */
export function tambor(k, g, palavra = "PATA", c = "#e8402e") {
  const m = cor("#b5692c", .55), aro = cor(c, .4), corda = cor("#fff0d0", .7), d = grupo(g, 0, 3.5, 0); d.rotation.x = Math.PI / 2; k.por(d, torno([[0, -2.3], [2.7, -2.3], [3.05, -1.2], [3.16, 0], [3.05, 1.2], [2.7, 2.3], [0, 2.3]], 48), m, 0, 0, 0);
  [-1, 1].forEach((l) => k.por(d, new T.TorusGeometry(2.84, .3, 14, 56), aro, 0, l * 2.16, 0).rotation.x = Math.PI / 2); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, b = a + TAU / 24, q = a + TAU / 12, v = (t, y, r) => [Math.cos(t) * r, y, Math.sin(t) * r]; k.cabo(d, [v(a, 2, 3.06), v((a + b) / 2, 0, 3.3), v(b, -2, 3.06)], .07, corda); k.cabo(d, [v(b, -2, 3.06), v((b + q) / 2, 0, 3.3), v(q, 2, 3.06)], .07, corda); }
  const couro = textura(512, 512, (x) => { liso(x, 512, 512, "#fff2d6"); [[236, c], [206, "#fff2d6"], [192, PRETO], [184, "#fff2d6"]].forEach(([r, t]) => { x.fillStyle = t; x.beginPath(); x.arc(256, 256, r, 0, 7); x.fill(); }); x.fillStyle = c; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; x.beginPath(); x.arc(256 + Math.cos(a) * 156, 256 + Math.sin(a) * 156, 13, 0, 7); x.fill(); } x.fillStyle = PRETO; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "400 104px 'Bowlby One'"; x.fillText(palavra, 256, 264, 300); }); k.por(g, new T.CircleGeometry(2.74, 56), pintura(couro, .7), 0, 3.5, 2.4);
  [-1, 1].forEach((l) => { const p = k.caixa(g, .8, 2.6, 4, cor("#6e3c1c", .7), l * 2.3, 0, 0, null, .14); p.rotation.z = l * .34; }); k.caixa(g, 4.2, .5, 3.4, cor("#6e3c1c", .7), 0, .3, 0, null, .12);
}
/** Broto com a ponta enrolada, que balança no caminho. */
export function broto(k, g, alt = 4, lado = 1, c = PRETO) {
  const r = alt * .2, q = [[0, 0, 0], [-.1 * alt * lado, alt * .34, 0], [-.05 * alt * lado, alt * .66, 0]]; for (let i = 0; i <= 11; i++) { const a = Math.PI - i * .62, s = r * (1 - i * .062); q.push([lado * (r * .9 + Math.cos(a) * s), alt * .8 + Math.sin(a) * s, i * .012]); } k.cabo(g, q, alt * .045, cor(c, .55)); [-1, 1].forEach((l) => bola(k, g, cor(c, .55), alt * .1, l * alt * .12, alt * .06, 0, 1.7, .5, .8, l * .5));
}
/** Torre de madeira do inimigo, com dois olhos acesos lá em cima. */
export function torreDeMadeira(k, g) {
  const p = cor("#2c1e3c", .7), q = cor("#4a3260", .7), olho = brilho("#ffd93a", 1.1), v = brilho("#e8402e", .3, .5);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const t = k.tubo(g, .36, 8.4, p, a * 2.3, 0, b * 1.7); t.rotation.z = a * .08; }); [-1, 1].forEach((b) => [-1, 1].forEach((a) => { const t = k.caixa(g, .4, 6.2, .3, q, a * 2.1, .7, b * 1.8, null, .08); t.rotation.z = a * .74; }));
  k.caixa(g, 6, .7, 4.8, q, 0, 4.4, 0, null, .12); k.caixa(g, 6.6, .8, 5.4, q, 0, 8.2, 0, null, .12); k.caixa(g, 5, 2.6, 3.8, p, 0, 9, 0, null, .16); [-1, 1].forEach((l) => { bola(k, g, olho, .72, l * 1.2, 10.4, 1.9, 1, 1.1, .4); bola(k, g, brilho("#e8402e", .6), .3, l * 1.1, 10.36, 2.2, 1, 1.2, .4); });
  const t = k.tubo(g, 4.9, 3.6, p, 0, 11.4, 0, null, .1); t.geometry = new T.ConeGeometry(4.9, 3.6, 4).rotateY(Math.PI / 4).translate(0, 1.8, 0); t.scale.z = .8; for (let i = 0; i < 3; i++) k.caixa(g, 5.8 - i * 1.9, .2, .2, q, 0, 11.7 + i * 1.02, 2.66 - i * .86, null, .05); k.tubo(g, .13, 3.6, p, 0, 14.6, 0); chapa(k, g, poligono([0, 0], [3.4, 1.1], [0, 2.3]), .18, v, .1, 15.7, 0);
}
/** Grito do tambor: um balão com a palavra. */
export function grito(k, g, palavra = "PATA", c = "#ff5f4a", larg = 6.4) {
  const a = larg * .62, t = textura(512, 318, (x) => { liso(x, 512, 318, "#ffffff"); x.fillStyle = c; x.beginPath(); x.ellipse(256, 159, 234, 137, 0, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "400 126px 'Bowlby One'"; x.fillText(palavra, 256, 168, 400); });
  k.por(g, new T.CircleGeometry(1, 48), pintura(t, .6, { emissive: "#ffffff", emissiveMap: t, emissiveIntensity: .45 }), 0, a / 2, 0).scale.set(larg / 2, a / 2, 1);
}

export const PISOS = {
  tribo: () => ({ tampo: { map: textura(512, 512, (c) => { liso(c, 512, 512, "#f2a24e"); for (let i = 0; i < 26; i++) { const x = acaso(i * 3.1) * 512, y = acaso(i * 7.7 + 2) * 512, r = 16 + acaso(i * 5.3) * 26; c.strokeStyle = i % 3 ? "#e58a3a" : "#ffc277"; c.lineWidth = 7; c.lineCap = "round"; [[0, 0], [-512, 0], [512, 0], [0, -512], [0, 512]].forEach(([a, b]) => { c.beginPath(); for (let j = 0; j < 22; j++) { const t = j * .5, s = r * (1 - j / 26); c.lineTo(x + a + Math.cos(t) * s, y + b + Math.sin(t) * s * .7); } c.stroke(); }); } }), w: 14, h: 14 }, frente: { map: terra("#3a2548", "#5c3d6c", "#241632", 6), w: 11, h: 5.4 } }),
};
