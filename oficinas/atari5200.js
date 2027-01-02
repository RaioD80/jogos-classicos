// Atari 5200, de 1982: um dos maiores consoles já feitos, com quatro entradas de controle na frente e um porta-controles atrás.
import { Group, comFuros, redondo, rotulo } from "../pecas.js";
import { etiquetaTecnica, modernas } from "../pecas-modernas.js";
import { antigas, escovado } from "../pecas-antigas.js";
import { CINCO, atari5200, corpo5200, tampa5200 } from "../controles-antigos.js";
import { TorusGeometry } from "../lib/three.js";
import comodo from "../comodos/estufa82.js";
import "../cenas/centopeia.js";

const LARG = 10, PROF = 11.5, F = PROF / 2, C = .42, FRENTE = 1.14, INC = .19, ZB = -2; // INC: a inclinação da tampa. ZB: onde começa o porta-controles
const topo = (z) => FRENTE + (F - z) * Math.tan(INC) - C;

/** entradas: o lugar de cada tomada de controle. direta: a fonte entra no console, sem passar pela caixinha da antena. */
export const criar = ({ entradas = [-3.6, -1.2, 1.2, 3.6], direta = false, semente = 52, verde = "#2c6b40", claro = "#479058" } = {}) => (kit) => {
  const k = modernas(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, perfil, frontal, bandeja, cabo, plastico, liso, metal, borracha, gCaixa, gTubo } = k, preto = plastico("#1e1e21", .46, .22), fosco = plastico("#111113", .6), vao = liso("#050506", .95), prata = metal("#cfd2d6", .28);
  const base = camada(0, -2.4, { nome: "Base" }); bandeja(base, LARG, PROF, .28, C, preto); repetir(base, gTubo(.36, .1), borracha("#111113"), [[-4.2, -4.9], [4.2, -4.9], [-4.2, 4.9], [4.2, 4.9]].map(([x, z]) => [x, -.03, z]));

  // Placa-mãe: os mesmos chips do computador da Atari
  const nivel = camada(.26, -.6, { nome: "Placa-mãe" }), p = k.placa(nivel, 9.3, 7.3, 0, 1.75, { semente, verde, claro }); [["6502C", "PROCESSADOR", 2.1, .7, -3.1, .9, "processador"], ["ANTIC", "DESENHO DA TELA", 2.1, .7, -.6, .9, "antic"], ["GTIA", "CORES", 2.1, .7, 1.9, .9, "gtia"], ["POKEY", "SOM E CONTROLES", 2.1, .7, -3.1, 2.3, "pokey"], ["ROM", "ABERTURA", 1.3, .6, -.9, 2.3, "abertura"]].forEach((c) => p.chip(...c)); for (let i = 0; i < 8; i++) p.chip("4116", "", .86, .42, .86 + (i % 4) * 1.02, 2.1 + Math.floor(i / 4) * .8, "ram");
  k.encaixe(nivel, 3.4, 0, -.95, "encaixe", { alto: .8 }); p.usar(0, -.95, 3.8, 1.1); v.dissipador(nivel, p, -3.9, -.9, { w: 1.3 }); v.dissipador(nivel, p, -2.5, -.9, { w: 1.3, peca: "regulador2" }); v.modulador(nivel, 3.4, p.T, -1.1, { w: 1.7, peca: "antena" }); p.usar(3.4, -1.1, 2, 1.2); [[2.2, -.6, .2, .44], [4.3, .1, .24, .5], [3.6, .1, .2, .42], [4.3, .9, .18, .36]].forEach((c) => p.capacitor(...c));
  entradas.forEach((x) => { k.nove(nivel, x, .5, F - .06, "entradas"); caixa(nivel, 1.2, .5, .6, fosco, x, p.T, F - .74, "entradas", .04); p.usar(x, F - .7, 1.5, .8); }); if (direta) { caixa(nivel, .8, .56, .8, fosco, 1.6, p.T, -1.5, "tomada", .05); tubo(nivel, .2, .12, prata, 1.6, p.T + .28, -1.94, "tomada").rotation.x = -Math.PI / 2; p.usar(1.6, -1.5, 1, 1); } caixa(nivel, .8, .5, .7, plastico("#e6e1d4", .5), 3.9, p.T, 3.7, "liga", .05); caixa(nivel, .36, .34, .3, plastico("#c8342a", .4), 3.9, p.T + .48, 3.7, "liga", .04); p.usar(3.9, 3.7, 1, .9); p.espalhar(60);

  // Carcaça: uma cunha preta com a faixa de alumínio no meio. Atrás, o lugar de guardar os controles
  const inclinado = (c, y = C) => { const g = new Group(); g.position.set(0, FRENTE - y, F); g.rotation.x = INC; c.add(g); return g; }, casca = camada(C, 2.2, { nome: "Carcaça" }), cima = inclinado(casca);
  perfil(casca, [[F, 0], [F, FRENTE - C], [ZB, topo(ZB)], [ZB, 0]], LARG, preto, 0, 0, 0, null, .08); [-1, 1].forEach((l) => perfil(casca, [[ZB + .1, 0], [ZB + .1, topo(ZB + .1)], [-F, topo(-F)], [-F, 0]], .3, preto, l * (LARG / 2 - .15), 0, 0, null, .07)); caixa(casca, LARG - .1, topo(-F) - .03, .3, preto, 0, 0, -F + .16, null, .06); caixa(casca, LARG - .4, .1, 3.7, fosco, 0, .3, (ZB - F) / 2, null, .02);
  entradas.forEach((x) => frontal(casca, comFuros(redondo(1.66, .64, .08, x, -.35), redondo(1.44, .5, .08, x, -.34)), .03, fosco, 0, 0, F - .005, null, .008)); repetir(cima, gCaixa(.06, .04, .5, .01), vao, Array.from({ length: 62 }, (_, i) => [(i - 30.5) * .155, -.006, -2.5]));
  caixa(cima, LARG + .04, .06, 2.5, prata, 0, -.01, -4.66, null, .02); k.plano(cima, LARG, 2.44, escovado(2000, 488, (g, w, h) => { g.textAlign = "left"; g.fillStyle = "#ffffff"; g.font = "900 104px Gabarito, sans-serif"; g.letterSpacing = "8px"; g.fillText("ATARI 5200", 120, h * .46); g.font = "700 40px Gabarito, sans-serif"; g.letterSpacing = "18px"; g.fillText("SUPERSYSTEM", 124, h * .66); ["#d8402e", "#e88a2a", "#e8c83a", "#4aa85a", "#3a7ad0"].forEach((c, i) => { g.fillStyle = c; g.fillRect(122 + i * 102, h * .77, 102, 11); }); }, { a: "#a9adb3", b: "#858a91", c: "#9a9fa6" }), 0, .054, -4.66);
  [-1, 1].forEach((l) => { caixa(cima, 2.96, .02, 1.86, vao, l * 3.44, -.012, -6.88, null, .005); repetir(cima, gCaixa(.11, .08, 1.84, .025), preto, Array.from({ length: 15 }, (_, i) => [l * 3.44 + (i - 7) * .2, .014, -6.88])); }); laje(cima, comFuros(redondo(3.8, 1.9, .1, 0, -6.88), redondo(3.36, 1, .06, 0, -6.95)), .1, preto, 0, -.01, 0, null, .035); caixa(cima, 3.4, .02, 1.04, vao, 0, -.012, -6.95, null, .004);
  laje(cima, redondo(1.24, .78, .06, 3.9, -3.02), .02, vao, 0, -.008, 0, null, .004); caixa(cima, 1.08, .1, .62, plastico("#26262a", .28, .02), 3.9, .005, -3.02, null, .04); k.letreiro(cima, "POWER", .15, "#ff5a48", 3.9, .108, -3.12, { peso: 800, espaco: 2 }); caixa(cima, .44, .015, .05, k.luz("#ff3a2a", 1.6), 3.9, .1, -2.84, null, .002);
  // Fio do outro controle, enrolado e guardado
  repetir(casca, new TorusGeometry(.92, .09, 8, 40).rotateX(Math.PI / 2), borracha("#17171a"), [0, 1, 2, 3].map((i) => [2.7 + (i % 2) * .08, .5 + i * .17, -3.9 + (i % 2) * .06]));

  // O controle guardado abre em duas partes. Por cima dele, a tampa do porta-controles
  const Y = C + .42, lado = (c) => { const q = new Group(); q.position.set(-2.2, 0, -3.86); q.rotation.y = Math.PI / 2; c.add(q); return q; }, anda = (x) => (a) => [x * a, 0, 0]; corpo5200(kit, lado(camada(Y, 4.2, { nome: "Controle", mover: anda(-1.3) })), CINCO, "pots", "folha"); tampa5200(kit, lado(camada(Y + .78, 5.6, { nome: "Tampa do controle", mover: anda(-1.3) })), CINCO, "bota");
  const porta = inclinado(camada(C + .01, 8.6, { nome: "Tampa do porta-controles" }), C + .01); laje(porta, redondo(LARG - .04, 3.94, .12, 0, -9.76), .14, preto, 0, -.02, 0, null, .05, 3); [-3, 3].forEach((x) => caixa(porta, 1.5, .03, .22, fosco, x, .11, -8.05, null, .01));
  const fita = inclinado(camada(C + .02, 6.6, { nome: "Cartucho", mover: anda(1.5) }), C + .02), corpo = plastico("#1b1b1f", .46); frontal(fita, redondo(3.1, 3.1, .14, 0, -1.15), .66, corpo, 0, 0, -7.28, null, .06); repetir(fita, gCaixa(2.7, .05, .7, .01), vao, [0, 1, 2].map((i) => [0, 2.52 - i * .12, -6.95])); k.adesivo(fita, 2.66, 1.78, .02, rotulo(760, 508, "centopeia", 3.4, { titulo: "CENTIPEDE", fundo: "#c9ccd1", cor: "#1d1d22", faixa: .22 }), 0, 1.18, -6.61);

  // Fora do console: a fonte e, no modelo de quatro entradas, a caixinha que troca a TV sozinha
  const fora = camada(0, 0, { nome: "Fonte de fora", solta: true }), linhas = ["ATARI 5200", "ENTRADA 120V 60Hz", "USE SÓ NESTE CONSOLE"], rabo = (pontos) => { cabo(fora, pontos, .09, borracha("#17171a"), "fonte").userData.fio = true; };
  if (direta) k.fonteDeFora(fora, 10.4, -3.6, -.25, { w: 2.9, h: 2, d: 4, etiqueta: "#c9cdd3", linhas, acesa: null, cabo: [[1.6, .7, -F - .1], [2, .4, -6.9], [5, .12, -7.6], [8.4, .2, -6.6], [10.1, .9, -5.8]], parede: [[11.2, .5, -5.5], [12.4, .12, -8], [14.4, .12, -10.4]] });
  else {
    const q = new Group(), al = metal("#b9bdc3", .34); q.position.set(8.4, 0, 1.2); q.rotation.y = -.3; fora.add(q); caixa(q, 3, .95, 2, plastico("#232327", .42, .1), 0, 0, 0, "caixinha", .1); k.plano(q, 2.5, 1.5, etiquetaTecnica(500, 300, ["TV / JOGO", "TROCA SOZINHA", "AO LIGAR O CONSOLE"], { fundo: "#d3d6da" }), 0, .956, 0, "caixinha"); [-.9, -.3].forEach((x) => tubo(q, .13, .3, al, x, .5, -1, "caixinha").rotation.x = -Math.PI / 2);
    k.fonteDeFora(fora, 10.8, -4.4, -.25, { w: 2.9, h: 2, d: 4, etiqueta: "#c9cdd3", linhas, acesa: null, cabo: [[8.4, .5, 2.2], [9.4, .14, 3.2], [11.4, .12, 1.6], [11.6, .3, -1], [11.2, .9, -2.3]], parede: [[11.6, .5, -6.3], [12.6, .12, -8.4], [14.6, .12, -10.6]] }); rabo([[1.6, .74, -F + .1], [2.2, .4, -6.9], [5.8, .12, -6.4], [6.8, .12, -2.6], [7.6, .4, -.1], [8.2, .5, .5]]);
  }
  return { saida: [3.4, .74, -F], porta: [entradas[0], .76, F], piso: [LARG, PROF], largo: 18, alto: 6.4, abre: 13, centro: 1.9, sobe: 2.6 };
};

