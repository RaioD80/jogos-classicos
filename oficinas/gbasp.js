// Game Boy Advance SP, de 2003: fecha como um caderno, tem luz na tela e bateria que recarrega.
import { redondo, circulo, comFuros, rotulo } from "../pecas.js";
import { portateis, conchas, etiquetaTecnica, folha, suave } from "../pecas-portateis.js";
import { cruz } from "../controles.js";
import original from "./gba.js";

/** cores: { corpo, brilho (0 a 1: quanto parece metal), tecla, letra } */
export const criar = ({ corpo, tecla, letra, metalico = true }) => function montar(kit, _, telaPropria) {
  const LARG = 3.73, PROF = 3.66, BASE = .62, TAMPA = .48; // 8,2 x 8,46 x 2,44 cm fechado
  const k = portateis(kit), { camada, repetir, caixa, tubo, laje, letreiro, placa, parafusos, plastico, prateado, liso, metal, luz, translucido, gCaixa, gTubo, plano, visor, deitar, grupo, bateria, falante, trilhas, borrachas } = k;
  const { W, Z0, ZF, EY, pose, pisoEmPe, piso, chao, ceu, tampa, fundo, painel, capa, miolo, moldura } = conchas(kit, k, { LARG, PROF, BASE, TAMPA, raio: .34, R: .27, nos: [.4, .66], angulo: .5, dobra: .6 });
  const casca = metalico ? prateado(corpo, .34) : plastico(corpo, .4, .05), claro = plastico(tecla, .36, .03), fosco = plastico("#17171a", .7), vao = liso("#050506", .95), Q = "frente", dela = (m) => { m.userData.peca = Q; return m; };
  const CX = -1.12, CZ = Z0 + 1.3, AX = 1.16, SZ = -Z0 - 2.02, ZB = ZF - 1.02; // direcional, botões, meio da tela e da bateria

  const bat = camada(0, -3.1, { nome: "Bateria e tampa" }), vaga = redondo(1.86, 1.5, .12, -.7, ZB); laje(bat, vaga, .08, casca, 0, 0, 0, null, .02); bateria(bat, 1.62, .3, 1.26, -.7, .09, ZB, "bateria", etiquetaTecnica(500, 390, ["AGS-003", "3,7V  600 mAh", "LI-ION"], { fundo: "#e7e4da", tinta: "#2a2a30", barras: false }), { cor: "#d8d5cb" });
  const baixo = camada(.02, -1.9, { nome: "Tampa de baixo" }); fundo(baixo, casca, [vaga]); [[-.7, ZB - .82, 1.98, .06], [.26, ZB, .06, 1.6]].forEach(([x, z, w, d]) => caixa(baixo, w, .28, d, casca, x, .06, z, null, .01)); plano(baixo, 1.5, .62, etiquetaTecnica(500, 200, ["AGS-001", "DC 5,2V  320mA"], { fundo: "#2a2a30", tinta: "#d9d8df", barras: false }), .1, .085, Z0 + .8); parafusos(baixo, [[-W + .26, Z0 + .3], [W - .26, Z0 + .3], [W - .3, ZF - .4], [W - .3, ZF - 1.7]], .085);

  // A placa da base: processador, contatos dos botões, chavinhas do L e do R e, na borda, o conector de carga
  const nivel = camada(BASE * .34, -.3, { nome: "Placa-mãe" }), p = placa(nivel, LARG - .36, PROF - .4, 0, Z0 + PROF / 2, { semente: 37, verde: "#1f5f8a", claro: "#2f7fae" }), G = "gatilhos", C = "carga";
  p.chip("PROCESSADOR", "CPU AGB", .84, .84, .06, Z0 + 1.24, null, 4); p.chip("RAM", "256 KB", .74, .42, -.95, ZF - .62); p.chip("ENERGIA", "", .56, .5, .95, Z0 + 2.42); caixa(nivel, 2.5, .2, .34, plastico("#26272c", .55), 0, .07, ZF - 1.24, "encaixe", .04); repetir(nivel, gCaixa(.034, .03, .2, .006), metal("#e0b14a", .26), Array.from({ length: 32 }, (_, i) => [(i - 15.5) * .072, .17, ZF - 1]), "encaixe"); p.usar(0, ZF - 1.16, 2.7, .6);
  trilhas(nivel, [[CX, CZ - .26, .13], [CX, CZ + .26, .13], [CX - .26, CZ, .13], [CX + .26, CZ, .13], [AX - .3, CZ + .14, .17], [AX + .3, CZ - .14, .17]]); p.usar(CX, CZ, 1, 1); p.usar(AX, CZ, 1.1, .8); caixa(nivel, .56, .24, .34, fosco, 0, .07, Z0 + .3, C, .04); caixa(nivel, .4, .1, .06, metal("#e0b14a", .26), 0, .14, Z0 + .12, C, .01); p.usar(0, Z0 + .3, .7, .5);
  [-1, 1].forEach((l) => { const x = l * (W - .5); caixa(nivel, .5, .24, .28, metal("#c3c7cd", .3), x, .07, Z0 + .32, l > 0 ? G : null, .03); caixa(nivel, .2, .14, .14, fosco, x, .12, Z0 + .12, l > 0 ? G : null, .03); p.usar(x, Z0 + .32, .7, .5); }); falante(nivel, 0, .07, Z0 + 2.16, .34, "falante"); p.usar(0, Z0 + 2.16, .8, .8);
  [[-.7, Z0 + .5, .1, .18], [.72, Z0 + .5, .1, .18], [-1.3, Z0 + 2.3, .1, .18], [-.8, Z0 + 2.36, .1, .18]].forEach((q) => p.capacitor(...q)); caixa(nivel, .32, .18, .5, metal("#c3c7cd", .3), W - .36, .07, Z0 + 2.4, "chave", .03); p.usar(W - .36, Z0 + 2.4, .4, .6); p.espalhar(26);

  const bor = camada(BASE * .62, 1.1, { nome: "Borrachas e botões L e R" }); borrachas(bor, redondo(1, 1, .26, CX, CZ), [[CX, CZ - .26, .15], [CX, CZ + .26, .15], [CX - .26, CZ, .15], [CX + .26, CZ, .15]]); borrachas(grupo(bor, AX, 0, CZ, .42), redondo(1.2, .56, .26), [[-.33, 0, .19], [.33, 0, .19]]);
  const cart = camada(.06, -1.5, { nome: "Cartucho", mover: (v) => [0, 0, 1.5 * suave(0, .3, v)] }), ZK = ZF - .8; laje(cart, redondo(2.6, 1.58, .1, 0, ZK), .36, plastico("#5d5a66", .46), 0, 0, 0, null, .05, 3); plano(cart, 2.06, 1.04, rotulo(824, 416, "aria", 4.15, { titulo: "ARIA OF SORROW", fundo: "#1a1238", cor: "#ffd9a0", faixa: .26 }), 0, .366, ZK);

  // Painel de baixo: direcional, A e B, START e SELECT, o botão da luz e os furinhos do som
  const de = BASE * .5, frente = camada(de, 2.4, { nome: "Painel dos botões" }), Y = BASE - de; painel(frente, casca, de, [], Q); [-1, 1].forEach((l) => laje(frente, redondo(.62, .3, .1, l * (W - .33), .06), .3, claro, 0, Y - .32, 0, Q, .06, 4));
  laje(frente, comFuros(circulo(.6, CX, CZ), circulo(.54, CX, CZ)), .012, plastico(letra, .5), 0, Y - .002, 0, Q, 0); cruz({ ...k, caixa: (a, w, h, d, m, x, y, z, _, q) => caixa(a, w, h, d, m, x, y, z, Q, q), tubo: (a, q, h, m, x, y, z) => tubo(a, q, h, m, x, y, z, Q) }, grupo(frente), claro, CX, Y - .02, CZ, .84, .12);
  const ab = grupo(frente, AX, 0, CZ, .42); laje(ab, comFuros(redondo(1.28, .62, .31), redondo(1.2, .54, .27)), .012, plastico(letra, .5), 0, Y - .002, 0, Q, 0); [[-.32, "B"], [.32, "A"]].forEach(([x, n]) => { tubo(ab, .22, .12, claro, x, Y - .02, 0, Q, .22, .05); dela(letreiro(ab, n, .15, letra, x, Y + .102, 0, { peso: 800 })); });
  tubo(frente, .13, .06, claro, 0, Y - .02, Z0 + .62, Q, .13, .03); dela(letreiro(frente, "LUZ", .09, letra, 0, Y + .004, Z0 + .84, { peso: 700 })); repetir(frente, gTubo(.035, .012), vao, [[0, 0], ...Array.from({ length: 6 }, (_, i) => [.13, i / 6]), ...Array.from({ length: 12 }, (_, i) => [.26, i / 12])].map(([q, a]) => [Math.cos(a * 6.283) * q, Y - .004, Z0 + 2.16 + Math.sin(a * 6.283) * q]), Q);
  [[-.34, "SELECT"], [.34, "START"]].forEach(([x, n]) => { tubo(frente, .13, .06, claro, x, Y - .02, ZF - .62, Q, .13, .03); dela(letreiro(frente, n, .09, letra, x, Y + .004, ZF - .4, { peso: 700 })); }); [["#ff9a2a", .42], ["#4dff5a", .62]].forEach(([c, z]) => caixa(frente, .05, .02, .13, luz(c, 1.4), W - .2, Y - .006, Z0 + z, Q, .005));

  // A tampa: as costas, a tela, a folha que espalha a luz e a moldura preta
  const costas = tampa(3.7, { nome: "Tampa de cima" }), D = "dobradica"; capa(costas, casca, null); miolo(costas, casca, D); caixa(costas, 1.9, .1, .3, casca, 0, -.14, -Z0 - .02, D, .03); letreiro(costas, "AGS", .2, letra, 0, .09 - TAMPA + .1, SZ, { peso: 700 }); parafusos(costas, [[-W + .3, -ZF + .34], [W - .3, -ZF + .34]], .1 - TAMPA + .08);
  const tela = tampa(4.9, { nome: "Tela" }), T = "tela"; caixa(tela, 3.06, .08, 2.2, metal("#c5cad1", .34), 0, -.3, SZ, null, .03); caixa(tela, 2.94, .05, 2.04, liso("#23262b", .12), 0, -.23, SZ, T, .01); visor(tela, 2.78, 1.853, telaPropria(), 0, -.174, SZ, T); caixa(tela, .7, .02, .9, plastico("#c08a3e", .42), 0, -.28, SZ + 1.4, null, .005);
  const claridade = tampa(5.7, { nome: "Folha de luz" }), L = "luz"; caixa(claridade, 2.98, .05, 2.06, translucido("#dff2ff", .1, .08), 0, -.16, SZ, L, .01); caixa(claridade, .1, .08, 2, plastico("#e9e6df", .5), 1.54, -.17, SZ, L, .02); repetir(claridade, gCaixa(.05, .06, .16, .01), luz("#f4fbff", 1.6), [-.6, 0, .6].map((d) => [1.47, -.165, SZ + d]), L);
  const quadro = tampa(6.6, { nome: "Moldura da tela" }), janela = redondo(2.84, 1.92, .06, 0, SZ), aro = folha(W - .16, -ZF + .15, -Z0 - .34, .26, .16); moldura(quadro, casca, [janela], Q); laje(quadro, comFuros(aro, janela), .03, liso("#0b0b0e", .1), 0, .066, 0, Q, .01); laje(quadro, comFuros(redondo(2.96, 2.04, .08, 0, SZ), redondo(2.8, 1.88, .05, 0, SZ)), .2, plastico("#1c1c20", .5), 0, -.14, 0, Q, .01);
  dela(letreiro(quadro, "GAME BOY", .16, "#e4e4ee", -.46, .1, -Z0 - .7, { peso: 900, italico: true })); dela(letreiro(quadro, "ADVANCE SP", .13, "#b9b9c6", .62, .1, -Z0 - .695, { peso: 700, italico: true }));

  return { semTv: true, saida: [0, .5, 0], piso, pisoEmPe, pose, largo: 8.2, alto: 7.7, abre: 4.6, centro: 3.15, sobe: -.9 };
};

