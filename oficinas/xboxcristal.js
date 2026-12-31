// Xbox Crystal: o primeiro Xbox com a caixa transparente.
import { outraCor, comCores } from "../cores.js";
import { redondo } from "../pecas.js";
import * as CONTROLES from "../controles.js";
import xbox from "./xbox.js";

export default outraCor(xbox, { "#232427": ["#e4ebf0", .2, .1], "#1a1b1e": ["#eef3f6", .22, .12], "#2f3136": ["#eef2f5", .5, .12] }, {
  // Pelo plástico do controle aparecem a placa e os dois motores que tremem
  controle(k, g) {
    k.laje(g, redondo(6.4, 2.7, .6, 0, -.35), .09, k.plastico("#1f6a3c", .45), 0, .62, 0); k.caixa(g, 1, .16, .7, k.plastico("#1c1d20", .5), .2, .71, .5, null, .03);
    [[-3.75, .62, "#aeb3ba"], [3.75, .46, "#c9cdd3"]].forEach(([x, r, cor]) => { k.tubo(g, r, .8, k.metal(cor, .3), x, .35, .9, null, r, .05); k.tubo(g, r * .8, .14, k.metal("#d9b25a", .3), x + r * .2, 1.15, .9); k.cabo(g, [[x, .5, .2], [x * .85, .7, -.2], [x * .7, .72, -.5]], .06, k.plastico("#c8342a", .5)); });
    CONTROLES.xbox(comCores(k, { "#242529": ["#e6edf2", .24, .1], "#17181b": ["#dfe7ec", .3, .12] }), g);
  },
  sobre: "Em 2004, a Europa comemorou os dois anos do Xbox com esta edição limitada, de caixa e controle transparentes. Por dentro é igual ao preto, só que agora dá para ver tudo sem abrir.",
  ficha: [["Lançamento", "2004, na Europa"], ...xbox.ficha.slice(1, 4), ["Mudou", "Só o plástico, que ficou transparente. As peças e os jogos são os mesmos"]],
});
