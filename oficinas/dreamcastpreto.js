// Dreamcast preto da linha Sega Sports, vendido só na América do Norte.
import { dreamcast } from "../controles-novos.js";
import original, { criar } from "./dreamcast.js";

const [pinos, fusivel, lente, bateria, ventoinha, secos] = original.defeitos;

export default {
  ...original,
  montar: criar({ corpo: "#26262a", painel: "#1b1b1e", tecla: "#3b3b42", letra: "#a9aab2", nome: "#e8e8ec", risco: "#0e0e10" }, "SEGA SPORTS"),
  controle: (k, g) => dreamcast(k, g, { cor: "#2a2a2f", detalhe: "#1d1d21" }),
  sobre: "Edição limitada para os fãs dos jogos de esporte da Sega, vendida só na América do Norte. O controle também é preto. Hoje é um dos Dreamcast mais procurados por colecionadores.",
  ficha: [["Lançamento", "2000"], ...original.ficha.slice(0, 3), ["Mudou", "Só a cor e o nome na tampa. Por dentro é igual"]],
  defeitos: [
    pinos,
    { ...lente, texto: "O laser perde força com os anos e não enxerga mais o disco. Nesta edição vale consertar com calma: a tampa preta original é difícil de achar." },
    fusivel,
    ventoinha,
    bateria,
    { ...secos, titulo: "O console pega jogo só às vezes" },
  ],
};
