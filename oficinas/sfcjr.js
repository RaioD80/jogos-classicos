// Super Famicom Jr.: o Super Nintendo Jr. do Japão, com as cores e o cartucho de lá.
import * as CONTROLES from "../controles.js";
import jr, { pequeno } from "./snesjr.js";

export default {
  ...jr,
  controle: (k, g) => CONTROLES.snes(k, g, { coloridos: true }),
  montar: (kit) => pequeno(kit, true),
  sobre: "Saiu em 1998 e foi o último Super Famicom. É o mesmo aparelho do Super Nintendo Jr., com os botões cinza, o controle colorido e a fenda redonda do Japão. Ficou à venda até 2003.",
  ficha: [["Lançamento", "1998, no Japão"], ...jr.ficha.slice(1, 3), ["Jogo", "Os cartuchos do Super Famicom"], ["Mudou", "Bem menor que o primeiro, sem o botão de ejetar e sem a luz. Vários chips viraram um só"]],
};
