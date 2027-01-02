// Sanyo TRY, de 1994: o 3DO que só saiu no Japão. Preto com letras douradas, e com a lente presa na gaveta, como em um notebook.
import { comFuros, circulo, redondo } from "../pecas.js";
import { abertura } from "../pecas-modernas.js";
import { sanyo } from "../controles-3do.js";
import original, { rotulo } from "./tresdo.js";
import { criar } from "./gdo101.js";

const OURO = "#dcb75c";
/** O leitor que anda com a gaveta: lente no carrinho, eixo com três travas e a fita que sai por trás. */
const leitorNaGaveta = (k, g, x, z) => {
  const { caixa, tubo, laje, metal, plastico, liso, repetir } = k, preto = plastico("#131315", .5, .05), b = z - 1.15; caixa(g, 1, .1, 1.9, metal("#8f949b", .34), x, -.52, b, null, .02); [-.3, .3].forEach((a) => { tubo(g, .035, 1.7, metal("#dfe3e8", .15), x + a, -.3, b - .85, "trilho").rotation.x = Math.PI / 2; }); caixa(g, .84, .16, .62, preto, x, -.4, b + .1, "lente", .03); laje(g, comFuros(redondo(.5, .5, .08, x, b + .1), circulo(.13, x, b + .1)), .05, metal("#c98a3a", .3), 0, -.25, 0, "lente", .01); const o = tubo(g, .13, .06, liso("#8f9cf0", .05), x, -.24, b + .1, "lente", .13, .03); o.castShadow = false;
  tubo(g, .44, .1, preto, x, -.22, z, "eixo", .48, .03); tubo(g, .25, .1, metal("#d9dce1", .22), x, -.14, z, "eixo", .27, .03); repetir(g, k.gCaixa(.1, .07, .12, .02), plastico("#e8e4d8", .4), [0, 1, 2].map((i) => { const a = i * Math.PI * 2 / 3; return [x + Math.cos(a) * .22, -.1, z + Math.sin(a) * .22, -a]; }), "eixo");
  const f = plastico("#e8e2cc", .5, .03); caixa(g, .8, .02, 1.5, f, x + 1.4, -.37, z - 2.9, "fita", .004); repetir(g, k.gCaixa(.03, .006, 1.46, .001), plastico("#8d7a3a", .5), Array.from({ length: 9 }, (_, i) => [x + 1.06 + i * .085, -.348, z - 2.9]), "fita").castShadow = false; caixa(g, 1, .14, .2, plastico("#2a2b30", .5), x + 1.4, -.4, z - 2.16, "fita", .02); k.disco(g, 2.14, rotulo(), x, -.02, z, "disco");
};

const montar = criar({
  W: 10, D: 10, H: 2.7, XL: 1.5, PX: -3.1, corpo: "#1c1c1f", frente: "#141416", letra: OURO, semente: 211, magro: leitorNaGaveta,
  teto(k, { casca, y, sai, escuro }) {
    sai(k.letreiro(casca, "TRY", 1.5, OURO, -2.5, y + .004, 2.1, { peso: 900, espaco: 6 })); sai(k.letreiro(casca, "3DO INTERACTIVE MULTIPLAYER", .2, OURO, -1.64, y + .004, 3.36, { peso: 700, espaco: 2 })); k.laje(casca, comFuros(redondo(9.3, 9, .3, 0, -.15), redondo(9.22, 8.92, .28, 0, -.15)), .015, k.metal(OURO, .3), 0, y - .006, 0, null, .003); sai(k.repetir(casca, k.gCaixa(3.4, .02, .09, .01), escuro, Array.from({ length: 12 }, (_, i) => [2.4, y + .004, -3.9 + i * .3])));
  },
  painel(k, { face, gaveta, XL, PX, F, mf, sai }) {
    k.frontal(gaveta, abertura(5.24, .86, XL, .1, .05), .16, mf, 0, 0, F - .14, null, .045, 4); sai(k.letreiro(gaveta, "COMPACT DISC INTERACTIVE", .1, OURO, XL, .14, F + .07, { de: "frente", peso: 700, espaco: 2 })); k.caixa(gaveta, .6, .12, .04, k.plastico("#2c2c30", .4), XL + 2, -.22, F + .02, null, .02); const z = F + .006, ouro = k.metal(OURO, .28);
    sai(k.letreiro(face, "SANYO", .34, OURO, PX, 1.84, z, { de: "frente", peso: 900, espaco: 2 })); k.caixa(face, 9.6, .035, .02, ouro, 0, .84, F - .005, null, .005); [["OPEN/CLOSE", 1.9, "abre"], ["POWER", 3.6, "liga"]].forEach(([n, x, peca]) => { k.botao(face, .2, .1, k.plastico("#2c2c30", .36, .04), x, .46, F - .01, peca, .03); sai(k.letreiro(face, n, .09, OURO, x - .76, .42, z, { de: "frente", peso: 700 })); }); k.botao(face, .05, .02, k.luz("#ff4a38", 1.2), 4.4, .46, F, null, .005); sai(k.letreiro(face, "CONTROL", .09, OURO, PX + 1.3, .42, z, { de: "frente", peso: 700, espaco: 1 }));
  },
});