export default {
  comodo,
  montar: criar(),
  controle: (k, g) => atari5200(k, g),
  cena: "centopeia",
  sobre: "Era quase um computador da Atari dentro de uma caixa de videogame, com quatro controles de uma vez e jogos bem perto do fliperama. O tropeço foi a alavanca, que não voltava sozinha para o meio.",
  ficha: [["Lançamento", "Novembro de 1982, nos Estados Unidos"], ["Preço", "269 dólares"], ["Processador", "6502C, 1,79 MHz"], ["Memória", "16 KB"], ["Controles", "Até quatro, com alavanca e doze teclas"]],
  dentro: ["De cima para baixo: a tampa do porta-controles, o cartucho, um controle aberto em dois, a carcaça, a placa-mãe e a base.", "Ele é enorme por causa do porta-controles: a parte de trás é uma garagem, com lugar para os controles e os fios."],
  defeitos: [
    { titulo: "O atirador anda sozinho para um lado", nome: "Borracha da alavanca", falha: "Não volta ao meio", peca: "bota", tela: "desliza", texto: "Só esta sanfona de borracha empurra a alavanca de volta. Com a idade ela endurece ou rasga, e o controle fica torto.", conserto: "Abra o controle e troque a borracha por uma nova. Depois, acerte o meio girando os dois medidores de baixo." },
    { titulo: "O botão de tiro não responde", nome: "Folha de contatos", falha: "Oxidou", peca: "folha", tela: "semtiro", texto: "É o defeito mais famoso dele. As trilhas desta folha mole escurecem com o tempo, e os botões e as teclas vão parando.", conserto: "Limpe cada bolinha com borracha de apagar e álcool isopropílico. Hoje há folhas novas com contatos de ouro." },
    { titulo: "Ligou, mas a TV só mostra chuvisco", nome: "Caixinha da antena", falha: "Não troca mais sozinha", peca: "caixinha", tela: "chuvisco", texto: "Ela percebe que o console ligou e tira a TV da antena. A força também passa por ela, pelo mesmo fio da imagem.", conserto: "Uma caixinha comum não serve. O jeito é achar outra igual ou adaptar o console para a fonte entrar direto nele." },
    { titulo: "A luz acende, mas a tela fica preta", nome: "Reguladores de 5 volts", falha: "Um dos dois queimou", peca: "regulador2", tela: "apagado", texto: "São dois, e cada um cuida de uma parte da placa. Se um queima, metade dos chips liga e a outra metade não.", conserto: "Meça os dois: cada um tem que soltar 5 volts. Troque o ruim por um 7805, que é fácil de achar." },
    { titulo: "Pedaços da imagem piscam fora do lugar", nome: "Processador", falha: "Lote com defeito", peca: "processador", tela: "blocos", texto: "Uma leva de processadores do fim de 1982 se atrapalhava em alguns jogos. A Atari avisou as oficinas em 1983.", conserto: "O conserto oficial eram duas pecinhas: um resistor e um capacitor ao lado do chip. Trocar o processador também resolve." },
    { titulo: "As cores saíram todas trocadas", nome: "Chip das cores", falha: "Mau contato ou queimado", peca: "gtia", tela: "cores", texto: "O GTIA pinta a tela. Quando ele falha, o jogo roda normal, mas com as cores erradas ou sem cor nenhuma.", conserto: "Ele fica em um soquete: tire e encaixe de novo. Se não mudar nada, troque o chip." },
  ],
};
