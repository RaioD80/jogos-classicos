// PSP go, de 2009: a tela desliza para cima e mostra os botões. Não tem disco: os jogos vinham pela internet.
import { redondo, circulo, comFuros } from "../pecas.js";
import { portateis, etiquetaTecnica, apoiado, tintas } from "../pecas-portateis.js";
import { setas, disquinho, acoes } from "../pecas-sony.js";
import original from "./psp.js";

const LARG = 5.82, MEIA = 3.14, ALTO = .76, SAI = 1.52, PROF = MEIA + SAI, W = LARG / 2, H = MEIA / 2, BZ = SAI / 2, TZ = -SAI / 2; // 12,8 x 6,9 x 1,65 cm fechado. SAI: quanto a tela desliza. BZ e TZ: centro da base e da tela
const forma = (f, z) => redondo(LARG - f * 2, MEIA - f * 2, 1.16 - f, 0, z), DX = -2.06, DZ = 1.5, NX = -1.08, NZ = 1.74, AX = 2.04, AZ = 1.48, P = .34, T = .84; // direcional, disquinho e botões
const FORA = ["frente", "tela", "trilho", "fita", "botoes", "borrachas"];

function montar(kit, _, telaPropria) {
  const k = portateis(kit), { camada, repetir, caixa, tubo, laje, letreiro, placa, parafusos, plastico, liso, metal, luz, gCaixa, gTubo, plano, visor, rolo, bateria, falante, borrachas } = k, tinta = tintas(k);
  const branco = tinta("brilho:#dcdcd8"), fosco = plastico("#d3d4d2", .5, .04), prata = tinta("metal:#c3c8ce"), tecla = tinta("brilho:#cfd1d1"), aco = metal("#c3c7cd", .3), escuro = plastico("#1b1c20", .6), vao = liso("#050506", .95), dourado = metal("#e0b14a", .26), letra = "#5b6069", dois = [-1, 1], de = (m, peca) => { m.userData.peca = peca; return m; };
  const { pose, pisoEmPe } = apoiado(kit, LARG, PROF, ALTO * .6, { para: [.7, -.8], aba: .2, w: 3.3 });

  const tras = camada(0, -3, { nome: "Tampa de trás" }); laje(tras, forma(0, BZ), .07, branco, 0, 0, 0, null, .035, 3); laje(tras, comFuros(forma(0, BZ), forma(.09, BZ)), .2, branco, 0, .03, 0, null, .03, 3); plano(tras, 1.7, .7, etiquetaTecnica(510, 210, ["PSP-N1000", "DC 5V  1,5A", "MADE FOR PLAY"], { fundo: "#c9cbca", tinta: "#4a4d55", barras: false }), 0, .075, BZ + .3); parafusos(tras, [[-2.3, BZ - .9], [2.3, BZ - .9], [-2.3, BZ + .9], [2.3, BZ + .9]], .07);
  const bat = camada(.06, -1.9, { nome: "Bateria" }), B = "bateria"; bateria(bat, 2.5, .12, 1.56, .5, 0, BZ - .5, B, etiquetaTecnica(500, 312, ["LIP1412", "3,7V  930 mAh", "LI-ION"], { fundo: "#d9dbe0", tinta: "#3a3d46", barras: false }), { cor: "#c9ccd2" }); k.cabo(bat, [[-.75, .06, BZ - .9], [-1.1, .07, BZ - .96], [-1.4, .06, BZ - .8]], .03, plastico("#c9302a", .5), B); k.cabo(bat, [[-.75, .06, BZ - .78], [-1.06, .07, BZ - .82], [-1.4, .06, BZ - .7]], .03, plastico("#1b1b1f", .5), B); caixa(bat, .2, .1, .3, plastico("#f4f4f0", .5), -1.48, .01, BZ - .75, B, .02);

  // A placa pequena: os jogos moram em um chip, e o cartão é o menor que a Sony fez
  const nivel = camada(.1, -.5, { nome: "Placa-mãe" }), y = .07; nivel.scale.y = .78; const p = placa(nivel, LARG - 1.1, MEIA - .5, 0, BZ, { semente: 37, verde: "#1c5a7c", claro: "#2a7ba6" }); p.chip("CPU", "333 MHz", .8, .8, .2, BZ - .7, null, 4); p.chip("RAM", "64 MB", .6, .5, 1.1, BZ - .82, null, 4); p.chip("16 GB", "JOGOS", .8, .66, 1.9, BZ - .36, "memoria", 4); p.chip("SOM", "", .4, .4, .5, BZ + .24, null, 4);
  { const [x, z] = [-.72, BZ - .78]; caixa(nivel, .8, .04, .6, plastico("#2f6fae", .5), x, y, z, null, .01); caixa(nivel, .62, .08, .46, aco, x - .04, y + .03, z, null, .02); letreiro(nivel, "BLUETOOTH", .085, "#4a4f5a", x - .04, y + .114, z, { peso: 800 }); p.usar(x, z, .9, .7); }
  { const [x, z] = [-1.86, BZ - .5], C = "cartao"; caixa(nivel, .74, .04, .86, aco, x, y, z, C, .02); dois.forEach((l) => caixa(nivel, .05, .1, .86, aco, x + l * .34, y, z, C, .015)); caixa(nivel, .54, .05, .66, plastico("#1b1c22", .4), x, y + .045, z - .12, C, .02); letreiro(nivel, "M2", .2, "#f0f1f4", x, y + .1, z - .1, { peso: 900 }).userData.peca = C; repetir(nivel, gCaixa(.03, .02, .1, .004), dourado, [0, 1, 2, 3, 4, 5].map((i) => [x + (i - 2.5) * .08, y + .07, z + .32]), C); p.usar(x, z, .9, 1); }
  caixa(nivel, 1.06, .14, .3, escuro, .5, .02, BZ + H - .42, "tomada", .03); caixa(nivel, .86, .07, .05, vao, .5, .05, BZ + H - .28, "tomada", .01); repetir(nivel, gCaixa(.03, .02, .06, .004), dourado, Array.from({ length: 11 }, (_, i) => [.5 + (i - 5) * .07, .08, BZ + H - .26]), "tomada"); p.usar(.5, BZ + H - .5, 1.3, .6);
  { const N = "alavanca"; laje(nivel, redondo(.56, .56, .1, NX, NZ), .07, escuro, 0, y, 0, N, .02); tubo(nivel, .21, .04, aco, NX, y + .07, NZ, N, .2, .01); tubo(nivel, .07, .05, plastico("#eef0f2", .45), NX, y + .1, NZ, N, .06, .01); p.usar(NX, NZ, .7, .7); }
  [[DX, DZ, .29], [AX, AZ, P]].forEach(([x, z, r]) => { [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([a, b]) => { tubo(nivel, .13, .025, dourado, x + a * r, y, z + b * r); tubo(nivel, .1, .03, aco, x + a * r, y + .02, z + b * r, null, .07, .01); }); p.usar(x, z, 1.1, 1.1); }); dois.forEach((l) => falante(nivel, l * 2.5, .02, BZ - .96, .17, null)); p.espalhar(16);
  const bor = camada(.24, .6, { nome: "Borrachas dos botões" }); [[DX, DZ, .29, .12], [AX, AZ, P, .13]].forEach(([x, z, r, q], i) => borrachas(bor, redondo(.96, .96, .28, x, z), [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([a, b]) => [x + a * r, z + b * r, q]), i ? "borrachas" : null));

  // A metade de baixo: direcional, disquinho, botões e, atrás, os dois gatilhos
  const Q = "botoes", meio = camada(.2, 1.7, { nome: "Frente dos botões" }), Y = .24; laje(meio, comFuros(forma(0, BZ), circulo(.27 * T + .05, NX, NZ)), Y, branco, 0, 0, 0, Q, .06, 4); laje(meio, comFuros(forma(-.012, BZ), forma(.1, BZ)), .07, prata, 0, -.05, 0, Q, .02, 3); setas(k, meio, DX, DZ, Y, T, tecla, letra, Q); disquinho(k, meio, NX, NZ, Y - .03, T, "#8d9199", "#b9bdc4", Q); acoes(k, meio, AX, AZ, Y, P, .165, tecla, letra, Q);
  [["SELECT", .36], ["START", .86]].forEach(([n, x]) => { laje(meio, redondo(.36, .13, .06, x, 2.02), .05, tecla, 0, Y - .01, 0, Q, .018, 3); de(letreiro(meio, n, .066, letra, x, Y + .004, 1.88, { peso: 700 }), Q); }); dois.forEach((l) => laje(meio, redondo(1.5, .3, .12, l * 1.66, BZ - H + .02), .18, tecla, 0, .03, 0, Q, .05, 3));
  // O trilho de metal, com a fita que leva a imagem para a tela
  const tri = camada(.46, 2.6, { nome: "Trilho e fita da tela" }), R = "trilho"; laje(tri, comFuros(redondo(4.5, 1.8, .2, 0, -.2), redondo(2.1, .7, .2, 0, -.2)), .04, aco, 0, 0, 0, R, .012); dois.forEach((l) => { caixa(tri, .16, .07, 2.5, metal("#dfe3e8", .18), l * 2.02, .03, -.52, R, .02); caixa(tri, .26, .08, .5, escuro, l * 2.02, .05, .46, R, .03); }); k.cabo(tri, [[-1.5, .07, .36], [-.9, .08, .56], [0, .08, .6], [.9, .08, .56], [1.5, .07, .36]], .035, metal("#b9bec6", .24), R);
  const F = "fita", cobre = plastico("#c98a3e", .4); caixa(tri, .74, .018, 1.1, cobre, .1, .05, .14, F, .005); caixa(tri, .74, .018, .9, cobre, .1, .1, -.3, F, .005); rolo(tri, .034, .74, cobre, .1, .084, .69, false, F); caixa(tri, .8, .05, .14, plastico("#2a2b31", .5), .1, .09, -.76, F, .01); [-.24, -.12, 0, .12, .24].forEach((d) => caixa(tri, .025, .005, .86, metal("#f0c069", .3), .1 + d, .119, -.3, F, .001));

  const tela = camada(.56, 3.5, { nome: "Tela" }), V = "tela"; caixa(tela, 4.06, .05, 2.42, aco, 0, 0, TZ, null, .02); caixa(tela, 3.96, .03, 2.3, liso("#0c0d11", .12), 0, .045, TZ, V, .01); visor(tela, 3.83, 2.155, telaPropria(), 0, .08, TZ, V); caixa(tela, .6, .02, .34, cobre, .1, .01, TZ + 1.34, null, .005);
  const Z = "frente", ar = camada(.5, 4.6, { nome: "Frente da tela" }), A = ALTO - .5, janela = (f = 0) => redondo(3.85 + f, 2.175 + f, .05, 0, TZ); laje(ar, comFuros(forma(0, TZ), janela()), A, branco, 0, 0, 0, Z, .07, 5); laje(ar, comFuros(forma(-.012, TZ), forma(.1, TZ)), .07, prata, 0, -.05, 0, Z, .02, 3); laje(ar, comFuros(janela(.16), janela(-.05)), .09, plastico("#1c1c20", .5), 0, A - .1, 0, Z, .01);
  de(letreiro(ar, "SONY", .15, "#6a6f79", -2.38, A + .004, TZ - .72, { peso: 900 }), Z); de(letreiro(ar, "PSP", .13, "#8a8f99", 2.4, A + .004, TZ + .9, { peso: 400, espaco: 4 }), Z); tubo(ar, .15, .05, tecla, -2.42, A - .015, TZ + .74, Z, .15, .02); de(letreiro(ar, "PS", .11, letra, -2.42, A + .038, TZ + .74, { peso: 900 }), Z); [["#3dff8a", -.2], ["#3a8bff", .02]].forEach(([c, z]) => caixa(ar, .04, .012, .09, luz(c, 1.3), 2.62, A - .001, TZ + z, Z, .003)); caixa(ar, .5, .06, .05, tecla, -1.5, A * .5, TZ - H + .01, Z, .02); caixa(ar, .5, .06, .05, tecla, -.8, A * .5, TZ - H + .01, Z, .02);

  return { semTv: true, saida: [0, .5, 0], piso: [LARG, PROF], pisoEmPe, pose, largo: LARG + 4, alto: 6.4, abre: 5.8, centro: 2.7, sobe: -.6 };
}

