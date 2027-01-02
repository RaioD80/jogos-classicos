// 3DO, o primeiro, feito pela Panasonic em 1993: o FZ-1, com quatro colunas estriadas e a tampa que parece couro.
import { Group, Shape } from "../pecas.js";
import { circulo, comFuros, redondo, rotuloDisco } from "../pecas.js";
import { abertura, modernas } from "../pecas-modernas.js";
import { leitorDeCD } from "./neogeocd.js";
import comodo from "../comodos/salao94.js";
import "../cenas/volante.js";

const W = 10.7, D = 10, R = 1.35, FORA = .35, CX = W / 2 - R, CY = D / 2 - R, F = D / 2 - FORA, TAU = Math.PI * 2, Z = 1.95; // FORA: quanto a coluna sai do corpo. Z: o meio do CD
/** O rótulo do disco, igual em todos os modelos. */
export const rotulo = () => rotuloDisco("volante", 7.6, "NEED FOR SPEED", "3DO", "#16233c", "#ffd23a");
/** Volta do corpo vista de cima, da coluna esquerda da frente até a direita. f: recuo. estrias: os sulcos das colunas. */
const volta = (f, estrias) => { const r = R - f, b = Math.acos((R - FORA - f) / r), n = 15, p = []; [[-CX, -CY, -90], [-CX, CY, 180], [CX, CY, 90], [CX, -CY, 0]].forEach(([x, y, a]) => { const de = a / 360 * TAU + b, arco = Math.PI / 2 + 2 * b; for (let i = 0; i < n; i++) (estrias ? [[0, 0], [.74, 0], [.8, .07], [.95, .07]] : [[0, 0]]).forEach(([u, s]) => { const q = de - (i + u) / n * arco; p.push([x + Math.cos(q) * (r - s), y + Math.sin(q) * (r - s)]); }); p.push([x + Math.cos(de - arco) * r, y + Math.sin(de - arco) * r]); }); return p; };
const forma = (p) => { const s = new Shape(); p.forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](x, y)); s.closePath(); return s; };
// A parede em U, aberta na frente para o painel. pe: a coluna que vira pé
const casca = () => forma([...volta(0, true), ...volta(.2, false).reverse()]), pe = () => forma(Array.from({ length: 26 }, (_, i) => [[0, 0], [.74, 0], [.8, .07], [.95, .07]].map(([u, s]) => { const q = -(i + u) / 26 * TAU; return [Math.cos(q) * (R - .02 - s), Math.sin(q) * (R - .02 - s)]; })).flat());

