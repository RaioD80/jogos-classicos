// Dreamcast, por dentro e por fora.
import { Shape, redondo, circulo, comFuros, curvas, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica } from "../pecas-modernas.js";
import "../cenas/taxi.js";
import comodo from "../comodos/dreamcast.js";

const LARG = 8.7, PROF = 8.9, F = PROF / 2, B = 1.6, T = 1.7, Z0 = -.5, R = 3.28; // 19 x 19,5 x 7,6 cm. Z0: centro do disco

/** cores: { corpo, painel, tecla, letra, nome }. extra: o que está escrito embaixo do nome, na tampa do disco. */
export const criar = (cores, extra = null) => function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, cabo, letreiro, bandeja, disco, leitorOtico, placa, parafusos, plastico, liso, metal, borracha, luz, gCaixa, gTubo, frontal, botao, aletas, tuboDeCalor, ventoinha, plano, nucleo } = modernas(kit);
  const corpo = plastico(cores.corpo, .42), painel = plastico(cores.painel, .46), tecla = plastico(cores.tecla, .34, .03), escuro = plastico("#2a2b30", .5), vao = liso("#050506", .95), LETRA = cores.letra;

  // Base, com as quatro entradas de controle
  const base = camada(0, -2.7, { nome: "Base" }); bandeja(base, LARG, PROF, .36, B, corpo); laje(base, comFuros(redondo(LARG - .3, PROF - .3, .3), redondo(LARG - .56, PROF - .56, .2)), .36, vao, 0, B - .2, 0, null, .01);
  frontal(base, redondo(6.6, 1.16, .1, 0, -.74), .06, painel, 0, 0, F - .01, null, .03); ["A", "B", "C", "D"].forEach((n, i) => { const x = (i - 1.5) * 1.55; frontal(base, comFuros(circulo(.5, x, -.68), circulo(.4, x, -.68)), .08, corpo, 0, 0, F + .03, null, .03); frontal(base, circulo(.42, x, -.68), .02, vao, 0, 0, F + .045, null, .005); frontal(base, redondo(.52, .26, .1, x, -.66), .05, escuro, 0, 0, F + .05, null, .02); repetir(base, gTubo(.025, .06), metal("#e0b14a", .26), [-.16, -.08, 0, .08, .16].map((d) => [x + d, .66, F + .08, 0, Math.PI / 2])); letreiro(base, n, .15, LETRA, x, 1.23, F + .056, { de: "frente", peso: 800 }); }); letreiro(base, "SEGA", .2, LETRA, 0, 1.44, F + .012, { de: "frente", peso: 800, espaco: 4 });

  const nivel = camada(.34, -.9, { nome: "Placa-mãe" }), p = placa(nivel, 8, 7.9, 0, -.15, { semente: 98, verde: "#1c5b40", claro: "#2c7b57" });
  nucleo(nivel, p, "SH-4", "200 MHz", 1.35, -.5, -.6, null, { tampa: true }); nucleo(nivel, p, "POWERVR2", "IMAGEM", 1.6, 1.5, -.6, null, { tampa: true }); p.chip("AICA", "SOM", 1.2, 1.2, 2.9, 1.6, null, 4); [[.05, 1.05], [1.05, 1.05], [.05, 1.85], [1.05, 1.85]].forEach(([x, z]) => p.chip("RAM", "", .86, .56, x, z)); [[3.2, -1.3], [3.2, -.5]].forEach(([x, z]) => p.chip("VÍDEO", "4 MB", .9, .56, x, z)); p.chip("BIOS", "2 MB", 1.2, .56, -1.5, 1.4); p.chip("SOM", "2 MB", .9, .5, 2.9, 2.7);
  const V = "video"; caixa(nivel, 1.3, .5, .66, metal("#c6cacf", .28), .3, .07, -3.7, V, .04); caixa(nivel, 1, .3, .06, vao, .3, .17, -4.03, V, .02); p.usar(.3, -3.7, 1.4, .8); caixa(nivel, 1.2, .3, .5, plastico("#efe9da", .5), 3, .07, -3.3, "encaixe", .03); p.usar(3, -3.3, 1.4, .6);
  const N = "pinos"; caixa(nivel, 1.5, .16, .42, plastico("#efe9da", .5), -3.05, .07, 2.55, N, .02); repetir(nivel, gTubo(.05, .62), metal("#e2c46a", .24), Array.from({ length: 6 }, (_, i) => [-3.65 + i * .24, .2, 2.55]), N); p.usar(-3.05, 2.55, 1.7, .6); [[-1.6, 2.5, .15, .34], [-2, 2.1, .15, .34], [1.9, 2.9, .15, .34], [2, -2.6, .16, .38], [2.5, -2.6, .16, .38]].forEach((a) => p.capacitor(...a)); p.espalhar(70);

  // Dissipador com o cano de cobre e a ventoinha no canto
  const frio = camada(.62, .5, { nome: "Dissipador e ventoinha" }), al = metal("#c3c8ce", .34); caixa(frio, 3.8, .1, 1.9, al, .55, 0, -.6, null, .02); aletas(frio, 3.2, .52, 1.1, .1, .1, -2.75, 15, al); cabo(frio, [[1.6, .16, -.5], [-.4, .16, -.5], [-1.4, .18, -1.2], [-1.9, .2, -2.3], [-1, .24, -2.75], [.9, .24, -2.75]], .1, metal("#c77b46", .26)); ventoinha(frio, .82, .62, -2.9, 0, -2.9, { peca: "ventoinha", pas: 9, quadro: true, cor: "#1d1d21", corPas: "#2c2c31" });

  // Fonte em pé de igualdade com a placa, presa só pelos seis pinos
  const nf = camada(1.02, 1.5, { nome: "Fonte" }), Q = "fonte", q = placa(nf, 1.9, 4.7, -3.15, .4, { semente: 23, verde: "#a07a42", claro: "#b48f55", peca: Q }); q.transformador(-3.15, .2, 1.1, Q); q.capacitor(-3.5, -1.2, .36, .56, Q); q.capacitor(-2.65, -1.3, .16, .38, Q); q.capacitor(-3.6, 1.5, .2, .42, Q); q.capacitor(-3, 1.5, .2, .42, Q); caixa(nf, .09, .58, 1.3, metal("#aeb3ba", .3), -2.3, .07, .2, Q, .01); caixa(nf, 1.4, .34, .36, plastico("#f0ece0", .5), -3.05, .07, 2.5, Q, .03); q.usar(-3.05, 2.5, 1.5, .4); q.espalhar(10);

  // Plaquinha da frente: as entradas dos controles, o fusível e a bateria do relógio
  const frente = camada(.72, 1.2, { frente: 1.6, nome: "Placa dos controles" }), c = placa(frente, 7.4, 1.35, .1, 3.55, { semente: 41, verde: "#1c5b40", claro: "#2c7b57" }); [-1.5, -.5, .5, 1.5].forEach((i) => { caixa(frente, 1.1, .5, .52, plastico("#1c1c20", .5), i * 1.55, -.3, 3.92, null, .05); c.usar(i * 1.55, 3.9, 1.2, .6); });
  const G = "bateria"; tubo(frente, .4, .14, metal("#d6dade", .18), 2.7, .11, 3.24, G, .4, .03); caixa(frente, .2, .04, 1, metal("#e2c46a", .3), 2.7, .25, 3.24, G, .01); c.usar(2.7, 3.2, .9, .7); letreiro(frente, "ML2032", .12, "#f2efe6", 1.98, .075, 3.2); const U = "fusivel"; tubo(frente, .1, .46, liso("#efe6cf", .2), -1.52, .19, 3.2, U).rotation.z = Math.PI / 2; [-1.56, -1.96].forEach((x) => tubo(frente, .112, .1, metal("#d9dde2", .22), x + .04, .19, 3.2, U).rotation.z = Math.PI / 2); letreiro(frente, "F1", .16, "#f2efe6", -1.3, .075, 3.2); c.usar(-1.75, 3.2, .7, .36); c.espalhar(22);

  const leitor = camada(1.6, 2.6, { nome: "Leitor de GD-ROM" }); laje(leitor, comFuros(redondo(5.9, 6.3, .3, .85, Z0), redondo(3.3, 2.2, .15, 1.25, Z0)), .22, plastico("#33343a", .5), 0, 0, 0, null, .04); caixa(leitor, 3.4, .04, 2.3, plastico("#2b2c31", .6), 1.25, 0, Z0, null, .01); tubo(leitor, .46, .32, metal("#c9cdd3", .2), -1.1, .1, Z0); tubo(leitor, .28, .14, escuro, -1.1, .42, Z0); leitorOtico(leitor, 1.25, .06, Z0, 3.1, "trilho", "lente");
  repetir(leitor, gTubo(.22, .12), borracha("#3a3a40"), [[-1.7, 2.2], [3.4, 2.2], [-1.7, -3.2], [3.4, -3.2]].map(([x, z]) => [x, .2, z])); const K = "secos", l2 = kit.gTubo(.16, .34); repetir(leitor, l2, plastico("#26324a", .35), [[.5, .2, 1.5], [1, .2, 1.5], [1.5, .2, 1.5]], K); repetir(leitor, gTubo(.155, .02), metal("#dfe2e6", .3), [[.5, .54, 1.5], [1, .54, 1.5], [1.5, .54, 1.5]], K); caixa(leitor, 1.9, .04, .7, plastico("#1c5b40", .5), 1, .2, 1.5, K, .01);
  const gd = camada(2.06, 3.9, { frente: 1.2, nome: "GD-ROM" }); disco(gd, 2.62, rotuloDisco("taxi", 4.2, "CRAZY TAXI", "DREAMCAST", "#b5641ae8", "#fff6d8"), 0, 0, Z0);

  // Tampa: o círculo do disco, os riscos até os cantos de trás e o triângulo que acende
  const tampa = camada(B + .03, 6, { nome: "Tampa" }), Y = T + .002; laje(tampa, comFuros(redondo(LARG, PROF, .36), circulo(R + .1, 0, Z0)), T, corpo, 0, 0, 0, "tampa", .16, 4); laje(tampa, comFuros(circulo(R + .1, 0, Z0), circulo(R + .02, 0, Z0)), .05, vao, 0, T - .06, 0, null, .01);
  [-1, 1].forEach((s) => { const r = caixa(tampa, 2.3, .012, .05, plastico(cores.risco ?? "#a9a8a4", .6), s * 3.26, T - .002, -3.42, null, .002); r.rotation.y = s * .74; });
  [[-3.28, "POWER"], [3.28, "OPEN"]].forEach(([x, n], i) => { laje(tampa, comFuros(circulo(.58, x, 3.2), circulo(.5, x, 3.2)), .02, vao, 0, T - .012, 0, null, .005); tubo(tampa, .48, .12, tecla, x, T - .02, 3.2, i ? null : "liga", .48, .05); letreiro(tampa, n, .13, LETRA, x, T + .102, 3.2, { espaco: 1 }); });
  laje(tampa, curvas([-.86, -2.5], [-.3, -2.6, .3, -2.6, .86, -2.5], [.58, -3.1, .3, -3.6, 0, -3.9], [-.3, -3.6, -.58, -3.1, -.86, -2.5]), .16, tecla, 0, T - .01, 0, null, .04); laje(tampa, curvas([-.3, -2.86], [-.1, -2.9, .1, -2.9, .3, -2.86], [.2, -3.06, .1, -3.24, 0, -3.36], [-.1, -3.24, -.2, -3.06, -.3, -2.86]), .03, luz("#ff8a2e", 1.6), 0, T + .14, 0, null, .006); repetir(tampa, gCaixa(.04, .8, .06, .01), vao, Array.from({ length: 9 }, (_, i) => [LARG / 2 + .001, .4, .9 + i * .2]));
  const porta = camada(B + T - .14, 8, { nome: "Tampa do disco" }); tubo(porta, R, .24, corpo, 0, 0, Z0, "tampa", R - .02, .07); letreiro(porta, "Dreamcast", .5, cores.nome, 0, .245, Z0 - .2, { peso: 700 }); if (extra) letreiro(porta, extra, .32, cores.nome, 0, .245, Z0 + .62, { peso: 800, espaco: 3, italico: true });

  // Modem, que se encaixa do lado
  const modem = camada(.2, 1.4, { nome: "Modem", mover: (v) => [-3.4 * v, 0, -.6 * v] }), M = "modem"; caixa(modem, 1.5, 1.3, 3.6, corpo, -LARG / 2 + .62, 0, -1.9, M, .1); caixa(modem, .05, .5, .56, vao, -LARG / 2 - .13, .36, -1.1, M, .02); repetir(modem, gCaixa(.04, .06, .3, .01), metal("#e0b14a", .3), [0, 1, 2, 3].map((i) => [-LARG / 2 - .13, .44 + i * .09, -1.1]), M); const et = plano(modem, 1.3, .6, etiquetaTecnica(390, 180, ["MODEM", "33,6 KBPS"], { barras: false }), -LARG / 2 - .135, .72, -2.6, M); et.rotation.set(0, -Math.PI / 2, 0); parafusos(base, [[-3.9, -4], [3.9, -4], [-3.9, 3.6], [3.9, 3.6]], .1);

  return { saida: [.3, .7, -F], porta: [-2.32, .68, F], piso: [LARG, PROF], largo: 13.4, alto: 6.6, abre: 10.8, centro: 1.4, sobe: 2.5 };
};

