// Sega Nomad, de 1995: um Mega Drive inteiro que cabe nas mãos, com tela própria.
import { redondo, circulo, comFuros, rotulo } from "../pecas.js";
import { modernas, etiquetaTecnica, apoiado } from "../pecas-modernas.js";
import original from "./mega.js";

const LARG = 7.5, PROF = 4.3, F = PROF / 2, R = 1.15, ALTO = 1.5;
const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

function montar(kit, _, telaPropria) {
  const { camada, repetir, caixa, tubo, laje, cabo, letreiro, adesivo, placa, parafusos, encaixe, nove, plastico, liso, metal, luz, gCaixa, miudezas, plano, visor } = modernas(kit);
  const preto = Object.assign(plastico("#1b1b1f", .5, .02), { metalness: .35 }), fosco = plastico("#17161a", .6, .2), grafite = plastico("#44434b", .45), vao = liso("#050506", .95), tecla = plastico("#54535d", .42), BRANCO = "#dcdbe2", deitado = (m) => { m.rotation.x = Math.PI / 2; return m; };
  const { pose, pisoEmPe } = apoiado(kit, LARG, PROF, ALTO, { para: [.6, -1] });

  // Atrás de tudo, a caixa das seis pilhas
  const pilhas = camada(0, -2.9, { nome: "Caixa de pilhas" }), P = "pilhas"; laje(pilhas, comFuros(redondo(5.6, 2.5, .3), redondo(5.3, 2.2, .2)), .5, preto, 0, 0, .3, null, .04); laje(pilhas, redondo(5.6, 2.5, .3), .06, preto, 0, 0, .3, null, .02);
  repetir(pilhas, gCaixa(.04, .3, .5, .01), metal("#d9b25a", .3), [-2.6, -.02, .02, 2.6].flatMap((x) => [-.42, .3, 1.02].map((z) => [x, .08, z]))); [-1.32, 1.32].forEach((x) => [-.42, .3, 1.02].forEach((z, i) => { const l = (i + (x > 0)) % 2 ? 1 : -1; [[0, 2.2, plastico("#23252b", .4)], [l * .78, .62, plastico("#d98b2b", .36)]].forEach(([d, c, m]) => { tubo(pilhas, d ? .283 : .28, c, m, x + d + c / 2, .34, z, P).rotation.z = Math.PI / 2; }); tubo(pilhas, .1, .12, metal("#d9dde2", .25), x + l * 1.14 + .06, .34, z, P).rotation.z = Math.PI / 2; }));
  const tras = camada(.44, -1.7, { nome: "Tampa traseira" }); laje(tras, redondo(LARG, PROF, R), .14, preto, 0, 0, 0, null, .06, 4); laje(tras, comFuros(redondo(LARG, PROF, R), redondo(LARG - .3, PROF - .3, R - .14)), .5, preto, 0, .06, 0, null, .03, 3); nove(tras, 0, .3, F + .02); letreiro(tras, "2", .16, BRANCO, .92, .3, F + .005, { de: "frente", peso: 800 }); plano(tras, 2, .8, etiquetaTecnica(480, 200, ["MODELO MK-6100", "10V  0,85A"], { fundo: "#2c2b31", tinta: "#d9d8df", barras: false }), 0, .146, 1.2);

  const nivel = camada(.54, -.3, { nome: "Placa-mãe" }), p = placa(nivel, 6.7, 3.6, 0, .05, { semente: 95, verde: "#1d5a3a", claro: "#2c7a50" }); p.chip("68000", "16 BITS", 1.15, 1.15, -1.7, .45, null, 4); p.chip("VÍDEO E SOM", "315-5960", 1.3, 1.3, .1, .45, "vdp", 4); p.chip("Z80", "", .75, .75, 1.55, .3, null, 4); p.chip("RAM", "64 KB", .95, .5, 1.75, 1.1); p.chip("VRAM", "64 KB", .95, .5, -.1, 1.45);
  const E = "encaixe"; caixa(nivel, 4.9, .5, .62, plastico("#26272c", .55), 0, .07, -1.35, E, .04); caixa(nivel, 4.3, .22, .1, vao, 0, .22, -1.66, E, .02); repetir(nivel, gCaixa(.075, .03, .3, .01), metal("#e0b14a", .26), Array.from({ length: 29 }, (_, i) => [(i - 14) * .15, .3, -1.75]), E); p.usar(0, -1.35, 5.1, .8);
  const S = "forca"; caixa(nivel, .62, .46, .6, plastico("#1b1b20", .5), -2.95, .07, -1.3, S, .05); deitado(tubo(nivel, .16, .06, plastico("#e6b820", .45), -2.95, .3, -1.64, S)); p.usar(-2.95, -1.3, .7, .7); [[2.9, -1.2, .14, .3], [2.55, -.75, .13, .28], [-2.9, -.6, .14, .3], [-2.5, 1.5, .13, .28], [2.95, 1.55, .13, .28]].forEach((c) => p.capacitor(...c)); p.espalhar(40);

  const cart = camada(.62, 5.4, { nome: "Cartucho", mover: (v) => [0, 0, -2.3 * suave(0, .3, v)] }); laje(cart, redondo(4.2, 2.3, .5), .62, plastico("#232227", .42), 0, 0, -F - .3, null, .06); repetir(cart, gCaixa(.05, .03, .5, .01), plastico("#35343b", .45), [-1, 1].flatMap((l) => [0, 1, 2, 3].map((i) => [l * (1.55 + i * .13), .61, -F + .5]))); plano(cart, 3.5, 1.5, rotulo(1050, 450, "looping", 3.75, { titulo: "SONIC THE HEDGEHOG", fundo: "#12357f", cor: "#ffd83d", faixa: .22 }), 0, .625, -F - .5);

  // Tela com a lâmpada fininha por trás
  const tela = camada(1.12, 2, { nome: "Tela" }), T = "tela", X = -.12, Z = -.36; caixa(tela, 3.1, .12, 2.5, metal("#c5cad1", .34), X, 0, Z, null, .03); tubo(tela, .06, 2.7, luz("#f4f8ff", 1.4), X, .16, Z - 1.13, "lampada").rotation.z = Math.PI / 2; [-1.42, 1.42].forEach((d) => caixa(tela, .22, .18, .22, plastico("#e9e6df", .5), X + d, .08, Z - 1.13, "lampada", .03)); caixa(tela, 2.9, .05, 2.14, liso("#070709", .08), X, .12, Z + .06, T, .01); visor(tela, 2.6, 1.95, telaPropria(), X, .176, Z + .06).userData.peca = T;
  const FI = "fita"; [-.9, -.3, .3, .9].forEach((d) => { caixa(tela, .42, .02, .5, plastico("#c98a3c", .4), X + d, .05, Z + 1.42, FI, .005); caixa(tela, .3, .06, .16, plastico("#17171a", .4), X + d, .06, Z + 1.4, FI, .01); }); caixa(tela, 2.6, .05, .16, plastico("#1d5a3a", .45), X, .02, Z + 1.7, FI, .01);

  const frente = camada(1.1, 3.6, { nome: "Frente" }), Q = "frente", Y = ALTO - 1.1; laje(frente, comFuros(redondo(LARG, PROF, R), redondo(2.72, 2.06, .06, X, Z + .06)), Y - .06, preto, 0, 0, 0, Q, .14, 5); laje(frente, comFuros(redondo(3.3, 2.62, .16, X, Z + .06), redondo(2.66, 2, .04, X, Z + .06)), .04, plastico("#101013", .3), 0, Y - .01, 0, Q, .015);
  const C = [-2.72, -.2]; laje(frente, circulo(.74), .03, fosco, C[0], Y - .01, C[1], Q, .01); laje(frente, circulo(.62), .07, tecla, C[0], Y, C[1], Q, .03); [[1.02, .32], [.32, 1.02]].forEach(([w, d]) => caixa(frente, w, .13, d, tecla, C[0], Y + .02, C[1], Q, .05));
  [[1.98, .26, "A"], [2.5, .06, "B"], [3.02, -.14, "C"]].forEach(([x, z, l]) => { tubo(frente, .24, .14, tecla, x, Y - .01, z, Q, .24, .06); letreiro(frente, l, .17, BRANCO, x + .04, Y, z + .38, { peso: 800 }).userData.peca = Q; }); [[1.88, -.42, "X"], [2.36, -.6, "Y"], [2.84, -.78, "Z"]].forEach(([x, z, l]) => { tubo(frente, .16, .12, tecla, x, Y - .01, z, Q, .16, .05); letreiro(frente, l, .14, BRANCO, x + .02, Y, z - .27, { peso: 800 }).userData.peca = Q; });
  caixa(frente, .46, .09, .17, tecla, 2.2, Y - .01, 1.08, Q, .06); letreiro(frente, "START", .13, BRANCO, 2.2, Y, 1.32, { peso: 700 }).userData.peca = Q; caixa(frente, .4, .09, .15, tecla, -2.72, Y - .01, 1.16, Q, .05); letreiro(frente, "MODE", .12, BRANCO, -2.72, Y, 1.38, { peso: 700 }).userData.peca = Q; tubo(frente, .05, .03, luz("#ff2a1c"), -1.62, Y + .01, 1.34, Q);
  letreiro(frente, "NOMAD", .34, BRANCO, X, Y, 1.42, { peso: 800, espaco: 8, italico: true }).userData.peca = Q; repetir(frente, gCaixa(.5, .02, .05, .01), vao, [0, 1, 2, 3].map((i) => [3.02, Y - .012, .72 + i * .1]), Q); caixa(frente, .1, .1, .5, grafite, LARG / 2 - .02, Y - .3, .5, Q, .03); parafusos(tras, [[-3, -1.4], [3, -1.4], [-3, 1.4], [3, 1.4]], .14);

  return { semTv: true, saida: [0, .5, -F], piso: [LARG, PROF], pisoEmPe, pose, largo: 11.6, alto: 7, abre: 5.6, centro: 1.8, sobe: .6 };
}

