// Objetos dos jogos do PSP e do PS Vita. Mesmo formato do objetos.js: base em y = 0, k é o kit de peças.
import { T, textura, acaso } from "./base.js";
import { comFuros, redondo } from "../pecas.js";
import { cor, esfera, grupo, liso, nuvem, pintura, terra, torno } from "./objetos.js";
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

// ---------- Persona 4 Golden ----------

const acesa = (emissiveMap, emissiveIntensity = .9) => cor("#000000", .5, { emissive: "#ffffff", emissiveMap, emissiveIntensity });
/** TV antiga que acende sozinha à meia-noite: chuvisco amarelo e um vulto no meio. */
export function tvDaMeiaNoite(k, g) {
  const c = cor("#6a569a", .45), e = cor("#2b2148", .5), claro = cor("#cfc4ea", .4), X = -1.1;
  const t = textura(512, 420, (x) => { liso(x, 512, 420, "#ffc814"); for (let i = 0; i < 1100; i++) { x.fillStyle = ["#fff0a0", "#f0a800", "#fffbe0", "#e29400"][i % 4]; x.fillRect(acaso(i * 3.3) * 560 - 40, Math.floor(acaso(i * 7.1) * 60) * 7, 14 + acaso(i * 1.7) * 60, 6); } x.fillStyle = "#2a1838"; x.beginPath(); x.arc(256, 190, 68, 0, 7); x.fill(); x.beginPath(); x.ellipse(256, 420, 140, 150, 0, 0, 7); x.fill(); });
  k.caixa(g, 10.6, 8.2, 4.4, c, 0, 1, 0, null, .7); k.caixa(g, 7.6, 6.2, 2.4, e, 0, 1.8, -3, null, .8); k.por(g, new T.PlaneGeometry(6.7, 5.7), acesa(t, .95), X, 5.1, 2.3); chapa(k, g, comFuros(redondo(7.7, 6.7, .9, X, -5.1), redondo(6.4, 5.4, 1, X, -5.1)), .6, e, 0, 0, 2.3, .16);
  [6.9, 4.9].forEach((y) => { const b = k.tubo(g, .74, .5, claro, 3.9, y, 2.1, null, .74, .12); b.rotation.x = Math.PI / 2; k.caixa(g, .16, 1, .12, e, 3.9, y - .5, 2.6, null, .03); }); [0, 1, 2, 3].forEach((i) => k.caixa(g, 1.5, .16, .14, e, 3.9, 2.1 + i * .48, 2.18, null, .04));
  [-1, 1].forEach((l) => { const a = k.tubo(g, .1, 4.6, claro, 0, 9.1, 0, null, .13); a.rotation.z = -l * .62; bola(k, g, claro, .3, l * 2.7, 12.84, 0); [-1, 1].forEach((d) => { const p = k.tubo(g, .2, 1.5, e, l * 3.9, 0, d * 1.5, null, .34); p.rotation.z = l * .12; }); }); bola(k, g, e, .9, 0, 9.1, 0, 1, .6, 1);
}
/** Óculos de armação quadrada, com a lente clara. */
export function oculos(k, g, c = "#ff7d12", lente = "#fff2b0") {
  const m = cor(c, .25), v = cor(lente, .06, { transparent: true, opacity: .6, emissive: lente, emissiveIntensity: .3 }), a = grupo(g, 0, .2, 0); a.rotation.x = -.16;
  [-1, 1].forEach((l) => { chapa(k, a, comFuros(redondo(4.6, 3.4, .9, l * 2.7, -1.9), redondo(3.3, 2.2, .6, l * 2.7, -1.9)), .8, m, 0, 0, 0, .18); chapa(k, a, redondo(3.5, 2.4, .6, l * 2.7, -1.9), .1, v, 0, 0, 0, .02); k.caixa(a, .56, .62, 5.4, m, l * 4.8, 2.2, -2.7, null, .18); }); k.caixa(a, 1.4, .62, .7, m, 0, 2.1, 0, null, .2);
}
/** Carta azul com um sol e uma máscara partida ao meio. */
export function carta(k, g) {
  const t = textura(440, 680, (x) => {
    const d = x.createLinearGradient(0, 0, 0, 680); [[0, "#1b2f9a"], [.5, "#2f78ea"], [1, "#16207a"]].forEach(([p, q]) => d.addColorStop(p, q)); x.fillStyle = d; x.fillRect(0, 0, 440, 680); x.strokeStyle = "#e4f2ff"; x.lineWidth = 16; x.strokeRect(26, 26, 388, 628);
    x.save(); x.translate(220, 340); for (let i = 0; i < 16; i++) { x.rotate(TAU / 16); x.fillStyle = i % 2 ? "#bfe2ff" : "#6fb0f8"; x.beginPath(); x.moveTo(-24, -130); x.lineTo(0, i % 2 ? -270 : -200); x.lineTo(24, -130); x.fill(); } x.restore();
    [[-1, "#ffffff", "#10185c"], [1, "#10185c", "#ffffff"]].forEach(([l, c, o]) => { x.save(); x.beginPath(); x.rect(l < 0 ? 0 : 220, 0, 220, 680); x.clip(); x.fillStyle = c; x.beginPath(); x.ellipse(220, 340, 112, 146, 0, 0, 7); x.fill(); x.fillStyle = o; x.beginPath(); x.ellipse(220 + l * 46, 326, 30, 17, l * .25, 0, 7); x.fill(); x.restore(); });
  });
  k.caixa(g, 5.2, 8, .4, brilho("#9fd0ff", .4), 0, 0, 0, null, .14); k.por(g, new T.PlaneGeometry(4.9, 7.7), acesa(t, .85), 0, 4, .22);
}
/** Guardião azul de coroa dourada, com um raio na mão. */
export function guardiao(k, g) {
  const a = cor("#2f5ae0", .32), e = cor("#16226e", .5), o = cor("#ffc22e", .22, { metalness: .5 }), capa = cor("#e0303a", .7, { side: T.DoubleSide }), olho = brilho("#f2ffff", 1.3), raio = brilho("#1fb4f0", .5), Y = 8.9;
  const c = k.por(g, new T.CylinderGeometry(1.6, 3.9, 7.2, 30, 1, true, Math.PI * .56, Math.PI * .88), capa, 0, 4, -.2); c.scale.z = .8;
  [-1, 1].forEach((l) => { k.tubo(g, .74, 2.6, e, l * 1.05, .9, 0, null, .66); k.tubo(g, .94, 1.5, o, l * 1.1, 0, .05, null, 1.06, .2); bola(k, g, o, .96, l * 1.14, .44, .7, 1, .5, 1.3); bola(k, g, o, 1.2, l * 2.5, 6.8, 0, 1, .84, 1, l * -.3); bola(k, g, olho, .34, l * .56, Y + .02, 1.36, 1.35, .62, .5, l * .32); });
  k.por(g, torno([[0, 2.5], [2.3, 2.5], [1.5, 4.3], [2.3, 6.2], [2.1, 7.1], [0, 7.5]], 44), a, 0, 0, 0).scale.z = .78; const f = k.por(g, new T.TorusGeometry(1.56, .26, 12, 44), o, 0, 4.3, 0); f.rotation.x = Math.PI / 2; f.scale.y = .8; bola(k, g, o, .62, 0, 5.9, 1.6, 1, 1, .4); bola(k, g, brilho("#ff4a3a", .5), .32, 0, 5.9, 1.86, 1, 1, .5);
  k.cabo(g, [[2.6, 6.7, 0], [3.9, 7.1, .5], [4.1, 8.7, .9]], .5, a); bola(k, g, o, .68, 4.1, 8.9, .95); k.cabo(g, [[-2.6, 6.7, 0], [-4, 5.4, .3], [-2.5, 4.4, .9]], .5, a); bola(k, g, o, .68, -2.4, 4.4, 1);
  bola(k, g, a, 1.56, 0, Y, 0, 1, 1.06, .98); bola(k, g, e, 1.26, 0, Y - .08, .42, 1, .8, .98); k.tubo(g, 1.36, .7, o, 0, Y + 1, 0, null, 1.46, .1); for (let i = 0; i < 5; i++) { const v = i / 5 * TAU + Math.PI / 2, p = k.por(g, new T.ConeGeometry(.6, 1.7, 4), o, Math.cos(v) * 1.2, Y + 2.3, Math.sin(v) * 1.2); p.rotation.y = -v; } bola(k, g, brilho("#ff4a3a", .5), .3, 0, Y + 1.36, 1.42, 1, 1, .5);
  const r = grupo(g, 4.1, 8.9, 1.1); r.rotation.z = -.18; chapa(k, r, poligono([-.5, -3.4], [.9, -.3], [.1, -.2], [1.7, 4.8], [-1, .9], [-.1, .7], [-1.2, -1.4], [-.4, -1.5]), .5, raio, 0, 0, 0, .06);
}
/** Guarda-chuva assombrado, de um olho só e língua de fora. */
export function guardaChuva(k, g, c = "#8a3fd8", claro = "#f0d8ff") {
  const n = 8, t = textura(1024, 64, (x) => { for (let i = 0; i < n * 2; i++) { x.fillStyle = i % 2 ? c : claro; x.fillRect(i * 64, 0, 64, 64); } }), geo = torno([[3.7, 0], [3.5, .9], [2.6, 3], [1.2, 5], [.2, 5.9]], n * 12), p = geo.attributes.position, pe = cor("#8a5630", .7);
  for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), b = Math.abs(Math.cos(a * n / 2)), y = p.getY(i), q = 1 - (1 - b) * .07; p.setXYZ(i, p.getX(i) * q, y + (1 - b) * .7 * Math.max(0, 1 - y / 2), p.getZ(i) * q); } geo.computeVertexNormals();
  const q = grupo(g, 0, 2.5, 0); q.rotation.z = -.1; k.por(q, geo, pintura(t, .5, { side: T.DoubleSide }), 0, 0, 0); bola(k, q, cor("#ffd23a", .3), .42, 0, 6.1, 0); bola(k, q, cor("#ffffff", .2), 1.24, 0, 2.9, 2, 1.1, 1, .7); bola(k, q, cor("#e8402e", .2), .66, .1, 2.86, 2.74, 1, 1, .5); bola(k, q, cor("#17101f", .15), .36, .12, 2.86, 3.02, 1, 1, .5); bola(k, q, brilho("#ffffff", .8), .15, -.1, 3.12, 3.2);
  bola(k, q, cor("#2a1038", .6), 1, .1, 1, 3.02, 1.3, .5, .5); k.cabo(q, [[.2, 1, 3.3], [.3, .5, 4], [.5, -.5, 4.1], [.8, -1.1, 3.9]], .4, cor("#ff5a78", .4)); k.tubo(g, .3, 3, pe, 0, .5, 0, null, .36); k.caixa(g, 2, .34, 2.6, pe, 0, .5, .4, null, .1); [-.5, 1.3].forEach((z) => k.caixa(g, 1.8, .5, .4, pe, 0, 0, z, null, .06));
}
/** Despertador de números vermelhos, parado na meia-noite. */
export function relogio(k, g, hora = "00:00") {
  const t = textura(560, 220, (x) => { liso(x, 560, 220, "#14080c"); x.fillStyle = "#ff3a2a"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "900 150px Orbitron"; x.fillText(hora, 280, 116, 510); });
  k.caixa(g, 7.2, 3.6, 3, cor("#3a2f5c", .4), 0, 0, 0, null, .5); k.por(g, new T.PlaneGeometry(6.2, 2.5), acesa(t, 1), 0, 1.8, 1.52); k.caixa(g, 2.6, .4, 1, cor("#ffd23a", .35), 0, 3.5, 0, null, .16);
}
/** Nuvem carregada, com os pingos parados no ar. */
export function chuva(k, g, c = "#8f86c4") {
  nuvem(k, grupo(g, 0, 5, 0), c); const p = brilho("#7fd6ff", .35); [[-2, 2.6], [-.7, 1.5], [.7, 2.5], [2, 1.4], [-1.5, .3], [.2, -.1], [1.5, .4]].forEach(([x, y]) => bola(k, g, p, .22, x, y, .2, .8, 2.2, .8));
}

