// Master System (primeiro modelo), por dentro e por fora.
import { Shape, redondo, comFuros, textura, rotulo } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import comodo from "../comodos/master.js";
import "../cenas/kidd.js";

const LARG = 13, PROF = 6.1, F = PROF / 2, XP = 2.35, B = .92, T = 1.36; // XP: centro do painel vermelho. B: altura da base. T: altura da tampa.

// Desenho impresso no painel vermelho: o caminho do cartucho e do cartão até a TV.
const painel = () => textura(840, 640, (g, w, h) => {
  g.fillStyle = "#c3222a"; g.fillRect(0, 0, w, h); g.fillStyle = "#a81a22"; for (let x = 40; x < w; x += 40) g.fillRect(x, 0, 2, h); for (let y = 40; y < h; y += 40) g.fillRect(0, y, w, 2);
  g.strokeStyle = "#ffffff"; g.lineWidth = 6; const linha = (...p) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
  linha(120, 60, 120, 470, 300, 470); linha(420, 20, 420, 150, 560, 150); linha(440, 330, 560, 330); linha(700, 330, 780, 330, 780, 590, 620, 590); linha(560, 210, 700, 210);
  g.fillStyle = "#121216"; g.beginPath(); g.moveTo(230, 220); g.lineTo(440, 330); g.lineTo(230, 440); g.closePath(); g.fill(); g.stroke(); g.fillRect(560, 270, 140, 120); g.strokeRect(560, 270, 140, 120);
  g.fillStyle = "#ffffff"; g.font = "700 34px Gabarito, sans-serif"; g.textAlign = "center"; [["RESET", 150, 40], ["PAUSE", 560, 40], ["CARD", 520, 604], ["TV", 630, 342]].forEach(([s, x, y]) => g.fillText(s, x, y));
});

