// Panasonic Q: o GameCube que também toca DVD. Um cubo de aço espelhado, com gaveta na frente.
import { Group, redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica } from "../pecas-modernas.js";
import { comCores } from "../cores.js";
import * as CONTROLES from "../controles.js";
import gc, { miolo } from "./gc.js";

const LARG = 11, PROF = 12, ALTO = 10.8, F = PROF / 2, YG = 5.1; // YG: altura da gaveta

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, cabo, letreiro, placa, parafusos, disco, leitorOtico, plastico, liso, metal, prateado, luz, ouro, borracha, gCaixa, frontal, botao, nucleo, miudezas, plano } = modernas(kit);
  const espelho = prateado("#dfe3e9", .2), aco = metal("#c3c7cd", .3), preto = plastico("#1b1b20", .45), cinza = plastico("#8b8a96", .45), claro = plastico("#b9b8c4", .42), vao = liso("#060608", .95), TINTA = "#4a4d56";

  // Base de aço, com os pés
  const base = camada(0, -2.8, { nome: "Base" }); laje(base, redondo(LARG - .1, PROF - .1, .3), .24, aco, 0, .18, 0, null, .05); laje(base, comFuros(redondo(LARG - .1, PROF - .1, .3), redondo(LARG - .6, PROF - .6, .2)), .5, aco, 0, .4, 0, null, .03); [[-4.4, -4.8], [4.4, -4.8], [-4.4, 4.8], [4.4, 4.8]].forEach(([x, z]) => tubo(base, .56, .2, borracha("#1c1c20"), x, 0, z));

  // O GameCube inteiro, mais para a frente dentro do cubo
  miolo({ ...kit, camada: (...a) => { const c = kit.camada(...a), d = new Group(); d.position.z = F - 4.85; c.add(d); return d; } });

  // Leitor de DVD, com a fita que leva os dados para a placa de cima
  const leitor = camada(4.35, 1, { nome: "Leitor de DVD" }), FT = "fita"; laje(leitor, redondo(9.8, 10.2, .2, 0, -.5), .16, aco, 0, 0, 0, null, .03); laje(leitor, comFuros(redondo(9.8, 10.2, .2, 0, -.5), redondo(8.9, 8.9, .2, 0, -.15)), .66, preto, 0, .14, 0, null, .04); caixa(leitor, 8.6, .05, 8.6, plastico("#202127", .6), 0, .15, 0, null, .02);
  tubo(leitor, .62, .3, aco, -.6, .16, .4); tubo(leitor, .34, .2, preto, -.6, .44, .4); tubo(leitor, .16, .14, metal("#eef0f3", .1), -.6, .62, .4); leitorOtico(leitor, 1.5, .16, .4, 3.4, null, "lente"); [-4.1, 4.1].forEach((x) => caixa(leitor, .22, .2, 8.4, claro, x, .6, .2, null, .05));
  laje(leitor, redondo(1.5, 2.6, .06, 3, -3.6), .03, plastico("#d98a3a", .4), 0, .34, 0, FT, .008); caixa(leitor, 1.7, .22, .34, plastico("#efeadd", .5), 3, .2, -4.75, FT, .03); caixa(leitor, 1.7, .22, .34, plastico("#efeadd", .5), 3, .2, -2.3, FT, .03); parafusos(leitor, [[-4.6, -5.3], [4.6, -5.3], [-4.6, 4.4], [4.6, 4.4]], .8);

  // Gaveta: aceita o disco grande do filme e o pequeno do jogo
  const gaveta = camada(YG, 3.8, { frente: 2.2, nome: "Gaveta" }), G = "gaveta", bege = plastico("#33343b", .5); laje(gaveta, comFuros(redondo(8, 8.4, .4, 0, 1.4), circulo(1.1, 0, .4)), .12, bege, 0, 0, 0, G, .02); laje(gaveta, comFuros(redondo(8, 8.4, .4, 0, 1.4), circulo(3.8, 0, .4)), .14, bege, 0, .1, 0, G, .03); laje(gaveta, comFuros(circulo(3.8, 0, .4), circulo(2.55, 0, .4)), .06, plastico("#3d3e46", .5), 0, .1, 0, G, .01); repetir(gaveta, gCaixa(.12, .1, .12, .02), claro, Array.from({ length: 34 }, (_, i) => [3.9, .1, -2.6 + i * .22]), G);
  frontal(gaveta, redondo(8.5, .92, .12), .22, espelho, 0, .1, F - .02, G, .05, 3); letreiro(gaveta, "DVD  CD  GAME", .2, TINTA, 0, .04, F + .206, { de: "frente", peso: 700, espaco: 3 }).userData.peca = G;
  const mini = camada(YG + .16, 5, { frente: 2.2, nome: "Minidisco" }); disco(mini, 2.45, rotuloDisco("vila", 1, "RESIDENT EVIL 4", "DISCO 1", "#1a0c0ce0", "#ffe3c4"), 0, 0, .4); mini.traverse((m) => { m.userData.peca = "minidisco"; });

  // Placa que cuida dos filmes, com a saída ótica atrás
  const nivel = camada(6.5, 6.6, { nome: "Placa do DVD" }), p = placa(nivel, 9.4, 8.6, 0, -.9, { semente: 2012, verde: "#1f5a3a", claro: "#2f8054" }), V = "video", O = "otica"; nucleo(nivel, p, "DVD", "PANASONIC", 1.9, -1.6, -.4, null, { parte: .6 }); p.chip("RAM", "8 MB", 1.5, .78, .9, .5); p.chip("SOM", "5.1", 1.1, 1.1, 1, -1.6, null, 4); p.chip("VÍDEO", "DVD", 1.1, .7, 3.2, -1.1, V); [[2.5, .1], [3.2, .1], [3.9, .1]].forEach(([x, z]) => p.capacitor(x, z, .18, .42, V)); p.chip("PAINEL", "", .9, .9, -3.4, 1.6, null, 4);
  caixa(nivel, 1.5, .8, .9, preto, -3.2, .08, -4.9, O, .06); caixa(nivel, .56, .5, .08, plastico("#e23a2e", .3), -3.2, .22, -5.36, O, .04); letreiro(nivel, "SOM ÓTICO", .22, "#e9eaee", -3.2, .885, -4.9, { peso: 800 }).userData.peca = O; p.usar(-3.2, -4.8, 1.7, 1.2); [["#e8c23a", .2], ["#f2efe6", .9], ["#d8302a", 1.6]].forEach(([c, x]) => { tubo(nivel, .26, .4, plastico(c, .4), x, .42, -4.9).rotation.x = -Math.PI / 2; caixa(nivel, .6, .66, .5, preto, x, .08, -4.7, null, .04); }); p.usar(.9, -4.7, 2.2, 1);
  p.capacitor(-3.9, -2.6, .34, .9, null); p.capacitor(-3.1, -2.6, .34, .9, null); p.transformador(3.7, -3.2, .9); miudezas(nivel, p, 120);

  // Carcaça espelhada, com o visor e os botões
  const casca = camada(.62, 15.8, { nome: "Carcaça" }), H = ALTO - .62; laje(casca, comFuros(redondo(LARG, PROF, .35), redondo(LARG - .4, PROF - .4, .2)), H - .2, espelho, 0, 0, 0, null, .02); laje(casca, redondo(LARG, PROF, .35), .3, espelho, 0, H - .3, 0, null, .12, 4);
  const y = (v) => v - .62; frontal(casca, redondo(LARG - .5, 3.5, .3), .1, liso("#101116", .12), 0, y(8.65), F - .03, null, .03, 3); frontal(casca, redondo(5, 1.5, .16), .05, luz("#2f6bff", .5), -.4, y(9.2), F + .06, null, .02); frontal(casca, redondo(4.86, 1.36, .12), .03, liso("#071233", .2), -.4, y(9.2), F + .1, null, .01);
  letreiro(casca, "GAME", .62, "#9fc4ff", -1.4, y(9.12), F + .135, { de: "frente", peso: 800, espaco: 2 }); letreiro(casca, "DVD   CD   5.1", .22, "#5f8fe0", .95, y(9.46), F + .135, { de: "frente", peso: 700 }); letreiro(casca, "0:00", .4, "#9fc4ff", 1, y(8.92), F + .135, { de: "frente", peso: 800 });
  botao(casca, .5, .14, espelho, -4.2, y(9.2), F + .05, null, .05); letreiro(casca, "LIGAR", .2, "#c9ccd4", -4.2, y(8.42), F + .075, { de: "frente", peso: 700 }); botao(casca, .5, .14, espelho, 3.95, y(9.2), F + .05, null, .05); letreiro(casca, "ABRIR", .2, "#c9ccd4", 3.95, y(8.42), F + .075, { de: "frente", peso: 700 });
  [["◂◂", -2.7], ["▸", -1.35], ["■", 0], ["❙❙", 1.35], ["▸▸", 2.7]].forEach(([s, x]) => { frontal(casca, redondo(1.06, .5, .2), .1, aco, x, y(7.62), F + .06, null, .03, 3); letreiro(casca, s, .22, "#2a2c33", x, y(7.62), F + .165, { de: "frente", peso: 800 }); });
  letreiro(casca, "Panasonic", .34, TINTA, -3.4, y(6.5), F + .008, { de: "frente", peso: 800 }); letreiro(casca, "Q", .72, TINTA, 4.3, y(6.4), F + .008, { de: "frente", peso: 800 }); frontal(casca, redondo(8.66, 1.08, .16), .03, vao, 0, y(YG + .1), F - .01, null, .01);
  // Entradas dos controles e dos cartões, no mesmo lugar do GameCube
  frontal(casca, redondo(8.6, 1.9, .5), .07, aco, 0, y(3), F + .01, null, .03, 3); [-2.85, -.95, .95, 2.85].forEach((x, i) => { frontal(casca, circulo(.79), .06, vao, x, y(3), F + .05, null, .01); frontal(casca, comFuros(circulo(.86), circulo(.7)), .1, claro, x, y(3), F + .09, null, .03, 3); frontal(casca, redondo(.48, .28, .07), .06, cinza, x, y(3), F + .08, null, .02); letreiro(casca, String(i + 1), .26, TINTA, x - .78, y(3.72), F + .09, { de: "frente", peso: 800 }); });
  [-1.7, 1.7].forEach((x, i) => { frontal(casca, redondo(2.6, .74, .12), .06, aco, x, y(1.48), F + .01, null, .02); caixa(casca, 2.3, .07, .05, vao, x, 1.05, F + .02, null, .01); letreiro(casca, i ? "SLOT B" : "SLOT A", .19, TINTA, x, y(1.4), F + .072, { de: "frente", espaco: 3 }); });
  // Respiros dos lados e a alça de aço, atrás
  [-1, 1].forEach((l) => repetir(casca, gCaixa(.05, .12, 1.7, .02), vao, Array.from({ length: 27 }, (_, i) => [l * LARG / 2, 1 + (i % 9) * .32, -2.6 + Math.floor(i / 9) * 2.1]))); cabo(casca, [[-3.6, H - 1, -F], [-3.6, H - 1, -F - 1], [-3.2, H - .95, -F - 1.4], [3.2, H - .95, -F - 1.4], [3.6, H - 1, -F - 1], [3.6, H - 1, -F]], .26, espelho); caixa(casca, 8.6, 1.4, .05, vao, 0, .1, -F - .01, null, .06);

  casca.traverse((m) => { m.userData.peca = "casca"; });
  return { saida: [.2, 1.2, -F], porta: [-2.85, 3, F + .1], piso: [LARG - .2, PROF - .2], largo: 17, alto: 14, abre: 18, centro: 5.2, sobe: 6.6, escala: .62, giro: -.62 };
}

