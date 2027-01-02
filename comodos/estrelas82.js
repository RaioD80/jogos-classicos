import { tabuas, impressao, escrever, liso2 } from "../moveis-novos.js";
import { antigos } from "../moveis-antigos.js";
import { sorteio } from "../pecas.js";
import { RepeatWrapping } from "../lib/three.js";

const estrela = (g, x, y, r, cor = "#ffe9a0") => { g.fillStyle = cor; g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, q = i % 2 ? r * .34 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); };
// Papel de parede com constelações. Cada uma: [x, y, tamanho, pontos, ligações]
const CONSTELACOES = [
  [60, 90, 300, [[.1, 0], [.72, .06], [.34, .46], [.45, .43], [.56, .4], [.2, .92], [.84, .88]], [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 1]]], // Órion
  [500, 60, 420, [[0, .2], [.2, .1], [.38, .2], [.56, .3], [.62, .52], [.94, .5], [.98, .24]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]], // Ursa Maior
  [110, 560, 240, [[0, .2], [.26, .56], [.5, .26], [.76, .6], [1, .16]], [[0, 1], [1, 2], [2, 3], [3, 4]]], // Cassiopeia
  [480, 470, 230, [[.5, 0], [.44, 1], [.06, .46], [.94, .36], [.64, .62]], [[0, 1], [2, 3]]], // Cruzeiro do Sul
  [760, 420, 220, [[.9, 0], [.7, .2], [.6, .46], [.5, .8], [.5, 1.2], [.66, 1.6], [1, 1.74], [1.1, 1.5]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]], // Escorpião
];
const ceuPintado = () => { const m = impressao(1024, 1024, (g, w, h) => {
  g.fillStyle = "#34599f"; g.fillRect(0, 0, w, h); const a = sorteio(82); for (let i = 0; i < 130; i++) { g.fillStyle = i % 3 ? "#b9cdf4" : "#ffe9a0"; g.globalAlpha = .4 + a() * .5; g.beginPath(); g.arc(a() * w, a() * h, 1.4 + a() * 2.6, 0, 7); g.fill(); } g.globalAlpha = 1;
  CONSTELACOES.forEach(([x, y, t, p, l]) => { g.strokeStyle = "#a9c2f2"; g.lineWidth = 3; g.setLineDash([12, 9]); l.forEach(([b, c]) => { g.beginPath(); g.moveTo(x + p[b][0] * t, y + p[b][1] * t); g.lineTo(x + p[c][0] * t, y + p[c][1] * t); g.stroke(); }); g.setLineDash([]); p.forEach(([b, c], i) => estrela(g, x + b * t, y + c * t, 15 + (i % 3) * 4)); });
}); m.wrapS = m.wrapT = RepeatWrapping; return m; };
// Noite bem limpa: a Via Láctea atrás da serra, com a cúpula do observatório
const viaLactea = () => impressao(640, 600, (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); [[0, "#0b1040"], [.6, "#2b2f86"], [1, "#a05a9a"]].forEach(([p, c]) => f.addColorStop(p, c)); g.fillStyle = f; g.fillRect(0, 0, w, h); const a = sorteio(7); g.save(); g.translate(w * .5, h * .4); g.rotate(-.72);
  [[190, .1, "#8a7af0"], [120, .15, "#c8a8ff"], [62, .2, "#ffe0f4"]].forEach(([q, o, c]) => { g.fillStyle = c; g.globalAlpha = o; g.beginPath(); g.ellipse(0, 0, 640, q, 0, 0, 7); g.fill(); }); for (let i = 0; i < 420; i++) { const b = (a() + a() + a() - 1.5) * 150; g.globalAlpha = .4 + a() * .6; g.fillStyle = i % 5 ? "#ffffff" : "#ffd9a0"; g.beginPath(); g.arc((a() - .5) * 1100, b, .8 + a() * 1.9, 0, 7); g.fill(); } g.restore();
  g.globalAlpha = 1; for (let i = 0; i < 90; i++) { g.fillStyle = "#ffffff"; g.globalAlpha = .4 + a() * .6; g.beginPath(); g.arc(a() * w, a() * h * .8, .8 + a() * 2, 0, 7); g.fill(); } g.globalAlpha = 1; [[120, 110, 12], [500, 90, 15], [430, 250, 10]].forEach((q) => estrela(g, ...q, "#fff6d8")); g.strokeStyle = "#ffffffcc"; g.lineWidth = 4; g.beginPath(); g.moveTo(250, 60); g.lineTo(350, 112); g.stroke();
  [["#3a2a6a", 150, .7, 60], ["#1a1640", 84, 2.2, 42]].forEach(([c, b, s, k]) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, h - b - Math.sin(x / 110 + s) * k * .6 - Math.sin(x / 41 + s * 2) * k * .24); g.lineTo(w, h); g.fill(); });
  g.fillStyle = "#e9e4f4"; g.fillRect(404, 430, 92, 50); g.beginPath(); g.arc(450, 432, 50, Math.PI, 0); g.fill(); g.fillStyle = "#1a1640"; g.fillRect(442, 384, 15, 50); g.fillStyle = "#ffcf6a"; g.fillRect(420, 450, 14, 18);
});
// Cartaz com as fases da Lua
const fases = () => impressao(560, 760, (g, w, h) => {
  g.fillStyle = "#14193f"; g.fillRect(0, 0, w, h); g.strokeStyle = "#e9c46a"; g.lineWidth = 6; g.strokeRect(22, 22, w - 44, h - 44); escrever(g, "FASES DA LUA", w / 2, 92, w * .76, 76, "#ffe9a0", 900); const a = sorteio(3); for (let i = 0; i < 70; i++) { g.fillStyle = "#ffffff"; g.globalAlpha = .3 + a() * .5; g.beginPath(); g.arc(40 + a() * (w - 80), 150 + a() * (h - 200), 1 + a() * 2, 0, 7); g.fill(); } g.globalAlpha = 1;
  const lua = (x, y, r, f) => { g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.fillStyle = "#2c3568"; g.fillRect(x - r, y - r, r * 2, r * 2); g.fillStyle = "#fff0c4"; g.beginPath(); const lado = f <= .5 ? 1 : -1, q = Math.cos((f <= .5 ? f : 1 - f) * Math.PI * 2); g.arc(x, y, r, -Math.PI / 2, Math.PI / 2, lado < 0); g.ellipse(x, y, Math.abs(q) * r, r, 0, Math.PI / 2, -Math.PI / 2, (q > 0) === (lado > 0)); g.fill(); g.restore(); };
  for (let i = 0; i < 8; i++) { const b = i / 8 * Math.PI * 2 - Math.PI / 2; lua(w / 2 + Math.cos(b) * 180, 420 + Math.sin(b) * 196, 44, i / 8 || .001); } lua(w / 2, 420, 88, .5); g.fillStyle = "#dcc68c"; [[-30, -24, 16], [26, 10, 22], [-18, 34, 13], [38, -34, 9]].forEach(([x, y, r]) => { g.beginPath(); g.arc(w / 2 + x, 420 + y, r, 0, 7); g.fill(); }); escrever(g, "MARÇO DE 1982", w / 2, 698, w * .5, 42, "#a9c2f2", 800);
});
// Mapa redondo do céu, daqueles de girar
const planisferio = () => liso2(720, 720, (g, w) => {
  const c = w / 2, a = sorteio(21), roda = (r, q) => { g.fillStyle = q; g.beginPath(); g.arc(c, c, r, 0, 7); g.fill(); }; roda(356, "#f2e2b8"); roda(300, "#1d2c6a"); g.strokeStyle = "#6f8ad8"; g.lineWidth = 2; [90, 170, 240].forEach((r) => { g.beginPath(); g.arc(c, c, r, 0, 7); g.stroke(); }); for (let i = 0; i < 12; i++) { const b = i * .5236; g.beginPath(); g.moveTo(c, c); g.lineTo(c + Math.cos(b) * 300, c + Math.sin(b) * 300); g.stroke(); g.save(); g.translate(c, c); g.rotate(b + .2618); escrever(g, ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"][i], 0, -326, 90, 34, "#5a3a1a", 900); g.restore(); }
  for (let i = 0; i < 90; i++) { const b = a() * 7, r = Math.sqrt(a()) * 286; g.fillStyle = i % 4 ? "#ffffff" : "#ffe27a"; g.beginPath(); g.arc(c + Math.cos(b) * r, c + Math.sin(b) * r, 2 + a() * 5, 0, 7); g.fill(); } g.strokeStyle = "#ffffffaa"; g.lineWidth = 3; [[200, 220, 260, 250, 300, 236, 340, 280], [420, 420, 470, 450, 520, 400, 560, 440], [250, 470, 300, 520, 350, 500]].forEach((p) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); });
});
const anotacoes = () => impressao(600, 780, (g, w, h) => { g.fillStyle = "#fbf4df"; g.fillRect(0, 0, w, h); g.strokeStyle = "#b9cbe8"; g.lineWidth = 2; for (let y = 120; y < h; y += 44) { g.beginPath(); g.moveTo(30, y); g.lineTo(w - 30, y); g.stroke(); } escrever(g, "Saturno, 23h10", w / 2, 76, 420, 58, "#27408a", 800); g.strokeStyle = "#27408a"; g.lineWidth = 7; g.save(); g.translate(w / 2, 300); g.rotate(-.3); g.beginPath(); g.ellipse(0, 0, 190, 54, 0, 0, 7); g.stroke(); g.fillStyle = "#f2d48a"; g.beginPath(); g.arc(0, 0, 98, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, 0, 190, 54, 0, .1, 3.04); g.stroke(); g.restore(); escrever(g, "dá para ver o anel!", w / 2, 520, 440, 52, "#c8382a", 800); escrever(g, "próxima noite: Júpiter", w / 2, 620, 460, 46, "#27408a", 700); });

