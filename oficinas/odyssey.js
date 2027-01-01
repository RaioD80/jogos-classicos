// Odyssey da Philips (Odyssey² nos Estados Unidos, Videopac na Europa), por dentro e por fora.
import { Group, redondo, comFuros, rotulo, textura } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas } from "../pecas-antigas.js";
import { odyssey } from "../controles-antigos.js";
import comodo from "../comodos/escritorio83.js";
import "../cenas/comecome.js";

const LARG = 12.8, PROF = 8.8, F = PROF / 2, CHAO = .9, BAIXO = .5, ALTO = 1.2, INC = Math.atan2(ALTO - BAIXO, PROF);
const FILEIRAS = [[..."0123456789"], ["+", "−", "×", "÷", "=", "YES", "NO", "CLEAR", "ENTER", "RESET"], [..."QWERTYUIOP"], [..."ASDFGHJKL?"], [..."ZXCVBNM.", "SPACE"]];

/** Teclado impresso, sem teclas de verdade. w e h: tamanho em unidades. */
export const teclado = (w, h, { fundo = "#161619", tecla = "#202024", risco = "#e4e6e2", letra = "#f2f3ee", forte = "#c9281f", raio = 16 } = {}) => textura(Math.round(w * 170), Math.round(h * 170), (g, L, A) => {
  g.fillStyle = fundo; g.fillRect(0, 0, L, A); g.textAlign = "center"; g.textBaseline = "middle"; const px = (L - 40) / 10, py = (A - 32) / 5;
  FILEIRAS.forEach((nomes, j) => nomes.forEach((n, i) => {
    const larga = n === "SPACE" ? 2 : 1, x = 20 + i * px + 7, y = 16 + j * py + 8, a = px * larga - 14, b = py - 16, palavra = n.length > 1, quente = n === "RESET";
    const c = g.createLinearGradient(0, y, 0, y + b); c.addColorStop(0, quente ? "#e24a3c" : "#34343a"); c.addColorStop(1, quente ? forte : tecla); g.fillStyle = c; g.beginPath(); g.roundRect(x, y, a, b, raio); g.fill(); g.strokeStyle = risco; g.lineWidth = 4.5; g.stroke();
    g.fillStyle = letra; g.font = `${palavra ? 800 : 700} ${palavra ? 30 : 50}px Gabarito, sans-serif`; g.fillText(n, x + a / 2, y + b / 2 + 3, a - 16);
  }));
});

/** Cartucho com a alça em cima. */
export function cartucho(kit, pai, x, z) {
  const { laje, caixa, adesivo, plastico } = kit, preto = plastico("#1b1b1f", .42), fosco = plastico("#2b2b30", .5), m = laje(pai, redondo(3.8, 2.9, .14), .72, preto, x, 1.45, z - .36, null, .05); m.rotation.x = Math.PI / 2;
  const a = laje(pai, comFuros(redondo(2.7, .95, .24), redondo(1.9, .4, .16, 0, .04)), .42, fosco, x, 3.24, z - .21, null, .05); a.rotation.x = Math.PI / 2; caixa(pai, 3.2, .1, .03, fosco, x, .26, z + .36, null, .01);
  adesivo(pai, 3.3, 2.1, .02, rotulo(1000, 636, "comecome", 2.3, { titulo: "COME-COME", fundo: "#e8482c", cor: "#fff6dc", faixa: .24 }), x, .52, z + .365);
}

/** Fonte de dentro: o transformador, o regulador no dissipador e os capacitores, em uma placa só dela. */
export function fonteDeDentro(k, v, pai, x, z, d = 6.8) {
  const q = k.placa(pai, 3.1, d, x, z, { semente: 33, verde: "#a07a42", claro: "#b48f55" }); v.trafo(pai, x, q.T, z - d / 2 + 1.2, { w: 1.9, h: 1.2, d: 1.5, peca: "trafo" }); q.usar(x, z - d / 2 + 1.2, 3, 2); v.dissipador(pai, q, x, z + .4, { w: 1.9, h: .74 });
  [[-.8, 1.5, .34, .58], [.1, 1.55, .26, .54], [.85, 1.5, .22, .5], [-.5, 2.4, .2, .4]].forEach(([a, c, r, h]) => q.capacitor(x + a, z + c, r, h)); [0, 1, 2, 3].forEach((i) => k.caixa(pai, .3, .09, .11, k.liso("#1b1c1f", .5), x + .3 + i % 2 * .5, q.T, z + 2.3 + (i > 1 ? .4 : 0), null, .02)); q.espalhar(8); return q;
}

