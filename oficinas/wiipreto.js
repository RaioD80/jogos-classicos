// Wii preto.
import { outraCor, comCores } from "../cores.js";
import * as CONTROLES from "../controles-modernos.js";
import wii from "./wii.js";

export default outraCor(wii, { "#eceae3": "#111115", "#e2e0d8": "#1c1c21", "#b3b6bb": "#2c2d33", "#9a9da3": "#3a3b42", "#85888e": "#2e2f35" }, {
  controle: (k, g) => CONTROLES.wii(comCores(k, { "#f1efe8": "#131317", "#c3c6ca": "#33343b", "#e9e7df": "#1d1d22", "#dcdad2": "#1b1b1f", "#d9dadc": "#2a2b31", "#5a5d63": "#c9ccd4", "#a9acb1": "#8f939b" }), g),
  sobre: "Durante quase três anos, o Wii só existiu em branco. O preto chegou ao Japão em 2009 e ao resto do mundo em seguida, com o controle da mesma cor. Por dentro, nada mudou.",
  ficha: [["Lançamento", "2009, no Japão"], ...wii.ficha.slice(1, 4), ["Mudou", "Só a cor. Continua com as entradas para jogos, controles e cartões do GameCube"]],
});
