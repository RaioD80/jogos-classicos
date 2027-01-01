// Atari Jaguar, de 1993: o último console da Atari. Um bloco cinza-escuro que desce para a frente, com um prato raso no meio e barbatanas nos cantos de trás.
import { Group, Shape, circulo, comFuros, curvas, redondo, rotulo } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas } from "../pecas-antigas.js";
import { semMira } from "../pecas-portateis.js";
import { jaguar } from "../controles-raros.js";
import { DoubleSide, LatheGeometry, Vector2 } from "../lib/three.js";
import comodo from "../comodos/estudio94.js";
import "../cenas/teia.js";

const LARG = 9.77, W = LARG / 2, T = 4.64, F = 4.64, DESCE = .125, INC = Math.atan(DESCE), C = .5, LADO = 3.05, CORTE = -1.5; // T e F: fundo e frente. DESCE: quanto o tampo baixa a cada passo para a frente. LADO e CORTE: o canto das barbatanas
export const altura = (z) => 2.34 - DESCE * (z + T);
// Contornos vistos de cima. f encolhe por igual
const base = (f = 0) => curvas([-W + f, T - f], [W - f, T - f], [W - f, -2.7], [W - .1 - f, -3.4, W - .5 - f, -3.7 + f, W - 1 - f, -3.9 + f], [2.4, -F + f - .1, -2.4, -F + f - .1, -W + 1 + f, -3.9 + f], [-W + .5 + f, -3.7 + f, -W + .1 + f, -3.4, -W + f, -2.7], [-W + f, T - f]);
const corpo = (f = 0) => curvas([-LADO + f, T - f], [LADO - f, T - f], [LADO - f, -CORTE - f], [W - f, -CORTE - f], [W - f, -2.7], [W - .1 - f, -3.4, W - .5 - f, -3.7 + f, W - 1 - f, -3.9 + f], [2.4, -F + f - .1, -2.4, -F + f - .1, -W + 1 + f, -3.9 + f], [-W + .5 + f, -3.7 + f, -W + .1 + f, -3.4, -W + f, -2.7], [-W + f, -CORTE - f], [-LADO + f, -CORTE - f], [-LADO + f, T - f]);
/** Muda a altura dos pontos de uma peça: f recebe y e z e devolve o y novo. d: quanto a superfície desce para a frente. */
export const inclina = (m, f, d = DESCE) => { const p = m.geometry.attributes.position, n = m.geometry.attributes.normal; for (let i = 0; i < p.count; i++) { p.setY(i, f(p.getY(i), p.getZ(i))); const x = n.getX(i), y = n.getY(i), z = n.getZ(i) + y * d, l = Math.hypot(x, y, z) || 1; n.setXYZ(i, x / l, y / l, z / l); } return m; };
const beico = () => curvas([-3.1, -3.5], [-2.6, -2.7, -1.3, -2.14, 0, -2.14], [1.3, -2.14, 2.6, -2.7, 3.1, -3.5], [3.3, -3.95, 3.1, -4.34, 2.7, -4.5], [1.5, -4.96, -1.5, -4.96, -2.7, -4.5], [-3.1, -4.34, -3.3, -3.95, -3.1, -3.5]);
/** Entrada larga, com os pinos em três fileiras. */
const quinze = (k, pai, x, y, z, peca) => { k.frontal(pai, comFuros(redondo(1.62, .58, .1), redondo(1.4, .4, .08)), .1, k.plastico("#17181a", .5, .05), x, y, z, peca, .02); k.frontal(pai, redondo(1.44, .44, .08), .03, k.liso("#050506", .9), x, y, z - .01, peca, 0); k.repetir(pai, k.gCaixa(.05, .05, .1, .012), k.metal("#e0b04a", .25), Array.from({ length: 15 }, (_, i) => [x + (i % 5 - 2) * .24 + (Math.floor(i / 5) - 1) * .05, y + (1 - Math.floor(i / 5)) * .12, z + .05]), peca); };

