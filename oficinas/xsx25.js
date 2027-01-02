// Xbox Series X25: a edição verde transparente dos 25 anos do Xbox.
import { outraCor, comCores } from "../cores.js";
import { redondo } from "../pecas.js";
import * as CONTROLES from "../controles-modernos.js";
import xsx from "./xsx.js";

export default outraCor(xsx, { "#1c1c1f": ["#5cd846", .32, .12] }, {
  // Pelo plástico do controle aparecem a placa e os motores
  controle(k, g) {
    k.laje(g, redondo(6, 2.3, .6, 0, -.2), .09, k.plastico("#16181c", .45), 0, .5, 0); [-3.1, 3.1].forEach((x) => { k.tubo(g, .5, .66, k.metal("#c4c9cf", .3), x, .3, 1, null, .5, .05); k.tubo(g, .4, .12, k.metal("#d9b25a", .3), x * 1.03, .98, 1); });
    CONTROLES.xsx(comCores(k, { "#1d1d21": ["#4fd13a", .42, .12] }), g);
  },
  sobre: "Em novembro de 2026, o Xbox completou 25 anos, e a Microsoft fez este Series X de plástico verde transparente, numerado e em poucas unidades. É uma lembrança do primeiro Xbox, que também teve uma edição assim.",
  ficha: [["Lançamento", "2026, em edição limitada"], ...xsx.ficha.slice(1, 4), ["Mudou", "O plástico transparente e o número de série. As peças são as mesmas do Series X de 1 TB"]],
});