export const PISOS = {
  palco: () => ({ tampo: { map: textura(512, 512, (c) => { liso(c, 512, 512, "#dc8a00"); [[240, "#eda200"], [186, "#dc8a00"], [132, "#f2ae00"], [78, "#dc8a00"], [32, "#ffcc1a"]].forEach(([r, q]) => { c.fillStyle = q; c.beginPath(); c.arc(256, 256, r, 0, 7); c.fill(); }); }), w: 12, h: 12 }, frente: { map: textura(700, 256, (c) => ["#f4f4ee", "#ffe23a", "#3ad6e8", "#4fd85a", "#e85ad0", "#f0443a", "#3a5af0"].forEach((q, i) => { c.fillStyle = q; c.fillRect(i * 100, 0, 100, 256); })), w: 14, h: 5 } }),
  tribo: () => ({ tampo: { map: textura(512, 512, (c) => { liso(c, 512, 512, "#f2a24e"); for (let i = 0; i < 26; i++) { const x = acaso(i * 3.1) * 512, y = acaso(i * 7.7 + 2) * 512, r = 16 + acaso(i * 5.3) * 26; c.strokeStyle = i % 3 ? "#e58a3a" : "#ffc277"; c.lineWidth = 7; c.lineCap = "round"; [[0, 0], [-512, 0], [512, 0], [0, -512], [0, 512]].forEach(([a, b]) => { c.beginPath(); for (let j = 0; j < 22; j++) { const t = j * .5, s = r * (1 - j / 26); c.lineTo(x + a + Math.cos(t) * s, y + b + Math.sin(t) * s * .7); } c.stroke(); }); } }), w: 14, h: 14 }, frente: { map: terra("#3a2548", "#5c3d6c", "#241632", 6), w: 11, h: 5.4 } }),
};
