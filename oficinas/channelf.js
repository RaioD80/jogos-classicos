// Channel F, de 1976: o primeiro console com processador e com cartuchos que trazem o programa dentro.
import { Group, comFuros, redondo, textura } from "../pecas.js";
import { portateis } from "../pecas-portateis.js";
import { antigas, lenha } from "../pecas-antigas.js";
import { PUNHO, channelf, corpoPunho, tampaPunho } from "../controles-antigos.js";
import comodo from "../comodos/trailer76.js";
import "../cenas/pinball.js";

const LARG = 10.6, PROF = 8.8, F = PROF / 2, CHAO = .34, FAIXA = .8, C = CHAO + FAIXA, ALTO = 1.75, INC = .3627, TECLAS = [-4.25, -3.33, -2.41, -1.49, -.57];
const rampa = (z) => ALTO - (z - .5) * .379; // altura da frente inclinada

/** Videocart: o cartucho amarelo, deitado, do tamanho de uma fita de carro. */
export function videocart(k, g, { titulo = ["PINBALL", "CHALLENGE"], numero = "17", cor = "#f0bd1c", faixas = ["#e0442a", "#2f6ad0", "#1f9a5a"] } = {}) {
  const m = k.plastico(cor, .42, .05); k.laje(g, redondo(3.4, 4.3, .16), .74, m, 0, 0, 0, "cartucho", .06, 3); k.repetir(g, k.gCaixa(2.8, .06, .07, .015), k.plastico("#b8860e", .5), [0, 1, 2, 3, 4].map((i) => [0, .74, 1.98 - i * .14]), "cartucho"); k.caixa(g, 2.7, .09, .4, k.plastico("#2f7a48", .5), 0, .32, -2.25, "cartucho", .01); k.repetir(g, k.gCaixa(.07, .015, .34, .003), k.metal("#e0b550", .25), Array.from({ length: 22 }, (_, i) => [(i - 10.5) * .118, .415, -2.26]), "cartucho");
  const t = textura(840, 820, (c, w, h) => { c.fillStyle = "#fbf3dc"; c.fillRect(0, 0, w, h); faixas.forEach((f, i) => { c.fillStyle = f; c.beginPath(); c.moveTo(0, h * .5 + i * 62); c.lineTo(w, h * .2 + i * 62); c.lineTo(w, h * .2 + i * 62 + 44); c.lineTo(0, h * .5 + i * 62 + 44); c.fill(); }); c.fillStyle = "#1c1a20"; c.textBaseline = "middle"; c.textAlign = "right"; c.font = "900 190px Gabarito, sans-serif"; c.fillText(numero, w - 40, 128); c.textAlign = "left"; c.font = "800 50px Gabarito, sans-serif"; c.fillText("VIDEOCART", 44, 84); c.font = "900 124px Gabarito, sans-serif"; titulo.forEach((l, i) => c.fillText(l, 44, h - 170 + i * 112)); });
  k.laje(g, redondo(2.96, 2.9, .1, 0, -.42), .012, k.plastico("#fbf3dc", .5), 0, .74, 0, "cartucho", .002); k.plano(g, 2.84, 2.78, t, 0, .757, -.42, "cartucho"); return g;
}

