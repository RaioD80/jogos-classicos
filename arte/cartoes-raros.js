// Cartões dos jogos dos consoles mais raros. Mesmo formato do cartoes.js: luz, fundo pintado, objetos e a caixa do jogo.
import * as O from "./objetos.js";
import * as D from "./objetos-duastelas.js";
import * as Q from "./objetos-raros.js";
import * as C from "./objetos-cavernas.js";
import * as K from "./objetos-luta.js";
import * as M from "./objetos-missao.js";
import * as H from "./objetos-hotel.js";
import * as E from "./objetos-estrada.js";
import { esporte } from "../carros.js";
import { tatuTanque } from "../bichos.js";
import { DIA, colar, lombada, retrato, titulo } from "./partes.js";

const chao = (k, objeto, piso) => O.terreno(k, objeto(0, 0, 0, { traco: 0 }), piso);
const degrade = (c, w, h, cores, y0 = 0, y1 = h) => { const d = c.createLinearGradient(0, y0, 0, y1); cores.forEach(([p, q]) => d.addColorStop(p, q)); c.fillStyle = d; c.fillRect(0, y0, w, y1 - y0); };
const faixaDeCima = (c, w, texto, fundo, tinta = "#ffffff", larg = w - 120) => { c.fillStyle = fundo; c.fillRect(0, 0, w, 118); c.fillStyle = tinta; c.font = "900 66px Gabarito"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(texto, w / 2, 62, larg); };

