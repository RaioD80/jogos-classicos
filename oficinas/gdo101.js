// O 3DO da GoldStar, de 1994: a mesma receita, feita por outra marca. Também serve de molde para o da Sanyo.
import { Group, circulo, comFuros, redondo } from "../pecas.js";
import { abertura, modernas } from "../pecas-modernas.js";
import { leitorDeCD } from "./neogeocd.js";
import { goldstar } from "../controles-3do.js";
import original, { bandeja, fonteDo3do, placaDo3do } from "./tresdo.js";

/** Caixa com a gaveta na frente. XL: o meio da gaveta. PX: a entrada do controle. magro: a lente mora na própria gaveta. */
export const criar = ({ W, D, H, XL, PX, corpo, frente, letra, semente, magro, teto, painel }) => (kit) => {
  const k = modernas(kit), { camada, caixa, tubo, laje, repetir, letreiro, frontal, plastico, liso, metal, borracha, gCaixa } = k, F = D / 2, lado = Math.sign(XL), m = plastico(corpo, .6, .18), mf = plastico(frente, .46, .08), escuro = plastico("#1a1b1d", .5, .06), vao = liso("#070708", .9), sai = (q) => { q.castShadow = false; return q; }, Z = F - 2.72, YG = H - 1.08; // Z: o meio do CD. YG: a altura da bandeja
  const base = camada(0, -2.3, { nome: "Base" }); laje(base, redondo(W - .1, D - .1, .2), .1, m, 0, .14, 0, null, .03); laje(base, comFuros(redondo(W - .1, D - .1, .2), redondo(W - .36, D - .36, .12)), .26, m, 0, .2, 0, null, .02); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => tubo(base, .44, .15, borracha("#0f0f11"), a * (W / 2 - .9), 0, b * (F - .9)));
  const bx = lado * (W / 2 - 3.9), nivel = camada(.36, 0, { nome: "Placa-mãe" }), { tomada } = placaDo3do(k, nivel, { w: 7, d: D - 1, x: bx, z: -.2, semente, saida: -1.9, pilha: [-.36, .36], verde: "#1c5f58", claro: "#348a80" }); fonteDo3do(k, camada(.36, .7, { nome: "Fonte de energia" }), -lado * (W / 2 - 1.62), -.9, { w: 2.5, d: Math.min(6.4, D - 3) });
  const plaquinha = camada(.36, -.35, { frente: 1.5, nome: "Plaquinha do controle" }), pz = k.placa(plaquinha, 2, .9, PX, F - .86, { semente: 11, verde: "#2a5a8a", claro: "#4a80b0", peca: "controle" }); caixa(plaquinha, 1.34, .62, .56, escuro, PX, pz.T, F - .68, "controle", .04); k.nove(plaquinha, PX, .44, F - .2, "controle"); frontal(plaquinha, redondo(1.8, 1, .1), .04, escuro, PX, .46, F - .32, "controle", .01);
  const andar = camada(magro ? YG - .5 : 1, 2.5, { nome: magro ? "Trilhos da gaveta" : "Leitor de CD" }); laje(andar, comFuros(redondo(5.2, D - 1.5, .2, XL, .5), redondo(4.4, 3.8, .2, XL, Z - .1)), .1, metal("#9a9ea5", .36), 0, 0, 0, null, .015); [-2.45, 2.45].forEach((x) => caixa(andar, .1, magro ? .3 : .6, D - 1.7, metal("#8f949b", .36), XL + x, .08, .5, "trilhoDaGaveta", .01)); if (!magro) { const q = new Group(); q.position.set(XL, .08, 0); andar.add(q); leitorDeCD(k, q, Z, { w: 4.6, d: 4 }); }
  // A gaveta. No modelo magro, a lente e o eixo vão junto com ela
  const gaveta = camada(YG, 4.6, { frente: 3.2, nome: "Gaveta e CD" }); if (magro) { k.laje(gaveta, comFuros(redondo(4.86, 5, .24, XL, Z + .1), redondo(.9, 1.7, .2, XL, Z - 1.15)), .13, plastico("#26272b", .46, .06), 0, -.34, 0, null, .03); laje(gaveta, comFuros(circulo(2.34, XL, Z), circulo(2.19, XL, Z)), .1, plastico("#26272b", .46, .06), 0, -.22, 0, null, .015); magro(k, gaveta, XL, Z); } else bandeja(k, gaveta, XL, Z);
  const casca = camada(.44, 7.6, { nome: "Tampa" }), h = H - .44; [-1, 1].forEach((l) => caixa(casca, .16, h - .08, D - .3, m, l * (W / 2 - .08), 0, -.15, null, .05)); caixa(casca, W - .2, h - .08, .16, m, 0, 0, -F + .09, null, .05); laje(casca, redondo(W, D - .26, .24, 0, -.13), .2, m, 0, h - .2, 0, null, .075, 5); [-1, 1].forEach((l) => sai(repetir(casca, gCaixa(.02, .09, 2.8, .006), vao, [0, 1, 2, 3, 4].map((i) => [l * (W / 2 + .004), .5 + i * .24, -1.6])))); caixa(casca, .05, .62, 1.5, escuro, W / 2, .3, 1.9, "expansao2", .015);
  const face = camada(.3, -1.1, { frente: 3.4, nome: "Painel da frente" }), q = H - .3, yj = YG - .3; frontal(face, comFuros(abertura(W, q - .02, 0, q / 2, .14), abertura(5.34, .96, XL, yj + .1, .05), abertura(1.6, .84, PX, .52, .05)), .28, mf, 0, 0, F - .28, null, .05, 4);
  teto(k, { casca, y: h + .003, sai, letra, escuro }); painel(k, { face, gaveta, XL, PX, F, q, yj, mf, escuro, sai, letra });
  return { saida: [tomada[0], .36 + tomada[1], -F - .15], porta: [PX, .8, F + .05], piso: [W, D], largo: 15.2, alto: 6.8, abre: 13.2, centro: 1.4, sobe: 3.3 };
};

