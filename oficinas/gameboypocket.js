// Os Game Boys mais finos: a mesma montagem serve para o Pocket, o Light e o Color, com medidas, cores e peças próprias.
import { Shape, redondo, circulo, comFuros, rotulo } from "../pecas.js";
import { portateis, etiquetaTecnica, apoiado, suave } from "../pecas-portateis.js";
import { cruz } from "../controles.js";
import original from "./gameboy.js";

// Retângulo de cantos redondos. R: raio dos cantos de baixo. b: quanto a beirada de baixo é arqueada.
const forma = (w, z0, z1, r, R, b = 0) => { const s = new Shape(), t = -z0, f = -z1; s.moveTo(-w + r, t); s.lineTo(w - r, t); s.quadraticCurveTo(w, t, w, t - r); s.lineTo(w, f + R + b); s.quadraticCurveTo(w, f + b, w - R, f + b * .5); s.quadraticCurveTo(0, f - b * .5, -w + R, f + b * .5); s.quadraticCurveTo(-w, f + b, -w, f + R + b); s.lineTo(-w, t - r); s.quadraticCurveTo(-w, t, -w + r, t); return s; };

/** medidas: [largura, altura, grossura]. aa: pilhas grandes. luz: folha acesa atrás da tela. infra: janelinha no alto. corpo: cor, ou [cor, opacidade] para o plástico transparente. */
export const criar = ({ medidas: [LARG, PROF, ALTO], corpo, lente = "#0d0d10", aro = "#1c1c20", tecla = "#1b1b1f", botao = tecla, letra = "#e6e6ec", marca, inclinado = true, aa = false, luz: folha = false, infra = false, furos = false, dourado = false, barriga = 0, verde = "#1f6b46", claro = "#2e8a5c", chips, cartucho: cart0, etiqueta }) => function montar(kit, _, telaPropria) {
  const k = portateis(kit), { camada, repetir, caixa, tubo, laje, cabo, letreiro, placa, parafusos, plastico, liso, metal, prateado, luz, translucido, gCaixa, gTubo, plano, visor, deitar, grupo, pilha, contato, falante, trilhas, borrachas, cartucho } = k;
  const F = PROF / 2, W = LARG / 2, SZ = -F + 1.46, ZB = SZ + 1.42, CX = -W * .56, CZ = ZB + .86, BX = W * .55, claroVe = Array.isArray(corpo), casca = claroVe ? translucido(corpo[0], corpo[1], .14) : dourado ? prateado(corpo, .4) : plastico(corpo, .4, .06), preto = plastico(tecla, .4, .04), cor = plastico(botao, .34, .03), fosco = plastico("#17171a", .7), vao = liso("#050506", .95), Q = "frente", contorno = (f = 0) => forma(W - f, -F + f, F - f, .24, .62 - f, barriga), janela = redondo(2.24, 2.02, .05, 0, SZ), dela = (m) => { m.userData.peca = Q; return m; };
  const { pose, pisoEmPe } = apoiado(kit, LARG, PROF, ALTO, { para: [.6, -1] }), [r, c] = aa ? [.31, 2.24] : [.235, 1.98], PZ = [F - .3 - r, F - .36 - r * 3], vaga = redondo(c + .5, r * 4 + .3, .1, 0, (PZ[0] + PZ[1]) / 2);

  const pilhas = camada(0, -4.4, { nome: "Pilhas e tampa" }); laje(pilhas, vaga, .08, claroVe ? plastico(corpo[0], .45) : casca, 0, 0, 0, null, .02); PZ.forEach((z, i) => pilha(pilhas, 0, r + .1, z, r, c, { emZ: false, lado: i ? 1 : -1 }));
  const tras = camada(.02, -2.6, { nome: "Tampa traseira" }), fundo = claroVe ? plastico(corpo[0], .5) : casca; laje(tras, comFuros(contorno(0), vaga), .09, fundo, 0, 0, 0, null, .04, 3); laje(tras, comFuros(contorno(0), contorno(.12)), ALTO * .46, fundo, 0, .04, 0, null, .03, 3); caixa(tras, c + .7, r * 1.6, .08, fundo, 0, .06, PZ[1] - r - .12, null, .01);
  PZ.forEach((z) => { contato(tras, -c / 2 - .19, r + .06, z, r, { emZ: false, lado: 1, peca: "contatos" }); contato(tras, c / 2 + .19, r + .06, z, r, { emZ: false, lado: -1 }); }); plano(tras, 1.8, .76, etiquetaTecnica(500, 210, etiqueta, { fundo: "#2a2a30", tinta: "#d9d8df", barras: false }), 0, .096, SZ + .2); parafusos(tras, [[-W + .32, -F + .34], [W - .32, -F + .34], [-W + .3, .5], [W - .3, .5]], .09);

  // A placa: chips embaixo da tela e, na parte de baixo, os contatos dos botões e o alto-falante
  const nivel = camada(ALTO * .37, -.7, { nome: "Placa-mãe" }), p = placa(nivel, LARG - .52, PROF - .62, 0, 0, { semente: 53, verde, claro }), X = "encaixe", V = "chave"; chips(p, SZ); caixa(nivel, 2.62, .22, .36, plastico("#26272c", .55), 0, .07, SZ + 1.12, X, .04); caixa(nivel, 2.34, .1, .08, vao, 0, .15, SZ + .95, X, .02); repetir(nivel, gCaixa(.034, .03, .2, .006), metal("#e0b14a", .26), Array.from({ length: 32 }, (_, i) => [(i - 15.5) * .071, .18, SZ + .88]), X); p.usar(0, SZ + 1.12, 2.8, .7);
  const rodinha = (x, z, n) => { tubo(nivel, .3, .11, plastico("#33323a", .5), x, .08, z, n, .3, .02); repetir(nivel, gCaixa(.02, .09, .03, .004), fosco, Array.from({ length: 20 }, (_, i) => { const a = i / 20 * 6.283; return [x + Math.cos(a) * .3, .09, z + Math.sin(a) * .3, -a]; }), n); p.usar(x, z, .7, .7); }, chave = (x, z, giro) => { const g = grupo(nivel, x, 0, z, giro); caixa(g, .7, .2, .32, metal("#c3c7cd", .3), 0, .07, 0, V, .03); caixa(g, .26, .16, .22, fosco, -.1, .11, -.24, V, .03); p.usar(x, z, .8, .7); };
  if (infra) { rodinha(-W + .29, CZ + .1, "volume"); chave(W - .3, SZ - .5, -Math.PI / 2); [-.13, .13].forEach((x) => { deitar(tubo(nivel, .09, .16, liso("#3a0d16", .12), x, .2, -F + .22, "infra", .09, .04)); }); caixa(nivel, .62, .24, .2, fosco, 0, .07, -F + .44, "infra", .03); p.usar(0, -F + .4, .8, .5); } else { rodinha(-W + .29, SZ + .1, "contraste"); rodinha(W - .29, SZ + .1, "volume"); chave(-1, -F + .42, 0); }
  trilhas(nivel, [[CX, CZ - .3, .15], [CX, CZ + .3, .15], [CX - .3, CZ, .15], [CX + .3, CZ, .15], [BX - .34, CZ + .15, .18], [BX + .34, CZ - .15, .18]]); p.usar(CX, CZ, 1.2, 1.2); p.usar(BX, CZ, 1.3, .9); falante(nivel, W * .52, .07, F - .82, .48, "falante"); p.usar(W * .52, F - .82, 1.1, 1.1); p.espalhar(30);

  // A folha de luz, só no Light, e a tela com a fita que leva a imagem
  if (folha) { const l = camada(ALTO * .57, .5, { nome: "Folha de luz" }); caixa(l, 2.6, .05, 2.3, luz("#86f3dd", 1.1), 0, 0, SZ, "painel", .01); caixa(l, .5, .03, .4, plastico("#c08a3e", .42), .9, 0, SZ + 1.3, "painel", .008); caixa(l, .7, .2, .4, plastico("#26272c", .5), .9, 0, SZ + 1.6, null, .04); }
  const tela = camada(ALTO * .6, folha ? 1.8 : 1.1, { nome: "Tela" }), T = "tela", FI = "fita"; caixa(tela, 2.72, .09, 2.5, folha ? plastico("#dfeee9", .4) : metal("#c5cad1", .34), 0, 0, SZ, null, .03); caixa(tela, 2.6, .05, 2.36, liso(folha ? "#1d5a55" : "#33362f", .12), 0, .08, SZ, T, .01); visor(tela, 2.16, 1.944, telaPropria(), 0, .136, SZ, T); caixa(tela, 2.1, .03, .4, plastico("#c08a3e", .42), 0, .05, SZ + 1.36, FI, .008); repetir(tela, gCaixa(.018, .012, .38, .002), plastico("#4a2f12", .5), Array.from({ length: 40 }, (_, i) => [(i - 19.5) * .05, .075, SZ + 1.36]), FI); caixa(tela, 2.2, .06, .12, fosco, 0, .05, SZ + 1.58, FI, .02);

  const bor = camada(ALTO * .68, folha ? 3.5 : 3.1, { nome: "Borrachas dos botões" }), clara = infra ? "#c9c4d4" : "#cfcabd"; borrachas(bor, redondo(1.14, 1.14, .28, CX, CZ), [[CX, CZ - .3, .18], [CX, CZ + .3, .18], [CX - .3, CZ, .18], [CX + .3, CZ, .18]], null, clara); borrachas(grupo(bor, BX, 0, CZ, .42), redondo(1.36, .66, .28), [[-.36, 0, .22], [.36, 0, .22]], "borrachas", clara); borrachas(bor, redondo(1.3, .44, .18, -.3, CZ + 1.02), [], null, "#8f8c95");
  const cart = camada(.06, 6.6, { nome: "Cartucho", mover: (v) => [0, 0, -2.9 * suave(0, .3, v)] }); cartucho(cart, -F + 1.44, rotulo(880, 780, cart0.cena, 12.6, { titulo: cart0.titulo, fundo: cart0.fundo, cor: "#ffffff", faixa: .22 }), { cor: cart0.cor });

  const base = ALTO * .46, frente = camada(base, folha ? 4.9 : 4.5, { nome: "Frente" }), Y = ALTO - base; laje(frente, comFuros(contorno(0), janela), Y, casca, 0, 0, 0, Q, .12, 5); laje(frente, comFuros(forma(W - .16, -F + .2, ZB, .16, .34, barriga), janela), .035, liso(lente, .1), 0, Y - .004, 0, Q, .012); laje(frente, comFuros(redondo(2.34, 2.12, .06, 0, SZ), redondo(2.2, 1.98, .04, 0, SZ)), Y - .06, plastico(aro, .5), 0, .092, 0, Q, .01); marca({ frente, letreiro: (t, h, c2, x, z, extra) => dela(letreiro(frente, t, h, c2, x, Y + .034, z, extra)) }, SZ + 1.22);
  tubo(frente, .045, .02, luz("#ff3020", 1.6), -W + .34, Y + .028, SZ - .3, Q); tubo(frente, .62, .012, claroVe || dourado ? casca : plastico(corpo, .55), CX, Y - .006, CZ, Q); cruz({ ...k, caixa: (a, w, h, d, m, x, y, z, _, q) => caixa(a, w, h, d, m, x, y, z, Q, q), tubo: (a, q, h, m, x, y, z) => tubo(a, q, h, m, x, y, z, Q) }, grupo(frente), preto, CX, Y - .02, CZ, 1, .18);
  const ab = grupo(frente, BX, 0, CZ, .42), escrita = claroVe ? "#e9e4f6" : letra; [[-.36, "B"], [.36, "A"]].forEach(([x, n]) => { tubo(ab, .245, .16, cor, x, Y - .02, 0, Q, .245, .06); dela(letreiro(ab, n, .15, escrita, x, Y + .004, .4, { peso: 800 })); });
  [[-.62, "SELECT"], [.02, "START"]].forEach(([x, n]) => { const s = grupo(frente, inclinado ? x : x * .9, 0, CZ + 1.02, inclinado ? .44 : 0); caixa(s, .44, .09, .14, plastico(inclinado ? "#77757f" : tecla, .5), 0, Y - .03, 0, Q, .06); dela(letreiro(s, n, .1, escrita, 0, Y + .004, .2, { peso: 700 })); });
  if (furos) repetir(frente, gTubo(.042, .012), vao, [[0, 0, 1], [.17, 0, 6], [.33, 0, 12]].flatMap(([q, , n]) => Array.from({ length: n }, (_, i) => [W * .52 + Math.cos(i / n * 6.283) * q, Y - .004, F - .82 + Math.sin(i / n * 6.283) * q])), Q); else repetir(frente, gCaixa(.075, .02, .62, .01), vao, [0, 1, 2, 3, 4].map((i) => [W * .52 - .36 + i * .19, Y - .013, F - .78 - i * .045, -.5]), Q);
  caixa(frente, .03, .22, .5, vao, W - .012, .02, .2, Q, .01); deitar(tubo(frente, .09, .03, vao, -.7, .1, F - .01 - barriga * .2, Q)); if (infra) caixa(frente, .74, .2, .03, liso("#3a0d16", .1), 0, .06, -F - .005, Q, .01);

  return { semTv: true, saida: [0, .5, -F], piso: [LARG, PROF], pisoEmPe, pose, cascaFechada: claroVe, largo: 8, alto: 8.6, abre: folha ? 7.6 : 7.2, centro: 2.7, sobe: folha ? -.2 : -.4 };
};

