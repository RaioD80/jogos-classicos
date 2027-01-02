// PlayStation TV, de 2013: um Vita sem tela e sem bateria, do tamanho de um baralho, para jogar na televisão.
import { redondo, circulo, comFuros } from "../pecas.js";
import { portateis, etiquetaTecnica, suave } from "../pecas-portateis.js";
import { ps } from "../controles.js";
import original from "./vita.js";

const LARG = 4.77, PROF = 2.95, ALTO = .64, W = LARG / 2, H = PROF / 2; // 10,5 x 6,5 x 1,36 cm
const TRAS = [[-1.72, "cartao"], [-.86, "usb"], [-.02, "hdmi"], [.9, "rede"], [1.66, "energia"]]; // o que tem atrás, da esquerda para a direita de quem olha de frente

function montar(kit) {
  const k = portateis(kit), { camada, repetir, caixa, tubo, laje, letreiro, placa, parafusos, plastico, liso, metal, luz, borracha, gCaixa, gTubo, plano, hdmi, usb, rede, fonteDeFora, cobre, respiro } = k, preto = plastico("#1d1e23", .46, .1), fosco = plastico("#131418", .6), vao = liso("#050506", .95), aco = metal("#c6cad0", .3), dourado = metal("#e0b14a", .26), caixote = () => redondo(LARG, PROF, .3), dela = (m, q) => { m.userData.peca = q; return m; };

  // Fonte pequena, com um fio fino
  const fora = camada(0, 0, { solta: true, nome: "Fonte de fora" }); fonteDeFora(fora, -6.6, -4.4, .4, { w: 1.5, h: .9, d: 2.6, linhas: ["FONTE", "100-240V  50/60Hz", "5V  1,5A"], raio: .06, acesa: null, cabo: [[-5.9, .4, -3.1], [-5.2, .07, -2.6], [-3, .07, -3.4], [.4, .07, -3.8], [1.5, .1, -3], [1.66, .22, -2], [1.66, .24, -H - .1]], parede: [[-7.2, .4, -5.8], [-8, .1, -7], [-10, .07, -8.2], [-13, .07, -9.6], [-17, .07, -11]] });

  const base = camada(0, -1.9, { nome: "Tampa de baixo" }); laje(base, caixote(), .08, preto, 0, .03, 0, null, .035, 3); laje(base, comFuros(caixote(), redondo(LARG - .2, PROF - .2, .22)), .2, preto, 0, .06, 0, null, .02); laje(base, comFuros(redondo(LARG - .5, PROF - .5, .2), redondo(LARG - .74, PROF - .74, .12)), .05, borracha("#0d0d10"), 0, 0, 0, null, .01); plano(base, 1.9, .8, etiquetaTecnica(570, 240, ["VTE-1000", "DC 5V  1,5A", "MADE FOR PLAY"], { fundo: "#26272d", tinta: "#aeb4bf", barras: false }), 0, .114, .2); [[-2, -1.1], [2, -1.1], [-2, 1.1], [2, 1.1]].forEach(([x, z]) => tubo(base, .12, .12, preto, x, .1, z)); repetir(base, gCaixa(.3, .03, .1, .01), fosco, [-1.4, 0, 1.4].map((x) => [x, .26, H - .1]));

  // A placa é quase a mesma do Vita, sem botões, sem tela e sem bateria
  const nivel = camada(.15, -.5, { nome: "Placa-mãe" }), y = .07, PL = "placa", p = placa(nivel, LARG - .3, PROF - .3, 0, 0, { semente: 1114, verde: "#1a5a50", claro: "#2a8272", peca: PL }); p.chip("CPU", "4 NÚCLEOS", .84, .84, .2, .16, PL, 4); p.chip("1 GB", "MEMÓRIA", .6, .5, -.62, .7, "memoria", 4); p.chip("ENERGIA", "", .42, .42, 1.42, -.2, PL, 4); p.capacitor(1.66, .32, .09, .16, PL); p.capacitor(1.4, .32, .09, .16, PL); p.capacitor(1.9, .32, .09, .16, PL);
  { const q = "antena", x = 1.5, z = .9; caixa(nivel, .96, .05, .56, plastico("#2f6fae", .5), x, y, z, q, .01); caixa(nivel, .74, .1, .42, aco, x - .05, y + .04, z, q, .02); dela(letreiro(nivel, "WI-FI", .13, "#4a4f5a", x - .05, y + .144, z, { peso: 800 }), q); p.usar(x, z, 1.1, .7); }
  TRAS.forEach(([x, q]) => { const z = -H + .2; if (q === "usb") usb(nivel, x, y - .02, z, { peca: q, lado: -1, w: .6 }); if (q === "hdmi") hdmi(nivel, x, y - .02, z, { peca: q }); if (q === "rede") { caixa(nivel, .66, .3, .5, plastico("#2a2c31", .5), x, y - .03, z + .1, q, .03); caixa(nivel, .48, .18, .05, vao, x, y + .03, z - .14, q, .01); } if (q === "energia") { caixa(nivel, .36, .26, .44, fosco, x, y - .03, z + .08, q, .03); const f = tubo(nivel, .1, .03, liso("#e9c23a", .4), x, y + .1, z - .13, q); f.rotation.x = -Math.PI / 2; } if (q === "cartao") { caixa(nivel, .78, .05, .7, aco, x, y, z + .16, q, .02); caixa(nivel, .6, .07, .56, plastico("#17181c", .4), x, y + .04, z + .2, q, .02); plano(nivel, .44, .3, etiquetaTecnica(300, 204, ["8 GB", "CARTÃO"], { fundo: "#e9edf3", tinta: "#1d3a7e", barras: false }), x, y + .114, z + .22, q); } p.usar(x, z + .1, .8, .9); });
  // Encaixe do cartão do jogo, aberto para o lado
  { const q = "jogo", x = -W + .82, z = .34; laje(nivel, comFuros(redondo(1.2, 1.3, .05, x, z), redondo(.7, .5, .05, x, z)), .05, aco, 0, y, 0, q, .01); [-1, 1].forEach((l) => caixa(nivel, 1.2, .15, .06, aco, x, y, z + l * .62, q, .01)); caixa(nivel, .1, .14, 1.16, fosco, x + .56, y, z, q, .01); repetir(nivel, gCaixa(.12, .02, .05, .003), dourado, Array.from({ length: 9 }, (_, i) => [x + .46, y + .06, z + (i - 4) * .11]), q); p.usar(x, z, 1.4, 1.5); } p.espalhar(14);
  const jogo = camada(.28, .2, { nome: "Cartão do jogo", mover: (q) => [-2.7 * suave(0, .4, q), 0, .5 * suave(.1, .5, q)] }); laje(jogo, redondo(1, 1.2, .07, -W + .78, .34), .08, plastico("#17181c", .4), 0, 0, 0, null, .02, 3); plano(jogo, .74, .92, etiquetaTecnica(300, 372, ["P4 GOLDEN", "VERSÃO VITA", "CARTÃO DO JOGO"], { fundo: "#ffdf1a", tinta: "#17131f", barras: false }), -W + .72, .085, .34);

  // Sem ventoinha: a chapa encosta no processador e espalha o calor
  const chapa = camada(.37, 1.3, { nome: "Chapa que espalha o calor" }), D = "chapa"; laje(chapa, comFuros(redondo(LARG - .5, PROF - .9, .2, 0, .2), ...[[-1.7, .9], [1.7, .9], [-1.7, -.5], [1.7, -.5]].map(([x, z]) => circulo(.09, x, z))), .04, aco, 0, 0, 0, D, .01); laje(chapa, redondo(1.2, 1.2, .12, .2, .16), .05, cobre(), 0, .03, 0, D, .015); repetir(chapa, gCaixa(.05, .03, 1.5, .01), metal("#aab0b8", .34), [-1.3, -1.05, -.8, 1.15, 1.4].map((x) => [x, .035, .2]), D); parafusos(chapa, [[-2, .2], [2, .2], [0, 1.1], [0, -.66]], .04, D);

  // A tampa de cima, com uma faixa brilhante em volta
  const tampa = camada(.3, 3, { nome: "Tampa de cima" }), Y = ALTO - .3, Q = "tampa"; laje(tampa, comFuros(caixote(), redondo(LARG - .16, PROF - .16, .22)), Y - .06, preto, 0, 0, 0, Q, .02, 3); laje(tampa, caixote(), .1, preto, 0, Y - .1, 0, Q, .05, 4); laje(tampa, comFuros(redondo(LARG + .012, PROF + .012, .306), redondo(LARG - .1, PROF - .1, .25)), .07, liso("#2b2d34", .08), 0, .03, 0, Q, .01);
  dela(letreiro(tampa, "PlayStation TV", .34, "#8f949f", 0, Y + .004, .06, { peso: 600 }), Q); dela(letreiro(tampa, "SONY", .13, "#8f949f", 0, Y + .004, H - .24, { peso: 900, espaco: 2 }), Q); caixa(tampa, .16, .03, .05, luz("#3dff8a", 1.6), W - .4, .1, H + .002, Q, .01); respiro(tampa, 12, 2, .13, 0, .17, -H - .002, { r: .034, peca: Q }); caixa(tampa, .06, .16, 1.2, fosco, -W - .004, .02, .34, Q, .02);

  return { saida: [TRAS[2][0], .24, -H], piso: [LARG, PROF], giro: -.5, largo: 8, alto: 3.4, abre: 4.6, centro: .5, sobe: 1.3 };
}

