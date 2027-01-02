// SABA VideoPlay, de 1977: o Channel F vendido na Alemanha por uma fábrica de rádios e televisores.
import original, { criar } from "./channelf.js";

export default {
  ...original,
  montar: criar({ nome: ["VIDEOPLAY"], sub: "SABA", falante: false, tampinha: "Tampa dos controles", tom: { cor: "#a0703c", escuro: "#5c3a1a", claro: "#d3a468" }, semente: 77, verde: "#8a7a34", claro: "#b0a052", fume: "#16161a" }),
  sobre: "É o Channel F vendido na Alemanha pela SABA, uma fábrica de rádios e televisores. Custava 500 marcos, mais 50 por cartucho. Os controles eram chamados de Spielepiloten, os pilotos de jogo.",
  ficha: [["Lançamento", "1977, na Alemanha"], ["Preço", "Cerca de 500 marcos"], ["Processador", "Fairchild F8"], original.ficha[3], ["Mudou", "O som sai pela TV, e não pelo console"]],
  dentro: ["De cima para baixo: a tampa dos controles, o controle aberto em dois, a tampa com o painel, as teclas, a placa-mãe e a base. O cartucho sai pela frente.", "Por dentro é quase igual ao console americano, e os cartuchos de um funcionam no outro. A SABA lançou uns 20 deles na Alemanha."],
  defeitos: [
    { titulo: "Não liga", nome: "Regulador de 5 volts", falha: "Cansou", peca: "regulador", tela: "apagado", texto: "A fonte é o ponto fraco do VideoPlay. Um colecionador mediu o regulador e achou 3,5 volts, no lugar dos 5 que os chips pedem.", conserto: "Troque o regulador, que é comum e barato. Antes de ligar de novo, confira as outras duas tensões." },
    { titulo: "O botão RESET não responde", nome: "Tecla RESET", falha: "Quebrou", peca: "reset", tela: "escolha", texto: "É a tecla mais apertada de todas, porque todo jogo começa por ela. O plástico racha e ela para de tocar o contato.", conserto: "Abra o console e cole a haste da tecla, ou use a de um aparelho que só serve para peças." },
    { titulo: "Os controles pararam", nome: "Chips dos controles", falha: "Os três queimaram", peca: "buffers", tela: "controle", texto: "Estes três chips levam os movimentos da mão até o processador. Quando queimam, nenhum controle funciona.", conserto: "Troque pelo 74LS366, um modelo comum que ainda se acha em loja de eletrônica." },
    { titulo: "A imagem vai e volta", nome: "Cristal do relógio", falha: "Solda velha", peca: "cristal", tela: "piscando", texto: "O cristal marca o ritmo de todos os chips. A solda perto dele envelhece e racha, e o console perde o passo.", conserto: "Refaça a solda do cristal e das peças em volta dele." },
    { titulo: "Aparece o jogo, mas sem som", nome: "Saída da TV", falha: "Som fora do ajuste", peca: "antena", tela: "mudo", texto: "Aqui o som vai junto com a imagem, pelo cabo da TV. Se o ajuste dele muda com os anos, a TV fica muda.", conserto: "Gire o ajuste do som bem devagar, com uma chave de plástico, até ele voltar." },
    { titulo: "Uma faixa escura sobe pela tela", nome: "Capacitores da fonte", falha: "Secaram", peca: "capacitores", tela: "zumbido", texto: "Eles alisam a energia da tomada. Depois de tantos anos secam por dentro, e a imagem começa a tremer.", conserto: "Troque todos os capacitores da fonte de uma vez, respeitando o lado de cada um." },
  ],
};