export const RAROS = {
  "food-fight": {
    luz: { ...DIA, sol: ["#fff4dc", 3, [-15, 24, 16]], contra: ["#ffd08a", 1.6, [14, 12, -18]] },
    fundo(g, w, h) { Q.refeitorio(g, w, 190); g.fillStyle = "#58bcc6"; g.fillRect(0, 186, w, 40); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, Q.PISOS.refeitorio()); caixa(-7.7, -3.4, .4); con(4.9, .2, -.34, .9); ctl(-4.2, 8, .2, 1.1);
      Q.menino(k, objeto(1, 0, -8.4, { giro: .5, esc: 1.06 })); Q.cozinheiro(k, objeto(9.6, 0, -8.2, { giro: -.42, esc: 1.06 })); Q.sorvete(k, objeto(11.6, 0, 7.6, { giro: .2, esc: .5 })); const t = objeto(5.6, 11.4, -6.4, { giro: .4, esc: .72 }); t.rotation.z = -.7; Q.torta(k, t); Q.tomate(k, objeto(-12.6, 0, 7.9, {}), 1.04); Q.melancia(k, objeto(-9.4, 0, 9.3, { giro: .3 }), .56);
    },
    console: "atari7800", controle: "proline", fio: [[0, .5, -2.6], [-3.3, .56, 3.1]],
    caixa: {
      cor: "#c9c5ba", lombada: lombada("#1d1d22", "FOOD FIGHT", "#ffd23a", "400 {}px 'Luckiest Guy'", 96),
      pintar(c, w, h) {
        c.save(); c.scale(3.5, 3.5); Q.refeitorio(c, w / 3.5, 330, 1.5); c.restore(); degrade(c, w, h, [[0, "#58bcc6"], [1, "#2f8692"]], 1150, h);
        const b = retrato(w, h, 18, (k, g, objeto) => { Q.cozinheiro(k, objeto(-4.9, -3.4, -5, { giro: .4, esc: .86 }), "#2f6fe0"); Q.cozinheiro(k, objeto(5.4, -3.2, -5, { giro: -.5, esc: .86 })); Q.sorvete(k, objeto(6.2, -7.6, 1.6, { giro: .2, esc: .5 })); Q.menino(k, objeto(.2, -7.6, 2, { giro: .2, esc: 1.14 })); Q.tomate(k, objeto(-6.4, -7.4, 2), 1.1); const m = objeto(-4.6, 7, 0, { giro: .3 }); m.rotation.z = .5; Q.melancia(k, m, .7); }, { olho: [0, .4, 30], alvo: [0, -1.7, 0] }); colar(c, b, w * .5 - 520, 330, 1040, undefined, { cor: "#3a1410", traco: 9 });
        titulo(c, [["FOOD FIGHT", 1]], { x: 56, y: 168, larg: w - 112, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#fff6c8", "#ffd23a", "#ff8a2a", "#e8362c"], contorno: "#3a1410", traco: .2, torto: -.03, sombra: .06 }); faixaDeCima(c, w, "ATARI 7800", "#1d1d22", "#d9d5ca");
      },
    },
  },
  "california-games": {
    luz: { ...DIA, sol: ["#fff0d8", 2.7, [-15, 26, 9]], contra: ["#ff7ab0", 1.8, [14, 12, -18]] },
    fundo(g, w, h) { Q.praiaDaCalifornia(g, w, 190, 1.04, .44); g.fillStyle = "#f2c98a"; g.fillRect(0, 186, w, 40); },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, Q.PISOS.praia()); caixa(-7.7, -3.4, .4); con(4.9, 3.4, -.26, 1.18);
      Q.pranchaDeSurfe(k, objeto(10.4, 0, -8.6, { giro: -.2 }), { h: 14.6 }); const r = objeto(2.6, 4.2, -7.4, { giro: .3, esc: .94 }); r.rotation.z = .16; Q.skate(k, r); Q.radical(k, objeto(2.4, 5.6, -7.4, { giro: .3, esc: .94 }));
      Q.skate(k, objeto(-9, 0, 8.2, { giro: .34, esc: .92 }), { tabua: "#7a3fb0", roda: "#22b4d8" }); Q.bolinhaDePano(k, objeto(-2.2, 0, 8.8, { giro: .5 }), 1.3); D.disco(k, objeto(11.4, 0, 8, { giro: .2 }), "#22b4d8", "#ffe04a");
    },
    console: "lynx",
    caixa: {
      cor: "#2a2450", lombada: lombada("#1d1040", "CALIFORNIA GAMES", "#ffd23a", "900 {}px Gabarito", 78),
      pintar(c, w, h) {
        c.save(); c.scale(3.6, 3.6); Q.praiaDaCalifornia(c, w / 3.6, 306, 1.6, .54); c.restore(); degrade(c, w, h, [[0, "#f2c98a"], [1, "#d9a058"]], 1096, h);
        const b = retrato(w, h, 18, (k, g, objeto) => { const s = objeto(-.5, -1.9, -2, { giro: .3, esc: .8 }); s.rotation.z = .2; Q.skate(k, s); Q.radical(k, objeto(-.74, -.8, -2, { giro: .3, esc: .8 })); Q.bmx(k, objeto(3.3, -7.4, 1, { giro: .5, esc: .82 })); Q.pranchaDeSurfe(k, objeto(-6.4, -7.2, -3, { giro: .3 }), { h: 10.4, w: 3.5 }); Q.bolinhaDePano(k, objeto(-3.8, -7.4, 2.6), 1.2); const d = objeto(6.2, 3.2, -1, { giro: .2, esc: .7 }); d.rotation.set(.9, 0, -.4); D.disco(k, d, "#22b4d8", "#ffe04a"); }, { olho: [0, .4, 30], alvo: [0, -2.4, 0] }); colar(c, b, w * .5 - 520, 330, 1040, undefined, { cor: "#2a1450", traco: 9 });
        titulo(c, [["CALIFORNIA", .72], ["GAMES", 1]], { x: 56, y: 150, larg: w - 112, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#fffbe0", "#ffe04a", "#ffa02a", "#ff4a8a"], contorno: "#2a1450", traco: .2, torto: -.03, sombra: .06, folga: .86 }); faixaDeCima(c, w, "ATARI LYNX", "#1d1d22", "#f58220");
      },
    },
  },
  "tempest-2000": {
    luz: { ...DIA, sol: ["#fff0e6", 2.9, [-15, 24, 13]], contra: ["#ff6ad8", 2.2, [14, 12, -18]] },
    fundo(g, w, h) { Q.espacoDeLuz(g, w, 190, { x: .52, y: .42 }); g.fillStyle = "#25107a"; g.fillRect(0, 186, w, 40); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, Q.PISOS.teia()); caixa(-7.7, -3.4, .4); con(4.9, .2, -.32, .84); ctl(-4.3, 8.1, .1, 1.06);
      Q.teia(k, objeto(4.6, 10.2, -7.6, { giro: -.12 }), Q.RODA(7.6, 6.4), { fundo: 5.6 }); const q = objeto(.1, 15.5, -7, { giro: -.05 }); q.rotation.z = .74; Q.garra(k, q, 1.9); const v = objeto(8.3, 12.3, -6.8, { giro: -.2 }); v.rotation.z = -.5; Q.virador(k, v, 1.7); Q.losango(k, objeto(6.2, 7.9, -7, {}), 1); Q.faiscas(k, objeto(3.6, 11.4, -6.6, { traco: 0 }), 20, 2.4);
      const c = objeto(11.6, 1.9, 6.8, { giro: -.3 }); c.rotation.z = -.2; Q.virador(k, c, 1.7); Q.losango(k, objeto(-12, 1.7, 7.4, { giro: .3 }), 1.34);
    },
    console: "jaguar", controle: "jaguar", fio: [[0, .6, -2.6], [-1.35, .62, 4.5]],
    caixa: {
      cor: "#2a1068", lombada: lombada("#12063a", "TEMPEST 2000", "#ffe24a", "900 {}px Orbitron", 76),
      pintar(c, w, h) {
        c.save(); c.scale(3.4, 3.4); Q.espacoDeLuz(c, w / 3.4, h / 3.4, { e: 1.2, y: .6, n: 210 }); c.restore();
        const b = retrato(w, h, 18, (k, g, objeto) => { Q.teia(k, objeto(0, -1.2, -3, {}), Q.RODA(8, 6.5), { fundo: 8, r: .16 }); const q = objeto(-4.4, 4.5, -1, {}); q.rotation.z = .68; Q.garra(k, q, 2.5); const v = objeto(3.7, 1.4, -1.4, { giro: -.3 }); v.rotation.z = -.9; Q.virador(k, v, 2.1); const u = objeto(-2.7, -3, -2, { giro: .2 }); u.rotation.z = .5; Q.virador(k, u, 1.2, "#3ae86a"); Q.losango(k, objeto(4.2, -4.4, -1, {}), 1.5); Q.faiscas(k, objeto(.2, .4, -1.4, { traco: 0 }), 34, 3.4, 9); }, { olho: [0, .4, 30], alvo: [0, -1.6, 0] }); colar(c, b, w * .5 - 520, 330, 1040, undefined, { cor: "#0c0428", traco: 9 });
        titulo(c, [["TEMPEST", .9], ["2000", .9]], { x: 60, y: 150, larg: w - 120, fonte: "900 {}px Orbitron", tintas: ["#fffbd0", "#ffe24a", "#ff8a3a", "#ff3b8a"], contorno: "#12063a", traco: .2, sombra: .06, folga: .9 }); faixaDeCima(c, w, "ATARI JAGUAR", "#0c0c10", "#e8342c");
      },
    },
  },
  "girls-garden": {
    luz: { ...DIA, sol: ["#fff4dc", 2.9, [-15, 24, 14]], contra: ["#ffc0d8", 1.6, [14, 12, -18]] },
    fundo(g, w, h) { Q.quintal(g, w, 190, 1, { casa: .76 }); g.fillStyle = "#58c85c"; g.fillRect(0, 186, w, 40); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, Q.PISOS.quintal()); caixa(-7.7, -3.4, .4); con(5.2, .4, -.3, .92); ctl(-4.1, 8.2, .12, 1.14);
      Q.papri(k, objeto(1.2, 0, -8, { giro: .3, esc: 1.06 })); Q.urso(k, objeto(9.8, 0, -8.6, { giro: -.42, esc: 1.06 })); Q.abelha(k, objeto(5.6, 12.6, -6.4, { giro: -.35, esc: .74 }));
      Q.poteDeMel(k, objeto(11.6, 0, 7.4, { giro: .1, esc: .74 })); [[-12.8, 7.6, "#ff8ab0", 2.6], [-10.6, 9.5, "#ffb04a", 1.9], [7.4, 9.6, "#c88af8", 1.8]].forEach(([x, z, c, a]) => Q.margarida(k, objeto(x, 0, z), { h: a, c, r: .9 }));
    },
    console: "sg1000", controle: "sega83", fio: [[0, .5, -2.3], [-5.2, .66, -.62]],
    caixa: {
      cor: "#f6c9d6", lombada: lombada("#e8507c", "GIRL'S GARDEN", "#fff6d8", "400 {}px 'Luckiest Guy'", 86),
      pintar(c, w, h) {
        c.save(); c.scale(3.5, 3.5); Q.quintal(c, w / 3.5, 240, 1.7, { casa: .74 }); c.restore(); degrade(c, w, h, [[0, "#6ed66c"], [1, "#2f9a48"]], 842, h);
        const b = retrato(w, h, 18, (k, g, objeto) => { Q.urso(k, objeto(4.9, -4.6, -4.6, { giro: -.4, esc: .92 })); Q.urso(k, objeto(-5.6, -4.2, -6, { giro: .5, esc: .72 }), { comMel: true, pelo: "#c98046" }); Q.abelha(k, objeto(5.2, 7.4, 0, { giro: -.3, esc: .7 })); Q.papri(k, objeto(-.4, -7.6, 2, { giro: .2, esc: 1.14 })); [[-7, -7.5, 3, "#ffb04a"], [-5.2, -8.2, 4.4, "#ff8ab0"], [5, -8.2, 4.4, "#ffffff"], [7.2, -7.5, 3, "#c88af8"]].forEach(([x, y, z, q]) => Q.margarida(k, objeto(x, y, z), { h: 2.4, c: q, r: 1 })); }, { olho: [0, .4, 30], alvo: [0, -1.7, 0] }); colar(c, b, w * .5 - 520, 330, 1040, undefined, { cor: "#4a1430", traco: 9 });
        titulo(c, [["GIRL'S", .66], ["GARDEN", 1]], { x: 70, y: 150, larg: w - 140, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#ffffff", "#ffd6e6", "#ff8ab4", "#ee3f7c"], contorno: "#4a1430", traco: .18, torto: -.03, sombra: .06 }); faixaDeCima(c, w, "SG-1000", "#2a4cc0", "#ffffff");
      },
    },
  },
  "bonks-adventure": {
    luz: { ...DIA, sol: ["#fff2dc", 2.9, [-15, 24, 14]], contra: ["#ffd0a0", 1.6, [14, 12, -18]] },
    fundo(g, w, h) { C.ilha(g, w, 190, 1, { vulcao: .44 }); g.fillStyle = "#62c23e"; g.fillRect(0, 186, w, 40); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, C.PISOS.selva()); caixa(-7.7, -3.4, .4); con(4.5, .5, -.34, 1.56); ctl(-4.3, 8.2, .1, 1.1);
      C.chefao(k, objeto(8.2, 0, -8.4, { giro: -.34, esc: .86 })); C.cabecudo(k, objeto(.9, 0, -7.4, { giro: .3, esc: .94 }), { soco: true });
      C.filhote(k, objeto(11.6, 0, 6.9, { giro: -.4, esc: .62 })); C.carne(k, objeto(-12, 0, 7.2, { giro: .3, esc: .58 }));
    },
    console: "pcengine", controle: "nec", fio: [[0, .45, -1.5], [1.9, 1, 2.9]],
    caixa: {
      cor: "#3f9bf2", lombada: lombada("#f08a26", "BONK'S ADVENTURE", "#fff8e0", "400 {}px 'Luckiest Guy'", 74),
      pintar(c, w, h) {
        c.save(); c.scale(3.5, 3.5); C.ilha(c, w / 3.5, 250, 1.7, { vulcao: .74 }); c.restore(); degrade(c, w, h, [[0, "#74d24c"], [1, "#2f8a3a"]], 876, h);
        const b = retrato(w, h, 18, (k, g, objeto) => { C.chefao(k, objeto(4.4, -6.4, -6, { giro: -.36, esc: .84 })); C.cabecudo(k, objeto(-2.2, -7.8, 1.6, { giro: .24, esc: 1.06 }), { soco: true }); C.filhote(k, objeto(5.8, -8.4, 3.6, { giro: -.4, esc: .66 })); C.carne(k, objeto(-7.3, -8.2, 3, { giro: .2, esc: .5 })); }, { olho: [0, .4, 30], alvo: [0, -1.9, 0] }); colar(c, b, w * .5 - 520, 330, 1040, undefined, { cor: "#3a1a10", traco: 9 });
        titulo(c, [["BONK'S", 1], ["ADVENTURE", .72]], { x: 60, y: 150, larg: w - 120, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#fffbe0", "#ffe04a", "#ffa02a", "#f2521e"], contorno: "#3a1a10", traco: .2, torto: -.04, sombra: .07, folga: .88 }); faixaDeCima(c, w, "PC ENGINE", "#f4f1e8", "#d3202c");
      },
    },
  },
  "the-king-of-fighters-98": {
    luz: { ...DIA, sol: ["#ffe6cc", 3, [-15, 24, 14]], contra: ["#ff7ab8", 2.2, [14, 12, -18]] },
    fundo(g, w, h) { K.casario(g, w, 190, 1, { lua: .5, n: 4 }); g.fillStyle = "#7c6299"; g.fillRect(0, 186, w, 40); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, K.PISOS.ladeira()); caixa(-7.7, -3.4, .4); con(5.4, .3, -.32, .96); ctl(-4.6, 8.3, .16, .78);
      K.dende(k, objeto(1.9, 0, -8, { giro: .1, esc: .98 })); K.nadja(k, objeto(10, 0, -8.4, { giro: -.34, esc: 1.04 }));
      K.gelo(k, objeto(12, 0, 6.9, { giro: .2 }), { t: .74, n: 6 }); K.fogo(k, objeto(-12.5, 0, 7.4, { giro: .3 }), { t: .8, n: 6 });
    },
    console: "neogeo", controle: "fliperama", fio: [[0, .5, -2.6], [-2.5, .57, 3.3]],
    caixa: {
      cor: "#2a1244", lombada: lombada("#1c0c34", "THE KING OF FIGHTERS '98", "#ffd23a", "900 {}px Gabarito", 66),
      pintar(c, w, h) {
        c.save(); c.scale(3.5, 3.5); K.casario(c, w / 3.5, 300, 1.75, { lua: .5, n: 3, de: 3 }); c.restore(); degrade(c, w, h, [[0, "#8d74ad"], [1, "#3a2258"]], 1046, h);
        const b = retrato(w, h, 18, (k, g, objeto) => { K.rocco(k, objeto(.4, -5.4, -5, { esc: 1.02 })); K.nadja(k, objeto(5.3, -7.9, 1, { giro: -.3, esc: .96 })); K.dende(k, objeto(-4.1, -8.2, 2.4, { giro: .2, esc: 1 })); }, { olho: [0, .4, 30], alvo: [0, -1.6, 0] }); colar(c, b, w * .5 - 520, 330, 1040, undefined, { cor: "#1c0c34", traco: 9 });
        titulo(c, [["THE KING OF", .5], ["FIGHTERS '98", 1]], { x: 50, y: 146, larg: w - 100, fonte: "400 {}px 'Bowlby One'", tintas: ["#fffbe0", "#ffe04a", "#ff9a2a", "#f0321e"], contorno: "#1c0c34", traco: .18, torto: -.04, sombra: .07, folga: .88 }); faixaDeCima(c, w, "NEO GEO", "#101014", "#ffd23a");
      },
    },
  },
  "metal-slug-1st-mission": {
    luz: { ...DIA, sol: ["#ffe8c6", 3, [-15, 24, 14]], contra: ["#ff9a6a", 2, [14, 12, -18]] },
    fundo(g, w, h) { M.selva(g, w, 190, 1, { sol: .6, n: 4, pir: [[.3, 6], [.9, 7]] }); g.fillStyle = "#b06a38"; g.fillRect(0, 186, w, 40); },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, M.PISOS.trilha()); caixa(-7.7, -3.4, .4); con(4.9, 3.3, -.26, 1.6);
      tatuTanque(k, objeto(9.4, 0, -8.2, { giro: -.5, esc: .92 })); M.recruta(k, objeto(.9, 0, -8, { giro: .26, esc: 1.04 })); M.helicoptero(k, objeto(8.6, 11.6, -9.4, { giro: .3, esc: .56 })); M.sacos(k, objeto(-9.4, 0, 8.2, { giro: .2, esc: .78 }), 3);
    },
    console: "ngpc",
    caixa: {
      cor: "#3a1424", lombada: lombada("#2a0e1c", "METAL SLUG 1ST MISSION", "#ffd23a", "900 {}px Gabarito", 64),
      pintar(c, w, h) {
        c.save(); c.scale(3.6, 3.6); M.selva(c, w / 3.6, 300, 1.7, { sol: .5, n: 3, pir: [[.16, 7], [.9, 8]] }); c.restore(); degrade(c, w, h, [[0, "#c57c42"], [1, "#6a3420"]], 1076, h);
        const b = retrato(w, h, 18, (k, g, objeto) => { tatuTanque(k, objeto(1.4, -8.6, 0, { giro: -.62, esc: 1.2 })); M.recruta(k, objeto(-3.7, -8.8, 3.4, { giro: .3, esc: 1.02 })); }, { olho: [0, .8, 30], alvo: [0, -1.6, 0] }); colar(c, b, w * .5 - 520, 330, 1040, undefined, { cor: "#2a0e1c", traco: 9 });
        titulo(c, [["METAL", .8], ["SLUG", .84], ["1ST MISSION", .78]], { x: 50, y: 142, larg: w - 100, fonte: "400 {}px 'Black Ops One'", tintas: ["#fffbe0", "#ffe04a", "#ff9a2a", "#e8402e"], contorno: "#2a0e1c", traco: .16, torto: -.035, sombra: .07, folga: .9 }); faixaDeCima(c, w, "NEO GEO POCKET COLOR", "#101014", "#ffd23a");
      },
    },
  },
  "hotel-mario": {
    luz: { ...DIA, sol: ["#fff0d6", 3, [-15, 24, 14]], contra: ["#8ab8ff", 1.8, [14, 12, -18]] },
    fundo(g, w, h) { H.corredor(g, w, 190, 1, { n: 3 }); g.fillStyle = "#c4223c"; g.fillRect(0, 186, w, 40); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, H.PISOS.tapete()); caixa(-7.7, -3.4, .4); con(5.2, .2, -.3, .8); ctl(-5.2, 8.5, .1, .98);
      H.porteiro(k, objeto(1.2, 0, -8, { giro: .16, esc: .96 })); H.lagarto(k, objeto(9.8, 0, -7.6, { giro: -.36, esc: .98 })); H.mala(k, objeto(10.6, 0, 7.6, { giro: -.36, esc: .5 }));
    },
    console: "cdi", controle: "cdi", fio: [[0, .44, -1.3], [-1.9, .72, 4.7]],
    caixa: {
      cor: "#2a1244", lombada: lombada("#1b0c38", "HOTEL MARIO", "#ffd23a", "900 {}px Gabarito", 76),
      pintar(c, w, h) {
        c.save(); c.scale(3.6, 3.6); H.corredor(c, w / 3.6, 300, 1.9, { n: 2 }); c.restore(); degrade(c, w, h, [[0, "#c4223c"], [1, "#5a0c24"]], 1076, h);
        const b = retrato(w, h, 18, (k, g, objeto) => { H.portaDoJacare(k, objeto(3.7, -8.2, -2, { giro: -.12, esc: .98 })); H.porteiro(k, objeto(-3.6, -9, 3, { giro: .22, esc: .94 })); H.mala(k, objeto(5.2, -9.6, 5, { giro: -.3, esc: .6 })); }, { olho: [0, .6, 30], alvo: [0, -1.8, 0] }); colar(c, b, w * .5 - 520, 330, 1040, undefined, { cor: "#1b0c38", traco: 9 });
        titulo(c, [["HOTEL", 1], ["MARIO", 1]], { x: 50, y: 142, larg: w - 100, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#fffbe0", "#ffe04a", "#ffb02e", "#ff6a3a"], contorno: "#1b0c38", traco: .16, torto: -.035, sombra: .07, folga: .84 }); faixaDeCima(c, w, "CD-i", "#101014", "#ffd23a");
      },
    },
  },
  "the-need-for-speed": {
    luz: { ...DIA, sol: ["#fff0d8", 2.8, [-15, 26, 11]], contra: ["#8ac8ff", 1.9, [14, 12, -18]] },
    fundo(g, w, h) { E.costa(g, w, 190, 1, { sol: .5, n: 2 }); g.fillStyle = "#4a4c5c"; g.fillRect(0, 186, w, 40); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, E.PISOS.estrada()); caixa(-7.7, -3.4, .4); con(5.2, .2, -.36, .84); ctl(-5.2, 8.5, .1, 1.02);
      esporte(k, objeto(4.6, 0, -8.6, { giro: Math.PI + .5, esc: 1.34 }), { farois: 1.2 }); E.cone(k, objeto(11.6, 0, 7.4, { esc: .86 })); E.cone(k, objeto(8.4, 0, 9.4, { esc: .6, giro: .3 }));
    },
    console: "tresdo", controle: "panasonic", fio: [[0, .44, -1.3], [1.5, .84, 4.7]],
    caixa: {
      cor: "#16131f", lombada: lombada("#0e0c16", "THE NEED FOR SPEED", "#ffd23a", "900 {}px Gabarito", 72),
      pintar(c, w, h) {
        c.save(); c.scale(3.6, 3.6); E.costa(c, w / 3.6, 250, 1.5, { sol: .5, n: 2, tarde: true }); c.restore(); degrade(c, w, h, [[0, "#4a4258"], [1, "#15101f"]], 896, h); [-1, 1].forEach((l) => { c.fillStyle = "#ffc93a"; c.beginPath(); c.moveTo(w / 2 + l * 6, 900); c.lineTo(w / 2 + l * 18, 900); c.lineTo(w / 2 + l * 84, h); c.lineTo(w / 2 + l * 30, h); c.fill(); });
        const b = retrato(w, h, 18, (k, g, objeto) => { E.policia(k, objeto(-4.7, -3.9, -7, { giro: -1.2, esc: 1.06 })); esporte(k, objeto(5, -4, -6, { giro: Math.PI + 1.14, esc: 1.06 }), { cor: "#ffc21a", escura: "#a86a0c", farois: 1.1 }); esporte(k, objeto(-.1, -8.5, 3, { giro: Math.PI + .78, esc: 1.84 }), { farois: 1.3 }); }, { olho: [0, 2.6, 30], alvo: [0, -2.2, 0] }); colar(c, b, w * .5 - 520, 330, 1040, undefined, { cor: "#0e0c16", traco: 9 });
        titulo(c, [["THE NEED", .86], ["FOR SPEED", 1]], { x: 50, y: 142, larg: w - 100, fonte: "400 {}px 'Racing Sans One'", tintas: ["#ffffff", "#ffe04a", "#ff8a2a", "#e8302e"], contorno: "#0e0c16", traco: .16, torto: -.05, sombra: .07, folga: .88 }); faixaDeCima(c, w, "3DO", "#101014", "#ffd23a");
      },
    },
  },
};
