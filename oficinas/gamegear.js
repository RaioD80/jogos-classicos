// Game Gear, por dentro e por fora.
import { redondo, circulo, comFuros, curvas, rotulo } from "../pecas.js";
import { modernas, etiquetaTecnica, apoiado } from "../pecas-modernas.js";
import "../cenas/columns.js";
import comodo from "../comodos/carro.js";

export const LARG = 8.08, PROF = 4.35, ALTO = 1.46; // 21 x 11,3 x 3,8 cm
const F = PROF / 2, SX = -.04, SZ = -.46; // SX e SZ: centro da tela
const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
export const contorno = (f = 0) => { const w = LARG / 2 - f, h = F - f; return curvas([-w + .42, h - .05], [-1.5, h + .04, 1.5, h + .04, w - .42, h - .05], [w - .1, h - .1, w, h - .3, w, h - .75], [w + .02, .2, w, -.3, w - .05, -h + 1.25], [w - .14, -h + .45, w - .6, -h + .12, w - 1.3, -h + .08], [1.3, -h - .03, -1.3, -h - .03, -w + 1.3, -h + .08], [-w + .6, -h + .12, -w + .14, -h + .45, -w + .05, -h + 1.25], [-w, -.3, -w - .02, .2, -w, h - .75], [-w, h - .3, -w + .1, h - .1, -w + .42, h - .05]); };
export const moldura = (f = 0) => curvas([-2.42 - f, 1.86 + f], [-1, 1.92 + f, 1, 1.92 + f, 2.42 + f, 1.86 + f], [2.62 + f, 1.84 + f, 2.62 + f, 1.6, 2.54 + f, 1.4], [2.3 + f, .8, 2.1 + f, .1, 1.94 + f, -.42 - f * .4], [1.82 + f, -.78 - f, 1.66, -.86 - f, 1.3, -.88 - f], [.5, -.93 - f, -.5, -.93 - f, -1.3, -.88 - f], [-1.66, -.86 - f, -1.82 - f, -.78 - f, -1.94 - f, -.42 - f * .4], [-2.1 - f, .1, -2.3 - f, .8, -2.54 - f, 1.4], [-2.62 - f, 1.6, -2.62 - f, 1.84 + f, -2.42 - f, 1.86 + f]);
export const inteira = (m) => { const u = m.geometry.attributes.uv, p = m.geometry.attributes.position; m.geometry.computeBoundingBox(); const { min, max } = m.geometry.boundingBox; for (let i = 0; i < u.count; i++) u.setXY(i, (p.getX(i) - min.x) / (max.x - min.x), (p.getY(i) - min.y) / (max.y - min.y)); return m; }; // a imagem toda, sem cortar

/** A frente: moldura preta brilhante, direcional redondo, botões e o alto-falante. Y: altura da face. alto: quanto ela desce. */
export function rosto({ caixa, tubo, laje, repetir, letreiro, plastico, liso, luz, gTubo }, frente, Y, alto, cores) {
  const preto = plastico(cores.corpo, .46, .06), tecla = plastico(cores.tecla, .38, .03), fosco = plastico("#141417", .7), vao = liso("#050506", .95), LETRA = cores.letra;
  const Q = "frente", R = "carcaca", janela = redondo(2.56, 1.94, .08, SX, SZ - .08), dela = (m) => { m.userData.peca = Q; return m; }; laje(frente, comFuros(contorno(0), janela), alto, preto, 0, Y - .06 - alto, 0, R, .26, 6); laje(frente, comFuros(moldura(.14), moldura(0)), .12, preto, 0, Y - .06, 0, R, .06, 4); laje(frente, comFuros(moldura(0), janela), .05, liso("#08080a", .1), 0, Y - .05, 0, Q, .01); laje(frente, comFuros(redondo(2.86, 2.24, .16, SX, SZ - .08), janela), .07, plastico("#34343b", .4), 0, Y - .04, 0, Q, .03, 3);
  laje(frente, comFuros(circulo(.62, -3.02, -.62), circulo(.5, -3.02, -.62)), .1, preto, 0, Y - .08, 0, R, .04, 3); tubo(frente, .5, .05, fosco, -3.02, Y - .06, -.62, Q); tubo(frente, .46, .1, tecla, -3.02, Y - .04, -.62, Q, .46, .05); [[.74, .22], [.22, .74]].forEach(([w, d]) => caixa(frente, w, .06, d, tecla, -3.02, Y + .04, -.62, Q, .03));
  [[2.72, .28, "1"], [3.22, -.06, "2"]].forEach(([x, z, n]) => { laje(frente, comFuros(circulo(.32, x, z), circulo(.25, x, z)), .06, preto, 0, Y - .07, 0, R, .02); tubo(frente, .24, .13, tecla, x, Y - .06, z, Q, .24, .06); dela(letreiro(frente, n, .2, LETRA, x - .02, Y - .055, z - .42, { peso: 700 })); }); tubo(frente, .2, .13, plastico(cores.start, .32), 3, Y - .06, -1.12, Q, .2, .06); dela(letreiro(frente, "START", .14, LETRA, 3.42, Y - .055, -1.12, { peso: 700 }));
  repetir(frente, gTubo(.045, .012), vao, Array.from({ length: 25 }, (_, i) => [-3.3 + (i % 5) * .16, Y - .062, .66 + Math.floor(i / 5) * .16]), Q); ["#e2332c", "#2fae4a", "#2f6fe0"].forEach((c, i) => { const r = caixa(frente, .09, .012, .24, plastico(c, .4), -2.02 + i * .15, Y, -1.52, Q, .005); r.rotation.y = -.42; }); [["GAME", -1.24], ["GEAR", -1.02]].forEach(([n, z]) => dela(letreiro(frente, n, .2, "#f2f2f5", -1.9, Y, z, { peso: 800 }))); dela(letreiro(frente, "SEGA", .22, "#f2f2f5", 1.92, Y, -1.3, { peso: 900, espaco: 2 })); tubo(frente, .04, .02, luz("#ff3a2a", 1.5), -1.78, Y - .002, -.72, Q);
}

