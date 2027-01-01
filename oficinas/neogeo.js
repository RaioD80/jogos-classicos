// Neo Geo, de 1990: o fliperama em casa. Uma cunha preta, com o encaixe comprido em cima e um cartucho do tamanho de uma fita de vídeo.
import { Group, Shape, circulo, comFuros, redondo, textura } from "../pecas.js";
import { escrever } from "../moveis.js";
import { pintarCena } from "../tela.js";
import { modernas } from "../pecas-modernas.js";
import { inclina } from "../pecas-antigas.js";
import { fliperama } from "../controles-snk.js";
import comodo from "../comodos/boteco98.js";
import "../cenas/torneio.js";

export const W = 9.03, D = 6.58; const C = .46, DESCE = .135, INC = Math.atan(DESCE), Z = D / 2; // 1 unidade = 36 mm. C: onde a carcaça encontra a base. DESCE: quanto o tampo baixa para a frente
export const altura = (z) => 1.225 - DESCE * z;
const corpo = (f = 0, r = .13) => redondo(W - f * 2, D - f * 2, Math.max(.02, r - f * .5)), D15 = (w, h) => { const s = new Shape(), a = w / 2, b = h / 2; s.moveTo(-a, b); s.lineTo(a, b); s.lineTo(a - h * .26, -b); s.lineTo(h * .26 - a, -b); s.closePath(); return s; };

/** Tomada de 15 pinos, onde entra a alavanca. y: o meio dela. */
export function quinze(k, pai, x, y, z, peca) {
  const preto = k.plastico("#141416", .5, .04); k.caixa(pai, 1.56, .46, .5, preto, x, y - .23, z - .5, peca, .03); k.frontal(pai, comFuros(D15(1.3, .37), D15(1.2, .29)), .07, k.metal("#c9ccd1", .3), x, y, z, peca, .012); k.frontal(pai, D15(1.2, .29), .012, k.liso("#08080a", .8), x, y, z, peca, 0);
  k.repetir(pai, k.gCaixa(.04, .04, .07, .006), k.metal("#e0b04a", .25), Array.from({ length: 15 }, (_, i) => (i < 8 ? [x + (i - 3.5) * .138, y + .04, z + .04] : [x + (i - 11) * .138, y - .1, z + .04])), peca);
}
/** Rótulo com um pedaço ampliado da luta. [x, y, largura]: o pedaço, na tela de 304 por 224. */
export const rotuloDaLuta = (w, h, { t = 13.5, parte = [64, 92, 172], titulo = "THE KING OF FIGHTERS '98", fundo = "#14122a", cor = "#ffd23a" } = {}) => textura(w, h, (g) => { const e = w / parte[2], f = h * .2; g.fillStyle = fundo; g.fillRect(0, 0, w, h); g.save(); g.beginPath(); g.rect(0, f, w, h); g.clip(); g.translate(-parte[0] * e, f - parte[1] * e); pintarCena(g, 304 * e, 224 * e, "torneio", t); g.restore(); g.fillStyle = "#e8342a"; g.fillRect(0, f - 8, w, 10); g.textAlign = "center"; g.textBaseline = "middle"; escrever(g, titulo, w / 2, f * .5, w - 70, f * .86, cor, 900); });
/** Cartucho do tamanho de uma fita de vídeo: duas placas de chips dentro de uma caixa preta. */
export const cartucho = (k, pai, x, y, z, { inc = INC, rotuloDele } = {}) => {
  const q = new Group(), m = k.plastico("#1b1b1e", .46, .1), vao = k.liso("#0a0a0c", .8); q.position.set(x, y, z); q.rotation.x = inc; pai.add(q); k.frontal(q, redondo(5.16, 3.9, .1, 0, -1.95), .82, m, 0, 0, -.41, "cartucho", .05, 4); k.frontal(q, redondo(4.5, 2.66, .07, 0, -2.3), .02, vao, 0, 0, .405, "cartucho", .004);
  k.adesivo(q, 4.38, 2.54, .02, rotuloDele ?? rotuloDaLuta(1230, 714), 0, 2.3, .42, "cartucho"); k.repetir(q, k.gCaixa(.09, .7, .05, .02), vao, [-1, 1].flatMap((l) => [0, 1, 2].map((i) => [l * (2.2 + i * .13), .2, .4]))); k.letreiro(q, "NEO GEO", .17, "#d8b45a", 0, .72, .415, { de: "frente", peso: 700, espaco: 4 });
  [-.19, .19].forEach((d) => { k.caixa(q, 4.5, .36, .07, k.plastico("#3d7a3a", .5, .05), 0, -.3, d, null, .01); k.repetir(q, k.gCaixa(.055, .26, .085, .004), k.metal("#e3b653", .24), Array.from({ length: 48 }, (_, i) => [(i - 23.5) * .09, -.28, d])); }); return q;
};