/** Cartucho preto com a etiqueta quadriculada. */
export function cartucho(kit, camada, x, z) {
  const { laje, caixa, repetir, adesivo, plastico, gCaixa } = kit, preto = plastico("#1a1a1e", .42), m = laje(camada, redondo(3.95, 2.5, .16), .62, preto, x, 1.25, z - .31, null, .05); m.rotation.x = Math.PI / 2; m.position.set(x, 1.25, z - .31);
  repetir(camada, gCaixa(3.3, .035, .03, .008), plastico("#3a3a41", .45), [0, 1, 2].map((i) => [x, 2.12 + i * .11, z + .315])); caixa(camada, 3.95, .3, .64, preto, x, 0, z, null, .04);
  adesivo(camada, 3.4, 1.62, .02, rotulo(1050, 500, "kidd", 2.75, { titulo: "ALEX KIDD", fundo: "#c3222a", cor: "#ffffff", faixa: .22 }), x, .38, z + .315);
}

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, bandeja, blindagem, encaixe, nove, placa, parafusos, plastico, liso, metal, luz, gCaixa, frontal, plano, impresso } = modernas(kit);
  const preto = plastico("#1f1f23", .42), fosco = plastico("#151518", .6, .2), grafite = plastico("#3a3a41", .45), vao = liso("#050506", .95), vermelho = liso("#c3222a", .42), BRANCO = "#e6e7ec";

  // Base, com as duas entradas de controle, a fenda do cartão e o botão de ligar
  const base = camada(0, -2.7, { nome: "Base" }); bandeja(base, LARG, PROF, .16, B, preto);
  [[-1.35, "CONTROL 1"], [.55, "CONTROL 2"]].forEach(([x, n]) => { caixa(base, 1.7, .66, .05, fosco, x, .14, F, null, .02); nove(base, x, .5, F + .04); letreiro(base, n, .13, BRANCO, x, .85, F + .012, { de: "frente", espaco: 2 }); });
  caixa(base, 2.7, .3, .05, fosco, 4.3, .34, F, null, .02); caixa(base, 2.4, .1, .06, vao, 4.3, .44, F + .005, null, .01); letreiro(base, "CARD ▲", .13, BRANCO, 4.3, .2, F + .012, { de: "frente", espaco: 2 });
  caixa(base, 1.5, .34, .06, fosco, -5.1, .3, F, null, .02); caixa(base, .86, .22, .16, vermelho, -5.3, .36, F, null, .05); tubo(base, .05, .05, luz("#ff3020"), -4.55, .47, F + .03).rotation.x = Math.PI / 2; letreiro(base, "POWER", .13, BRANCO, -5.1, .8, F + .012, { de: "frente", espaco: 2 });
  repetir(base, gCaixa(.05, .7, .07, .01), grafite, Array.from({ length: 24 }, (_, i) => [LARG / 2 + .01, .12, -2.4 + i * .2]));

  // Placa
  const nivel = camada(.42, -.6, { nome: "Placa-mãe" }), p = placa(nivel, 11.9, 4.9, 0, .05, { semente: 31, verde: "#23603a", claro: "#357f50" });
  encaixe(nivel, 4.3, XP, -1.55); p.usar(XP, -1.55, 4.7, 1.1); p.chip("Z80A", "3,58 MHz", 2.1, .66, -1.9, .1); p.chip("VDP", "315-5124", 2.5, .86, -2.1, 1.25, "vdp"); p.chip("VRAM", "16 KB", 1.35, .5, -4.3, 1.1, "vdp"); p.chip("RAM", "8 KB", 1.35, .5, -4.3, .2); p.chip("ROM", "315-5353", 1.6, .6, .7, .1); p.chip("E/S", "315-5216", 1.8, .66, .6, 1); p.chip("CXA1145", "VÍDEO", 1.3, .46, -3.6, -.85, "rf");
  const R = "rf"; caixa(nivel, 2, .8, 1.2, metal("#c3c8ce", .3), -4.8, .07, -1.8, R, .03); parafusos(nivel, [[-5.5, -2.2], [-4.1, -1.4]], .88, R); const jaque = tubo(nivel, .24, .3, metal("#d9dde2", .25), -4.8, .5, -2.42, R); jaque.rotation.x = -Math.PI / 2; p.usar(-4.8, -1.8, 2.2, 1.4);
  const E = "regulador"; caixa(nivel, 1.9, 1.05, .12, metal("#aeb3ba", .3), 5, .07, -1.5, E, .02); repetir(nivel, gCaixa(.07, 1, .34, .01), metal("#aeb3ba", .3), Array.from({ length: 7 }, (_, i) => [4.25 + i * .25, .07, -1.72]), E); p.regulador(5, -1.24, E); p.usar(5, -1.5, 2.1, .9); caixa(nivel, .8, .6, .7, plastico("#17171a", .5), 5.2, .07, -2.2, E, .05);
  const C = "cartao"; caixa(nivel, 2.7, .42, .9, plastico("#2b2b31", .5), 4.3, .07, 1.7, C, .04); caixa(nivel, 2.4, .12, .1, vao, 4.3, .2, 2.13, C, .01); repetir(nivel, gCaixa(.05, .05, .36, .01), metal("#e0b14a", .26), Array.from({ length: 18 }, (_, i) => [3.28 + i * .12, .48, 1.42]), C); p.usar(4.3, 1.7, 2.9, 1.1);
  [-1.35, .55].forEach((x) => { caixa(nivel, 1.4, .5, .5, metal("#c9cdd2", .28), x, .07, 2.25, "portas", .03); p.usar(x, 2.2, 1.6, .7); }); [[4.1, -.35, .22, .6], [5.5, .1, .2, .5], [-2.4, -1.2, .17, .4], [-2, -1.9, .2, .5], [2.6, .6, .15, .34]].forEach((c) => p.capacitor(...c)); p.espalhar(60);
  // Botões de pausa e reset, que descem da tampa até a placa
  const Q = "pausa"; [[XP + .85, Q], [XP - .85, null]].forEach(([x, q]) => { caixa(nivel, .5, .3, .5, plastico("#2b2b31", .5), x, .07, -.62, q, .03); tubo(nivel, .16, .16, plastico("#e8e6df", .4), x, .36, -.62, q); });

  const blind = camada(.54, 1.5, { nome: "Blindagem" }); blindagem(blind, 6.4, 3.4, .5, [redondo(3.5, 1.2, .1, 1.3, -.9)], [[-2.4, .5, 14, 3]]); blind.position.x = .3;

  // Tampa: o lado esquerdo desce em rampa
  const tampa = camada(B + .02, 4.4, { nome: "Tampa" }), a = LARG / 2, s = new Shape(); [[-a, 0], [-a, .26], [-a + 1.3, T], [a - .05, T], [a, T - .05], [a, 0]].forEach((q) => s.lineTo(...q)); s.closePath(); frontal(tampa, s, PROF - .16, preto, 0, 0, -F + .08, null, .05, 3);
  plano(tampa, 3.6, 2.72, painel(), XP, T + .075, 1.02); laje(tampa, comFuros(redondo(3.74, 5.5, .05, 0, 0), redondo(3.6, 5.36, .03, 0, 0)), .05, fosco, XP, T + .045, -.24, null, .01);
  [[XP - .9, "RESET"], [XP + .9, "PAUSE"]].forEach(([x]) => { caixa(tampa, 1.5, .06, .46, vao, x, T + .03, -.62, null, .02); caixa(tampa, 1.36, .17, .34, grafite, x, T + .04, -.62, null, .05); }); plano(tampa, 3.6, .42, textura(840, 98, (g, w, h) => { g.fillStyle = "#c3222a"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; g.font = "700 40px Gabarito, sans-serif"; g.textAlign = "center"; g.fillText("CARTRIDGE  ▲", w / 2, 64); }), XP, T + .075, -1.06);
  laje(tampa, comFuros(redondo(4.5, 1.3, .1), redondo(4.12, .8, .05)), .12, grafite, XP, T + .04, -2.02, null, .03); caixa(tampa, 4.12, .02, .8, vao, XP, T + .05, -2.02, null, .005); [-1, 1].forEach((l) => { caixa(tampa, 4.08, .03, .38, fosco, XP, T + .07, -2.02 + l * .2, null, .01).rotation.x = l * .08; });
  letreiro(tampa, "SEGA", .34, BRANCO, -4.35, T + .052, -2.15, { peso: 800, espaco: 4 }); letreiro(tampa, "MASTER SYSTEM", .27, BRANCO, -2.25, T + .052, -2.13, { peso: 600, espaco: 3 }); caixa(tampa, 6.1, .012, .05, vermelho, -2.6, T + .05, 2.5, null, .002);
  repetir(tampa, gCaixa(.05, T - .2, .07, .01), grafite, Array.from({ length: 24 }, (_, i) => [a + .045, .08, -2.4 + i * .2]));

  const cart = camada(B + T - .55, 6.5, { nome: "Cartucho" }); cartucho(kit, cart, XP, -2.02);
  // O cartão, do tamanho de um de banco, entra pela frente
  const cartao = camada(.44, 1.1, { nome: "Cartão", mover: (v) => [v * 1.1, 0, .25 + 3.7 * v] }); laje(cartao, redondo(2.2, 1.7, .12), .07, plastico("#e9e6df", .35, .02), 4.3, 0, F - .4, null, .015); plano(cartao, 2, 1.1, textura(600, 330, (g, w, h) => { g.fillStyle = "#c3222a"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; g.font = "800 74px Gabarito, sans-serif"; g.textAlign = "center"; g.fillText("CARTÃO", w / 2, h / 2); g.font = "600 40px Gabarito, sans-serif"; g.fillText("JOGO DE 32 KB", w / 2, h / 2 + 64); }), 4.3, .085, F - .2);

  return { saida: [-4.8, .7, -F], porta: [-1.35, .5, F], piso: [LARG, PROF], largo: 16, alto: 6.6, abre: 9.8, centro: 1.5, sobe: 1.9 };
}

