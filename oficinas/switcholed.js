// Nintendo Switch OLED: o Switch de tela maior, com base e controles brancos.
import original, { comBase } from "./switch.js";

const [alavanca, usb, bateria, cartao, ventoinha] = original.defeitos;

export default {
  ...original,
  montar: (kit) => comBase(kit, true),
  sobre: "Em 2021, o Switch ganhou uma tela OLED de 7 polegadas, em que o preto fica preto de verdade. Muita gente esperava um Switch mais forte, mas o chip é o mesmo do primeiro.",
  ficha: [["Lançamento", "2021"], ...original.ficha.slice(1, 4), ["Mudou", "Tela maior e mais viva, 64 GB, som melhor, suporte largo atrás e entrada de cabo de rede na base"]],
  dentro: [original.dentro[0], "A caixa quase não cresceu: as bordas da tela é que ficaram finas. Para caber tudo, a placa e a ventoinha foram redesenhadas, mas o processador é igual."],
  defeitos: [
    { ...alavanca, texto: "A Nintendo melhorou a alavanca, mas o controle é o mesmo do Switch comum, e o defeito também. Com o uso, a trilha gasta e o controle sente um empurrão que não existe." },
    { titulo: "Um desenho ficou marcado na tela", nome: "Tela OLED", falha: "Imagem parada por muito tempo", peca: "oled", tela: "parado",
      texto: "Cada ponto da tela tem luz própria e se cansa. Um placar que fica horas no mesmo lugar, todo dia, pode deixar uma sombra. É raro, mas não tem volta.",
      conserto: "Deixe ligado o descanso de tela, use o brilho automático e não esqueça o jogo pausado. Se marcou, só trocando a tela." },
    usb, bateria, cartao, ventoinha,
  ],
};
