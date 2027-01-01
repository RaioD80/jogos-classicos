// Faixas dos jogos dos consoles mais antigos. Mesmo formato do faixas.js: paisagem pintada, enfeites pequenos e, à direita, os objetos do jogo.
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as R from "./objetos-antigos.js";
import * as F from "./fundos.js";
import { SETENTA, arcos, partida } from "./cartoes-antigos.js";
import { A, CHAO, L, espalhar, espelhar, piso } from "./partes.js";

export const FAIXAS_ANTIGAS = {
  "pong": {
    fundo(g) { g.fillStyle = "#f6e3b8"; g.fillRect(0, 0, L, A); espelhar(g, () => { [[40, 78, 62], [176, 92, 74]].forEach(([x, y, r]) => arcos(g, x, y, r, r / 6, SETENTA)); arcos(g, 110, 8, 24, 5, [...SETENTA].reverse()); arcos(g, 254, 14, 22, 4.6, [...SETENTA].reverse()); }); g.fillStyle = "#3a1a10"; g.fillRect(0, CHAO - 2, L, 30); },
    montar(k, objeto) {
      piso(k, objeto, R.PISOS.quadra()); R.raquete(k, objeto(-26.4, 0, -1), 3.6); R.bolaQuadrada(k, objeto(-16, .6, -1), .9, [-1.1, .5, 0]); R.raquete(k, objeto(-6.6, 0, -1), 3.6); R.bolaQuadrada(k, objeto(4.4, 1.2, -1), .9, [-1.1, -.34, 0]);
      R.digito(k, objeto(13.6, 0, -2), 3, .84); R.digito(k, objeto(17.2, 0, -2), 2, .84); R.tvDeTubo(k, objeto(23.4, 0, -2.6, { giro: -.16, esc: .5 }), (c, w, h) => partida(c, w, h, w / 26));
    },
  },
};