function placa(k, camada) {
  const { caixa, tubo, laje, repetir, plastico, liso, metal } = k, nivel = camada(.26, 1, { nome: "Placa-mãe" }), p = k.placa(nivel, 8.6, 6.02, 0, 0, { semente: 90, verde: "#1f5a3a", claro: "#3a8a5c" }), T = p.T, preto = plastico("#141416", .5, .04);
  // O cartucho tem duas placas, e por isso o encaixe é duplo
  [-1.12, -.62].forEach((z) => k.encaixe(nivel, 5, 0, z, "encaixe", { alto: .46, fundo: .4 })); p.usar(0, -.87, 5.5, 1.2);
  [["68000", "HD68HC000PS12", 2.2, .62, -2.55, .42, "processador", 2], ["Z80A", "4 MHz", 1.4, .4, -3, 1.24, "z80", 2], ["SOM", "YM2610", 1.56, .46, -1.1, 1.58, "som", 2], ["LSPC2", "VÍDEO", .86, .86, .42, .5, "video", 4], ["PRO-B0", "", .6, .6, 1.5, .4, null, 4], ["PRO-C0", "", .6, .6, 2.4, .4, null, 4], ["BIOS", "SP-S2", 1.5, .52, 3.2, -2.2, "bios", 2]].forEach((c) => p.chip(...c));
  [0, 1, 2, 3].forEach((i) => p.chip("RAM", "VÍDEO", .74, .42, .55 + i * .9, 1.52, "ramvideo", 2)); [0, 1].forEach((i) => p.chip("RAM", "32 KB", .9, .44, 3.5, .36 + i * .6, "ram", 2));
  // Onde o pino da tampa encosta: uma marca redonda e as trilhas finas que passam embaixo dela
  laje(nivel, circulo(.3, -.78, .5), .012, plastico("#8a9a86", .7, .1), 0, T, 0, "marca", .003); laje(nivel, comFuros(circulo(.36, -.78, .5), circulo(.3, -.78, .5)), .022, plastico("#c9ccc4", .6, .1), 0, T, 0, "marca", .004); [-.16, -.05, .06, .17].forEach((d, i) => caixa(nivel, 1, .016, .035, metal("#c98a4a", .35), -.78, T + .006, .5 + d, "marca", .003).rotation.y = i * .03); p.usar(-.78, .5, .9, .9);
  // Entrada da força: tomada, o regulador com a chapinha de alumínio e os capacitores
  caixa(nivel, .6, .5, .66, preto, -3.72, T, -2.72, "tomada", .05); tubo(nivel, .18, .1, metal("#c9ccd1", .3), -3.72, T + .26, -3.08, "tomada").rotation.x = -Math.PI / 2; p.usar(-3.72, -2.66, .9, .9); caixa(nivel, .5, .5, .12, preto, -2.76, T + .06, -2.5, "regulador", .02); caixa(nivel, .5, .78, .05, metal("#c2c6cc", .3), -2.76, T + .06, -2.59, "regulador", .01); repetir(nivel, k.gCaixa(.05, .14, .04, .005), metal("#d5d9de", .3), [-.14, 0, .14].map((d) => [-2.76 + d, T, -2.5]), "regulador"); p.usar(-2.76, -2.5, .8, .5);
  [[-3.9, -1.6, .2, .5], [-3.3, -1.66, .2, .5], [-2, -2.3, .17, .42]].forEach((c) => p.capacitor(...c)); caixa(nivel, .7, .5, .5, preto, -1, T, -2.74, "saida", .04); tubo(nivel, .24, .07, metal("#b9bdc4", .32), -1, T + .26, -3, "saida").rotation.x = -Math.PI / 2; p.usar(-1, -2.7, .9, .8); caixa(nivel, 1.2, .46, .8, metal("#b9bdc2", .36), 1, T, -2.5, "antena", .03); tubo(nivel, .13, .24, metal("#c9ccd1", .3), 1, T + .24, -2.9, "antena").rotation.x = -Math.PI / 2; p.usar(1, -2.5, 1.4, 1);
  // Frente: as duas entradas de 15 pinos, o fone com o volume e o cartão de memória
  [-2.5, .95].forEach((x, i) => { quinze(k, nivel, x, T + .24, Z + .02, i ? "entrada2" : "controle"); p.usar(x, 2.6, 1.7, .9); }); caixa(nivel, .44, .4, .5, preto, -1.18, T, 2.98, "fone", .03); tubo(nivel, .12, .08, metal("#c9ccd1", .3), -1.18, T + .22, Z - .02, "fone").rotation.x = Math.PI / 2; caixa(nivel, .7, .3, .4, preto, -.36, T, 3, "volume", .03); caixa(nivel, .14, .12, .1, plastico("#8a8e96", .4), -.3, T + .14, Z + .02, "volume", .02); p.usar(-.75, 2.8, 1.5, .7);
  caixa(nivel, 1.86, .34, 1.7, plastico("#26272b", .5, .05), 3.2, T, 2.34, null, .03); p.usar(3.2, 2.3, 2, 1.9); const cartao = new Group(); cartao.position.set(3.2, T + .13, 0); nivel.add(cartao); laje(cartao, redondo(1.5, .9, .07, 0, 3.3), .09, plastico("#e6e3da", .4, .04), 0, 0, 0, "cartao", .015); caixa(cartao, 1.34, .012, .46, plastico("#b8202a", .4), 0, .09, 3.44, "cartao", .003); k.letreiro(cartao, "MEMORY CARD", .13, "#f4f0e6", 0, .104, 3.44, { peso: 800 }); p.espalhar(60);
  return p;
}

