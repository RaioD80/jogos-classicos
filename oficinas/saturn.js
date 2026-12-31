// Sega Saturn, por dentro e por fora.
import { Shape, redondo, circulo, comFuros, curvas, rotulo, rotuloDisco } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import "../cenas/sonho.js";
import comodo from "../comodos/saturn.js";

const LARG = 10.4, PROF = 9.2, F = PROF / 2, B = 1.5, T = 1.72, Z0 = -.42; // 26 x 23 x 8,3 cm. Z0: centro do disco
// Contorno da tampa do disco: um círculo que quase virou quadrado
const barril = (a, b, n = 2.7) => { const s = new Shape(); for (let i = 0; i < 72; i++) { const v = i / 72 * Math.PI * 2, c = Math.cos(v), e = Math.sin(v); s[i ? "lineTo" : "moveTo"](Math.sign(c) * Math.abs(c) ** (2 / n) * a, Math.sign(e) * Math.abs(e) ** (2 / n) * b - Z0); } s.closePath(); return s; };

/** cores: { corpo, faixa, tecla, abrir, letra }. redondos: os botões do modelo de 1996. */
export const criar = (cores, { redondos = false } = {}) => function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, cabo, letreiro, adesivo, bandeja, encaixe, tomada, disco, leitorOtico, placa, parafusos, plastico, liso, metal, ouro, borracha, luz, gCaixa, gTubo, frontal, fonte, plano } = modernas(kit);
  const corpo = plastico(cores.corpo, .46), faixa = plastico(cores.faixa, .4), tecla = plastico(cores.tecla, .34, .03), abrir = plastico(cores.abrir ?? cores.tecla, .34, .03), escuro = plastico("#1a1a1d", .5), vao = liso("#050506", .95), LETRA = cores.letra, SOBRE = cores.naFaixa ?? cores.letra;

  // Base: as duas pontas avançam e deixam as entradas dos controles no meio
  const base = camada(0, -2.8, { nome: "Base" }); bandeja(base, LARG, PROF, .5, B, corpo); laje(base, comFuros(redondo(LARG - .3, PROF - .3, .4), redondo(LARG - .56, PROF - .56, .3)), .36, vao, 0, B - .2, 0, null, .01);
  [-1, 1].forEach((l) => frontal(base, curvas([l * LARG / 2 * .97, .02], [l * LARG / 2 * .97, .5, l * LARG / 2 * .97, 1, l * LARG / 2 * .97, 1.44], [l * 4, 1.3, l * 3, 1.06, l * 2.15, .98], [l * 2.05, .7, l * 2.02, .3, l * 2, .02], [l * 3, .02, l * 4, .02, l * LARG / 2 * .97, .02]), .12, corpo, 0, 0, F - .02, null, .05, 3));
  [[-.95, "1"], [.95, "2"]].forEach(([x, n]) => { caixa(base, 1.5, .62, .05, escuro, x, .28, F, null, .02); tomada(base, 1.12, .36, x, .42, F + .04, Array.from({ length: 9 }, (_, i) => [(i - 4) * .11, 0]), { r: .1, fundo: .08 }); letreiro(base, n, .17, LETRA, x, 1.08, F + .012, { de: "frente", peso: 800 }); });

  const nivel = camada(.36, -.9, { nome: "Placa-mãe" }), p = placa(nivel, 9.6, 8.2, 0, -.1, { semente: 61, verde: "#1b5a3c", claro: "#2b7a52" });
  p.chip("SH-2", "MESTRE", 1.3, 1.3, -.7, .2, "cpu", 4); p.chip("SH-2", "ESCRAVO", 1.3, 1.3, .95, .2, "cpu", 4); p.chip("VDP1", "315-5689", 1.5, 1.5, 2.75, .4, "vdp", 4); p.chip("VDP2", "315-5890", 1.5, 1.5, 2.75, 2.3, "vdp", 4); p.chip("SCU", "315-5688", 1.2, 1.2, .1, 1.95, null, 4); p.chip("SOM", "315-5687", 1.2, 1.2, -1.6, 2.1, null, 4); p.chip("68000", "SOM", .8, .8, -2.7, 2.7, null, 4); p.chip("SH-1", "DISCO", 1, 1, -.9, -1.5, null, 4);
  [[4.1, .1], [4.1, .75], [4.1, 1.9], [4.1, 2.55]].forEach(([x, z]) => p.chip("RAM", "", .9, .46, x, z)); p.chip("RAM", "1 MB", 1, .5, .8, -1.2); p.chip("RAM", "1 MB", 1, .5, .8, -1.85); p.chip("BIOS", "", 1.2, .5, 2.6, -1.1);
  const E = "encaixe"; encaixe(nivel, 4.2, 0, -3.5, E); p.usar(0, -3.5, 4.6, 1); const P = "pilha"; caixa(nivel, 1.2, .16, 1.2, plastico("#2a2a30", .5), 3.7, .07, -3, P, .04); tubo(nivel, .46, .15, metal("#d6dade", .18), 3.7, .2, -3, P, .46, .03); caixa(nivel, .24, .05, .7, metal("#e2c46a", .3), 3.7, .34, -2.75, P, .01); p.usar(3.7, -3, 1.3, 1.3); letreiro(nivel, "CR2032", .15, "#f2efe6", 3.7, .1, -2.25);
  [-.95, .95].forEach((x) => { caixa(nivel, 1.3, .5, .6, plastico("#2a2a30", .5), x, .07, 3.5, null, .04); p.usar(x, 3.5, 1.4, .7); }); const V = "video"; caixa(nivel, 1.1, .52, .6, metal("#c6cacf", .28), -2.9, .07, -3.6, V, .04); p.usar(-2.9, -3.6, 1.2, .7); caixa(nivel, 1.5, .1, .3, plastico("#efe9da", .5), 1.5, .07, 3.72, null, .02); p.usar(1.5, 3.7, 1.7, .5);
  [[2.2, -2.3, .17, .4], [2.65, -2.3, .17, .4], [-2.6, .9, .15, .36], [1.7, 3.3, .15, .36], [-3, -2.7, .17, .4]].forEach((a) => p.capacitor(...a)); p.espalhar(76);

  // Fonte, do lado esquerdo e em pé de igualdade com a placa
  const nf = camada(.98, .9, { nome: "Fonte" }), Q = "fonte", q = placa(nf, 2.5, 7.4, -3.7, -.2, { semente: 19, verde: "#a07a42", claro: "#b48f55", peca: Q }); q.transformador(-3.7, -.3, 1.3, Q); q.capacitor(-4.25, -2.3, .42, .62, Q); q.capacitor(-3.1, 1.6, .24, .5, Q); q.capacitor(-3.8, 1.7, .22, .46, Q); q.capacitor(-4.4, 1.7, .22, .46, Q); caixa(nf, .1, .66, 1.7, metal("#aeb3ba", .3), -2.66, .07, -.3, Q, .01); caixa(nf, .95, .52, .7, escuro, -3.4, .07, -3.4, Q, .04); q.usar(-3.4, -3.4, 1.1, .8); tubo(nf, .1, .55, liso("#e9e1cf", .15), -3.3, .18, -2.4, Q).rotation.z = Math.PI / 2; q.usar(-3.1, -2.4, .8, .4); caixa(nf, 1.2, .3, .3, plastico("#f0ece0", .5), -3.6, .07, 3, Q, .03); q.usar(-3.6, 3, 1.3, .4); q.espalhar(14);

  // Leitor de CD, com a fita que leva os dados para a placa
  const leitor = camada(1.42, 2.3, { nome: "Leitor de CD" }); laje(leitor, comFuros(redondo(6.7, 6.2, .3, .3, Z0), redondo(4.1, 2.3, .15, 1.1, Z0)), .24, escuro, 0, 0, 0, null, .04); caixa(leitor, 4.2, .04, 2.4, plastico("#2b2c31", .6), 1.1, 0, Z0, null, .01);
  repetir(leitor, gTubo(.24, .12), borracha("#3a3a40"), [[-2.7, 2.1], [3.3, 2.1], [-2.7, -3], [3.3, -3]].map(([x, z]) => [x, .22, z])); tubo(leitor, .5, .34, metal("#c9cdd3", .2), -1.55, .1, Z0); tubo(leitor, .3, .14, escuro, -1.55, .44, Z0); tubo(leitor, .15, .12, metal("#eef0f3", .1), -1.55, .56, Z0); leitorOtico(leitor, 1.1, .06, Z0, 3.9, "trilho", "lente"); [[-.9, 1.55, .4], [-.25, 1.8, .26]].forEach(([x, z, r]) => { tubo(leitor, r, .1, plastico("#e8e4d8", .4), x, .24, z); tubo(leitor, .07, .16, metal(), x, .24, z); });
  caixa(leitor, .6, .3, .42, plastico("#2d2e34", .5), 3.1, .22, 1.3, "chave", .04); caixa(leitor, .2, .22, .2, plastico("#e9e7e0", .4), 3.1, .5, 1.3, "chave", .05); caixa(leitor, 1.5, .14, .34, plastico("#efe9da", .5), 1.2, .22, 2.5, "fita", .02); const fita = [[1.2, .32, 2.62], [1.2, .36, 3.2], [1.26, .1, 3.62], [1.4, -.5, 3.7], [1.5, -.95, 3.72]]; [-.6, -.36, -.12, .12, .36, .6].forEach((d) => cabo(leitor, fita.map(([x, y, z]) => [x + d, y, z]), .062, plastico(d > .5 ? "#c23a2a" : "#e4e0d2", .5), "fita"));

  const cd = camada(1.98, 3.9, { frente: 1.4, nome: "CD" }); disco(cd, 2.36, rotuloDisco("sonho", 2.2, "NIGHTS INTO DREAMS", "SEGA SATURN", "#1a1450e0", "#ffe9a8"), 0, 0, Z0);

  // Tampa: o buraco do disco, a faixa curva dos botões e as grades de ar dos lados
  const tampa = camada(B + .03, 6, { nome: "Tampa" }), topo = T - .02; laje(tampa, comFuros(redondo(LARG, PROF, .5), barril(3.06, 2.94), redondo(4.3, .7, .12, 0, -3.92)), T, corpo, 0, 0, 0, "tampa", .2, 4); caixa(tampa, 4.3, .06, .7, vao, 0, T - .5, -3.92);
  laje(tampa, comFuros(barril(3.22, 3.1), barril(3.1, 2.98)), .05, vao, 0, topo - .035, 0, null, .01); laje(tampa, curvas([-4.55, -1.5], [-3.9, -2.1, -3.4, -2.55, -2.75, -2.88], [-1.5, -3.36, 1.5, -3.36, 2.75, -2.88], [3.4, -2.55, 3.9, -2.1, 4.55, -1.5], [4.6, -2, 4.55, -2.6, 4.35, -3.1], [2.6, -4.5, -2.6, -4.5, -4.35, -3.1], [-4.55, -2.6, -4.6, -2, -4.55, -1.5]), .05, faixa, 0, topo, 0, null, .02, 3);
  const Y = T + .03; if (redondos) { [[-3.55, 2.62, tecla], [-2.7, 3.2, tecla]].forEach(([x, z, m], i) => { tubo(tampa, i ? .26 : .4, .14, m, x, Y - .02, z, i ? null : "liga", i ? .26 : .4, .05); }); laje(tampa, redondo(1.4, .56, .16, 3.5, 2.62), .13, abrir, 0, Y - .02, 0, null, .05); letreiro(tampa, "POWER", .14, SOBRE, -2.55, Y, 2.62, { espaco: 2 }); letreiro(tampa, "RESET", .14, SOBRE, -1.85, Y, 3.28, { espaco: 2 }); letreiro(tampa, "OPEN", .14, SOBRE, 2.35, Y, 3.16, { espaco: 2 }); }
  else { [[-3.62, 2.6, .52, "liga"], [3.62, 2.6, -.52]].forEach(([x, z, g, peca]) => { const b = laje(tampa, new Shape().absellipse(0, 0, .66, .3, 0, Math.PI * 2), .14, tecla, x, Y - .02, z, peca, .05); b.rotation.y = -g; }); laje(tampa, curvas([-1.1, -3.46], [-.5, -3.6, .5, -3.6, 1.1, -3.46], [1.2, -3.6, 1.1, -3.9, .95, -3.93], [.4, -4.04, -.4, -4.04, -.95, -3.93], [-1.1, -3.9, -1.2, -3.6, -1.1, -3.46]), .13, tecla, 0, Y - .02, 0, null, .05); letreiro(tampa, "POWER", .14, SOBRE, -2.35, Y, 3.24, { espaco: 3 }).rotation.z = -.22; letreiro(tampa, "ACCESS", .14, SOBRE, 2.35, Y, 3.24, { espaco: 3 }).rotation.z = .22; tubo(tampa, .06, .03, luz("#ff7a2a", 1), 1.62, Y, 3.4); }
  tubo(tampa, .07, .03, luz("#4be06a", 1.4), -1.6, Y, redondos ? 2.98 : 3.42); [-1, 1].forEach((l) => repetir(tampa, gCaixa(.04, .5, .07, .01), vao, Array.from({ length: 18 }, (_, i) => [l * (LARG / 2 + .001), .72, -3.7 + i * .13 + Math.floor(i / 3) * .3]))); if (!redondos) letreiro(tampa, "SEGA", .26, LETRA, -4.55, T + .005, 3.86, { peso: 800, espaco: 2 });
  const porta = camada(B + T - .16, 8, { nome: "Tampa do disco" }); laje(porta, barril(2.98, 2.86), .24, corpo, 0, 0, 0, "tampa", .1, 4); laje(porta, curvas([-2.55, .1 - Z0], [-1.2, .5 - Z0, 1.2, .5 - Z0, 2.55, .1 - Z0], [1.2, .32 - Z0, -1.2, .32 - Z0, -2.55, .1 - Z0]), .08, corpo, 0, .22, 0, null, .03); letreiro(porta, "SEGA SATURN", .4, LETRA, 0, .245, Z0 + .62, { peso: 800, espaco: 1, italico: true }); repetir(porta, gCaixa(.14, .02, .03, .005), vao, [-.3, 0, .3].map((x) => [x, .242, Z0 + 1.9]));

  // Cartucho de memória, na abertura de trás
  const cart = camada(B + T - .95, 7.2, { nome: "Cartucho de memória" }), C = "cartucho"; caixa(cart, 3.9, 2.5, .56, escuro, 0, 0, -3.92, C, .08); repetir(cart, gCaixa(.11, .34, .03, .005), ouro(), Array.from({ length: 26 }, (_, i) => [(i - 12.5) * .14, -.02, -3.65]), C); const a = plano(cart, 3.1, 1.15, rotulo(620, 230, null, 0, { titulo: "MEMÓRIA EXTRA", faixa: .94, fundo: cores.papel ?? "#26327a", cor: "#ffffff" }), 0, 1.72, -3.63, C); a.rotation.x = 0; parafusos(base, [[-4.7, -4.1], [4.7, -4.1], [-4.7, 3.7], [4.7, 3.7]], .1);

  return { saida: [-2.9, .6, -F], porta: [-.95, .6, F], piso: [LARG, PROF], largo: 14.4, alto: 7, abre: 10.4, centro: 1.4, sobe: 2.5 };
};

