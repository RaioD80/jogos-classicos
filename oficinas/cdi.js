// CD-i da Philips, de 1991: parece um aparelho de som, toca CD de música e roda jogos. Por dentro e por fora.
import { Group } from "../lib/three.js";
import { circulo, comFuros, redondo, rotuloDisco } from "../pecas.js";
import { abertura, modernas } from "../pecas-modernas.js";
import { leitorDeCD } from "./neogeocd.js";
import comodo from "../comodos/hotel94.js";
import "../cenas/hotel.js";

export const W = 11.7, D = 9.2, H = 2.5, PE = .16, F = D / 2, XL = -3.35; // XL: o meio da gaveta
/** O rótulo do disco, igual em todos os modelos. */
export const rotulo = () => rotuloDisco("hotel", 3.4, "HOTEL MARIO", "CD-i", "#1b1444", "#ffd24a");
/** Tomada redonda de controle, com os pinos à mostra. Olha para a frente. */
export const miniDin = (k, pai, x, y, z, peca, r = .2) => { k.botao(pai, r, .05, k.plastico("#131315", .5), x, y, z, peca, .015); k.frontal(pai, comFuros(circulo(r * .86), circulo(r * .7)), .03, k.metal("#c9cdd3", .25), x, y, z + .03, peca, .006); k.repetir(pai, k.gCaixa(.025, .025, .03, .004), k.metal("#e9ecf0", .2), [[-.07, .05], [0, .07], [.07, .05], [-.08, -.02], [.08, -.02], [-.04, -.08], [.04, -.08]].map(([a, b]) => [x + a * r * 5, y + b * r * 5 - .012, z + .05]), peca).castShadow = false; };

