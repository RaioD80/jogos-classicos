// A estrada do Need for Speed, com desenhos nossos: a polícia, a placa de curva, o cone e a serra na beira do mar. Base em y = 0, k é o kit de peças.
import { T, textura } from "./base.js";
import { cor, grupo, liso } from "./objetos.js";
import { bola as B, nuvem, poligono } from "./fundos.js";
import { esporte } from "../carros.js";
import { sorteio } from "../pecas.js";

const aceso = (base, luz, f = 1) => cor(base, .3, { emissive: luz, emissiveIntensity: f });

/** Barra de luzes, vermelha de um lado e azul do outro. Comprida em z. */
export function sirene(k, g, larg = 3) {
  const preto = cor("#1a1b22", .5); k.caixa(g, .8, .16, larg, preto, 0, 0, 0, null, .06); [[-1, "#c01824", "#ff3040"], [1, "#1a3fd0", "#4a86ff"]].forEach(([l, c, e]) => { k.caixa(g, .66, .5, larg * .4, aceso(c, e, .9), 0, .12, l * larg * .27, null, .16); k.caixa(g, .3, .12, larg * .3, aceso("#ffffff", "#ffe6e6", .5), .1, .58, l * larg * .27, null, .05); }); k.caixa(g, .6, .4, larg * .12, cor("#eef1f6", .3), 0, .12, 0, null, .08);
}
/** Carro da polícia: o mesmo carro, preto e branco, com a sirene no teto. Anda para +x. */
export function policia(k, g, o = {}) { const c = esporte(k, g, { cor: "#f2f1ec", escura: "#171a26", rodas: "#3a3d48", pontas: "#20243a", asa: false, farois: 1.2, placa: "190", ...o }); sirene(k, grupo(g, -.95, 2.86, 0), 2.6); return c; }
/** Cone de trânsito. */
export function cone(k, g) {
  const m = cor("#ff6a1e", .5), b = cor("#fbf7ee", .45); k.caixa(g, 2.5, .3, 2.5, m, 0, 0, 0, null, .12); [[.98, .8, .3, 1.1, m], [.78, .6, 1.4, .8, b], [.6, .42, 2.2, .7, m], [.42, .28, 2.9, .6, b], [.28, .16, 3.5, .5, m]].forEach(([r1, r2, y, h, c]) => k.por(g, new T.CylinderGeometry(r2, r1, h, 32), c, 0, y + h / 2, 0)); k.por(g, new T.SphereGeometry(.16, 20, 12), m, 0, 4, 0);
}
/** Placa de curva fechada, com as setas apontando para a esquerda (lado = 1) ou para a direita (-1). */
export function curva(k, g, alt = 6.4, lado = 1) {
  const ferro = cor("#aab4c4", .3, { metalness: .6 }), am = cor("#ffc61a", .45), p = cor("#1b1a26", .5); [-1.3, 1.3].forEach((x) => k.tubo(g, .16, alt - .4, ferro, x, 0, -.2)); k.caixa(g, 5.2, 3.3, .24, p, 0, alt - 3.3, 0, null, .2); k.caixa(g, 4.9, 3, .3, am, 0, alt - 3.15, 0, null, .16);
  const s = new T.Shape(); [[.62, 1.1], [-.46, 0], [.62, -1.1], [-.24, -1.1], [-1.32, 0], [-.24, 1.1]].forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](x * lado, y)); s.closePath(); [-1.05, 1.15].forEach((x) => { const q = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .1, bevelEnabled: false }), p); q.position.set(x * lado + .1 * lado, alt - 1.65, .14); g.add(q); });
}

