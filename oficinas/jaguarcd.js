// Jaguar CD, de 1995: o leitor de discos que entra no lugar do cartucho e fica em cima do Jaguar. Atrás ele tem outro encaixe igual.
import original, { altura, cartucho, criar } from "./jaguar.js";
import { Group, Shape, circulo, comFuros, curvas, redondo, rotuloDisco } from "../pecas.js";
import { jaguar } from "../controles-raros.js";
import { estriado } from "../pecas-antigas.js";
import { TorusGeometry } from "../lib/three.js";

const INC = Math.atan(.125), Y = 1.02, DISCO = [0, -.5], R = 2.3; // Y: onde começa a caixa do leitor, acima do tampo. DISCO e R: o meio e o tamanho do disco
// Redondo na frente e reto atrás. f encolhe por igual
const tigela = (f = 0) => curvas([-3.1 + f, 3.3 - f], [3.1 - f, 3.3 - f], [3.1 - f, .5], [3.1 - f, -1.3 + f * .5, 1.75 - f * .5, -2.75 + f, 0, -2.75 + f], [-1.75 + f * .5, -2.75 + f, -3.1 + f, -1.3 + f * .5, -3.1 + f, .5], [-3.1 + f, 3.3 - f]);
const oval = (w, d, x, z) => new Shape().absellipse(x, -z, w, d, 0, Math.PI * 2);

