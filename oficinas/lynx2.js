// Atari Lynx II, de 1991: mais curto e mais reto, com um botão que apaga só a luz da tela e som estéreo no fone.
import { curvas } from "../pecas.js";
import original, { criar, meio } from "./lynx.js";

const reto = (f = 0) => { const w = 4.52 - f, h = 2.08 - f; return curvas([-2.3, h], [2.3, h], [3, h, 3.5, h - .06, w - .56, h - .22], [w - .22, h - .32, w - .08, h - .62, w, .86], [w + .07, .3, w + .07, -.3, w, -.86], [w - .08, -h + .62, w - .22, -h + .32, w - .56, -h + .22], [3.5, -h + .06, 3, -h, 2.3, -h], [-2.3, -h], [-3, -h, -3.5, -h + .06, -w + .56, -h + .22], [-w + .22, -h + .32, -w + .08, -h + .62, -w, -.86], [-w - .07, -.3, -w - .07, .3, -w, .86], [-w + .08, h - .62, -w + .22, h - .32, -w + .56, h - .22], [-3.5, h - .06, -3, h, -2.3, h]); };
const SEGUNDO = {
  LARG: 9.04, PROF: 4.16, ALTO: 1.62, contorno: reto, corpo: "#35383b", centro: () => meio(2.48, 2.02, .36), cruz: [-3.68, -.1, 1.04], ab: [[3.16, -1.42], [3.84, -1.28], [3.16, 1.42], [3.84, 1.28]], lado: 3.46, semente: 91, verde: "#2a5f8a", claro: "#4684b0", pilhas: [-4.02, -3.46, -2.9, 2.9, 3.46, 4.02].map((x) => [x, .1]), emZ: true, aba: true,
  rosto(k, c, Y, letra, { F, casca, ALTO, C }) {
    const tecla = k.plastico("#1c1d20", .34, .03), Q = "frente", cor = "#f58220"; letra("LYNX", .4, cor, 0, Y, -1.62, { peso: 900, italico: true, espaco: 9 }); letra("ATARI", .2, "#e9e6de", 0, Y, 1.58, { peso: 800, espaco: 3 }); [[-2.3, -.74, "ON"], [-2.38, -.12, "OFF"], [2.3, -.74, "OPTION 1"], [2.38, 0, "PAUSE"], [2.3, .74, "OPTION 2"]].forEach(([x, z, t]) => { k.caixa(c, .28, .1, .24, tecla, x, Y - .02, z, Q, .03); letra(t, .08, cor, x, Y, z + .22, { peso: 700 }); }); k.caixa(c, .28, .1, .24, tecla, -2.3, Y - .02, .52, "luz", .03); k.letreiro(c, "BACKLIGHT", .08, cor, -2.3, Y, .74, { peso: 700 }).userData.peca = "luz"; k.tubo(c, .05, .03, k.luz("#ff4a2a", 1.8), -2.06, Y - .01, -1.3, Q); letra("POWER", .08, cor, -2.06, Y, -1.5, { peso: 700 });
    const fundo = k.liso("#050506", .9); for (let j = 0; j < 5; j++) for (let i = 0; i < 13; i++) { const z = (i - 6) * .15, x = 2.98 + j * .22 + (1 - (z / 2) ** 2) * .16; if (j > 0 && Math.abs(z) < .6) k.caixa(c, .07, .012, .07, fundo, x, Y - .012, z, Q, 0); else k.caixa(c, .03, .01, .13, fundo, x, Y - .012, z, Q, 0); } [0, 1, 2].forEach((i) => { for (let j = 0; j < 9; j++) { const z = (j - 4) * .16; k.caixa(c, .03, .01, .15, fundo, -2.92 - i * .1 - (1 - (z / 1.6) ** 2) * .1, Y - .012, z, Q, 0); } }); for (let i = 0; i < 5; i++) k.caixa(c, 4.5, .05, .05, casca, 0, .1 + i * .1, F - .02, Q, .02);
  },
};

export default {
  ...original,
  montar: criar(SEGUNDO),
  sobre: "Dois anos depois, a Atari refez o Lynx: mais curto, mais leve e pela metade do preço. Ganhou borracha para segurar, fone estéreo, uma luzinha que avisa que está ligado e um botão que apaga só a luz da tela, para poupar pilha.",
  ficha: [["Lançamento", "Julho de 1991, nos Estados Unidos"], ["Preço", "99 dólares"], original.ficha[2], ["Pilhas", "Seis, para 5 a 6 horas"], ["Mudou", "Menor, com fone estéreo e luz que apaga"]],
  dentro: ["As pilhas foram para os lados, embaixo das mãos. É por isso que ele tem duas barrigas atrás.", "A placa mudou de desenho, mas os chips são os mesmos. Todo cartão do primeiro Lynx funciona aqui."],
  defeitos: [
    { titulo: "A tela escureceu, e o jogo continua", nome: "Botão da luz", falha: "Não é defeito", peca: "luz", tela: "fraco", texto: "Este modelo tem um botão que apaga só a luz da tela. Serve para poupar pilha na pausa, e é fácil apertar sem querer.", conserto: "Aperte BACKLIGHT outra vez. Se a luz não voltar, aí sim pode ser a lâmpada." },
    { titulo: "Não liga, nem a luzinha acende", nome: "Circuito de força", falha: "Queimou", peca: "forca", tela: "apagado", texto: "É o ponto fraco dos dois modelos. Um transistor, um diodo e outras peças pequenas controlam a energia de tudo.", conserto: "Troque o conjunto: transistor, diodo e capacitores. Há kits prontos, com as peças certas." },
    { titulo: "Com a fonte não liga, só com pilha", nome: "Tomada da fonte", falha: "Solda rachada", peca: "tomada", tela: "apagado", texto: "Cada puxão no fio força esta pecinha. Com o tempo a solda racha, e a energia da fonte não entra mais.", conserto: "Refaça a solda da tomada. Se ela estiver bamba, troque por uma nova." },
    { titulo: "O direcional só vai para dois lados", nome: "Folha de contatos", falha: "Gasta", peca: "folha", tela: "controle", texto: "É uma folha de plástico, com trilhas finas e uma película preta. Onde a película some, o botão para de responder.", conserto: "Limpe de leve com álcool isopropílico. Folhas novas ainda são feitas por fãs." },
    { titulo: "A imagem ficou pálida, sem cor", nome: "Capacitores", falha: "Secaram", peca: "capacitores", tela: "lavado", texto: "Secos, eles não seguram mais a energia da tela. As cores somem aos poucos, e o som também enfraquece.", conserto: "Troque todos. São poucos, baratos, e o aparelho volta a ter cor." },
    { titulo: "Ele desliga no meio do jogo", nome: "Pilhas", falha: "Acabam rápido", peca: "pilhas", tela: "piscando", texto: "A tela com luz gasta muito. Seis pilhas novas duram umas cinco horas, e pilha fraca faz ele apagar de repente.", conserto: "Use pilhas recarregáveis ou a fonte. E limpe os contatos de metal se estiverem verdes." },
  ],
};
