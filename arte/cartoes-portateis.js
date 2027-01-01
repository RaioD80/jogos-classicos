// Cartões dos jogos dos portáteis. Mesmo formato do cartoes.js: luz, fundo pintado, objetos e a caixa do jogo.
import { acaso } from "./base.js";
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as P from "./objetos-portateis.js";
import * as D from "./objetos-duastelas.js";
import * as S from "./objetos-psp.js";
import * as F from "./fundos.js";
import { DIA, colar, lombada, radial, retrato, titulo } from "./partes.js";

const chao = (k, objeto, piso) => O.terreno(k, objeto(0, 0, 0, { traco: 0 }), piso);
const degrade = (c, w, h, cores, y0 = 0, y1 = h) => { const d = c.createLinearGradient(0, y0, 0, y1); cores.forEach(([p, q]) => d.addColorStop(p, q)); c.fillStyle = d; c.fillRect(0, y0, w, y1 - y0); };
export const estrelas = (g, w, h, n, semente = 1, c = "#ffffff") => { for (let i = 0; i < n; i++) { g.fillStyle = i % 4 ? c : "#ffe8c0"; const t = i % 7 ? 1 : 2; g.fillRect(Math.round(acaso(i * 3 + semente) * w), Math.round(acaso(i * 7 + semente) * h), t, t); } };
const faixaDeCima = (c, w, texto, fundo, tinta = "#ffffff") => { c.fillStyle = fundo; c.fillRect(0, 0, w, 118); c.fillStyle = tinta; c.font = "900 66px Gabarito"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(texto, w / 2, 62); };

/** Raios amarelos com pontos de revista. x e y: de onde os raios saem. base: linha do chão. */
export const raios = (g, w, base, x, y) => {
  degrade(g, w, base + 4, [[0, "#ffe84a"], [1, "#ffb400"]]); g.fillStyle = "#fff3a0"; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; F.poligono(g, "#fff3a0", [[x, y], [x + Math.cos(a) * 900, y + Math.sin(a) * 900], [x + Math.cos(a + .17) * 900, y + Math.sin(a + .17) * 900]]); }
  for (let j = 0; j * 6 < base; j++) for (let i = 0; i * 7 < w + 7; i++) { const r = (j * 6 / base - .25) * 3.4; if (r > 0) F.bola(g, "#ff9a14", i * 7 + j % 2 * 3.5, j * 6, r); }
};
/** Cidadezinha do interior em silhueta: casas de telha, postes com fio e pinheiros. casas: [x, largura, altura]. postes: lista de x. */
export const cidadezinha = (g, w, base, casas, postes, c = "#5a2a1c", janela = "#ffe23a", t = 1) => {
  F.pinheiros(g, base, casas.map(([x]) => x - 6 * t), 26 * t, c); casas.forEach(([x, l, a]) => { g.fillStyle = c; g.fillRect(x, base - a, l, a + 3); F.poligono(g, c, [[x - 5 * t, base - a], [x + l * .2, base - a - 9 * t], [x + l * .8, base - a - 9 * t], [x + l + 5 * t, base - a]]); g.fillStyle = janela; g.fillRect(Math.round(x + l * .2), Math.round(base - a * .7), Math.round(5 * t), Math.round(5 * t)); g.fillRect(Math.round(x + l * .6), Math.round(base - a * .7), Math.round(5 * t), Math.round(5 * t)); });
  g.strokeStyle = c; postes.forEach((x, i) => { const y = base - 54 * t; g.lineWidth = 2.6 * t; g.beginPath(); g.moveTo(x, base + 2); g.lineTo(x, y); g.moveTo(x - 9 * t, y + 5 * t); g.lineTo(x + 9 * t, y + 5 * t); g.moveTo(x - 7 * t, y + 12 * t); g.lineTo(x + 7 * t, y + 12 * t); g.stroke(); g.lineWidth = 1; const n = postes[i + 1] ?? w + 30; [[-8, 5], [8, 5], [-6, 12]].forEach(([a, b]) => { g.beginPath(); g.moveTo(x + a * t, y + b * t); g.quadraticCurveTo((x + n) / 2, y + (b + 15) * t, n + a * t, y + b * t); g.stroke(); }); });
};
/** Cúpulas pintadas ao longe: [x, largura, altura, cor]. */
export const cupulas = (g, base, lista, parede = "#5a2f7a", luz = "#7a4494") => lista.forEach(([x, l, a, c = "#8a4fa8"]) => {
  g.fillStyle = parede; g.fillRect(x - l * .4, base - a, l * .8, a); g.fillStyle = luz; g.fillRect(x - l * .4, base - a, l * .2, a); g.fillStyle = "#ffd27a"; g.fillRect(x - 1, base - a * .7, 2, 4);
  g.fillStyle = c; g.beginPath(); g.moveTo(x - l * .34, base - a); g.bezierCurveTo(x - l * .72, base - a - l * .5, x - l * .3, base - a - l * .8, x, base - a - l * 1.25); g.bezierCurveTo(x + l * .3, base - a - l * .8, x + l * .72, base - a - l * .5, x + l * .34, base - a); g.fill(); g.fillStyle = "#ffffff30"; g.beginPath(); g.ellipse(x - l * .2, base - a - l * .36, l * .12, l * .26, .2, 0, 7); g.fill(); g.fillStyle = "#ffcf5a"; g.fillRect(x - .5, base - a - l * 1.25 - 4, 1, 5);
});
/** Eclipse: o disco preto com a coroa de luz. */
export const eclipse = (g, x, y, r) => { for (let i = 6; i > 0; i--) { g.globalAlpha = .13; g.fillStyle = i % 2 ? "#ffb14a" : "#ff6a5a"; g.beginPath(); g.arc(x, y, r + i * r * .17, 0, 7); g.fill(); } g.globalAlpha = 1; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, q = r * (i % 2 ? 1.36 : 1.6); F.poligono(g, "#ffd98a", [[x + Math.cos(a - .09) * r, y + Math.sin(a - .09) * r], [x + Math.cos(a) * q, y + Math.sin(a) * q], [x + Math.cos(a + .09) * r, y + Math.sin(a + .09) * r]]); } F.bola(g, "#fff2c8", x, y, r * 1.08); F.bola(g, "#17102c", x, y, r); };
/** Castelo de vampiro pintado ao longe: torres finas [x, largura, altura]. */
export const casteloGotico = (g, base, lista, c = "#2a1c4c", luz = "#f2a63c") => lista.forEach(([x, l, a], i) => { g.fillStyle = c; g.fillRect(x - l / 2, base - a, l, a); F.poligono(g, c, [[x - l * .66, base - a], [x, base - a - l * 1.7], [x + l * .66, base - a]]); g.fillStyle = luz; [[-.2, .8], [.12, .55], [-.1, .3]].forEach(([d, p], j) => (i + j) % 3 && g.fillRect(Math.round(x + d * l), Math.round(base - a * p), 1.6, 3)); });

