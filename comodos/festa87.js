import { novos, impressao, escrever } from "../moveis-novos.js";
import { raros } from "../moveis-raros.js";
import { proline } from "../controles-raros.js";
import { sorteio } from "../pecas.js";
import { RepeatWrapping } from "../lib/three.js";

const repete = (t) => { t.wrapS = t.wrapT = RepeatWrapping; return t; };
// Papel de parede listrado e a toalha de bolinhas
const parede = () => repete(impressao(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#a9dcea" : "#bce6f0"; g.fillRect(i * 64, 0, 64, h); } g.fillStyle = "#ffffff"; for (let i = 0; i < 16; i++) { const x = (i % 4) * 128 + 32, y = Math.floor(i / 4) * 128 + (i % 2) * 64 + 32; g.beginPath(); for (let j = 0; j < 10; j++) { const a = j * .628 - 1.57, r = j % 2 ? 7 : 16; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); } }));
const toalha = () => repete(impressao(1024, 1024, (g, w, h) => { const a = sorteio(12); g.fillStyle = "#fff8ea"; g.fillRect(0, 0, w, h); for (let i = 0; i < 64; i++) { const x = (i % 8) * 128 + 30 + a() * 68, y = Math.floor(i / 8) * 128 + 30 + a() * 68, r = 11 + a() * 15; g.fillStyle = ["#ff7a9c", "#ffc93a", "#58c0e0", "#8fd06a", "#c59af0"][i % 5]; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }));
const guarana = () => impressao(512, 160, (g, w, h) => { g.fillStyle = "#1f7a3a"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffd23f"; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 16, w, 16); [0, 256].forEach((x) => { escrever(g, "GUARANÁ", x + 128, 74, 190, 52, "#ffffff", 900); g.fillStyle = "#e0342a"; g.beginPath(); g.arc(x + 128, 118, 14, 0, 7); g.fill(); }); });
const papel = (k, fundo, cor) => k.mapa(impressao(256, 256, (g, w, h) => { g.fillStyle = fundo; g.fillRect(0, 0, w, h); g.strokeStyle = cor; g.lineWidth = 16; for (let i = -4; i < 9; i++) { g.beginPath(); g.moveTo(i * 44, 0); g.lineTo(i * 44 + 256, 256); g.stroke(); } }), .5);

// Festa de aniversário em casa, em 1987: o bolo, os docinhos, os balões e a turma na fila para jogar o Atari 7800.
export default function festa87(kit, tela) {
  const k = raros(novos(kit)), c = k.camada(0, 0), { plastico, liso, metal, letreiro } = k, CORES = ["#ff5a7a", "#ffc93a", "#3fa9e0", "#6fc24a", "#a878e8"];
  k.parede(c, parede(), { z: -23, u: 15, v: 15 }); k.mesa(c, toalha(), { u: 21, baixo: "#ffd9e2", rough: .74, gavetas: [] }); k.varalDeLetras(c, "PARABÉNS", -12, 14, 19.9, -22.4, CORES, { barriga: .8, t: 2.7 });
  const t = k.televisor(c, tela, { x: 3.4, z: -9.2, giro: -.1, w: 19.6, h: 14.2, d: 11, tela: [12, 9.2, -2.3, 7.5], corpo: plastico("#3a3a44", .46, .14), aro: plastico("#1a1a1e", .4), canto: .7, abaulado: .5 }); k.grade(t, 10, 7, 9.6, .08, { passo: .36, w: 3, h: .14, m: liso("#0d0d10", .8), emLinha: false, x0: 7 });
  [0, 1, 2, 3, 4, 5].forEach((i) => k.caixa(t, .84, .46, .18, plastico(i === 2 ? "#d9dce0" : "#56565f", .34), 6.45 + (i % 2) * 1.1, 7.2 - Math.floor(i / 2) * .74, .02, null, .07)); k.caixa(t, .5, .5, .22, plastico("#d8342a", .3), 7, 2.5, .02, null, .1); letreiro(t, "COLOR 20", .46, "#c9ccd6", -2.3, 1.5, .06, { de: "frente", peso: 800, espaco: 5 }); k.antena(t, -4.4, 14.2, -5, { t: .6 }); const av = k.plugues(t, -7.4, 1.8, .1, ["#c8c4ba"], -1); k.chapeuDeFesta(c, 10.6, 14.2, -12.8, .3, { t: 1, tomba: -.16 });
  k.baloes(c, [[-20.6, 19, -18, 2.9, "#ff5a7a"], [-15.6, 20.4, -19, 2.7, "#ffc93a"], [-18.4, 14.6, -17, 2.6, "#3fa9e0"]], [-17.6, 3, -16]); k.baloes(c, [[20, 18.6, -18, 2.9, "#6fc24a"], [24.4, 16, -17.4, 2.7, "#a878e8"], [16.6, 15.2, -19, 2.3, "#ffc93a"]], [20.4, 3, -16.4]); k.serpentina(c, -12.4, 22.6, -20.6, 8, "#ff8fb0"); k.serpentina(c, 14.6, 22.8, -20.6, 6, "#6fd0ee");
  k.bolo(c, -14.6, -7.4, { t: 1.02 }); k.docinhos(c, -15.6, 3, .22, { t: 1 }); k.garrafa(c, 16.6, -9.6, guarana(), { cor: "#2f8a44", tampa: "#ffd23f", giro: -.6 }); k.copinho(c, 20.4, -5.6, "#3fa9e0"); k.copinho(c, 15.6, -3.6, "#ff7a9c", { dentro: "#5a2410" }); k.presente(c, -21.6, -13.6, .3, [5, 4.4, 4.4], papel(k, "#ffe27a", "#ff9a3c"), "#e0482e"); k.linguaDeSogra(c, 14.4, 4.6, -.9);
  k.confetes(c, 90, -20, 20, -5, 11, CORES); const fio = k.controle(c, proline, -8.2, 7, .5, 1, [.34, 2.6]);
  return {
    fundo: "#a9dcea", ceu: ["#fff6ec", "#b89a8a", 1.06], sol: { cor: "#fff0d4", forca: 2.7, de: [-15, 20, 12], suave: 5 },
    pontos: [["#ffcf9a", 170, 2, 18, 10, 48], ["#ffc07a", 60, -14.6, 10, -5, 14]],
    reflexo: { parede: "#bfe2ec", mesa: "#fff2de", teto: "#fffaf0", lado: "#ffe2c0", outro: "#c8e4f4", forca: .46 },
    vista: { x: .6, y: 7, z: -4, alto: 27.5, largo: 29, elev: .27, nitido: 15 },
    tv: { frente: [3, 8, -11.2], brilho: 120 },
    cabo: { cor: "#17171a", caminho: [[2.2, .19, -5.4], [-2, .19, -6.2], [-5.4, .19, -6.8], ...av] },
    controle: { cor: "#17171a", raio: .1, caminho: [[-3.6, .12, 5.4], [-5, .12, 7.2], [-6.4, .12, 5], [-9, .12, 2.6], ...fio.map(([x, y, z]) => [x, Math.max(.12, y), z])] },
  };
}