/** As saídas de trás, em fila a partir de x. Devolve onde o cabo da TV entra. */
export function saidasDo3do(k, nivel, p, x, B) {
  const { caixa, tubo, plastico, metal } = k, T = p.T, preto = plastico("#141416", .5, .04), vira = (q) => { q.rotation.x = -Math.PI / 2; return q; };
  [["#e8c22e", 0], ["#e9e6dc", .62], ["#c8281e", 1.24]].forEach(([c, a]) => { caixa(nivel, .5, .52, .5, preto, x + a, T, B + .3, "saida", .04); vira(tubo(nivel, .17, .22, plastico(c, .4, .03), x + a, T + .27, B + .06, "saida")); vira(tubo(nivel, .1, .28, metal("#e4e7ea", .22), x + a, T + .27, B + .06, "saida")); });
  caixa(nivel, .5, .5, .5, preto, x + 1.9, T, B + .3, "saida", .04); vira(tubo(nivel, .18, .05, metal("#b9bdc4", .3), x + 1.9, T + .26, B + .06, "saida")); k.caixa(nivel, .6, .46, .6, metal("#c3c7cd", .3), x - .76, T, B + .32, "saida", .03); vira(tubo(nivel, .11, .3, metal("#d9b04a", .3), x - .76, T + .25, B + .06, "saida")); p.usar(x + .6, B + .36, 3.6, .9); return [x, T + .27, B - .2];
}
/** A placa do 3DO: processador, os dois chips de nome próprio, as memórias e a pilha de moeda. Os lugares são medidos do meio dela. */
export function placaDo3do(k, nivel, { w, d, x, z, semente, verde = "#1f6b4a", claro = "#369070", saida = -1.3, pilha = [-.34, .3], expansao = true }) {
  const { caixa, tubo, repetir, letreiro, metal, plastico, gCaixa, ouro } = k, p = k.placa(nivel, w, d, x, z, { semente, verde, claro }), T = p.T, B = z - d / 2, tomada = saidasDo3do(k, nivel, p, x + saida, B);
  if (expansao) { const a = x + w / 2 - .5; caixa(nivel, .5, .5, 2.4, plastico("#26272b", .5), a, T, B + 1.7, "expansao", .04); repetir(nivel, gCaixa(.05, .05, .07, .006), ouro(), Array.from({ length: 34 }, (_, i) => [a + (i % 2 ? .1 : -.1), T + .5, B + .66 + Math.floor(i / 2) * .13]), "expansao").castShadow = false; p.usar(a, B + 1.7, .9, 2.7); }
  p.chip("ARM60", "12,5 MHz", .98, .98, x - w * .22, z - d * .02, "processador", 4); p.chip("MADAM", "IMAGEM", 1.3, 1.3, x + w * .04, z - d * .02, "imagem", 4); p.chip("CLIO", "SOM", 1.3, 1.3, x + w * .04, z + d * .22, "clio", 4); p.chip("ROM", "1 MB", 1.1, .46, x - w * .22, z + d * .15, "rom", 2); p.chip("DAC", "SOM", .5, .34, x - w * .1, z - d * .27, "dac", 2);
  for (let i = 0; i < 8; i++) p.chip(i < 4 ? "VRAM" : "DRAM", "", .74, .32, x + w * .25 + (i % 2) * .92, z - d * .12 + Math.floor(i / 2) * .56, "memoria", 2);
  // Pilha de moeda que guarda os jogos salvos
  const a = x + w * pilha[0], b = z + d * pilha[1]; p.usar(a, b, 1.2, 1.2); tubo(nivel, .46, .07, plastico("#1b1c20", .5), a, T, b, "pilha", .5); tubo(nivel, .4, .13, metal("#dfe3e7", .2), a, T + .06, b, "pilha", .4, .03); caixa(nivel, .96, .03, .22, metal("#c9cdd3", .24), a + .1, T + .2, b, "pilha", .008); const n = letreiro(nivel, "3 V", .2, "#5a5f68", a, T + .196, b + .24, { peso: 800 }); n.userData.peca = "pilha";
  [[0, 0], [.42, 0], [0, .42], [.42, .42]].forEach(([q, c]) => p.capacitor(x - w * .24 + q, z - d * .3 + c, .14, .32, "audio")); [[.3, .34], [.4, .34], [.36, .42], [-.06, .4], [-.42, .06]].forEach(([q, c]) => p.capacitor(x + w * q, z + d * c, .15, .36, null)); p.espalhar(Math.round(w * d * 2.1)); return { p, tomada };
}
/** A fonte de dentro, comprida: transformador na frente, capacitores no meio e o fusível perto da tomada. */
export function fonteDo3do(k, nivel, x, z, { w = 2.7, d = 6.6 } = {}) {
  const { caixa, tubo, metal, liso, plastico } = k, q = k.placa(nivel, w, d, x, z, { semente: 305, verde: "#a07a42", claro: "#b48f55", peca: "fonte" }); q.transformador(x, z + d * .2, 1.3, "trafo"); [[-.66, -.1, .36, .86], [.36, -.1, .36, .86], [-.7, -.95, .24, .56], [.2, -.95, .24, .56]].forEach(([a, b, r, h], i) => q.capacitor(x + a, z + b, r, h, i < 2 ? "filtro" : null)); q.regulador(x + .7, z + d * .42, "regulador");
  const b = z - d / 2 + 1.1; caixa(nivel, .34, .16, 1, plastico("#16161a", .5), x - .7, q.T, b, "fusivel", .03); tubo(nivel, .1, .7, liso("#e9e1cf", .12), x - .7, q.T + .26, b - .35, "fusivel").rotation.x = Math.PI / 2; [-.36, .36].forEach((a) => caixa(nivel, .26, .28, .14, metal("#d9dce1", .22), x - .7, q.T + .1, b + a, "fusivel", .02)); q.usar(x - .7, b, .6, 1.3); caixa(nivel, .9, .62, .5, plastico("#141416", .5), x + .5, q.T, z - d / 2 + .26, null, .05); q.usar(x + .5, z - d / 2 + .3, 1.1, .7); q.espalhar(18); return q;
}
/** A bandeja do CD. A frente dela fica por conta de cada modelo. */
export const bandeja = (k, pai, x, z, { r = 2.14, cor = "#1d1e21", peca = null } = {}) => { const g = k.plastico(cor, .5, .06); k.laje(pai, comFuros(redondo(4.86, 5, .24, x, z + .1), redondo(1.3, 2.3, .6, x, z - .9)), .13, g, 0, -.2, 0, peca, .03); k.laje(pai, comFuros(circulo(r + .2, x, z), circulo(r + .05, x, z)), .08, g, 0, -.08, 0, peca, .015); k.disco(pai, r, rotulo(), x, -.02, z); };