export default {
  comodo,
  montar: criar({ corpo: "#e6e3dc", painel: "#c8c5be", tecla: "#cfccc5", letra: "#7d7c80", nome: "#5f6a9c" }),
  cena: "taxi",
  sobre: "O último console da Sega e um dos mais queridos. Foi o primeiro a sair de fábrica com modem para jogar pela internet. No Brasil ele chegou em 1999, pela Tectoy, sem essa peça para ficar mais barato.",
  ficha: [["Lançamento", "1998"], ["Processador", "SH-4 de 200 MHz"], ["Memória", "16 MB"], ["Jogo", "GD-ROM de 1 GB"], ["Vendidos", "9,13 milhões"]],
  dentro: ["De cima para baixo: a tampa do disco, a tampa, o disco, o leitor, a fonte, a placa dos controles, o dissipador, a placa e a base. O modem sai pelo lado.", "Um cano de cobre leva o calor dos dois chips principais até a ventoinha. A fonte se apoia na placa só por seis pinos."],
  defeitos: [
    { titulo: "O console reinicia sozinho", nome: "Pinos da fonte", falha: "Mau contato", peca: "pinos", tela: "piscando", texto: "É o defeito mais famoso dele. A fonte se liga à placa por seis pinos que escurecem com o tempo, e qualquer balanço corta a energia por um instante.", conserto: "Tire a fonte, lixe os pinos de leve, limpe com álcool isopropílico e entorte cada um bem pouquinho para apertar o contato." },
    { titulo: "Nenhum controle funciona", nome: "Fusível dos controles", falha: "Queimado", peca: "fusivel", tela: "controle", texto: "Um fusível protege as quatro entradas. Pôr ou tirar um controle com o console ligado pode queimar essa peça, e aí nenhum responde.", conserto: "Teste o fusível F1 com um multímetro e troque por outro do mesmo valor. Daqui para a frente, desligue antes de mexer nos controles." },
    { titulo: "O jogo não começa", nome: "Lente do leitor", falha: "Suja ou gasta", peca: "lente", tela: "aviso", aviso: ["INSIRA UM", "DISCO DE JOGO"], texto: "O laser perde força com os anos e não enxerga mais o disco. O console faz barulho de leitura e volta para o menu.", conserto: "Limpe a lente com um cotonete e álcool isopropílico. Se não bastar, o leitor inteiro precisa ser trocado." },
    { titulo: "Pede a data toda vez que liga", nome: "Bateria do relógio", falha: "Não segura carga", peca: "bateria", tela: "aviso", aviso: ["ACERTE A DATA", "E A HORA"], texto: "A bateria que mantém o relógio é soldada na placa dos controles. Ela recarrega enquanto se joga, mas depois de tantos anos não guarda mais nada.", conserto: "Dá para jogar assim mesmo. Para resolver, solde um suporte e use uma bateria recarregável do mesmo tipo." },
    { titulo: "O jogo trava depois de um tempo", nome: "Ventoinha", falha: "Suja ou parada", peca: "ventoinha", tela: "parado", texto: "A ventoinha puxa o ar quente para fora. Com poeira ela gira devagar, os chips esquentam e a imagem congela.", conserto: "Limpe com pincel e ar seco. Se ela fizer barulho ou não girar, troque por uma nova do mesmo tamanho." },
    { titulo: "O disco gira e para", nome: "Capacitores do leitor", falha: "Secos", peca: "secos", tela: "aviso", aviso: ["LENDO O DISCO"], texto: "A placa do leitor tem capacitores pequenos que secam com o tempo. O motor perde força e a leitura para no meio.", conserto: "Se a lente está limpa e o defeito continua, troque os capacitores da placa do leitor. É serviço de solda." },
  ],
};
