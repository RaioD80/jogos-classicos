// Genesis 3, de 1998: o menor de todos, vendido só nos Estados Unidos.
import { redondo, circulo, comFuros } from "../pecas.js";
import original from "./mega.js";
import { cartucho, daFonte } from "./mega2.js";

const LARG = 7.9, PROF = 5, F = PROF / 2, ZC = -.95;

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, bandeja, encaixe, nove, placa, plastico, liso, metal, gCaixa } = kit;
  const preto = plastico("#26252a", .44, .1), fosco = plastico("#17161a", .6, .2), grafite = plastico("#3a3940", .45), vao = liso("#050506", .95), BRANCO = "#dcdbe2", deitado = (m) => { m.rotation.x = -Math.PI / 2; return m; };
  const base = camada(0, -2.3, { nome: "Base" }); bandeja(base, LARG, PROF, 1.5, .78, preto); [[-1.15, "1"], [1.15, "2"]].forEach(([x, n]) => { nove(base, x, .5, F + .03); letreiro(base, n, .18, BRANCO, x + Math.sign(x) * .88, .5, F + .006, { de: "frente", peso: 800 }); });

  const nivel = camada(.38, -.8, { nome: "Placa-mãe" }), p = placa(nivel, 6.4, 4.2, 0, 0, { semente: 98, verde: "#1b5f45", claro: "#2b8060" }), S = "forca"; encaixe(nivel, 4.9, 0, ZC, "encaixe", { alto: .62 }); p.usar(0, ZC, 5.3, 1);
  p.chip("TUDO EM UM", "315-6123", 1.8, 1.8, -.2, .75, "chip", 4); p.chip("RAM", "64 KB", 1.2, .66, 1.8, .45); p.chip("VRAM", "64 KB", 1.2, .66, 1.8, 1.3); p.chip("VÍDEO", "KA2195D", .8, .42, -2.2, .3);
  caixa(nivel, .74, .5, .66, plastico("#1b1b20", .5), -2.3, .07, -1.78, S, .05); deitado(tubo(nivel, .19, .06, plastico("#e6b820", .45), -2.3, .33, -2.1, S)); deitado(tubo(nivel, .11, .08, vao, -2.3, .33, -2.12, S)); p.usar(-2.3, -1.8, .9, .8); caixa(nivel, .7, .52, .6, metal("#c9cdd2", .28), 1.7, .07, -1.8, null, .05); p.usar(1.7, -1.8, .9, .8);
  const L = "liga"; caixa(nivel, .44, .26, .9, metal("#b9bdc2", .3), -2.75, .07, 1.15, L, .03); caixa(nivel, .16, .44, .22, fosco, -2.75, .3, 1, L, .03); p.usar(-2.75, 1.15, .6, 1.1); tubo(nivel, .22, .1, plastico("#2a2a30", .8), 2.8, .07, 1.2, "reset", .22, .04); tubo(nivel, .1, .2, plastico("#c22a22", .5), 2.8, .15, 1.2, "reset"); p.usar(2.8, 1.2, .6, .6);
  p.regulador(-1.3, -1.7); [[-.5, -1.75, .18, .44], [.1, -1.75, .18, .44], [.7, -1.75, .15, .36], [-1.75, 1.45, .14, .34]].forEach((c) => p.capacitor(...c)); [-1.15, 1.15].forEach((x) => { caixa(nivel, 1.4, .5, .4, metal("#c9cdd2", .28), x, .07, 1.95, null, .03); p.usar(x, 1.85, 1.6, .6); }); p.espalhar(44);

  const tampa = camada(.78, 3.5, { nome: "Tampa" }), T = .9; laje(tampa, redondo(LARG, PROF, 1.5), .5, preto, 0, 0, 0, null, .2, 6); laje(tampa, redondo(5.6, 4.1, 1.4, 0, -.25), .46, preto, 0, .44, 0, null, .18, 6);
  laje(tampa, comFuros(redondo(4.75, 1.34, .2, 0, ZC), redondo(4.36, .96, .06, 0, ZC)), .09, grafite, 0, T - .01, 0, null, .03); caixa(tampa, 4.36, .02, .96, vao, 0, T - .01, ZC, null, .005); [-1, 1].forEach((l) => { caixa(tampa, 4.32, .03, .45, fosco, 0, T + .005, ZC + l * .235, null, .01).rotation.x = l * .07; });
  letreiro(tampa, "GENESIS", .5, BRANCO, 0, T + .002, .5, { peso: 800, espaco: 5, italico: true }); letreiro(tampa, "16-BIT", .22, "#a5a3ad", 0, T + .002, 1.02, { peso: 700, espaco: 5 });
  laje(tampa, redondo(.5, 1.3, .14, -3.32, .4), .02, vao, 0, .5, 0, null, .005); caixa(tampa, .38, .012, .5, liso("#f08a24", .5), -3.32, .515, .76, null, .01); caixa(tampa, .4, .16, .56, grafite, -3.32, .5, .12, "botao", .06); repetir(tampa, gCaixa(.3, .03, .04, .01), fosco, [-.12, 0, .12].map((d) => [-3.32, .65, .12 + d])); letreiro(tampa, "POWER", .15, BRANCO, -3.3, .505, 1.3, { peso: 800 });
  laje(tampa, circulo(.36, 3.32, .3), .13, grafite, 0, .5, 0, null, .06, 4); letreiro(tampa, "RESET", .15, BRANCO, 3.3, .505, 1.0, { peso: 800 });

  cartucho(kit, camada(1.6, 5.1, { nome: "Cartucho" }), 0, ZC);
  return { saida: [1.7, .7, -F], porta: [-1.15, .5, F], piso: [LARG, PROF], largo: 11.6, alto: 6.2, abre: 8.2, centro: 1.4, sobe: 1.6 };
}

