// Videopac G7200: o mesmo Odyssey com uma tela de 9 polegadas no corpo.
import { Group, redondo, comFuros } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas } from "../pecas-antigas.js";
import original, { cartucho, fonteDeDentro, folhaDoTeclado, teclado, tomadaDaFita } from "./odyssey.js";

const LARG = 12.3, PROF = 13.6, F = PROF / 2, CHAO = .9, ZM = .7, BAIXO = .4, ALTO = 1.5, INC = Math.atan2(ALTO - BAIXO, F - ZM), X = -1.75, Y = 5.2; // ZM: onde fica a frente da tela. X e Y: o meio dela

function montar(kit, _, telaPropria) {
  const k = modernas(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, perfil, frontal, bandeja, letreiro, cabo, plastico, liso, metal, borracha, gCaixa, gTubo } = k, prata = k.prateado("#a4a9ae", .44), preto = plastico("#1a1a1e", .44), fosco = plastico("#141417", .58), vao = liso("#060607", .95), CREME = "#eef0ec", inclinado = (c) => { const g = new Group(); g.position.set(0, (BAIXO + ALTO) / 2, (F + ZM) / 2); g.rotation.x = INC; c.add(g); return g; };
  const base = camada(0, -3, { nome: "Base" }); bandeja(base, LARG, PROF, .22, CHAO, k.prateado("#84898e", .48)); repetir(base, gTubo(.36, .12), borracha("#17171a"), [[-5.1, -5.8], [5.1, -5.8], [-5.1, 5.8], [5.1, 5.8]].map(([x, z]) => [x, -.04, z]));

  // Na frente, a placa do console. Atrás, a da tela, com o transformador que acende o tubo
  const nivel = camada(.3, -1.3, { nome: "Placa-mãe" }), p = k.placa(nivel, 11.5, 5.5, 0, 3.75, { semente: 72, verde: "#2f6a3a", claro: "#478a50" }); k.encaixe(nivel, 4.1, 3.6, 1.95, "encaixe"); p.usar(3.6, 1.95, 4.5, 1.2);
  [["P8048H", "PROCESSADOR", 2.3, .72, -3.9, 4.1, "processador"], ["P8245", "VÍDEO E SOM", 2.3, .72, -.9, 4.1, "video"], ["6810", "MEMÓRIA", 1.4, .7, 1.8, 4.1], ["74LS365", "CONTROLES", 1.1, .42, 4.1, 4, "chip365"], ["74LS156", "", 1, .42, 2.6, 5.4], ["74LS00", "", .9, .42, -2.4, 5.4]].forEach((c) => p.chip(...c)); tomadaDaFita(k, nivel, p, -3.4, 2.1); p.espalhar(54);
  const tras = camada(.3, -.1, { nome: "Placa da tela" }), q = k.placa(tras, 8, 6.2, 1.75, -3, { semente: 19, verde: "#a07a42", claro: "#b48f55" }), T = "alta", V = "varredura"; fonteDeDentro(k, v, tras, -4.1, -3, 6.2);
  tubo(tras, .62, 1.05, fosco, 4.4, q.T, -4.6, T, .56, .1); caixa(tras, 1.1, .64, 1, fosco, 4.4, q.T, -4.6, T, .08); cabo(tras, [[4.4, 1, -4.6], [4.9, 1.5, -4.4], [4.5, 1.8, -3.6], [3.4, 1.7, -2.6]], .09, liso("#b5322a", .4)); q.usar(4.4, -4.6, 1.5, 1.5);
  const al = metal("#c8ccd1", .34); caixa(tras, 1.5, .8, .08, al, .2, q.T, -1.5, V, .015); q.chip("TDA", "ALTURA", 1.5, .5, .2, -1.1, V); repetir(tras, gCaixa(.05, .7, .22, .012), al, [-.6, -.3, 0, .3, .6].map((a) => [.2 + a, q.T + .04, -1.66]), V); q.usar(.2, -1.4, 1.9, 1);
  [[2.2, -1.2, .3, .6], [3.1, -1.3, .22, .5], [.2, -3.2, .26, .56], [1.4, -3, .18, .42]].forEach((c) => q.capacitor(...c)); q.transformador(2.2, -4.6, .9, "trafo"); q.espalhar(34);

  const tubao = camada(1.2, 3.1, { nome: "Tubo de imagem" }), y = Y - 1.2; v.cinescopio(tubao, 6.5, 5, X, y, ZM - .1); k.visor(tubao, 6, 4.5, telaPropria(), X, y, ZM - .07, "tela").rotation.x = 0;
  const som = camada(1.2, 2.2, { nome: "Alto-falante", frente: 1.2 }), S = "som"; frontal(som, comFuros(redondo(3.2, 3.2, 1.6, 3.85, -2.9), redondo(2.6, 2.6, 1.3, 3.85, -2.9)), .12, metal("#9da2a8", .36), 0, 0, ZM - .9, S, .03); [[1.3, .5, "#2a2a2e", .1], [.95, .36, "#232327", .04], [.42, .34, "#16161a", .1]].forEach(([r, e, c, a]) => { const t = tubo(som, r, e, plastico(c, .8, .2), 3.85, 2.9, ZM - 1.3, S, r * .7, a); t.rotation.x = Math.PI / 2; }); tubo(som, .8, .5, metal("#7d8288", .4), 3.85, 2.9, ZM - 1.9, S).rotation.x = Math.PI / 2;

  // Tampa da frente, com o teclado pequeno e a fenda do cartucho ao lado da tela
  const tampa = camada(CHAO + .01, 1.1, { nome: "Tampa do teclado" }); perfil(tampa, [[F, 0], [F, BAIXO], [ZM - .1, ALTO], [ZM - .1, 0]], LARG, prata, 0, 0, 0, null, .14); const gl = inclinado(tampa), KX = -1.55, KZ = .72;
  laje(gl, comFuros(redondo(8.9, 3.7, .2, KX, KZ), redondo(8.3, 3.16, .1, KX, KZ)), .07, fosco, 0, -.01, 0, null, .02); laje(gl, comFuros(redondo(4.5, 1.5, .14, 3.6, -1.95), redondo(4.1, .96, .06, 3.6, -1.9)), .1, fosco, 0, -.02, 0, null, .03); caixa(gl, 4.1, .02, .96, vao, 3.6, .005, -1.9, null, .005); [-1, 1].forEach((l) => caixa(gl, 4.06, .03, .42, preto, 3.6, .03, -1.9 + l * .25, null, .01));
  caixa(gl, 1, .17, .6, plastico("#c9281f", .36), 4.6, 0, .2, null, .05); letreiro(gl, "POWER", .2, "#26282c", 4.6, .008, .86, { peso: 800, espaco: 2 }); letreiro(gl, "VIDEOPAC", .34, "#26282c", -3.9, .008, -1.94, { peso: 800, espaco: 3 }); letreiro(gl, "G7200", .34, "#b02a20", -1.6, .008, -1.94, { peso: 800, espaco: 2 });
  folhaDoTeclado(k, inclinado(camada(CHAO + .01, 3, { nome: "Teclado" })), KX, KZ, 8.2, 3.06, teclado(8.2, 3.06, { raio: 12 }), -3.4);

  // Carcaça da tela: caixa grande, com o painel dos botões e do alto-falante à direita
  const casca = camada(CHAO + .01, 9.6, { nome: "Carcaça da tela" }), C = CHAO + .01; perfil(casca, [[ZM - .5, 0], [ZM - .5, 7.3], [-5.2, 7.3], [-F, 5.8], [-F, 0]], LARG, prata, 0, 0, 0, null, .24); frontal(casca, comFuros(redondo(LARG, 7.3, .34, 0, -3.65), redondo(6.2, 4.7, .4, X, C - Y)), .5, prata, 0, 0, ZM - .5, null, .1); frontal(casca, comFuros(redondo(6.8, 5.3, .5, X, C - Y), redondo(6.1, 4.6, .36, X, C - Y)), .14, fosco, 0, 0, ZM - .06, null, .05);
  frontal(casca, redondo(3.7, 5.3, .22, 3.95, C - Y), .06, fosco, 0, 0, ZM - .03, null, .02); repetir(casca, gCaixa(3, .09, .04, .01), vao, Array.from({ length: 13 }, (_, i) => [3.95, 1.95 + i * .2, ZM + .03])); letreiro(casca, "PHILIPS", .3, CREME, 3.95, 6.42, ZM + .035, { de: "frente", peso: 700, espaco: 5 });
  [["BRILHO", 2.85], ["CONTRASTE", 3.95], ["VOLUME", 5.05]].forEach(([n, x]) => { k.botao(casca, .36, .26, plastico("#2b2b30", .4), x, 5.5, ZM + .02, null, .05); caixa(casca, .05, .26, .02, liso(CREME, .5), x, 5.52, ZM + .28, null, .005); letreiro(casca, n, .13, CREME, x, 4.92, ZM + .035, { de: "frente", peso: 700 }); }); repetir(casca, gCaixa(.16, .05, 2.6, .02), vao, Array.from({ length: 24 }, (_, i) => [(i - 11.5) * .4, 7.28, -3.2]));
  cartucho(kit, camada(CHAO + ALTO - .5, 4.7, { nome: "Cartucho" }), 3.6, 1.85);
  return { semTv: true, saida: [0, .5, -F], porta: [-LARG / 2, .5, 2.4], piso: [LARG, PROF], largo: 16.6, alto: 9.6, abre: 14.5, centro: 3.7, sobe: 4.6 };
}

