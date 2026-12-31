// Céus e paisagens pintados atrás das maquetes, no tamanho final da imagem.
import { acaso } from "./base.js";

const TAU = Math.PI * 2;

export const ceu = (g, w, h, cores) => { const d = g.createLinearGradient(0, 0, 0, h); cores.forEach(([p, c]) => d.addColorStop(p, c)); g.fillStyle = d; g.fillRect(0, 0, w, h); };
export const nuvem = (g, x, y, t, claro = "#ffffff", sombra = "#d5e6fb") => {
  const bolhas = [[0, 0, 9], [11, -5, 11], [24, -2, 10], [34, 2, 7], [-9, 3, 6]];
  [[sombra, 2.5], [claro, 0]].forEach(([c, d], n) => { g.fillStyle = c; g.beginPath(); bolhas.forEach(([a, b, r]) => { g.moveTo(x + (a + r) * t, y + b * t); g.arc(x + a * t, y + (b + d) * t, (r - n * .8) * t, 0, 7); }); g.roundRect(x - 15 * t, y + (1 + d) * t, 56 * t, 9 * t, 4.5 * t); g.fill(); });
};
/** Morro arredondado, com a luz de um lado e pintas ou listras. */
export const morro = (g, x, base, larg, alt, c, luz, sombra) => {
  const caminho = (m) => { g.beginPath(); g.moveTo(x - larg / 2 + m, base); g.bezierCurveTo(x - larg * .46 + m, base - alt * .8, x - larg * .26, base - alt + m, x, base - alt + m); g.bezierCurveTo(x + larg * .26, base - alt + m, x + larg * .46 - m, base - alt * .8, x + larg / 2 - m, base); g.closePath(); };
  g.fillStyle = sombra; caminho(0); g.fill(); g.save(); caminho(1.4); g.clip(); g.fillStyle = c; g.fillRect(x - larg, base - alt, larg * 2, alt);
  g.fillStyle = luz; g.beginPath(); g.ellipse(x - larg * .16, base - alt * .62, larg * .2, alt * .34, .35, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.ellipse(x - larg * .1, base - alt * .54, larg * .19, alt * .34, .35, 0, 7); g.fill();
  g.fillStyle = sombra; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + larg * (.12 + acaso(i + x) * .24), base - alt * (.12 + acaso(i * 3 + x) * .56), larg * .022, alt * .05, 0, 0, 7); g.fill(); } g.restore();
};
export const serra = (g, base, pontos, c, luz) => { // pontos: [x, altura, largura]
  pontos.forEach(([x, a, l]) => { g.fillStyle = c; g.beginPath(); g.moveTo(x - l, base); g.lineTo(x, base - a); g.lineTo(x + l, base); g.fill(); g.fillStyle = luz; g.beginPath(); g.moveTo(x - l, base); g.lineTo(x, base - a); g.lineTo(x + l * .1, base - a * .55); g.lineTo(x - l * .12, base - a * .4); g.lineTo(x - l * .02, base); g.fill(); });
};
export const sol = (g, x, y, r, c, aro) => { for (let i = 3; i > 0; i--) { g.globalAlpha = .16; g.fillStyle = aro; g.beginPath(); g.arc(x, y, r + i * r * .28, 0, 7); g.fill(); } g.globalAlpha = 1; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
export const predios = (g, base, lista, c, luzes, semente = 1) => lista.forEach(([x, l, a], n) => {
  g.fillStyle = c; g.fillRect(x, base - a, l, a); if (!luzes) return;
  for (let i = 0; i < Math.floor((l - 2) / 4); i++) for (let j = 0; j < Math.floor((a - 4) / 5); j++) if (acaso(i * 7 + j * 13 + n * 31 + semente) > .52) { g.fillStyle = luzes[Math.floor(acaso(i + j * 3 + n) * luzes.length)]; g.fillRect(x + 2 + i * 4, base - a + 4 + j * 5, 2, 2); }
});

// ---------- Paisagens dos jogos de 2001 em diante ----------

export const poligono = (g, c, pontos) => { g.fillStyle = c; g.beginPath(); pontos.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
export const bola = (g, c, x, y, rx, ry = rx) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); };