/** Paisagem do Patapon: faixas de céu, árvores redondas e brotos enrolados, tudo em silhueta. */
export const arvoreRedonda = (g, x, y, a, c) => { g.fillStyle = c; g.fillRect(x - a * .05, y - a * .7, a * .1, a * .7); [[0, .78, .36, .26], [-.26, .6, .2, .14], [.27, .62, .2, .14]].forEach(([p, q, r, s]) => F.bola(g, c, x + p * a, y - q * a, r * a, s * a)); };
export const brotos = (g, c, lista) => { g.strokeStyle = c; g.lineCap = "round"; lista.forEach(([x, y, a, l = 1]) => { g.lineWidth = Math.max(1.6, a * .1); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - l * a * .16, y - a * .5, x, y - a * .8); for (let i = 0; i < 12; i++) { const t = Math.PI - i * .62, s = a * .2 * (1 - i * .06); g.lineTo(x + l * (a * .2 + Math.cos(t) * s), y - a * .8 - Math.sin(t) * s); } g.stroke(); }); };
export const entardecer = [[0, "#1b95ac"], [.16, "#36b2b6"], [.34, "#7fcfac"], [.5, "#d3e49a"], [.64, "#ffe08e"], [.78, "#ffb36c"], [1, "#ff8a5c"]];