const [linhas, faixa, pilhasVelhas, , , borracha] = original.defeitos;

export default {
  ...original,
  montar: criar({
    medidas: [3.53, 5.8, 1.15], corpo: "#c8242e", lente: "#101013", tecla: "#1b1b1f", letra: "#2a0a0e", etiqueta: ["MGB-001", "DC 3V  0,7W"], cartucho: { cena: "tetriscor", titulo: "TETRIS", fundo: "#1a2a7a", cor: "#8d8b94" },
    marca: ({ letreiro }, z) => { letreiro("GAME BOY", .22, "#d9d9e2", -.34, z, { peso: 800, italico: true }); letreiro("pocket", .2, "#ff5a5a", .72, z + .01, { peso: 700, italico: true }); },
    chips: (p, z) => { p.chip("PROCESSADOR", "CPU MGB", .96, .96, -.15, z - .1, null, 4); p.chip("RAM", "8 KB", .8, .44, .95, z - .55); p.chip("SOM", "", .5, .36, .98, z + .52); [[-1.08, z - .75, .11, .2], [-1.12, z + .72, .11, .2], [.95, z + .02, .1, .18], [.3, z - .9, .1, .18]].forEach((c) => p.capacitor(...c)); },
  }),
  cena: "tetrispb",
  sobre: "Em 1996 o Game Boy emagreceu: ficou bem menor, com menos da metade do peso, e a tela trocou o verde por preto e cinza de verdade. Usa duas pilhas palito no lugar de quatro grandes.",
  ficha: [["Lançamento", "1996"], ["Processador", "Sharp de 4,19 MHz"], ["Tela", "Preto e cinza, sem luz"], ["Mudou", "Menor, mais leve, tela mais nítida e só duas pilhas"]],
  dentro: ["De cima para baixo: o cartucho, a frente, as borrachas dos botões, a tela, a placa-mãe, a tampa de trás e as pilhas.", "As duas placas do primeiro modelo viraram uma só. Os chips ficam atrás da tela, e os contatos dos botões, na parte de baixo."],
  defeitos: [
    { ...linhas, tira: ["frente", "borrachas"], texto: "O mal do primeiro Game Boy continua aqui: a fita fininha que leva a imagem até o vidro descola, e colunas inteiras somem." },
    { titulo: "As pilhas acabam sem avisar", nome: "Pilhas", falha: "Duram cerca de 10 horas", peca: "pilhas", tela: "piscando", texto: "As pilhas palito duram bem menos que as grandes. E o primeiro lote saiu sem a luzinha de pilha: o jogo apagava do nada.", conserto: "A Nintendo pôs a luz de volta logo depois. Se o seu não tem, repare na tela: ela clareia quando as pilhas estão no fim." },
    { titulo: "A imagem fica clara ou escura demais", nome: "Rodinha do contraste", falha: "Suja por dentro", peca: "contraste", tela: "fraco", texto: "A rodinha do lado acerta o contraste. Com poeira dentro, ela falha, e a imagem some ou escurece quando se mexe nela.", conserto: "Gire de ponta a ponta várias vezes. Se continuar falhando, use um pouco de limpa-contato e gire de novo." },
    { ...pilhasVelhas, texto: "Pilha palito esquecida vaza do mesmo jeito que a grande. O líquido come os contatos de metal e o console não liga mais." },
    { ...faixa },
    { ...borracha },
  ],
};
