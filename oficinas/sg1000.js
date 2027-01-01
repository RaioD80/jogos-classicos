// SG-1000, de 1983: o primeiro console da Sega. Uma caixa branca que se abre para a frente, com uma faixa azul e a alavanca presa no fio.
import { Group, circulo, comFuros, curvas, redondo, rotulo, textura } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas, inclina } from "../pecas-antigas.js";
import { semMira } from "../pecas-portateis.js";
import { sega83 } from "../controles-raros.js";
import { RepeatWrapping, ShapeGeometry } from "../lib/three.js";
import comodo from "../comodos/varanda83.js";
import "../cenas/jardim.js";

const T = 3.2, A = 5.2, B = 5.9, C = .44, DESCE = .15, INC = Math.atan(DESCE), altura = (z) => 1.78 - DESCE * (z + T); // T: metade do fundo. A e B: metade da largura, atrás e na frente. DESCE: quanto o tampo baixa para a frente
// Contorno visto de cima. f encolhe por igual
const corpo = (f = 0) => curvas([-4.5 + f * .7, T - f], [4.5 - f * .7, T - f], [A - f, T - .7 - f * .4], [A - f, 1], [A + .16 - f, .82], [B - f, -2.4], [B + .05 - f, -2.86, B - .2 - f, -T + f, B - .7 - f, -T + f], [-B + .7 + f, -T + f], [-B + .2 + f, -T + f, -B - .05 + f, -2.86, -B + f, -2.4], [-A - .16 + f, .82], [-A + f, 1], [-A + f, T - .7 - f * .4], [-4.5 + f * .7, T - f]);
/** Desenho liso em cima de um contorno qualquer. w e h: o tamanho do desenho; y: o meio dele. */
export const decalque = (k, pai, forma, map, w, h, y, alto, rough = .36) => { map.wrapS = map.wrapT = RepeatWrapping; map.repeat.set(1 / w, 1 / h); map.offset.set(.5, .5 - y / h); const q = k.por(pai, new ShapeGeometry(forma, 6), k.estampa(map, rough), 0, alto, 0); q.rotation.x = -Math.PI / 2; q.castShadow = false; return q; };
// A faixa: branca em cima, um risco vermelho e o azul com o nome
const faixa = () => textura(1560, 330, (g, w, h) => {
  g.fillStyle = "#f4f3ee"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(60,70,90,.07)"; for (let y = 0; y < h * .5; y += 6) g.fillRect(0, y, w, 2); g.fillStyle = "#c8432a"; g.fillRect(0, h * .5, w, h * .08); g.fillStyle = "#1f43a4"; g.fillRect(0, h * .58, w, h * .42); g.fillStyle = "#f4f3ee"; g.fillRect(0, h * .885, w, h * .035);
  g.textBaseline = "middle"; g.font = "700 84px Gabarito, sans-serif"; g.letterSpacing = "26px"; g.textAlign = "center"; g.fillStyle = "#2b50b4"; g.fillText("SEGA", w / 2, h * .28); g.textAlign = "left"; g.letterSpacing = "6px"; g.font = "800 62px Gabarito, sans-serif"; g.fillStyle = "#f0603a"; g.fillText("SG-1000", w * .19, h * .735); g.letterSpacing = "1px"; g.font = "italic 800 54px Gabarito, sans-serif"; g.fillStyle = "#f4f3ee"; g.fillText("Computer Video Game", w * .385, h * .735); g.font = "800 32px Gabarito, sans-serif"; g.fillStyle = "#ff8a62"; g.fillText("HOLD", w * .8, h * .8);
});
/** O cartucho preto, com a pegada de riscos em cima. */
export const cartucho = (k, pai, x, y, z, inc = INC) => { const q = new Group(), m = k.plastico("#1c1c20", .5, .1); q.position.set(x, y, z); q.rotation.x = inc; pai.add(q); k.frontal(q, redondo(3.5, 2.3, .1, 0, -1.15), .54, m, 0, 0, -.27, "cartucho", .06, 4); k.adesivo(q, 2.96, 1.3, .02, rotulo(890, 390, "jardim", 9, { titulo: "GIRL'S GARDEN", fundo: "#f6ecd6", cor: "#d8406a", faixa: .25 }), 0, 1.2, .28, "cartucho"); k.repetir(q, k.gCaixa(2.9, .05, .03, .01), k.liso("#0a0a0c", .8), [0, 1, 2].map((i) => [0, 2 + i * .09, .27])); k.repetir(q, k.gCaixa(.09, .4, .02, .004), k.metal("#e0b04a", .25), Array.from({ length: 22 }, (_, i) => [(i - 10.5) * .14, .08, .275])); return q; };