/** base: desenha o que vai dentro, no lugar da placa original, e sai sem cartucho (serve para a base do Neo Geo X). */
export const criar = ({ base, tinta = "#1f2023", ouro = "#d8b45a", linhas = ["MAX 330 MEGA", "PRO-GEAR SPEC", "ADVANCED ENTERTAINMENT SYSTEM"], porta = [-2.5, .57, Z + .02], saida = [-1, .6, -Z + .1], medidas = {}, paredes = [[-W / 2 + .1, -3.3], [-1.7, -1.46], [-.9, -.74], [.02, .15], [1.75, 2.34], [4.08, W / 2 - .1]], letras = [["RESET", -3.84, 1.3], ["POWER", -3.84, 2.72], ["MEMORY CARD", 3.24, 2.92]], sobeCasca = 3.7, fundura = .5 } = {}) => (kit, ...resto) => {
  const k = modernas(kit), { camada, laje, repetir, caixa, tubo, plastico, liso, borracha, gTubo, gCaixa } = k, m = plastico(tinta, .5, .14), escuro = plastico("#151618", .56, .12), vao = liso("#060607", .95), H = (z) => altura(z) - C, BZ = -.87;
  const fundo = camada(0, -1.6, { nome: "Base" }); laje(fundo, corpo(.05), .1, m, 0, 0, 0, null, .04, 3); laje(fundo, comFuros(corpo(.05), corpo(.17)), C - .07, m, 0, .05, 0, null, .02); repetir(fundo, gTubo(.28, .1), borracha("#121214"), [[-3.9, -2.7], [3.9, -2.7], [-3.9, 2.7], [3.9, 2.7]].map(([x, z]) => [x, -.05, z])); (base ?? placa)(k, camada, ...resto);
  const casca = camada(C, sobeCasca, { nome: "Carcaça" }), cima = new Group(), boca = (f = 0) => redondo(5.5 - f, 1.16 - f, .2, 0, BZ), pires = (f = 0) => redondo(7.4 - f, 2.3 - f, (2.3 - f) / 2 - .01, 0, BZ), botao = (f = 0) => new Shape().absellipse(-2.98, -1.3, .52 - f, .7 - f, 0, Math.PI * 2); cima.position.set(0, H(0), 0); cima.rotation.x = INC; casca.add(cima);
  // Parede da frente cortada em volta das entradas
  const parede = (x0, x1) => inclina(laje(casca, redondo(x1 - x0, .13, .01, (x0 + x1) / 2, Z - .065), 1, m, 0, 0, 0, null, .01), (y, z) => y * (H(z) - .05), 0); [redondo(W - .1, .13, .05, 0, .065 - Z), ...[-1, 1].map((l) => redondo(.13, D - .1, .05, l * (W / 2 - .065), 0))].forEach((s) => inclina(laje(casca, s, 1, m, 0, 0, 0, null, .01), (y, z) => y * (H(z) - .1), 0)); paredes.forEach((q) => parede(...q)); caixa(casca, W - .3, .1, .13, m, 0, H(Z) - .12, Z - .065, null, .01);
  inclina(laje(casca, comFuros(corpo(0), pires(), botao()), .14, m, 0, 0, 0, "carcaca", .05, 5), (y, z) => y + H(z) - .14, DESCE); inclina(laje(casca, comFuros(pires(-.08), boca()), .1, escuro, 0, 0, 0, null, .03), (y, z) => y + H(z) - .2 + Math.min(.1, Math.abs(z - BZ) * .06), DESCE); inclina(laje(casca, comFuros(boca(-.12), boca(.16)), fundura, vao, 0, 0, 0, null, .01), (y, z) => y + H(z) - fundura - .12, DESCE);
  if (base) inclina(laje(casca, boca(-.04), .05, escuro, 0, 0, 0, null, .01), (y, z) => y + H(z) - .24, DESCE); // sem cartucho, a boca fica tapada
  inclina(laje(casca, botao(-.06), .05, escuro, 0, 0, 0, null, 0), (y, z) => y + H(z) - .13, DESCE); tubo(cima, .31, .2, plastico("#33353a", .36, .05), -2.98, -.1, 1.3, null, .33, .06); tubo(cima, .2, .012, escuro, -2.98, .092, 1.3);
  // Dois riscos compridos marcam o meio do tampo, e atrás fica a saída de ar
  [-2.3, 2.3].forEach((x) => caixa(cima, .05, .012, 2.9, vao, x, -.004, 1.72, null, 0)); repetir(cima, gCaixa(1, .012, .09, .004), vao, [-1.12, 0, 1.12].flatMap((x) => [0, 1, 2].map((i) => [x, -.003, -2.9 + i * .19]))); repetir(cima, gCaixa(.05, .012, .24, .003), vao, [-1, 1].flatMap((l) => Array.from({ length: 9 }, (_, i) => [l * (2.5 + i * .2), -.003, -3.02])));
  const sai = (q) => { q.castShadow = false; return q; }; sai(k.letreiro(cima, "NEO GEO", .46, ouro, 0, .006, 1.16, { peso: 700, espaco: 5 })); linhas.forEach((t, i) => sai(k.letreiro(cima, t, .125, "#d9d6cc", 0, .006, 1.56 + i * .21, { peso: 700, espaco: 2 }))); sai(k.letreiro(cima, "SNK", .2, "#e9e6de", -3.9, .006, -2.78, { peso: 900, espaco: 2 })); letras.forEach(([t, x, z]) => sai(k.letreiro(cima, t, .11, "#d9d6cc", x, .006, z, { peso: 700, espaco: 1 })));
  caixa(cima, .2, .05, .09, k.luz("#ff3a2a", 1.8), -3.1, -.03, 2.72, null, .015); if (!base) tubo(casca, .13, H(.5) - .05 + .12, m, -.78, -.12, .5, null, .15);
  if (!base) cartucho(k, camada(0, 6.5, { nome: "Cartucho" }), 0, altura(BZ) - .62, BZ);
  return { saida, porta, piso: [W, D], inteiro: true, largo: 12.6, alto: 6.6, abre: 8.8, centro: 1.9, sobe: 2, ...medidas };
};

