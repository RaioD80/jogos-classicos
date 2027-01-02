// FZ-10, de 1994: o segundo 3DO da Panasonic, mais baixo, mais leve e com o CD por cima.
import { Group, Shape, circulo, comFuros, redondo } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { suave } from "../pecas-portateis.js";
import { leitorDeCD } from "./neogeocd.js";
import { panasonic10 } from "../controles-3do.js";
import original, { fonteDo3do, placaDo3do, rotulo } from "./tresdo.js";

const W = 11.1, D = 8.4, H = 2.45, F = D / 2, CX = -1.5, CZ = .35, FUNDO = 2.95, Y = 1.86; // CX e CZ: o meio do CD. FUNDO: onde fica a dobradiça. Y: a altura do berço
/** Contorno da tampa: reto atrás e redondo na frente. z: quanto o desenho anda para a frente. tras: onde fica a parte reta. */
const arco = (r, z = 0, tras = FUNDO) => { const s = new Shape(), y = -CZ - z; s.moveTo(CX - r, tras - z); s.lineTo(CX - r, y); s.absarc(CX, y, r, Math.PI, Math.PI * 2, false); s.lineTo(CX + r, tras - z); s.closePath(); return s; };

function montar(kit) {
  const k = modernas(kit), { camada, caixa, tubo, laje, repetir, letreiro, frontal, botao, plastico, liso, metal, borracha, luz, gCaixa } = k, m = plastico("#3b3d40", .56, .16), claro = plastico("#46494c", .6, .22), escuro = plastico("#222427", .5, .08), vao = liso("#08080a", .9), LETRA = "#aeb2b6", sai = (q) => { q.castShadow = false; return q; };
  const base = camada(0, -2.1, { nome: "Base" }); laje(base, redondo(W - .1, D - .1, .7), .1, m, 0, .14, 0, null, .03); laje(base, comFuros(redondo(W - .1, D - .1, .7), redondo(W - .36, D - .36, .56)), .7, m, 0, .2, 0, null, .025); [[-4.5, -3.2], [4.5, -3.2], [-4.5, 3.2], [4.5, 3.2]].forEach(([x, z]) => tubo(base, .44, .15, borracha("#101012"), x, 0, z));
  const PX = -3.5, nivel = camada(.34, 0, { nome: "Placa-mãe" }), { p, tomada } = placaDo3do(k, nivel, { w: 7.3, d: 7.3, x: -1.62, z: -.1, semente: 399, saida: -1.1, pilha: [.1, .4], expansao: true }); caixa(nivel, 1.34, .56, .94, plastico("#1a1b1e", .5), PX, p.T, F - .56, "controle", .04); p.usar(PX, F - .9, 1.7, 1.1); k.nove(nivel, PX, .3, F - .03, "controle");
  fonteDo3do(k, camada(.34, .6, { nome: "Fonte de energia" }), 3.72, -.6, { w: 2.6, d: 6 });
  const andar = camada(1.1, 2.7, { nome: "Leitor de CD" }), q = new Group(); q.position.x = CX; andar.add(q); leitorDeCD(k, q, CZ, { w: 4.6, d: 4.1 });
  // Carcaça: os lados, o teto com a boca da tampa e o berço do CD
  const casca = camada(.92, 5.7, { nome: "Carcaça" }), y = H - .92; laje(casca, comFuros(redondo(W, D, .74), redondo(W - .28, D - .28, .6)), y - .14, m, 0, 0, 0, null, .025); laje(casca, comFuros(redondo(W, D, .74), arco(2.78)), .16, m, 0, y - .16, 0, null, .065, 4);
  laje(casca, comFuros(arco(2.9), circulo(1.24, CX, CZ)), .07, escuro, 0, Y - .92 - .12, 0, null, .015); laje(casca, comFuros(circulo(2.4, CX, CZ), circulo(2.2, CX, CZ)), .24, escuro, 0, Y - .92 - .06, 0, null, .03); laje(casca, comFuros(arco(2.84, 0, FUNDO + .06), arco(2.74, 0, FUNDO - .04)), .5, escuro, 0, y - .62, 0, null, .01);
  // Lado direito do teto: os dois botões e as grades de respiro
  [["OPEN", -1.5, "abre"], ["POWER", 1.5, "liga"]].forEach(([n, x, peca], i) => { const a = 3.45 + x * .56; laje(casca, redondo(1.3, .62, .3, a, 2.3), .12, i ? plastico("#a8897a", .36, .06) : escuro, 0, y - .01, 0, peca, .045, 4); sai(letreiro(casca, n, .15, LETRA, a, y + .012, 1.72, { peso: 700, espaco: 1 })); }); botao(casca, .06, .03, luz("#ff4a38", 1.2), 4.9, y - .5, F - .01, null, .006); sai(repetir(casca, gCaixa(2.5, .02, .07, .008), vao, Array.from({ length: 11 }, (_, i) => [3.5, y + .012, -2.9 + i * .26])));
  const zf = F + .006; sai(letreiro(casca, "R·E·A·L", .24, LETRA, .6, .98, zf, { de: "frente", peso: 800, espaco: 4 })); sai(letreiro(casca, "3DO INTERACTIVE MULTIPLAYER", .11, LETRA, .6, .72, zf, { de: "frente", peso: 700, espaco: 1 })); sai(letreiro(casca, "FZ-10", .13, LETRA, 3.4, .84, zf, { de: "frente", peso: 700, espaco: 1 })); [-1, 1].forEach((l) => sai(repetir(casca, gCaixa(.02, .07, 1.9, .006), vao, [0, 1, 2].map((i) => [l * (W / 2 + .004), .36 + i * .22, -1.4])))); caixa(casca, .04, .5, 1.4, escuro, W / 2, .3, 1.4, null, .01);
  // Moldura da entrada do controle, na metade de baixo
  frontal(base, redondo(1.74, .9, .08), .03, escuro, PX, .64, F - .07, null, .008);
  const cd = camada(Y + .04, 6.9, { nome: "CD" }); k.disco(cd, 2.14, rotulo(), CX, 0, CZ);
  // A tampa levanta por trás. Por dentro dela fica o peso que prende o disco
  const tampa = camada(H - .12, 7.2, { nome: "Tampa do CD", mover: (v) => [0, 0, -FUNDO, -1.1 * suave(.1, .7, v)] }); laje(tampa, arco(2.7, FUNDO), .2, claro, 0, 0, FUNDO * 0, null, .07, 5); laje(tampa, comFuros(circulo(2.24, CX, CZ + FUNDO), circulo(2.18, CX, CZ + FUNDO)), .02, escuro, 0, .195, 0, null, .004);
  sai(letreiro(tampa, "Panasonic", .56, "#1f2123", CX, .206, CZ + FUNDO - .5, { peso: 800 })); sai(letreiro(tampa, "R·E·A·L", .3, LETRA, CX, .206, CZ + FUNDO + .24, { peso: 800, espaco: 4 })); sai(letreiro(tampa, "COMPACT DISC", .13, LETRA, CX, .206, CZ + FUNDO + 1.5, { peso: 700, espaco: 2 }));
  tubo(tampa, .62, .14, escuro, CX, -.13, CZ + FUNDO, "peso", .56, .03); tubo(tampa, .4, .1, metal("#d3d7dc", .2), CX, -.2, CZ + FUNDO, "peso", .38, .03); caixa(tampa, .16, .3, .16, escuro, CX + 2.3, -.28, CZ + FUNDO - 1.3, null, .03);
  return { saida: [tomada[0], .34 + tomada[1], -F - .1], porta: [PX, .66, F + .06], piso: [W, D], inteiro: true, largo: 15.4, alto: 6.4, abre: 14.4, centro: 1.2, sobe: 3.9 };
}

