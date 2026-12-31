// Cartões dos consoles que entraram depois. Mesmo formato do cartoes.js: luz, fundo pintado, objetos e a caixa do jogo.
import { T, acaso } from "./base.js";
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as V from "./objetos-novos.js";
import * as F from "./fundos.js";
import { DIA, colar, lombada, radial, retrato, titulo } from "./partes.js";

const chao = (k, objeto, piso) => O.terreno(k, objeto(0, 0, 0, { traco: 0 }), piso);
/** Espalha uma peça pequena: [x, z, tamanho]. */
const varios = (objeto, lista, fazer) => lista.forEach(([x, z, esc = 1], i) => fazer(objeto(x, 0, z, { giro: (i % 3 - 1) * .3, esc, traco: 1 }), i));
const degrade = (c, w, h, cores, y0 = 0, y1 = h) => { const d = c.createLinearGradient(0, y0, 0, y1); cores.forEach(([p, q]) => d.addColorStop(p, q)); c.fillStyle = d; c.fillRect(0, y0, w, y1 - y0); };
const caixinhas = (g, c, lista) => { g.fillStyle = c; lista.forEach((q) => g.fillRect(...q)); };
const estrelas = (g, w, h, n, semente = 1) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 4 ? "#ffffff" : "#ffd8f4"; const t = i % 7 ? 1 : 2; g.fillRect(Math.round(acaso(i * 3 + semente) * w), Math.round(acaso(i * 7 + semente) * h), t, t); } };

/** Pedra, papel e tesoura: [tipo, cor do punho]. */
export const JANKEN = [["pedra", "#e5352b"], ["tesoura", "#2f6fe4"], ["papel", "#ffc21c"]];
/** Castelo pequeno pintado no fundo. */
export const casteloAoLonge = (g, x, y, t, c = "#e8dcf0", s = "#b8a4cc", telha = "#d8503c") => {
  const r = (cor, a, b, l, h) => { g.fillStyle = cor; g.fillRect(x + a * t, y - b * t, l * t, h * t); };
  r(c, -14, 16, 28, 16); r(s, 6, 16, 8, 16); [[-18, 26], [12, 26], [-5, 36]].forEach(([a, b]) => { r(c, a, b, 8, b); r(s, a + 5, b, 3, b); F.poligono(g, telha, [[x + (a - 1.4) * t, y - b * t], [x + (a + 4) * t, y - (b + 10) * t], [x + (a + 9.4) * t, y - b * t]]); r("#5a3f78", a + 3, b - 6, 2, 4); }); r("#5a3f78", -3, 9, 6, 9);
};
/** Templo grego pintado no fundo. */
export const templo = (g, x, y, t, c = "#c98ab0", luz = "#eab4c8") => {
  const r = (cor, a, b, l, h) => { g.fillStyle = cor; g.fillRect(x + a * t, y - b * t, l * t, h * t); }; r(c, -24, 3, 48, 3); r(luz, -22, 6, 44, 3); for (let i = 0; i < 6; i++) { r(c, -19 + i * 7, 24, 4, 18); r(luz, -19 + i * 7, 24, 1.6, 18); } r(luz, -22, 28, 44, 4); F.poligono(g, c, [[x - 24 * t, y - 28 * t], [x, y - 40 * t], [x + 24 * t, y - 28 * t]]); F.poligono(g, luz, [[x - 15 * t, y - 29.4 * t], [x, y - 36.6 * t], [x + 15 * t, y - 29.4 * t]]);
};
/** Ponte pênsil vermelha, com o mar embaixo. */
export const pontePensil = (g, x, y, l, a, c = "#d8472c") => {
  g.strokeStyle = c; g.lineWidth = 1; const T1 = x + l * .24, T2 = x + l * .76, cabo = (x0, y0, x1, y1, b) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, b, x1, y1); g.stroke(); for (let i = 1; i < 12; i++) { const t = i / 12, px = x0 + (x1 - x0) * t, py = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * b + t * t * y1; g.globalAlpha = .6; g.fillStyle = c; g.fillRect(Math.round(px), py, .8, y - py); g.globalAlpha = 1; } };
  cabo(x - 8, y - 2, T1, y - a, y - a * .3); cabo(T1, y - a, T2, y - a, y + a * .5); cabo(T2, y - a, x + l + 8, y - 2, y - a * .3); g.fillStyle = c; g.fillRect(x - 8, y - 1.5, l + 16, 3.4); [T1, T2].forEach((q) => { g.fillRect(q - 3, y - a - 3, 2.6, a + 14); g.fillRect(q + 1.6, y - a - 3, 2.6, a + 14); [.06, .36, .66].forEach((p) => g.fillRect(q - 3, y - a + a * p, 7, 2.2)); });
};