const [, , ELeR] = original.defeitos;

export default {
  ...original,
  montar: criar({ corpo: "#8f97a6", tecla: "#c9cdd6", letra: "#3a4050" }),
  sobre: "Em 2003 o Game Boy Advance aprendeu a fechar. Dobrado, ele cabe no bolso e protege a tela. Ganhou luz própria e uma bateria que recarrega na tomada, e a reclamação da tela escura acabou.",
  ficha: [["Lançamento", "2003"], ["Processador", "ARM de 16,78 MHz"], ["Bateria", "Recarregável"], ["Mudou", "Fecha como um caderno, tem luz na tela e não usa pilhas"]],
  dentro: ["Na frente está a base, com os botões, a placa-mãe e a bateria. Atrás está a tampa, com a tela.", "A luz vem do lado: três lampadinhas acendem a borda de uma folha transparente, que espalha a claridade por cima da tela."],
  defeitos: [
    { titulo: "A tampa fica mole ou solta", nome: "Dobradiça", falha: "Trincou de tanto abrir", peca: "dobradica", tira: ["frente", "tela", "luz"], tela: "piscando", texto: "O plástico em volta da dobradiça trinca depois de anos abrindo e fechando. A tampa não para mais no lugar, e a fita da tela sofre junto.", conserto: "Abra e feche com as duas mãos, sem forçar o fim do curso. A troca pede desmontar tudo e passar a carcaça para uma nova." },
    { ...ELeR, tira: ["frente", "tela"] },
    { titulo: "Não carrega mais", nome: "Conector de carga", falha: "Sujo ou amassado", peca: "carga", tira: ["frente"], tela: "aviso", aviso: ["LUZ LARANJA", "NÃO ACENDE", "SEM CARGA"], texto: "O encaixe do carregador fica no alto, bem no meio. Poeira de bolso entra ali, e os contatos fininhos param de encostar.", conserto: "Limpe com um pincel seco e álcool e teste outro carregador. Se os contatos entortaram, é preciso soldar um conector novo." },
    { titulo: "A bateria dura pouco", nome: "Bateria", falha: "Cansou com os anos", peca: "bateria", tela: "piscando", texto: "Nova, ela aguentava cerca de dez horas com a luz acesa. Depois de tantos anos, mal passa de uma, ou desliga do nada.", conserto: "A troca é das mais fáceis: um parafuso, uma tampinha e uma bateria nova. Se a velha estiver estufada, não aperte nem fure." },
    { titulo: "As cores parecem lavadas", nome: "Folha de luz", falha: "A luz vem pela frente", peca: "luz", tira: ["frente"], tela: "lavado", texto: "No primeiro SP, a luz ilumina a tela pela frente, e o preto vira cinza. Riscos e poeira nessa folha aparecem como pontos brilhantes.", conserto: "Em 2005 saiu um SP com luz por trás, bem mais viva. Muita gente coloca essa tela nova no modelo antigo." },
    { titulo: "Cadê a entrada do fone?", nome: "Conector de carga", falha: "O fone vai no mesmo lugar", peca: "carga", tira: ["frente"], tela: "mudo", texto: "O SP não tem entrada de fone comum. O fone entra no buraco do carregador, com um adaptador, e não dá para carregar e ouvir ao mesmo tempo.", conserto: "Não é defeito. Procure o adaptador de fone do SP, que ainda é fácil de achar." },
  ],
};
