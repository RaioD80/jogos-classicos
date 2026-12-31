// Wii Family Edition: feito para ficar deitado e sem as entradas do GameCube.
import original, { wii } from "./wii.js";

export default {
  ...original,
  montar: (kit) => wii(kit, { familia: true }),
  sobre: "Em 2011, o Wii ficou mais barato e trocou de posição: agora fica deitado, sem o suporte. Em troca, perdeu tudo o que era do GameCube.",
  ficha: [["Lançamento", "2011, Estados Unidos e Europa"], ...original.ficha.slice(1, 3), ["Jogo", "Só discos do Wii"], ["Mudou", "Fica deitado e não aceita jogos, controles nem cartões do GameCube"]],
  dentro: ["De cima para baixo: a tampa, o disco, o leitor, o dissipador com a ventoinha, a placa-mãe e a base.", "Por fora parece igual, mas as portinhas de cima sumiram, porque embaixo delas ficavam as entradas do GameCube. As letras da frente giraram para acompanhar a posição."],
  defeitos: original.defeitos,
};
