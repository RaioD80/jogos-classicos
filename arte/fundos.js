// Céus e paisagens pintados atrás das maquetes, no tamanho final da imagem.
import { acaso } from "./base.js";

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
