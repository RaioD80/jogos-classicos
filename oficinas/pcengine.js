// PC Engine, de 1987: o menor console de mesa já feito. Um quadradinho branco, com o cartão do jogo entrando pela frente.
import { Group, Shape, circulo, comFuros, curvas, redondo, rotulo } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas } from "../pecas-antigas.js";
import { nec } from "../controles-raros.js";
import comodo from "../comodos/inverno89.js";
import "../cenas/cabecudo.js";

const W = 2.84, D = 2.88, H = 1.58, C = .46, CX = 1.32, CZ = .04, VAO = .43, TOPO = H - C; // W e D: metade da largura e do fundo. C: onde a tampa encontra a base. CX e CZ: o canal do cartão
const corpo = (f = 0) => redondo(2 * (W - f), 2 * (D - f), .3);
// Tampo com o canal do cartão aberto na frente
const tampo = () => curvas([-W + .3, D], [W - .3, D], [W - .08, D, W, D - .08, W, D - .3], [W, -D + .3], [W, -D + .08, W - .08, -D, W - .3, -D], [CX, -D], [CX, -CZ], [-CX, -CZ], [-CX, -D], [-W + .3, -D], [-W + .08, -D, -W, -D + .08, -W, -D + .3], [-W, D - .3], [-W, D - .08, -W + .08, D, -W + .3, D]);
const meiaLua = (r, z) => { const s = new Shape(); s.absarc(0, -z, r, 0, Math.PI, false); s.lineTo(r, -z); return s; };
const arco = (r1, r2, a, b) => { const s = new Shape(); s.absarc(0, 0, r2, a, b, false); s.absarc(0, 0, r1, b, a, true); return s; };
export const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
/** O jogo em cartão, do tamanho de um cartão de banco, com 2 mm de grossura. z: o meio dele. */
export const cartao = (k, pai, y, z, { x = 0, cor = "#f1efe8", titulo = "BONK'S ADVENTURE", fundo = "#f6a22c" } = {}) => {
  const g = new Group(), P = "cartucho"; g.position.set(x, y, z); pai.add(g); k.laje(g, redondo(2.25, 3.48, .13), .085, k.plastico(cor, .34, .03), 0, 0, 0, P, .02, 3); k.repetir(g, k.gCaixa(.034, .006, .36, .001), k.metal("#e0b04a", .24), Array.from({ length: 38 }, (_, i) => [(i - 18.5) * .052, .084, -1.5]), P);
  k.plano(g, 2.05, 2.06, rotulo(620, 620, "cabecudo", 24.7, { titulo, fundo, cor: "#2a1030", faixa: .2 }), 0, .088, .62, P); k.repetir(g, k.gCaixa(1.9, .012, .03, .004), k.plastico("#9a978d", .5), [0, 1, 2].map((i) => [0, .083, -.56 - i * .1]), P);
};
/** O cartão sai para a frente e só depois sobe. */
export const saiDoCanal = (sobe, longe) => (v) => [0, sobe * (suave(.24, 1, v) - v), longe * suave(0, .3, v)];
/** Encaixe do cartão: fica deitado, com os 38 contatos virados para a frente. y: a altura do cartão. */
export const encaixeDeCartao = (k, pai, p, x, y, z) => { const m = k.plastico("#232429", .5, .05), E = "encaixe"; k.caixa(pai, 2.74, y - p.T - .01, .66, m, x, p.T, z, E, .03); k.caixa(pai, 2.74, .2, .62, m, x, y + .1, z - .02, E, .04); [-1, 1].forEach((l) => k.caixa(pai, .2, .4, .66, m, x + l * 1.27, y - .12, z, E, .03)); k.caixa(pai, 2.34, .14, .3, k.liso("#060607", .95), x, y - .02, z + .1, E, .01); k.repetir(pai, k.gCaixa(.034, .03, .2, .006), k.metal("#e6b64e", .24), Array.from({ length: 38 }, (_, i) => [x + (i - 18.5) * .052, y + .06, z + .26]), E); p.usar(x, z, 3, 1); };
/** Tomada redonda do controle, vista de frente. */
export const tomadaRedonda = (k, pai, p, x, y, z, peca = "controle") => { const q = new Group(); q.position.set(x, y, z); q.rotation.x = Math.PI / 2; pai.add(q); k.caixa(pai, .74, y - p.T + .3, .7, k.plastico("#1b1c20", .5, .05), x, p.T, z - .46, peca, .04); k.tubo(q, .29, .14, k.metal("#c9ccd1", .28), 0, -.12, 0, peca); k.tubo(q, .25, .02, k.liso("#0b0b0d", .8), 0, .012, 0, peca); k.repetir(q, k.gTubo(.022, .05), k.metal("#e9c66a", .25), [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = .5 + i * .76; return [i > 6 ? 0 : Math.cos(a) * .15, .025, i > 6 ? 0 : Math.sin(a) * .15]; }), peca); k.caixa(q, .09, .03, .12, k.plastico("#1b1c20", .5), 0, .026, .17, peca, .01); p.usar(x, z - .4, .9, 1); };