export const NOVOS = {
  "alex-kidd": {
    luz: { ...DIA, ceu: ["#f4fbff", "#8a9a5a", .9], reflexo: { parede: "#d5ecff", mesa: "#7fae58", teto: "#ffffff", lado: "#fff4e0", outro: "#c8e4ff", forca: .5 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#2c86ee"], [.3, "#62b2fb"], [.6, "#d4f2ff"]]); F.nuvem(g, 24, 46, .95); F.nuvem(g, 122, 26, .7); F.nuvem(g, 226, 30, .9); F.nuvem(g, 176, 78, .5);
      F.serra(g, 186, [[34, 62, 70], [128, 48, 62], [181, 78, 84], [282, 58, 60]], "#3f9c7c", "#74c8a0"); casteloAoLonge(g, 181, 113, .56); F.morro(g, 60, 200, 150, 36, "#3fae4a", "#86dc6a", "#2a8a3c"); F.morro(g, 176, 200, 170, 28, "#48b850", "#8fe474", "#2f9444"); F.morro(g, 280, 200, 120, 42, "#3fae4a", "#86dc6a", "#2a8a3c");
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, O.PISOS.grama()); caixa(-7.7, -3.4, .4); con(5.4, .1, -.36, 1.02); ctl(-4.4, 8.1, -.08, 1.04);
      [[.7, 2], [6.5, 3], [12.3, 2]].forEach(([x, n], i) => { for (let b = 0; b < n; b++) V.blocoEstrela(k, objeto(x, b * 2.86, -6.6, { giro: -.1 })); V.mao(k, objeto(x, n * 2.86, -6.6, { giro: -.24 + i * .1, esc: .86 }), ...JANKEN[i]); });
      V.motinho(k, objeto(10.3, 0, 7.8, { giro: 1.12, esc: .94 })); V.bolinhoDeArroz(k, objeto(-12.5, 0, 6.2, { giro: .3, esc: 1.02 })); N.sacoDeMoedas(k, objeto(3.7, 0, 9.4, { giro: .2, esc: .62 })); varios(objeto, [[-10.4, 9.6, .7], [-14, 9.6, .7], [13.9, 2.6, .8]], (g) => N.capim(k, g));
    },
    console: "master", controle: "master", fio: [[0, .5, -1.5], [-1.35, .5, 3.4]],
    caixa: {
      cor: "#f3f2ec", lombada: lombada("#f3f2ec", "ALEX KIDD", "#c8202a", "900 {}px Gabarito", 118),
      pintar(c, w, h) {
        // Capa clara e quadriculada, como as caixas do Master System.
        c.fillStyle = "#f6f5ef"; c.fillRect(0, 0, w, h); c.fillStyle = "#a9c4dc"; for (let i = 0; i <= 12; i++) { c.fillRect(i * 84 - 5, 0, 4, h); c.fillRect(0, i * 116 - 8, w, 4); }
        const m = retrato(1000, 780, 17.4, (k, g, objeto) => JANKEN.forEach((j, i) => V.mao(k, objeto(-5.4 + i * 5.4, -4.6 + (i % 2) * .8, 0, { giro: -.2 + i * .16, esc: 1.06 }), ...j)), { olho: [0, 3, 30] }), b = retrato(1000, 330, 13, (k, g, objeto) => [-4.7, -1.57, 1.57, 4.7].forEach((x) => V.blocoEstrela(k, objeto(x, -1.8, 0, { giro: .16, esc: 1.08 }))), { olho: [0, 4, 30] });
        colar(c, b, 60, 1020, 880, undefined, { traco: 10 }); colar(c, m, 40, 372, 920, undefined, { traco: 11 }); titulo(c, [["ALEX KIDD", .92]], { x: 40, y: 66, larg: w - 80, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#ff4a3a", "#ffb02e"], contorno: "#1a1650", traco: .22, torto: 1 }); titulo(c, [["IN MIRACLE WORLD", .84]], { x: 40, y: 262, larg: w - 80, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#2f8cf0"], contorno: "#ffffff", traco: .3 });
      },
    },
  },

  "nights": {
    luz: { sol: ["#ffe9f8", 2.7, [-14, 23, 15]], ceu: ["#d8c4ff", "#4a5aa0", .95], contra: ["#ff9ad8", 2.1, [14, 10, -18]], reflexo: { parede: "#9a84dc", mesa: "#4aa088", teto: "#e8dcff", lado: "#d0b8f8", outro: "#ff9ad0", forca: .55 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#1c1258"], [.2, "#3f2590"], [.42, "#9a4ec4"], [.58, "#f08ac4"], [.68, "#ffd0a8"]]); estrelas(g, w, 120, 70); F.sol(g, 126, 46, 24, "#ffe9a8", "#ffc8e8"); [[118, 40, 4], [134, 52, 5], [130, 36, 2.6], [120, 56, 2.6]].forEach(([x, y, r]) => F.bola(g, "#f2cf84", x, y, r));
      F.nuvem(g, 26, 78, .8, "#c88ae8", "#8a5ac8"); F.nuvem(g, 210, 58, .9, "#c88ae8", "#8a5ac8"); F.nuvem(g, 250, 108, .7, "#f0a8dc", "#b878d0"); F.nuvem(g, 6, 128, .7, "#f0a8dc", "#b878d0");
      F.morro(g, 50, 202, 160, 62, "#5a3aa8", "#8a62d8", "#432a86"); F.morro(g, 238, 202, 170, 74, "#5a3aa8", "#8a62d8", "#432a86"); F.morro(g, 146, 202, 150, 40, "#6f48c0", "#a078e8", "#523296"); [[30, 178], [96, 186], [190, 184], [268, 176]].forEach(([x, y], i) => { g.fillStyle = "#4a2468"; g.fillRect(x - 1.4, y, 2.8, 20); F.bola(g, "#c84ab0", x, y - 4, 11, 9); F.bola(g, "#f08ad8", x - 3, y - 7, 6, 4.4); });
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, V.PISOS.sonho()); caixa(-7.7, -3.4, .4); con(5.2, .3, -.4, 1.12); ctl(-3.8, 8.1, -.06, 1.12); V.torreDoRelogio(k, objeto(11.2, 0, -7.6, { giro: -.34, esc: .82 }), 12);
      [[-.6, 15.6, .2], [2.5, 12.2, .5], [6, 14.6, .8]].forEach(([x, y, giro], i) => { const a = objeto(x, y, -6, { giro, esc: 1.22 }); a.rotation.z = -.3 + i * .2; O.argola(k, a); });
      [["#ff4a5a", -13, 6.4, .92], ["#4a9cff", -11, 8.6, .8], ["#ffd23f", 3.6, 9.5, .74], ["#4ae08a", 1.8, 7.4, .62]].forEach(([c, x, z, r]) => O.orbe(k, objeto(x, 0, z), c, r)); V.chapeuDeBobo(k, objeto(10.6, .3, 7.4, { giro: -.3, esc: .8 }));
      [[.8, 18.4, .5, "#ffe45a"], [4.4, 17.6, .36, "#ff9ae0"], [8.4, 11.2, .4, "#8ae8ff"], [.4, 10.6, .36, "#ffe45a"]].forEach(([x, y, r, c]) => O.estrela(k, objeto(x, y, -5.8, { giro: .2 }), c, r)); varios(objeto, [[-14.2, 9.7, .6], [13.9, 3, .7]], (g) => N.capim(k, g, ["#217a66", "#3fb48c", "#8af0c0"]));
    },
    console: "saturn", controle: "saturn", fio: [[0, .5, -1.5], [-.95, .6, 4.5]],
    caixa: {
      cor: "#2b2a6e", lombada: lombada("#1c1458", "NiGHTS", "#ffe08a", "900 {}px Cinzel", 124),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#160e4c"], [.34, "#4a2aa0"], [.62, "#c05ac8"], [.84, "#ffb0b8"], [1, "#ffe0b0"]]); for (let i = 0; i < 60; i++) { c.fillStyle = i % 3 ? "#ffffff" : "#ffc8f0"; c.beginPath(); c.arc(acaso(i * 3) * w, acaso(i * 7) * 900, 2 + acaso(i) * 5, 0, 7); c.fill(); } radial(c, w, h, 640, 620, 420, "#ffe9b0"); c.fillStyle = "#ffeab0"; c.beginPath(); c.arc(650, 620, 210, 0, 7); c.fill();
        const t = retrato(620, 1000, 9.4, (k, g, objeto) => V.torreDoRelogio(k, objeto(0, -7.4, 0, { giro: -.34, esc: .76 }), 12), { olho: [0, 3, 30] }), b = retrato(900, 700, 10.6, (k, g, objeto) => { const o = objeto(0, -2.9, 0, { giro: -.2 }); o.rotation.z = .12; V.chapeuDeBobo(k, o); }, { olho: [0, 3, 30] }), a = retrato(400, 520, 3.4, (k, g, objeto) => O.argola(k, objeto(0, -1.6, 0, { giro: .5, esc: 1.2 })), { olho: [0, 1, 30] });
        colar(c, t, 560, 500, 470, undefined, { cor: "#160e4c" }); colar(c, a, 60, 430, 190, undefined, { cor: "#160e4c", giro: -.2 }); colar(c, b, 40, 800, 700, undefined, { cor: "#160e4c", traco: 12 }); titulo(c, [["NiGHTS", .94]], { x: 30, y: 70, larg: w - 60, fonte: "900 {}px Cinzel", tintas: ["#fff2c0", "#ffd86a"], contorno: "#160e4c", traco: .16 }); titulo(c, [["INTO DREAMS", .74]], { x: 40, y: 292, larg: w - 80, fonte: "900 {}px Cinzel", tintas: ["#ffffff"], contorno: "#160e4c", traco: .2 });
      },
    },
  },

  "crazy-taxi": {
    luz: { ...DIA, sol: ["#fff4d8", 3.3, [-15, 24, 16]], ceu: ["#f0faff", "#8a8a7a", .9], contra: ["#ffd89a", 1.5, [14, 12, -18]], reflexo: { parede: "#cfeaff", mesa: "#8a8894", teto: "#ffffff", lado: "#fff0d0", outro: "#ffd8a0", forca: .55 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#1f7fe8"], [.3, "#58b0fa"], [.56, "#c4ecff"], [.62, "#e8fbff"]]); F.nuvem(g, 26, 36, .9); F.nuvem(g, 232, 22, .8); F.nuvem(g, 150, 60, .55); const m = g.createLinearGradient(0, 150, 0, 204); m.addColorStop(0, "#2f8fe8"); m.addColorStop(1, "#1f62c4"); g.fillStyle = m; g.fillRect(0, 150, w, 56); for (let i = 0; i < 40; i++) { g.fillStyle = i % 3 ? "#7fc4ff" : "#ffffff"; g.fillRect((i * 67) % w, 152 + (i * 29) % 40, 4 + i % 4 * 3, 1); }
      F.morro(g, 18, 156, 110, 26, "#5fa45a", "#8fcf72", "#44824a"); F.morro(g, 286, 158, 130, 44, "#5fa45a", "#8fcf72", "#44824a"); pontePensil(g, 40, 146, 190, 62);
      const casa = (x, l, a, c, luz) => { g.fillStyle = c; g.fillRect(x, 200 - a, l, a); g.fillStyle = luz; g.fillRect(x, 200 - a, l * .24, a); g.fillStyle = "#ffffff"; g.fillRect(x - 1, 198 - a, l + 2, 3); g.fillStyle = "#3f5a86"; for (let i = 0; i < Math.floor((l - 3) / 7); i++) for (let j = 0; j < Math.floor((a - 6) / 10); j++) g.fillRect(x + 4 + i * 7, 206 - a + j * 10, 4, 6); };
      [[-3, 26, 78, "#ff9a7a", "#ffc0a4"], [22, 22, 56, "#fff0c4", "#fffae4"], [118, 24, 40, "#8fd8d0", "#bcf0e8"], [141, 22, 58, "#ffd06a", "#ffe6a4"], [206, 24, 52, "#f8b0cc", "#ffd2e2"], [229, 28, 76, "#a8c8f8", "#ccdffc"], [256, 34, 96, "#fff0c4", "#fffae4"]].forEach((q) => casa(...q));
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, V.PISOS.avenida()); const g = objeto(0, 0, 0, { traco: 0 }), am = O.cor("#ffd23f", .6), claro = O.cor("#f4ead8", .75); for (let i = 0; i < 9; i++) k.caixa(g, 2.7, .03, .42, am, -18 + i * 4.5, 0, 4.7, null, .005); k.caixa(g, 40, .5, 1.6, claro, 0, -.12, 10.3, null, .1); k.caixa(g, 40, .5, 5, claro, 0, -.12, -7.6, null, .1);
      caixa(-7.7, -3.4, .4); con(5, -.6, -.36, 1.2); ctl(-4.4, 7.9, -.04, .98); O.palmeira(k, objeto(12.8, .3, -7.8), 13.6); O.palmeira(k, objeto(-.2, .3, -8.2), 10.4); const s = objeto(6.2, 12.2, -6, { giro: -.24, esc: .92 }); s.rotation.z = .1; V.setaGorda(k, s);
      V.taxi(k, objeto(8, 0, 7.4, { giro: 1.06, esc: .98 })); O.hidrante(k, objeto(-12.7, 0, 6, { giro: .3, esc: .82 })); O.dinheiro(k, objeto(-11.2, 0, 9, { giro: .3, esc: .66 }), 2); [[3, 16.6, .5], [9.8, 17.4, -.4], [1.6, 13, .9]].forEach(([x, y, giro]) => { const d = objeto(x, y, -6, { giro, esc: .62 }); d.rotation.z = giro; O.dinheiro(k, d, 1); });
    },
    console: "dreamcast", controle: "dreamcast", fio: [[0, .5, 1.6], [-2.32, .68, 4.3]],
    caixa: {
      cor: "#f7f4ec", lombada: lombada("#ff7a1c", "CRAZY TAXI", "#ffffff", "400 {}px 'Luckiest Guy'", 120),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#2f8cf0"], [.42, "#a8e0ff"], [.6, "#fff0b8"], [1, "#ffb02e"]]); for (let i = 0; i < 18; i++) F.poligono(c, i % 2 ? "#ffd23f" : "#ffc01c", [[500, 700], [500 + Math.cos(i / 18 * Math.PI * 2) * 1200, 700 + Math.sin(i / 18 * Math.PI * 2) * 1200], [500 + Math.cos((i + 1) / 18 * Math.PI * 2) * 1200, 700 + Math.sin((i + 1) / 18 * Math.PI * 2) * 1200]]); c.fillStyle = "#ff7a1c"; c.fillRect(0, 0, w, 74); c.fillStyle = "#4a4c5e"; c.fillRect(0, 1120, w, 260); c.fillStyle = "#ffffff"; for (let i = 0; i < 6; i++) c.fillRect(i * 190 - 30, 1240, 120, 22);
        const t = retrato(1000, 640, 12.6, (k, g, objeto) => { const o = objeto(0, -2.4, 0, { giro: .86 }); o.rotation.z = .06; V.taxi(k, o); }, { olho: [0, 7, 30] }), s = retrato(600, 520, 6.6, (k, g, objeto) => V.setaGorda(k, objeto(0, -2.5, 0, { giro: -.2 })), { olho: [0, 2, 30] });
        colar(c, s, 520, 470, 400, undefined, { traco: 11, giro: -.2 }); colar(c, t, 10, 620, 980, undefined, { traco: 12 }); titulo(c, [["CRAZY", .86], ["TAXI", .7]], { x: 40, y: 110, larg: w - 80, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#ffffff", "#ffd23f"], contorno: "#15151b", traco: .24, torto: 1.6, folga: .84 });
      },
    },
  },

  "columns": {
    luz: { sol: ["#fff0dc", 3, [-15, 23, 15]], ceu: ["#f4dcff", "#8a7a9c", .95], contra: ["#ffc07a", 1.9, [14, 10, -18]], reflexo: { parede: "#d8b8e8", mesa: "#b8a4c4", teto: "#fff4e8", lado: "#ffe0d0", outro: "#ffc890", forca: .56 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#3a2480"], [.22, "#7a48b8"], [.42, "#e07ab0"], [.56, "#ffb890"], [.68, "#ffe6b0"]]); estrelas(g, w, 60, 26, 3); F.sol(g, 206, 128, 22, "#fff4c8", "#ffd8a0"); F.nuvem(g, 24, 62, .9, "#f4a8d0", "#b874c0"); F.nuvem(g, 130, 40, .7, "#e898cc", "#a868bc"); F.nuvem(g, 236, 74, .8, "#ffc8c0", "#e090b0");
      F.serra(g, 192, [[50, 44, 80], [170, 34, 70], [262, 50, 74]], "#8a5aa8", "#b07cc0"); F.morro(g, 40, 204, 170, 42, "#6f4a94", "#9a70b8", "#543876"); templo(g, 44, 164, 1); F.morro(g, 200, 204, 190, 24, "#7a5298", "#a478bc", "#5c3e7c"); [[106, 26], [116, 34], [272, 32], [282, 24]].forEach(([x, a]) => { F.bola(g, "#3f3468", x, 202 - a * .6, 4.4, a * .6); });
    },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, V.PISOS.marmore()); caixa(-7.7, -3.4, .4); con(5.6, 2.4, -.3, 1.5); [[.2, 13.4], [12.6, 13.4]].forEach(([x, alt]) => V.colunaGrega(k, objeto(x, 0, -7.4, { giro: -.12, esc: 1 }), alt)); const v = objeto(6.4, 13.4, -7.4, { giro: 0 }), m = O.cor("#f6ecd6", .7), s = O.cor("#d6c49c", .75); k.caixa(v, 17, .7, 3.4, s, 0, 0, 0, null, .08); k.caixa(v, 17.6, 1.1, 3.7, m, 0, .7, 0, null, .1); for (let i = 0; i < 9; i++) k.caixa(v, .8, .7, .2, s, -7.6 + i * 1.9, .9, 1.86, null, .03);
      V.trio(k, objeto(6.5, 4.9, -6.2, { giro: -.14 }), [0, 2, 3], 1.16);
      [[-5.4, 7.6, 0, 1.2, .2], [-2.6, 8.4, 3, 1.05, -.2], [-7.7, 8.6, 4, 1, .3], [-12.6, 6, 2, 1.25, .3], [-11, 8.8, 1, .95, -.2], [-.2, 9.4, 2, .84, .1]].forEach(([x, z, t, r, giro]) => V.joia(k, objeto(x, 0, z, { giro }), t, r)); [[-4, 7.4, 1, 1.02], [-6.6, 7.9, 3, .86]].forEach(([x, z, t, r]) => V.joia(k, objeto(x, 2.15, z, { giro: .1 }), t, r)); V.anfora(k, objeto(12.4, 0, 6.6, { giro: .3, esc: .8 }));
    },
    console: "gamegear",
    caixa: {
      cor: "#23212c", lombada: lombada("#1a1824", "COLUMNS", "#ffe0a0", "900 {}px Cinzel", 118),
      pintar(c, w, h) {
        c.fillStyle = "#1a1824"; c.fillRect(0, 0, w, h); c.save(); c.beginPath(); c.rect(56, 150, w - 112, h - 206); c.clip(); degrade(c, w, h, [[.1, "#3a2480"], [.4, "#a058b8"], [.7, "#ffb08c"], [1, "#ffe6b0"]]); c.save(); c.scale(5, 5); templo(c, 100, 222, 3.1, "#a868b0", "#dca0c8"); c.restore(); c.restore();
        const j = retrato(420, 1100, 3.7, (k, g, objeto) => V.trio(k, objeto(0, -4.3, 0, { giro: -.16 }), [1, 4, 0], 1.28), { olho: [0, 2, 30] }), a = retrato(420, 1100, 5.2, (k, g, objeto) => V.colunaGrega(k, objeto(0, -6.4, 0, { giro: -.1 }), 13), { olho: [0, 2, 30] });
        colar(c, a, 50, 380, 350, undefined, { cor: "#241640" }); colar(c, a, 600, 380, 350, undefined, { cor: "#241640" }); colar(c, j, 330, 380, 340, undefined, { cor: "#241640", traco: 12 }); titulo(c, [["COLUMNS", .9]], { x: 40, y: 180, larg: w - 80, fonte: "900 {}px Cinzel", tintas: ["#fff2c8", "#ffd070"], contorno: "#241640", traco: .2 }); c.fillStyle = "#e8e4f0"; c.font = "900 66px Gabarito"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("GAME GEAR", w / 2, 78);
      },
    },
  },
};
