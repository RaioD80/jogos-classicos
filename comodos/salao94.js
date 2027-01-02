import { antigos } from "../moveis-antigos.js";
import { escrever, impressao } from "../moveis-novos.js";
import { laminado, salao } from "../moveis-salao.js";
import { panasonic } from "../controles-3do.js";
import { redondo } from "../pecas.js";

// Revista aberta: à esquerda o texto, à direita a foto do carro na pista
const reportagem = () => impressao(1100, 760, (g, w, h) => {
  g.fillStyle = "#f6f1e2"; g.fillRect(0, 0, w, h); g.fillStyle = "#c8202a"; g.fillRect(0, 0, w / 2, 112); escrever(g, "AUTO PISTA", 276, 60, 460, 76, "#fff6e0", 900); escrever(g, "260 POR HORA", 276, 170, 440, 62, "#1c2230", 900); g.fillStyle = "#8a8678"; for (let c = 0; c < 2; c++) for (let i = 0; i < 17; i++) g.fillRect(50 + c * 236, 226 + i * 24, i % 7 === 6 ? 130 : 210, 8); g.fillStyle = "#ffcf3a"; g.fillRect(50, 650, 446, 64); escrever(g, "TESTE COMPLETO", 273, 683, 400, 40, "#1c2230", 900);
  const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#3a8ad0"); d.addColorStop(.5, "#ffe2b0"); d.addColorStop(.52, "#5a5e6a"); d.addColorStop(1, "#33363f"); g.fillStyle = d; g.fillRect(560, 0, 540, h); g.fillStyle = "#4f9a4a"; g.fillRect(560, 350, 540, 46); g.fillStyle = "#f4efe0"; for (let i = 0; i < 4; i++) g.fillRect(590 + i * 140, 600 + i * 6, 84, 14); g.fillStyle = "rgba(0,0,0,.35)"; g.beginPath(); g.ellipse(828, 560, 236, 26, 0, 0, 7); g.fill();
  g.fillStyle = "#ffc21e"; g.beginPath(); [[600, 520], [604, 476], [700, 444], [770, 392], [884, 388], [960, 436], [1050, 440], [1056, 532], [600, 540]].forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](x, y)); g.fill(); g.fillStyle = "#16202c"; g.beginPath(); [[724, 442], [780, 402], [872, 400], [920, 438]].forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](x, y)); g.fill(); [[690, 538], [972, 538]].forEach(([x, y]) => { g.fillStyle = "#15151a"; g.beginPath(); g.arc(x, y, 42, 0, 7); g.fill(); g.fillStyle = "#cfd4da"; g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); }); g.fillStyle = "#ffc21e"; g.fillRect(1000, 410, 74, 12); g.fillRect(1030, 418, 10, 26); const s = g.createLinearGradient(520, 0, 580, 0); s.addColorStop(0, "rgba(60,50,30,0)"); s.addColorStop(.5, "rgba(60,50,30,.36)"); s.addColorStop(1, "rgba(60,50,30,0)"); g.fillStyle = s; g.fillRect(510, 0, 80, h);
});

// Noite de 1994 numa loja de carros importados: o vendedor liga o 3DO na TV da mesa, e o carro dos sonhos brilha atrás do vidro.
export default function salao94(kit, tela) {
  const k = salao(antigos(kit)), c = k.camada(0, 0), { plastico, liso, metal, caixa } = k, preto = plastico("#1b1c21", .36, .1);
  k.loja(c); k.mesa(c, laminado(), { u: 20, rough: .34, baixo: "#2a3238", gavetas: [] }); caixa(c, 120, .36, .3, metal("#dfe3e8", .12), 0, -.5, 12.5, null, .1);
  // Base de couro embaixo do controle
  k.laje(c, redondo(15.4, 10.6, .7), .12, plastico("#8c4424", .55, .34), -10, 0, 6.3, null, .05, 4);
  const t = k.televisor(c, tela, { x: 4.5, z: -9.2, giro: -.08, w: 18.6, h: 14.6, d: 11, tela: [13, 9.75, 0, 8.1], corpo: preto, aro: plastico("#101014", .3), canto: .9, quina: .34, abaulado: .3 }); [-7.7, 7.7].forEach((x) => k.repetir(t, k.gCaixa(1.1, .14, .06, .02), liso("#08080a", .8), Array.from({ length: 20 }, (_, i) => [x, 3.4 + i * .5, .1]))); caixa(t, .26, .18, .1, k.luz("#ff4a3a", 1.4), 6.9, 1.2, .06, null, .04); [3.4, 4.3, 5.2].forEach((x) => caixa(t, .6, .22, .12, plastico("#3a3c44", .4), x, 1.18, .04, null, .05)); k.letreiro(t, "PRISMA 29", .46, "#cfd4da", 0, 14, .04, { de: "frente", espaco: 4, peso: 800 }); const av = k.plugues(t, -7.9, 1.2, .1, ["#e8c22e", "#e8e4da", "#c8281e"], -1);
  // Atrás: carrinho de coleção, capacete e o tijolão. Na frente: pêndulo, revista e a chave.
  k.expositor(c, -15.2, -11.6, .36, { cor: "#ffc21e", escura: "#a86a08", placa: "RIVAL" }, { t: .84 }); k.capacete(c, 19, 0, -12.6, -.42, { t: 1.02 }); k.tijolao(c, 15.6, -6.2, -.36, { t: .94 }); k.pendulo(c, -14.4, -2.6, .34, { t: .74 });
  k.revista(c, 14.4, 2.8, -.14, reportagem()); k.chaveDeCarro(c, 9.6, 8, .22, { t: .96 });
  const fio = k.controle(c, panasonic, -9.4, 6.6, .12, .9, [.5, 1.5]);
  return {
    fundo: "#0f2a32", ceu: ["#eaf6ff", "#4a5a60", .86], sol: { cor: "#fff3e0", forca: 2.3, de: [-10, 22, 13], suave: 4 },
    pontos: [["#fff0d2", 900, -20, 14, -36, 60], ["#ffd9a0", 120, 6, 16, -14, 30], ["#cfeaff", 110, 2, 18, 12, 40]],
    reflexo: { parede: "#2f6a74", mesa: "#b9bdbd", teto: "#fff8e8", lado: "#ffe9c4", outro: "#8ad0e0", forca: .5 },
    vista: { x: .2, y: 6.7, z: -3.4, alto: 26.6, largo: 28.4, elev: .27, nitido: 15 },
    tv: { frente: [4.6, 7.9, -11], brilho: 96 },
    cabo: { cor: "#1b1b1f", caminho: [[.5, .14, -6.9], [-1.8, .14, -7.5], [-4.2, .3, -8], ...av] },
    controle: { cor: "#1b1b1f", raio: .12, caminho: [...fio.map(([x, y, z]) => [x, Math.max(.2, y), z])] },
  };
}