// Painel inclinado: o nome em cima e o que cada tecla faz embaixo
const painel = (nome, sub, pequeno) => textura(1500, 512, (g, w, h) => {
  g.fillStyle = "#121215"; g.fillRect(0, 0, w, h); g.textBaseline = "middle"; g.textAlign = "left"; g.fillStyle = "#f2efe6"; g.font = "italic 900 124px Gabarito, sans-serif"; g.letterSpacing = "4px"; g.fillText(nome[0], 60, 92); let x = 60 + g.measureText(nome[0]).width + 24;
  if (nome[1]) { g.fillStyle = "#f2efe6"; g.beginPath(); g.roundRect(x, 30, 124, 112, 30); g.fill(); g.fillStyle = "#e0302a"; g.font = "900 120px Gabarito, sans-serif"; g.textAlign = "center"; g.fillText(nome[1], x + 64, 92); x += 160; } g.textAlign = "left"; g.letterSpacing = "3px"; if (pequeno) { g.fillStyle = "#f2efe6"; g.font = "italic 700 76px Gabarito, sans-serif"; g.fillText(pequeno, x, 100); }
  g.fillStyle = "#c9c5ba"; g.font = "700 34px Gabarito, sans-serif"; g.fillText(sub, 62, 184); g.strokeStyle = "#e8e4d8"; g.lineWidth = 7; g.beginPath(); g.moveTo(30, 350); g.lineTo(220, 350); g.quadraticCurveTo(262, 350, 262, 310); g.lineTo(262, 268); g.quadraticCurveTo(262, 232, 300, 232); g.lineTo(w - 30, 232); g.stroke(); g.fillRect(300, 326, w - 330, 5);
  g.textAlign = "center"; const em = TECLAS.map((a) => 750 + (a + 2.15) * 294); g.fillStyle = "#f5b52a"; g.font = "800 46px Gabarito, sans-serif"; g.fillText("RESET", em[0], 420); ["TIME", "MODE", "HOLD", "START"].forEach((t, i) => { g.fillStyle = "#f2efe6"; g.font = "700 40px Gabarito, sans-serif"; g.fillText(t, em[i + 1], 284); g.font = "900 128px Gabarito, sans-serif"; g.fillText(String(i + 1), em[i + 1], 424); });
});
const CHIPS = [["F3850", "PROCESSADOR", 2.1, .7, -.4, .9, "jogos"], ["F3851", "JOGOS 1", 2.1, .7, -.4, -.2, "jogos"], ["F3851", "JOGOS 2", 2.1, .7, -.4, -1.3, "jogos"], ["74LS366", "", 1, .46, -1, 2.3, "buffers"], ["74LS366", "", 1, .46, .4, 2.3, "buffers"], ["74LS366", "", 1, .46, 1.8, 2.3, "buffers"], ["7402", "", 1, .46, 3.3, 2.3], ["7474", "", 1, .46, 1.8, 3.2], ["7432", "", 1, .46, 3.3, 3.2], ["9316", "", 1, .46, 2, -1], ["9316", "", 1, .46, 3.4, -1]];

