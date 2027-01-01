// Odyssey 200, do fim de 1975: a mesma caixa do 100, agora branca, com mais dois chips e mais um jogo.
import anterior, { criar } from "./odyssey100.js";

const [contatos, treme, , mudo] = anterior.defeitos;
export default {
  ...anterior,
  montar: criar({ cor: "#f1ecdf", painelCores: { fundo: "#1d2630", tinta: "#f4efe2", realce: "#5fb3d8" }, titulo: "ODYSSEY 200", jogos: ["TÊNIS", "HÓQUEI", "SMASH"], chips: 6, verde: "#7a6a2a", claro: "#9c8a44", semente: 200 }),
  cena: "tenis200",
  sobre: "Saiu no mesmo ano, na mesma caixa, só que branca. Com mais dois chips ganhou o jogo Smash e um placar simples na tela: uma marquinha que anda a cada ponto.",
  ficha: [["Lançamento", "Novembro de 1975, nos Estados Unidos"], ["Jogo", "Três na memória: tênis, hóquei e Smash"], ...anterior.ficha.slice(2, 4), ["Preço", "129,95 dólares"], ["Mudou", "Mais dois chips, mais um jogo e placar na tela"]],
  dentro: ["De cima para baixo: os botões, a tampa com o painel, os potenciômetros, o alto-falante, a placa com seis chips, as pilhas e a base.", "A placa é parecida com a do Odyssey 100, com dois chips a mais. As réguas do placar continuam na frente, mesmo com as marquinhas na tela."],
  defeitos: [
    { titulo: "As marquinhas do placar sumiram", nome: "Um dos seis chips", falha: "Queimou", peca: "chip6", tela: "semplacar", texto: "Cada chip cuida de uma parte do jogo. Se queima o do placar, a partida continua, mas ninguém sabe quem está ganhando.", conserto: "Troque por um chip tirado de outro Odyssey 200. Enquanto isso, use as réguas da frente." },
    { titulo: "A bola anda na velocidade errada", nome: "Botão da velocidade", falha: "Gasto por dentro", peca: "velocidade", tela: "deriva", texto: "Este botão escolhe se a bola vai devagar ou rápido. Gasto, ele manda um valor qualquer, e a bola se arrasta pela tela.", conserto: "Limpe por dentro com limpa-contatos. Se não resolver, troque por outro de mesmo valor." },
    { ...contatos, titulo: "Liga e desliga sozinho", tela: "piscando", falha: "Oxidados", texto: "As seis pilhas ficam em fila, e basta um contato ruim para cortar a energia de todas. Qualquer balanço faz o jogo apagar." },
    { ...treme, titulo: "O jogador some em um canto", texto: "No fim da trilha de carvão do potenciômetro a sujeira é maior. Quando o botão chega ali, o quadrado pula ou some." },
    { titulo: "Faixas escuras sobem pela tela", nome: "Capacitores", falha: "Secaram com o tempo", peca: "capacitores", tela: "zumbido", texto: "Ligado na fonte, o aparelho precisa alisar a energia da tomada. Com os capacitores secos, a ondulação aparece na imagem.", conserto: "Troque por novos de mesmo valor, respeitando o lado positivo. Com pilhas, o defeito some." },
    { ...mudo, texto: "O bipe de cada rebatida sai daqui, e não da TV. O cone de papel resseca, rasga e para de vibrar." },
  ],
};