const montar = criar({
  W: 10.65, D: 9.5, H: 2.95, XL: -1.8, PX: 3.35, corpo: "#54575c", frente: "#2c2e32", letra: "#d5d8dc", semente: 101,
  teto(k, { casca, y, sai, letra }) {
    const r = k.plastico("#4b4e53", .66, .22); k.laje(casca, redondo(8.6, 5.6, .5, 0, .8), .08, r, 0, y - .03, 0, null, .035, 4); sai(k.letreiro(casca, "GoldStar", 1, "#7d8187", 0, y + .054, .4, { peso: 800 })); sai(k.letreiro(casca, "3DO", .42, letra, 3.1, y + .054, 2.9, { peso: 900, espaco: 3 })); sai(k.repetir(casca, k.gCaixa(.09, .02, 1.5, .01), k.liso("#08080a", .9), Array.from({ length: 30 }, (_, i) => [-3.9 + i * .27, y + .004, -3.4])));
  },
  painel(k, { face, gaveta, XL, PX, F, mf, escuro, sai, letra }) {
    k.frontal(gaveta, abertura(5.24, .86, XL, .1, .05), .16, mf, 0, 0, F - .14, null, .045, 4); sai(k.letreiro(gaveta, "GoldStar", .24, letra, XL - 1.5, .1, F + .07, { de: "frente", peso: 800 })); sai(k.letreiro(gaveta, "COMPACT DISC", .1, letra, XL + 1.7, .1, F + .07, { de: "frente", peso: 700, espaco: 1 })); const z = F + .006;
    [["OPEN/CLOSE", 2.5, "abre"], ["POWER", 4.2, "liga"]].forEach(([n, x, peca], i) => { k.frontal(face, redondo(1.2, .42, .2), .12, i ? k.plastico("#c3c6cb", .36, .04) : escuro, x, 1.96, F - .02, peca, .04, 4); sai(k.letreiro(face, n, .09, letra, x, 1.56, z, { de: "frente", peso: 700 })); }); k.botao(face, .05, .02, k.luz("#58e07a", 1.2), 3.35, 1.96, F, null, .005); sai(k.letreiro(face, "3DO INTERACTIVE MULTIPLAYER", .13, letra, XL, .5, z, { de: "frente", peso: 700, espaco: 1 })); k.caixa(face, 5.3, .03, .02, k.metal("#b9bdc4", .3), XL, .74, F - .005, null, .005); void PX;
  },
});

