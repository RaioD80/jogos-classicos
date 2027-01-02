// Saturn de 1996: o mesmo console, com botões redondos e uma luz a menos.
import original, { criar } from "./saturn.js";

export default {
  ...original,
  montar: criar({ corpo: "#2e2e34", faixa: "#26262b", tecla: "#565661", letra: "#d5d6dc" }, { redondos: true }),
  sobre: "Em 1996 a Sega simplificou o Saturn. Os botões ficaram redondos, a luz que piscava na leitura do disco sumiu e o controle ficou menor e mais gostoso de segurar.",
  ficha: [["Lançamento", "1996"], ...original.ficha.slice(1, 4), ["Mudou", "Botões redondos, sem a luz de leitura, e um controle melhor"]],
};
