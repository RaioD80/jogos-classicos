// Cartões dos jogos dos portáteis. Mesmo formato do cartoes.js: luz, fundo pintado, objetos e a caixa do jogo.
import { acaso } from "./base.js";
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as P from "./objetos-portateis.js";
import * as F from "./fundos.js";
import { DIA, colar, lombada, radial, retrato, titulo } from "./partes.js";

const chao = (k, objeto, piso) => O.terreno(k, objeto(0, 0, 0, { traco: 0 }), piso);
const degrade = (c, w, h, cores, y0 = 0, y1 = h) => { const d = c.createLinearGradient(0, y0, 0, y1); cores.forEach(([p, q]) => d.addColorStop(p, q)); c.fillStyle = d; c.fillRect(0, y0, w, y1 - y0); };
export const estrelas = (g, w, h, n, semente = 1, c = "#ffffff") => { for (let i = 0; i < n; i++) { g.fillStyle = i % 4 ? c : "#ffe8c0"; const t = i % 7 ? 1 : 2; g.fillRect(Math.round(acaso(i * 3 + semente) * w), Math.round(acaso(i * 7 + semente) * h), t, t); } };
const faixaDeCima = (c, w, texto, fundo, tinta = "#ffffff") => { c.fillStyle = fundo; c.fillRect(0, 0, w, 118); c.fillStyle = tinta; c.font = "900 66px Gabarito"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(texto, w / 2, 62); };

/** Cúpulas pintadas ao longe: [x, largura, altura, cor]. */
export const cupulas = (g, base, lista, parede = "#5a2f7a", luz = "#7a4494") => lista.forEach(([x, l, a, c = "#8a4fa8"]) => {
  g.fillStyle = parede; g.fillRect(x - l * .4, base - a, l * .8, a); g.fillStyle = luz; g.fillRect(x - l * .4, base - a, l * .2, a); g.fillStyle = "#ffd27a"; g.fillRect(x - 1, base - a * .7, 2, 4);
  g.fillStyle = c; g.beginPath(); g.moveTo(x - l * .34, base - a); g.bezierCurveTo(x - l * .72, base - a - l * .5, x - l * .3, base - a - l * .8, x, base - a - l * 1.25); g.bezierCurveTo(x + l * .3, base - a - l * .8, x + l * .72, base - a - l * .5, x + l * .34, base - a); g.fill(); g.fillStyle = "#ffffff30"; g.beginPath(); g.ellipse(x - l * .2, base - a - l * .36, l * .12, l * .26, .2, 0, 7); g.fill(); g.fillStyle = "#ffcf5a"; g.fillRect(x - .5, base - a - l * 1.25 - 4, 1, 5);
});
/** Eclipse: o disco preto com a coroa de luz. */
export const eclipse = (g, x, y, r) => { for (let i = 6; i > 0; i--) { g.globalAlpha = .13; g.fillStyle = i % 2 ? "#ffb14a" : "#ff6a5a"; g.beginPath(); g.arc(x, y, r + i * r * .17, 0, 7); g.fill(); } g.globalAlpha = 1; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, q = r * (i % 2 ? 1.36 : 1.6); F.poligono(g, "#ffd98a", [[x + Math.cos(a - .09) * r, y + Math.sin(a - .09) * r], [x + Math.cos(a) * q, y + Math.sin(a) * q], [x + Math.cos(a + .09) * r, y + Math.sin(a + .09) * r]]); } F.bola(g, "#fff2c8", x, y, r * 1.08); F.bola(g, "#17102c", x, y, r); };
/** Castelo de vampiro pintado ao longe: torres finas [x, largura, altura]. */
export const casteloGotico = (g, base, lista, c = "#2a1c4c", luz = "#f2a63c") => lista.forEach(([x, l, a], i) => { g.fillStyle = c; g.fillRect(x - l / 2, base - a, l, a); F.poligono(g, c, [[x - l * .66, base - a], [x, base - a - l * 1.7], [x + l * .66, base - a]]); g.fillStyle = luz; [[-.2, .8], [.12, .55], [-.1, .3]].forEach(([d, p], j) => (i + j) % 3 && g.fillRect(Math.round(x + d * l), Math.round(base - a * p), 1.6, 3)); });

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
};
