// GameCube em outras cores: a mesma montagem do roxo. Cada cor tem o seu arquivo.
import { outraCor, comCores } from "../cores.js";
import * as CONTROLES from "../controles.js";
import gc from "./gc.js";

/** cor, escura e funda: plásticos da carcaça, da base e do fundo. letra: tinta das palavras. */
export const pintado = (cor, escura, funda, letra, lancamento, sobre) => outraCor(gc, { "#574c9e": cor, "#463d84": escura, "#3c3474": funda, "#d9d5f2": letra }, {
  controle: (k, g) => CONTROLES.gc(comCores(k, { "#d9d5f2": letra, "#3a3470": funda }), g, { cor }),
  sobre,
  ficha: [["Lançamento", lancamento], ...gc.ficha.slice(1, 4), ["Mudou", "Só a cor. As peças, os jogos e os controles são os mesmos"]],
});