function placa(k, v, camada) {
  const { caixa, tubo, plastico, metal } = k, nivel = camada(.26, 1, { nome: "Placa-mãe" }), p = k.placa(nivel, 9.4, 5, 0, -.15, { semente: 83, verde: "#3f6b2c", claro: "#6a9a48" }), preto = plastico("#151618", .5, .05);
  k.encaixe(nivel, 3.66, 0, -1.7, "encaixe", { alto: .62 }); p.usar(0, -1.7, 4.3, 1.1); [["Z80", "NEC D780C", 1.7, .56, -1.6, .1, "processador", 2], ["VÍDEO", "TMS9918A", 1.7, .56, .8, .1, "video", 2], ["SOM", "SN76489", .9, .36, -1.5, 1.1, "som", 2]].forEach((c) => p.chip(...c)); [[-3.3, .8], [-3.3, 1.36]].forEach(([x, z]) => p.chip("RAM", "512 B", .86, .36, x, z, "ram", 2)); for (let i = 0; i < 8; i++) p.chip("4116", "", .76, .33, .3 + (i % 4) * .92, 1.1 + Math.floor(i / 4) * .55, "memoria", 2); p.chip("74LS", "", .7, .33, -2.6, 1.9, null, 2);
  // A entrada da força: tomada, chave e regulador com a aba de alumínio
  caixa(nivel, .62, .5, .7, preto, -4.1, p.T, -2.24, "tomada", .05); tubo(nivel, .17, .1, metal("#c9ccd1", .3), -4.1, p.T + .25, -2.64, "tomada").rotation.x = -Math.PI / 2; p.usar(-4.1, -2.2, .9, .9); caixa(nivel, .9, .36, .5, metal("#b9bdc2", .4), -3, p.T, -2.34, "chave", .03); caixa(nivel, .3, .2, .3, preto, -2.86, p.T + .1, -2.66, "chave", .04); p.usar(-3, -2.3, 1.1, .8); v.dissipador(nivel, p, -3.55, -1.1, { w: 1.3, h: .8, d: .55, peca: "regulador" }); p.capacitor(-2.5, -1.3, .17, .42); p.capacitor(-4.45, -.6, .14, .34);
  v.modulador(nivel, 3.5, p.T, -2.1, { w: 1.7, d: .9, h: .5, peca: "antena" }); p.usar(3.5, -2.1, 1.9, 1.1);
  // Os fios da alavanca entram pela esquerda e são presos neste conector
  caixa(nivel, .42, .34, 1.1, plastico("#efece2", .4), -4.2, p.T, .5, "controle", .04); ["#e0483a", "#f0c83a", "#4aa85a", "#4a7ad0", "#e9e6de", "#8a5a3a", "#2a2a2e"].forEach((c, i) => semMira(nivel, () => k.cabo(nivel, [[-4.18, p.T + .3, .1 + i * .13], [-4.36, p.T + .56, .02 + i * .1], [-4.74, p.T + .44, -.3 - i * .03], [-5, p.T + .24, -.62]], .04, plastico(c, .5), "controle"))); k.cabo(nivel, [[-4.76, p.T + .44, -.36], [-4.92, p.T + .3, -.54], [-5.02, p.T + .22, -.62]], .11, plastico("#17171a", .5), "controle"); p.usar(-4.3, .2, .9, 1.5);
  const lado = new Group(); lado.position.set(4.62, p.T + .3, -.9); lado.rotation.y = Math.PI / 2; nivel.add(lado); k.nove(lado, 0, 0, .2, "entrada2"); caixa(nivel, .4, .5, 1.2, preto, 4.46, p.T, -.9, "entrada2", .03); p.usar(4.4, -.9, .9, 1.4); caixa(nivel, .44, .2, .36, preto, 3.3, p.T, 2, null, .03); p.usar(3.3, 2, .6, .5); tubo(nivel, .07, .2, k.luz("#ff4a2a", 1.6), -.12, p.T, 2.14); p.espalhar(46);
}