/** A placa de todos os modelos grandes, com as saídas de trás e a fenda do cartucho de vídeo. Devolve a placa. */
export function placaDoCdi(k, nivel, { w = 6.5, d = 8.3, x = 2.4, z = -.2, semente, verde = "#1f6a46", claro = "#36906a" }) {
  const { caixa, tubo, repetir, letreiro, metal, plastico, liso, gCaixa, ouro } = k, p = k.placa(nivel, w, d, x, z, { semente, verde, claro }), T = p.T, B = z - d / 2, preto = plastico("#141416", .5, .04);
  // Saídas: vídeo, som dos dois lados e S-Video
  [["#e8c22e", 0], ["#e9e6dc", .62], ["#c8281e", 1.24]].forEach(([c, a]) => { caixa(nivel, .5, .5, .5, preto, x - w / 2 + .6 + a, T, B + .3, "saida", .04); [[.16, .22, c], [.1, .28, "#e4e7ea"]].forEach(([r, h, cor], i) => { tubo(nivel, r, h, i ? metal(cor, .22) : plastico(cor, .4, .03), x - w / 2 + .6 + a, T + .26, B + .06, "saida").rotation.x = -Math.PI / 2; }); }); tubo(nivel, .2, .2, preto, x - w / 2 + 2.5, T + .26, B + .2, "saida").rotation.x = -Math.PI / 2; p.usar(x - w / 2 + 1.5, B + .3, 2.8, .8);
  // Fenda do cartucho de vídeo digital, com as guias de metal
  const cx = x + w / 2 - 1.5; caixa(nivel, 2.3, .34, .36, liso("#e9e5da", .5), cx, T, B + 2.05, "cartucho", .03); repetir(nivel, gCaixa(.04, .1, .2, .004), ouro(), Array.from({ length: 24 }, (_, i) => [cx - 1.04 + i * .09, T + .28, B + 2.05]), "cartucho").castShadow = false; [-1, 1].forEach((l) => caixa(nivel, .08, .5, 1.9, metal("#b9bdc4", .32), cx + l * 1.24, T, B + 1, "guia", .01)); p.usar(cx, B + 1.1, 2.8, 2.4);
  // Chips
  p.chip("68070", "15,5 MHz", 1.24, 1.24, x - .5, z + .1, "processador", 4); p.chip("VSC", "VÍDEO", 1, 1, x + 1.4, z - .4, "video", 4); p.chip("VSC", "VÍDEO", 1, 1, x + 2.6, z - .4, "video", 4); p.chip("SOM", "MCD221", .86, .86, x - 2.2, z - 1.3, "som", 4); p.chip("CD", "CONTROLE", .8, .8, x - 2.2, z + .4, "cd", 4); p.chip("ROM", "CD-RTOS", 1.3, .46, x - .4, z + 1.6, "rom", 2);
  for (let i = 0; i < 8; i++) p.chip("DRAM", "", .74, .34, x + 1.16 + (i % 2) * 1.24, z + .9 + Math.floor(i / 2) * .6, "memoria", 2);
  // Chip do relógio: mais alto, porque a pilha mora dentro dele
  const rx = x - 1.9, rz = z + 2.6; p.usar(rx, rz, 1.7, 1); repetir(nivel, gCaixa(.05, .16, .07, .006), metal("#d5d9de", .24), Array.from({ length: 28 }, (_, i) => [rx - .6 + (i % 14) * .0925, T, rz + (i < 14 ? -.3 : .3)]), "relogio"); caixa(nivel, 1.36, .22, .56, plastico("#17171a", .5, .05), rx, T + .06, rz, "relogio", .03); caixa(nivel, 1.24, .22, .5, plastico("#e2c45a", .45, .04), rx, T + .26, rz, "relogio", .05); letreiro(nivel, "RELÓGIO", .15, "#4a3408", rx, T + .484, rz - .08, { peso: 800 }).userData.peca = "relogio"; letreiro(nivel, "M48T08", .1, "#4a3408", rx, T + .484, rz + .13, { peso: 700 }).userData.peca = "relogio";
  [[-2.9, -2.6], [-2.9, -2.1], [-2.4, -2.6], [-1.5, -2.4], [-1, -2.4], [-.5, -2.4]].forEach(([a, b]) => p.capacitor(x + a, z + b, .15, .36, "capacitores")); [[-2.9, 3.6], [0, 2.6], [.3, 3.5]].forEach(([a, b]) => p.capacitor(x + a, z + b, .16, .38, null)); p.espalhar(120); return p;
}
/** A fonte de dentro: transformador, capacitores, fusível e a entrada do fio de força. */
export function fonteDoCdi(k, nivel, x, z, w = 4.4, d = 3.8) {
  const { caixa, tubo, metal, liso, plastico } = k, q = k.placa(nivel, w, d, x, z, { semente: 205, verde: "#a07a42", claro: "#b48f55", peca: "fonte" }); q.transformador(x - .9, z + .3, 1.34, "trafo"); [[1, -.9, .34, .84], [1, .1, .34, .84], [1.6, .9, .22, .56], [.9, 1.2, .22, .56]].forEach(([a, b, r, h]) => q.capacitor(x + a, z + b, r, h, "filtro")); q.regulador(x + .3, z - 1.3, "regulador");
  caixa(nivel, .9, .16, .34, plastico("#16161a", .5), x - 1.2, q.T, z - 1.36, "fusivel", .03); tubo(nivel, .1, .66, liso("#e9e1cf", .12), x - 1.53, q.T + .26, z - 1.36, "fusivel").rotation.z = -Math.PI / 2; [-.33, .33].forEach((a) => caixa(nivel, .14, .28, .26, metal("#d9dce1", .22), x - 1.2 + a, q.T + .1, z - 1.36, "fusivel", .02)); q.usar(x - 1.2, z - 1.36, 1.2, .6); q.espalhar(16); return q;
}
/** O carregador: motor, correia de borracha e a engrenagem que puxa a gaveta. */
export function carregador(k, pai, x, y, z) {
  const { caixa, tubo, laje, metal, plastico, borracha } = k, c = "correia", m = borracha("#0e0e10"), creme = plastico("#e9e4d6", .4, .03); [[-.86, .44], [.56, .24]].forEach(([a, r]) => { tubo(pai, r, .14, creme, x + a, y, z, c, r, .02); tubo(pai, .07, .22, metal("#c9cdd3", .25), x + a, y, z, c); laje(pai, comFuros(circulo(r + .07, x + a, z), circulo(r, x + a, z)), .08, m, 0, y + .03, 0, c, .012); });
  const A = .2 / 1.42; [1, -1].forEach((l) => { const b = caixa(pai, 1.42, .08, .065, m, x - .15, y + .03, z + l * .375, c, .012); b.rotation.y = l * A; }); tubo(pai, .3, .5, metal("#b4b8bf", .32), x + .56, y - .52, z, "motorDaGaveta", .3, .04);
}