function montar(kit) {
  const k = modernas(kit), { camada, caixa, tubo, laje, repetir, letreiro, frontal, botao, plastico, liso, metal, borracha, luz, gCaixa } = k, m = plastico("#36383a", .58, .16), couro = plastico("#3e4143", .74, .42), escuro = plastico("#232527", .5, .08), vao = liso("#08080a", .9), bronze = plastico("#a8897a", .36, .06), LETRA = "#8d9194", sai = (q) => { q.castShadow = false; return q; };
  const cantos = [[-CX, CY], [CX, CY], [-CX, -CY], [CX, -CY]];
  // Base: os quatro pés estriados, o fundo e a metade de baixo da volta
  const base = camada(0, -2.6, { nome: "Base" }); cantos.forEach(([x, z]) => { laje(base, pe(), .62, m, x, .05, z, null, .012); tubo(base, .9, .07, borracha("#101012"), x, 0, z); }); laje(base, redondo(W - FORA * 2 - .1, D - FORA * 2 - .1, .3), .1, m, 0, .56, 0, null, .02); laje(base, casca(), .98, m, 0, .66, 0, null, .012); repetir(base, gCaixa(.1, .02, 1.3, .01), vao, Array.from({ length: 18 }, (_, i) => [-3 + i * .35, .67, -1.2])).castShadow = false;
  const nivel = camada(.76, 0, { nome: "Placa-mãe" }), { tomada } = placaDo3do(k, nivel, { w: 6.1, d: 8.4, x: 1.5, z: -.1, semente: 699, saida: -1.5 }); fonteDo3do(k, camada(.76, .7, { nome: "Fonte de energia" }), -3.2, -.5);
  // A entrada do controle mora em uma plaquinha só dela
  const PX = 1.5, frente = camada(.76, -.35, { frente: 1.5, nome: "Plaquinha do controle" }), fz = k.placa(frente, 2.3, .9, PX, F - .74, { semente: 9, verde: "#2a5a8a", claro: "#4a80b0", peca: "controle" }); caixa(frente, 1.34, .62, .56, plastico("#1a1b1e", .5), PX, fz.T, F - .56, "controle", .04); k.nove(frente, PX, .42, F - .17, "controle"); frontal(frente, redondo(2, 1.3, .1), .05, plastico("#111113", .6), PX, .42, F - .27, "controle", .01);
  const andar = camada(1.36, 2.3, { nome: "Leitor de CD" }); laje(andar, comFuros(redondo(5.3, 7.4, .2, 0, .72), redondo(4.5, 3.9, .2, 0, Z - .1)), .1, metal("#9a9ea5", .36), 0, 0, 0, null, .015); [-2.5, 2.5].forEach((x) => caixa(andar, .1, .66, 7.2, metal("#8f949b", .36), x, .08, .72, null, .01)); const q = new Group(); q.position.y = .08; andar.add(q); leitorDeCD(k, q, Z, { w: 4.6, d: 4 }); caixa(andar, 4.7, .5, 2, metal("#a9adb4", .34), 0, .1, -1.9, null, .04);
  const gaveta = camada(2.36, 4.5, { frente: 3.2, nome: "Gaveta e CD" }); bandeja(k, gaveta, 0, Z); frontal(gaveta, abertura(5.5, .94, 0, .1, .05), .16, plastico("#2a2c2e", .52, .1), 0, 0, F - .16, null, .04, 4); sai(letreiro(gaveta, "Panasonic", .3, "#e0b95e", -.1, .1, F + .05, { de: "frente", peso: 800 }));
  // O painel, recuado entre as duas colunas
  const face = camada(.66, -1.2, { frente: 3.4, nome: "Painel da frente" }); frontal(face, comFuros(abertura(6.28, 2.32, 0, 1.17, .04), abertura(5.62, 1.06, 0, 1.8, .06), abertura(1.66, .9, PX, .55, .05)), .18, m, 0, 0, F - .2, null, .025); caixa(face, 6.2, .05, .03, escuro, 0, 1.02, F - .01, null, .01); const zf = F + .01;
  sai(letreiro(face, "R·E·A·L", .2, LETRA, -.55, .78, zf, { de: "frente", peso: 800, espaco: 3 })); sai(letreiro(face, "3DO INTERACTIVE MULTIPLAYER", .09, LETRA, -.55, .56, zf, { de: "frente", peso: 700, espaco: 1 })); sai(letreiro(face, "FZ-1", .1, LETRA, -.55, .38, zf, { de: "frente", peso: 700, espaco: 1 })); sai(letreiro(face, "3DO", .2, LETRA, -2.6, .6, zf, { de: "frente", peso: 900, espaco: 1 })); sai(letreiro(face, "CD", .2, LETRA, 2.66, .5, zf, { de: "frente", peso: 900 })); botao(face, .05, .02, luz("#ff4a38", 1.2), 2.66, .84, F - .01, null, .005); sai(letreiro(face, "ACCESS", .07, LETRA, 2.66, .96, zf, { de: "frente", peso: 700 }));
  // Tampa: a metade de cima da volta, o ombro e a placa de couro, com os dois botões de bronze nas colunas da frente
  const tampa = camada(1.7, 7.8, { nome: "Tampa" }); laje(tampa, casca(), 1.36, m, 0, 0, 0, null, .012); laje(tampa, forma(volta(0, true)), .16, m, 0, 1.34, 0, null, .012); laje(tampa, forma(volta(.06, false)), .1, m, 0, 1.46, 0, null, .05, 3); caixa(tampa, 6.2, .1, .3, m, 0, 1.3, F - .2, null, .02); laje(tampa, redondo(W - 2, D - 1.5, 1), .1, vao, 0, 1.5, -.02, null, .01); laje(tampa, redondo(W - 2.1, D - 1.6, .95), .34, couro, 0, 1.58, -.02, null, .13, 6);
  sai(letreiro(tampa, "Panasonic", .82, "#26282a", 0, 1.94, -1.1, { peso: 800 })); sai(letreiro(tampa, "R·E·A·L", .36, "#a3a7aa", .8, 1.94, -.06, { peso: 800, espaco: 5 }));
  const arco = (a, b, c) => { const s = new Shape(); s.absarc(0, 0, a, -Math.PI / 2 - c, -Math.PI / 2 + c, false); s.absarc(0, 0, b, -Math.PI / 2 + c, -Math.PI / 2 - c, true); s.closePath(); return s; }; [[-CX, "POWER", "liga"], [CX, "OPEN/CLOSE", "abre"]].forEach(([x, n, peca]) => { laje(tampa, arco(R + .075, R - .1, .62), .26, bronze, x, .78, CY, peca, .04, 3); sai(repetir(tampa, gCaixa(.02, .2, .02, .004), plastico("#7a6056", .5), Array.from({ length: 9 }, (_, i) => { const a = -.32 + i * .08; return [x + Math.sin(a) * (R + .078), .81, CY + Math.cos(a) * (R + .078), a]; }), peca)); const t = letreiro(tampa, n, .085, LETRA, x, 1.16, D / 2 + .012, { de: "frente", peso: 700 }); sai(t); });
  // Lado direito: a tampinha da expansão e as grades
  caixa(tampa, .03, .5, 1.5, escuro, W / 2 - FORA, .12, .9, null, .01); caixa(tampa, .05, .16, .5, vao, W / 2 - FORA + .01, .3, .9, null, .01); [-1, 1].forEach((l) => sai(repetir(tampa, gCaixa(.02, .07, 2.3, .006), vao, [0, 1, 2, 3].map((i) => [l * (W / 2 - FORA + .005), .2 + i * .2, -1.5]))));
  return { saida: [tomada[0], .76 + tomada[1], -F - .35], porta: [PX, 1.18, F + .05], piso: [W, D], largo: 15.6, alto: 7.4, abre: 13.6, centro: 1.7, sobe: 3.3 };
}

