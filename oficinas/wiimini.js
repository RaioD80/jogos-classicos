// Wii mini: vermelho e preto, com a tampa que abre com a mão. O último Wii.
import { redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica } from "../pecas-modernas.js";
import { comCores } from "../cores.js";
import * as CONTROLES from "../controles-modernos.js";
import original from "./wii.js";
import comodo from "../comodos/wii.js";

const LARG = 6.1, PROF = 7.3, ALTO = 1.78, F = PROF / 2, ZC = .2, XC = .42, VERMELHO = "#c8202c"; // XC e ZC: centro do disco

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, disco, leitorOtico, placa, parafusos, plastico, liso, metal, luz, borracha, gCaixa, gTubo, frontal, botao, nucleo, memoria, miudezas, regulagem, aletas, ventoinha, usb, forca, avMultipla, respiro, plano } = modernas(kit);
  const vermelho = plastico(VERMELHO, .4, .07), preto = plastico("#1a1a1e", .56, .12), escuro = plastico("#101013", .5), vao = liso("#050506", .95), chapa = metal("#bcc1c8", .34);

  // Base vermelha
  const base = camada(0, -2, { nome: "Base" }); laje(base, redondo(LARG, PROF, .5), .16, vermelho, 0, .08, 0, null, .06, 3); laje(base, comFuros(redondo(LARG, PROF, .5), redondo(LARG - .36, PROF - .36, .34)), .86, vermelho, 0, .14, 0, null, .04, 3); laje(base, redondo(LARG - .6, PROF - .6, .3), .04, chapa, 0, .22, 0, null, .01); repetir(base, gTubo(.34, .1), borracha("#1b1b1e"), [[-2.3, -2.9], [2.3, -2.9], [-2.3, 2.9], [2.3, 2.9]].map(([x, z]) => [x, 0, z])); letreiro(base, "Wii mini", .3, "#2a0608", 1.9, .56, F + .006, { de: "frente", peso: 700 });

  const nivel = camada(.3, -.7, { nome: "Placa-mãe" }), p = placa(nivel, 5.4, 6.4, 0, -.05, { semente: 201, verde: "#17506a", claro: "#2a7d9c" }), B = "bluetooth", V = "video"; nucleo(nivel, p, "GPU", "HOLLYWOOD", 1.35, -.9, -.5, "gpu", { parte: .46, outros: [[.42, 0, .22, .34]] }); nucleo(nivel, p, "CPU", "BROADWAY", 1.05, .8, -.5, null, { parte: .4 }); memoria(nivel, p, [[-2.1, -.6], [-.8, .85, Math.PI / 2]], { nome: "GDDR3", codigo: "64 MB" }); p.chip("NAND", "512 MB", .8, 1.2, 1.9, 1.2); regulagem(nivel, p, [[2.1, -1.5], [2.1, -.5]]);
  caixa(nivel, 1.3, .18, 1.1, metal("#d3d7dc", .26), -1.6, .08, 2.3, B, .03); letreiro(nivel, "BLUETOOTH", .16, "#3a3d44", -1.6, .265, 2.3, { peso: 800 }).userData.peca = B; caixa(nivel, 1.1, .12, .16, plastico("#e9e4d6", .4), -1.6, .07, 1.62, B, .02); p.usar(-1.6, 2.1, 1.5, 1.5);
  tubo(nivel, .46, .1, escuro, .6, .07, 2.4); tubo(nivel, .38, .1, metal("#d6dade", .16), .6, .14, 2.4, null, .38, .04); letreiro(nivel, "+", .36, "#8b9099", .46, .242, 2.4); p.usar(.6, 2.4, 1.05, 1.05);
  const zt = -2.95; forca(nivel, 2, .07, zt); caixa(nivel, 1.2, .5, .7, escuro, .65, .07, zt + .1, V, .05); caixa(nivel, .94, .26, .06, vao, .65, .17, zt - .26, V, .03); letreiro(nivel, "VÍDEO", .2, "#e9eaee", .65, .575, zt + .1, { peso: 800 }).userData.peca = V; usb(nivel, -.6, .08, zt, { lado: -1, w: .6 }); caixa(nivel, .56, .4, .34, plastico("#c8342a", .35), -1.7, .07, zt + .04, "sensor", .06); caixa(nivel, .36, .2, .06, vao, -1.7, .17, zt - .12, "sensor", .04); [2, .65, -.6, -1.7].forEach((x) => p.usar(x, zt + .15, 1.2, .7)); miudezas(nivel, p, 90);

  const frio = camada(.54, .7, { nome: "Dissipador e ventoinha" }), VT = "ventoinha"; laje(frio, redondo(4.4, 2.3, .15, -.15, -.5), .06, chapa, 0, 0, 0, null, .015); aletas(frio, 3.4, .3, 1.9, -.15, .05, -.5, 23, metal("#c4c8ce", .3)); parafusos(frio, [[-2.15, -1.4], [1.85, -1.4], [-2.15, .4], [1.85, .4]], .06); ventoinha(frio, .5, .3, -2.2, .24, -2.6, { eixo: "z", cor: "#26272c", pas: 9, peca: VT });

  // Leitor aberto por cima, como o do GameCube, com a lente à vista
  const leitor = camada(.92, 2, { nome: "Leitor" }); laje(leitor, comFuros(redondo(5.5, 6.5, .3, 0, 0), circulo(2.42, XC, ZC)), .3, preto, 0, 0, 0, null, .03); laje(leitor, redondo(5.3, 5.6, .2, 0, 0), .05, escuro, 0, 0, 0, null, .01); laje(leitor, comFuros(circulo(2.5, XC, ZC), circulo(2.4, XC, ZC)), .04, chapa, 0, .29, 0, null, .01); tubo(leitor, .52, .16, metal("#c9cdd3", .2), XC, .05, ZC); tubo(leitor, .16, .16, metal("#eef0f3", .1), XC, .2, ZC); leitorOtico(leitor, XC + .85, .04, ZC, 2.2, null, "lente"); tubo(leitor, .1, .16, plastico("#e9e6dd", .4), -2.4, .29, 2.5, "trava"); caixa(leitor, .34, .16, .5, plastico("#e9e6dd", .4), -2.4, .26, 2.1, "trava", .04);
  const cd = camada(1.22, 3.2, { nome: "Disco" }); disco(cd, 2.26, rotuloDisco("boliche", 3.9, "WII SPORTS", "DISCO DO WII", "#ffffffe8", "#2a6fb0"), XC, 0, ZC);

  // Tampa preta com a borda vermelha, a chave de abrir e os dois botões
  const tampa = camada(.98, 5, { nome: "Tampa" }), T = ALTO - .98; laje(tampa, comFuros(redondo(LARG, PROF, .5), redondo(LARG - .5, PROF - .5, .32)), T, vermelho, 0, 0, 0, null, .08, 4); laje(tampa, redondo(LARG - .54, PROF - .54, .3), T - .02, preto, 0, .02, 0, null, .06, 3);
  laje(tampa, comFuros(redondo(4.5, 6.36, .24, .42, 0), redondo(4.44, 6.3, .22, .42, 0)), .012, vao, 0, T - .005, 0, null, 0); laje(tampa, redondo(4.34, 6.2, .2, .42, 0), .06, preto, 0, T - .02, 0, null, .03, 3); letreiro(tampa, "Wii", .62, "#8f9299", 2, T + .042, 2.6, { peso: 700 }); letreiro(tampa, "mini", .28, VERMELHO, 2.02, T + .042, 2.98, { peso: 700 });
  [[1.1, "POWER"], [2.1, "RESET"]].forEach(([z, l], i) => { laje(tampa, redondo(.62, .5, .14), .07, i ? plastico("#2a2b31", .42) : vermelho, 0, 0, 0, null, .03, 3).position.set(-2.3, T - .02, z); letreiro(tampa, l, .12, "#9a9da5", -2.3, T + .004, z + .4, { peso: 700, espaco: 1 }); }); caixa(tampa, .14, .04, .14, luz("#ff3b26", 1.6), -2.3, T - .005, .62, null, .03);
  caixa(tampa, .5, .03, 1.1, vao, -2.3, T - .02, -1.2, null, .01); caixa(tampa, .42, .12, .5, plastico("#33343b", .42), -2.3, T - .03, -1.44, null, .04); letreiro(tampa, "ABRIR", .12, "#9a9da5", -2.3, T + .004, -.48, { peso: 700, espaco: 1 }); respiro(tampa, 14, 2, .2, 0, .34, -F - .002, { r: .07 });

  return { saida: [.65, .6, -F], piso: [LARG - .2, PROF - .2], largo: 12.4, alto: 6.6, abre: 6.4, centro: .8, sobe: 2.1 };
}