/** As duas caixas grandes: a de 1991 e a de luxo, com a porta na frente. */
export const criar = (o = {}) => (kit, etiqueta) => {
  const { corpo = "#57585b", painel = "#4b4c50", letra = "#cfd0cf", semente = 910, porta, visorCheio, entrada = true } = o;
  const k = modernas(kit), { camada, caixa, tubo, laje, repetir, letreiro, frontal, botao, plastico, liso, metal, borracha, luz, gCaixa } = k, lata = plastico(corpo, .5, .12), m = plastico(painel, .46, .1), vao = liso("#060608", .95), escuro = plastico("#1b1b1e", .5, .05), zinco = metal("#b2b6bc", .38), sai = (q) => { q.castShadow = false; return q; };
  // Base de metal, com pés e a parede de trás
  const base = camada(0, -2.5, { nome: "Base" }); laje(base, redondo(W - .1, D - .1, .1), .07, zinco, 0, PE, 0, null, .012); laje(base, comFuros(redondo(W - .12, D - .12, .1), redondo(W - .26, D - .26, .06)), .34, zinco, 0, PE + .04, 0, null, .012); caixa(base, W - .14, H - .1, .06, zinco, 0, PE + .05, .1 - F, null, .012);
  repetir(base, k.gTubo(.44, PE + .03), borracha("#111113"), [[-4.7, -3.6], [4.7, -3.6], [-4.7, 3.6], [4.7, 3.6]].map(([x, z]) => [x, 0, z])); k.parafusos(base, [[-5.5, -4.2], [5.5, -4.2], [-5.5, 4.2], [5.5, 4.2]], PE + .08);
  const nivel = camada(PE + .24, 0, { nome: "Placa-mãe" }); placaDoCdi(k, nivel, { semente }); if (o.noFundo) o.noFundo(k, nivel); fonteDoCdi(k, camada(PE + .24, .5, { nome: "Fonte de energia" }), -3.5, -2.45);
  // O leitor e, na frente dele, o motor da gaveta
  const andar = camada(PE + .62, 2.1, { nome: "Leitor de CD" }); laje(andar, comFuros(redondo(4.5, 5, .1, XL, 1.9), redondo(3.9, 3.5, .1, XL, 1.5)), .1, metal("#9a9ea5", .36), 0, 0, 0, null, .015); const q = new Group(); q.position.set(XL, .08, 0); andar.add(q); leitorDeCD(k, q, 1.5, { w: 4, d: 3.6, motor: false }); carregador(k, andar, XL - .3, .62, 3.86);
  const gaveta = camada(PE + 1.62, 4, { frente: 3, nome: "Gaveta e CD" }), g = plastico("#232326", .5, .05); laje(gaveta, comFuros(redondo(3.96, 4.9, .2, XL, 1.9), redondo(1.1, 1.9, .5, XL, .9)), .12, g, 0, -.2, 0, null, .03); laje(gaveta, comFuros(circulo(1.88, XL, 1.7), circulo(1.74, XL, 1.7)), .07, g, 0, -.09, 0, null, .015); k.disco(gaveta, 1.67, rotulo(), XL, -.03, 1.7); repetir(gaveta, gCaixa(.07, .09, .1, .01), plastico("#e4e0d4", .4), Array.from({ length: 20 }, (_, i) => [XL + 1.9, -.25, -.4 + i * .2]));
  const face = camada(PE, -1.1, { frente: 3.1, nome: "Painel da frente" }), janela = (pai, de) => { frontal(pai, abertura(4.5, 1.56, 1.06, 1.68, .04), .04, vao, 0, 0, de - .2, null, 0); frontal(pai, abertura(4.09, 1.19, 1.06, 1.68, .03), .03, liso("#07080a", .1), 0, 0, de, null, .004); const verde = visorCheio ? "#7ff0d0" : "#5fd8c0"; sai(letreiro(pai, visorCheio ? "01  00:42" : "CD-i", visorCheio ? .4 : .34, verde, 1.5, 1.68, de + .036, { de: "frente", peso: 700, espaco: 2 })).userData.peca = "visor"; if (visorCheio) { [["CD-i", -.5], ["PLAY", .1], ["STEREO", .8]].forEach(([t, a]) => sai(letreiro(pai, t, .12, verde, 1 + a * 1.4, 1.32, de + .036, { de: "frente", peso: 700, espaco: 1 }))); repetir(pai, gCaixa(.1, .05, .01, .002), luz(verde, .8), Array.from({ length: 12 }, (_, i) => [-.1 + i * .2, 2.02, de + .034])); } };
  frontal(face, comFuros(abertura(W, H, 0, H / 2, .06), abertura(4.34, 1.3, XL, 1.66, .04), abertura(4.1, 1.2, 1.06, 1.68, .04)), .24, m, 0, 0, F - .24, null, .025); caixa(face, W, .07, .03, escuro, 0, .94, F - .012, null, .01); caixa(face, W - .02, .05, .03, escuro, 0, H - .14, F - .012, null, .01); janela(face, F - .1);
  // A tampa da gaveta fica na gaveta, um pouco estufada
  const folha = (pai, y, z) => { frontal(pai, abertura(4.3, 1.26, XL, y, .05), .16, m, 0, 0, z, null, .05, 4); sai(letreiro(pai, "CD-i", .26, letra, XL, y + .12, z + .164, { de: "frente", peso: 800, espaco: 3 })); sai(letreiro(pai, "COMPACT DISC INTERACTIVE", .085, letra, XL, y - .2, z + .164, { de: "frente", peso: 600, espaco: 1 })); }; folha(gaveta, 1.66 - 1.62, F - .1);
  [["PREVIOUS", 3.62], ["PLAY", 4.42], ["NEXT", 5.22]].forEach(([t, x], i) => { frontal(face, abertura(.76, 1.16, x, 1.68, .03), .06, m, 0, 0, F - .015, null, .018); sai(letreiro(face, t, .075, letra, x, 1.9, F + .05, { de: "frente", peso: 600 })); botao(face, .07, .012, i === 1 ? luz("#6fe08a", .9) : plastico("#8d9098", .4), x, 1.6, F + .046, null, .004); });
  // A faixa de baixo: volume, fone, controle e os botões redondos
  botao(face, .22, .2, escuro, -4.5, .56, F, "volume", .03); caixa(face, .03, .16, .02, plastico("#e9e6dc", .4), -4.5, .58, F + .2, "volume", .004); [[-3.3, "fone"], [-.3, null]].forEach(([x, peca]) => { botao(face, .15, .04, metal("#8d9098", .3), x, .56, F, peca, .012); botao(face, .085, .045, vao, x, .56, F + .004, peca, .004); }); miniDin(k, face, -1.9, .56, F, entrada ? "controle" : null);
  [["VOLUME", -4.5], ["PHONES", -3.3], ["CONTROL", -1.9], ["POWER", -.3]].forEach(([t, x]) => sai(letreiro(face, t, .085, letra, x, .24, F + .004, { de: "frente", peso: 600, espaco: 1 }))); [["PAUSE", 3.9], ["STOP", 4.7]].forEach(([t, x]) => { botao(face, .15, .09, escuro, x, .66, F, null, .025); sai(letreiro(face, t, .075, letra, x, .4, F + .004, { de: "frente", peso: 600 })); }); sai(letreiro(face, "PHILIPS", .22, letra, 4.9, .17, F + .004, { de: "frente", peso: 800, espaco: 2 })); sai(letreiro(face, o.nome ?? "CDI 910", .1, letra, 1.06, .7, F + .004, { de: "frente", peso: 600, espaco: 2 }));
  if (porta) porta(k, { face, m, escuro, letra, sai });
  // A tampa de metal: o teto e os dois lados, com as grades de respiro
  const tampa = camada(PE, 7.4, { nome: "Tampa" }); laje(tampa, redondo(W + .1, D - .2, .07, 0, -.1), .1, lata, 0, H - .03, 0, null, .035, 4); [-1, 1].forEach((l) => caixa(tampa, .07, H - .02, D - .2, lata, l * (W / 2 + .02), .01, -.1, null, .02)); const furo = gCaixa(.095, .02, .055, .006), cima = H + .067;
  repetir(tampa, furo, vao, Array.from({ length: 5 * 74 }, (_, i) => [-5.4 + (i % 74) * .148, cima, -4.4 + Math.floor(i / 74) * .105])).castShadow = false; repetir(tampa, furo, vao, Array.from({ length: 6 * 34 }, (_, i) => [4.64 + (i % 6) * .148, cima, -3.5 + Math.floor(i / 6) * .105])).castShadow = false;
  [-1, 1].forEach((l) => { repetir(tampa, gCaixa(.02, .055, .095, .006), vao, Array.from({ length: 9 * 11 }, (_, i) => [l * (W / 2 + .056), .9 + Math.floor(i / 11) * .105, 1.2 + (i % 11) * .148])).castShadow = false; [[1.3, -3.3], [.5, 2.4]].forEach(([y, z]) => { const s = tubo(tampa, .13, .05, metal("#3a3b3f", .4), l * (W / 2 + .05), y, z, null, .13, .02); s.rotation.z = -l * Math.PI / 2; }); });
  return { saida: [-.25, PE + .58, -F - .1], ...(entrada && { porta: [-1.9, PE + .56, F + .05] }), piso: [W, D], largo: 15.4, alto: 6.6, abre: 12.2, centro: 1.3, sobe: 2.9, escala: .94 };
};