export default {
  comodo, montar: criar(), controle: (k, g) => fliperama(k, g), cena: "torneio",
  sobre: "O fliperama de verdade, dentro de casa: a máquina é a mesma, e os jogos saíam iguais. Só que cada cartucho passava de 200 dólares. No Japão, no começo, ele nem era vendido: a pessoa alugava.",
  ficha: [["Lançamento", "26 de abril de 1990, no Japão"], ["Preço", "649 dólares"], ["Processador", "68000 de 12 MHz, mais um Z80 para o som"], ["Memória", "64 KB"], ["Vendidos", "Perto de 410 mil, no modelo de casa"]],
  dentro: ["De cima para baixo: o cartucho, a carcaça, a placa-mãe e a base. O cartucho tem duas placas dentro, e por isso o encaixe é duplo.", "O cartão branco na frente guarda os jogos salvos. Ele foi o primeiro console com um cartão de memória que sai."],
  defeitos: [
    { titulo: "Aparecem listras de pé na imagem", nome: "Sinal do Z80", falha: "Vaza para a imagem", peca: "z80", tela: "grades", texto: "Este chip cuida do som e trabalha com um sinal que pulsa milhões de vezes por segundo. Em alguns modelos, ele vaza para o vídeo e risca a tela.", conserto: "É um caso conhecido entre os donos de Neo Geo. Um técnico muda o caminho desse sinal na placa, e as listras somem." },
    { titulo: "Os lutadores aparecem em pedaços", nome: "Memória de vídeo", falha: "Trilha partida", peca: "ramvideo", tela: "blocos", texto: "Os bonecos são montados com pedacinhos guardados nestes chips. Se uma trilha se parte, os pedaços vêm trocados.", conserto: "O técnico confere trilha por trilha com o medidor e refaz a que estiver partida. Se o chip queimou, dá para trocar." },
    { titulo: "Levou uma pancada e não liga mais", nome: "Marca no meio da placa", falha: "O pino cortou as trilhas", peca: "marca", tela: "semsinal", texto: "Por dentro da tampa há um pino que encosta bem aqui. Com o aperto e as pancadas, ele gasta as trilhas até cortar.", conserto: "Abra e olhe este ponto antes de tudo. O certo é encurtar o pino e refazer as trilhas gastas com fio fino." },
    { titulo: "Usei outra fonte, e ele morreu", nome: "Entrada de força", falha: "Recebeu a fonte errada", peca: "tomada", tela: "apagado", texto: "Há dois tipos de placa: uma pede 5 volts, e a outra, 9. A de 5 quase não tem proteção, e a fonte errada queima os chips.", conserto: "Antes de ligar, confira qual fonte o seu pede. Não use uma qualquer só porque ela encaixa." },
    { titulo: "Ele não anda mais para um lado", nome: "Entrada do controle", falha: "Chavinha gasta na alavanca", peca: "controle", tela: "controle", texto: "Na alavanca, cada direção tem uma chavinha que estala. É ela que gasta primeiro, quase nunca o console.", conserto: "Teste a alavanca na outra entrada. Se o defeito for junto, troque a chavinha: é uma peça comum e barata." },
    { titulo: "Ele esqueceu os jogos salvos", nome: "Cartão de memória", falha: "A pilha acabou", peca: "cartao", tela: "aviso", aviso: ["O CARTÃO", "ESTÁ VAZIO"], texto: "O cartão guarda o jogo com uma pilha bem fininha. Quando ela acaba, some tudo o que estava salvo.", conserto: "A pilha é uma CR2016, soldada lá dentro. Dá para trocar, mas o que já sumiu não volta." },
  ],
};