/** cores: { corpo, chave, tinta, nome: [[texto, altura, z, espaço]], av }. av: saída de vídeo no lugar da antena. */
export const criar = ({ corpo: cor = "#e9e6dc", risco = "#b9b3a2", chave = "#2f9c58", tinta = "#cf3540", nome = [["PC Engine", .62, -1.06, 0]], av = false, pad = {}, cartaoCor = "#f1efe8", verde = "#2f6a3c", claro = "#4b9058", fonte = ["PC ENGINE", "ENTRADA 100V 50/60Hz", "SAÍDA 9V"] } = {}) => ({
  controle: (k, g) => nec(k, g, pad),
  montar(kit) {
    const k = modernas(kit), v = antigas(k), { camada, laje, repetir, caixa, tubo, plastico, liso, metal, borracha, letreiro, gCaixa, gTubo } = k, m = plastico(cor, .46, .08), vao = liso("#08080a", .95), preto = plastico("#17181b", .5, .05), vinco = plastico(risco, .6);
    const fundo = camada(0, -1.7, { nome: "Base" }); laje(fundo, corpo(.05), .1, m, 0, 0, 0, null, .04, 3); laje(fundo, comFuros(corpo(.05), corpo(.17)), C - .06, m, 0, .05, 0, null, .02); repetir(fundo, gTubo(.2, .08), borracha("#1a1a1c"), [[-2.3, -2.3], [2.3, -2.3], [-2.3, 2.3], [2.3, 2.3]].map(([x, z]) => [x, -.04, z])); repetir(fundo, gTubo(.14, .3), m, [[-2.3, -1.6], [2.3, -1.6], [-2.3, 1.5], [2.3, 1.5]].map(([x, z]) => [x, .09, z]));

    // Placa-mãe: os três chips da NEC e da Hudson, e as tomadas em volta
    const nivel = camada(.5, 1, { nome: "Placa-mãe" }), p = k.placa(nivel, 5.16, 5.2, 0, -.02, { semente: 87, verde, claro }), Y = H - VAO + .1 - .5; encaixeDeCartao(k, nivel, p, 0, Y, -1.24); tomadaRedonda(k, nivel, p, 1.9, .62, D + .03);
    [["HuC6280", "7,16 MHz", .92, .92, -.95, .2, "processador", 4], ["HuC6270", "VÍDEO", .92, .92, .25, .2, "video", 4], ["HuC6260", "CORES", .78, .78, 1.35, .16, "cores", 4]].forEach((c) => p.chip(...c)); p.chip("RAM", "8 KB", .5, .94, -1.05, 1.34, "ram", 2); [-.28, .42].forEach((x) => p.chip("VRAM", "32 KB", .5, .94, x, 1.34, "memoria", 2)); p.chip("74HC", "", .5, .24, 1.3, 1.02, null, 2);
    caixa(nivel, .92, .3, .44, metal("#c3c7cc", .34), -1.9, p.T, 2.28, "chave", .03); caixa(nivel, .8, .06, .05, vao, -1.9, .36, D - .01, "chave", .01); caixa(nivel, .3, .17, .62, plastico(chave, .34, .03), -2.08, .31, D - .2, "chave", .04); p.usar(-1.9, 2.3, 1.1, .7);
    // Atrás: a força, o conector grande dos acessórios e a saída para a TV
    caixa(nivel, .56, .46, .6, preto, -2.08, p.T, -2.3, "tomada", .04); tubo(nivel, .16, .1, metal("#c9ccd1", .3), -2.08, p.T + .24, -2.64, "tomada").rotation.x = -Math.PI / 2; p.usar(-2.08, -2.3, .8, .8); caixa(nivel, 2, .42, .42, preto, -.22, p.T, -2.38, "expansao", .03); repetir(nivel, gCaixa(.03, .05, .05, .006), metal("#e0b04a", .25), Array.from({ length: 46 }, (_, i) => [-1.1 + (i % 23) * .08, p.T + (i > 22 ? .26 : .12), -2.61]), "expansao"); p.usar(-.22, -2.4, 2.1, .6);
    if (av) { caixa(nivel, .74, .5, .6, preto, 1.72, p.T, -2.3, "saida", .04); const q = new Group(); q.position.set(1.72, p.T + .26, -2.6); q.rotation.x = -Math.PI / 2; nivel.add(q); tubo(q, .25, .06, metal("#c9ccd1", .28), 0, 0, 0, "saida"); tubo(q, .21, .02, vao, 0, .05, 0, "saida"); p.usar(1.72, -2.3, .9, .8); } else { v.modulador(nivel, 1.72, p.T, -2.14, { w: 1.3, d: .74, h: .46, peca: "antena" }); p.usar(1.72, -2.1, 1.5, 1); }
    // O regulador esquenta: vai deitado na chapa de alumínio, e o fusível fica ao lado
    caixa(nivel, .98, .05, .9, metal("#c8ccd1", .34), -2, p.T, -1.16, "regulador", .01); repetir(nivel, gCaixa(.05, .26, .86, .01), metal("#c8ccd1", .34), [0, 1, 2].map((i) => [-2.42 + i * .1, p.T + .03, -1.16]), "regulador"); caixa(nivel, .4, .17, .42, preto, -1.86, p.T + .04, -1.02, "regulador", .03); tubo(nivel, .06, .03, metal("#eceef0", .2), -1.86, p.T + .05, -1.4, "regulador"); p.usar(-2, -1.16, 1.1, 1);
    const F = "fusivel", vidro = tubo(nivel, .075, .42, metal("#dfe6ea", .12), -2.28, p.T + .12, -.2, F); vidro.rotation.z = -Math.PI / 2; [-2.32, -1.86].forEach((x) => { tubo(nivel, .095, .12, metal("#d8b45a", .25), x, p.T + .12, -.2, F).rotation.z = -Math.PI / 2; caixa(nivel, .05, .16, .2, metal("#b9bdc2", .4), x + .06, p.T, -.2, F, .01); }); p.usar(-2.06, -.2, .9, .4); [[2.1, -.7], [2.1, -.26], [1.76, -.5]].forEach(([x, z]) => p.capacitor(x, z, .13, .32)); p.capacitor(-2.2, .9, .16, .36, null); p.capacitor(2.2, 1, .14, .34, null); p.espalhar(34);

    const casca = camada(C, 3.2, { nome: "Carcaça" }), y = TOPO, R = "carcaca"; laje(casca, comFuros(corpo(), corpo(.13)), y - VAO + .02, m, 0, 0, 0, R, .012); laje(casca, tampo(), VAO, m, 0, y - VAO, 0, R, .06, 4); laje(casca, redondo(2 * CX + .1, D - CZ - .02, .02, 0, (D + CZ) / 2), .06, m, 0, y - VAO - .05, 0, R, .01);
    // O canal: a boca escura, os frisos e o degrau com a meia-lua para o dedo
    caixa(casca, 2.42, .2, .06, vao, 0, y - VAO + .06, CZ + .02, null, .01); repetir(casca, gCaixa(.05, .1, 1.36, .015), m, Array.from({ length: 11 }, (_, i) => [(i - 5) * .22, y - VAO, .8]), R); laje(casca, curvas([-CX + .03, -D + .01], [-CX + .03, -1.5], [CX - .03, -1.5], [CX - .03, -D + .01], [.66, -D + .01], [.66, -2.3], [.66, -1.94, .36, -1.64, 0, -1.64], [-.36, -1.64, -.66, -1.94, -.66, -2.3], [-.66, -D + .01]), .1, m, 0, y - VAO, 0, R, .03, 3); laje(casca, curvas([-.13, -1.2], [0, -.94], [.13, -1.2]), .012, liso(tinta, .4), 0, y - VAO + .1, 0, null, 0);
    laje(casca, meiaLua(2.5, .04), .035, m, 0, y - .006, 0, R, .022, 3); laje(casca, arco(2.5, 2.54, 0, Math.PI), .006, vinco, 0, y + .001, -CZ, null, 0); nome.forEach(([t, h, z, e, x = 0]) => letreiro(casca, t, h, tinta, x, y + .032, z, { peso: 900, espaco: e, italico: true }));
    const L = W - CX - .06; repetir(casca, gCaixa(L, .07, .12, .03), m, [-1, 1].flatMap((l) => [0, 1, 2, 3].map((i) => [l * (CX + .05 + L / 2), y - .025, .5 + i * .2])), R); repetir(casca, gCaixa(.06, .46, .12, .025), m, [-1, 1].flatMap((l) => [0, 1, 2, 3].map((i) => [l * (W - .01), y - .44, .5 + i * .2])), R); repetir(casca, gCaixa(.045, .02, .5, .008), vao, [-1, 1].map((l) => [l * 2.06, y - .012, 2.2])); repetir(casca, gCaixa(.34, .02, .045, .008), vao, [-1, 1].map((l) => [l * 2.24, y - .012, 1.94]));
    repetir(casca, gCaixa(.07, .12, .1, .01), vao, Array.from({ length: 15 }, (_, i) => [(i - 7) * .2, y - .1, -D + .03])); k.frontal(casca, redondo(1, .24, .08, 0, 0), .03, vao, -1.9, .4, D - .006, null, .005); k.frontal(casca, circulo(.36), .03, preto, 1.9, .66, D - .004, null, .01); [[-2.08, .62], [-.22, 2.1], [1.72, .84]].forEach(([x, w]) => k.frontal(casca, redondo(w, .5, .05), .04, vao, x, .32, -D - .02, null, .01));
    cartao(k, camada(H - VAO + .1, 5.4, { nome: "Cartão do jogo", mover: saiDoCanal(5.4, 1.9) }), 0, .5, { cor: cartaoCor });
    k.fonteDeFora(camada(0, 0, { solta: true }), 9.4, -3.9, -.34, { w: 2, h: 1.6, d: 2.7, etiqueta: "#c9c5ba", linhas: fonte, acesa: null, cabo: [[-2.08, .8, -D - .1], [-2.1, .4, -D - .8], [-.6, .12, -D - 1.5], [5.4, .12, -D - 1.8], [8.6, .5, -5.1]], parede: [[9.9, .4, -5.3], [11.4, .12, -5.9], [13.4, .12, -6.1], [14.4, -.5, -7.4]] });
    return { saida: [1.72, .84, -D], porta: [1.9, 1.14, D], piso: [W * 2, D * 2], inteiro: true, largo: 8.8, alto: 4.2, abre: 7.4, centro: .9, sobe: 1.7 };
  },
});