/** Desenha as quatro partes do leitor, todas deitadas na mesma inclinação do tampo do Jaguar. */
function leitor(k, camada) {
  const { caixa, tubo, laje, repetir, plastico, liso, metal, letreiro } = k, m = plastico("#2f3034", .48, .14), preto = plastico("#151518", .5, .05), vao = liso("#060607", .95);
  const nivel = (sobe, nome) => { const g = new Group(); g.position.set(0, altura(0), 0); g.rotation.x = INC; camada(0, sobe, { nome }).add(g); return g; };
  // Fundo: o pescoço que entra no prato, a bacia e o bloco de trás, com o encaixe do cartucho
  const fundo = nivel(4, "Fundo do leitor"); tubo(fundo, 2.16, Y + .1, preto, 0, -.1, -.35, null, 2.1, .03); repetir(fundo, k.gTubo(.05, .8), m, Array.from({ length: 40 }, (_, i) => [Math.cos(i * .157) * 2.17, .1, -.35 + Math.sin(i * .157) * 2.17])); laje(fundo, tigela(0), .12, m, 0, Y, 0, null, .05, 3); laje(fundo, comFuros(tigela(0), tigela(.13)), .62, m, 0, Y + .06, 0, null, .025);
  laje(fundo, comFuros(redondo(5.7, 1.9, .16, 0, -4.34), redondo(3.86, 1.14, .08, 0, -4.34)), 2.5, m, 0, .12, 0, null, .07, 4); caixa(fundo, 3.8, .1, 1.1, vao, 0, .14, -4.34, null, 0); [-1, 1].forEach((l) => caixa(fundo, .5, 1.5, 1.5, m, l * 2.98, .12, -4.3, null, .08));
  // A parte que entra no Jaguar, com os contatos dos dois lados
  caixa(fundo, 3.6, .8, .5, preto, 0, -.62, -3.5, "conector", .04); repetir(fundo, k.gCaixa(.09, .42, .02, .004), metal("#e3b653", .24), [-.255, .255].flatMap((d) => Array.from({ length: 24 }, (_, i) => [(i - 11.5) * .14, -.56, -3.5 + d])), "conector");
  // Mecanismo: a placa, o trilho da lente, o eixo do disco e a chave da tampa
  const meio = nivel(5.5, "Leitor de CD"), q = new Group(), chao = plastico("#3a3b40", .5, .1); q.position.set(0, Y + .16, 0); meio.add(q); laje(q, comFuros(tigela(.2), redondo(2.5, 1.9, .2, 1.24, DISCO[1])), .1, chao, 0, .2, 0, null, .02); laje(q, redondo(4.2, 1.9, .1, 0, -2.25), .07, plastico("#24724a", .42, .05), 0, .3, 0, null, .01);
  [["SERVO", -1.3, "servo"], ["BUTCH", .3, "som"]].forEach(([t, x, n]) => { caixa(q, .84, .13, .84, preto, x, .37, -2.25, n, .02); letreiro(q, t, .16, "#d9dce2", x, .505, -2.25, { peso: 700 }); repetir(q, k.gCaixa(.05, .03, .14, .004), metal("#d5d9de", .3), Array.from({ length: 16 }, (_, i) => [x + (i % 8 - 3.5) * .1, .37, -2.25 + (i < 8 ? -.47 : .47)])); });
  caixa(q, .46, .14, .42, preto, 1.5, .37, -2.2, "forca", .03); caixa(q, .46, .04, .26, metal("#c9ccd1", .34), 1.5, .37, -2.52, "forca", .01); repetir(q, k.gCaixa(.05, .03, .2, .005), metal("#d5d9de", .3), [-.14, 0, .14].map((d) => [1.5 + d, .37, -1.92]), "forca"); [[1.95, -2.5], [1.95, -2.1]].forEach(([x, z]) => tubo(q, .14, .16, metal("#c9ccd1", .3), x, .37, z, null, .14, .03)); k.leitorOtico(q, .62, .1, DISCO[1], 2.1, "trilho", "lente");
  laje(q, comFuros(circulo(2.44, ...DISCO), circulo(2.38, ...DISCO)), .012, vao, 0, .3, 0, null, 0); k.parafusos(q, [[-2.3, -1.2], [2.55, -1.1], [-1.5, 1.7], [1.5, 1.7], [0, 2.2]], .3); tubo(q, .3, .1, metal("#b9bdc4", .3), -1.5, .3, .7, null, .3, .03); [[-1.02, .98, .26], [-.62, .66, .2]].forEach(([x, z, r]) => { laje(q, estriado(r, 16, .05), .07, plastico("#f0ece0", .4, .03), x, .31, z, null, .01); tubo(q, .06, .12, metal("#8e939b", .3), x, .31, z); }); laje(q, redondo(.34, 1.5, .04, -.3, -1.5), .02, plastico("#e9e2cf", .6), 0, .3, 0, null, 0);
  tubo(q, .44, .16, preto, DISCO[0], .28, DISCO[1], "eixo", .5, .04); tubo(q, .3, .22, metal("#d9dce1", .22), DISCO[0], .42, DISCO[1], "eixo", .32, .05); repetir(q, k.gTubo(.045, .07, .045, .01), metal("#8e939b", .3), [0, 1, 2].map((i) => [DISCO[0] + Math.cos(i * 2.09) * .2, .62, DISCO[1] + Math.sin(i * 2.09) * .2]), "eixo"); caixa(q, .5, .26, .3, preto, -2.34, .3, 1.1, "chave", .03); caixa(q, .12, .16, .1, plastico("#e9e6de", .4), -2.34, .54, 1.1, "chave", .02);
  const disco = nivel(6.8, "Disco"); k.disco(disco, R, rotuloDisco("teia", 11.2, "TEMPEST 2000", "AS MÚSICAS DO JOGO", "#14062e", "#ffe24a"), DISCO[0], Y + .86, DISCO[1]);
  // Tampa, com a janela curva, e o imã que prende o disco
  const tampa = nivel(8.2, "Tampa do leitor"), T = Y + .7; laje(tampa, tigela(-.03), .34, m, 0, T, 0, null, .15, 6); k.por(tampa, new TorusGeometry(2.86, .025, 8, 90), vao, 0, T + .33, -.35).rotation.x = Math.PI / 2; laje(tampa, comFuros(oval(2.34, 1.28, 0, .1), oval(2.24, 1.18, 0, .1)), .03, m, 0, T + .33, 0, null, .008); laje(tampa, oval(2.24, 1.18, 0, .1), .012, plastico("#3b3c41", .4, .08), 0, T + .328, 0, null, 0);
  const janela = () => curvas([-1.72, -.66], [-1.98, -.3, -1.98, .12, -1.72, .5], [-1.62, .64, -1.3, .5, -1.4, .32], [-1.56, .06, -1.56, -.2, -1.3, -.5], [-1.2, -.7, -1.58, -.84, -1.72, -.66]); laje(tampa, janela(), .03, liso("#0b0c10", .08), 0, T + .335, 0, null, .008); tubo(tampa, .62, .12, preto, DISCO[0], T - .1, DISCO[1], null, .56, .03);
  const deita = (t, h, cor, x, z, y, o = {}) => { const l = letreiro(tampa, t, h, cor, x, T + y, z, { peso: 800, espaco: 1, ...o }); l.rotation.z = o.gira ?? 0; }; deita("JAGUAR", .52, "#e0352c", .5, -.16, .35, { gira: .1, italico: true, peso: 900 }); deita("CD", .5, "#e0352c", 1.0, .5, .35, { gira: .1, italico: true, peso: 900 }); deita("ATARI", .2, "#e9e6de", 0, -2.5, .35, { espaco: 3 }); deita("COMPACT DIGITAL MEDIA PLAYER", .14, "#d9d6ce", 0, -2.16, .35); deita("ABRIR", .11, "#c9c6be", 0, 2.02, .35); laje(tampa, redondo(.7, .12, .05, 0, 2.3), .012, vao, 0, T + .33, 0, null, 0);
  cartucho(k, camada(0, 9.4, { nome: "Cartucho" }), 0, altura(-4.34) + .18, -4.34);
}