export default {
  ...original,
  montar,
  controle: sanyo,
  sobre: "O 3DO da Sanyo se chamava TRY e só foi vendido no Japão. É mais fino porque usa um leitor parecido com o de notebook: a lente sai junto com a gaveta.",
  ficha: [["Lançamento", "1994, só no Japão"], ["Preço", "54.800 ienes"], ...original.ficha.slice(2, 4), ["Mudou", "Mais fino, com a lente presa na gaveta do CD"]],
  dentro: ["De cima para baixo: a tampa, a gaveta com a lente e o CD, os trilhos, a fonte, a placa-mãe e a base. O painel sai pela frente.", "Repare na gaveta: o eixo que gira o CD e a lente vão para fora com ela. Uma fita leva tudo o que é lido até a placa."],
  defeitos: [
    { titulo: "Liguei na tomada daqui, e ele apagou", nome: "Fusível da fonte", falha: "Queimou", peca: "fusivel", tela: "apagado", texto: "Ele foi feito para a tomada do Japão, de 100 volts. Nos 127 ou 220 daqui, o fusível queima para proteger o resto.", conserto: "Troque o fusível por um igual e use sempre um transformador de 100 volts. Com 220, é comum queimar mais peças." },
    { titulo: "A lente vive suja", nome: "Lente na gaveta", falha: "Pega poeira", peca: "lente", tira: "disco", tela: "aviso", aviso: ["COLOQUE", "UM DISCO"], texto: "Toda vez que a gaveta abre, a lente fica do lado de fora. Poeira e dedo encostam nela com facilidade.", conserto: "Com a gaveta aberta, passe um cotonete seco, bem de leve. Não deixe a gaveta aberta à toa." },
    { titulo: "Lê um dia e no outro não", nome: "Fita do leitor", falha: "Cansou de dobrar", peca: "fita", tela: "aviso", aviso: ["ERRO NO DISCO"], texto: "Esta fita dobra e estica toda vez que a gaveta anda. Depois de milhares de vezes, uma das trilhas parte.", conserto: "Troque por uma fita do mesmo tamanho e com o mesmo número de vias. Solte a trava antes de puxar." },
    { titulo: "O CD fica solto e raspa", nome: "Travas do eixo", falha: "Gastas", peca: "eixo", tira: "disco", tela: "parado", texto: "Aqui não há peso em cima do CD: três travinhas no eixo seguram o disco. Gastas, elas deixam ele escapar.", conserto: "Aperte o CD no meio até ouvir o clique. Se ele sair fácil, o eixo precisa ser trocado." },
    { titulo: "Os jogos salvos sumiram", nome: "Pilha da memória", falha: "Acabou", peca: "pilha", tela: "aviso", aviso: ["MEMÓRIA VAZIA"], texto: "Igual aos outros 3DO: a pilha de moeda guarda os jogos salvos, e um dia ela acaba.", conserto: "Pilha nova, do mesmo tipo. Aproveite para limpar o console por dentro, já que ele vai ser aberto." },
    { titulo: "Falta a tampinha do lado", nome: "Entrada de expansão", falha: "Perdeu a tampa", peca: "expansao2", tela: null, texto: "Do lado direito há uma entrada para acessórios. A tampinha solta fácil, e quase nenhum aparelho usado vem com ela.", conserto: "Ele funciona igual sem ela. Uma tampa impressa em 3D evita que entre poeira." },
  ],
};
