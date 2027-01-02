// Game Boy Micro nas cores do primeiro console da Nintendo, o Famicom: vinho e dourado.
import { outraCor } from "../cores.js";
import micro from "./gbamicro.js";

export default outraCor(micro, { "#aab0ba": "#8f1f2c", "#15161b": "#c9a24a", "#d9dce2": "#e9e2d0", "#e6e6ee": "#6a1420", "#9aa0ad": "#6a1420" }, {
  sobre: "Em 2005, o Super Mario fez 20 anos e o Micro vestiu as cores do Famicom, o primeiro console de cartucho da Nintendo no Japão: vinho dos lados e dourado na frente. Por dentro é igual aos outros.",
  ficha: [["Lançamento", "2005"], ...micro.ficha.slice(1, 3), ["Mudou", "Só as cores, em homenagem ao Famicom de 1983. As peças e os jogos são os mesmos"]],
});