/** Monta os três modelos. segundo: o System II, sem a tampa fumê e com os controles atrás. */
export const criar = ({ nome = ["CHANNEL", "F"], sub = "FAIRCHILD VIDEO ENTERTAINMENT SYSTEM", pequeno, tom = { cor: "#6a3d22", escuro: "#321a0d", claro: "#a5703f" }, segundo = false, falante = true, chips = CHIPS, memorias = "vram", semente = 76, verde = "#2f6b45", claro = "#4a9063", fume = "#2b1a12", tampinha = "Tampa fumê" } = {}) => (kit) => {
  const k = portateis(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, perfil, bandeja, placa, plastico, liso, metal, borracha, gCaixa, gTubo } = k, preto = plastico("#1b1b1e", .5, .22), fosco = plastico("#111114", .62, .06), vao = liso("#050506", .95), pau = lenha(k, { ...tom, semente, u: 9, v: 3 }), atras = segundo ? -2.9 : -F;
  const base = camada(0, -2.7, { nome: "Base" }); bandeja(base, LARG - .3, PROF - .3, .22, CHAO + .14, preto); laje(base, comFuros(redondo(LARG, PROF, .2), redondo(LARG - .5, PROF - .5, .12)), FAIXA, pau, 0, CHAO, 0, null, .05, 3); repetir(base, gTubo(.34, .1), borracha("#111113"), [[-4.4, -3.5], [4.4, -3.5], [-4.4, 3.5], [4.4, 3.5]].map(([x, z]) => [x, -.03, z])); if (falante) k.falante(base, -3.2, CHAO + .02, 2.8, .92, "falante");

  // Placa-mãe à direita e a fonte à esquerda, com o transformador
  const nivel = camada(CHAO + .1, -.9, { nome: "Placa-mãe" }), p = placa(nivel, 6.5, 7.8, 1.6, -.1, { semente, verde, claro }), q = placa(nivel, 2.9, 5.3, -3.3, -1.3, { semente: 33, verde: "#a07a42", claro: "#b48f55" }); v.trafo(nivel, -3.3, q.T, -2.9, { w: 1.7, h: .7, d: 1.4 }); q.usar(-3.3, -2.9, 2.8, 1.9); v.dissipador(nivel, q, -3.3, -.9, { w: 2, h: .6 }); [[-4.1, .5, .3, .5], [-3.2, .6, .24, .46], [-2.5, .5, .2, .4]].forEach((c) => q.capacitor(...c)); q.espalhar(10);
  const soquete = plastico("#0d0d0f", .6); chips.forEach((c) => { p.chip(...c); if (c[6] === "jogos") caixa(nivel, c[2] + .1, .07, c[3] + .2, soquete, c[4], p.T, c[5], "jogos", .01); }); [[1.9, -2.2], [3, -2.2], [1.9, -3], [3, -3]].forEach(([x, z]) => p.chip("4027", "", .9, .44, x, z, memorias)); caixa(nivel, .62, .54, .24, metal("#d5d9de", .2), -1.1, p.T, -2.3, "cristal", .08); k.letreiro(nivel, "3.58", .13, "#3a3f47", -1.1, p.T + .545, -2.3, {}); p.usar(-1.1, -2.3, .9, .6);
  caixa(nivel, 3.5, 1.32, .46, soquete, 3, p.T, .1, "encaixe", .04); caixa(nivel, 3, .16, .04, vao, 3, 1.04, .33, "encaixe", .01); repetir(nivel, gCaixa(.06, .05, .05, .008), metal("#e0b550", .25), Array.from({ length: 22 }, (_, i) => [3 + (i - 10.5) * .118, 1.02, .35]), "encaixe"); p.usar(3, .1, 3.7, .8); v.modulador(nivel, 4.05, p.T, -3.1, { w: 1.2, d: 1.3, nome: "TV" }); p.usar(4.05, -3.1, 1.4, 1.8);
  if (segundo) { [-1, .7].forEach((x) => k.nove(nivel, x, p.T, -3.6, "tomadas")); p.usar(-.2, -3.5, 3.4, .9); } tubo(nivel, .2, .5, borracha("#151517"), -4.1, .36, -3.72, "forca").rotation.x = -Math.PI / 2; p.capacitor(-1.2, 1.7, .2, .4); p.capacitor(1, .6, .17, .4); p.espalhar(46);

  // As cinco teclas: RESET e as quatro que escolhem o jogo, o tempo, a velocidade e a pausa
  const fila = camada(C - .12, .7, { nome: "Teclas" }); caixa(fila, 4.7, .07, .92, plastico("#2f6b45", .5, .02), -2.41, 0, 3.5, "teclas", .01); TECLAS.forEach((x, i) => { const n = i ? "teclas" : "reset"; caixa(fila, .74, .62, .56, plastico(i ? "#2a2a2f" : "#303036", .4), x, .07, 3.5, n, .08); caixa(fila, .4, .012, .06, liso(i ? "#55565e" : "#f5b52a", .5), x, .685, 3.5, n, .004); });

  // Tampa: o painel à esquerda, a boca do cartucho à direita e a parte alta atrás
  const tampa = camada(C, 2, { nome: "Tampa" }), lado = [[atras + .02, 0], [atras + .02, ALTO - .12], [.46, ALTO - .12], [.5, ALTO - .01], [3.9, .46], [F - .02, .42], [F - .02, 0]]; [[-5.1, .4], [.85, .5], [5.1, .4]].forEach(([x, w]) => perfil(tampa, lado, w, preto, x, 0, 0, null, .03));
  perfil(tampa, [[-1, .9], [-1, ALTO - .12], [.46, ALTO - .12], [.5, ALTO - .03], [2.62, rampa(2.62) - .05], [2.72, .3], [2.72, .2], [1.2, .2]], 5.5, preto, -2.15, 0, 0, null, .01); perfil(tampa, [[-1, 1], [-1, ALTO - .12], [.46, ALTO - .12], [.5, ALTO - .01], [2.1, rampa(2.1)], [2.1, 1]], 3.8, preto, 3, 0, 0, null, .02);
  laje(tampa, comFuros(redondo(5.5, 1.66, .04, -2.15, 3.55), redondo(4.56, .68, .06, -2.41, 3.5)), .1, fosco, 0, .22, 0, null, .01); caixa(tampa, 5.5, .44, .16, preto, -2.15, 0, F - .1, null, .03); caixa(tampa, 3.8, .1, 2.3, fosco, 3, 0, 3.23, null, .01); repetir(tampa, gCaixa(3.6, .03, .05, .01), preto, Array.from({ length: 11 }, (_, i) => [3, .11, 2.3 + i * .19])); [1.2, 4.8].forEach((x) => caixa(tampa, .2, 1, 1.4, fosco, x, 0, 1.4, null, .01));
  const placaDoPainel = k.grupo(tampa, -2.15, rampa(1.6) - .03, 1.6); placaDoPainel.rotation.x = INC; laje(placaDoPainel, redondo(5.3, 1.94, .1), .05, fosco, 0, 0, 0, null, .012); k.plano(placaDoPainel, 5.1, 1.74, painel(nome, sub, pequeno), 0, .056, 0); const boca = k.grupo(tampa, 3, rampa(1.3), 1.3); boca.rotation.x = INC; laje(boca, redondo(3.3, .42, .06), .02, fosco, 0, -.005, 0, null, .004); k.letreiro(boca, "VIDEOCART", .2, "#d9d5ca", 0, .02, 0, { peso: 700, espaco: 6 });
  const teto = redondo(LARG, .5 - atras, .16, 0, (atras + .5) / 2); laje(tampa, segundo ? teto : comFuros(teto, redondo(9.2, 2.7, .12, 0, -2.55)), .14, preto, 0, ALTO - .14, 0, null, .04, 3); caixa(tampa, LARG - .06, ALTO - .12, .3, preto, 0, 0, atras + .18, null, .02); repetir(tampa, gCaixa(LARG - .5, .014, .055, .004), vao, Array.from({ length: segundo ? 9 : 4 }, (_, i) => [0, ALTO + .002, (segundo ? -2.6 : -.9) + i * .36]));
  if (segundo) { caixa(tampa, LARG - .06, .64, 1.5, preto, 0, 0, -3.64, null, .05); repetir(tampa, gCaixa(.26, 1, 1.4, .08), preto, [-4.9, 1, 1.5, 4.9].map((x) => [x, .8, -3.66])); }
  else { caixa(tampa, 9.3, .08, 2.8, fosco, 0, .03, -2.55, null, .01); [-1.17, -3.93].forEach((z) => caixa(tampa, 9.3, 1.56, .08, fosco, 0, .06, z, null, .01)); [-4.64, 4.64].forEach((x) => caixa(tampa, .08, 1.56, 2.8, fosco, x, .06, -2.55, null, .01)); }

  // Um controle fica guardado e se abre em dois. O outro está na mesa
  const Y = C + (segundo ? .66 : .12), aqui = (c) => { const g = new Group(); g.position.set(-2, 0, segundo ? -3.66 : -2.55); g.rotation.y = Math.PI / 2; c.add(g); return g; }; corpoPunho(kit, aqui(camada(Y, 3.7, { nome: "Controle" })), PUNHO, "controle", "molas", "fio"); tampaPunho(kit, aqui(camada(Y + .58, 5, { nome: "Tampa do controle" })), PUNHO, "controle", "haste");
  if (!segundo) { const t = camada(C + ALTO, 6.5, { nome: tampinha }); laje(t, redondo(9.14, 2.64, .12, 0, -2.55), .1, k.translucido(fume, .5, .12), 0, -.09, 0, null, .03); caixa(t, 1.6, .03, .2, preto, 0, .005, -1.5, null, .01); }
  const dentro = camada(C + .16, 2, { nome: "Cartucho", mover: (n) => [0, 0, n * 3.4] }), g = new Group(); g.position.set(3, 0, 2.42); dentro.add(g); videocart(k, g); k.cabo(camada(0, 0, { nome: "Fio da tomada", solta: true }), [[-4.1, .8, -F + .1], [-4.3, .62, -F - .8], [-6, .14, -6.2], [-11, .14, -7.6], [-15, .14, -10.5]], .11, borracha("#151517"));
  return { saida: [4.05, .76, -F], porta: [-LARG / 2, .76, -2.5, -Math.PI / 2], presa: !segundo, piso: [LARG, PROF], largo: 15.5, alto: 6.6, abre: 11, centro: 1.7, sobe: 2 };
};