// Quarto de quem gosta de estrelas, em 1982: o Vectrex divide a mesa com o telescópio, na noite mais limpa do ano.
export default function estrelas82(kit) {
  const k = antigos(kit), c = k.camada(0, 0), { metal } = k;
  k.parede(c, ceuPintado(), { u: 30, v: 30, rough: .9 }); k.mesa(c, tabuas({ cores: ["#dba868", "#d19c5a", "#e3b478"], escuro: "#8a5c2c", claro: "#f4d4a0", n: 6, semente: 18 }), { baixo: "#a8743c", puxador: "#3a5fb0", rough: .5 });
  k.janela(c, 12, 11.4, -13.6, 6.8, -22.9, viaLactea(), { cor: "#eef0f6", forca: 1 }); k.quadro(c, 6.6, 9, fases(), 13.4, 12.6, -22.8, { moldura: metal("#c9a24a", .3), giro: .03 });
  k.telescopio(c, -13.4, -8.6, .36, { t: .94 }); k.abajurDeLua(c, 9.6, 0, -14.6, 3.3, { forca: 1.5 }); k.sistemaSolar(c, 15.6, -5.4, { t: .92 }); k.foguete(c, -19.6, 0, -2.6, { t: .8 });
  k.lombadas(c, 17, 0, -18.6, [["#c8382a", 1.5, 9, "COSMOS", "#ffe9a0"], ["#27408a", 1.9, 10, "ATLAS DO CÉU", "#ffe9a0"], ["#e3a62e", 1.2, 8.4, "PLANETAS", "#3a2410"], ["#2f7d5a", 1.6, 9.4, "VIAGEM À LUA", "#f6ecd2"]], 5);
  k.chapa(c, 8.4, 8.4, k.mapa(planisferio(), .5, { transparent: true }), -11, .06, 4.6, { rx: -Math.PI / 2, rz: .5 }); k.caderno(c, 11.6, 6.4, -.3, anotacoes(), { w: 7.4, d: 9.6 }); k.lapisSolto(c, 10.6, 8.9, .5, "#d8402e");
  return {
    fundo: "#15255a", ceu: ["#dfe8ff", "#8a6a50", .95], sol: { cor: "#ffe6bc", forca: 2.7, de: [-13, 18, 13], suave: 4 },
    pontos: [["#ffd98a", 260, 9.4, 5, -10, 30], ["#8fb0ff", 240, -14, 13, -14, 36], ["#ffc860", 90, 15.6, 7.6, -3, 20]],
    reflexo: { parede: "#4a6fc0", mesa: "#d8a868", teto: "#3a4f8a", lado: "#ffe2b0", outro: "#9db8f4", forca: .46 },
    vista: { x: 0, y: 7.4, z: -4, alto: 27.5, largo: 29, elev: .25, nitido: 15 },
  };
}