/** cores: { corpo, tecla, start, letra } */
export const criar = (cores) => function montar(kit, _, telaPropria) {
  const { camada, repetir, caixa, tubo, laje, cabo, mola, letreiro, placa, parafusos, plastico, liso, metal, luz, ouro, gCaixa, gTubo, plano, visor } = modernas(kit);
  const preto = plastico(cores.corpo, .46, .06), fosco = plastico("#141417", .7), vao = liso("#050506", .95), deitado = (m) => { m.rotation.x = Math.PI / 2; return m; };
  const { pose, pisoEmPe } = apoiado(kit, LARG, PROF, ALTO, { para: [.6, -1] });

  // As seis pilhas, três de cada lado, e as duas tampas delas
  const pilhas = camada(0, -3.9, { nome: "Pilhas e tampas" }), P = "pilhas"; [-2.72, 2.72].forEach((x, k) => { laje(pilhas, redondo(2.16, 1.96, .22, x, .1), .09, preto, 0, 0, 0, null, .02); caixa(pilhas, .7, .03, .12, vao, x, -.012, .84, null, .01); [-.5, .1, .7].forEach((z, i) => { const l = (i + k) % 2 ? 1 : -1; [[0, 1.86, plastico("#23252b", .4), .27], [l * .6, .62, plastico("#d98b2b", .36), .274]].forEach(([d, c, m, r]) => { tubo(pilhas, r, c, m, x + d + c / 2, .37, z, P).rotation.z = Math.PI / 2; }); tubo(pilhas, .09, .1, metal("#d9dde2", .25), x + l * .97 + .05, .37, z, P).rotation.z = Math.PI / 2; }); });

  // Tampa de trás, com os vãos das pilhas e os contatos de mola
  const tras = camada(.03, -2, { nome: "Tampa traseira" }), C = "contatos", vaos = [-2.72, 2.72].map((x) => redondo(2.16, 1.96, .22, x, .1)); laje(tras, comFuros(contorno(0), ...vaos), .12, preto, 0, 0, 0, null, .05, 3); laje(tras, comFuros(contorno(0), contorno(.13)), .7, preto, 0, .04, 0, null, .03, 3);
  [-2.72, 2.72].forEach((x) => { laje(tras, comFuros(redondo(2.28, 2.08, .26, x, .1), redondo(2.16, 1.96, .22, x, .1)), .5, preto, 0, .08, 0, null, .01); [-1, 1].forEach((l) => [-.5, .1, .7].forEach((z) => { caixa(tras, .03, .36, .42, metal("#cfd3d8", .25), x + l * 1.06, .18, z, x > 0 ? C : null, .01); if (l > 0) [0, .05, .1].forEach((d) => { tubo(tras, .13 - d * .5, .03, metal("#dfe3e8", .2), x + l * (1.03 - d), .36, z, x > 0 ? C : null).rotation.z = Math.PI / 2; }); })); });
  plano(tras, 2.1, .84, etiquetaTecnica(500, 200, ["GAME GEAR", "9V  850 mA"], { fundo: "#2a2a2f", tinta: "#d9d8df", barras: false }), 0, .125, .5); parafusos(tras, [[-3.6, 1.55], [3.6, 1.55], [-1.3, -1.8], [1.3, -1.8]], .13);

  // Duas plaquinhas: a do som, com o volume e o fone, e a da energia, com a chave de ligar
  const lado = camada(.62, -1, { nome: "Placas de som e de energia" }), S = "som", a = placa(lado, 2.3, 1.05, -2.55, -1.42, { semente: 61, verde: "#1d5a3a", claro: "#2c7a50" }); a.chip("AMPLIF", "SOM", .62, .4, -2.7, -1.62, S); [[-3.4, -1.24], [-3.05, -1.16], [-2.2, -1.2], [-1.82, -1.2]].forEach(([x, z]) => a.capacitor(x, z, .13, .26, S)); tubo(lado, .34, .13, plastico("#33333a", .5), -1.86, .08, -1.78); caixa(lado, .5, .3, .4, fosco, -3.34, .07, -1.74, null, .04); deitado(tubo(lado, .1, .05, metal("#c9ccd2", .2), -3.34, .22, -1.98)); a.usar(-1.86, -1.78, .7, .4); a.usar(-3.34, -1.74, .6, .5); a.espalhar(8);
  const E = "energia", b = placa(lado, 2.3, 1.05, 2.55, -1.42, { semente: 27, verde: "#1d5a3a", claro: "#2c7a50" }); b.capacitor(2, -1.2, .17, .36, E); b.capacitor(2.42, -1.2, .17, .36, E); tubo(lado, .24, .26, metal("#b8703a", .4), 2.9, .07, -1.2, E); tubo(lado, .27, .06, fosco, 2.9, .3, -1.2, E); caixa(lado, .5, .34, .44, fosco, 3.4, .07, -1.72, null, .04); caixa(lado, .6, .18, .3, metal("#c3c7cd", .3), 2.1, .07, -1.78, "chave", .03); caixa(lado, .24, .14, .24, plastico("#d3262e", .4), 2, .14, -1.96, "chave", .03); b.usar(3.4, -1.72, .6, .5); b.usar(2.1, -1.78, .7, .4); b.usar(2.9, -1.2, .6, .5); b.espalhar(8);

  const nivel = camada(.8, .6, { nome: "Placa-mãe" }), p = placa(nivel, 7.1, 3, 0, .32, { semente: 77, verde: "#1d5a3a", claro: "#2c7a50" }), K = "capacitores"; p.chip("Z80", "3,58 MHz", .9, .9, -1.25, .3, null, 4); p.chip("VÍDEO E SOM", "SEGA", 1.15, 1.15, .1, .4, null, 4); p.chip("RAM", "8 KB", .8, .46, 1.42, .1); p.chip("VRAM", "16 KB", .8, .46, 1.42, .75);
  [[-1.95, -.55], [-1.5, -.6], [-2, 1.2], [2.05, 1.3], [.95, 1.4], [-.6, 1.45]].forEach(([x, z]) => p.capacitor(x, z, .13, .26, K)); const X = "encaixe"; caixa(nivel, 3, .34, .46, plastico("#26272c", .55), 0, .07, -.98, X, .04); caixa(nivel, 2.6, .15, .08, vao, 0, .16, -1.2, X, .02); repetir(nivel, gCaixa(.05, .02, .22, .006), metal("#e0b14a", .26), Array.from({ length: 23 }, (_, i) => [(i - 11) * .11, .22, -1.27]), X); p.usar(0, -.98, 3.1, .6);
  [[-3.02, -.62], [2.72, .28], [3.22, -.06]].forEach(([x, z], i) => { const lista = i ? [[0, 0]] : [[0, -.26], [0, .26], [-.26, 0], [.26, 0]]; repetir(nivel, gTubo(i ? .2 : .12, .012), metal("#e2b85a", .3), lista.map(([u, v]) => [x + u, .072, z + v])); p.usar(x, z, i ? .5 : .8, i ? .5 : .8); }); p.espalhar(34);

  const cart = camada(.24, 5.6, { nome: "Cartucho", mover: (v) => [0, 0, -2.1 * suave(0, .3, v)] }); laje(cart, redondo(2.62, 2.4, .12, 0, -F + .82), .34, plastico("#1d1d21", .44), 0, 0, 0, null, .04); repetir(cart, gCaixa(1.4, .03, .05, .01), plastico("#2e2e34", .5), [0, 1, 2].map((i) => [0, .335, -F - .24 + i * .09])); plano(cart, 2.2, 1.5, rotulo(880, 600, "columns", 1.9, { titulo: "COLUMNS", fundo: "#3a1a78", cor: "#ffe38a", faixa: .24 }), 0, .345, -F + .98);

  // Tela colorida, com a lâmpada fininha por trás
  const tela = camada(1.06, 2.4, { nome: "Tela" }), T = "tela"; caixa(tela, 3, .1, 2.42, metal("#c5cad1", .34), SX, 0, SZ, null, .03); tubo(tela, .055, 2.6, luz("#f4f8ff", 1.4), SX + 1.3, .13, SZ + 1.1, "lampada").rotation.z = Math.PI / 2; [-1.36, 1.36].forEach((d) => caixa(tela, .2, .16, .2, plastico("#e9e6df", .5), SX + d, .06, SZ + 1.1, "lampada", .03)); caixa(tela, 2.8, .05, 2.04, liso("#070709", .08), SX, .1, SZ - .08, T, .01); inteira(visor(tela, 2.5, 1.88, telaPropria(), SX, .156, SZ - .08, T));

  const frente = camada(.76, 3.9, { nome: "Frente" }); rosto(kit, frente, ALTO - .76, ALTO - .82, cores);
  caixa(frente, .34, .14, .12, plastico("#d3262e", .4), 2.6, .2, -F + .03, null, .03); caixa(frente, .6, .16, .1, plastico("#2c2c32", .5), -1.86, .16, -F + .03, null, .03);

  return { semTv: true, saida: [0, .5, -F], piso: [LARG, PROF], pisoEmPe, pose, largo: 11.8, alto: 7.4, abre: 6.6, centro: 1.9, sobe: 1.5 };
};

