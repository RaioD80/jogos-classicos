// Xbox One (primeiro modelo), deitado, por dentro e por fora.
import { redondo, circulo, comFuros, rotuloDisco, textura } from "../pecas.js";
import { modernas, etiquetaTecnica, abertura } from "../pecas-modernas.js";
import comodo from "../comodos/xone.js";

const LARG = 12.57, PROF = 10.34, ALTO = 2.98, F = PROF / 2, B = .72; // B: altura da base

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, perfil, letreiro, impresso, disco, leitorOtico, placa, parafusos, plastico, liso, metal, prateado, luz, borracha, gCaixa, gTubo, frontal, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, hd, hdmi, usb, rede, forca, respiro, plano } = modernas(kit);
  const fosco = plastico("#1b1b1e", .55, .1), piano = liso("#0a0a0d", .07), vao = liso("#040405", .95), chapa = metal("#b7bcc3", .34), escuro = plastico("#141417", .6);

  const base = camada(0, -2.6, { nome: "Base" });
  laje(base, redondo(LARG - .3, PROF - .3, .16), .1, fosco, 0, .1, 0, null, .03); [-1, 1].forEach((l) => { caixa(base, .16, B - .1, PROF - .3, fosco, l * (LARG / 2 - .23), .1, 0, null, .03); caixa(base, LARG - .3, B - .1, .16, fosco, 0, .1, l * (F - .23), null, .03); });
  repetir(base, gTubo(.42, .1), borracha("#101012"), [[-5.2, -4.2], [5.2, -4.2], [-5.2, 4.2], [5.2, 4.2]].map(([x, z]) => [x, 0, z])); laje(base, redondo(LARG - .8, PROF - .8, .2), .04, chapa, 0, .2, 0, null, .01);
  repetir(base, gCaixa(1.5, .02, .1, .008), vao, Array.from({ length: 33 }, (_, i) => [-3.4 + (i % 3) * 1.7, .242, -3 + Math.floor(i / 3) * .5]));

  // Placa-mãe, com o chip principal à esquerda, embaixo da ventoinha
  const nivel = camada(.36, -.7, { nome: "Placa-mãe" }), p = placa(nivel, 11.2, 8.6, 0, -.55, { semente: 1540, verde: "#1c5a3c", claro: "#358a5c" });
  nucleo(nivel, p, "APU", "8 NÚCLEOS + VÍDEO", 2.3, -2.7, -.4, "apu", { parte: .58 });
  memoria(nivel, p, [[-4.75, -1.9], [-4.75, -.9], [-4.75, .1], [-4.75, 1.1], [-3.9, 1.75, Math.PI / 2], [-2.7, 1.75, Math.PI / 2], [-1.5, 1.75, Math.PI / 2], [-.55, -1.9], [-.55, -.9], [-.55, .1], [-.55, 1.1]], { nome: "DDR3", codigo: "512 MB", w: .62, d: .82 });
  p.chip("PONTE SUL", "X861949", 1.3, 1.3, 2, .5, null, 4); p.chip("NAND", "8 GB", .9, .7, 3.9, .7, null, 2); p.chip("HDMI", "", .6, .6, -1.5, -3.5, null, 4); regulagem(nivel, p, [[-4.3, -3.3], [-3.5, -3.3], [-2.7, -3.3]]);
  const z = -4.98; hdmi(nivel, -1.5, .08, z, { peca: "hdmi" }); caixa(nivel, .7, .05, .5, metal("#cfd3d9", .3), -1.5, .07, z + .28, "hdmi", .01); hdmi(nivel, .5, .08, z); rede(nivel, 3.9, .07, z); [1.6, 2.4].forEach((x) => usb(nivel, x, .07, z, { cor: "#3f74e6" }));
  const E = "energia"; caixa(nivel, 1.15, .66, .8, plastico("#1b1c20", .5), -4.55, .07, z + .2, E, .05); repetir(nivel, gTubo(.075, .5, .075, .02), metal("#d9b25a", .25), Array.from({ length: 8 }, (_, i) => [-4.9 + (i % 4) * .235, .28 + Math.floor(i / 4) * .26, z - .44, 0, Math.PI / 2]), E);
  p.usar(-4.5, -4.6, 1.6, .8); p.usar(.6, -4.6, 7.6, .8); miudezas(nivel, p, 190);

  // Ventoinha em cima do dissipador
  const frio = camada(.62, 1.1, { nome: "Ventoinha e dissipador" }), V = "ventoinha", xv = -2.7, zv = -.4;
  caixa(frio, 2.1, .16, 2.1, cobre(), xv, 0, zv, V, .04); aletas(frio, 4.7, .62, 4.7, xv, .16, zv, 30, metal("#c5cad1", .32), V); [-.8, 0, .8].forEach((d) => tuboDeCalor(frio, [[xv + d, .1, zv - 1], [xv + d, .12, zv + 1], [xv + d * 1.5, .3, zv + 2.2], [xv + d * 1.9, .5, zv + 2.5]], .13, V));
  ventoinha(frio, 2.25, .86, xv, .8, zv, { peca: V, cor: "#202126", corPas: "#303238", pas: 9, marca: "112 MM" });

  // Leitor e disco rígido
  const XL = 2.95, andar = camada(1.02, 2.7, { nome: "Leitor e disco rígido" });
  hd(andar, 2.4, 0, -2.9, { nome: "DISCO RÍGIDO", tamanho: "500 GB" }); [-1, 1].forEach((l) => caixa(andar, .12, .5, 2.7, plastico("#26272c", .55), 2.4 + l * 2.02, 0, -2.9, "hd", .03));
  laje(andar, comFuros(redondo(5.6, 5.3, .14, XL, 1.45), redondo(4.4, 3.6, .2, XL, 1.5)), .82, chapa, 0, 0, 0, null, .03); caixa(andar, 4.5, .04, 3.7, escuro, XL, .06, 1.5, null, .01); tubo(andar, .5, .22, metal("#c9cdd3", .2), XL - 1.05, .42, 1.5); tubo(andar, .16, .16, metal("#eef0f3", .1), XL - 1.05, .62, 1.5); leitorOtico(andar, XL - .05, .16, 1.5, 2.2, null, "lente");
  tubo(andar, .2, 5, plastico("#3b3e46", .85), XL + 2.5, .5, 4.46, "roletes", .2, .05).rotation.z = Math.PI / 2; [-2.6, 2.6].forEach((x) => caixa(andar, .14, .5, .8, plastico("#e9e6dd", .4), XL + x, .2, 4.4, "roletes", .03)); tubo(andar, .26, .16, plastico("#e9e6dd", .4), XL + 2.84, .5, 4.46, "roletes", .26, .03).rotation.z = Math.PI / 2; plano(andar, 1.9, .6, etiquetaTecnica(480, 180, ["LEITOR DE BLU-RAY", "CLASS 1 LASER PRODUCT"], { barras: false }), XL + 1.4, .826, 3.7);
  const cd = camada(1.72, 3.9, { frente: 3.2, nome: "Disco Blu-ray" }); disco(cd, 2.26, rotuloDisco("mar", 2.6, "SEA OF THIEVES", "BLU-RAY", "#0b2f3ae0", "#ffe9b0"), XL, 0, 1.75);

  // Tampa: metade fosca com ripas (a grade) e metade brilhante
  const tampa = camada(B, 7, { nome: "Tampa" }), H = ALTO - B, meio = LARG / 4;
  laje(tampa, comFuros(redondo(LARG, PROF - .2, .12), redondo(LARG - .3, PROF - .5, .1)), H - .1, fosco, 0, 0, 0, null, .04); laje(tampa, redondo(LARG / 2 - .01, PROF - .2, .1, meio), .16, piano, 0, H - .16, 0, null, .035);
  laje(tampa, redondo(LARG / 2 - .1, PROF - .3, .08, -meio), .06, vao, 0, H - .22, 0, null, .01); repetir(tampa, gCaixa(LARG / 2 - .06, .12, .145, .03), fosco, Array.from({ length: 44 }, (_, i) => [-meio, H - .14, -F + .3 + i * .2265]));
  // Laterais com ripas
  [-1, 1].forEach((l) => repetir(tampa, gCaixa(.05, .07, PROF - .8, .015), vao, Array.from({ length: 9 }, (_, i) => [l * (LARG / 2), .25 + i * .19, 0])));
  // Frente preta e brilhante: fenda do disco, faixa prateada e a marca acesa
  const f = F + .02; frontal(tampa, comFuros(abertura(LARG - .02, H - .02, 0, 0, .06), abertura(4.95, .15, -2.9, .5, .07)), .22, piano, 0, H / 2, f - .22, null, .03); caixa(tampa, 5.1, .3, .06, vao, -2.9, H / 2 + .35, f - .17); caixa(tampa, 5.3, .035, .04, prateado("#a9adb5"), -2.9, H / 2 + .36, f - .025, null, .01);
  impresso(tampa, textura(128, 128, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.globalCompositeOperation = "destination-out"; g.lineWidth = 11; g.strokeStyle = "#000"; g.beginPath(); g.moveTo(22, 14); g.quadraticCurveTo(74, 44, 104, 116); g.moveTo(106, 14); g.quadraticCurveTo(54, 44, 24, 116); g.stroke(); }), .62, .62, "#f4f7ff", 4.9, H / 2 + .1, f + .004, { de: "frente" });
  letreiro(tampa, "XBOX ONE", .15, "#a9aeb8", 2.3, H / 2 - .72, f + .004, { de: "frente", peso: 600, espaco: 2 }); respiro(tampa, 42, 5, .24, 0, H / 2 - .1, -F + .1, { de: "tras", r: .07 });

  return { saida: [-1.5, .5, -F - .16], piso: [LARG, PROF], largo: 18.2, alto: 6.2, abre: 12.4, centro: .9, sobe: 2.2 };
}