const [lente, relogio] = gc.defeitos, SOBE = ["gaveta", "minidisco"]; // SOBE: o que sai da frente para o leitor aparecer

export default {
  ...gc,
  controle: (k, g) => CONTROLES.gc(comCores(k, { "#d9d5f2": "#3a3c44", "#3a3470": "#55575f" }), g, { cor: "#8f9299" }),
  montar,
  sobre: "A Panasonic fez este GameCube de aço espelhado que também toca DVD e CD. Saiu só no Japão, no fim de 2001, custava quase o dobro do comum e durou dois anos. Hoje é peça de colecionador.",
  ficha: [["Lançamento", "2001, no Japão"], ...gc.ficha.slice(1, 3), ["Jogo", "Minidisco, mais DVD e CD"], ["Mudou", "O disco entra em uma gaveta. Tem visor, controle remoto e saída de som ótica para os filmes"]],
  dentro: ["De cima para baixo: a carcaça espelhada, a placa do DVD, o minidisco, a gaveta, o leitor, as entradas dos controles, o dissipador, a placa do GameCube e a base.", "São dois aparelhos em um. A parte de baixo é um GameCube completo. A de cima é um tocador de DVD, com a própria placa e o próprio som."],
  defeitos: [
    { titulo: "A gaveta não abre", nome: "Gaveta do disco", falha: "Travada ou com trilho quebrado", peca: "gaveta", tela: "aviso", aviso: ["GAVETA TRAVADA"],
      texto: "Os dentes e os trilhos da gaveta são de plástico. Com mais de vinte anos eles ressecam e quebram, e ela emperra no meio do caminho.",
      conserto: "Não puxe à força. Limpe e lubrifique os trilhos. Colecionadores fazem gavetas novas em impressora 3D." },
    { titulo: "O disco não gira", nome: "Fita do leitor", falha: "Partida na dobra", peca: "fita", tira: SOBE, tela: "aviso", aviso: ["LENDO O DISCO"],
      texto: "Uma fita fina leva a energia e os dados do leitor até a placa do DVD. Ela resseca e parte na dobra. O console liga, mas não lê nada.",
      conserto: "Existem fitas novas feitas só para ele. Encaixe com cuidado, porque a trava do conector também quebra fácil." },
    { ...lente, tira: SOBE, texto: "Uma lente só lê o jogo, o filme e o CD, e trabalha em dobro. Com os anos o laser perde força e o disco não é reconhecido." },
    { titulo: "O jogo aparece, o filme não", nome: "Chip de vídeo do DVD", falha: "Queimou", peca: "video", tira: "casca", tela: "semsinal",
      texto: "O jogo e o filme usam circuitos de imagem separados. Quando o chip do DVD queima, só os filmes ficam sem imagem.",
      conserto: "Teste outro cabo na saída do DVD. Se for o chip, a troca é trabalho para um técnico com ar quente." },
    { titulo: "O jogo fica sem som no aparelho", nome: "Saída ótica", falha: "Só serve para DVD e CD", peca: "otica", tira: "casca", tela: "mudo",
      texto: "Muita gente liga só o cabo ótico no aparelho de som e acha que quebrou. Por essa saída só passa o som dos filmes e dos CDs.",
      conserto: "Para os jogos, ligue também o cabo comum de som e imagem. Não é defeito, e nada precisa ser trocado." },
    relogio,
  ],
};
