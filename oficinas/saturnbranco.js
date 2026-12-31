// Saturn branco, vendido no Japão a partir de março de 1996.
import { saturn } from "../controles-novos.js";
import original, { criar } from "./saturn.js";
import japones from "./saturnjp.js";

export default {
  ...original,
  montar: criar({ corpo: "#dddee0", faixa: "#cbccd0", tecla: "#8d9099", abrir: "#ef9bb4", letra: "#6b6d78", papel: "#ef7f9f" }, { redondos: true }),
  controle: (k, g) => saturn(k, g, { cor: "#dcdde0", tecla: "#8d9099", letra: "#5f616c", azul: "#7f9fd8" }),
  sobre: "O Saturn mais lembrado pelos japoneses. Chamado de branco, ele na verdade é cinza bem claro, com o botão de abrir cor-de-rosa. Foi o primeiro a vir com o controle menor.",
  ficha: [["Lançamento", "1996"], ...original.ficha.slice(0, 3), ["Mudou", "Cor clara, botões redondos e o botão de abrir em rosa"]],
  defeitos: [original.defeitos[0], { ...original.defeitos[0], titulo: "O plástico ficou amarelo", nome: "Carcaça clara", falha: "Sol e tempo", peca: "tampa", tela: null, tinta: "#e2c87e", texto: "O plástico claro amarela com o sol e com os anos. O defeito é só na aparência: por dentro nada muda.", conserto: "Guarde longe da janela. Existe um banho com água oxigenada que clareia, mas é melhor deixar com quem já fez." }, japones.defeitos[2], japones.defeitos[3], original.defeitos[4], original.defeitos[1]],
};
