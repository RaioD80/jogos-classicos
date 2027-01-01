// Videopac+ G7400: o Odyssey preto de 1983, com chips a mais para desenhar o fundo dos jogos novos.
import { redondo } from "../pecas.js";
import original, { montarCom } from "./odyssey.js";

const montar = montarCom({
  cor: "#3a3c42", fundo: "#26272c", brilho: .5, quina: .26, aro: "#e0483a", verde: "#1f5f58", claro: "#2f7d73", semente: 46,
  teclas: { fundo: "#101014", tecla: "#3b4250", risco: "#9fb0cc", letra: "#ffffff", forte: "#d8402c", raio: 30 },
  chips: [["P8048H", "PROCESSADOR", 2.3, .72, -1, .7, "processador"], ["P8245", "VÍDEO E SOM", 2.3, .72, 1.9, .7, "video"], ["EF9340", "FUNDO", 1.9, .66, -1.1, 1.9, "fundo"], ["EF9341", "FUNDO", 1.9, .66, 1.5, 1.9, "fundo"], ["6810", "MEMÓRIA", 1.4, .7, 4.7, .9], ["TEA1002", "COR", 1.1, .46, 4.9, -.1, "cor"], ["74LS365", "CONTROLES", 1.1, .42, 4.3, 2.2, "chip365"]],
  impresso({ k, gl, fosco, CREME }) {
    const { laje, caixa, repetir, letreiro, plastico, gCaixa } = k; laje(gl, redondo(2.6, 1.15, .1, -4.75, -2.6), .05, fosco, 0, -.01, 0, null, .015); letreiro(gl, "PHILIPS", .2, CREME, -4.75, .046, -2.84, { peso: 700, espaco: 5 }); letreiro(gl, "videopac", .4, CREME, -4.92, .046, -2.42, { peso: 800 }); [[.36, .1], [.1, .36]].forEach(([w, d]) => caixa(gl, w, .05, d, plastico("#ff5a3c", .4), -3.76, .03, -2.5, null, .01));
    // Tampinha do lado direito: embaixo dela encaixava o módulo que transformava o console em computador
    laje(gl, redondo(2.5, 1.15, .12, 4.75, -2.6), .1, plastico("#2b2c31", .5), 0, -.01, 0, null, .03); repetir(gl, gCaixa(.07, .03, .8, .01), fosco, Array.from({ length: 9 }, (_, i) => [4.05 + i * .17, .085, -2.6])); caixa(gl, .9, .14, .34, plastico("#d8402c", .36), 5.3, .02, -1.5, null, .04); letreiro(gl, "POWER", .15, CREME, 4.45, .006, -1.5, { espaco: 2 });
  },
});

const [teclado, , fenda, , antena, capacitores] = original.defeitos;

export default {
  ...original,
  montar,
  sobre: "É o sucessor, lançado só na Europa em 1983. Roda todos os cartuchos do primeiro e, nos jogos feitos para ele, troca o fundo preto por um cenário desenhado. Saiu em pouca quantidade e durou pouco.",
  ficha: [["Lançamento", "1983, só na Europa"], ...original.ficha.slice(1, 4), ["Mudou", "Ganhou fundo desenhado nos jogos novos e um encaixe para virar computador"]],
  dentro: ["Por dentro é quase o mesmo console. A diferença está nos dois chips a mais no meio da placa, que desenham só o fundo.", "No encaixe do lado direito entrava o módulo C7420, que fazia dele um computador para aprender BASIC."],
  defeitos: [
    { titulo: "Liga, mas a tela fica preta", nome: "Processador", falha: "Queimou", peca: "processador", tela: "apagado", texto: "O chip 8048 comanda tudo. Se ele para, a luz acende, a TV recebe sinal, mas não aparece nada.", conserto: "Troque o processador por um igual, tirado de outro Videopac. Ele traz um programa da Philips gravado dentro." },
    { titulo: "A imagem perdeu as cores", nome: "Chip de cor", falha: "Queimou", peca: "cor", tela: "cores", texto: "O TEA1002 junta as cores na imagem que vai para a TV. Quando ele falha, o jogo continua, mas tudo fica cinza.", conserto: "Troque o chip TEA1002. Enquanto isso, a saída RGB ainda mostra as cores, porque não passa por ele." },
    { ...teclado, falha: "Contatos gastos", texto: "A folha do teclado termina em uma fita que encaixa na placa. Se os contatos da ponta gastam, o número do jogo não entra.", conserto: "Limpe a ponta da fita e refaça os contatos com tinta condutora de prata. Não use solda, que derrete a folha." },
    fenda, antena, capacitores,
  ],
};
