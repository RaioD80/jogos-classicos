// Famicom: o Nintendo de 8 bits do Japão, branco e vinho, com os dois controles presos por fio.
import { Group, redondo, comFuros, rotulo } from "../pecas.js";
import { cruz } from "../controles.js";
import comodo from "../comodos/nes.js";

const LARG = 5.7, PROF = 8.3, F = PROF / 2, VINHO = "#86182a", OURO = "#d9b878", ZC = -1.35; // ZC: fenda do cartucho

/** Controle deitado. dois: o segundo, com microfone no lugar do Select e do Start. */
function manete(k, g, dois = false) {
  const vinho = k.plastico(VINHO, .42), placa = k.prateado(OURO, .38), preto = k.plastico("#19181c", .42), n = dois ? "II" : "I", B = dois ? "botao" : null;
  k.laje(g, redondo(7.2, 3, .32), .98, vinho, 0, 0, 0, null, .12, 4); k.laje(g, redondo(6.72, 2.52, .16), .04, placa, 0, .97, 0, null, .012);
  k.laje(g, comFuros(redondo(1.8, 1.8, .2, -2.3, .12), redondo(1.68, 1.68, .16, -2.3, .12)), .014, vinho, 0, 1.005, 0, null, 0); cruz(k, g, preto, -2.3, .98, .12, 1.4);
  if (dois) { k.laje(g, redondo(1.5, .72, .1, -.2, .1), .02, vinho, 0, 1.005, 0, null, .005); k.repetir(g, k.gCaixa(.06, .012, .5, .004), k.liso("#1d0509", .9), Array.from({ length: 9 }, (_, i) => [-.68 + i * .12, 1.026, .1])); k.letreiro(g, "MICROFONE", .2, VINHO, -.2, 1.012, .74, { peso: 800 }); }
  else { [-.66, .3].forEach((x) => k.caixa(g, .7, .12, .24, k.borracha("#232226"), x, .98, .42, null, .06)); k.letreiro(g, "SELECT   START", .19, VINHO, -.18, 1.012, -.02, { peso: 800 }); }
  [[1.6, "B"], [2.75, "A"]].forEach(([x, l]) => { k.laje(g, redondo(1.02, 1.02, .14, x, .34), .02, vinho, 0, 1.005, 0, null, .006); k.tubo(g, .39, .2, preto, x, .99, .34, B, .39, .08); k.letreiro(g, l, .24, VINHO, x + .02, 1.012, 1.05, { peso: 800 }); });
  k.letreiro(g, "Nintendo", .4, VINHO, 1.72, 1.012, -.68, { peso: 800, italico: true }); k.letreiro(g, n, .4, VINHO, 3.02, 1.012, -.68, { peso: 800 });
}

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, perfil, cabo, letreiro, adesivo, encaixe, placa, parafusos, plastico, liso, metal, ouro, borracha, gCaixa, gTubo } = kit;
  const creme = plastico("#ece6d8", .5), vinho = plastico(VINHO, .46), fundo = plastico("#6d1220", .5), vao = liso("#0a0809", .95), OUROT = "#e6c98c";

  // Base vinho, com a entrada dos acessórios na frente
  const base = camada(0, -2.7, { nome: "Base" }); laje(base, redondo(LARG, PROF, .34), .2, vinho, 0, .08, 0, null, .07, 3); laje(base, comFuros(redondo(LARG, PROF, .34), redondo(LARG - .34, PROF - .34, .2)), .72, vinho, 0, .14, 0, null, .03); repetir(base, gTubo(.3, .1), borracha("#1b1b1e"), [[-2.1, -3.4], [2.1, -3.4], [-2.1, 3.4], [2.1, 3.4]].map(([x, z]) => [x, 0, z])); repetir(base, gTubo(.14, .3), vinho, [[-2.3, -3.6], [2.3, -3.6], [-2.3, 3.6], [2.3, 3.6]].map(([x, z]) => [x, .26, z]));
  caixa(base, 2.1, .46, .06, fundo, 1.2, .26, F - .01, null, .05); caixa(base, 1.7, .22, .03, vao, 1.2, .38, F + .02, null, .03); letreiro(base, "Nintendo", .34, OUROT, -1.5, .5, F + .006, { de: "frente", peso: 800, italico: true });

  // Placa-mãe na frente e, atrás, a placa da energia e da antena
  const nivel = camada(.36, -.9, { nome: "Placa-mãe" }), p = placa(nivel, 5.1, 5.6, 0, 1, { semente: 83, verde: "#2c6a38", claro: "#3f8a4e" }); encaixe(nivel, 4.3, 0, ZC, "encaixe", { alto: .82 }); p.usar(0, ZC, 4.6, 1);
  p.chip("CPU", "RP2A03", 2, .56, -1.3, .1, "cpu"); p.chip("PPU", "RP2C02", 2, .56, 1.2, .1); p.chip("RAM", "2K x 8", 1.2, .52, -1.5, 1.2); p.chip("RAM", "2K x 8", 1.2, .52, .4, 1.2); p.chip("74LS373", "", .95, .4, 1.75, 1.2); p.chip("40H368", "", .85, .36, -1.75, 2.1); p.chip("40H368", "", .85, .36, -.6, 2.1); caixa(nivel, .6, .26, .22, metal("#dfe2e6", .2), .6, .07, 2.1, null, .1); p.usar(.6, 2.1, .8, .5);
  // Tomadas internas dos dois controles, com os fios coloridos
  [[-1.7, 1], [1.7, 2]].forEach(([x, n]) => { const P = n > 1 ? "fio" : null; caixa(nivel, 1.1, .34, .34, plastico("#efeadd", .5), x, .07, 3.2, P, .03); ["#d8302a", "#e8c23a", "#2f7de0", "#f2efe6", "#1f9a4a"].forEach((c, i) => cabo(nivel, [[x - .36 + i * .18, .3, 3.2], [x - .3 + i * .16, .7, 3.1], [x * 1.2 + i * .06, .55, 2.6], [Math.sign(x) * (2.34 + i * .03), .5, 1.6], [Math.sign(x) * 2.42, .5 + i * .02, -.4], [Math.sign(x) * 2.44, .5, -3]], .035, plastico(c, .5), P)); p.usar(x, 3.2, 1.3, .6); letreiro(nivel, "P" + n, .2, "#e4eadf", x - .8, .078, 3.5); }); p.espalhar(46);
  const q = placa(nivel, 5.1, 1.7, 0, -2.85, { semente: 38, verde: "#7a5a2c", claro: "#94713c" }), A = "antena", R = "regulador"; q.regulador(-1.6, -2.5, R); laje(nivel, redondo(1.1, .06, .02, -1.6, -2.78), .62, metal("#c4c8ce", .3), 0, .1, 0, R, .01); q.capacitor(-.7, -2.7, .22, .52, R); q.capacitor(-.2, -2.7, .17, .4, R); q.usar(-1.6, -2.6, 1.3, .8);
  caixa(nivel, 1.7, .62, 1, metal("#cfd3d8", .3), 1.4, .07, -2.9, A, .04); [[1, -2.7], [1.8, -2.7]].forEach(([x, z]) => tubo(nivel, .11, .02, vao, x, .69, z, A)); letreiro(nivel, "SAÍDA DE ANTENA", .15, "#40444c", 1.4, .695, -3.1, { peso: 800 }).userData.peca = A; q.usar(1.4, -2.9, 1.9, 1.2); [[-1.9, R], [2, A], [.2, null]].forEach(([x, P]) => tubo(nivel, .16, .4, P ? metal("#d9dde2", .25) : vao, x, .3, -3.6, P).rotation.x = -Math.PI / 2); q.espalhar(12);

  // Tampa branca: alta atrás, baixa na frente, com um vão de cada lado para os controles
  const tampa = camada(.82, 4.7, { nome: "Tampa" }), T = 1.3, corpo = [[-F, 0], [F, 0], [F, .3], [F - .24, .52], [1.15, .82], [.75, T], [-F + .22, T], [-F, T - .24]]; perfil(tampa, corpo, 4.2, creme, 0, 0, 0, null, .07);
  [-1, 1].forEach((l) => { perfil(tampa, [[2.5, 0], [F, 0], [F, .3], [F - .24, .52], [2.5, .66]], .78, creme, l * 2.46, 0, 0, null, .05); perfil(tampa, [[-F, 0], [-2.55, 0], [-2.55, T], [-F + .22, T], [-F, T - .24]], .78, creme, l * 2.46, 0, 0, null, .05); caixa(tampa, .74, .12, 5, fundo, l * 2.46, 0, 0, null, .02); });
  // Fenda do cartucho com a portinha vinho, chaves e placa do nome
  laje(tampa, comFuros(redondo(4.02, 1.2, .12, 0, ZC), redondo(3.86, .82, .05, 0, ZC)), .05, vinho, 0, T - .01, 0, null, .015); caixa(tampa, 3.86, .02, .82, vao, 0, T - .015, ZC, null, .005); caixa(tampa, 3.8, .04, .3, fundo, 0, T, ZC - .26, null, .01).rotation.x = -.3;
  laje(tampa, redondo(3.7, .86, .06, 0, .06), .025, vinho, 0, T, 0, null, .008); letreiro(tampa, "FAMILY COMPUTER", .34, OUROT, 0, T + .024, .02, { peso: 800, espaco: 1 }); letreiro(tampa, "Nintendo", .2, OUROT, 0, T + .024, .32, { peso: 700, italico: true });
  const deque = new Group(); deque.position.set(0, .755, 1.98); deque.rotation.x = .1; tampa.add(deque); [[-1.42, "POWER"], [1.42, "RESET"]].forEach(([x, nome], i) => { caixa(deque, 1.02, .02, .74, vao, x, -.01, -.08, null, .005); caixa(deque, i ? .82 : .46, .18, i ? .54 : .6, vinho, x + (i ? 0 : -.2), 0, -.08, null, .05); letreiro(deque, nome, .2, VINHO, x, .012, .5, { peso: 800 }); });
  caixa(deque, 1.42, .02, .96, vao, 0, -.01, -.02, null, .005); caixa(deque, 1.3, .16, .56, creme, 0, 0, -.16, null, .06); repetir(deque, gCaixa(1, .03, .05, .01), plastico("#cfc8b8", .5), [-.12, 0, .12].map((d) => [0, .15, -.16 + d])); letreiro(deque, "EJECT", .2, VINHO, 0, .012, .66, { peso: 800 });
  // Segundo controle, guardado em pé no lado direito, com a frente dourada para fora
  const dois = new Group(); dois.rotation.set(Math.PI / 2, 0, -Math.PI / 2); dois.position.set(2.17, 1.06, 0); dois.scale.setScalar(.64); tampa.add(dois); manete(kit, dois, true); cabo(tampa, [[2.5, .7, -2.3], [2.5, .8, -2.7], [2.5, .7, -3.2]], .08, plastico("#26242a", .6));

  // Cartucho pequeno, amarelo
  const cart = camada(1.5, 6.4, { nome: "Cartucho" }); caixa(cart, 4.05, 2.6, .64, plastico("#efa51f", .42), 0, 0, ZC, null, .09); caixa(cart, 2.5, .3, .7, plastico("#d98f12", .45), 0, 2.2, ZC, null, .05); adesivo(cart, 3.5, 1.5, .02, rotulo(1050, 450, "blocos", 1.1, { titulo: "SUPER MARIO BROS.", fundo: "#1c3f94", cor: "#ffffff", faixa: .22 }), 0, .56, ZC + .325);

  return { saida: [1.4, 1, -F], porta: [2.62, .9, -F + .5], piso: [LARG, PROF], largo: 12, alto: 7.4, abre: 9.2, centro: 1.5, sobe: 1.9, escala: 1.08 };
}