/** Mundo em forma de anel, que sobe do horizonte e se fecha no alto. */
export const anel = (g, x, base, rx, ry, e = 1) => { for (const [d, c, f] of [[1.5, "#2f6488", 1], [0, "#cfeae4", 1], [-.4, "#8ec6c0", .62]]) for (let i = 0; i <= 220; i++) { const a = Math.PI * i / 220, s = Math.sin(a); bola(g, c, x + Math.cos(a) * rx + d * Math.sign(Math.cos(a)) * -1, base - s * ry + d * .5, (1.6 + 5.4 * (1 - s) ** 1.2) * e * f); } for (let i = 0; i < 34; i++) { const a = Math.PI * acaso(i * 3 + 2), s = Math.sin(a), r = (.8 + 2.6 * (1 - s)) * e; bola(g, i % 3 ? "#5d9f78" : "#fdfff8", x + Math.cos(a) * rx, base - s * ry, r, r * .8); } };
export const arvoreSeca = (g, x, base, alt, c, semente = 1) => { g.strokeStyle = c; g.lineCap = "round"; const galho = (x0, y0, a, l, e, n) => { const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; g.lineWidth = e; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); if (n) [-1, 1].forEach((d) => galho(x1, y1, a + d * (.35 + acaso(semente + n * 3 + d + x0) * .4), l * .68, e * .62, n - 1)); }; galho(x, base, -Math.PI / 2, alt * .36, alt * .06, 4); };
/** Montanha com o topo branco. */
export const picos = (g, base, lista, c, luz, neve = "#ffffff") => { serra(g, base, lista, c, luz); lista.forEach(([x, a, l]) => poligono(g, neve, [[x, base - a], [x + l * .3, base - a * .7], [x + l * .14, base - a * .76], [x + l * .04, base - a * .64], [x - l * .1, base - a * .75], [x - l * .28, base - a * .72]])); };
export const respingo = (g, c, x, y, r, semente = 1) => { bola(g, c, x, y, r); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + acaso(i + semente), q = r * (1 + acaso(i * 3 + semente) * .7), e = r * (.2 + acaso(i * 5 + semente) * .2); g.strokeStyle = c; g.lineWidth = e; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); g.stroke(); bola(g, c, x + Math.cos(a) * q, y + Math.sin(a) * q, e * .8); } };
export const arcoIris = (g, x, y, r, e = 5) => ["#ff5f6a", "#ffa53a", "#ffe45a", "#6fe07a", "#4ab8ff", "#a87aff"].forEach((c, i) => { g.strokeStyle = c; g.lineWidth = e + .6; g.beginPath(); g.arc(x, y, r - i * e, Math.PI, 0); g.stroke(); });
export const fumaca = (g, x, y, c, passos = 7, r = 5, vento = 5) => { for (let i = 0; i < passos; i++) bola(g, c, x + i * vento * .8 + Math.sin(i * 1.7) * 3, y - i * r * 1.25, r * (.7 + i * .2)); };
export const pinheiros = (g, base, xs, alt, c) => xs.forEach((x, i) => { const a = alt * (.7 + acaso(i + x) * .5); [0, .28, .54].forEach((p) => poligono(g, c, [[x - a * (.24 - p * .2), base - a * p], [x, base - a * (p + .5)], [x + a * (.24 - p * .2), base - a * p]])); });
export const ondas = (g, y0, y1, w, c, luz) => { g.fillStyle = c; g.fillRect(0, y0, w, y1 - y0); g.fillStyle = luz; for (let i = 0; i < 46; i++) { const y = y0 + 3 + acaso(i * 3) * (y1 - y0 - 4); g.fillRect(acaso(i * 7) * w, Math.round(y), 5 + acaso(i) * 16 * ((y - y0) / (y1 - y0) + .3), 1.4); } };
/** Prédio em ruínas, com o topo quebrado. */
export const ruina = (g, x, base, l, a, c, luz, janelas) => { const p = [[x, base]]; for (let i = 0; i <= 5; i++) p.push([x + l * i / 5, base - a * (.76 + acaso(i * 3 + x) * .24)]); p.push([x + l, base]); poligono(g, c, p); g.fillStyle = luz; g.fillRect(x, base - a * .76, l * .2, a * .76); g.fillStyle = janelas; for (let i = 0; i < Math.floor(l / 6); i++) for (let j = 0; j < Math.floor(a * .7 / 8); j++) if (acaso(i * 5 + j * 3 + x) > .35) g.fillRect(x + 3 + i * 6, base - a * .7 + j * 8, 3, 4.4); };