/** A placa: o Tom desenha, o Jerry faz o som, e o 68000 é o mesmo processador do Mega Drive. */
function placa(k, v, camada) {
  const { caixa, tubo, plastico, metal } = k, nivel = camada(.24, .1, { nome: "Placa-mãe" }), p = k.placa(nivel, 8.9, 7.4, 0, -.5, { semente: 93, verde: "#1f6a46", claro: "#3a9066" }), preto = plastico("#151618", .5, .05);
  [["TOM", "DESENHO", 1.5, 1.5, -1.3, .9, "tom", 4], ["JERRY", "SOM", 1.36, 1.36, 1, .9, "jerry", 4], ["68000", "13,3 MHz", 1.16, 1.16, 2.9, .9, "processador", 4], ["BOOT", "", .84, .5, 3.2, -.7, "boot"]].forEach((c) => p.chip(...c)); [[-3.6, .1], [-3.6, .74], [-3.6, 1.38], [-3.6, 2.02]].forEach(([x, z]) => p.chip("DRAM", "512 KB", 1.06, .46, x, z, "ram"));
  k.encaixe(nivel, 4.1, 0, -3.1, "encaixe", { alto: .66 }); p.usar(0, -3.1, 4.5, 1.2); p.chip("U38", "", .66, .5, -2.2, -1.1, "regulador"); semMira(nivel, () => p.chip("REG1", "", .5, .36, -3.1, -1.1, "regulador")); tubo(nivel, .3, .4, plastico("#2b2d33", .5, .1), -1.3, p.T, -1.1, null, .3, .08); p.usar(-1.3, -1.1, .7, .7);
  [[-2.7, -2.1, .2, .42], [-3.3, -2.1, .2, .42]].forEach((c) => p.capacitor(...c)); semMira(nivel, () => p.capacitor(3.9, -1.6, .17, .36)); const entrada = (x) => { quinze(k, nivel, x, .42, 3.28, "entradas"); caixa(nivel, 1.5, .52, .5, preto, x, p.T, 2.9, "entradas", .04); p.usar(x, 2.9, 1.7, .8); }; entrada(-1.35); semMira(nivel, () => entrada(1.35));
  caixa(nivel, .46, .1, .46, preto, 0, p.T, 2, "liga", .03); tubo(nivel, .12, .14, plastico("#d8402e", .4), 0, p.T + .08, 2, "liga"); tubo(nivel, .07, .12, k.luz("#ff3a2a", 1.6), 0, p.T, 2.5); p.usar(0, 2.2, .7, .9);
  caixa(nivel, .56, .46, .6, preto, -3.7, p.T, -3.7, "tomada", .05); tubo(nivel, .15, .08, metal("#c9ccd1", .3), -3.7, p.T + .23, -4.02, "tomada").rotation.x = -Math.PI / 2; p.usar(-3.7, -3.7, .8, .9); v.modulador(nivel, 3.5, p.T, -3.5, { w: 1.3, d: .8, h: .46, peca: "antena" }); p.usar(3.5, -3.5, 1.5, 1.1);
  const ouro = metal("#e3b653", .24); caixa(nivel, 1.9, .06, .5, plastico("#1f6a46", .5), -2.1, -.03, -4.34, "video", .01); k.repetir(nivel, k.gCaixa(.09, .012, .4, .003), ouro, Array.from({ length: 12 }, (_, i) => [-2.1 + (i - 5.5) * .15, .036, -4.36]), "video"); caixa(nivel, 1.5, .06, .5, plastico("#1f6a46", .5), 1.6, -.03, -4.34, null, .01); k.repetir(nivel, k.gCaixa(.09, .012, .4, .003), ouro, Array.from({ length: 9 }, (_, i) => [1.6 + (i - 4) * .15, .036, -4.36])); p.espalhar(52);
}
/** O cartucho, com a alça redonda em cima. y: onde fica o pé dele. */
export function cartucho(k, pai, x, y, z, peca = "cartucho") {
  const q = new Group(), m = k.plastico("#2a2b2f", .46, .1), alca = () => curvas([-1.86, 0], [1.86, 0], [1.86, 2.5], [1.86, 2.9, 1.5, 3.12, 0, 3.12], [-1.5, 3.12, -1.86, 2.9, -1.86, 2.5], [-1.86, 0]); q.position.set(x, y, z); q.rotation.x = INC; pai.add(q); k.frontal(q, comFuros(alca(), curvas([-1.2, 2.56], [1.2, 2.56], [1.2, 2.78, .8, 2.86, 0, 2.86], [-.8, 2.86, -1.2, 2.78, -1.2, 2.56])), .62, m, 0, 0, -.31, peca, .07, 4); k.adesivo(q, 3.1, 1.66, .02, rotulo(930, 500, "teia", 14.2, { titulo: "TEMPEST 2000", fundo: "#14062e", cor: "#ffe24a", faixa: .24 }), 0, 1.5, .32, peca);
  k.repetir(q, k.gCaixa(.1, .5, .02, .004), k.metal("#e0b04a", .25), Array.from({ length: 26 }, (_, i) => [(i - 12.5) * .12, .2, .315])); return q;
}
const carcaca = (k, camada, sobe) => {
  const { laje, caixa, tubo, plastico, liso, luz, letreiro, frontal } = k, casca = camada(C, sobe, { nome: "Carcaça" }), m = plastico("#313237", .5, .16), vao = liso("#060607", .95), H = (z) => altura(z) - C, cima = new Group(); cima.position.set(0, H(0), 0); cima.rotation.x = INC; casca.add(cima);
  inclina(laje(casca, comFuros(corpo(0), corpo(.12)), 1, m, 0, 0, 0, null, .01), (y, z) => y * (H(z) - .05), 0); inclina(laje(casca, comFuros(corpo(0), redondo(3.96, 1.24, .1, 0, -3.5), circulo(2.25, 0, -.35)), .14, m, 0, 0, 0, null, .07, 4), (y, z) => y + H(z) - .14); inclina(laje(casca, comFuros(redondo(4.06, 1.34, .12, 0, -3.5), redondo(3.86, 1.14, .08, 0, -3.5)), .9, vao, 0, 0, 0, null, .01), (y, z) => y + H(z) - .96);
  const prato = k.por(cima, new LatheGeometry([[2.44, .002], [2.38, .014], [2.3, .01], [2.16, -.03], [1.86, -.08], [1.2, -.135], [.5, -.155], [0, -.16]].map((q) => new Vector2(...q)), 64), plastico("#313237", .5, .16), 0, 0, -.35); prato.material.side = DoubleSide;
  // Barbatanas: um canto mais baixo e dez lâminas em pé, que descem para fora
  [-1, 1].forEach((l) => { const w = W - LADO, x = l * (LADO + w / 2), baixo = (z) => H(z) - .96; inclina(laje(casca, redondo(w, T + CORTE, .05, x, (CORTE - T) / 2), 1, m, 0, 0, 0, null, .02), (y, z) => y * baixo(z)); for (let i = 0; i < 10; i++) { const z = -4.5 + i * .31, h = H(z) - .01, b = baixo(z) - .04, s = new Shape(); s.moveTo(l * (LADO - .1), b); s.lineTo(l * (LADO - .1), h); s.lineTo(l * (LADO + .3), h); s.quadraticCurveTo(l * (LADO + 1.1), h - .05, l * (W - .03), b + .2); s.lineTo(l * (W - .03), b); s.closePath(); frontal(casca, s, .15, m, 0, 0, z, null, .025); } });
  // Beiço da frente, com o botão de ligar na ponta
  inclina(laje(casca, beico(), .34, m, 0, 0, 0, null, .09, 5), (y, z) => y + H(z) - .2 - Math.max(0, z - 2.9) ** 2 * .05, DESCE); laje(cima, new Shape().absellipse(0, -2.62, .5, .24, 0, Math.PI * 2), .16, plastico("#d3221f", .24, .02), 0, .1, 0, "botao", .07, 4); tubo(cima, .05, .03, luz("#ff3a2a", 1.8), 0, .13, 3.1);
  const deita = (t, h, cor, x, z, y, o = {}) => { const q = letreiro(cima, t, h, cor, x, y, z, { peso: 800, espaco: 2, ...o }); q.rotation.z = o.gira ?? 0; return q; }; deita("ATARI", .24, "#e9e6de", 0, 3.5, .125, { espaco: 3 }); [["64-BIT", -1.94, 4, -.22], ["INTERACTIVE", -.84, 4.19, -.1], ["MULTIMEDIA", .56, 4.2, .07], ["SYSTEM", 1.74, 4.04, .21]].forEach(([t, x, z, gira]) => deita(t, .165, "#e9e6de", x, z, .09, { gira, espaco: 1 })); deita("JAGUAR", .62, "#d8302a", -3.3, 2.2, .012, { gira: .2, italico: true, peso: 900, espaco: 1 });
  frontal(casca, redondo(4.9, .48, .08, 0, -.25), .06, vao, 0, 0, F - .34, null, .01); [-1.35, 1.35].forEach((x) => frontal(casca, comFuros(redondo(1.9, .46, .1, x, -.25), redondo(1.5, .3, .06, x, -.25)), .1, plastico("#1b1c1f", .5, .05), 0, 0, F - .26, null, .02)); [-3.7, 3.7].forEach((x) => caixa(casca, .9, .05, .05, vao, x, .36, 3.9, null, .01)); return casca;
};

