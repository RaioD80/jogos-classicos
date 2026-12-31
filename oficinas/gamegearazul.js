// Game Gear azul, vendido só na América do Norte com um jogo dentro da caixa.
import original, { criar } from "./gamegear.js";

const [capacitores, som, energia, pilhas, contatos, lampada] = original.defeitos;

export default {
  ...original,
  montar: criar({ corpo: "#22409e", tecla: "#1b1b22", start: "#5f8df0", letra: "#eef0fa" }),
  sobre: "Edição azul vendida só na América do Norte, em caixas que já vinham com um jogo: O Rei Leão ou beisebol. Ficou à venda por pouco tempo, por isso é mais difícil de achar que o preto.",
  ficha: [["Lançamento", "1994"], ...original.ficha.slice(0, 3), ["Mudou", "Só a cor. Por dentro é igual"]],
  defeitos: [
    capacitores,
    contatos,
    { ...som, titulo: "O jogo roda, mas sem som" },
    { ...lampada, texto: "A tela é acesa por uma lâmpada fininha. Com os anos ela escurece nas pontas e apaga. Se for trocar, guarde a carcaça azul: ela vale mais que o resto." },
    energia,
    pilhas,
  ],
};