export default {
  comodo,
  montar: criar({ corpo: "#2e2e34", faixa: "#0f0f12", tecla: "#4a4a55", letra: "#d5d6dc" }),
  cena: "sonho",
  sobre: "O console da Sega para brigar com o PlayStation. Tinha dois processadores iguais trabalhando juntos, coisa rara na época e difícil de aproveitar. É querido pelos jogos de luta e de fliperama.",
  ficha: [["Lançamento", "1994 no Japão, 1995 nos EUA"], ["Processador", "Dois SH-2 de 28,6 MHz"], ["Memória", "2 MB"], ["Jogo", "CD de até 650 MB"], ["Vendidos", "9,26 milhões"]],
  dentro: ["De cima para baixo: a tampa do disco, o cartucho de memória, a tampa, o CD, o leitor, a fonte, a placa e a base.", "A placa é cheia de chips: dois processadores, dois chips só para a imagem, um para o som e até um só para cuidar do disco."],
  defeitos: [
    { titulo: "O console diz que não há disco", nome: "Lente do leitor", falha: "Suja ou gasta", peca: "lente", tela: "aviso", aviso: ["NENHUM DISCO", "NO LEITOR"], texto: "A lente lê o CD com um laser fraquinho. Com poeira ou muitos anos de uso, ela não enxerga o disco e o jogo não começa.", conserto: "Limpe a lente com um cotonete e álcool isopropílico, bem de leve. Se não resolver, o leitor precisa ser trocado." },
    { titulo: "Os jogos salvos somem", nome: "Pilha da memória", falha: "Sem carga", peca: "pilha", tela: "aviso", aviso: ["AJUSTE A DATA", "E A HORA"], texto: "Uma pilha de moeda guarda os jogos salvos e o relógio. Quando ela acaba, tudo se perde ao desligar, e o console pede a data toda vez.", conserto: "Abra a portinha atrás do console e troque a pilha CR2032. Leva um minuto e não precisa de ferramenta." },
    { titulo: "O cartucho de memória não é achado", nome: "Encaixe do cartucho", falha: "Contatos gastos", peca: "encaixe", tela: "aviso", aviso: ["CARTUCHO NÃO", "ENCONTRADO"], texto: "Os contatos desse encaixe são muito finos. De tanto pôr e tirar o cartucho, eles se afastam e o console não percebe mais nada ali.", conserto: "Limpe o cartucho com álcool isopropílico e encaixe devagar. Depois deixe o cartucho sempre no lugar, para não gastar mais." },
    { titulo: "Não liga", nome: "Fonte", falha: "Queimada", peca: "fonte", tela: "apagado", texto: "A fonte fica dentro do console. Com o calor e o tempo, os capacitores secam e ela para de mandar energia para a placa.", conserto: "Confira o cabo e a tomada. Dentro da fonte há peças que dão choque mesmo desligada: deixe a troca para um técnico." },
    { titulo: "Pede para fechar a tampa fechada", nome: "Chave da tampa", falha: "Presa ou quebrada", peca: "chave", tela: "aviso", aviso: ["A TAMPA", "ESTÁ ABERTA"], texto: "Um botãozinho avisa que a tampa fechou. Se ele fica preso ou quebra, o console acha que está aberto e não gira o disco.", conserto: "Aperte a chave com o dedo e veja se ela volta. Limpe com limpa-contatos ou troque a peça, que é barata." },
    { titulo: "O disco nem começa a girar", nome: "Fita do leitor", falha: "Solta do encaixe", peca: "fita", tela: "aviso", aviso: ["NENHUM DISCO", "NO LEITOR"], texto: "Uma fita liga o leitor à placa. Depois de uma queda ou de um conserto malfeito ela sai do lugar, e o leitor fica parado.", conserto: "Com o console fora da tomada, tire a fita e encaixe de novo, bem reta. Se ela estiver dobrada ou rachada, troque." },
  ],
};