export const PORTATEIS = {
  "tetris": {
    luz: { sol: ["#fff0dc", 3.1, [-15, 23, 15]], ceu: ["#ffe2e8", "#5a5a9c", .95], contra: ["#ffb07a", 2, [14, 10, -18]], reflexo: { parede: "#7a5ac0", mesa: "#4a5aa8", teto: "#ffe8dc", lado: "#ffd0b8", outro: "#ff9a8a", forca: .55 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#1d1a5c"], [.24, "#4a2f94"], [.44, "#b04a9a"], [.58, "#ff8a72"], [.7, "#ffd08a"]]); estrelas(g, w, 76, 40, 3); F.nuvem(g, 20, 84, .8, "#d868a8", "#9a4498"); F.nuvem(g, 214, 60, .7, "#c85aa4", "#8a3e94"); F.nuvem(g, 118, 34, .6, "#8a4aac", "#643894");
      g.globalAlpha = .5; [["T", 40, 30, 7], ["S", 252, 20, 6], ["L", 176, 14, 6]].forEach(([n, x, y, q]) => { const [c, , casas] = P.TETRAS[n]; casas.forEach(([a, b]) => { g.fillStyle = c; g.fillRect(x + a * q, y - b * q, q - 1, q - 1); }); }); g.globalAlpha = 1;
      cupulas(g, 212, [[14, 20, 40, "#7a3f9c"], [40, 26, 62, "#a04a94"], [66, 18, 44, "#7a3f9c"], [272, 22, 50, "#a04a94"], [150, 16, 34, "#7a3f9c"]], "#5c2f78", "#743f90"); g.fillStyle = "#4a2868"; g.fillRect(0, 196, w, 20); for (let x = 0; x < w; x += 9) g.fillRect(x, 192, 5, 5);
    },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, P.PISOS.tabuleiro()); caixa(-7.7, -3.4, .4); con(4.9, 2.9, -.3, 1.34);
      P.cupula(k, objeto(1.4, 0, -7.6, { giro: -.2 }), { alt: 9.4, r: 1.9, cores: ["#2f8fd8", "#fff3d8"] }); P.cupula(k, objeto(7.2, 0, -8.2, { giro: -.2 }), { alt: 12, r: 2.3, cores: ["#e0342c", "#ffd23a"] }); P.cupula(k, objeto(12.7, 0, -7, { giro: -.2 }), { alt: 7.6, r: 1.8, cores: ["#2fa84c", "#f6f0d0"] });
      P.tetra(k, objeto(-1.6, 15.4, -5.4, { giro: -.2 }), "T", 1.5); P.tetra(k, objeto(12.6, 17, -5, { giro: -.2 }), "Z", 1.4);
      P.tetra(k, objeto(11.6, 0, 5, { giro: -.34 }), "L", 1.7); P.tetra(k, objeto(9.9, 0, 9, { giro: -.2 }), "O", 1.4); P.tetra(k, objeto(-10.4, 0, 7.2, { giro: .24 }), "J", 1.6); P.tetra(k, objeto(-5.2, 0, 7.4, { giro: .1 }), "S", 1.6); P.tetra(k, objeto(-6.6, 1.62, 7.3, { giro: .1 }), "Z", 1.6);
    },
    console: "gameboy",
    caixa: {
      cor: "#2a2a52", lombada: lombada("#1c1c44", "TETRIS", "#ffd23a", "400 {}px 'Bowlby One'", 118),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#141652"], [.4, "#3a2a94"], [.72, "#d84a8a"], [1, "#ffb05a"]]); c.save(); c.globalAlpha = .16; c.strokeStyle = "#ffffff"; c.lineWidth = 3; for (let x = 0; x < w; x += 72) { c.beginPath(); c.moveTo(x, 118); c.lineTo(x, h); c.stroke(); } for (let y = 118; y < h; y += 72) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.restore(); radial(c, w, h, w * .5, h * .62, 620, "#ffd08a90");
        const a = retrato(560, 1000, 10.4, (k, g, objeto) => { P.cupula(k, objeto(0, -8.6, 0, { giro: .1 }), { alt: 10.4, r: 2.4, cores: ["#e0342c", "#ffd23a"] }); P.cupula(k, objeto(-3.4, -8.6, -2), { alt: 6, r: 1.5, cores: ["#2f8fd8", "#fff3d8"] }); P.cupula(k, objeto(3.4, -8.6, -2), { alt: 7, r: 1.5, cores: ["#2fa84c", "#f6f0d0"] }); }, { olho: [0, 3, 30] });
        colar(c, a, 220, 440, 560, undefined, { cor: "#1a1240", traco: 12 }); const pe = (n, x, y, l, giro) => colar(c, retrato(420, 420, 6.2, (k, g, objeto) => P.tetra(k, objeto(0, -2.4, 0, { giro: -.2 }), n, 1.6), { olho: [2, 5, 30] }), x, y, l, undefined, { cor: "#1a1240", traco: 9, giro }); pe("T", 40, 520, 250, .2); pe("S", 720, 600, 250, -.16); pe("L", 26, 960, 280, 0); pe("J", 700, 980, 280, 0); pe("I", 640, 380, 260, .5);
        titulo(c, [["TETRIS"]], { x: 70, y: 170, larg: w - 140, fonte: "400 {}px 'Bowlby One'", tintas: ["#ff5348", "#ffb02e", "#ffe44a", "#6fe05a", "#4ac8ff", "#c07aff"], contorno: "#14113d", traco: .22, sombra: .05 }); faixaDeCima(c, w, "GAME BOY", "#4a4a78", "#e8e8f4");
      },
    },
  },
  "aria-of-sorrow": {
    luz: { sol: ["#ffe2c8", 2.6, [-15, 21, 15]], ceu: ["#c8b8f0", "#4a3a78", .95], contra: ["#ff8a5a", 2.2, [12, 11, -18]], reflexo: { parede: "#5a4a94", mesa: "#5a5290", teto: "#e8d8ff", lado: "#c8c0ff", outro: "#ffa070", forca: .55 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#1b0f38"], [.24, "#4a1d5c"], [.46, "#a0345c"], [.64, "#ee7a4e"], [.76, "#ffc07a"]]); estrelas(g, w, 70, 34, 5, "#ffd8e8"); [[16, 58, .8], [214, 82, .8], [150, 24, .6]].forEach(([x, y, t]) => F.nuvem(g, x, y, t, "#7a2f68", "#54204f")); eclipse(g, 92, 48, 25);
      casteloGotico(g, 214, [[150, 20, 88], [172, 14, 116], [190, 24, 74], [262, 16, 92], [280, 20, 66], [18, 14, 58], [36, 20, 40]]); F.serra(g, 216, [[60, 26, 70], [150, 18, 60], [240, 24, 80]], "#3a2558", "#523a74"); [[8, 1], [128, -1]].forEach(([x, l], i) => F.arvoreSeca(g, x, 214, 36, "#1c1236", i + 2));
      [[132, 74, 5], [214, 40, 4], [40, 96, 4], [246, 26, 3]].forEach(([x, y, t]) => { g.fillStyle = "#160c2c"; g.beginPath(); g.moveTo(x, y + t * .4); g.lineTo(x - t, y - t * .8); g.lineTo(x - t * 2.6, y - t * .2); g.lineTo(x - t, y + t * .3); g.lineTo(x, y + t); g.lineTo(x + t, y + t * .3); g.lineTo(x + t * 2.6, y - t * .2); g.lineTo(x + t, y - t * .8); g.fill(); });
    },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, P.PISOS.cripta()); caixa(-7.7, -3.4, .4); con(5.2, 3.2, -.3, 1.72);
      P.vitral(k, objeto(6.6, 0, -6.6, { giro: -.12 }), 6.4, 12.6); P.torreGotica(k, objeto(1.2, 0, -7.4, { giro: -.2 }), 9.6, 1.5); P.torreGotica(k, objeto(12.5, 0, -7.2, { giro: -.2 }), 12.4, 1.7);
      P.morcego(k, objeto(-3, 15.6, -5, { giro: .3 }), "#3a2456", .8); P.morcego(k, objeto(9.6, 17.6, -4, { giro: -.4 }), "#3a2456", .66);
      O.espadao(k, objeto(11.8, 0, 4.4, { giro: -.4, esc: .8 })); P.castical(k, objeto(-12, 0, 6.2, { giro: .2, esc: .86 }), 6.6); N.caveira(k, objeto(9.6, 0, 8.4, { giro: -.5, esc: .8 }));
      [[-7.6, .6, 7.6, "#ff4438", .84], [-4.2, 1.6, 7.2, "#3a8cff", .76], [-1.2, .4, 8.6, "#ffc92a", .7]].forEach(([x, y, z, c, r]) => P.alma(k, objeto(x, y, z, { giro: .3 }), c, r));
    },
    console: "gba",
    caixa: {
      cor: "#1c1430", lombada: lombada("#150e26", "ARIA OF SORROW", "#ffd9a0", "900 {}px Cinzel", 92),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#160c30"], [.36, "#5a1f5e"], [.64, "#d8524c"], [1, "#ffbe72"]]); c.save(); c.translate(500, 640); c.scale(7, 7); eclipse(c, 0, 0, 32); c.restore(); c.save(); c.scale(4.4, 4.4); casteloGotico(c, 300, [[30, 22, 120], [56, 16, 86], [174, 18, 96], [200, 26, 132], [118, 18, 50]], "#1c1238"); F.serra(c, 316, [[40, 44, 90], [120, 30, 80], [200, 48, 100]], "#150d2c", "#2c1d4c"); c.restore();
        const e = retrato(360, 900, 6.4, (k, g, objeto) => O.espadao(k, objeto(0, -7.4, 0, { giro: -.3, esc: 1.24 })), { olho: [0, 2, 30] }), m = retrato(520, 340, 7.8, (k, g, objeto) => P.morcego(k, objeto(0, -1.4, 0, { giro: .1 }), "#3a2456"), { olho: [0, 1, 30] }), a = (cor) => retrato(260, 380, 4.4, (k, g, objeto) => P.alma(k, objeto(-.6, -2.4, 0), cor, 1), { olho: [0, 1, 30] });
        colar(c, e, 320, 420, 360, undefined, { cor: "#ffe6b0", traco: 8 }); colar(c, m, 60, 500, 270, undefined, { cor: "#0e0820", traco: 6, giro: -.2 }); colar(c, m, 680, 600, 230, undefined, { cor: "#0e0820", traco: 6, giro: .2 }); [["#ff4438", 110, 900], ["#3a8cff", 690, 900], ["#ffc92a", 740, 420]].forEach(([q, x, y]) => colar(c, a(q), x, y, 170, undefined, { cor: "#1a0f30", traco: 6 }));
        titulo(c, [["ARIA", .62], ["OF SORROW", .96]], { x: 60, y: 226, larg: w - 120, fonte: "900 {}px Cinzel", tintas: ["#fff0d0", "#ffd38a"], contorno: "#1a0f30", traco: .2, folga: .84 }); c.fillStyle = "#ffe6c0"; c.font = "700 74px Cinzel"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("CASTLEVANIA", w / 2, 178); faixaDeCima(c, w, "GAME BOY ADVANCE", "#3a2f7c", "#e8e4ff");
      },
    },
  },
  "nintendogs": {
    luz: { ...DIA, sol: ["#fff4dc", 3.1, [-15, 24, 16]], contra: ["#ffe0a8", 1.4, [14, 12, -18]] },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#35b4d8"], [.34, "#8fe0e4"], [.58, "#f4f7cf"], [.74, "#ffe9a8"]]); F.nuvem(g, 22, 62, .9); F.nuvem(g, 206, 40, .8); F.nuvem(g, 128, 82, .55); F.arcoIris(g, 88, 150, 92, 5); F.morro(g, 30, 196, 130, 40, "#8fd06a", "#b0e486", "#72b852"); F.morro(g, 236, 200, 150, 46, "#7cc45c", "#a2dc78", "#62aa48");
      [[4, 34, 44, "#ff8f7a", "#c24a3c"], [44, 30, 34, "#ffd26a", "#c98a2a"], [206, 34, 40, "#8fb8f4", "#4a6cc0"], [246, 38, 50, "#f7a8cc", "#b8508a"]].forEach(([x, l, a, c, t]) => { g.fillStyle = c; g.fillRect(x, 206 - a, l, a); F.poligono(g, t, [[x - 4, 206 - a], [x + l / 2, 206 - a - l * .56], [x + l + 4, 206 - a]]); g.fillStyle = "#fff8e0"; [[.18, .72], [.6, .72], [.18, .34]].forEach(([p, q]) => g.fillRect(Math.round(x + l * p), Math.round(206 - a * q), 8, 8)); g.fillStyle = t; g.fillRect(Math.round(x + l * .6), 206 - 14, 8, 14); }); g.fillStyle = "#6bb84e"; g.fillRect(0, 204, w, 14);
    },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, O.PISOS.grama("#b5763c")); caixa(-7.7, -3.4, .4); con(5, 3, -.3, 1.14); D.cerca(k, objeto(2.6, 0, -8.4), 6, 3.8); D.cerca(k, objeto(12.4, 0, -8.4), 4, 3.8); O.arvore(k, objeto(13.4, 0, -6.8, { esc: .98 })); D.casaDoCachorro(k, objeto(7.2, 0, -7, { giro: -.34, esc: .94 }));
      D.filhote(k, objeto(11.1, 0, 4.8, { giro: -.36, esc: .9 })); D.filhote(k, objeto(-11.4, 0, 6.2, { giro: .4, esc: .7 }), { pelo: "#f3c06a", orelha: "#d8923a", clara: "#fff8e6", coleira: "#2f8fd8", empe: true });
      D.osso(k, objeto(-5.4, 0, 8.4, { giro: .3 }), "#fff3d8", .86); N.bolinha(k, objeto(-2, 0, 7.6, { esc: 1.1 })); D.tigela(k, objeto(7.2, 0, 9, { esc: .78 })); [[-8.4, 9.4], [2.2, 9.6], [13.8, 9.4]].forEach(([x, z], i) => O.flor(k, objeto(x, 0, z, { esc: .62 }), ["#ff7aa8", "#ffd84a", "#ffffff"][i]));
    },
    console: "ds",
    caixa: {
      cor: "#f1efe8", lombada: lombada("#e8604c", "NINTENDOGS", "#ffffff", "400 {}px 'Luckiest Guy'", 112),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#45c0de"], [.5, "#b8f0e0"], [.74, "#fff3b8"], [1, "#ffd98a"]]); radial(c, w, h, w * .5, h * .6, 560, "#ffffffb0"); c.fillStyle = "#ffffff55"; [[110, 420, 1], [780, 520, 1.2], [90, 760, .8], [830, 860, .9]].forEach(([x, y, t]) => { c.save(); c.translate(x, y); c.scale(t, t); [[0, 14, 34, 28], [-38, -18, 13, 17], [-14, -40, 13, 18], [14, -40, 13, 18], [38, -18, 13, 17]].forEach(([a, b, p, q]) => { c.beginPath(); c.ellipse(a, b, p, q, 0, 0, 7); c.fill(); }); c.restore(); }); c.fillStyle = "#6bbf4e"; c.beginPath(); c.ellipse(w / 2, h + 60, w * .8, 260, 0, 0, 7); c.fill();
        const f = (o, giro = 0) => retrato(620, 760, 9.4, (k, g, objeto) => D.filhote(k, objeto(0, -4.4, 0, { giro }), o), { olho: [0, 3, 30] }); colar(c, f({ pelo: "#f3c06a", orelha: "#d8923a", clara: "#fff8e6", coleira: "#2f8fd8", empe: true }, .3), 20, 640, 430, undefined, { cor: "#5a3418", traco: 9 }); colar(c, f({ pelo: "#4a4048", orelha: "#2a2228", clara: "#fff6ea", coleira: "#f2b92c" }, -.3), w - 450, 650, 430, undefined, { cor: "#2a1a18", traco: 9 }); colar(c, f({}), w / 2 - 300, 560, 600, undefined, { cor: "#4a2410", traco: 11 });
        titulo(c, [["NINTENDOGS"]], { x: 44, y: 196, larg: w - 88, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#ff6a5a", "#ff9a2e", "#ffc92a", "#7ccc4a", "#2fb0d8"], contorno: "#3a2a5c", traco: .2, sombra: .05 }); faixaDeCima(c, w, "NINTENDO DS", "#4a4e5a", "#f4f5f8");
      },
    },
  },
  "luigis-mansion-2": {
    luz: { sol: ["#e4e8ff", 2.6, [-15, 22, 15]], ceu: ["#b8c4ff", "#2f5a5c", .95], contra: ["#7affc0", 1.7, [12, 11, -18]], pontos: [["#ffcf6a", 160, 4, 6, 1, 22]], reflexo: { parede: "#4a4a94", mesa: "#3a6a6c", teto: "#e0e4ff", lado: "#c0ccff", outro: "#8affc8", forca: .55 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#0b1038"], [.3, "#1f2f78"], [.52, "#2f6a94"], [.7, "#6fd0a4"], [.8, "#c4f4b8"]]); estrelas(g, w, 84, 46, 7, "#dff4ff"); F.sol(g, 216, 52, 27, "#f6f7d8", "#9fe0d8"); g.fillStyle = "#d5dcb4"; [[208, 44, 5], [226, 58, 6], [212, 66, 3]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); [[24, 62, .8], [128, 40, .6], [252, 86, .7]].forEach(([x, y, t]) => F.nuvem(g, x, y, t, "#4a62a8", "#33488c"));
      F.serra(g, 214, [[30, 50, 100], [110, 36, 90], [190, 56, 120], [270, 40, 90]], "#24447c", "#30588f"); casteloGotico(g, 214, [[28, 14, 44], [42, 18, 60], [262, 16, 50], [246, 12, 36]], "#182c5c", "#ffd86a"); [[6, 1], [86, 4], [280, 2]].forEach(([x, s]) => F.arvoreSeca(g, x, 214, 40, "#121f48", s)); g.globalAlpha = .3; [[30, 196, 60, 6], [170, 202, 80, 7], [250, 192, 50, 5]].forEach(([x, y, a, b]) => F.bola(g, "#d8ffe0", x, y, a, b)); g.globalAlpha = 1;
    },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, D.PISOS.jardim()); caixa(-7.7, -3.4, .4); con(5, 3, -.3, 1.2); D.mansao(k, objeto(8.6, 0, -8, { giro: -.26, esc: .92 })); D.lapide(k, objeto(.6, 0, -6.4, { giro: -.1, esc: .9 }));
      D.fantasma(k, objeto(13.2, 7.2, -3.6, { giro: -.3, esc: .84 }), "#4fd4ea"); D.fantasma(k, objeto(-1, 11.2, -4.6, { giro: .1, esc: .7 }), "#b07aff", { claro: "#ecdcff" }); D.aspirador(k, objeto(9.9, 0, 4.4, { giro: -.62, esc: .82 })); D.lanterna(k, objeto(-10.4, 0, 6.8, { giro: -.36, esc: .92 })); O.moeda(k, objeto(-5.2, 0, 9, { giro: .3, esc: .8 })); O.moeda(k, objeto(-2.4, 0, 8.4, { giro: -.2, esc: .66 })); D.fantasma(k, objeto(3.2, 1, 9.4, { giro: .1, esc: .44 }), "#7bea6a", { claro: "#e6ffd8" });
    },
    console: "n3ds",
    caixa: {
      cor: "#f1efe8", lombada: lombada("#14532f", "LUIGI'S MANSION 2", "#d6ff9a", "400 {}px 'Luckiest Guy'", 92),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#0a1236"], [.4, "#1f4a80"], [.7, "#3fae8c"], [1, "#b8f09a"]]); c.save(); c.scale(4.6, 4.6); estrelas(c, w / 4.6, 100, 60, 9, "#dff4ff"); F.sol(c, 100, 128, 56, "#f8f6d4", "#8fe0d0"); [[14, 1], [188, 3]].forEach(([x, s]) => F.arvoreSeca(c, x, 262, 74, "#0f1c40", s)); F.serra(c, 300, [[30, 40, 110], [110, 30, 100], [190, 44, 120]], "#123050", "#1d4568"); c.restore();
        colar(c, retrato(760, 960, 13.6, (k, g, objeto) => D.mansao(k, objeto(0, -8.4, 0, { giro: -.2 })), { olho: [0, 2, 30] }), w / 2 - 330, 420, 660, undefined, { cor: "#0c0f2c", traco: 11 }); const f = (cor, claro, giro) => retrato(420, 480, 6.6, (k, g, objeto) => D.fantasma(k, objeto(0, -2.8, 0, { giro }), cor, { claro }), { olho: [0, 1, 30] });
        colar(c, f("#4fd4ea", "#d6fbff", .3), 20, 520, 280, undefined, { cor: "#0c0f2c", traco: 8, giro: -.1 }); colar(c, f("#b07aff", "#ecdcff", -.3), w - 300, 600, 280, undefined, { cor: "#0c0f2c", traco: 8, giro: .12 }); colar(c, retrato(720, 620, 11.4, (k, g, objeto) => D.aspirador(k, objeto(-.8, -3.6, 0, { giro: -.5 })), { olho: [2, 5, 30] }), w / 2 - 290, 900, 640, undefined, { cor: "#0c0f2c", traco: 11 });
        titulo(c, [["LUIGI'S", .72], ["MANSION 2"]], { x: 60, y: 160, larg: w - 120, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#eaffb0", "#7be04a"], contorno: "#0c1a30", traco: .22, folga: .84, sombra: .05 }); faixaDeCima(c, w, "NINTENDO 3DS", "#c8242c", "#ffffff");
      },
    },
  },
  "patapon": {
    luz: { ...DIA, sol: ["#ffe6b8", 3.1, [-15, 24, 16]], contra: ["#ffb078", 1.6, [14, 12, -18]] },
    fundo(g, w, h) {
      F.ceu(g, w, 216, entardecer); F.sol(g, 196, 74, 36, "#fff6cf", "#fffbe6"); [[40, 40, .9], [124, 62, .6], [262, 34, .7]].forEach(([x, y, t]) => F.nuvem(g, x, y, t, "#f4fff4", "#a8dcc8")); F.morro(g, 40, 200, 150, 44, "#58a898", "#6cbaa2", "#4a9488"); F.morro(g, 230, 204, 170, 52, "#4a9a92", "#5cac9c", "#3e8480");
      [[22, 190, 54], [96, 194, 42], [262, 192, 58]].forEach(([x, y, a]) => arvoreRedonda(g, x, y, a, "#2d6c76")); F.morro(g, 130, 222, 340, 40, "#2f7078", "#3a7e84", "#255e68"); brotos(g, "#1f4f5c", [[58, 206, 34], [150, 202, 26, -1], [226, 206, 30], [282, 208, 24, -1]]);
    },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, S.PISOS.tribo()); caixa(-7.7, -3.4, .4); con(5, 3, -.3, 1.36); S.torreDeMadeira(k, objeto(12.4, 0, -8, { giro: -.24, esc: .74 })); S.guerreiro(k, objeto(.9, 0, -5.8, { giro: .1, esc: 1.06 }), "capitao"); S.guerreiro(k, objeto(7.2, 0, -7.2, { giro: -.06, esc: .84 }), "lanca");
      S.grito(k, objeto(-.2, 11.4, -5, { giro: .06 }), "PATA", "#ff5f4a", 5.6); S.tambor(k, objeto(-10.6, 0, 6.2, { giro: .36, esc: .82 }), "PATA"); S.guerreiro(k, objeto(-3.5, 0, 7.8, { giro: .24, esc: .74 }), "escudo"); S.guerreiro(k, objeto(11.1, 0, 5.4, { giro: -.34, esc: .8 }), "arco"); S.broto(k, objeto(-13.4, 0, .6, { giro: .2 }), 4.4); S.broto(k, objeto(1.4, 0, 9.4), 2.5, -1); S.broto(k, objeto(7.6, 0, 9.2), 2.9);
    },
    console: "psp",
    caixa: {
      cor: "#eceae4", lombada: lombada("#23262f", "PATAPON", "#ffd23a", "400 {}px 'Bowlby One'", 104),
      pintar(c, w, h) {
        degrade(c, w, h, entardecer); radial(c, w, h, w * .6, h * .42, 520, "#fffbe0c0"); c.save(); c.scale(4.6, 4.6); F.sol(c, 130, 124, 46, "#fff6cf", "#fffbe6"); F.morro(c, 50, 226, 190, 60, "#58a898", "#6cbaa2", "#4a9488"); [[28, 210, 78], [176, 214, 66]].forEach(([x, y, a]) => arvoreRedonda(c, x, y, a, "#2d6c76")); F.morro(c, 110, 262, 330, 60, "#2f7078", "#3a7e84", "#255e68"); brotos(c, "#1f4f5c", [[66, 226, 40], [150, 226, 34, -1]]); c.fillStyle = "#1d1428"; c.fillRect(0, 262, 260, 80); brotos(c, "#1d1428", [[12, 264, 30], [196, 264, 34, -1]]); c.restore();
        const f = (tipo, larg, giro = .1) => retrato(620, 760, larg, (k, g, objeto) => S.guerreiro(k, objeto(-.9, -5.6, 0, { giro }), tipo), { olho: [0, 2, 30] }), t = { cor: "#fff6dc", traco: 9 }; colar(c, f("arco", 11), -30, 800, 420, undefined, t); colar(c, f("lanca", 12), w - 440, 700, 480, undefined, t); colar(c, retrato(700, 900, 13.4, (k, g, objeto) => S.guerreiro(k, objeto(-1.6, -7, 0, { giro: .1 }), "capitao"), { olho: [0, 2, 30] }), w / 2 - 340, 440, 700, undefined, { cor: "#fff6dc", traco: 11 });
        titulo(c, [["PATAPON"]], { x: 48, y: 190, larg: w - 96, fonte: "400 {}px 'Bowlby One'", tintas: ["#fff3b0", "#ffb42a"], contorno: "#1d1428", traco: .24, sombra: .06 }); faixaDeCima(c, w, "PSP", "#23262f", "#e6ebf5");
      },
    },
  },
  "persona-4-golden": {
    luz: { ...DIA, sol: ["#fff4d8", 3, [-15, 24, 16]], contra: ["#8fb4ff", 1.5, [14, 12, -18]] },
    fundo(g, w, h) { raios(g, w, 216, 128, 96); F.morro(g, 40, 200, 190, 62, "#e88a1c", "#f29c2c", "#d87a12"); F.morro(g, 236, 202, 210, 74, "#e07f18", "#ec9026", "#cf7010"); cidadezinha(g, w, 186, [[-8, 30, 26], [112, 26, 24], [170, 30, 26], [262, 34, 30]], [-40, 46, 150, 232], "#6a2c1c", "#ffe23a", 1.3); g.fillStyle = "#6a2c1c"; g.fillRect(0, 184, w, 34); },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, S.PISOS.palco()); caixa(-7.7, -3.4, .4); con(5, 3, -.3, 1.26); S.guardiao(k, objeto(1.3, 0, -6.6, { giro: .12, esc: .96 })); S.tvDaMeiaNoite(k, objeto(9.6, 0, -7.8, { giro: -.26, esc: .8 }));
      S.guardaChuva(k, objeto(-11.1, 0, 5.2, { giro: .3, esc: .76 })); S.oculos(k, objeto(-4, 0, 8.4, { giro: .26, esc: .6 })); S.carta(k, objeto(11.7, 0, 5, { giro: -.36, esc: .72 })); S.relogio(k, objeto(3.3, 0, 9.3, { giro: -.12, esc: .52 }));
    },
    console: "vita",
    caixa: {
      cor: "#2a5fd0", lombada: lombada("#ffd21f", "PERSONA 4 GOLDEN", "#1b1030", "400 {}px 'Bungee'", 84),
      pintar(c, w, h) {
        c.save(); c.scale(4.6, 4.6); raios(c, w / 4.6, h / 4.6, w / 9.2, 136); cidadezinha(c, w / 4.6, h / 4.6 - 18, [[4, 40, 34], [64, 30, 26], [150, 40, 34]], [-30, 54, 140], "#7a2f18", "#ffe23a", 1.3); c.restore();
        const t = { cor: "#1b1030", traco: 10 }; colar(c, retrato(760, 900, 14.4, (k, g, objeto) => S.tvDaMeiaNoite(k, objeto(0, -6.4, 0, { giro: .24 })), { olho: [0, 3, 30] }), -40, 640, 560, undefined, { ...t, giro: -.06 }); colar(c, retrato(760, 980, 13.6, (k, g, objeto) => S.guardiao(k, objeto(-.9, -6.8, 0, { giro: -.16 })), { olho: [0, 2, 30] }), w - 680, 430, 680, undefined, t); colar(c, retrato(420, 620, 7.6, (k, g, objeto) => S.carta(k, objeto(0, -4, 0, { giro: .3 })), { olho: [0, 1, 30] }), 60, 420, 220, undefined, { ...t, giro: -.16 });
        titulo(c, [["PERSONA 4"], ["GOLDEN", .78]], { x: 46, y: 168, larg: w - 92, fonte: "400 {}px 'Bungee'", tintas: ["#ffffff", "#ffe23a"], contorno: "#1b1030", traco: .22, folga: .86, sombra: .06 }); faixaDeCima(c, w, "PS VITA", "#1f4fc0", "#ffffff");
      },
    },
  },
};