export default {
  ...original,
  montar,
  controle: goldstar,
  sobre: "A mesma receita, feita por outra marca: a GoldStar, que hoje se chama LG. Saiu nos Estados Unidos e na Coreia, bem mais barato que o primeiro da Panasonic.",
  ficha: [["Lançamento", "1994"], ["Preço", "399 dólares"], ...original.ficha.slice(2, 4), ["Mudou", "Outra caixa, outra marca e quase os mesmos jogos"]],
  dentro: ["De cima para baixo: a tampa, a gaveta com o CD, o leitor, a fonte, a placa-mãe e a base. O painel sai pela frente.", "Os chips principais são os mesmos. O resto foi redesenhado pela GoldStar, e é por isso que alguns jogos estranham este modelo."],
  defeitos: [
    { titulo: "Este jogo não abre aqui", nome: "Programa do console", falha: "Não é defeito", peca: "rom", tela: "aviso", aviso: ["ESTE JOGO", "NÃO ABRE"], texto: "Cada marca fez o próprio 3DO, com pequenas diferenças. Alguns jogos foram testados só no da Panasonic e travam neste.", conserto: "Não há o que consertar. Procure a lista de jogos com problema na GoldStar antes de comprar." },
    { titulo: "Demora a ler e trava no meio", nome: "Lente do leitor", falha: "Fraca", peca: "lente", tela: "parado", texto: "O leitor é o ponto mais reclamado deste modelo. A lente enfraquece e perde o CD no meio da corrida.", conserto: "Limpe a lente primeiro. Se não melhorar, só trocando o leitor por um igual." },
    { titulo: "A gaveta abre pela metade", nome: "Trilhos da gaveta", falha: "Graxa endurecida", peca: "trilhoDaGaveta", tela: null, texto: "A gaveta corre por dois trilhos. A graxa de 1994 vira uma cola, e o motor não tem força para vencer.", conserto: "Limpe tudo com álcool, seque e passe graxa nova, bem fina. Nunca puxe a gaveta com a mão." },
    { titulo: "O console não liga", nome: "Capacitores da fonte", falha: "Secaram", peca: "filtro", tela: "apagado", texto: "Como no da Panasonic, são eles que envelhecem primeiro. Sem eles, a energia chega fraca ou nem chega.", conserto: "Troque todos pelo mesmo valor. A fonte guarda carga mesmo fora da tomada: deixe para quem tem prática." },
    { titulo: "Os jogos salvos sumiram", nome: "Pilha da memória", falha: "Acabou", peca: "pilha", tela: "aviso", aviso: ["MEMÓRIA VAZIA"], texto: "A pilha de moeda segura os jogos salvos quando o aparelho está desligado. Ela já tem mais de trinta anos.", conserto: "Pilha nova, do mesmo tipo. Se a antiga vazou, limpe a placa com álcool antes." },
    { titulo: "O controle não responde", nome: "Entrada do controle", falha: "Pinos tortos", peca: "controle", tela: "controle", texto: "O plugue só entra de um lado. Quem força do lado errado entorta os pinos, e o carro fica parado na largada.", conserto: "Com uma pinça fina, endireite os pinos devagar. Pino que quebra pede uma entrada nova." },
  ],
};
