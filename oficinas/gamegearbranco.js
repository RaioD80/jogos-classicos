// Game Gear branco, a primeira cor diferente do preto. Só no Japão.
import original, { criar } from "./gamegear.js";

const [capacitores, som, energia, pilhas, contatos, lampada] = original.defeitos;

export default {
  ...original,
  montar: criar({ corpo: "#eceae2", tecla: "#4a4b52", start: "#2458c8", letra: "#55565e" }),
  sobre: "A primeira cor diferente do preto. Saiu só no Japão, em edição limitada, dentro de uma maleta com jogos e um sintonizador que se encaixava no lugar do cartucho e transformava o portátil em uma TV de bolso.",
  ficha: [["Lançamento", "1991"], ...original.ficha.slice(1, 4), ["Mudou", "A cor, a maleta e a antena de TV"]],
  defeitos: [
    { titulo: "O plástico branco amarelou", nome: "Carcaça", falha: "Amarelada pelo sol", peca: "carcaca", tinta: "#d9bf7c", tela: null, texto: "O plástico claro reage com a luz do sol e o calor. Primeiro fica creme, depois cor de manteiga. O aparelho funciona igual.", conserto: "Dá para clarear com água oxigenada cremosa e luz, com cuidado. Depois guarde longe da janela." },
    capacitores,
    som,
    lampada,
    contatos,
    { ...pilhas, titulo: "Como TV, as pilhas duram ainda menos" },
  ],
};
