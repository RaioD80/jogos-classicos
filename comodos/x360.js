import { tabuas, impressao, escrever, cidade, cartaz, liso2, modernos } from "../moveis-modernos.js";
import * as CONTROLES from "../controles-modernos.js";

// Tijolos aparentes, com a massa clara entre eles.
const tijolos = () => liso2(1024, 1024, (g, w, h) => {
  let s = 7; const a = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }, tons = ["#6f3a2d", "#7b4535", "#613026", "#87513e", "#734031", "#552b22"], bw = 128, bh = 51.2;
  g.fillStyle = "#4b3a33"; g.fillRect(0, 0, w, h);
  for (let j = 0; j < 20; j++) for (let i = -1; i < 9; i++) { const x = i * bw + (j % 2) * 64, y = j * bh; g.fillStyle = tons[Math.floor(a() * 6)]; const vizinho = j % 2 && (i === -1 || i === 7); if (vizinho) g.fillStyle = tons[j % 6]; g.beginPath(); g.roundRect(x + 4, y + 4, bw - 8, bh - 8, 5); g.fill(); g.globalAlpha = .16; g.fillStyle = "#ffcfae"; g.fillRect(x + 8, y + 5, bw - 16, 3); g.fillStyle = "#1a0d08"; g.fillRect(x + 8, y + bh - 9, bw - 16, 4); for (let k = 0; k < 7; k++) { g.globalAlpha = .07 + a() * .12; g.fillStyle = a() > .5 ? "#2a140d" : "#d9a489"; g.fillRect(x + 8 + a() * (bw - 30), y + 8 + a() * (bh - 22), 4 + a() * 16, 2 + a() * 6); } g.globalAlpha = 1; }
});

// Copo de macarrão instantâneo, com o garfo dentro.
function macarrao(k, pai, x, z) {
  const g = k.grupo(pai, x, 0, z, .5), papel = impressao(700, 340, (c, w, h) => { c.fillStyle = "#f3e6cc"; c.fillRect(0, 0, w, h); c.fillStyle = "#c8342a"; c.fillRect(0, 0, w, 96); c.fillRect(0, h - 30, w, 30); [175, 525].forEach((o) => { escrever(c, "MACARRÃO", o, 50, 300, 56, "#ffe39a"); c.strokeStyle = "#e8a92e"; c.lineWidth = 12; [0, 1, 2].forEach((i) => { c.beginPath(); for (let u = -110; u <= 110; u += 8) c.lineTo(o + u, 170 + i * 34 + Math.sin(u * .09 + i) * 12); c.stroke(); }); escrever(c, "3 MINUTOS", o, 284, 240, 30, "#7a2a20", 700); }); });
  k.torno(g, [[1.5, 0], [2.25, 4.4], [2.4, 4.5], [2.25, 4.62], [2.1, 4.4], [1.9, 3.4], [0, 3.4]], k.mapa(papel, .6)); k.repetir(g, k.gTubo(.12, .3, .12, .05), k.plastico("#f0cf7c", .6), Array.from({ length: 70 }, (_, i) => { const r = Math.sqrt((i + .5) / 70) * 1.75, a = i * 2.4; return [Math.cos(a) * r, 3.36, Math.sin(a) * r, a, 1.3, i * .3, 1.5]; }));
  const f = k.grupo(g, .5, 3.2, .2); f.rotation.set(-.25, .4, -.42); k.caixa(f, .34, 4.6, .12, k.plastico("#f7f4ec", .4), 0, 0, 0, null, .05); k.encostar(pai, 3.6, 3.6, x, z);
}

