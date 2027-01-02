// SpliceVision, o ColecoVision feito em Votorantim.
import { Group, circulo, comFuros, redondo } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas } from "../pecas-antigas.js";
import { coleco } from "../controles-antigos.js";
import original, { cartuchoColeco, placaColeco } from "./coleco.js";

const LARG = 11.4, PROF = 7.2, F = PROF / 2, CHAO = .5, C = CHAO + .01, ALTO = 1.7, CORES = { corpo: "#5a3a24", escuro: "#2a1a10", tecla: "#f0e6cf", letra: "#3a2414", aro: "#cfc2a6", lado: "#e6dabf" };

const montar = (kit) => {
  const k = modernas(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, frontal, bandeja, plastico, liso, metal, borracha, gCaixa, gTubo } = k, marrom = plastico("#5e3c25", .52, .5), creme = plastico("#e9dfc6", .5, .25), escuro = plastico("#241810", .6), vao = liso("#070504", .95), aco = metal("#c2c6cb", .3);
  const base = camada(0, -2.5, { nome: "Base" }); bandeja(base, LARG, PROF, .12, CHAO, marrom); repetir(base, gTubo(.34, .12), borracha("#141210"), [[-4.9, -2.8], [4.9, -2.8], [-4.9, 2.8], [4.9, 2.8]].map(([x, z]) => [x, -.04, z]));
  k.cabo(camada(0, 0, { nome: "Fio da tomada", solta: true }), [[4.3, .34, -F + .1], [4.5, .3, -F - .7], [6.4, .12, -5.4], [9.6, .12, -6.4], [12.4, .12, -9], [14.4, .12, -11]], .14, plastico("#1a1512", .6)); tubo(base, .24, .3, plastico("#1a1512", .6), 4.3, .34, -F + .04).rotation.x = -Math.PI / 2;

  // Placa parecida com a da Coleco, com as tomadas redondas soldadas na frente
  const nivel = camada(.24, -.6, { nome: "Placa-mãe" }), p = placaColeco(k, nivel, { w: 10.6, d: 6.4, verde: "#7a5a2a", claro: "#a8803c", semente: 1983, video: "TMS9129", ocultos: 2 }); v.chaveNaPlaca(nivel, p, .5, 2.55, { peca: "chave", w: 1, d: .6, h: .5, haste: .3, cor: "#1c1c1f" });
  p.chip("LM1889", "COR", 1, .5, 4.5, -1.1, "cor"); const redonda = (x, peca) => { caixa(nivel, 1.06, 1.06, .7, plastico("#1b1b1d", .5), x, p.T, 2.72, peca, .06); p.usar(x, 2.72, 1.2, .9); const g = new Group(); g.position.set(x, .6, 3.07); g.rotation.x = Math.PI / 2; nivel.add(g); tubo(g, .44, .34, aco, 0, 0, 0, peca, .46, .03); tubo(g, .36, .01, vao, 0, .345, 0, peca); repetir(g, gTubo(.045, .02), metal("#e0c26a", .3), Array.from({ length: 7 }, (_, i) => [Math.cos(.55 + i * .7) * .22, .35, Math.sin(.55 + i * .7) * .22]), peca); };
  redonda(-4.5, "tomada1"); redonda(-3, "tomada"); k.encaixe(nivel, 2.5, 3.5, 2.75, "expansao", { alto: .62 }); p.usar(3.5, 2.75, 3, .9); p.espalhar(54);

  // Painel claro da frente, preso com quatro parafusos
  const painel = camada(C, 1.1, { nome: "Painel da frente", mover: (n) => [0, 0, n * 2.6] }), fy = (y) => -y; frontal(painel, comFuros(redondo(LARG - .3, ALTO - .24, .08, 0, fy(.84)), ...[-4.5, -3].map((x) => circulo(.52, x, fy(.36))), redondo(3, .56, .06, 3.5, fy(.36))), .1, creme, 0, 0, F - .06, null, .02);
  [[-5.3, .3], [5.3, .3], [-5.3, 1.38], [5.3, 1.38]].forEach(([x, y]) => { const q = tubo(painel, .12, .05, aco, x, y, F + .04, null, .13, .02); q.rotation.x = Math.PI / 2; caixa(painel, .17, .03, .01, vao, x, y - .015, F + .094, null, .002); }); k.letreiro(painel, "SPLICEVISION", .46, "#7a2a1a", -2.95, 1.2, F + .05, { de: "frente", peso: 900, espaco: 5 }); frontal(painel, redondo(10.2, .05, .02, 0, fy(.84)), .01, plastico("#7a2a1a", .5), 0, 0, F + .042, null, .002);
  k.letreiro(painel, "CONTROLES", .15, "#4a3020", -3.75, .74, F + .05, { de: "frente", peso: 800, espaco: 2 }); k.letreiro(painel, "EXPANSÃO", .15, "#4a3020", 3.5, .74, F + .05, { de: "frente", peso: 800, espaco: 2 }); k.letreiro(painel, "LIGA", .15, "#4a3020", 2.1, 1.02, F + .05, { de: "frente", peso: 800 }); k.letreiro(painel, "REINICIA", .15, "#4a3020", 3.6, 1.02, F + .05, { de: "frente", peso: 800 });
  const ch = caixa(painel, .7, .34, .06, escuro, 2.1, 1.16, F + .04, null, .03); caixa(painel, .3, .26, .2, plastico("#c8321e", .36), 2.24, 1.2, F + .1, null, .04); k.botao(painel, .15, .16, plastico("#1c1c1f", .4), 3.6, 1.32, F + .04, null, .04); k.botao(painel, .09, .08, k.luz("#ff3a24", 2), 4.7, 1.32, F + .04, null, .02); ch.castShadow = false;

  // Tampa de caixa de montagem: reta, com frestas e parafusos aparentes
  const tampa = camada(C, 2.3, { nome: "Tampa" }); [[-1, 0], [1, 0]].forEach(([l]) => caixa(tampa, .18, ALTO - .1, PROF - .16, marrom, l * (LARG / 2 - .09), 0, -.08, null, .04)); caixa(tampa, LARG - .1, ALTO - .1, .18, marrom, 0, 0, -F + .1, null, .04); laje(tampa, comFuros(redondo(LARG, PROF - .1, .12, 0, -.05), redondo(4, 1.1, .08, 2.6, .7)), .16, marrom, 0, ALTO - .14, 0, null, .05); laje(tampa, comFuros(redondo(4.5, 1.6, .14, 2.6, .7), redondo(3.8, .94, .06, 2.6, .7)), .1, escuro, 0, ALTO + .01, 0, null, .03);
  [-2.4, .1].forEach((z) => repetir(tampa, gCaixa(.11, .02, 1.7, .01), vao, Array.from({ length: 14 }, (_, i) => [-5 + i * .32, ALTO + .016, z]))); k.parafusos(tampa, [[-5.3, -3.2], [5.3, -3.2], [-5.3, 3], [5.3, 3]], ALTO + .02); laje(tampa, redondo(3.4, .6, .05, -3, 2.3), .015, creme, 0, ALTO + .015, 0, null, .003); k.letreiro(tampa, "INDÚSTRIA BRASILEIRA", .2, "#4a3020", -3, ALTO + .036, 2.3, { peso: 800, espaco: 2 });
  const cart = camada(C + .5, 4.8, { nome: "Cartucho" }), g = new Group(); g.scale.set(1.14, 1.16, 1.14); g.position.set(2.6, 0, .7); cart.add(g); cartuchoColeco(kit, g, 0, 0, { corpo: "#2a1c14", titulo: "MONKEY DONG", fundo: "#b8432a" });
  return { saida: [-1.4, .5, -F], porta: [-3, .85, F], piso: [LARG, PROF], largo: 16.4, alto: 6.2, abre: 10, centro: 1.7, sobe: 2 };
};

