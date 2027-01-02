import { escrever, impressao } from "../moveis-novos.js";
import { antigos } from "../moveis-antigos.js";
import { comFuros, redondo, sorteio } from "../pecas.js";
import { channelf } from "../controles-antigos.js";
import { RepeatWrapping } from "../lib/three.js";

const repete = (t) => { t.wrapS = t.wrapT = RepeatWrapping; return t; };

// Parede de madeira clara, em réguas de pé
const lambri = () => repete(impressao(1024, 1024, (g, w, h) => {
  const a = sorteio(76), n = 8, L = w / n; for (let i = 0; i < n; i++) { g.fillStyle = ["#dcb98a", "#d3ad7c", "#e2c194", "#d8b382"][i % 4]; g.fillRect(i * L, 0, L, h); for (let j = 0; j < 26; j++) { const x = i * L + a() * L; g.strokeStyle = a() > .4 ? "#a5763f" : "#f2dab4"; g.globalAlpha = .1 + a() * .24; g.lineWidth = 1 + a() * 3; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + a() * 14 - 7, h * .3, x + a() * 14 - 7, h * .7, x, h); g.stroke(); } g.globalAlpha = 1; g.fillStyle = "#7a5028"; g.fillRect(i * L, 0, 6, h); g.fillStyle = "#f0d6ac"; g.fillRect(i * L + 6, 0, 3, h); }
}));
// Lá fora: montanhas com neve, lago e pinheiros, de manhã cedo
const serra = () => impressao(1480, 740, (g, w, h) => {
  const ceu = g.createLinearGradient(0, 0, 0, h * .62); [[0, "#6fb7dd"], [.55, "#ffe0b0"], [1, "#ffc98a"]].forEach(([p, c]) => ceu.addColorStop(p, c)); g.fillStyle = ceu; g.fillRect(0, 0, w, h); g.fillStyle = "#fff6d8"; g.beginPath(); g.arc(1010, 250, 58, 0, 7); g.fill();
  const pico = (c, neve, ...p) => p.forEach(([x, y, l]) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, 440); g.lineTo(x - l, 440); g.fill(); if (!neve) return; g.fillStyle = neve; const t = .34; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l * t, y + (440 - y) * t); g.lineTo(x + l * .17, y + (440 - y) * .27); g.lineTo(x + l * .04, y + (440 - y) * .4); g.lineTo(x - l * .12, y + (440 - y) * .28); g.lineTo(x - l * t, y + (440 - y) * t); g.fill(); });
  pico("#9db4cc", "#fff7ea", [250, 150, 330], [760, 120, 360], [1230, 170, 340]); pico("#6f8fae", "#ffffff", [480, 200, 300], [1420, 210, 280], [20, 230, 260]); const agua = g.createLinearGradient(0, 430, 0, 640); agua.addColorStop(0, "#ffd9a0"); agua.addColorStop(.4, "#7fc0d6"); agua.addColorStop(1, "#3a8fae"); g.fillStyle = agua; g.fillRect(0, 436, w, 210);
  g.fillStyle = "#fff3d0"; for (let i = 0; i < 16; i++) { g.globalAlpha = .7 - i * .035; g.fillRect(1010 - 20 - i * 3 + Math.sin(i * 2) * 22, 446 + i * 11, 44 + i * 5, 4); } g.globalAlpha = 1; const pinheiro = (x, y, t, c) => { g.fillStyle = "#4a2f1c"; g.fillRect(x - 5 * t, y - 14 * t, 10 * t, 20 * t); g.fillStyle = c; [0, 1, 2, 3].forEach((i) => { g.beginPath(); g.moveTo(x, y - (200 - i * 34) * t); g.lineTo(x + (24 + i * 15) * t, y - (110 - i * 32) * t); g.lineTo(x - (24 + i * 15) * t, y - (110 - i * 32) * t); g.fill(); }); };
  g.fillStyle = "#3f7a4a"; g.beginPath(); g.ellipse(200, 470, 420, 40, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(1420, 462, 260, 30, 0, 0, 7); g.fill(); for (let i = 0; i < 15; i++) pinheiro(i * 42, 474 - Math.sin(i) * 9, .42 + (i * 37 % 10) * .018, i % 2 ? "#2f6a42" : "#3a7a4a"); for (let i = 0; i < 7; i++) pinheiro(1240 + i * 42, 470, .38 + (i * 23 % 10) * .02, i % 2 ? "#2f6a42" : "#3a7a4a");
  g.fillStyle = "#5f9a4a"; g.beginPath(); g.ellipse(w / 2, 760, w * .7, 150, 0, 0, 7); g.fill(); pinheiro(90, 700, 1.7, "#1f5234"); pinheiro(1290, 720, 1.9, "#1f5234"); pinheiro(1410, 700, 1.5, "#28603c"); g.fillStyle = "#e8602a"; g.beginPath(); g.moveTo(420, 560); g.lineTo(560, 690); g.lineTo(290, 690); g.fill(); g.fillStyle = "#b8401a"; g.beginPath(); g.moveTo(420, 560); g.lineTo(446, 690); g.lineTo(394, 690); g.fill();
});
const xadrez = (fundo, a, b, c, n = 4) => impressao(512, 512, (g, w, h) => { const p = w / n; g.fillStyle = fundo; g.fillRect(0, 0, w, h); [[a, .1, .42, .55], [b, .62, .16, .6], [c, .86, .05, .95]].forEach(([q, de, l, f]) => { g.fillStyle = q; g.globalAlpha = f; for (let i = 0; i < n; i++) { g.fillRect((i + de) * p, 0, l * p, h); g.fillRect(0, (i + de) * p, w, l * p); } }); g.globalAlpha = 1; });
const formica = () => repete(impressao(768, 768, (g, w, h) => { const a = sorteio(19); g.fillStyle = "#ece3d0"; g.fillRect(0, 0, w, h); for (let i = 0; i < 49; i++) { g.save(); g.translate((i % 7 + .3 + a() * .4) * w / 7, (Math.floor(i / 7) + .3 + a() * .4) * h / 7); g.rotate(a() * 6.28); g.strokeStyle = ["#d99a3a", "#c0603a", "#4f9a94"][i % 3]; g.globalAlpha = .5; g.lineWidth = 11; g.lineCap = "round"; g.beginPath(); g.arc(0, 0, 27, .5, 2.64); g.stroke(); g.restore(); } g.globalAlpha = 1; }));
// Mapa da viagem, com o caminho marcado a caneta
const rota = () => impressao(1260, 800, (g, w, h) => {
  g.fillStyle = "#f2e8c8"; g.fillRect(0, 0, w, h); g.fillStyle = "#b9d6a0"; g.beginPath(); g.ellipse(300, 210, 260, 150, .3, 0, 7); g.fill(); g.beginPath(); g.ellipse(960, 560, 280, 190, -.4, 0, 7); g.fill(); g.fillStyle = "#8cc4d8"; g.beginPath(); g.ellipse(720, 250, 130, 74, .4, 0, 7); g.fill(); g.lineCap = g.lineJoin = "round"; const linha = (c, l, ...p) => { g.strokeStyle = c; g.lineWidth = l; g.beginPath(); p.forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](x, y)); g.stroke(); };
  linha("#8cc4d8", 12, [720, 300], [620, 460], [660, 640], [560, 800]); linha("#d8b04a", 10, [0, 470], [260, 430], [520, 520], [860, 410], [1260, 440]); linha("#d8b04a", 10, [420, 0], [470, 250], [520, 520], [420, 800]); linha("#c8402a", 15, [110, 700], [300, 590], [520, 520], [640, 380], [860, 410], [1000, 220], [1130, 130]); [[110, 700], [520, 520], [860, 410]].forEach(([x, y]) => { g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(x, y, 19, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = "#1c1a20"; g.stroke(); });
  linha("#c8402a", 15, [1100, 100], [1160, 160]); linha("#c8402a", 15, [1160, 100], [1100, 160]); g.fillStyle = "#3a6a4a"; [[250, 190], [330, 230], [200, 250], [930, 560], [1010, 610], [890, 640]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y - 44); g.lineTo(x + 24, y + 12); g.lineTo(x - 24, y + 12); g.fill(); }); escrever(g, "ROTA DA SERRA", 860, 700, 560, 74, "#3a3a46", 900);
});
const placa = (nome, numero, fundo, tinta) => impressao(620, 310, (g, w, h) => { g.fillStyle = fundo; g.fillRect(0, 0, w, h); g.strokeStyle = tinta; g.lineWidth = 12; g.strokeRect(18, 18, w - 36, h - 36); escrever(g, nome, w / 2, 78, 360, 62, tinta, 800); escrever(g, numero, w / 2, 196, 520, 150, tinta, 900); });