export default {
  comodo,
  montar: criar(),
  cena: "hotel",
  sobre: "Um aparelho da sala, e não um brinquedo: tocava CD de música, mostrava fotos e enciclopédias e também rodava jogos. Nasceu caro, e quase ninguém soube dizer para que ele servia.",
  ficha: [["Lançamento", "1991, nos Estados Unidos"], ["Preço", "Perto de 1.000 dólares"], ["Processador", "Philips 68070, 15,5 MHz"], ["Memória", "1 MB"], ["Jogo", "CD-i, e também toca CD de música"]],
  dentro: ["De cima para baixo: a tampa de metal, a gaveta com o CD, o leitor, a fonte, a placa-mãe e a base. O painel sai pela frente.", "A fenda do fundo da placa é para um cartucho de vídeo. Com ele, o aparelho passava filmes em CD."],
  defeitos: [
    { titulo: "Os jogos salvos e a hora sumiram", nome: "Chip do relógio", falha: "A pilha de dentro acabou", peca: "relogio", tela: "aviso", aviso: ["MEMÓRIA CHEIA", "APAGUE ALGO"], texto: "A pilha que guarda a memória fica lacrada dentro deste chip e dura uns dez anos. Sem ela, ele esquece tudo ou diz que a memória está cheia.", conserto: "Troque o chip por um novo, de preferência em um soquete. Há quem corte a capa e ligue uma pilha de moeda." },
    { titulo: "A gaveta não abre ou volta sozinha", nome: "Correia da gaveta", falha: "Frouxa", peca: "correia", tela: "aviso", aviso: ["COLOQUE", "UM DISCO"], texto: "Uma correia de borracha leva a força do motor até a gaveta. Com os anos, ela afrouxa, e a graxa em volta seca.", conserto: "Correia nova, graxa velha para fora e graxa nova nos trilhos. É um conserto barato." },
    { titulo: "O CD gira, e nada começa", nome: "Lente do leitor", falha: "Suja ou fraca", peca: "lente", tela: "aviso", aviso: ["ERRO NO DISCO"], texto: "A lente lê o CD com um raio laser. Poeira e fumaça embaçam a lente, e ela deixa de enxergar o disco.", conserto: "Limpe com cotonete seco ou com um pouco de álcool. Só pense em trocar o leitor depois disso." },
    { titulo: "A imagem treme e o som chia", nome: "Capacitores da fonte", falha: "Secaram", peca: "filtro", tela: "chuvisco", texto: "Eles alisam a energia que vem da tomada. Secos, deixam passar um ruído que aparece na tela e no som.", conserto: "Troque todos pelo mesmo valor. A fonte guarda carga depois de desligada: deixe para quem tem prática." },
    { titulo: "O controle não responde", nome: "Entrada do controle", falha: "Solda trincada", peca: "controle", tela: "controle", texto: "A tomada redonda recebe todos os puxões do fio. Com o tempo, a solda dela racha, e o porteiro fica parado.", conserto: "Teste outro controle. Se não for ele, é só refazer a solda da tomada." },
    { titulo: "O aparelho não liga", nome: "Fusível da fonte", falha: "Queimado", peca: "fusivel", tela: "apagado", texto: "O fusível queima para proteger o resto quando a energia passa do limite. Sem ele, nada acende.", conserto: "Troque por um igual. Se o novo queimar na hora, há um curto na fonte, e ela precisa de conserto." },
  ],
};
