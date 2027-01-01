// TurboGrafx-16, de 1989: o PC Engine que foi para os Estados Unidos, bem maior e todo preto.
import { Group, circulo, comFuros, curvas, redondo } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas } from "../pecas-antigas.js";
import { nec } from "../controles-raros.js";
import original, { cartao, encaixeDeCartao, saiDoCanal, tomadaRedonda } from "./pcengine.js";

const W = 5.8, D = 4, H = 2.2, C = .72, SX = 1.9, CX = 1.32, CZ = .5, VAO = .5; // SX: o meio do canal do cartão
// Contorno: frente reta, lados retos e as costas em três pedaços
const corpo = (f = 0) => curvas([-W + .32, -D + f], [W - .32, -D + f], [W - .08, -D + f, W - f, -D + .08, W - f, -D + .36], [W - f, 2.5], [W - f, 2.86, W - .2 - f, 3.06, W - .5 - f, 3.14 - f * .4], [2.2, D - f], [-2.2, D - f], [-W + .5 + f, 3.14 - f * .4], [-W + .2 + f, 3.06, -W + f, 2.86, -W + f, 2.5], [-W + f, -D + .36], [-W + f, -D + .08, -W + .08, -D + f, -W + .32, -D + f]);
const tampo = () => curvas([-W + .32, -D], [SX - CX, -D], [SX - CX, -CZ], [SX + CX, -CZ], [SX + CX, -D], [W - .32, -D], [W - .08, -D, W, -D + .08, W, -D + .36], [W, 2.5], [W, 2.86, W - .2, 3.06, W - .5, 3.14], [2.2, D], [-2.2, D], [-W + .5, 3.14], [-W + .2, 3.06, -W, 2.86, -W, 2.5], [-W, -D + .36], [-W, -D + .08, -W + .08, -D, -W + .32, -D]);
// A capa de trás, que esconde o conector grande
const capa = (f = 0) => curvas([-W + .06 + f, 1.5 + f], [W - .06 - f, 1.5 + f], [W - .06 - f, 2.5], [W - .1 - f, 2.84, W - .24 - f, 3, W - .52 - f, 3.06 - f], [2.2, D - .07 - f], [-2.2, D - .07 - f], [-W + .52 + f, 3.06 - f], [-W + .24 + f, 3, -W + .1 + f, 2.84, -W + .06 + f, 2.5], [-W + .06 + f, 1.5 + f]);
const [controle, encaixe, , , ,] = original.defeitos;