// Trailer de 1976: janela de cantos redondos com vista para a serra, cortina xadrez e mesa de fórmica.
export default function trailer76(kit, tela) {
  const k = antigos(kit), c = k.camada(0, 0), { plastico, liso, metal, mapa, acesa, laje } = k, al = metal("#d6dade", .24), pe = (m) => { m.rotation.x = Math.PI / 2; return m; };
  k.parede(c, lambri(), { u: 24, v: 24, rough: .62 }); k.mesa(c, formica(), { baixo: "#7a4a24", rough: .26, u: 15, gavetas: [] }); k.caixa(c, 120, .84, .14, al, 0, -1, 12.52, null, .05); k.repetir(c, k.gCaixa(120, .06, .05, .02), liso("#8f959c", .4), [-.78, -.58, -.38].map((y) => [0, y, 12.6]));
  // A janela e a cortina
  const j = k.grupo(c, -8.2, 11.6, -22.9); k.chapa(j, 21.4, 11, acesa(serra(), .92), 0, 0, .05); pe(laje(j, comFuros(redondo(22.8, 12.4, 2.1), redondo(21, 10.6, 1.6)), .5, al, 0, 0, .1, null, .12, 4)); pe(laje(j, comFuros(redondo(21.2, 10.8, 1.7), redondo(20.6, 10.2, 1.5)), .5, plastico("#1d1c1f", .6), 0, 0, .1, null, .06)); k.caixa(j, .5, 10.4, .4, al, 1.4, -5.2, .1, null, .06);
  const pano = mapa(xadrez("#d8702a", "#8a3a1c", "#f2c04a", "#fff3d6"), .9, { side: 2 }), vara = k.tubo(c, .18, 32, al, -24, 18.5, -21.4); vara.rotation.z = -Math.PI / 2; [-20.6, 5].forEach((x) => { k.cortina(c, 5, 13.4, x, 5.2, -21.5, pano, { pregas: 5, fundo: .5 }); k.caixa(c, 4.6, .5, 1.5, plastico("#f2c04a", .8), x, 9.4, -21.5, null, .2); });
  // Armário do alto, com portas de correr
  const claro = mapa(lambri(), .5); k.bloco(c, 120, 7, 5.4, claro, 0, 20.2, -20.4, 14, .3).castShadow = false; k.caixa(c, 120, .3, .3, al, 0, 20.1, -17.7, null, .06).castShadow = false; [-16, -2, 12, 26].forEach((x) => { const t = k.tubo(c, .5, .2, al, x, 23.4, -17.72); t.rotation.x = Math.PI / 2; });
  // TV portátil de plástico laranja
  const t = k.televisor(c, tela, { x: 6, z: -8.8, giro: -.14, w: 16.6, h: 12, d: 10, tela: [10.2, 7.7, -1.9, 6.5], corpo: plastico("#dd5a22", .26, .02), aro: plastico("#f4efe2", .32), miolo: plastico("#131215", .45), canto: 1.7, abaulado: .7, quina: .34 }); k.caixa(t, 3.4, 8.5, .14, plastico("#f4efe2", .32), 5.9, 2.2, .02, null, .07); k.seletor(t, 5.9, 8.9, 1.04, ["2", "4", "5", "7", "9", "11", "13"], { cor: "#26242a" }); k.seletor(t, 5.9, 6.4, .68, ["U", "20", "38", "56"], { cor: "#26242a" });
  k.grade(t, 8, 4.8, 3.8, .2, { passo: .31, w: .15, h: 1.9 }); k.letreiro(t, "ANDARILHO 12", .4, "#fff3d6", -1.9, 1.42, .08, { de: "frente", espaco: 5, italico: true }); k.cabo(t, [[-4, 11.8, -3.2], [-3.8, 13.4, -3.2], [-2.7, 13.9, -3.2], [2.7, 13.9, -3.2], [3.8, 13.4, -3.2], [4, 11.8, -3.2]], .3, plastico("#f4efe2", .32)); k.antena(t, 0, 11.9, -7, { t: .7 }); const av = k.plugues(t, -6.4, 1.2, .1, ["#c8c4ba"]);
  // Lembranças de viagem na parede e as coisas do passeio na mesa
  [["SERRA AZUL", "LG 1976", "#2b4f9a", "#fff3d6", 15.4, .03], ["VALE", "TR 0042", "#f2c04a", "#1f2a3a", 9.9, -.05]].forEach(([a, b, f, q, y, r]) => k.quadro(c, 7.6, 3.8, placa(a, b, f, q), 19.8, y, -22.9, { giro: r, rough: .34 })); k.flamula(c, -33, 14.6, -22.8, "LAGO", "#1f6a4a", "#fff3d6", .06); k.lampiao(c, 17.6, -9.4, { t: 1.06 }); k.garrafaTermica(c, -13.6, -6.6, xadrez("#c8342a", "#1f5a46", "#f6ecd0", "#f2c04a", 3)); k.canecaEsmaltada(c, -9.8, -4, -.7); k.binoculo(c, 13.6, 2.2, -.5, { t: .92 }); k.mapaDobrado(c, 14.4, 8.6, -.2, rota(), { n: 6, w: 1.9, h: 7.2, alto: .36 });
  const fio = k.controle(c, channelf, -9.4, 7.4, .86, 1.06, [.5, 2.5]);
  return {
    fundo: "#3a2413", ceu: ["#ffeccb", "#6a4a2a", .84], sol: { cor: "#ffe9c4", forca: 2.5, de: [-13, 17, 11], suave: 3.4 },
    pontos: [["#ffe2b8", 230, -6, 14, -10, 40], ["#ffcf8a", 130, 17.6, 5.4, -6.4, 24], ["#fff0d8", 120, 3, 20, 9, 50]],
    reflexo: { parede: "#b88850", mesa: "#ddd0b0", teto: "#fff0d6", lado: "#cfe4f0", outro: "#ffe0b0", forca: .46 },
    vista: { x: .6, y: 7, z: -4, alto: 27.5, largo: 29, elev: .28, nitido: 15 },
    tv: { frente: [4.8, 6.8, -11], brilho: 130 },
    cabo: { cor: "#1a1718", caminho: [[-6.2, .19, -5.4], ...av] },
    controle: { cor: "#151517", raio: .1, caminho: [[-8.4, .12, -3.6], [-12, .12, -2], [-14.6, .12, 2.6], ...fio.map(([x, y, z]) => [x, Math.max(.12, y), z])] },
  };
}