/** cd: o aparelho que vai em cima. leitor: a função que desenha as camadas dele. */
export const criar = ({ leitor, ...resto } = {}) => (kit) => {
  const k = modernas(kit), v = antigas(k), { camada, laje, repetir, plastico, borracha, gTubo } = k, m = plastico("#2a2b2f", .55, .12), fundo = camada(0, -2.1, { nome: "Base" }); laje(fundo, base(0), .1, m, 0, 0, 0, null, .04, 3); laje(fundo, comFuros(base(0), base(.13)), C - .05, m, 0, .05, 0, null, .025); repetir(fundo, gTubo(.34, .1), borracha("#111113"), [[-3.8, -3.6], [3.8, -3.6], [-3.4, 2.9], [3.4, 2.9]].map(([x, z]) => [x, -.04, z]));
  placa(k, v, camada); if (!leitor) { const escudo = camada(.95, 1.5, { nome: "Blindagem" }); k.blindagem(escudo, 7.2, 3.9, .22, [redondo(1.3, 1.3, .1, -1.3, .1)], [[-3.2, -1.5, 22, 2], [.1, .9, 11, 3]]); escudo.children.forEach((q) => { q.position.z += .1; }); }
  carcaca(k, camada, leitor ? 2.1 : 3.9); if (leitor) leitor(k, camada); else cartucho(k, camada(0, 6.6, { nome: "Cartucho" }), 0, 1.06, -3.44);
  k.fonteDeFora(camada(0, 0, { nome: leitor ? undefined : "Fonte de fora", solta: true }), 11, -4.6, -.25, { w: 2.5, h: 1.8, d: 3.3, etiqueta: "#c9c5ba", linhas: ["ATARI JAGUAR", "ENTRADA 120V 60Hz", "SAÍDA 9V  1,2A"], acesa: null, cabo: [[-3.7, .5, -T - .1], [-3.4, .3, -T - 1.3], [0, .12, -T - 2.2], [7, .12, -T - 2.4], [10.6, .6, -6.5]], parede: [[11.6, .4, -6.2], [12.8, .12, -8.2], [15, .12, -10.4]] });
  return { saida: [-2.1, .5, -T], porta: [-1.35, .62, F - .2], piso: [LARG, T * 2], inteiro: true, largo: 12.6, alto: 6, abre: 8.8, centro: 1.5, sobe: 2, ...resto };
};