export default {
  comodo,
  montar: criar(),
  controle: (k, g) => channelf(k, g),
  cena: "pinball",
  sobre: "Foi o primeiro console com processador e com cartuchos de verdade: para mudar de jogo, bastava trocar a caixinha amarela. Quem chefiou o projeto foi o engenheiro Jerry Lawson. E ele já tinha um botão de pausa.",
  ficha: [["Lançamento", "Novembro de 1976"], ["Preço", "169,95 dólares"], ["Processador", "Fairchild F8, 1,79 MHz"], ["Memória", "64 bytes, mais 2 KB só para a imagem"], ["Vendidos", "Cerca de 350 mil até 1979"]],
  dentro: ["De cima para baixo: a tampa fumê, o controle aberto em dois, a tampa com o painel, as teclas, a placa-mãe e a base com a faixa de madeira. O cartucho sai pela frente.", "Ele imitava um aparelho de som: os controles ficavam guardados embaixo da tampa, com os fios presos por dentro. O som nem ia para a TV, porque saía de um alto-falante do próprio console."],
  defeitos: [
    { titulo: "Não liga", nome: "Regulador de 5 volts", falha: "Queimou", peca: "regulador", tela: "apagado", texto: "A fonte fica dentro do console. O regulador esquenta muito e, com os anos, passa a mandar menos força do que os chips pedem.", conserto: "Meça a saída dele com um multímetro. Se estiver bem abaixo de 5 volts, troque: é uma peça comum e barata." },
    { titulo: "A raquete escorrega sozinha", nome: "Molas do controle", falha: "Quebraram", peca: "molas", tela: "sozinha", texto: "Quatro molinhas seguram o botão no meio. Quando elas quebram, ele fica solto e tomba para um lado.", conserto: "Abra o punho e troque as molas. As do controle Video Command, que é parecido, são mais fortes." },
    { titulo: "O controle não responde", nome: "Fio do controle", falha: "Quebrado por dentro", peca: "fio", tela: "controle", texto: "Ele costuma quebrar a poucos centímetros do punho, onde mais dobra. Por fora, parece inteiro.", conserto: "Corte o pedaço ruim e solde os fios de novo, um por um, na mesma ordem." },
    { titulo: "A imagem vem embaralhada", nome: "Chips grandes", falha: "Mau contato", peca: "jogos", tela: "blocos", texto: "O processador e os dois chips dos jogos são encaixados, sem solda. As perninhas escurecem e o contato falha.", conserto: "Com o console fora da tomada, tire os chips com cuidado, limpe as pernas e encaixe de novo." },
    { titulo: "A tela fica toda verde", nome: "Memória de vídeo", falha: "Chip queimado", peca: "vram", tela: "verde", texto: "Estes quatro chips guardam o desenho da tela. Se um deles queima, o jogo some e fica só o fundo.", conserto: "Teste os quatro e troque o que falhou. São antigos, mas ainda aparecem à venda." },
    { titulo: "A imagem vai e volta", nome: "Cristal do relógio", falha: "Solda velha", peca: "cristal", tela: "piscando", texto: "O cristal marca o ritmo de todos os chips. Quando a solda dele racha, o console para e volta sem aviso.", conserto: "Refaça a solda do cristal e das peças em volta dele." },
  ],
};