/** Console inteiro. Os modelos mudam de cor, de teclado, de chips e do que vai impresso em cima. */
export const montarCom = ({ cor = "#a9adb0", fundo = "#8b9094", brilho = .42, quina = .16, teclas, chips, verde = "#2f6a3a", claro = "#478a50", semente = 78, aro = "#c4c8cc", impresso }) => (kit) => {
  const k = modernas(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, perfil, bandeja, letreiro, plastico, liso, metal, borracha, gCaixa, gTubo } = k, prata = k.prateado(cor, brilho), preto = plastico("#1a1a1e", .44), fosco = plastico("#131316", .6), vao = liso("#060607", .95), CREME = "#eef0ec", inclinado = (c, y) => { const g = new Group(); g.position.y = y; g.rotation.x = INC; c.add(g); return g; }, meio = (BAIXO + ALTO) / 2;

  const base = camada(0, -2.9, { nome: "Base" }); bandeja(base, LARG, PROF, .22, CHAO, k.prateado(fundo, brilho + .04)); repetir(base, gTubo(.34, .12), borracha("#17171a"), [[-5.4, -3.6], [5.4, -3.6], [-5.4, 3.6], [5.4, 3.6]].map(([x, z]) => [x, -.04, z]));
  const tras = new Group(); tras.position.z = -F; tras.rotation.y = Math.PI; base.add(tras); tubo(tras, .2, .08, metal("#d9dce0", .25), -4.3, .5, .02).rotation.x = Math.PI / 2; [1.4, 3].forEach((x) => { tubo(tras, .24, .05, fosco, x, .48, .02).rotation.x = Math.PI / 2; }); repetir(tras, gCaixa(.1, .4, .05, .01), vao, Array.from({ length: 12 }, (_, i) => [4 + i * .17, .28, .01]));

  fonteDeDentro(k, v, camada(.3, -1.9, { nome: "Fonte de dentro" }), -4.45, .2);
  const nivel = camada(.3, -.7, { nome: "Placa-mãe" }), p = k.placa(nivel, 8.6, 7, 1.7, .2, { semente, verde, claro }); k.encaixe(nivel, 4.1, 0, -2.2, "encaixe"); p.usar(0, -2.2, 4.5, 1.2); v.modulador(nivel, 4.3, p.T, -2.55, { w: 1.7 }); p.usar(4.3, -2.55, 2, 1.3); chips.forEach((c) => p.chip(...c)); tomadaDaFita(k, nivel, p, 3.3, -.9); p.espalhar(52);

  // Tampa: a fenda do cartucho atrás, e um rebaixo para o teclado na frente
  const tampa = camada(CHAO + .01, 1.5, { nome: "Tampa" }); perfil(tampa, [[F, 0], [F, BAIXO], [-F, ALTO], [-F, 0]], LARG, prata, 0, 0, 0, null, quina); const gl = inclinado(tampa, meio);
  laje(gl, comFuros(redondo(9.7, 4.95, .22, 0, 1.45), redondo(9.1, 4.4, .1, 0, 1.45)), .07, fosco, 0, -.01, 0, null, .02); laje(gl, comFuros(redondo(9.14, 4.44, .1, 0, 1.45), redondo(9, 4.3, .08, 0, 1.45)), .075, metal(aro, .3), 0, -.005, 0, null, .01);
  laje(gl, comFuros(redondo(6.3, 1.9, .14, 0, -2.4), redondo(4.1, 1, .06, 0, -2.3)), .1, fosco, 0, -.02, 0, null, .03); caixa(gl, 4.1, .02, 1, vao, 0, .005, -2.3, null, .005); [-1, 1].forEach((l) => caixa(gl, 4.06, .03, .44, preto, 0, .03, -2.3 + l * .26, null, .01)); impresso({ k, gl, fosco, CREME });

  // O teclado é uma folha colada por cima. A fita dele desce por uma fresta até a placa.
  folhaDoTeclado(k, inclinado(camada(CHAO + .01, 2.9, { nome: "Teclado" }), meio), 0, 1.45, 8.9, 4.2, teclado(8.9, 4.2, teclas), 3.3);
  cartucho(kit, camada(CHAO + ALTO - .35, 4.3, { nome: "Cartucho" }), 0, -2.3);
  return { saida: [4.3, .5, -F], porta: [-3, .48, -F], piso: [LARG, PROF], largo: 16.4, alto: 5.8, abre: 10, centro: 1.5, sobe: 1.5 };
};
/** A folha impressa com a fita de contatos atrás. A fita acende junto, mas a seta mira só na folha. */
export function folhaDoTeclado(k, g, x, z, w, d, desenho, xf) {
  const T = "teclado", { laje, caixa, repetir, gCaixa, liso } = k; laje(g, redondo(w + .08, d + .08, .08, x, z), .05, k.plastico("#1a1a1e", .44), 0, .01, 0, T, .01); k.plano(g, w, d, desenho, x, .075, z, T, { roughness: .34 });
  const zf = z - d / 2 + .1, fita = caixa(g, 2.6, .95, .025, k.translucido("#e9e2cc", .92, .5), xf, -.96, zf, T, .005); fita.userData.fio = true; repetir(g, gCaixa(.045, .9, .01, .002), liso("#8a8f96", .4), Array.from({ length: 15 }, (_, i) => [xf - 1.15 + i * .164, -.94, zf + .015]), T); g.children.at(-1).userData.fio = true;
}
/** Onde a fita do teclado encaixa na placa. */
export function tomadaDaFita(k, pai, p, x, z) { k.caixa(pai, 2.9, .3, .36, k.plastico("#efeadb", .5), x, p.T, z, "fita", .03); k.repetir(pai, k.gCaixa(.06, .06, .2, .01), k.metal("#d9b25a", .3), Array.from({ length: 15 }, (_, i) => [x - 1.35 + i * .19, p.T + .3, z]), "fita"); p.usar(x, z, 3.1, .6); }