const [blocos, , , , , capacitores] = original.defeitos;

export default {
  ...original,
  montar,
  legenda: "Na tela fica assim",
  sobre: "É um Mega Drive de verdade, só que portátil: usa os mesmos cartuchos e tem tela própria. Saiu em 1995 só nos Estados Unidos. Também liga na TV e aceita um segundo controle.",
  ficha: [["Lançamento", "1995"], ...original.ficha.slice(1, 4), ["Mudou", "Tela colorida de 3,25 polegadas, seis botões no corpo e seis pilhas nas costas"]],
  dentro: ["De cima para baixo: a frente com os botões, a tela com a lâmpada, o cartucho, a placa, a tampa de trás e a caixa de pilhas.", "A placa faz o mesmo que a do Mega Drive da sala. A diferença é a tela, acesa por uma lâmpada fininha que gasta muita energia."],
  defeitos: [
    { titulo: "As pilhas acabam rápido", nome: "Pilhas", falha: "Duram poucas horas", peca: "pilhas", tela: "piscando", texto: "São seis pilhas para alimentar um console inteiro e uma tela acesa. Elas duram poucas horas, e essa foi a maior reclamação da época.", conserto: "Use pilhas recarregáveis novas, de boa capacidade, ou ligue o aparelho na tomada." },
    { titulo: "Somem linhas da imagem", nome: "Fita da tela", falha: "Descolou da placa", peca: "fita", tira: "frente", tela: "riscado", texto: "Fitas finas levam a imagem até o vidro. Com o calor e o tempo elas descolam, e colunas inteiras somem da tela.", conserto: "É trabalho delicado: aquecer e colar a fita de novo. Muita gente prefere trocar por uma tela moderna, mais nítida." },
    { titulo: "A tela fica escura", nome: "Lâmpada da tela", falha: "Cansada ou queimada", peca: "lampada", tira: "frente", tela: "apagado", texto: "A tela é acesa por uma lâmpada parecida com as de escritório, só que muito fina. Com os anos ela enfraquece e a imagem mal aparece.", conserto: "Olhe a tela contra a luz: se a imagem está lá, é a lâmpada. Ela pode ser trocada por uma fita de LED." },
    { ...capacitores, titulo: "A imagem ondula e o som chia", texto: "Os capacitores pequenos vazam com o tempo. O líquido suja a placa, a imagem ondula e o som fica torto.", conserto: "Troque todos e limpe a placa. É o primeiro conserto que os técnicos fazem em um Nomad antigo." },
    { ...blocos },
    { titulo: "O console não liga na tomada", nome: "Entrada da fonte", falha: "Solda trincada", peca: "forca", tela: "apagado", texto: "A fonte é a mesma do Mega Drive 2. De tanto jogar com o fio esticado, a solda da entrada racha.", conserto: "Teste com as pilhas. Se funcionar, refaça a solda da entrada." },
  ],
};