export default {
  ...original,
  montar,
  controle: panasonic10,
  sobre: "Um ano depois, a Panasonic refez o 3DO: mais baixo, mais leve e 300 dólares mais barato. A gaveta com motor saiu, e o CD passou a entrar por cima.",
  ficha: [["Lançamento", "1994"], ["Preço", "399 dólares"], ...original.ficha.slice(2, 4), ["Mudou", "CD por cima e controle menor, sem saída de fone"]],
  dentro: ["De cima para baixo: a tampa, o CD, a carcaça, o leitor, a fonte, a placa-mãe e a base.", "Sem gaveta, sobram menos peças que se mexem. O ponto fraco virou o trilho, por onde a lente anda."],
  defeitos: [
    { titulo: "O CD gira, mas o jogo não abre", nome: "Trilho do leitor", falha: "Secou", peca: "trilho", tela: "aviso", aviso: ["ERRO NO DISCO"], texto: "A lente anda por este trilho para ler o CD inteiro. Com a graxa seca, ela emperra no caminho e não acha o jogo.", conserto: "Limpe a graxa velha e passe um pouco de graxa nova, bem fina. Muitos aparelhos dados como mortos voltam só com isso." },
    { titulo: "Fechei a tampa e nada acontece", nome: "Chave da tampa", falha: "Contato sujo", peca: "chave", tela: "aviso", aviso: ["FECHE A TAMPA"], texto: "Uma chavinha avisa que a tampa fechou. Se ela falha, o console acha que está aberto e nem gira o disco.", conserto: "Limpe com limpa-contatos e veja se o pino da tampa chega até ela." },
    { titulo: "O console não liga", nome: "Capacitores da fonte", falha: "Secaram", peca: "filtro", tela: "apagado", texto: "A fonte é mais compacta, e por isso esquenta mais. O calor seca estas pecinhas antes das outras.", conserto: "Troque todas pelo mesmo valor. A fonte guarda carga mesmo fora da tomada: deixe para quem tem prática." },
    { titulo: "Não guarda mais os jogos salvos", nome: "Pilha da memória", falha: "Acabou", peca: "pilha", tela: "aviso", aviso: ["MEMÓRIA VAZIA"], texto: "A memória dos jogos salvos só funciona com esta pilha de moeda. Sem ela, o que você salvou some ao desligar.", conserto: "Troque a pilha por uma nova, do mesmo tipo, e confira o lado do positivo." },
    { titulo: "O CD faz barulho e raspa", nome: "Peso da tampa", falha: "Saiu do lugar", peca: "peso", tela: "parado", texto: "Embaixo da tampa há uma peça redonda que prende o CD no eixo. Torta, ela deixa o disco balançar.", conserto: "Veja se ela gira solta e se está no meio. Quase sempre basta encaixar de novo." },
    { titulo: "O controle falha quando mexo no fio", nome: "Entrada do controle", falha: "Mau contato", peca: "controle", tela: "controle", texto: "O plugue é fundo e pesado. Cada puxão no fio força os pinos e a solda que segura a entrada.", conserto: "Limpe os pinos com álcool. Se o defeito continuar, refaça a solda da entrada na placa." },
  ],
};