const montar = montarCom({
  chips: [["P8048H", "PROCESSADOR", 2.3, .72, -1, .9, "processador"], ["INTEL", "VÍDEO E SOM", 2.3, .72, 1.9, .9, "video"], ["6810", "MEMÓRIA", 1.4, .7, 4.6, .9], ["74LS365", "CONTROLES", 1.1, .42, 4.9, 0, "chip365"], ["74LS156", "", 1, .42, 4.4, 2.3], ["74LS00", "", .9, .42, -1.6, 2.3]],
  impresso({ k, gl, fosco, CREME }) {
    const { laje, caixa, letreiro, plastico } = k; letreiro(gl, "CARTUCHO", .15, CREME, 0, .085, -1.6, { espaco: 5 }); [-4.75, 4.75].forEach((x) => laje(gl, redondo(2.5, 1.15, .1, x, -2.6), .05, fosco, 0, -.01, 0, null, .015));
    letreiro(gl, "PHILIPS", .2, CREME, -4.75, .046, -2.84, { peso: 700, espaco: 5 }); letreiro(gl, "ODYSSEY", .4, CREME, -4.75, .046, -2.42, { peso: 800, espaco: 3, italico: true }); caixa(gl, .95, .16, .55, plastico("#c9281f", .36), 4.3, .02, -2.6, null, .05); letreiro(gl, "POWER", .17, CREME, 5.36, .046, -2.6, { espaco: 2 });
  },
});

export default {
  comodo,
  montar,
  cena: "comecome",
  sobre: "É o rival do Atari que vinha com um teclado inteiro. Saiu nos Estados Unidos em 1978 e chegou ao Brasil pela Philips em maio de 1983, com jogos traduzidos. Aqui ele fez mais sucesso do que na Europa.",
  ficha: [["Lançamento", "1978. No Brasil, maio de 1983"], ["Processador", "Intel 8048"], ["Memória", "64 bytes, mais 128 de apoio"], ["Jogo", "Cartucho com alça"], ["Controles", "Dois, com alavanca e um botão"]],
  dentro: ["De cima para baixo: o cartucho, o teclado, a tampa, a placa-mãe, a fonte e a base.", "O teclado parece de verdade, mas não tem tecla nenhuma. São duas folhas finas com trilhas de metal, que se encostam quando o dedo aperta."],
  defeitos: [
    { titulo: "Ele liga, mas não deixa escolher o jogo", nome: "Teclado", falha: "Trilha interrompida", peca: "teclado", tela: "aviso", aviso: ["SELECT GAME"], texto: "O console abre pedindo o número do jogo. Se a cola entre as duas folhas do teclado estraga as trilhas, o número não entra e ele fica parado nessa tela.", conserto: "Refaça as trilhas com tinta condutora de prata. Não use solda, que derrete a folha." },
    { titulo: "O bichinho sobe sozinho", nome: "Chip dos controles", falha: "Queimou", peca: "chip365", tela: "controle", texto: "Este chip pequeno lê os dois controles. Trocar o fio do controle com o console ligado pode queimar uma das entradas, e o jogo acha que a alavanca está sempre para cima.", conserto: "Troque o chip 74LS365. É uma peça comum e barata, mas precisa de solda." },
    { titulo: "A tela enche de quadrados sem sentido", nome: "Fenda do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "blocos", texto: "Os contatos da fenda escurecem com os anos. O console lê o cartucho pela metade e desenha qualquer coisa.", conserto: "Limpe os contatos do cartucho e da fenda com álcool isopropílico. Encaixe e tire algumas vezes." },
    { titulo: "Não liga", nome: "Regulador de tensão", falha: "Queimou com o calor", peca: "regulador", tela: "apagado", texto: "A fonte fica dentro do console e transforma a energia da tomada em 5 volts. O regulador, preso na chapa de metal, esquenta bastante e um dia para.", conserto: "Meça a saída com um multímetro. Se não der 5 volts, troque o regulador e passe pasta térmica nova." },
    { titulo: "A imagem chega cheia de chuvisco", nome: "Saída de antena", falha: "Solda trincada", peca: "antena", tela: "borrado", texto: "O Odyssey manda a imagem por um canal de TV. Cada vez que o cabo entra e sai, a solda desta caixinha sofre um pouco.", conserto: "Refaça a solda do conector e sintonize o canal de novo. Muita gente instala uma saída de vídeo melhor." },
    { titulo: "Faixas escuras sobem pela tela", nome: "Capacitores", falha: "Secaram com o tempo", peca: "capacitores", tela: "zumbido", texto: "Eles alisam a energia que vem da tomada. Depois de quarenta anos o líquido de dentro seca, e a imagem ganha faixas e um zumbido.", conserto: "Troque os capacitores por novos do mesmo valor, com o lado certo para cada perna." },
  ],
};
