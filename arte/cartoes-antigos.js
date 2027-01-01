// Cartões dos jogos dos consoles mais antigos. Mesmo formato do cartoes.js: luz, fundo pintado, objetos e a caixa do jogo.
import { acaso } from "./base.js";
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as R from "./objetos-antigos.js";
import * as F from "./fundos.js";
import { DIA, colar, lombada, radial, retrato, titulo } from "./partes.js";

const chao = (k, objeto, piso) => O.terreno(k, objeto(0, 0, 0, { traco: 0 }), piso);
const degrade = (c, w, h, cores, y0 = 0, y1 = h) => { const d = c.createLinearGradient(0, y0, 0, y1); cores.forEach(([p, q]) => d.addColorStop(p, q)); c.fillStyle = d; c.fillRect(0, y0, w, y1 - y0); };
const faixaDeCima = (c, w, texto, fundo, tinta = "#ffffff", larg = w - 120) => { c.fillStyle = fundo; c.fillRect(0, 0, w, 118); c.fillStyle = tinta; c.font = "900 66px Gabarito"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(texto, w / 2, 62, larg); };

/** Arcos grossos dos papéis de parede dos anos 70. x e y: o centro. r: o raio de fora. */
export function arcos(g, x, y, r, passo, cores) { cores.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(1, r - i * passo), 0, 7); g.fill(); }); }
export const SETENTA = ["#7a2f12", "#c8481a", "#f0932b", "#ffc94a", "#f6e3b8"];
/** A partida, para pintar em uma tela. u: o tamanho de um quadradinho. */
export function partida(c, w, h, u = w / 40, [a, b] = [3, 2], fundo = "#121114") {
  c.fillStyle = fundo; c.fillRect(0, 0, w, h); c.fillStyle = "#fffdf0"; c.fillRect(0, u, w, u); c.fillRect(0, h - u * 2, w, u); for (let y = u * 3; y < h - u * 3; y += u * 2) c.fillRect(w / 2 - u / 2, y, u, u);
  const n = { 2: "111001111100111", 3: "111001111001111", 0: "111101101101111", 1: "010110010010111" }; [[a, w / 2 - u * 6.4], [b, w / 2 + u * 2.5]].forEach(([d, x]) => [...n[d]].forEach((v, i) => v === "1" && c.fillRect(x + (i % 3) * u * 1.3, u * 4 + Math.floor(i / 3) * u * 1.3, u * 1.32, u * 1.32)));
  c.fillRect(u * 3, h * .52, u * 1.2, u * 7); c.fillRect(w - u * 4.2, h * .36, u * 1.2, u * 7); c.fillRect(w * .3, h * .66, u * 1.3, u * 1.3);
}

export const ANTIGOS = {
  "pong": {
    luz: { ...DIA, sol: ["#fff0d0", 3, [-15, 24, 16]], contra: ["#ffb078", 1.5, [14, 12, -18]] },
    fundo(g, w, h) { g.fillStyle = "#f6e3b8"; g.fillRect(0, 0, w, h); arcos(g, 214, 176, 168, 20, SETENTA); arcos(g, 20, 40, 92, 14, [...SETENTA].reverse()); g.fillStyle = "#3a1a10"; g.fillRect(0, 184, w, 40); },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, R.PISOS.quadra()); caixa(-7.7, -3.4, .4); con(5, .6, -.3, 1.06); R.tvDeTubo(k, objeto(6.9, 0, -7.2, { giro: -.16, esc: .9 }), (c, a, b) => partida(c, a, b, a / 26));
      R.raquete(k, objeto(-12.9, 0, 3.4), 7.4); R.raquete(k, objeto(13, 0, 2.2), 7.4); R.bolaQuadrada(k, objeto(-1.6, .2, 7.8), 2.1, [-2.1, .1, -.7]); N.bolinha?.(k, objeto(8.8, 0, 8.6, { esc: 1.2 }));
    },
    console: "telejogo",
    caixa: {
      cor: "#c8481a", lombada: lombada("#7a2f12", "PONG", "#ffc94a", "400 {}px 'Bowlby One'", 120),
      pintar(c, w, h) {
        c.fillStyle = "#f6e3b8"; c.fillRect(0, 0, w, h); arcos(c, w * .5, h * .98, 900, 96, SETENTA); c.fillStyle = "#3a1a10"; c.beginPath(); c.roundRect(96, 560, w - 192, 640, 90); c.fill(); c.save(); c.beginPath(); c.roundRect(140, 604, w - 280, 552, 60); c.clip(); c.translate(140, 604); partida(c, w - 280, 552); c.restore();
        titulo(c, [["PONG"]], { x: 70, y: 170, larg: w - 140, fonte: "400 {}px 'Bowlby One'", tintas: ["#ffc94a", "#f0932b", "#e85a24", "#c8481a"], contorno: "#3a1a10", traco: .22, sombra: .06 });
        c.fillStyle = "#3a1a10"; c.font = "900 66px Gabarito"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("TÊNIS, FUTEBOL E PAREDÃO", w / 2, 1276, w - 130); faixaDeCima(c, w, "TELEJOGO", "#3a1a10", "#ffc94a");
      },
    },
  },
};