/** Serra na beira do mar: céu de fim de tarde, ilhas, penhasco com pinheiros e a mureta. Repete a cada w. sol: 0 a 1. n: penhascos. */
export function costa(g, w, base, e = 1, { sol = .62, n = 2, tarde = false } = {}) {
  const volta = (x, r, fn) => [-w, 0, w].forEach((d) => { if (x + d > -r && x + d < w + r) fn(x + d); }), a = sorteio(77), d = g.createLinearGradient(0, 0, 0, base - 44 * e); (tarde ? [[0, "#4a2a86"], [.4, "#d0487e"], [.74, "#ff8a4a"], [1, "#ffd98a"]] : [[0, "#1d74cc"], [.56, "#62bdf0"], [1, "#ffeec6"]]).forEach((q) => d.addColorStop(...q)); g.fillStyle = d; g.fillRect(0, 0, w, base);
  volta(w * sol, 90 * e, (x) => { const y = base - 92 * e; [[52, "1c"], [38, "2c"], [27, "44"]].forEach(([r, o]) => B(g, `#fff3b0${o}`, x, y, r * e)); B(g, "#fff6c8", x, y, 17 * e); }); [[.08, 128, 1.1], [.36, 150, .9], [.9, 136, 1]].forEach(([x, y, t]) => volta(w * x, 60 * e, (q) => nuvem(g, q, base - y * e, t * e)));
  // Mar: ilhas ao longe, faixas de cor e brilhos
  const M = base - 50 * e; [[.14, 46, 15], [.3, 30, 10], [.74, 54, 18]].forEach(([x, l, h]) => volta(w * x, l * e, (q) => poligono(g, tarde ? "#8a3f7e" : "#6f9fd0", [[q - l * e, M + 1], [q - l * .5 * e, M - h * .6 * e], [q - l * .1 * e, M - h * e], [q + l * .36 * e, M - h * .5 * e], [q + l * e, M + 1]]))); const m = g.createLinearGradient(0, M, 0, base); (tarde ? [[0, "#ffb86a"], [.3, "#b0487a"], [1, "#4a2a70"]] : [[0, "#bfeaf2"], [.22, "#3fb2d6"], [1, "#1673a8"]]).forEach((q) => m.addColorStop(...q)); g.fillStyle = m; g.fillRect(0, M, w, base - M + 4); for (let i = 0; i < 46; i++) { const y = M + 3 * e + a() * 40 * e, l = (4 + a() * 14) * e * (.5 + (y - M) / (50 * e)); g.fillStyle = tarde ? "#ffe0a888" : "#ffffff77"; g.fillRect(a() * (w - l), y, l, 1.3 * e); }
  // Penhascos com a estrada entalhada, e pinheiros em cima
  for (let i = 0; i < n; i++) { const X = (i + .5) * w / n + (i % 2 ? 12 : -8) * e, L = Math.min(w / n * .74, 104 * e), H = (i % 2 ? 62 : 84) * e, c = tarde ? ["#7a3a5a", "#a8506a", "#5a2a50", "#2f6a4a", "#3f8a56"] : ["#c98a4e", "#e8b878", "#9a6238", "#3f9a4a", "#6cc25a"];
    volta(X, L, (x) => { const T1 = base - H; poligono(g, c[0], [[x - L * .5, base + 2], [x - L * .44, T1 + 30 * e], [x - L * .3, T1 + 8 * e], [x + L * .06, T1], [x + L * .34, T1 + 14 * e], [x + L * .46, T1 + 40 * e], [x + L * .54, base + 2]]); poligono(g, c[1], [[x - L * .44, T1 + 30 * e], [x - L * .3, T1 + 8 * e], [x - L * .16, T1 + 5 * e], [x - L * .24, T1 + 34 * e], [x - L * .18, base + 2], [x - L * .5, base + 2]]); [[.02, 20, .07], [.2, 26, .06], [.34, 40, .05]].forEach(([q, y, t]) => poligono(g, c[2], [[x + L * q, T1 + y * e], [x + L * (q + t), T1 + (y + 6) * e], [x + L * (q + t * .7), base + 2], [x + L * (q - t * .4), base + 2]])); poligono(g, c[3], [[x - L * .47, T1 + 33 * e], [x - L * .31, T1 + 5 * e], [x + L * .06, T1 - 5 * e], [x + L * .36, T1 + 10 * e], [x + L * .48, T1 + 42 * e], [x + L * .3, T1 + 22 * e], [x + L * .06, T1 + 8 * e], [x - L * .26, T1 + 16 * e]]); poligono(g, c[4], [[x - L * .31, T1 + 5 * e], [x + L * .06, T1 - 5 * e], [x + L * .36, T1 + 10 * e], [x + L * .05, T1 + 1 * e]]);
      [[-.26, 24, 6], [-.12, 32, 2], [.04, 38, -3], [.18, 28, 2], [.32, 22, 10]].forEach(([q, h, y]) => { const px = x + L * q, py = T1 + y * e; g.fillStyle = "#5a3a24"; g.fillRect(px - 1.3 * e, py - 4 * e, 2.6 * e, 7 * e); [[0, 9], [.3, 7], [.58, 5]].forEach(([s, r]) => { poligono(g, tarde ? "#1f4a40" : "#1f7a4a", [[px - r * e, py - (3 + h * s * .86) * e], [px + r * e, py - (3 + h * s * .86) * e], [px, py - (3 + h * (s + .44)) * e]]); poligono(g, tarde ? "#2f6a52" : "#3fa860", [[px - r * e, py - (3 + h * s * .86) * e], [px - r * .2 * e, py - (3 + h * s * .86) * e], [px, py - (3 + h * (s + .44)) * e]]); }); }); }); }
  // Beira da estrada: capim, mureta de metal e os postes dela
  g.fillStyle = tarde ? "#4a5a3a" : "#7ab84e"; g.fillRect(0, base - 13 * e, w, 16 * e); g.fillStyle = tarde ? "#6a7a44" : "#a4d866"; g.fillRect(0, base - 13 * e, w, 2.4 * e); const P = w / Math.round(w / (34 * e)); for (let x = P / 2; x < w; x += P) { g.fillStyle = "#6a7280"; g.fillRect(x - 2 * e, base - 21 * e, 4 * e, 20 * e); } [[-25, 11, "#8c95a4"], [-25, 4.4, "#eef2f6"], [-19, 3, "#c2c9d4"]].forEach(([y, h, c]) => { g.fillStyle = c; g.fillRect(0, base + y * e, w, h * e); }); for (let x = P / 2; x < w; x += P) { g.fillStyle = "#ff9a2a"; g.fillRect(x - 1.8 * e, base - 22 * e, 3.6 * e, 4 * e); }
}
// Asfalto com a faixa dupla amarela e a beirada branca
const asfalto = (c, w, h) => { const a = sorteio(31); liso(c, w, h, "#4a4c5c"); for (let i = 0; i < 1500; i++) { const t = 2 + a() * 5; c.fillStyle = a() > .5 ? "#5a5c6e" : "#3d3f4e"; c.fillRect(a() * w, a() * h, t, t * .7); } c.fillStyle = "#ffc93a"; c.fillRect(0, h * .46, w, h * .022); c.fillRect(0, h * .52, w, h * .022); c.fillStyle = "#f4f1e6"; c.fillRect(w * .1, h * .93, w * .5, h * .03); };
export const PISOS = { estrada: () => ({ tampo: { map: textura(1024, 1024, (c) => asfalto(c, 1024, 1024)), w: 20, h: 20, brilho: .92 }, frente: { map: textura(256, 256, (c) => { liso(c, 256, 256, "#3a3444"); c.fillStyle = "#f4f1e6"; c.fillRect(0, 0, 256, 26); for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? "#e83a34" : "#f4f1e6"; c.fillRect(i * 64, 26, 64, 54); } c.fillStyle = "#1f1b28"; c.fillRect(0, 80, 256, 10); }), w: 8, h: 5 } }) };
