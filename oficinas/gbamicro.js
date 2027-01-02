// Game Boy Micro, de 2005: o menor de todos, com a frente que se troca.
import { redondo, circulo, comFuros, rotulo } from "../pecas.js";
import { portateis, etiquetaTecnica, apoiado, suave } from "../pecas-portateis.js";
import { cruz } from "../controles.js";
import original from "./gba.js";

const LARG = 4.59, PROF = 2.27, ALTO = .8, F = PROF / 2, W = LARG / 2; // 10,1 x 5 x 1,7 cm
const CX = -1.64, AX = 1.54; // direcional e botões A e B

function montar(kit, _, telaPropria) {
  const k = portateis(kit), { camada, repetir, caixa, tubo, laje, letreiro, placa, parafusos, plastico, prateado, liso, metal, luz, gCaixa, gTubo, plano, visor, deitar, grupo, bateria, falante, trilhas, borrachas } = k;
  const casca = prateado("#aab0ba", .3), claro = plastico("#d9dce2", .34, .03), fosco = plastico("#17171a", .7), vao = liso("#050506", .95), Q = "frente", contorno = (f = 0) => redondo(LARG - f * 2, PROF - f * 2, .42 - f), rosto = (f = 0) => redondo(LARG - .3 - f * 2, PROF - .12 - f * 2, .34 - f), janela = redondo(2.02, 1.36, .05, 0, -.1), dela = (m) => { m.userData.peca = "placa"; return m; }, deles = (m) => { dela(m).userData.fio = true; return m; };
  const { pose, pisoEmPe } = apoiado(kit, LARG, PROF, ALTO, { para: [.6, -1], aba: .13 });

  const tras = camada(0, -2.9, { nome: "Tampa traseira" }); laje(tras, contorno(0), .08, casca, 0, 0, 0, null, .04, 3); laje(tras, comFuros(contorno(0), contorno(.09)), ALTO * .4, casca, 0, .04, 0, null, .03, 3); plano(tras, 1.5, .6, etiquetaTecnica(500, 200, ["OXY-001", "DC 5,2V  320mA"], { fundo: "#2a2a30", tinta: "#d9d8df", barras: false }), 0, .085, -.5); parafusos(tras, [[-1.95, -.75], [1.95, -.75], [-1.95, .75], [1.95, .75]], .08);
  const bat = camada(.1, -1.7, { nome: "Bateria" }); bateria(bat, 1.5, .24, 1.2, -1.1, 0, .2, "bateria", etiquetaTecnica(500, 400, ["OXY-003", "3,7V  460 mAh", "LI-ION"], { fundo: "#e7e4da", tinta: "#2a2a30", barras: false }), { cor: "#d8d5cb" }); [["#d3262e", -.16], ["#17171b", 0], ["#e0b14a", .16]].forEach(([c, d]) => k.cabo(bat, [[-.36, .12, .2 + d], [0, .16, .2 + d], [.3, .1, .3 + d * .6]], .032, plastico(c, .5))); caixa(bat, .22, .14, .5, plastico("#f0ede4", .5), .4, .03, .3, null, .02);

  const nivel = camada(ALTO * .2, -.5, { nome: "Placa-mãe" }), p = placa(nivel, LARG - .4, PROF - .36, 0, 0, { semente: 19, verde: "#1f5f8a", claro: "#2f7fae" }), X = "encaixe", C = "carga", V = "chave";
  p.chip("PROCESSADOR", "CPU AGB", .74, .74, -.36, -.3, null, 4); p.chip("RAM", "256 KB", .62, .38, .62, -.42); caixa(nivel, 2.5, .16, .28, plastico("#26272c", .55), 0, .07, .42, X, .03); repetir(nivel, gCaixa(.034, .03, .2, .006), metal("#e0b14a", .26), Array.from({ length: 32 }, (_, i) => [(i - 15.5) * .072, .14, .64]), X); p.usar(0, .5, 2.7, .6);
  trilhas(nivel, [[CX, -.34, .12], [CX, .14, .12], [CX - .24, -.1, .12], [CX + .24, -.1, .12], [AX - .26, .06, .15], [AX + .26, -.2, .15]]); p.usar(CX, -.1, .9, .9); p.usar(AX, -.1, 1, .7); caixa(nivel, .62, .2, .26, fosco, 0, .07, -.84, C, .03); caixa(nivel, .46, .08, .05, metal("#e0b14a", .26), 0, .13, -.98, C, .01); p.usar(0, -.84, .8, .4);
  caixa(nivel, .44, .16, .22, metal("#c3c7cd", .3), 1.5, .07, .8, V, .03); caixa(nivel, .18, .12, .16, fosco, 1.44, .1, .94, V, .03); p.usar(1.5, .8, .6, .4); [-1, 1].forEach((l) => { caixa(nivel, .4, .18, .22, metal("#c3c7cd", .3), l * 1.72, .07, -.76, null, .03); p.usar(l * 1.72, -.76, .5, .3); }); [[.98, -.02, .08, .16], [-.94, -.72, .08, .16], [.9, -.8, .08, .16]].forEach((q) => p.capacitor(...q)); p.espalhar(16);

  const tela = camada(ALTO * .67, .6, { nome: "Tela" }), T = "tela"; caixa(tela, 2.2, .07, 1.58, metal("#c5cad1", .34), 0, 0, -.1, null, .03); caixa(tela, 2.1, .04, 1.44, liso("#17181c", .12), 0, .06, -.1, T, .01); visor(tela, 1.96, 1.307, telaPropria(), 0, .105, -.1, T); caixa(tela, .5, .02, .36, plastico("#c08a3e", .42), .3, .02, .86, null, .005);
  const bor = camada(ALTO * .66, 1.6, { nome: "Borrachas dos botões" }), B = "borrachas"; borrachas(bor, redondo(.92, .92, .24, CX, -.1), [[CX, -.34, .13], [CX, .14, .13], [CX - .24, -.1, .13], [CX + .24, -.1, .13]]); borrachas(grupo(bor, AX, 0, -.07, .46), redondo(1.06, .5, .24), [[-.29, 0, .17], [.29, 0, .17]], B);
  const cart = camada(.12, -1.35, { nome: "Cartucho", mover: (v) => [0, 0, 1.25 * suave(0, .3, v)] }), ZK = F - .72; laje(cart, redondo(2.6, 1.58, .1, 0, ZK), .36, plastico("#5d5a66", .46), 0, 0, 0, null, .05, 3); plano(cart, 2.06, 1.04, rotulo(824, 416, "aria", 4.15, { titulo: "ARIA OF SORROW", fundo: "#1a1238", cor: "#ffd9a0", faixa: .26 }), 0, .366, ZK);

  // O corpo de metal, com os botões presos nele, e a frente brilhante que sai com a unha
  const de = ALTO * .4, corpo = camada(de, 2.6, { nome: "Corpo e botões" }), Y = ALTO - de - .05; laje(corpo, comFuros(contorno(0), janela), Y, casca, 0, 0, 0, Q, .12, 5); [-1, 1].forEach((l) => laje(corpo, redondo(.95, .22, .1, l * 1.42, -F + .06), .26, claro, 0, Y - .32, 0, Q, .06, 4));
  cruz({ ...k, caixa: (a, w, h, d, m, x, y, z, _, q) => caixa(a, w, h, d, m, x, y, z, Q, q), tubo: (a, q, h, m, x, y, z) => tubo(a, q, h, m, x, y, z, Q) }, grupo(corpo), claro, CX, Y + .02, -.1, .74, .12); const ab = grupo(corpo, AX, 0, -.07, .46); [-.29, .29].forEach((x) => tubo(ab, .185, .15, claro, x, Y, 0, Q, .185, .05)); [-.42, .42].forEach((x) => { tubo(corpo, .09, .09, claro, x, Y, .84, Q, .09, .03); tubo(corpo, .05, .012, luz("#58b8ff", 1.5), x, Y + .09, .84, Q); });
  const placaF = camada(ALTO - .045, 4, { nome: "Frente que se troca" }), P = "placa", furos = [janela, circulo(.42, CX, -.1), circulo(.12, -.42, .84), circulo(.12, .42, .84), ...[[-.26, .06], [.26, -.2]].map(([x, z]) => circulo(.215, AX + x, z))]; laje(placaF, comFuros(rosto(0), ...furos), .055, liso("#15161b", .08), 0, 0, 0, P, .02, 3).userData.fio = true; // a seta aponta para o nome, e não para o buraco da tela
  laje(placaF, comFuros(rosto(.05), rosto(.075)), .01, metal("#8d929c", .3), 0, .054, 0, P, 0).userData.fio = true;
  dela(letreiro(placaF, "GAME BOY", .15, "#e6e6ee", -.22, .058, -.93, { peso: 900, italico: true })); deles(letreiro(placaF, "micro", .13, "#9aa0ad", .62, .058, -.925, { peso: 700, italico: true })); [["B", AX - .26, .34], ["A", AX + .26, .08]].forEach(([n, x, z]) => deles(letreiro(placaF, n, .11, "#9aa0ad", x, .058, z, { peso: 800 }))); [["SELECT", -.86], ["START", .82]].forEach(([n, x]) => deles(letreiro(placaF, n, .08, "#9aa0ad", x, .058, .84, { peso: 700 })));

  return { semTv: true, saida: [0, .5, -F], piso: [LARG, PROF], pisoEmPe, pose, largo: 7.4, alto: 4.4, abre: 5.8, centro: 1.2, sobe: .7 };
}

