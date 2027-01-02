// Nintendo 64 da linha transparente: a mesma montagem do preto, com plástico colorido. Cada cor tem o seu arquivo.
import { outraCor } from "../cores.js";
import n64 from "./n64.js";

/** cor e escura: plástico da tampa e da base. */
export const sabor = (cor, escura, lancamento, sobre) => outraCor(n64, { "#3d3c42": [cor, .5, .12], "#333238": [escura, .55, .14], "#9a989f": [cor, .55, .12] }, {
  sobre,
  ficha: [["Lançamento", lancamento], ...n64.ficha.slice(1, 4), ["Mudou", "Só o plástico, que ficou transparente e colorido. Por dentro é o mesmo, e os jogos também"]],
});