export default {
  comodo,
  montar,
  cena: "volante",
  sobre: "A empresa 3DO não fabricava nada: ela criou o projeto e deixou outras marcas fazerem o aparelho. A Panasonic saiu na frente em 1993, com um console bonito, forte e caro demais. Quase ninguém pôde comprar.",
  ficha: [["Lançamento", "1993, nos Estados Unidos"], ["Preço", "699 dólares"], ["Processador", "ARM60, 12,5 MHz"], ["Memória", "2 MB, mais 1 MB para a imagem"], ["Controles", "Até oito, um ligado no outro"]],
  dentro: ["De cima para baixo: a tampa, a gaveta com o CD, o leitor, a fonte, a placa-mãe e a base com os quatro pés. O painel sai pela frente.", "MADAM e CLIO são os nomes dos dois chips que cuidam da imagem e do som. A plaquinha azul é só para a entrada do controle."],
  defeitos: [
    { titulo: "O console não liga", nome: "Capacitores da fonte", falha: "Vazaram", peca: "filtro", tela: "apagado", texto: "Com os anos, estas pecinhas perdem o líquido de dentro. A fonte enfraquece, até não conseguir mais ligar o aparelho.", conserto: "Troque todas pelo mesmo valor e limpe o que vazou. A fonte guarda carga mesmo fora da tomada: deixe para quem tem prática." },
    { titulo: "Os jogos salvos sumiram", nome: "Pilha da memória", falha: "Acabou", peca: "pilha", tela: "aviso", aviso: ["MEMÓRIA VAZIA"], texto: "Os jogos ficam salvos dentro do próprio console, e esta pilha de moeda segura a memória. Quando ela acaba, tudo se perde.", conserto: "Pilha nova resolve. Vale colocar um suporte de encaixe, e a próxima troca sai sem solda." },
    { titulo: "Coloco o CD, e nada começa", nome: "Lente do leitor", falha: "Suja ou fraca", peca: "lente", tela: "aviso", aviso: ["COLOQUE", "UM DISCO"], texto: "A lente lê o CD com um raio laser. Poeira embaça a lente, e ela deixa de enxergar o disco.", conserto: "Limpe com cotonete seco ou com um pouco de álcool. Só pense em trocar o leitor depois disso." },
    { titulo: "O CD não gira", nome: "Motor do disco", falha: "Perdeu a força", peca: "eixo", tela: "aviso", aviso: ["ERRO NO DISCO"], texto: "Este motor precisa chegar rápido à velocidade certa. Cansado, ele tenta, para e tenta de novo, e o jogo não abre.", conserto: "Motor igual, de um leitor parado, resolve. Anote a altura do prato antes de tirar: ela precisa ficar a mesma." },
    { titulo: "Tem imagem, mas não tem som", nome: "Capacitores do som", falha: "Secaram", peca: "audio", tela: "mudo", texto: "O som passa por estes capacitores antes de chegar à TV. Secos, eles deixam o som baixo, chiado ou mudo.", conserto: "São baratos: troque os quatro de uma vez, pelo mesmo valor e com o lado certo para o positivo." },
    { titulo: "Nenhum controle responde", nome: "Entrada do controle", falha: "Solda trincada", peca: "controle", tela: "controle", texto: "Só existe uma entrada, e os outros controles se ligam no primeiro. Se ela falha, todos param juntos.", conserto: "Teste outro controle antes. Depois limpe os contatos e refaça a solda da plaquinha." },
  ],
};