const [, , pontos, bluetooth, sensor] = original.defeitos;

export default {
  comodo,
  controle: (k, g) => CONTROLES.wii(comCores(k, { "#f1efe8": VERMELHO, "#e9e7df": "#a5131f", "#c3c6ca": "#1d1d21", "#dcdad2": "#1b1b1f", "#d9dadc": "#1b1b1f", "#5a5d63": "#1d0507" }), g),
  montar,
  cena: original.cena,
  sobre: "É o último Wii, de 2012: pequeno, barato e vermelho. Para custar menos, perdeu a internet, a entrada de cartão, os jogos do GameCube e até a imagem melhor. O disco entra por cima, em uma tampa que abre com a mão.",
  ficha: [["Lançamento", "2012, no Canadá"], ...original.ficha.slice(1, 3), ["Jogo", "Só discos do Wii"], ["Mudou", "Menor e mais simples: sem internet, sem cartão SD e com uma só entrada USB"]],
  dentro: ["De cima para baixo: a tampa, o disco, o leitor aberto, o dissipador com a ventoinha, a placa-mãe e a base vermelha.", "Os chips são os mesmos do primeiro Wii. O que sumiu foi o leitor que puxava o disco sozinho, a parte mais cara, e também a mais fácil de quebrar."],
  defeitos: [
    { titulo: "O disco não é lido", nome: "Lente do leitor", falha: "Com pó", peca: "lente", tela: "aviso", aviso: ["NÃO FOI POSSÍVEL", "LER O DISCO"],
      texto: "Aqui a lente fica à vista toda vez que a tampa abre, e o pó cai direto nela. O disco gira, faz barulho e o jogo não começa.",
      conserto: "É o mais fácil de limpar de todos os Wii: abra a tampa e passe um cotonete com álcool isopropílico na lente, sem apertar." },
    { titulo: "O jogo não começa com a tampa fechada", nome: "Alavanquinha da tampa", falha: "Gasta ou quebrada", peca: "trava", tela: "aviso", aviso: ["FECHE A TAMPA"],
      texto: "Ela fica embaixo da tampa e avisa o console que está tudo fechado. Se gasta ou quebra, ele acha que a tampa está aberta e não gira o disco.",
      conserto: "Aperte a tampa com o dedo. Se o disco girar, o problema é este. A tampa inteira, já com a trava de abrir, é vendida como peça." },
    { titulo: "A imagem sai borrada", nome: "Saída de vídeo", falha: "Só tem a mais simples", peca: "video", tela: "tremendo",
      texto: "Ele não aceita o cabo componente, que deixa o Wii comum mais nítido. Na TV grande, a imagem do cabo amarelo fica embaçada.",
      conserto: "Não é defeito, foi economia. Use um cabo novo e curto, e ligue a TV no modo de jogo." },
    pontos, bluetooth, sensor,
  ],
};