// Apartamento de estudante em 2007, à noite: tijolo aparente, luzinhas, a primeira TV de tela fina e macarrão instantâneo.
export default function apartamento(kit, tela) {
  const k = modernos(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k, T = [3.3, -9];
  k.parede(c, tijolos(), { u: 26, v: 26, rough: .85 });
  k.mesa(c, tabuas({ cores: ["#4a3429", "#543b2e", "#432e24", "#5b4133"], escuro: "#241711", claro: "#7a5a47", n: 3, semente: 37, fresta: .4 }), { baixo: "#2e201a", rough: .36, puxador: "#b9bec6" });
  k.janela(c, 15, 15, -10.4, 7.4, -22.8, cidade({ ceu: ["#0b1030", "#1b2458", "#3a3a7c", "#6a4a86", "#a8607c"], predios: ["#1c2450", "#0d1230"], janelas: "#ffd98a", estrelas: 60, semente: 11 }), { cor: "#23201f", forca: 1.05 });
  k.quadro(c, 6.6, 8.8, cartaz("#1b1a1c", (g, w) => { g.fillStyle = "#b3261d"; g.save(); g.translate(w / 2, 250); for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(-26, -118); g.lineTo(-17, -166); g.lineTo(17, -166); g.lineTo(26, -118); g.fill(); } g.beginPath(); g.arc(0, 0, 126, 0, 7); g.fill(); g.fillStyle = "#1b1a1c"; g.beginPath(); g.arc(0, 0, 66, 0, 7); g.fill(); g.restore(); g.strokeStyle = "#e9dcc6"; g.lineWidth = 9; g.beginPath(); g.moveTo(92, 408); g.lineTo(328, 92); g.stroke(); g.fillStyle = "#e9dcc6"; for (let i = 0; i < 13; i++) { const v = i / 13; g.save(); g.translate(96 + v * 226, 402 - v * 304); g.rotate(-.93); g.beginPath(); g.moveTo(-7, 0); g.lineTo(7, 0); g.lineTo(0, -17); g.fill(); g.restore(); } }, "SERRA E AÇO", "#e9dcc6"), 19.4, 14.8, -22.7, { giro: .02 });
  k.lampadas(c, [[-24, 19.6, -22], [-16, 17.6, -21.6], [-7, 19.3, -21.8], [2, 17.7, -21.6], [11, 19.4, -21.8], [20, 17.4, -21.6], [28, 19.6, -22]], 26, ["#ffcf7a"], { r: .32, forca: 2.2 });
  // Primeira TV de tela fina, com a faixa prateada dos alto-falantes embaixo
  const t = k.tvFina(c, tela, { x: T[0], z: T[1], giro: -.06, w: 21.4, borda: 1.05, queixo: 2.9, d: 2.6, cor: "#101013" });
  k.caixa(t.g, 22, 1.35, .2, metal("#c3c7d0", .4), 0, t.base + .45, .02, null, .08); k.repetir(t.g, k.gTubo(.09, .02, .09, .002), liso("#2b2d33", .9), Array.from({ length: 150 }, (_, i) => { const l = i % 2 ? 1 : -1, n = Math.floor(i / 2); return [l * (4.4 + (n % 25) * .24), t.base + .78 + Math.floor(n / 25) * .3, .225, 0, Math.PI / 2]; }));
  k.letreiro(t.g, "FULL HD", .5, "#3a3c44", 0, t.base + 1.12, .235, { de: "frente", peso: 800, espaco: 6 }); k.caixa(t.g, .24, .24, .06, luz("#46b4ff", 1.6), 9.9, t.base + 2.2, .03, null, .05);
  // Fonte do console: é quase um tijolo, com uma luz verde
  const fonte = k.camada(0, 0), f = k.grupo(fonte, -10.2, 0, -5.4, .5), fm = plastico("#7f8288", .5); k.caixa(f, 3.2, 2.2, 7.4, fm, 0, 0, 0, null, .3); k.repetir(f, k.gCaixa(2.4, .03, .12, .01), liso("#3a3c41", .9), Array.from({ length: 9 }, (_, i) => [0, 2.19, -2.4 + i * .34])); k.caixa(f, .5, .2, .1, luz("#7be04a", 1.8), .8, 1.3, 3.68, null, .04); k.encostar(fonte, 3.4, 7.6, -10.2, -5.4, .5);
  k.cabo(fonte, [[-8.5, .8, -2.2], [-8, .3, -1.2], [-6.6, .2, -1.6], [-5.6, .2, -4.4], [-4.4, .3, -6], [-1, .3, -7]], .2, plastico("#5d6066", .5));
  k.fone(c, -10.4, 5.3, .5, { detalhe: "#6fd13a" }); macarrao(k, c, 14.4, .4); k.lata(c, 11.4, -3.4, "#151518", "#7be04a", "RAIO", { giro: -.5 }); k.lata(c, 13.9, -5.2, "#151518", "#7be04a", "RAIO", { giro: .3 });
  k.capas(c, 14.2, -11.2, -.22, [["#8a1f1a", "SERRA E AÇO"], ["#1f4f8a", "ANEL DE GELO"], ["#2a2a2e", "CIDADE LIVRE"], ["#c97a1c", "CORRIDA TOTAL"], ["#5a2f7a", "REINO PERDIDO", -.12]], { cor: "#7cc142", tarja: "#e9ebee" });
  k.livros(c, -14.2, -12.6, .2, [["#2f5f8a", 7.4, 1.3, "CÁLCULO II"], ["#8a3a2a", 6.9, 1.1, "FÍSICA", .12], ["#3a6b4a", 6.4, .9, "HISTÓRIA", -.1]]);
  k.controle(c, CONTROLES.x360, 7.8, 7.1, -.24, .84, [0, 0]);
  return {
    fonte, fundo: "#2a1d1c", ceu: ["#a9b4e8", "#5a3a30", .62], sol: { cor: "#ffe0bd", forca: 2.4, de: [-9, 17, 10], suave: 4 },
    pontos: [["#ffb45e", 260, -2, 21, -15, 40], ["#ffb45e", 190, 18, 19, -14, 36], ["#7a8cff", 130, -16, 12, -4, 34], ["#8be04a", 14, -8.6, 2, -1.4, 9]],
    reflexo: { parede: "#8a5a48", mesa: "#4a3429", teto: "#ffdba8", lado: "#ffc07a", outro: "#a9b4ff", forca: .44 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [T[0] - .6, 9, -5.4], brilho: 170 },
    cabo: { cor: "#8d9096", plugue: "#8d9096", raio: .17, caminho: [[-3.6, .19, -8.4], ...k.atras(-1.6, T[1])] },
  };
}