export default {
  comodo,
  montar: criar({ corpo: "#26262a", tecla: "#1b1b1f", start: "#2458c8", letra: "#e4e4ea" }),
  cena: "columns",
  legenda: "Na tela fica assim",
  sobre: "O portátil da Sega já tinha tela colorida e acesa em 1990, quando o rival ainda era cinza e escuro. O preço disso era a fome: seis pilhas duravam de três a cinco horas. No Brasil, saiu pela Tectoy.",
  ficha: [["Processador", "Z80 de 3,58 MHz"], ["Memória", "8 KB"], ["Tela", "Colorida, de 3,2 polegadas"], ["Vendidos", "10,62 milhões"]],
  dentro: ["De cima para baixo: o cartucho, a frente, a tela, a placa-mãe, as placas de som e de energia, a tampa de trás e as pilhas.", "Por dentro ele é parente do Master System: usa o mesmo tipo de processador e, com um adaptador, roda os cartuchos dele."],
  defeitos: [
    { titulo: "A imagem fica tão fraca que mal dá para ver", nome: "Capacitores", falha: "Vazaram com o tempo", peca: "capacitores", tela: "fraco", texto: "É o defeito mais famoso dele. Os capacitores pequenos da placa vazam depois de tantos anos, e a imagem fica pálida ou some.", conserto: "Quase todo Game Gear antigo precisa disto: trocar todos os capacitores e limpar a placa. É serviço de solda fina." },
    { titulo: "O som some ou fica baixinho", nome: "Placa de som", falha: "Capacitores vazados", peca: "som", tela: "mudo", texto: "O som tem uma plaquinha só dele, com capacitores que vazam do mesmo jeito. Às vezes o jogo só faz barulho no fone.", conserto: "Troque os capacitores da placa de som junto com os da placa-mãe. Se a trilha estiver comida, é preciso refazer com um fio." },
    { titulo: "Liga e apaga em seguida", nome: "Placa de energia", falha: "Não segura a força", peca: "energia", tela: "piscando", texto: "Esta placa transforma a força das pilhas para a tela e para os chips. Com as peças velhas, o console acende por um segundo e desliga.", conserto: "Teste com pilhas novas e com a fonte. Se apagar nos dois casos, troque os capacitores da placa de energia." },
    { titulo: "As pilhas acabam rápido", nome: "Pilhas", falha: "Duram poucas horas", peca: "pilhas", tela: "aviso", aviso: ["LUZ PISCANDO", "TROQUE", "AS PILHAS"], texto: "A lâmpada da tela gasta muita energia. São seis pilhas para três a cinco horas de jogo, e isso é normal nele.", conserto: "Use pilhas recarregáveis boas ou a fonte de tomada. Trocar a lâmpada por LED faz as pilhas durarem bem mais." },
    { titulo: "Não liga com as pilhas", nome: "Contatos das pilhas", falha: "Enferrujados", peca: "contatos", tela: "apagado", texto: "Pilha esquecida vaza e come os contatos de metal. O console funciona na tomada, mas não com as pilhas.", conserto: "Limpe com vinagre branco e um cotonete, depois álcool. Contato muito comido precisa ser trocado. Nunca guarde com pilhas dentro." },
    { titulo: "A tela não acende", nome: "Lâmpada da tela", falha: "Cansada ou queimada", peca: "lampada", tira: ["frente", "carcaca"], tela: "apagado", texto: "A tela é acesa por uma lâmpada parecida com as de escritório, só que muito fina. Com os anos ela escurece nas pontas e apaga.", conserto: "Olhe a tela contra uma luz forte: se o jogo está lá, é a lâmpada. Muita gente troca a tela inteira por uma nova, mais nítida." },
  ],
};