export default {
  ...original,
  montar,
  controle: (k, g) => coleco(k, g, CORES),
  sobre: "A Splice fabricava telefonia em Votorantim, no interior de São Paulo, e em 1983 lançou o seu próprio ColecoVision. Os jogos vinham com o nome trocado: Donkey Kong virou Monkey Dong.",
  ficha: [["Lançamento", "Novembro de 1983, só no Brasil"], ["Preço", "Cerca de 300 mil cruzeiros"], ...original.ficha.slice(2, 4), ["Mudou", "Caixa, tomadas, cartuchos e tela de abertura"]],
  dentro: ["De cima para baixo: o cartucho, a tampa, o painel da frente, a placa-mãe e a base.", "A caixa era simples, igual às de quem montava eletrônica em casa. Ele saiu de linha em 1984 e poucos sobraram, por isso hoje é um dos mais procurados por colecionadores."],
  defeitos: [
    { titulo: "O controle da Coleco não serve", nome: "Tomada do controle", falha: "É redonda", peca: "tomada", tela: "controle", texto: "A Splice trocou a tomada por uma redonda. Se o controle dele quebra, um controle de ColecoVision não entra no lugar.", conserto: "Guarde o controle original. Com o desenho das ligações, dá para pôr um plugue redondo no fio de outro controle." },
    { titulo: "O módulo de expansão não encaixa", nome: "Entrada de expansão", falha: "Medida diferente", peca: "expansao", tela: null, texto: "A entrada existe, mas os módulos da Coleco, como o que roda jogos de Atari, não encaixam direito nela.", conserto: "Não force, porque os contatos entortam. Só funciona com um adaptador feito sob medida." },
    { titulo: "Aparece em preto e branco", nome: "Circuito de cor", falha: "Feito para o PAL-M", peca: "cor", tela: "cores", texto: "Ele manda a cor no padrão brasileiro, o PAL-M. Uma TV de outro país não entende esse sinal e mostra tudo cinza.", conserto: "Use uma TV vendida no Brasil, ou um conversor de PAL-M ligado entre os dois." },
    { titulo: "Os desenhos saem trocados por sujeira", nome: "Memória de vídeo", falha: "Um chip queimou", peca: "vram", tela: "pontos", texto: "Como no ColecoVision, o desenho da tela mora em chips de memória que trabalham quentes. Quando um falha, aparecem pontinhos por todo lado.", conserto: "Ache o chip mais quente e troque. Vale pôr soquetes, para a próxima troca não precisar de solda." },
    { titulo: "Um zumbido cobre as músicas", nome: "Capacitores", falha: "Secaram", peca: "capacitores", tela: "zumbido", texto: "São os cilindros do fundo da placa. Com quarenta anos, o líquido de dentro seca e o som ganha um ronco.", conserto: "Troque todos de uma vez por novos da mesma medida, prestando atenção no lado do sinal de menos." },
    { titulo: "Fica parado na tela do nome", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "aviso", aviso: ["SPLICEVISION"], texto: "A abertura mostra SpliceVision no lugar de ColecoVision. Se ele não passa dali, não está lendo o cartucho.", conserto: "Limpe os contatos do cartucho com álcool isopropílico e encaixe de novo, com o console desligado." },
  ],
};
