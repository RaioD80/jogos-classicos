// CDI 220, o modelo de luxo de 1992: porta que esconde a gaveta, visor maior, controle sem fio e, aqui, o cartucho de vídeo no lugar.
import { redondo } from "../pecas.js";
import { etiquetaTecnica } from "../pecas-modernas.js";
import { suave } from "../pecas-portateis.js";
import { remoto220 } from "../controles-cdi.js";
import original, { F, PE, XL, criar } from "./cdi.js";

const Y = .9; // altura da dobradiça da porta
/** O cartucho de vídeo digital, encaixado na fenda do fundo da placa. */
function cartuchoDeVideo(k, nivel) {
  const V = "cartucho-de-video", x = 4.15, z = -3.36; k.caixa(nivel, 2.3, .62, 2.1, k.metal("#c3c7cd", .3), x, .14, z, V, .05); k.caixa(nivel, 2.34, .74, .14, k.plastico("#1b1c20", .5, .05), x, .1, z - 1.06, V, .03); k.plano(nivel, 1.9, 1.3, etiquetaTecnica(570, 390, ["VÍDEO DIGITAL", "FILMES EM CD", "MAIS 1,5 MB"], { fundo: "#1b1444", tinta: "#ffe9b0", barras: false }), x, .766, z + .1, V); k.repetir(nivel, k.gCaixa(.16, .03, .5, .01), k.plastico("#2a2b30", .5), [-.9, -.6, -.3, 0, .3, .6, .9].map((a) => [x + a, .762, z - .74]), V);
}
/** A porta desce para a frente, presa por dois pinos, e uma molinha segura o peso. */
function porta(k, { face, m, letra, sai }) {
  const { camada, caixa, tubo, frontal, metal, liso, letreiro } = k, folha = camada(PE + Y, -1.1, { frente: 3.1, nome: "Porta da gaveta", mover: (v) => [0, 0, F + .02, 1.42 * suave(0, .45, v)] }), P = "porta"; frontal(folha, redondo(4.96, 1.46, .1, XL, -.75), .12, m, 0, 0, 0, P, .035, 3); frontal(folha, redondo(4.6, 1.1, .05, XL, -.75), .012, liso("#0c0d10", .1), 0, 0, .118, P, .003); sai(letreiro(folha, "CD-i", .36, letra, XL, .82, .134, { de: "frente", peso: 800, espaco: 4 })); sai(letreiro(folha, "COMPACT DISC INTERACTIVE", .1, letra, XL, .46, .134, { de: "frente", peso: 600, espaco: 2 })); caixa(folha, .9, .05, .06, m, XL, 1.34, .12, P, .02);
  [-1, 1].forEach((l) => { const t = tubo(folha, .07, .5, metal("#85888f", .3), XL + l * 2.3 - .25, .02, .05, l > 0 ? "dobradica" : null); t.rotation.z = -Math.PI / 2; caixa(face, .34, .2, .1, metal("#8d9198", .35), XL + l * 2.3, Y - .1, F - .02, l > 0 ? "dobradica" : null, .03); });
  // Receptor do controle sem fio, no canto do visor
  k.botao(face, .11, .03, liso("#6a0f1c", .06), 2.86, 1.34, F - .07, "receptor", .01);
}

export default {
  ...original,
  montar: criar({ corpo: "#2b2c30", painel: "#232428", letra: "#d9c48a", semente: 220, nome: "CDI 220", visorCheio: true, entrada: false, noFundo: cartuchoDeVideo, porta }),
  controle: remoto220,
  sobre: "O CD-i de luxo, feito para combinar com o aparelho de som. Uma porta esconde a gaveta, o visor mostra mais coisas, e dá para jogar do sofá, com um controle sem fio que tem uma alavanquinha.",
  ficha: [["Lançamento", "1992"], ...original.ficha.slice(2, 4), ["Jogo", "CD-i, CD de música e filmes, com um cartucho de vídeo"], ["Mudou", "Porta na gaveta, visor maior e controle sem fio"]],
  dentro: ["Por dentro, quase tudo é igual ao primeiro. A porta desce para a frente, e a gaveta sai por cima dela.", "No fundo da placa está o cartucho de vídeo, vendido à parte. Ele faz o aparelho tocar filmes e soma 1,5 MB de memória."],
  defeitos: [
    { titulo: "A porta caiu e não fica fechada", nome: "Dobradiça da porta", falha: "Pino quebrado", peca: "dobradica", tela: null, texto: "A porta pesa sobre dois pinos finos. Uma batida ou um puxão com força, e eles quebram.", conserto: "Dá para colar com reforço ou trocar os pinos. O aparelho funciona bem sem a porta: o modelo 210 é este, só que sem ela." },
    { titulo: "O visor está quase apagado", nome: "Visor da frente", falha: "Cansou de ficar aceso", peca: "visor", tela: null, texto: "Visor que acende sozinho perde brilho com as horas de uso. As letras ficam fracas, e só dá para ler no escuro.", conserto: "O jogo não depende dele. Se incomodar, procure o painel de um aparelho parado para tirar peças." },
    { titulo: "O controle sem fio não responde", nome: "Receptor do controle", falha: "Não enxerga o sinal", peca: "receptor", tela: "controle", texto: "O controle manda uma luz que o olho não vê, e este ponto escuro recebe. Sol forte na frente ou pilha fraca, e ele não entende nada.", conserto: "Pilhas novas primeiro. A câmera do celular costuma mostrar a luz do controle: se ela pisca, o defeito está no receptor." },
    { titulo: "O jogo abre, mas o filme não", nome: "Cartucho de vídeo", falha: "Mau contato", peca: "cartucho-de-video", tela: "aviso", aviso: ["FALTA O CARTUCHO", "DE VÍDEO"], texto: "Filmes e alguns jogos só rodam com este cartucho. Se o contato está sujo, o aparelho acha que ele não existe.", conserto: "Com tudo desligado, tire o cartucho, limpe os contatos com álcool e encaixe de novo até o fim." },
    original.defeitos[0],
    original.defeitos[1],
  ],
};
