// Faixas dos consoles que entraram depois. Mesmo formato do faixas.js: paisagem pintada, enfeites pequenos e, à direita, os objetos do jogo.
import { acaso } from "./base.js";
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as V from "./objetos-novos.js";
import * as F from "./fundos.js";
import { JANKEN, casteloAoLonge, pontePensil, templo } from "./cartoes-novos.js";
import { A, CHAO, L, espalhar, espelhar, piso } from "./partes.js";

const estrelas = (g, h, n) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 4 ? "#ffffff" : "#ffd8f4"; g.fillRect((i * 97) % L, (i * 31) % h, i % 6 ? 1 : 2, i % 6 ? 1 : 2); } };
const capins = (k, objeto, lista, cores) => espalhar(lista, (x, z, esc) => N.capim(k, objeto(x, 0, z, { esc, traco: 1 }), cores));

export const NOVAS = {
  "alex-kidd": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#4a9cf2"], [.45, "#86c8fc"], [.86, "#dcf5ff"]]); F.serra(g, CHAO + 4, [[280, 30, 50]], "#3f9c7c", "#74c8a0"); espelhar(g, () => { F.nuvem(g, 40, 18, .7); F.nuvem(g, 150, 12, .6); F.nuvem(g, 236, 24, .6); F.serra(g, CHAO + 4, [[34, 34, 46], [120, 28, 44], [206, 42, 54]], "#3f9c7c", "#74c8a0"); F.morro(g, 74, CHAO + 6, 120, 17, "#3fae4a", "#86dc6a", "#2a8a3c"); F.morro(g, 232, CHAO + 6, 130, 20, "#48b850", "#8fe474", "#2f9444"); }); casteloAoLonge(g, 280, 50, .5);
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.grama()); espalhar([[-24.4, 1], [-22, 2], [-8.6, 1], [5.8, 2], [8.2, 1]], (x, n) => { for (let i = 0; i < n; i++) V.blocoEstrela(k, objeto(x, i * 2.26, -2.6, { esc: .8 })); }); V.bolinhoDeArroz(k, objeto(-15.6, 0, -1.4, { giro: .2, esc: .66 })); N.sacoDeMoedas(k, objeto(-2.4, 0, -1.2, { esc: .5 })); capins(k, objeto, [[-18.8, -.6, .7], [-12, -1, .7], [1.4, -.8, .8], [11.4, -.6, .7]]);
      JANKEN.forEach((j, i) => V.mao(k, objeto(15.2 + i * 3.7, 0, -2.6, { giro: -.2 + i * .1, esc: .62 }), ...j)); V.motinho(k, objeto(25.2, 0, .6, { giro: 1.05, esc: .62 }));
    },
  },
  "nights": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#2a1a70"], [.34, "#6a3cb4"], [.66, "#d070c4"], [.88, "#ffc4a8"]]); estrelas(g, 44, 60); F.sol(g, 280, 26, 15, "#ffe9a8", "#ffc8e8"); [[275, 22, 2.6], [286, 30, 3.2], [283, 19, 1.8]].forEach(([x, y, r]) => F.bola(g, "#f2cf84", x, y, r));
      espelhar(g, () => { F.nuvem(g, 50, 26, .6, "#c88ae8", "#8a5ac8"); F.nuvem(g, 178, 34, .6, "#f0a8dc", "#b878d0"); F.morro(g, 46, CHAO + 6, 130, 32, "#5a3aa8", "#8a62d8", "#432a86"); F.morro(g, 214, CHAO + 6, 150, 38, "#5a3aa8", "#8a62d8", "#432a86"); F.morro(g, 132, CHAO + 6, 120, 20, "#6f48c0", "#a078e8", "#523296"); [18, 88, 168, 252].forEach((x) => { g.fillStyle = "#4a2468"; g.fillRect(x - 1, CHAO - 10, 2, 16); F.bola(g, "#c84ab0", x, CHAO - 12, 7, 6); F.bola(g, "#f08ad8", x - 2, CHAO - 14, 3.6, 2.8); }); });
    },
    montar(k, objeto) {
      piso(k, objeto, V.PISOS.sonho()); espalhar([[-23.6, 1.6], [-20, 3], [-16.4, 1.6]], (x, y) => O.argola(k, objeto(x, y, -2.2, { giro: .4, esc: .8 }))); espalhar([[-9, -1.6, .7, "#4a9cff"], [-6.6, -1, .56, "#ffd23f"], [3.4, -1.6, .7, "#ff4a5a"], [5.6, -1, .54, "#4ae08a"]], (x, z, r, i, c) => O.orbe(k, objeto(x, 0, z), c, r)); capins(k, objeto, [[-12.6, -.6, .7], [-2, -1, .8], [9.4, -.8, .7]], ["#217a66", "#3fb48c", "#8af0c0"]);
      V.torreDoRelogio(k, objeto(24.4, 0, -3, { giro: -.3, esc: .5 }), 9); V.chapeuDeBobo(k, objeto(18.2, .1, -.6, { giro: -.2, esc: .62 })); O.argola(k, objeto(13, 1.8, -2.4, { giro: .4, esc: .9 }));
    },
  },
  "crazy-taxi": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#3f94ee"], [.46, "#8accfc"], [.78, "#e0f8ff"]]); const m = g.createLinearGradient(0, CHAO - 14, 0, CHAO + 8); m.addColorStop(0, "#2f8fe8"); m.addColorStop(1, "#1f62c4"); g.fillStyle = m; g.fillRect(0, CHAO - 14, L, 24); for (let i = 0; i < 50; i++) { g.fillStyle = i % 3 ? "#7fc4ff" : "#ffffff"; g.fillRect((i * 67) % L, CHAO - 13 + (i * 29) % 14, 4 + i % 4 * 2, 1); }
      F.nuvem(g, 60, 16, .7); F.nuvem(g, 210, 22, .6); F.nuvem(g, 390, 14, .7); F.nuvem(g, 508, 26, .6); pontePensil(g, 176, CHAO - 15, 190, 40);
      const casa = (x, l, a, c, luz) => { const y = CHAO + 6; g.fillStyle = c; g.fillRect(x, y - a, l, a); g.fillStyle = luz; g.fillRect(x, y - a, l * .24, a); g.fillStyle = "#ffffff"; g.fillRect(x - 1, y - a - 2, l + 2, 2); g.fillStyle = "#3f5a86"; for (let i = 0; i < Math.floor((l - 3) / 6); i++) for (let j = 0; j < Math.floor((a - 5) / 8); j++) g.fillRect(x + 3 + i * 6, y - a + 4 + j * 8, 3, 4); };
      const cs = [["#ff9a7a", "#ffc0a4"], ["#fff0c4", "#fffae4"], ["#8fd8d0", "#bcf0e8"], ["#ffd06a", "#ffe6a4"], ["#f8b0cc", "#ffd2e2"], ["#a8c8f8", "#ccdffc"]]; for (let i = 0; i < 17; i++) { const x = i < 8 ? i * 21 : 384 + (i - 8) * 21; casa(x, 19, 20 + Math.round(acaso(i * 5) * 24), ...cs[i % 6]); }
    },
    montar(k, objeto) {
      piso(k, objeto, V.PISOS.avenida()); const e = objeto(0, 0, 0, { traco: 0 }), am = O.cor("#ffd23f", .6), claro = O.cor("#f4ead8", .75); for (let i = 0; i < 16; i++) k.caixa(e, 2, .03, .3, am, -29 + i * 3.9, 0, .4, null, .005); k.caixa(e, 62, .3, 1.8, claro, 0, -.06, -3.4, null, .06);
      espalhar([[-24.4, -3.2, 5.6], [-10.4, -3.2, 5], [4.6, -3.2, 5.6]], (x, z, alt) => O.palmeira(k, objeto(x, .2, z), alt)); O.hidrante(k, objeto(-17.4, .2, -2.6, { esc: .6 })); O.dinheiro(k, objeto(-3.2, 0, -1.4, { giro: .3, esc: .52 }), 2);
      V.taxi(k, objeto(19.6, 0, .2, { giro: 1.12, esc: .8 })); O.palmeira(k, objeto(26, .2, -3.2), 5.8); const s = objeto(13.6, 2.2, -2.4, { giro: -.1, esc: .72 }); V.setaGorda(k, s);
    },
  },
  "columns": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#4a2f94"], [.34, "#a05cb8"], [.62, "#f08ea8"], [.88, "#ffd8a0"]]); estrelas(g, 26, 34); F.sol(g, 300, CHAO - 30, 13, "#fff4c8", "#ffd8a0");
      espelhar(g, () => { F.nuvem(g, 40, 22, .6, "#f4a8d0", "#b874c0"); F.nuvem(g, 196, 16, .6, "#f4a8d0", "#b874c0"); F.serra(g, CHAO + 4, [[30, 24, 50], [150, 20, 48], [250, 28, 50]], "#8a5aa8", "#b07cc0"); F.morro(g, 90, CHAO + 6, 130, 18, "#6f4a94", "#9a70b8", "#543876"); templo(g, 90, CHAO - 10, .72); F.morro(g, 214, CHAO + 6, 140, 13, "#7a5298", "#a478bc", "#5c3e7c"); [16, 30, 158, 250, 264].forEach((x, i) => F.bola(g, "#3f3468", x, CHAO - 6, 3, 12 + i % 3 * 2)); });
    },
    montar(k, objeto) {
      piso(k, objeto, V.PISOS.marmore()); espalhar([[-24.6, 6.6], [-9.4, 6], [5.8, 6.6]], (x, alt) => V.colunaGrega(k, objeto(x, 0, -2.8, { giro: -.06, esc: .6 }), alt / .6)); espalhar([[-18.6, -1.2, .7, 0], [-16.6, -.6, .56, 1], [-3.8, -1.2, .7, 2], [-1.8, -.6, .56, 3], [10.2, -.8, .6, 4]], (x, z, r, i, t) => V.joia(k, objeto(x, 0, z, { giro: .2 }), t, r));
      V.anfora(k, objeto(14.6, 0, -1.4, { giro: .2, esc: .62 })); V.trio(k, objeto(19, 0, -1.6, { giro: -.1 }), [1, 0, 4], .82); V.joia(k, objeto(21.6, 0, -.2, { giro: .2 }), 2, .8); V.colunaGrega(k, objeto(24.8, 0, -2.8, { giro: -.1, esc: .6 }), 11);
    },
  },
};
