// Telejogo II, de 1979: dez jogos, imagem colorida e os controles soltos, com alavanca e um botão.
import original, { criar, quadrinho } from "./telejogo.js";
import { escovado } from "../pecas-antigas.js";
import { telejogo2 } from "../controles-antigos.js";

const PX = 160, PW = 9.66, PD = 5.24, JOGOS = ["TÊNIS", "FUTEBOL", "HÓQUEI", "PAREDÃO", "TREINO", "BASQUETE I", "BASQUETE II", "BARREIRA", "TIRO I", "TIRO II"];
const painel = () => escovado(Math.round(PW * PX), Math.round(PD * PX), (g, w, h) => {
  const claro = "#e9e4d6", X = (x) => w / 2 + x * PX, Y = (z) => h / 2 + z * PX, texto = (t, x, y, c, cor = claro, peso = 800, e = 0, lado = "center") => { g.textAlign = lado; g.font = `${peso} ${c}px Gabarito, sans-serif`; g.letterSpacing = `${e}px`; g.fillStyle = cor; g.fillText(t, x + e / 2, y); g.letterSpacing = "0px"; };
  ["#d8402e", "#f2a51f", "#ffe14a", "#3f9a4a", "#2f6fc4"].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, Y(-1.2) + i * 11, w, 9); }); texto("TELEJOGO", X(1.75), Y(-1.84), 104, claro, 900, 10); texto("II", X(4.28), Y(-1.84), 108, "#f2a51f", 900, 8);
  // Os dez jogos em volta do botão, cinco de cada lado
  JOGOS.forEach((n, i) => { const esq = i < 5, l = i % 5, y = Y(1.5 - (esq ? l : 4 - l) * .5), x = X(-2.4 + (esq ? -1.16 : 1.16)); g.strokeStyle = claro; g.lineWidth = 3; g.beginPath(); g.moveTo(X(-2.4) + (esq ? -1 : 1) * .98 * PX, y); g.lineTo(x, y); g.stroke(); texto(n, x + (esq ? -8 : 8), y, 22, claro, 700, 0, esq ? "right" : "left"); });
  [["tenis", .55], ["futebol", 2], ["paredao", 3.45]].forEach(([tipo, x]) => quadrinho(g, tipo, X(x + .1), Y(-.1), 188, 122, "#17171a", "#f2a51f"));
  [["LIGA", .6], ["CANAL", 1.6], ["RAQUETE", 2.6], ["VELOC.", 3.6]].forEach(([n, x]) => texto(n, X(x), Y(.96), 23)); [["DESLIGA", .6], ["3    4", 1.6], ["GRANDE", 2.6], ["RÁPIDA", 3.6]].forEach(([n, x]) => texto(n, X(x), Y(1.98), 23)); texto("PHILCO-FORD", X(-2.4), Y(2.16), 28, claro, 700, 8);
}, { a: "#3a3a40", b: "#242429", c: "#303036" });

const [, , chuvisco, trafo, chaves, faixas] = original.defeitos;

export default {
  ...original,
  montar: criar({ madeira: { cor: "#c08a4e", escuro: "#7a4c22", claro: "#e6bb82", semente: 12 }, painel, semente: 79, verde: "#2f6b3c", claro: "#4a8c52", chip: ["AY-3-8610", "DEZ JOGOS"], soltos: true, chaves: [.6, 1.6, 2.6, 3.6] }),
  controle: telejogo2,
  cena: "pong2",
  sobre: "A continuação chegou em 1979 com dez jogos, imagem colorida e os controles soltos. Agora cada jogador senta onde quiser, até onde o fio alcançar.",
  ficha: [["Lançamento", "1979"], ["Jogo", "Dez na memória, como hóquei, basquete e tiro ao alvo"], ["Controles", "Dois controles com fio, alavanca e um botão"], ["Tela", "TV em cores, no canal 3 ou 4"], ["Mudou", "Controles soltos, cores, mais jogos e madeira mais clara"]],
  dentro: ["De cima para baixo: o botão que escolhe o jogo, o painel, a chave giratória, a placa e a caixa de madeira com o transformador.", "O chip AY-3-8610 guarda os dez jogos. Ele era vendido pronto para qualquer fábrica, e por isso videogames do mundo inteiro tinham os mesmos jogos com nomes diferentes."],
  defeitos: [
    { titulo: "A raquete para quando o fio mexe", nome: "Entrada do controle", falha: "Solda solta", peca: "entradas", tela: "controle", texto: "Cada puxão no fio força a tomada onde o controle entra. Com o tempo a solda de dentro trinca, e a raquete só anda em uma posição do fio.", conserto: "Abra a caixa, refaça a solda da tomada e veja se o fio não partiu perto do plugue." },
    { titulo: "Só entra sempre no mesmo jogo", nome: "Chave dos jogos", falha: "Não muda de posição", peca: "seletor", tela: "parado", texto: "O botão do meio gira uma chave com dez contatos, um para cada jogo. Se ela gasta ou solta, o aparelho fica preso em um jogo só.", conserto: "Aplique limpa-contatos, gire até o fim várias vezes e aperte a porca que prende a chave." },
    chuvisco, trafo, chaves, faixas,
  ],
};