export default {
  comodo,
  controle: (k, g) => manete(k, g),
  montar,
  cena: "blocos",
  sobre: "É o console que veio antes do NES: saiu no Japão em 1983, branco e vinho, com os controles presos por fio. O segundo controle tem até um microfone.",
  ficha: [["Lançamento", "1983, no Japão"], ["Processador", "Ricoh 2A03, 1,79 MHz"], ["Memória", "2 KB, mais 2 KB de vídeo"], ["Jogo", "Cartucho de 60 contatos"], ["Mudou", "Comparado ao NES: cartuchos pequenos e coloridos, entrada por cima e controles que não saem do console"]],
  dentro: [
    "De cima para baixo: o cartucho, a tampa branca com a alavanca de ejetar, a placa-mãe com a plaquinha da energia atrás e a base.",
    "Quando não estão em uso, os controles ficam guardados em pé, um de cada lado. Os fios deles entram no console e se ligam direto na placa.",
  ],
  defeitos: [
    { titulo: "Aparecem blocos no lugar do jogo", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "blocos",
      texto: "O cartucho entra por cima, e a poeira também. Com os 60 contatos sujos, o console lê dados errados e a imagem se embaralha.",
      conserto: "Limpe os contatos do cartucho e do encaixe com álcool isopropílico. Deixe a portinha fechada quando não estiver jogando." },
    { titulo: "O controle para de responder", nome: "Fio do controle", falha: "Partido por dentro", peca: "fio", tela: "controle",
      texto: "O controle não pode ser trocado por outro na hora, porque é preso no console. O fio dobra sempre no mesmo ponto e arrebenta por dentro.",
      conserto: "Com o console aberto, o fio sai da placa por um conector, sem solda. Dá para trocar só ele e continuar com o controle original." },
    { titulo: "O botão afunda e não volta", nome: "Botões do controle", falha: "Borracha presa", peca: "botao", tela: "parado",
      texto: "Os primeiros controles tinham botões quadrados de borracha, que afundavam e ficavam presos. A Nintendo trocou pelos redondos, que são os daqui.",
      conserto: "Nos redondos, limpe por baixo do botão e a borracha de contato. Um console com os quadrados é peça de colecionador: conserte sem trocar." },
    { titulo: "Trava no meio do jogo", nome: "Chip principal", falha: "Defeito dos primeiros lotes", peca: "cpu", tela: "parado",
      texto: "Os primeiros consoles saíram com um chip ruim e travavam. A Nintendo recolheu todos e relançou o Famicom com uma placa nova.",
      conserto: "Limpe o encaixe antes, porque sujeira também trava. Se o chip for o culpado, só trocando por um de outra placa." },
    { titulo: "A TV só mostra chuvisco", nome: "Saída de antena", falha: "Canal que a TV não tem", peca: "antena", tela: "semsinal",
      texto: "Ele só tem saída de antena, nos canais do Japão. As TVs de outros países procuram em outra faixa e não acham o jogo.",
      conserto: "Procure os canais 95 e 96 no modo de TV a cabo. Em TV nova, a saída é instalar um circuito de vídeo AV por dentro." },
    { titulo: "Não liga", nome: "Regulador de energia", falha: "Queimou", peca: "regulador", tela: "apagado",
      texto: "O regulador recebe 10 volts da fonte e entrega 5 para os chips. Uma fonte errada, até a do NES, queima esta peça ou o que vem depois.",
      conserto: "Use só fonte de 10 volts com o negativo no centro. O regulador é um 7805, barato e fácil de achar." },
  ],
};
