// Game Boy Light, de 1998: o Pocket com uma folha de luz atrás da tela. Só saiu no Japão.
import original from "./gameboy.js";
import { criar } from "./gameboypocket.js";

const [linhas, faixa, pilhasVelhas, mudo] = original.defeitos;

export default {
  ...original,
  montar: criar({
    medidas: [3.64, 6.14, 1.32], corpo: "#c9a04e", lente: "#17150f", aro: "#2a2720", tecla: "#1f1d1a", letra: "#3a2a0a", aa: true, luz: true, dourado: true, etiqueta: ["MGB-101", "DC 3V  0,6W"], cartucho: { cena: "tetriscor", titulo: "TETRIS", fundo: "#1a2a7a", cor: "#8d8b94" },
    marca: ({ letreiro }, z) => { letreiro("GAME BOY", .22, "#e9dfc4", -.28, z, { peso: 800, italico: true }); letreiro("LIGHT", .17, "#86f3dd", .74, z, { peso: 700, espaco: 2 }); },
    chips: (p, z) => { p.chip("PROCESSADOR", "CPU MGB", .96, .96, -.15, z - .1, null, 4); p.chip("RAM", "8 KB", .8, .44, .98, z - .55); p.chip("SOM", "", .5, .36, 1, z + .52); [[-1.12, z - .75, .11, .22], [-1.16, z + .72, .11, .22], [.98, z + .02, .1, .2], [.3, z - .9, .1, .2]].forEach((c) => p.capacitor(...c)); },
  }),
  cena: "tetrisluz",
  sobre: "O único Game Boy de cartucho cinza com luz própria. Uma chave acende a tela em azul-esverdeado, para jogar no escuro. Saiu só no Japão, em abril de 1998, e o Color chegou poucos meses depois.",
  ficha: [["Lançamento", "1998, só no Japão"], ["Processador", "Sharp de 4,19 MHz"], ["Tela", "Preto e cinza, com luz azul-esverdeada"], ["Mudou", "Luz na tela e duas pilhas grandes, que duram até 20 horas"]],
  dentro: ["De cima para baixo: o cartucho, a frente, as borrachas dos botões, a tela, a folha de luz, a placa-mãe, a tampa de trás e as pilhas.", "A novidade é a folha de luz. Ela fica colada atrás da tela e brilha por inteiro quando recebe energia."],
  defeitos: [
    { titulo: "A luz da tela não acende", nome: "Folha de luz", falha: "Perdeu o brilho", peca: "painel", tira: ["frente", "borrachas", "tela", "fita"], tela: "fraco", texto: "Esse tipo de folha luminosa enfraquece com o uso. Em muitos aparelhos a luz já está bem fraca, ou acende só em um pedaço.", conserto: "Sem a luz, ele funciona como um Pocket comum. Quem quer a tela acesa de novo costuma cortar uma folha nova do mesmo tipo." },
    { titulo: "As pilhas acabam mais rápido", nome: "Pilhas", falha: "A luz gasta mais", peca: "pilhas", tela: "piscando", texto: "Com a luz acesa, as duas pilhas duram perto de 12 horas. Com ela apagada, chegam a 20. Não é defeito, é o preço da luz.", conserto: "Apague a luz quando estiver em um lugar claro. Pilhas recarregáveis boas também ajudam." },
    { ...linhas, tira: ["frente", "borrachas"], texto: "A fita que leva a imagem até o vidro descola com os anos, como nos outros Game Boys, e colunas inteiras somem da tela." },
    { ...pilhasVelhas },
    { ...faixa },
    { ...mudo, tira: ["frente", "borrachas", "tela"] },
  ],
};