const [cartao] = original.defeitos;

export default {
  ...original,
  montar, legenda: undefined,
  controle: (k, g) => ps(k, g, { cor: "#1f1f24", escuro: "#34343c", alavancas: true, semFio: true }),
  sobre: "É um Vita sem tela e sem bateria, do tamanho de um baralho, que liga na televisão e usa o controle do PS3 ou do PS4. A ideia era ótima, mas muitos jogos não abriam nele, e a Sony desistiu em dois anos.",
  ficha: [["Lançamento", "2013 no Japão, 2014 no resto do mundo"], ["Preço", "99 dólares, e depois 39,99"], ["Memória", "512 MB, e mais 1 GB para guardar jogos"], ["Peso", "110 gramas"], ["Mudou", "Sem tela e sem bateria. Liga na TV, com controle separado"]],
  dentro: ["É quase só uma placa: o mesmo processador do Vita, um encaixe para o cartão do jogo e as tomadas atrás.", "Não há ventoinha. Uma chapa de metal encosta no processador e espalha o calor."],
  defeitos: [
    { titulo: "O jogo não abre", nome: "Encaixe do cartão do jogo", falha: "Jogo não aceito", peca: "jogo", tira: ["tampa", "chapa"], tela: "aviso", aviso: ["ESTE JOGO NÃO", "FUNCIONA AQUI"], texto: "Muitos jogos do Vita pedem toque na tela, câmera ou inclinar o aparelho. Como ele não tem nada disso, recusa o cartão.", conserto: "Não é defeito. Veja a lista de jogos aceitos antes de comprar e atualize o sistema, que liberou alguns títulos com o tempo." },
    { titulo: "O jogo à distância trava", nome: "Antena do Wi-Fi", falha: "Sinal fraco", peca: "antena", tira: ["tampa", "chapa"], tela: "blocos", texto: "Ele também mostra na TV da cozinha o jogo que está rodando no PS4 da sala. Pelo Wi-Fi, a imagem quebra e o comando chega atrasado.", conserto: "Ligue os dois aparelhos no roteador com cabo de rede, como a própria Sony recomenda." },
    { titulo: "O controle não responde", nome: "Entrada USB", falha: "Falta apresentar o controle", peca: "usb", tira: ["tampa", "chapa"], tela: "controle", texto: "O controle é sem fio, mas na primeira vez precisa do cabo. Sem isso, o aparelho não sabe de quem é o sinal.", conserto: "Ligue o controle do PS3 ou do PS4 na entrada USB de trás e aperte o botão do meio. Depois, pode tirar o cabo." },
    { titulo: "Não salva mais o progresso", nome: "Memória de dentro", falha: "Só 1 GB", peca: "memoria", tira: ["tampa", "chapa"], tela: "aviso", aviso: ["MEMÓRIA CHEIA"], texto: "Ele vem com 1 GB guardado na placa. Quando enche, os jogos param de salvar e nada mais é baixado.", conserto: "Apague o que não usa ou compre o cartão de memória da Sony, o mesmo do Vita. Ele entra por trás." },
    { titulo: "Esquenta e desliga", nome: "Chapa que espalha o calor", falha: "Abafada", peca: "chapa", tira: "tampa", tela: "piscando", texto: "Sem ventoinha, o calor sai só pela chapa e pelos furinhos de trás. Em cima de outro aparelho quente ou com pó, ele não dá conta.", conserto: "Tire da tomada, espere esfriar e limpe os furinhos com ar. Deixe um espaço livre em volta e nada em cima." },
    { ...cartao, tira: ["tampa", "chapa"] },
  ],
};