const montar = criar({ leitor: (k, camada) => leitor(k, camada), largo: 13, alto: 7.4, abre: 13.8, centro: 1.9, sobe: 3.75 });
export default {
  ...original,
  montar,
  controle: (k, g) => jaguar(k, g, { pro: true }),
  sobre: "Encaixa em cima do Jaguar, no lugar do cartucho, e ainda deixa um encaixe livre atrás. Chegou no fim da vida do console e teve pouco mais de dez jogos. Hoje é peça de colecionador.",
  ficha: [["Lançamento", "Setembro de 1995"], ["Preço", "150 dólares"], ...original.ficha.slice(2, 4), ["Mudou", "Lê CDs de jogo e de música"]],
  dentro: ["De cima para baixo: o cartucho, a tampa, o disco, o leitor e o fundo dele. Mais abaixo está o Jaguar, que também abre.", "A fileira de contatos embaixo do leitor entra no lugar do cartucho. É por ela que os dois conversam."],
  defeitos: [
    { titulo: "O disco raspa e não gira", nome: "Eixo do disco", falha: "Foi empurrado", peca: "eixo", tela: "aviso", aviso: ["NÃO LEU", "O DISCO"], texto: "O disco encaixa justo, e muita gente apertava com força. O eixo desce um pouquinho, e o disco passa a raspar no fundo.", conserto: "Suba o eixo bem devagar, até o disco girar livre. Depois, encaixe os discos sem fazer força." },
    { titulo: "Só lê se eu apertar a tampa", nome: "Chave da tampa", falha: "Contato gasto", peca: "chave", tela: "parado", texto: "Esta chavinha avisa que a tampa está fechada. Com os contatos gastos, ele acha que ela está aberta e para o disco.", conserto: "Limpe a chavinha com limpa-contatos. Se não resolver, ela pode ser trocada por uma parecida." },
    { titulo: "Ele estala e não acha o disco", nome: "Lente do leitor", falha: "Ficou fraca", peca: "lente", tela: "aviso", aviso: ["NÃO LEU", "O DISCO"], texto: "A lente procura o começo do disco, não acha e bate no fim do trilho. O barulho é esse.", conserto: "Limpe a lente com um cotonete seco. Se continuar, dá para trocar o conjunto inteiro do leitor." },
    { titulo: "Com ele encaixado, a TV fica sem sinal", nome: "Encaixe do Jaguar", falha: "Contatos escuros", peca: "encaixe", tela: "semsinal", texto: "O leitor entra aqui, no lugar do cartucho. Se os contatos escurecem, o Jaguar nem percebe que ele está em cima.", conserto: "Limpe os contatos dos dois com álcool isopropílico e encaixe o leitor de novo, bem reto." },
    { titulo: "Ele nem tenta rodar o disco", nome: "Regulador do leitor", falha: "Queimou", peca: "forca", tela: "aviso", aviso: ["COLOQUE", "UM DISCO"], texto: "O leitor tem um regulador só dele, de 5 volts. Sem essa força, o motor e a lente ficam parados.", conserto: "É uma peça comum e barata, mas precisa de solda. Aproveite para olhar os capacitores do lado." },
    { titulo: "Pus um CD de música e a TV encheu de luzes", nome: "Show de luzes", falha: "Não é defeito", peca: "som", tela: "luzes", texto: "Ele toca CD comum e desenha luzes que dançam com a música. Quem fez foi Jeff Minter, o mesmo autor do Tempest 2000.", conserto: "Não precisa consertar nada: apague a luz da sala e aumente o som." },
  ],
};