const direcional = original.defeitos[1];

export default {
  ...original, montar,
  sobre: "Em 2009, a Sony apostou em um PSP sem disco: os jogos vinham só pela internet. A tela desliza e esconde os botões, e ele cabe na palma da mão. Quem já tinha uma estante de UMDs ficou de fora.",
  ficha: [["Lançamento", "2009"], ["Tela", "3,8 polegadas, que desliza"], ["Jogo", "Só por download, em 16 GB de memória"], ["Mudou", "Sem disco, com Bluetooth e quase metade do peso do primeiro"]],
  dentro: ["São duas metades. A de baixo tem a placa, a bateria e os botões. A de cima é só a tela.", "Uma fita fina passa pelo trilho e dobra toda vez que a tela desliza. É ela que leva a imagem."],
  defeitos: [
    { titulo: "A bateria não sai", nome: "Bateria", falha: "Fechada por dentro", peca: "bateria", tira: [...FORA, "memoria", "cartao", "tomada", "alavanca", "placa"], tela: "fraco", texto: "Nos outros PSPs, a bateria troca em segundos. Aqui a Sony fechou tudo e disse que não era para o dono mexer. Com os anos, ela esvazia até parada.", conserto: "É mais fácil do que parece: poucos parafusos, a tampa de trás e um conector pequeno. A peça nova é barata." },
    { titulo: "A tela apaga ao deslizar", nome: "Fita da tela", falha: "Cansou de tanto dobrar", peca: "fita", tira: ["frente", "tela"], tela: "piscando", texto: "Cada vez que a tela sobe ou desce, esta fita dobra. Um dia um dos fios parte, e a imagem falha ou some de vez.", conserto: "A fita é vendida separada. O encaixe não tem travinha: segure firme e puxe reto para não quebrar." },
    { titulo: "Não dá para comprar jogos nele", nome: "Memória dos jogos", falha: "A loja saiu do ar", peca: "memoria", tira: FORA, tela: "aviso", aviso: ["A LOJA FOI", "ENCERRADA"], texto: "Ele não lê disco, e em julho de 2021 a loja dentro do aparelho fechou. Sem jogos já comprados, ele fica sem ter o que rodar.", conserto: "Até julho de 2027, dá para comprar jogos de PSP pela loja do PS Vita e baixar aqui com a mesma conta. Depois disso, só o que já é seu." },
    { ...direcional, tira: FORA },
    { titulo: "O cartão antigo não entra", nome: "Encaixe do cartão M2", falha: "É de outro tamanho", peca: "cartao", tira: FORA, tela: "aviso", aviso: ["CARTÃO NÃO", "ENCONTRADO"], texto: "Os outros PSPs usam o Memory Stick comum. O go usa o M2, do tamanho de uma unha, que era o cartão dos celulares da Sony.", conserto: "Procure um M2 de até 32 GB. Se ele não aparece no menu, limpe a parte dourada com um pano seco e empurre até o clique." },
    { titulo: "O carregador antigo não serve", nome: "Entrada do cabo", falha: "O encaixe é só dele", peca: "tomada", tira: FORA, tela: "apagado", texto: "O buraquinho amarelo sumiu. O go carrega por um encaixe largo, com um cabo próprio, que se perde fácil e quase não se acha mais.", conserto: "Limpe o encaixe com um pincel seco antes de culpar o cabo. Se só carrega torto, os pinos entortaram." },
  ],
};