const [blocos, regulador, , , , capacitores] = original.defeitos;

export default {
  ...original,
  montar,
  sobre: "Em 1998 a Sega já tinha outros consoles, e uma empresa chamada Majesco fez este Mega Drive pequenino para vender barato nos Estados Unidos. Lá, o Mega Drive se chamava Genesis.",
  ficha: [["Lançamento", "1998"], ...original.ficha.slice(1, 4), ["Mudou", "É o menor de todos e tem quase tudo em um chip. Perdeu a luz e a entrada do Mega CD"]],
  dentro: ["De cima para baixo: o cartucho, a tampa, a placa e a base. Ele é tão simples que nem tem blindagem de metal.", "O processador, o vídeo e o som, que ocupavam a placa inteira do primeiro Mega Drive, cabem em um chip do tamanho de uma moeda."],
  defeitos: [
    { ...blocos },
    { titulo: "Alguns jogos não abrem", nome: "Chip principal", falha: "Faltam ligações para eles", peca: "chip", tela: "aviso", aviso: ["ESTE JOGO", "NÃO ABRE AQUI"], texto: "O jogo Virtua Racing e o acessório 32X não funcionam. Para gastar menos, deixaram de fora ligações que só eles usavam.", conserto: "Não é defeito do seu. Quem entende de solda consegue refazer as ligações que faltam. Para todos os outros, basta usar o Mega Drive comum." },
    { titulo: "O console liga e desliga", nome: "Botão de ligar", falha: "Bambo desde novo", peca: "liga", tira: "botao", tela: "piscando", texto: "O botão deslizante é de plástico fino e já balançava na loja. Com o uso, ele perde o contato e o jogo apaga.", conserto: "Aplique limpa-contatos e mexa o botão várias vezes. Se continuar, troque a peça na placa." },
    { ...daFonte, texto: "É a mesma entrada do Mega Drive 2, com o mesmo problema: a solda racha com os puxões do fio, e o console desliga." , tela: "apagado", titulo: "O console não liga", conserto: "Refaça a solda da entrada. A fonte é a do modelo 2, de 10 volts, com o positivo no centro." },
    { titulo: "O reset não responde", nome: "Botão de reset", falha: "Borracha gasta", peca: "reset", tela: "parado", texto: "Embaixo do botão há só uma borracha pequena. Ela gasta ou suja, e o jogo travado não recomeça.", conserto: "Limpe a borracha e o contato com álcool isopropílico." },
    { ...capacitores },
  ],
};