export default {
  comodo,
  montar(kit) {
    const k = modernas(kit), v = antigas(k), { camada, laje, repetir, caixa, plastico, liso, borracha, gTubo, gCaixa } = k, m = plastico("#e6e1d3", .5, .1), vao = liso("#08080a", .95), cinza = plastico("#6c6a65", .55, .1), H = (z) => altura(z) - C;
    const fundo = camada(0, -1.7, { nome: "Base" }); laje(fundo, corpo(.05), .1, m, 0, 0, 0, null, .04, 3); laje(fundo, comFuros(corpo(.05), corpo(.18)), C - .07, m, 0, .05, 0, null, .02); repetir(fundo, gTubo(.3, .1), borracha("#1a1a1c"), [[-4.3, -2.5], [4.3, -2.5], [-5, 2.5], [5, 2.5]].map(([x, z]) => [x, -.04, z])); placa(k, v, camada);
    const casca = camada(C, 3.1, { nome: "Carcaça" }), cima = new Group(), slot = (a, b, r = .06) => redondo(a, b, r, 0, -1.7), LADOS = [-1, 1].map((l) => l * 3.55); cima.position.set(0, H(0), 0); cima.rotation.x = INC; casca.add(cima);
    inclina(laje(casca, comFuros(corpo(0), corpo(.13)), 1, m, 0, 0, 0, null, .01), (y, z) => y * (H(z) - .1), 0); inclina(laje(casca, comFuros(corpo(0), slot(3.84, .8), ...LADOS.map((x) => redondo(2, 1.5, .06, x, -1.75))), .16, m, 0, 0, 0, null, .075, 5), (y, z) => y + H(z) - .16, DESCE); inclina(laje(casca, comFuros(slot(3.96, .92, .08), slot(3.74, .7)), .8, vao, 0, 0, 0, null, .01), (y, z) => y + H(z) - .84, DESCE);
    inclina(laje(casca, comFuros(slot(4.5, 2.1, .1), slot(3.72, .68)), .2, cinza, 0, 0, 0, null, .07, 4), (y, z) => y + H(z) - .06, DESCE); LADOS.forEach((x) => { inclina(laje(casca, redondo(2.1, 1.6, .05, x, -1.75), .05, m, 0, 0, 0, null, 0), (y, z) => y + H(z) - .2, DESCE); repetir(cima, gCaixa(1.94, .1, .2, .03), m, Array.from({ length: 5 }, (_, i) => [x, -.11, -2.33 + i * .29])); });
    decalque(k, cima, curvas([-5.02, -1.62], [5.02, -1.62], [4.34, .5], [-4.34, .5]), faixa(), 10.04, 2.12, -.56, .008); const azul = liso("#1f43a4", .4); [[9.96, 1.6, 0], [8.66, -.5, 0]].forEach(([w, z]) => caixa(cima, w, .022, .07, azul, 0, 0, z, null, .005)); [-1, 1].forEach((l) => { const q = caixa(cima, .07, .022, 2.22, azul, l * 4.66, 0, .55, null, .005); q.rotation.y = l * .31; });
    caixa(cima, .3, .03, .07, liso("#2a1210", .5), -.12, -.01, 2.1, null, .01); caixa(cima, 1.02, .05, .5, vao, 3.3, -.03, 2.12, null, .02); caixa(cima, .92, .2, .42, plastico("#d0301c", .3, .03), 3.3, 0, 2.12, "pausa", .06);
    k.frontal(casca, redondo(1.3, .5, .06, 0, -.28), .05, vao, 3.5, 0, -T - .02, null, .01); [[-4.1, .7], [-3, .8]].forEach(([x, w]) => k.frontal(casca, redondo(w, .36, .05, 0, -.3), .05, vao, x, 0, -T - .02, null, .01)); const boca = new Group(); boca.position.set(A - .04, .34, -.9); boca.rotation.y = Math.PI / 2; casca.add(boca); k.frontal(boca, comFuros(redondo(1.5, .6, .1), redondo(1.16, .42, .06)), .07, plastico("#cfc9b8", .5, .06), 0, 0, 0, null, .02); k.tubo(casca, .2, .16, borracha("#1a1a1c"), -A + .04, .22, -.62, null, .24, .05).rotation.z = Math.PI / 2;
    cartucho(k, camada(0, 5.4, { nome: "Cartucho" }), 0, 1, -1.72);
    k.fonteDeFora(camada(0, 0, { solta: true }), 10.6, -3.6, -.2, { w: 2, h: 1.5, d: 2.7, etiqueta: "#c9c5ba", linhas: ["SG-1000", "ENTRADA 100V 50/60Hz", "SAÍDA 9V  0,85A"], acesa: null, cabo: [[-4.1, .6, -T - .1], [-3.9, .3, -T - .9], [0, .12, -T - 1.7], [7, .12, -T - 1.9], [10.2, .5, -5.4]], parede: [[11, .4, -5.2], [12.6, .12, -7.4], [15, .12, -9.6]] });
    return { saida: [3.5, .62, -T], porta: [-A, .66, -.62, -Math.PI / 2], presa: true, piso: [B * 2, T * 2], inteiro: true, largo: 13, alto: 5.6, abre: 7.6, centro: 1.3, sobe: 1.7 };
  },
  controle: (k, g) => sega83(k, g),
  cena: "jardim",
  sobre: "O primeiro console da Sega. Chegou às lojas do Japão em 15 de julho de 1983, no mesmo dia do Famicom, da Nintendo. Vendeu mais de três vezes o que a Sega esperava.",
  ficha: [["Lançamento", "15 de julho de 1983, no Japão"], ["Preço", "15.000 ienes"], ["Processador", "Z80 de 3,58 MHz"], ["Memória", "1 KB, mais 16 KB só para a imagem"], ["Vendidos", "160 mil em 1983; a Sega esperava 50 mil"]],
  dentro: ["De cima para baixo: o cartucho, a carcaça, a placa-mãe e a base. O fio da alavanca entra pelo lado e é preso na placa.", "Os chips eram peças comuns em 1983. O ColecoVision usava o mesmo processador e quase o mesmo chip de imagem."],
  defeitos: [
    { titulo: "Ligo e não acontece nada", nome: "Regulador de força", falha: "Queimou", peca: "regulador", tela: "apagado", texto: "É a primeira peça a falhar. Ela recebe a força da fonte quase sem proteção, e um tranco na tomada já pode queimar.", conserto: "É um 7805, comum e barato. Vá com calma no ferro de solda: a placa só tem trilhas de um lado, e elas soltam fácil." },
    { titulo: "Ele desliga quando o fio balança", nome: "Tomada da fonte", falha: "Enferrujou", peca: "tomada", tela: "piscando", texto: "Os contatos de dentro escurecem com o tempo. Aí qualquer toque no fio corta a força.", conserto: "Limpe com álcool isopropílico e uma lixa bem fina. Se estiver muito gasta, troque a tomada." },
    { titulo: "Só liga de vez em quando", nome: "Chave de ligar", falha: "Gastou por dentro", peca: "chave", tela: "chuvisco", texto: "A chave é aberta, e a poeira chega aos contatos. Ela liga, falha e liga de novo.", conserto: "Ela não tem conserto: só trocando. Procure uma chave do mesmo tamanho antes de tirar a velha." },
    { titulo: "A imagem vem dupla e cheia de chuvisco", nome: "Saída de antena", falha: "Canal do Japão", peca: "antena", tela: "borrado", texto: "Ele só tem saída de antena, em canais do Japão. Em TVs de outros países o canal não bate, e a imagem vem ruim.", conserto: "A placa tem um ponto com a imagem limpa, antes da antena. Um técnico puxa um fio dali para a entrada de vídeo." },
    { titulo: "A alavanca para no meio do jogo", nome: "Fio da alavanca", falha: "Partiu por dentro", peca: "controle", tela: "controle", texto: "A alavanca não solta: o fio vai direto para a placa. Um puxão forte pega lá dentro.", conserto: "Abra o console, corte a parte ruim e prenda o fio de novo. Dê um nó antes da saída, para o puxão não chegar à placa." },
    { titulo: "O jogo abre todo embaralhado", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "blocos", texto: "O encaixe fica aberto para cima. Sem jogo dentro, é ali que a poeira cai.", conserto: "Passe álcool isopropílico nos contatos do cartucho e do encaixe. Espere secar antes de ligar." },
  ],
};
