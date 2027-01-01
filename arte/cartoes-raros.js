// Cartões dos jogos dos consoles mais raros. Mesmo formato do cartoes.js: luz, fundo pintado, objetos e a caixa do jogo.
import * as O from "./objetos.js";
import * as D from "./objetos-duastelas.js";
import * as Q from "./objetos-raros.js";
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
};