export default {
  comodo,
  montar: criar(),
  controle: (k, g) => jaguar(k, g),
  cena: "teia",
  sobre: "O último console da Atari. A propaganda dizia que ele tinha 64 bits e mandava o público fazer as contas. Era forte, mas difícil de programar, e quase não teve jogos.",
  ficha: [["Lançamento", "Novembro de 1993, em Nova York e São Francisco"], ["Preço", "250 dólares"], ["Processador", "68000 de 13,3 MHz, com os chips Tom e Jerry"], ["Memória", "2 MB"], ["Controles", "Dois, com três botões e doze teclas"]],
  dentro: ["De cima para baixo: o cartucho, a carcaça, a chapa de metal, a placa-mãe e a base. Ao lado fica a fonte.", "O Tom desenha a imagem e o Jerry faz o som. O 68000 é da mesma família do processador do Mega Drive."],
  defeitos: [
    { titulo: "A tela fica toda vermelha e ele dá um rugido", nome: "Encaixe do cartucho", falha: "Não leu o jogo", peca: "encaixe", tela: "vermelha", texto: "É o jeito do Jaguar avisar que não leu o cartucho. O console está vivo: quase sempre é só sujeira nos contatos.", conserto: "Limpe os contatos do cartucho com álcool isopropílico e encaixe de novo, até o fundo. Veja se não há pino torto." },
    { titulo: "Ligo e não acontece nada", nome: "Cartucho mal encaixado", falha: "Ficou solto", peca: "cartucho", tela: "apagado", texto: "Sem um cartucho bem firme, às vezes nem a luzinha acende. Muita gente já achou que o console tinha queimado.", conserto: "Aperte o cartucho até o fim, com calma. Só depois desconfie da fonte e da placa." },
    { titulo: "A luz acende, mas a TV fica sem sinal", nome: "Contatos da imagem", falha: "Enferrujaram", peca: "video", tela: "semsinal", texto: "Atrás, a tomada da TV é a própria beirada da placa. Com o tempo ela escurece, e a imagem some.", conserto: "Esfregue os contatos com uma borracha branca macia e passe álcool isopropílico. Quase sempre a imagem volta." },
    { titulo: "Usei outra fonte e ele morreu", nome: "Reguladores de força", falha: "Queimaram", peca: "regulador", tela: "apagado", texto: "Ele pede 9 volts, com o positivo no meio do plugue. Uma fonte parecida, mas ao contrário, queima estes chips pequenos.", conserto: "Dá para trocar os reguladores com um soldador fino. Antes de ligar, confira os volts e o lado do positivo." },
    { titulo: "A imagem ficou fraca e com ondas", nome: "Capacitores", falha: "Secaram", peca: "capacitores", tela: "fraco", texto: "São os copinhos que seguram a força da placa. Depois de trinta anos eles secam, e a imagem perde o brilho.", conserto: "Troque todos de uma vez, com o mesmo valor e do mesmo lado. O conjunto novo custa pouco." },
    { titulo: "O controle para no meio do jogo", nome: "Entradas dos controles", falha: "Mau contato", peca: "entradas", tela: "controle", texto: "O plugue tem quinze pinos, em três fileiras apertadas. Um puxão no fio pode entortar um pino ou soltar o contato.", conserto: "Desentorte o pino com uma pinça fina. Se continuar, teste outro controle antes de abrir o console." },
  ],
};