const [teclas, , fenda] = original.defeitos;

export default {
  ...original,
  montar,
  cena: "comecomepb",
  legenda: "Na tela dele fica assim",
  sobre: "É o console da Philips com a TV junto. Saiu na Europa em 1983, com uma tela de 9 polegadas em preto e branco, para quem não queria brigar pela TV da sala. Usa os mesmos cartuchos, mas pesa 5 quilos e meio.",
  ficha: [["Lançamento", "1983, na Europa"], ...original.ficha.slice(1, 4), ["Tela", "9 polegadas, em preto e branco"], ["Mudou", "Ganhou tela e alto-falante no corpo, e um teclado menor"]],
  dentro: ["São duas máquinas em uma. Na frente, a placa do console, embaixo do teclado. Atrás, a placa da tela, com o tubo de vidro em cima.", "O tubo é uma garrafa sem ar dentro. A bobina de cobre guia o raio que desenha a imagem, linha por linha."],
  defeitos: [
    { titulo: "A tela mostra só um risco branco", nome: "Placa da tela", falha: "Parou de espalhar a imagem", peca: "varredura", tela: "risca", texto: "Este circuito espalha a imagem de cima até embaixo. Quando uma solda dele trinca, tudo se junta em uma linha só, bem forte, no meio da tela.", conserto: "Leve a um técnico de TV. O tubo guarda energia alta mesmo fora da tomada, e as soldas desta parte precisam ser refeitas." },
    { titulo: "O som funciona, mas a tela fica escura", nome: "Transformador da tela", falha: "Queimou", peca: "alta", tela: "apagado", texto: "Ele transforma poucos volts em milhares, o bastante para acender o tubo. Se queima, o jogo continua rodando no escuro.", conserto: "Troque por um de monitor pequeno em preto e branco. É serviço de técnico, por causa da energia alta." },
    { titulo: "A imagem está fraca, quase sumindo", nome: "Tubo de imagem", falha: "Gasto pelo uso", peca: "tubo", tela: "fraco", texto: "Com muitas horas ligado, o tubo vai perdendo a força. A imagem escurece aos poucos, e aumentar o brilho já não resolve.", conserto: "Tente primeiro o botão de brilho. Se não bastar, só um tubo de 9 polegadas de outra TV pequena resolve." },
    { titulo: "O jogo ficou sem som", nome: "Alto-falante", falha: "Cone rasgado", peca: "som", tela: "mudo", texto: "O som sai por este alto-falante, atrás da grade ao lado da tela. O cone é de papel e resseca até rasgar.", conserto: "Troque por um alto-falante do mesmo tamanho e com a mesma resistência, que vem escrita atrás dele." },
    teclas,
    fenda,
  ],
};