const [, , , , encaixe] = original.defeitos;

export default {
  ...original, montar,
  sobre: "O último da família Game Boy cabe na palma da mão. O corpo é de metal, a tela acende bem forte e a frente sai para trocar por outra. Chegou em 2005, já com o DS nas lojas, e vendeu pouco.",
  ficha: [["Lançamento", "2005"], ["Tela", "De 2 polegadas, com luz por trás"], ["Vendidos", "Cerca de 2,4 milhões"], ["Mudou", "Minúsculo, de metal, com frente que se troca e só para jogos de Advance"]],
  dentro: ["De cima para baixo: a frente que se troca, o corpo com os botões, as borrachas, a tela, a placa-mãe, o cartucho, a bateria e a tampa de trás.", "Tudo foi espremido em menos de dois centímetros de altura. Para caber, a Nintendo tirou a parte que rodava os cartuchos antigos."],
  defeitos: [
    { titulo: "A frente está riscada ou não prende", nome: "Frente que se troca", falha: "Riscada ou trincada", peca: "placa", tela: "manchado", texto: "A frente é uma capa de plástico brilhante que também protege a tela. No bolso, com chaves, ela risca, trinca e perde as travinhas.", conserto: "A vantagem é que sai com a unha. Basta achar outra frente do Micro e encaixar. Não precisa abrir o console." },
    { titulo: "Os cartuchos antigos não entram", nome: "Encaixe do cartucho", falha: "Só aceita jogos de Advance", peca: "encaixe", tira: ["frente", "placa", "tela", "borrachas"], tela: "aviso", aviso: ["SÓ CARTUCHOS", "DE GAME BOY", "ADVANCE"], texto: "É o único da linha Advance que não roda os jogos de Game Boy e de Game Boy Color. Nele, os cartuchos velhos ficaram de fora.", conserto: "Não tem conserto, ele foi feito assim. Para os jogos antigos, use o Advance comum ou o SP." },
    { titulo: "A bateria não segura a carga", nome: "Bateria", falha: "Cansou com os anos", peca: "bateria", tela: "piscando", texto: "A bateria fica presa por dentro e já passou da idade. O console apaga no meio do jogo, mesmo depois de horas na tomada.", conserto: "É preciso abrir a tampa de trás e trocar por uma nova. Bateria estufada empurra a tela: troque logo." },
    { titulo: "O cabo do SP não encaixa", nome: "Conector de carga", falha: "Só aceita o cabo dele", peca: "carga", tira: ["frente", "placa", "tela", "borrachas"], tela: "aviso", aviso: ["SEM CARGA", "CONFIRA", "O CABO"], texto: "O carregador do Micro é só dele. Muita gente força o cabo do SP ou do DS e entorta os contatos.", conserto: "Procure o cabo certo, que ainda se acha pela internet. Contato torto pode ser alinhado com uma pinça fina." },
    { titulo: "Um botão afunda e não volta", nome: "Borrachas dos botões", falha: "Gastas ou grudentas", peca: "borrachas", tira: ["frente", "placa"], tela: "controle", texto: "Os botões são pequenos e juntam suor e sujeira. A borracha embaixo deles gruda, e o comando sai atrasado ou não sai.", conserto: "Limpe a borracha e os contatos da placa com álcool. Se ela rasgou, existe a peça nova." },
    { titulo: "Não liga", nome: "Chave de ligar", falha: "Suja ou solta da placa", peca: "chave", tira: ["frente", "placa", "tela", "borrachas"], tela: "apagado", texto: "A chavinha fica na borda de baixo e leva pancada. Ela pode se soltar da solda ou só estar suja por dentro.", conserto: "Primeiro carregue por algumas horas. Depois limpe a chave com álcool. Se ela balança, precisa de solda nova." },
  ],
};
