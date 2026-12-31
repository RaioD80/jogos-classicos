// Faixas dos jogos dos portáteis. Mesmo formato do faixas.js: paisagem pintada, enfeites pequenos e, à direita, os objetos do jogo.
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as P from "./objetos-portateis.js";
import * as F from "./fundos.js";
import { casteloGotico, cupulas, eclipse, estrelas } from "./cartoes-portateis.js";
import { A, CHAO, L, espalhar, espelhar, piso } from "./partes.js";

export const FAIXAS_PORTATEIS = {
  "tetris": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#2a1f6c"], [.36, "#7a3a9c"], [.66, "#e0628c"], [.9, "#ffb87a"]]); estrelas(g, L, 28, 40, 3); F.nuvem(g, 266, 12, .6, "#a04aa0", "#743a94");
      espelhar(g, () => { F.nuvem(g, 36, 20, .6, "#d868a8", "#9a4498"); F.nuvem(g, 190, 26, .6, "#d868a8", "#9a4498"); cupulas(g, CHAO + 4, [[24, 14, 22, "#8a4298"], [42, 18, 34, "#b04e90"], [60, 12, 24, "#8a4298"], [130, 14, 24, "#8a4298"], [148, 19, 38, "#b04e90"], [168, 14, 26, "#8a4298"], [250, 14, 24, "#8a4298"], [268, 18, 32, "#b04e90"]], "#64327c", "#7c4294"); g.fillStyle = "#532a6c"; g.fillRect(0, CHAO - 4, 290, 10); for (let x = 0; x < 290; x += 7) g.fillRect(x, CHAO - 7, 4, 4); });
    },
    montar(k, objeto) {
      piso(k, objeto, P.PISOS.tabuleiro()); espalhar([[-26, -1, .78, "J"], [-22.6, -1, .78, "S"], [-14.4, -1, .74, "O"], [-8.4, -1, .74, "T"], [-1.2, -1, .74, "Z"], [6, -1, .74, "L"], [10.4, -1, .74, "O"]], (x, z, l, i, n) => P.tetra(k, objeto(x, 0, z, { giro: -.12 }), n, l * 1.24));
      P.cupula(k, objeto(16.4, 0, -2.2, { giro: -.12, esc: .47 }), { alt: 6.4, r: 1.9, cores: ["#2f8fd8", "#fff3d8"] }); P.cupula(k, objeto(20.4, 0, -2.6, { giro: -.12, esc: .47 }), { alt: 8, r: 2.3, cores: ["#e0342c", "#ffd23a"] }); P.cupula(k, objeto(24.6, 0, -2.2, { giro: -.12, esc: .47 }), { alt: 5.6, r: 1.9, cores: ["#2fa84c", "#f6f0d0"] }); P.tetra(k, objeto(18.4, 0, .6, { giro: -.12 }), "T", .92); P.tetra(k, objeto(22.6, 0, .6, { giro: -.12 }), "I", .9);
    },
  },
  "aria-of-sorrow": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#2a1348"], [.36, "#6a2560"], [.66, "#d0505a"], [.92, "#ffb070"]]); estrelas(g, L, 26, 34, 5, "#ffd8e8"); eclipse(g, 362, 27, 14);
      espelhar(g, () => { F.nuvem(g, 60, 20, .6, "#7a2f68", "#54204f"); F.nuvem(g, 210, 14, .6, "#7a2f68", "#54204f"); casteloGotico(g, CHAO + 4, [[20, 10, 30], [32, 8, 42], [44, 12, 26], [120, 10, 32], [134, 14, 24], [146, 8, 40], [236, 10, 30], [250, 8, 42], [264, 12, 26]], "#35204f"); F.serra(g, CHAO + 5, [[80, 12, 60], [190, 13, 60], [280, 11, 50]], "#442a60", "#5e407c"); F.arvoreSeca(g, 90, CHAO + 4, 20, "#22143c", 3); F.arvoreSeca(g, 206, CHAO + 4, 18, "#22143c", 5); });
    },
    montar(k, objeto) {
      piso(k, objeto, P.PISOS.cripta()); espalhar([[-25.6, -1.6, .44], [-12, -1.6, .44], [2, -1.6, .44]], (x, z, esc) => P.castical(k, objeto(x, 0, z, { giro: .1, esc }), 6.4)); espalhar([[-19.4, -1, .4, "#ff4438"], [-6.4, -1, .4, "#3a8cff"], [7.6, -1, .4, "#ffc92a"]], (x, z, r, i, c) => P.alma(k, objeto(x, .6, z), c, r)); N.caveira(k, objeto(11.4, 0, -.8, { giro: -.3, esc: .5 }));
      P.torreGotica(k, objeto(16.6, 0, -2.4, { giro: -.1, esc: .5 }), 9, 1.6); P.vitral(k, objeto(20.2, 0, -2.4, { giro: -.08, esc: .5 }), 6, 11); P.torreGotica(k, objeto(24.4, 0, -2.4, { giro: -.1, esc: .47 }), 9.4, 1.7); O.espadao(k, objeto(22.6, 0, .2, { giro: -.3, esc: .42 })); P.morcego(k, objeto(13.8, 4.6, -1.4, { giro: .2 }), "#4a2f6c", .42);
    },
  },
};