export default {
  comodo,
  montar,
  cena: "kidd",
  sobre: "Saiu no Japão em 1985 com outro nome, Sega Mark III, e virou Master System em 1986. Chegou ao Brasil em 1989 pela Tectoy e fez mais sucesso aqui do que em qualquer outro país.",
  ficha: [["Lançamento", "1986"], ["Processador", "Z80, 3,58 MHz"], ["Memória", "8 KB, mais 16 KB de vídeo"], ["Jogo", "Cartucho ou cartão"], ["Vendidos", "Mais de 10 milhões, fora os 8 milhões do Brasil"]],
  dentro: [
    "De cima para baixo: o cartucho, a tampa com o painel vermelho, a blindagem de metal, o cartão, a placa e a base.",
    "O Z80 comanda o jogo. O VDP desenha a imagem e também faz o som. Além do cartucho, os jogos menores vinham em um cartão fininho, que entra pela frente.",
  ],
  defeitos: [
    { titulo: "Aparece “software error”", nome: "Encaixe do cartucho", falha: "Contatos sujos ou oxidados", peca: "encaixe", tela: "aviso", aviso: ["SOFTWARE ERROR"],
      texto: "Ao ligar, o console confere o cartucho. Com os contatos sujos ele lê errado, desiste e mostra esse aviso.",
      conserto: "Limpe os contatos do cartucho e do encaixe com álcool isopropílico. Se não resolver, a solda dos 50 pinos do encaixe precisa ser refeita." },
    { titulo: "O console não liga", nome: "Regulador de energia", falha: "Queimou ou soltou a solda", peca: "regulador", tela: "apagado",
      texto: "O regulador transforma os 9 volts da fonte nos 5 volts da placa e trabalha bem quente. Com os anos ele queima, ou a solda ao lado racha.",
      conserto: "Confira a fonte: 9 volts, com o negativo no centro. Depois troque o regulador, do tipo 7805, que é barato e fácil de achar." },
    { titulo: "A imagem chega cheia de chuvisco", nome: "Saída da antena", falha: "Transmissor cansado", peca: "rf", tela: "tremendo",
      texto: "A caixinha de metal transforma o jogo em um canal de TV, como se fosse uma antena. Ela perde força e a imagem chega fraca.",
      conserto: "Troque o cabo primeiro. Este modelo também tem saída de áudio e vídeo, que pula essa caixinha e dá uma imagem bem melhor." },
    { titulo: "O jogo não pausa", nome: "Botão Pause", falha: "Contato gasto", peca: "pausa", tela: null,
      texto: "O botão de pausa fica no console, e não no controle. Era preciso levantar e correr até ele, e de tanto apertar o contato gasta.",
      conserto: "Abra a tampa e limpe o botão com limpa-contatos. Se ele continuar falhando, a peça é comum e se troca com solda." },
    { titulo: "O cartão não é lido", nome: "Entrada do cartão", falha: "Pinos tortos ou sujos", peca: "cartao", tela: "apagado",
      texto: "O cartão entra por uma fenda na frente. Um cartão torto, ou uma moeda enfiada por criança, entorta os pinos lá dentro.",
      conserto: "Olhe a fenda com uma lanterna. Pino torto volta ao lugar com uma pinça fina, e os contatos se limpam com álcool isopropílico." },
    { titulo: "O controle não responde", nome: "Entradas dos controles", falha: "Pinos tortos ou solda trincada", peca: "portas", tela: "controle",
      texto: "O controle encaixa em pinos finos. Um plugue forçado entorta os pinos, e o puxão no fio trinca a solda por dentro.",
      conserto: "Teste outro controle: o do Mega Drive também serve na maioria dos jogos. Se continuar igual, desentorte os pinos ou refaça a solda." },
  ],
};