export default {
  ...original,
  controle: (k, g) => nec(k, g, { corpo: "#2b2b30", aba: "#222226", painel: "#3a3a40", tinta: "#e8702a", letra: "#f0c63a", cruzeta: "#a3a5aa", tecla: "#77797f", cheio: false, nome: "TurboPad", risco: "#4c4c53" }),
  montar(kit) {
    const k = modernas(kit), v = antigas(k), { camada, laje, repetir, caixa, tubo, plastico, liso, metal, borracha, letreiro, gCaixa, gTubo } = k, m = plastico("#2b2b2f", .5, .1), vao = liso("#060607", .95), preto = plastico("#151518", .5, .05), amarelo = liso("#f0c63a", .4);
    const fundo = camada(0, -1.9, { nome: "Base" }); laje(fundo, corpo(.09), .12, m, 0, 0, 0, null, .05, 3); laje(fundo, comFuros(corpo(.09), corpo(.24)), C - .1, m, 0, .08, 0, null, .02); repetir(fundo, gTubo(.3, .1), borracha("#0c0c0e"), [[-5, -2.2], [5, -2.2], [-5, 3.3], [5, 3.3]].map(([x, z]) => [x, -.05, z])); repetir(fundo, gTubo(.2, .6), m, [[-5, -1.4], [5, -1.4], [-5, 2.8], [5, 2.8]].map(([x, z]) => [x, .11, z]));

    const nivel = camada(.98, 1, { nome: "Placa-mãe" }), p = k.placa(nivel, 10.4, 6, 0, .7, { semente: 16, verde: "#2f6a3c", claro: "#4b9058" }), Y = H - VAO + .1 - .98; encaixeDeCartao(k, nivel, p, SX, Y, -.9); tomadaRedonda(k, nivel, p, 4.55, .46, D + .03);
    [["HuC6280", "7,16 MHz", .92, .92, -.9, .7, "processador", 4], ["HuC6270", "VÍDEO", .92, .92, -2.5, .6, "video", 4], ["HuC6260", "CORES", .78, .78, -3.95, .5, "cores", 4]].forEach((c) => p.chip(...c)); p.chip("RAM", "8 KB", .54, 1.1, -.7, 2.2, "ram", 2); [-2.1, -3].forEach((x) => p.chip("VRAM", "32 KB", .54, 1.1, x, 2.2, "memoria", 2)); p.chip("74HC", "", .24, .56, 4.1, 1.2, null, 2); p.chip("SOM", "", .5, .3, 4.3, .2, null, 2);
    caixa(nivel, 1, .34, .5, metal("#c3c7cc", .34), -1.1, p.T, 3.3, "chave", .03); caixa(nivel, .34, .2, .5, preto, -1.24, .2, D - .12, "chave", .04); p.usar(-1.1, 3.3, 1.2, .8); caixa(nivel, .6, .5, .6, preto, -4.6, p.T, -1.94, "tomada", .04); tubo(nivel, .17, .1, metal("#c9ccd1", .3), -4.6, p.T + .26, -2.28, "tomada").rotation.x = -Math.PI / 2; p.usar(-4.6, -1.9, .8, .9);
    caixa(nivel, 2.3, .5, .44, preto, 0, p.T, -2.04, "expansao", .03); repetir(nivel, gCaixa(.03, .05, .05, .006), metal("#e0b04a", .25), Array.from({ length: 46 }, (_, i) => [-.88 + (i % 23) * .08, p.T + (i > 22 ? .3 : .14), -2.28]), "expansao"); p.usar(0, -2, 2.5, .7); v.modulador(nivel, -2.8, p.T, -1.84, { w: 1.5, d: .8, h: .5, peca: "antena" }); p.usar(-2.8, -1.8, 1.7, 1); caixa(nivel, .5, .26, .34, metal("#c3c7cc", .34), -1.7, p.T, -2.1, null, .02); p.usar(-1.7, -2.1, .6, .5);
    v.dissipador(nivel, p, -4.3, -.7, { w: 1.5, h: .6, d: .7, peca: "regulador" }); [[-2.9, -.6], [-2.45, -.6], [-2, -.6]].forEach(([x, z]) => p.capacitor(x, z, .15, .36)); p.capacitor(-4.6, 1.9, .18, .4, null); p.capacitor(1, 1.3, .16, .36, null); p.capacitor(3.1, 1.6, .14, .34, null); p.espalhar(60);

    const casca = camada(C, 3.3, { nome: "Carcaça" }), y = H - C; laje(casca, comFuros(corpo(), corpo(.15)), y - VAO + .02, m, 0, 0, 0, null, .012); laje(casca, tampo(), VAO, m, 0, y - VAO, 0, null, .08, 4); laje(casca, redondo(2 * CX + .1, D - CZ - .02, .02, SX, (D + CZ) / 2), .06, m, 0, y - VAO - .05, 0, null, .01);
    laje(casca, capa(), .2, m, 0, y - .03, 0, null, .09, 4); [-1, 1].forEach((l) => { const q = caixa(casca, .035, .02, 2.34, vao, l * 2.3, y + .165, -2.72, null, .005); q.rotation.y = l * .06; });
    // O canal com a boca escura, os frisos, a meia-lua do dedo e o lombo redondo atrás dele
    caixa(casca, 2.42, .24, .06, vao, SX, y - VAO + .06, CZ + .02, null, .01); repetir(casca, gCaixa(.05, .1, 1.5, .015), m, Array.from({ length: 13 }, (_, i) => [SX + (i - 6) * .19, y - VAO, 1.34])); laje(casca, curvas([-CX + .03, -D + .01], [-CX + .03, -2.1], [CX - .03, -2.1], [CX - .03, -D + .01], [.72, -D + .01], [.72, -3], [.72, -2.6, .4, -2.28, 0, -2.28], [-.4, -2.28, -.72, -2.6, -.72, -3], [-.72, -D + .01]), .1, m, SX, y - VAO, 0, null, .03, 3);
    laje(casca, curvas([-1.72, -2.1], [-1.72, -.6], [-1.5, .7, -.7, 1.2, .1, 1.2], [1.1, 1.2, 1.72, .5, 1.72, -.7], [1.72, -2.1], [CX + .06, -2.1], [CX + .06, -CZ + .06], [-CX - .06, -CZ + .06], [-CX - .06, -2.1]), .05, m, SX, y - .012, 0, null, .035, 3);
    repetir(casca, gCaixa(5.55, .03, .05, .01), vao, [0, 1, 2, 3].map((i) => [-W + 2.8, y - .018, 1.3 + i * .2])); repetir(casca, gCaixa(.05, .3, .05, .01), vao, [-1, 1].flatMap((l) => [0, 1, 2, 3].map((i) => [l * W, y - .34, 1.3 + i * .2]))); repetir(casca, gCaixa(1.5, .03, .05, .01), vao, [0, 1, 2, 3].map((i) => [W - .78, y - .018, 1.3 + i * .2]));
    laje(casca, redondo(3.1, .62, .08, -2.7, .42), .02, liso("#101012", .3), 0, y - .008, 0, null, .006); [["TURBO", "#f0642a", -3.42], ["GRAFX", "#f0b62e", -2.24]].forEach(([t, c, x]) => letreiro(casca, t, .4, c, x, y + .014, .42, { peso: 900 })); k.tubo(casca, .2, .014, liso("#e2402a", .4), -1.42, y + .006, .42); letreiro(casca, "16", .2, "#1a1010", -1.42, y + .024, .42, { peso: 900 });
    [[-5.1, -.7], [-5.1, -.1]].forEach(([x, z]) => { repetir(casca, gCaixa(.9, .03, .05, .01), vao, [[x + .1, y - .018, z]]); caixa(casca, .1, .02, .06, amarelo, x - .48, y - .008, z, null, .006); }); letreiro(casca, "POWER", .16, "#8d8f96", -1.5, y + .004, 3.2, { peso: 700, espaco: 1 }); caixa(casca, .05, .02, .22, amarelo, -1.14, y - .008, 3.58, null, .006); caixa(casca, .1, .02, .06, amarelo, 3.9, y - .008, 3.5, null, .006);
    k.frontal(casca, redondo(1.1, .34, .06, 0, 0), .03, vao, -1.1, .58, D - .006, null, .005); k.frontal(casca, circulo(.38), .03, preto, 4.55, .72, D - .004, null, .01); k.frontal(casca, redondo(8.6, .7, .08), .03, vao, -.2, .6, -D + .08, null, .01);
    cartao(k, camada(H - VAO + .1, 5.5, { nome: "Cartão do jogo", mover: saiDoCanal(5.5, 2) }), 0, 1.02, { x: SX, cor: "#1d1d21" });
    k.fonteDeFora(camada(0, 0, { solta: true }), 10.6, -3.4, -.3, { w: 2.2, h: 1.7, d: 2.9, etiqueta: "#c9c5ba", linhas: ["TURBOGRAFX-16", "ENTRADA 120V 60Hz", "SAÍDA 10,5V"], acesa: null, cabo: [[-4.6, 1.3, -3.2], [-4.7, .6, -4], [-3.4, .12, -4.7], [5.4, .12, -5], [9.8, .5, -4.8]], parede: [[11.2, .4, -4.8], [12.6, .12, -5.6], [14, .12, -6], [14.8, -.5, -7.4]] });
    return { saida: [-2.8, 1.4, -2.6], porta: [4.55, 1.44, D], piso: [W * 2, D * 2], inteiro: true, largo: 13.6, alto: 5.2, abre: 7.6, centro: 1.2, sobe: 1.8 };
  },
  sobre: "É o PC Engine dos Estados Unidos. Ganhou uma caixa preta bem maior, mas por dentro é o mesmo console. Chegou duas semanas depois do Genesis, o Mega Drive de lá, e nunca alcançou o rival.",
  ficha: [["Lançamento", "29 de agosto de 1989, em Nova York e Los Angeles"], ["Preço", "US$ 199,99"], ...original.ficha.slice(2, 4), ["Mudou", "Caixa preta e bem maior; os cartões do Japão não funcionam nele"]],
  dentro: ["De cima para baixo: o cartão do jogo, a carcaça, a placa-mãe e a base. Sobra bastante espaço vazio.", "A capa de trás esconde um conector grande. É nele que se encaixa o leitor de CD, vendido à parte."],
  defeitos: [
    { titulo: "Aparecem listras de pé na imagem", nome: "Filtro da energia", falha: "Fraco de fábrica", peca: "capacitores", tela: "grades", texto: "Quase todos mostram listras claras e escuras, de cima a baixo. A energia do console vaza para a imagem.", conserto: "Um capacitor pequeno, soldado perto do chip de imagem, limpa a energia. É um conserto barato e conhecido." },
    { ...controle, texto: "É o defeito mais comum dele. O console só tem uma entrada de controle, e a solda dela racha de tanto pôr e tirar o plugue." },
    { ...encaixe, titulo: "Ele liga, mas o jogo não aparece", tela: "semsinal", texto: "O cartão tem 38 contatos bem finos. Um pouco de sujeira em um deles já impede o jogo de abrir." },
    { titulo: "Ligo e não acontece nada", nome: "Regulador de força", falha: "Queimou", peca: "regulador", tela: "apagado", texto: "Ele recebe a força da fonte e entrega 5 volts para o resto. Esquenta muito, e uma fonte errada acaba com ele.", conserto: "É uma peça comum e barata. Troque junto a pasta que leva o calor para a chapa de alumínio." },
    { titulo: "Ele desliga no meio do jogo", nome: "Fonte", falha: "Não é a dele", peca: "fonte", tela: "piscando", texto: "Ele pede uma fonte própria, de 10,5 volts. Muitos são vendidos com fontes de outros consoles, mais fracas.", conserto: "Confira a etiqueta: a voltagem, a força e o polo do plugue têm que bater. Na dúvida, não ligue." },
    { titulo: "A imagem chega cheia de chuvisco", nome: "Saída de antena", falha: "Sinal fraco", peca: "antena", tela: "chuvisco", texto: "Ele só tem saída de antena. A imagem limpa existe lá dentro, mas só sai com um acessório encaixado atrás.", conserto: "O acessório da época resolve. Hoje também há peças novas que encaixam atrás e ligam na entrada de vídeo da TV." },
  ],
};