export default {
  comodo,
  ...criar({ pad: { turbo: false } }),
  cena: "cabecudo",
  sobre: "Feito pela Hudson com a NEC, chegou ao Japão em 30 de outubro de 1987. Cabe na palma da mão: é o menor console de mesa já feito. No Japão, vendeu mais do que o Mega Drive.",
  ficha: [["Lançamento", "30 de outubro de 1987, no Japão"], ["Preço", "24.800 ienes"], ["Processador", "HuC6280 de 7,16 MHz"], ["Jogo", "Cartão fino, o HuCard"], ["Vendidos", "5,8 milhões no Japão"]],
  dentro: ["De cima para baixo: o cartão do jogo, a carcaça, a placa-mãe e a base. É tudo bem junto, por isso ele é tão pequeno.", "O processador cuida também do som. Outros dois chips desenham a imagem e escolhem as cores."],
  defeitos: [
    { titulo: "O controle para de responder", nome: "Tomada do controle", falha: "Solda trincada", peca: "controle", tela: "controle", texto: "É o defeito mais comum da família. De tanto pôr e tirar o plugue, a solda racha embaixo da tomada.", conserto: "Abra o console e refaça a solda de cada pino. É um conserto rápido e barato." },
    { titulo: "O jogo abre todo embaralhado", nome: "Encaixe do cartão", falha: "Contatos sujos", peca: "encaixe", tela: "blocos", texto: "O cartão tem 38 contatos bem finos. Basta um pouco de sujeira em um deles para o jogo travar ou nem abrir.", conserto: "Limpe os contatos do cartão com álcool isopropílico. Depois coloque e tire o cartão algumas vezes." },
    { titulo: "Ligo e não acontece nada", nome: "Fusível", falha: "Queimou", peca: "fusivel", tela: "apagado", texto: "Uma fonte errada, de outro console, queima o fusível na hora. Às vezes o regulador vai junto.", conserto: "Troque o fusível por outro igual e confira o regulador. Antes de ligar, veja se a fonte é mesmo a dele." },
    { titulo: "A TV não acha o console", nome: "Saída de antena", falha: "Canal do Japão", peca: "antena", tela: "semsinal", texto: "Este modelo só tem saída de antena, em canais do Japão. Muitas TVs de fora nem chegam a mostrar a imagem.", conserto: "O conector de trás também tem a imagem limpa. Um acessório ou um fio soldado ali leva o vídeo para a TV." },
    { titulo: "A imagem treme e escurece", nome: "Capacitores", falha: "Secaram", peca: "capacitores", tela: "tremendo", texto: "São peças de mais de 35 anos. Quando secam, a força dentro do console fica instável.", conserto: "Troque todos de uma vez, respeitando o lado de cada um. Um técnico faz isso em pouco tempo." },
    { titulo: "O branco ficou amarelo", nome: "Carcaça", falha: "Amarelou", peca: "carcaca", tinta: "#d9b25c", tela: null, texto: "O plástico branco escurece com o calor, o ar e a luz. Não atrapalha o jogo, mas muda a cara dele.", conserto: "Tem quem clareie com água oxigenada e luz. Cuidado: o amarelo costuma voltar, e o plástico pode ficar mais fraco." },
  ],
};