export default {
  comodo,
  montar,
  cena: "mar",
  sobre: "Lançado em 2013, era grande de propósito: sobrava espaço para uma ventoinha enorme e silenciosa. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2013"], ["Processador", "AMD Jaguar, 8 núcleos de 1,75 GHz"], ["Memória", "8 GB"], ["Jogo", "Blu-ray de até 50 GB"], ["Vendidos", "Número não divulgado; a estimativa é de 58 milhões"]],
  dentro: [
    "De cima para baixo: a tampa com a grade, o disco, o leitor ao lado do disco rígido, a ventoinha em cima do dissipador, a placa e a base.",
    "Processador e vídeo ficam no mesmo chip, embaixo da ventoinha. A fonte não está aqui dentro: neste modelo ela é um tijolo do lado de fora, ligado por um cabo.",
  ],
  defeitos: [
    { titulo: "A TV diz que não há sinal", nome: "Saída HDMI", falha: "Pinos tortos", peca: "hdmi", tela: "semsinal",
      texto: "O console liga e faz o som, mas a imagem não chega. A saída fica atrás e sofre quando alguém puxa o aparelho com o cabo encaixado.",
      conserto: "Confira se o cabo está em HDMI OUT, e não em HDMI IN: as duas entradas são iguais. Se estiver certo, a saída pode precisar ser trocada na placa." },
    { titulo: "Não liga", nome: "Entrada da fonte externa", falha: "Sem energia", peca: "energia", tela: "apagado",
      texto: "Neste modelo a fonte é um tijolo separado, com uma luz própria. Se ela esquenta demais ou leva um pico de energia, o console não recebe força.",
      conserto: "Tire a fonte da tomada, espere dez segundos e ligue de novo, direto na parede. Se a luz dela continuar apagada, a fonte precisa ser trocada." },
    { titulo: "O disco não é lido", nome: "Lente do leitor", falha: "Suja ou gasta", peca: "lente", tela: "aviso", aviso: ["INSIRA UM", "DISCO"],
      texto: "O disco entra, gira e o console continua pedindo um disco. A lente fica fraca com o tempo ou coberta de poeira.",
      conserto: "Limpe o disco e teste outro. Se nenhum funcionar, a lente precisa de limpeza. A placa do leitor é casada com o console e não pode ser trocada por outra." },
    { titulo: "O disco fica preso", nome: "Roletes do leitor", falha: "Gastos", peca: "roletes", tela: "aviso", aviso: ["RETIRE O", "DISCO"],
      texto: "São os roletes de borracha que puxam o disco para dentro. Lisos ou tortos, eles rodam sem força e o disco não entra nem sai.",
      conserto: "Tire da tomada e empurre um clipe de papel aberto no furinho da lateral esquerda, entre as ripas. O disco sai um pouco e você termina de puxar com a mão." },
    { titulo: "Desliga no meio do jogo", nome: "Ventoinha e dissipador", falha: "Ar bloqueado", peca: "ventoinha", tela: "aviso", aviso: ["VENTILACAO", "INSUFICIENTE"],
      texto: "O ar sai pela grade de cima. Com poeira nas lâminas, ou com alguma coisa em cima do console, o calor volta e ele se desliga para se proteger.",
      conserto: "Deixe a parte de cima livre e longe de paredes. Aspire a grade e, se não bastar, peça uma limpeza com pasta térmica nova." },
    { titulo: "A tela inicial não carrega", nome: "Disco rígido", falha: "Falhando", peca: "hd", tela: "parado",
      texto: "O sistema mora no disco rígido. Quando ele falha, o console fica parado na abertura, demora muito nos menus ou apaga jogos instalados.",
      conserto: "Tente restaurar o sistema pelo menu de recuperação. Se não resolver, troque o disco: ele precisa ser preparado no computador antes." },
  ],
};
