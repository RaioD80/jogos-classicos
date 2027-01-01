// Faixas dos jogos dos portáteis. Mesmo formato do faixas.js: paisagem pintada, enfeites pequenos e, à direita, os objetos do jogo.
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as P from "./objetos-portateis.js";
import * as D from "./objetos-duastelas.js";
import * as S from "./objetos-psp.js";
import * as F from "./fundos.js";
import { arvoreRedonda, brotos, casteloGotico, cidadezinha, cupulas, eclipse, entardecer, estrelas, raios } from "./cartoes-portateis.js";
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
  "nintendogs": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#3fb8da"], [.44, "#a4e6e2"], [.8, "#fff2b8"]]); espelhar(g, () => {
        F.nuvem(g, 44, 22, .6); F.nuvem(g, 196, 16, .6); F.morro(g, 70, CHAO + 4, 150, 24, "#8fd06a", "#b0e486", "#72b852"); F.morro(g, 214, CHAO + 4, 130, 18, "#7cc45c", "#a2dc78", "#62aa48"); [[8, 20, 20, "#ff8f7a", "#c24a3c"], [32, 18, 15, "#ffd26a", "#c98a2a"], [118, 20, 18, "#8fb8f4", "#4a6cc0"], [142, 18, 22, "#f7a8cc", "#b8508a"], [240, 20, 19, "#ffd26a", "#c98a2a"]].forEach(([x, l, a, c, t]) => { const b = CHAO + 3; g.fillStyle = c; g.fillRect(x, b - a, l, a); F.poligono(g, t, [[x - 3, b - a], [x + l / 2, b - a - l * .5], [x + l + 3, b - a]]); g.fillStyle = "#fff8e0"; g.fillRect(x + 4, b - a + 4, 4, 5); g.fillRect(x + l - 8, b - a + 4, 4, 5); });
      });
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.grama("#b5763c")); [[-23, 5], [-7, 5], [8, 4]].forEach(([x, n]) => D.cerca(k, objeto(x, 0, -2.6, { esc: .62 }), n, 3.2)); espalhar([[-26, -.6, .5], [-10.6, -.6, .5], [5, -.6, .5]], (x, z, t) => D.osso(k, objeto(x, 0, z, { giro: .2 }), "#fff3d8", t)); espalhar([[-18.6, -.8, .7], [-2.6, -.8, .7]], (x, z, esc) => N.bolinha(k, objeto(x, 0, z, { esc }))); espalhar([[-14.6, -.6, .5], [1.2, -.6, .5]], (x, z, esc, i) => O.flor(k, objeto(x, 0, z, { esc }), i ? "#ffd84a" : "#ff7aa8"));
      O.arvore(k, objeto(25.4, 0, -2.6, { esc: .42 })); D.casaDoCachorro(k, objeto(16.6, 0, -2, { giro: -.2, esc: .56 })); D.filhote(k, objeto(21.4, 0, -.6, { giro: -.2, esc: .58 })); D.filhote(k, objeto(12.4, 0, -.4, { giro: .2, esc: .44 }), { pelo: "#f3c06a", orelha: "#d8923a", clara: "#fff8e6", coleira: "#2f8fd8", empe: true }); D.tigela(k, objeto(24.8, 0, .6, { esc: .4 }));
    },
  },
  "luigis-mansion-2": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#111a4c"], [.4, "#2a4a8a"], [.72, "#4fae9a"], [.94, "#b8f0b0"]]); estrelas(g, L, 30, 44, 7, "#dff4ff"); F.sol(g, 356, 24, 13, "#f6f7d8", "#9fe0d8");
      espelhar(g, () => { F.nuvem(g, 50, 20, .6, "#4a62a8", "#33488c"); F.nuvem(g, 206, 14, .6, "#4a62a8", "#33488c"); F.serra(g, CHAO + 5, [[60, 22, 100], [160, 18, 90], [270, 21, 90]], "#24447c", "#30588f"); casteloGotico(g, CHAO + 4, [[30, 9, 22], [40, 11, 30], [150, 9, 26], [160, 11, 18], [246, 9, 22], [256, 11, 30]], "#182c5c", "#ffd86a"); [[86, 1], [206, 4]].forEach(([x, s]) => F.arvoreSeca(g, x, CHAO + 4, 22, "#121f48", s)); });
    },
    montar(k, objeto) {
      piso(k, objeto, D.PISOS.jardim()); espalhar([[-24.6, -1.8, .5], [-8.6, -1.8, .5], [6.6, -1.8, .5]], (x, z, esc) => D.lapide(k, objeto(x, 0, z, { giro: .1, esc }))); espalhar([[-18, 1, .42, "#4fd4ea"], [-1.6, 1, .42, "#b07aff"], [11.4, 1.2, .4, "#7bea6a"]], (x, y, esc, i, c) => D.fantasma(k, objeto(x, y, -1, { giro: .1, esc }), c)); espalhar([[-13.4, -.8, .48], [2.4, -.8, .48]], (x, z, esc) => O.moeda(k, objeto(x, 0, z, { giro: .2, esc })));
      D.mansao(k, objeto(17.4, 0, -2.6, { giro: -.14, esc: .4 })); D.portao(k, objeto(23.4, 0, -2.4, { esc: .6 }), 6); D.aspirador(k, objeto(21.2, 0, -.2, { giro: -.5, esc: .46 })); D.fantasma(k, objeto(25.4, 1.6, -.6, { giro: -.3, esc: .5 }), "#4fd4ea");
    },
  },
  "patapon": {
    fundo(g) {
      F.ceu(g, L, A, entardecer); F.sol(g, 300, 34, 15, "#fff6cf", "#fffbe6");
      espelhar(g, () => { F.nuvem(g, 44, 18, .6, "#f4fff4", "#a8dcc8"); F.nuvem(g, 190, 13, .5, "#f4fff4", "#a8dcc8"); F.morro(g, 70, CHAO + 4, 150, 24, "#58a898", "#6cbaa2", "#4a9488"); F.morro(g, 220, CHAO + 4, 160, 28, "#4a9a92", "#5cac9c", "#3e8480"); [[30, CHAO, 30], [126, CHAO + 1, 26], [248, CHAO, 32]].forEach(([x, y, a]) => arvoreRedonda(g, x, y, a, "#2d6c76")); brotos(g, "#1f4f5c", [[64, CHAO + 4, 17], [92, CHAO + 4, 12, -1], [172, CHAO + 4, 18], [210, CHAO + 4, 13, -1]]); });
    },
    montar(k, objeto) {
      piso(k, objeto, S.PISOS.tribo()); espalhar([[-26, -1, .44, "arco"], [-22.6, -1, .44, "lanca"], [-19.2, -1, .44, "lanca"], [-15.6, -1, .44, "escudo"], [-6.6, -1, .44, "arco"], [-3.2, -1, .44, "lanca"], [.2, -1, .44, "lanca"], [3.8, -1, .44, "escudo"]], (x, z, esc, i, tipo) => S.guerreiro(k, objeto(x, 0, z, { giro: .1, esc }), tipo)); espalhar([[-11.4, -1, 2.6], [-9.4, -.4, 1.7], [8, -1, 2.4], [10, -.4, 1.6]], (x, z, a, i) => S.broto(k, objeto(x, 0, z), a, i % 2 ? -1 : 1));
      S.guerreiro(k, objeto(13.4, 0, -1.2, { giro: .1, esc: .48 }), "capitao"); S.tambor(k, objeto(18.6, 0, -.4, { giro: -.1, esc: .54 }), "PATA"); S.torreDeMadeira(k, objeto(24.4, 0, -2, { giro: -.16, esc: .35 }));
    },
  },
  "persona-4-golden": {
    fundo(g) { raios(g, L, CHAO + 6, 300, 40); espelhar(g, () => { F.morro(g, 60, CHAO + 6, 170, 26, "#e88a1c", "#f29c2c", "#d87a12"); F.morro(g, 226, CHAO + 6, 190, 30, "#e07f18", "#ec9026", "#cf7010"); cidadezinha(g, 280, CHAO + 5, [[10, 20, 14], [62, 18, 12], [124, 20, 14], [176, 18, 12], [236, 22, 15]], [-16, 46, 108, 164, 222], "#6a2c1c", "#ffe23a", .56); }); },
    montar(k, objeto) {
      piso(k, objeto, S.PISOS.palco()); espalhar([[-25.6, -1, .4], [-8.4, -1, .4], [7.4, -1, .4]], (x, z, esc) => S.guardaChuva(k, objeto(x, 0, z, { giro: .2, esc }))); espalhar([[-21, -.8, .38], [-3.6, -.8, .38]], (x, z, esc) => S.tvDaMeiaNoite(k, objeto(x, 0, z, { giro: .2, esc }))); espalhar([[-17, -.8, .36], [.4, -.8, .36]], (x, z, esc) => S.carta(k, objeto(x, 0, z, { giro: .3, esc }))); espalhar([[-13, 0, .34], [3.6, 0, .34], [11.6, 0, .34]], (x, z, esc) => S.oculos(k, objeto(x, 0, z, { giro: .2, esc })));
      S.guardiao(k, objeto(15.6, 0, -1.2, { giro: .1, esc: .45 })); S.carta(k, objeto(18.9, 0, .2, { giro: -.2, esc: .44 })); S.tvDaMeiaNoite(k, objeto(23.6, 0, -1.6, { giro: -.16, esc: .46 })); S.relogio(k, objeto(20.8, 0, 1, { giro: -.1, esc: .28 }));
    },
  },
};
