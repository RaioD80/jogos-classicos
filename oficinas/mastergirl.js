// Master System Girl: o Super Compact em cor-de-rosa.
import base, { criar } from "./masterportatil.js";

export default {
  ...base,
  montar: criar({ corpo: "#f27fb4", escuro: "#c94f8c", tecla: "#7d4fb8", letra: "#ffffff", faixa: "#fff06a" }, "GIRL"),
  sobre: "É o Super Compact em cor-de-rosa. Só existiu no Brasil e hoje é peça de colecionador.",
  ficha: [["Lançamento", "1994"], ...base.ficha.slice(1, 4), ["Mudou", "Só a cor. Por dentro é igual ao Super Compact"]],
};
