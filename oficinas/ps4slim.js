// PlayStation 4 Slim, deitado, por dentro e por fora.
import { redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica } from "../pecas-modernas.js";
import comodo from "../comodos/ps4.js";

const LARG = 10, PROF = 10.9, F = PROF / 2, XL = -1.9, R = .42; // XL: centro do leitor

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, disco, leitorOtico, placa, parafusos, plastico, liso, metal, luz, gCaixa, gTubo, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, hd, fonte, hdmi, usb, rede, forca, plano, borracha } = modernas(kit);
  const fosco = plastico("#232328", .56, .14), escuro = plastico("#121215", .6), piano = liso("#0b0b0f", .1), vao = liso("#040405", .95), chapa = metal("#b9bec5", .34);

  // Base arredondada
  const base = camada(0, -2.5, { nome: "Base" });
  laje(base, redondo(LARG, PROF, R), .14, fosco, 0, .06, 0, null, .05, 4); laje(base, comFuros(redondo(LARG, PROF, R), redondo(LARG - .3, PROF - .3, .3)), .5, fosco, 0, .1, 0, null, .03, 2); laje(base, redondo(LARG - .8, PROF - .8, .2), .04, chapa, 0, .2, 0, null, .01);
  repetir(base, gTubo(.3, .1), borracha("#101012"), [[-4, -4.4], [4, -4.4], [-4, 4.4], [4, 4.4]].map(([x, z]) => [x, -.02, z]));

  const frio = camada(.24, -.9, { nome: "Ventoinha e dissipador" }), V = "ventoinha", xv = 2.5, zv = .5;
  laje(frio, comFuros(redondo(9.2, 8.2, .3, 0, -.6), circulo(.95, xv, zv)), .05, chapa, 0, 0, 0, null, .012); laje(frio, comFuros(circulo(1.86, xv, zv), circulo(1.74, xv, zv)), .4, escuro, 0, .04, 0, null, .03);
  ventoinha(frio, 1.66, .38, xv, .05, zv, { peca: V, quadro: false, radial: true, cor: "#1f2025", corPas: "#2f3138" }); aletas(frio, 3.6, .4, 2.2, 1.4, .04, -3.2, 28, metal("#c9cdd3", .3), V); caixa(frio, 1.8, .18, 1.8, cobre(), -.9, .26, .4, V, .05);
  [-.4, .1].forEach((x) => tuboDeCalor(frio, [[-.9 + x, .26, 1.1], [-.9 + x, .26, 0], [-.5 + x, .26, -1.4], [.3 + x, .26, -3], [2.6 + x, .26, -3.2 + x * .3]], .12, V)); parafusos(frio, [[-4.3, -4.3], [4.3, -4.3], [-4.3, 3.1], [4.3, 3.1]], .05);

  // Placa-mãe, virada para cima para mostrar os chips
  const nivel = camada(.62, .7, { nome: "Placa-mãe" }), p = placa(nivel, 9.2, 7.4, 0, -1.2, { semente: 2016, verde: "#15484f", claro: "#267180" });
  nucleo(nivel, p, "APU", "16 nm", 1.9, .3, -.9, null, { parte: .58 }); memoria(nivel, p, [[-1.3, -1.7], [-1.3, -.7], [-1.3, .3], [1.9, -1.7], [1.9, -.7], [1.9, .3], [-.3, .9, Math.PI / 2], [.9, .9, Math.PI / 2]], { nome: "GDDR5", codigo: "1 GB" });
  p.chip("PONTE SUL", "CXD90042GG", 1.1, 1.1, -3.2, -1, null, 4); p.chip("SYSCON", "", .8, .8, 3.5, .8, null, 4); p.chip("HDMI", "", .55, .55, -1.2, -3.6, null, 4); regulagem(nivel, p, [[3.4, -2.6], [4, -2.6], [3.4, -1.2], [4, -1.2]]);
  const b = "bateria"; tubo(nivel, .46, .1, plastico("#1c1c20", .5), -3.3, .07, .9, b); tubo(nivel, .37, .08, metal("#d6dade", .16), -3.3, .15, .9, b, .37, .03); caixa(nivel, .15, .02, .96, metal("#e4e7ea", .2), -3.3, .235, .9, b, .008); p.usar(-3.3, .9, 1.1, 1.1);
  hdmi(nivel, -1.2, .08, -4.75, { peca: "hdmi" }); caixa(nivel, .7, .05, .5, metal("#cfd3d9", .3), -1.2, .07, -4.48, "hdmi", .01); rede(nivel, .4, .07, -4.7); caixa(nivel, .5, .26, .26, plastico("#26272c", .5), -.4, .07, -4.72, null, .04); p.usar(-.4, -4.4, 3, .9); miudezas(nivel, p, 150);

  // Fonte, disco rígido e leitor
  const andar = camada(.74, 2.8, { nome: "Fonte, disco rígido e leitor" });
  fonte(andar, 4.4, .6, 3.8, 2.4, 0, -2.9, { linhas: ["FONTE", "100-240V  50/60Hz", "12V  13,2A"] }); forca(andar, 3.6, .06, -4.86, { peca: "fonte" });
  caixa(andar, 2.8, .05, 4, chapa, 3.2, .05, 2.1, "hd", .02); hd(andar, 3.2, .1, 2.1, { giro: Math.PI / 2, tamanho: "500 GB", nome: "DISCO RÍGIDO" });
  laje(andar, comFuros(redondo(5.3, 6.4, .14, XL, 1.7), redondo(4.1, 3.6, .2, XL + .1, 1.3)), .58, chapa, 0, 0, 0, null, .03); caixa(andar, 4.2, .04, 3.7, escuro, XL + .1, .03, 1.3, null, .01); tubo(andar, .5, .18, metal("#c9cdd3", .2), XL - 1.05, .3, 1.3); tubo(andar, .16, .14, metal("#eef0f3", .1), XL - 1.05, .46, 1.3); leitorOtico(andar, XL - .05, .06, 1.3, 2.2, null, "lente");
  plano(andar, 1.9, .7, etiquetaTecnica(480, 180, ["LEITOR DE BLU-RAY", "CLASS 1 LASER PRODUCT"], { barras: false }), XL + 1.2, .586, 4.1);
  // Moeda presa: quem tem criança em casa conhece
  const moeda = tubo(andar, .42, .05, metal("#d9b25a", .25), XL + 1.1, .3, 5.02, "moeda", .42, .015); moeda.rotation.set(1.05, 0, .35); caixa(andar, 4.9, .12, .06, plastico("#3a3b41", .5), XL, .22, 4.91, "moeda", .015);

  const cd = camada(1.2, 4.1, { frente: 3.3, nome: "Disco Blu-ray" }); disco(cd, 2.26, rotuloDisco("neve", 2.4, "GOD OF WAR", "BLU-RAY", "#0f1c2ce0", "#ffffff"), XL, 0, 1.7);

  // Tampa, com o vão no meio da altura onde ficam a fenda do disco e as entradas USB
  const tampa = camada(.62, 6.6, { nome: "Tampa" });
  laje(tampa, comFuros(redondo(LARG - .26, PROF - .26, .32), redondo(LARG - .5, PROF - .5, .26)), .24, piano, 0, -.02, 0, null, .01); laje(tampa, comFuros(redondo(LARG, PROF, R), redondo(LARG - .3, PROF - .3, .3)), .5, fosco, 0, .2, 0, null, .03, 2); laje(tampa, redondo(LARG, PROF, R), .22, fosco, 0, .64, 0, null, .08, 5);
  caixa(tampa, 5, .08, .06, vao, XL, .04, F - .14, null, .015); [-4.62, 3.4].forEach((x) => usb(tampa, x + .1, -.02, F - .17, { w: .42 })); caixa(tampa, .9, .06, .05, luz("#dfe6f2", .7), 1.5, .05, F - .12, null, .015);
  letreiro(tampa, "SONY", .26, "#9da1aa", -4.05, .5, F + .003, { de: "frente", peso: 700, espaco: 4 }); letreiro(tampa, "PS4", .3, "#9da1aa", 4.2, .5, F + .003, { de: "frente", peso: 700, italico: true });
  letreiro(tampa, "PS4", 1.3, "#0c0c10", 0, .864, .2, { peso: 700, italico: true, espaco: 6 }); repetir(tampa, gCaixa(.05, .16, .16, .02), vao, [-1, 1].flatMap((l) => Array.from({ length: 26 }, (_, i) => [l * (LARG / 2 - .1), .02, -4.2 + i * .3])));

  return { saida: [-1.2, .8, -F + .4], piso: [LARG, PROF], largo: 16, alto: 5.4, abre: 11.4, centro: .7, sobe: 2.3 };
}

export default {
  comodo,
  montar,
  cena: "neve",
  sobre: "Em 2016 o PlayStation 4 ficou mais fino, arredondado e silencioso. A barra de luz saiu da tampa, e o botão voltou a ser de apertar.",
  ficha: [["Lançamento", "2016"], ["Processador", "AMD Jaguar, 8 núcleos de 1,6 GHz"], ["Memória", "8 GB"], ["Jogo", "Blu-ray de até 50 GB"], ["Mudou", "Um quarto mais fino e com Wi-Fi mais rápido. Perdeu a saída de áudio óptica"]],
  dentro: [
    "De cima para baixo: a tampa, o disco, o andar da fonte, do disco rígido e do leitor, a placa, a ventoinha com o dissipador e a base.",
    "O chip principal é o mesmo do modelo de 2013, só que fabricado menor. Ele gasta bem menos energia, e por isso a fonte e a ventoinha também encolheram.",
  ],
  defeitos: [
    { titulo: "A luz azul acende e ele não liga", nome: "Fonte de energia", falha: "Fraca ou queimada", peca: "fonte", tela: "apagado",
      texto: "Uma luz azul parada, sem virar branca, costuma apontar para a fonte. Ela até acende o console, mas não dá conta de ligar o resto.",
      conserto: "Teste outra tomada, sem filtro de linha. Na troca, a fonte nova precisa ter o mesmo código da etiqueta, porque existem várias parecidas." },
    { titulo: "O disco não entra ou não sai", nome: "Fenda do disco", falha: "Tem algo preso lá dentro", peca: "moeda", tela: "aviso", aviso: ["DISCO PRESO"],
      texto: "A fenda é do tamanho certo para moedas, cartões e figurinhas. Quem conserta esse modelo acha de tudo dentro do leitor.",
      conserto: "Não enfie faca nem pinça na fenda. A tampa de cima sai sem parafusos, só com um puxão nos cantos, e o leitor aparece logo embaixo." },
    { titulo: "A TV fica sem sinal", nome: "Entrada HDMI", falha: "Pinos tortos", peca: "hdmi", tela: "semsinal",
      texto: "Um puxão no cabo, ou o cabo encaixado torto, amassa os pinos lá dentro. O console liga normal, com a luz branca, mas a TV não mostra nada.",
      conserto: "Olhe a entrada com uma lanterna: os pinos devem estar retos. Se houver pino torto, a peça precisa ser trocada por quem sabe soldar." },
    { titulo: "Nenhum jogo abre sem internet", nome: "Bateria do relógio", falha: "Acabou", peca: "bateria", tela: "aviso", aviso: ["ERRO AO ABRIR", "O JOGO"],
      texto: "O console confere a data antes de abrir um jogo. Com a bateria descarregada e sem internet, ele perde a hora certa e recusava qualquer jogo, até os de disco.",
      conserto: "Atualize o sistema: desde 2021 a Sony corrigiu isso. A bateria é uma CR2032 comum, mas para chegar nela é preciso abrir o console." },
    { titulo: "Os jogos demoram muito para abrir", nome: "Disco rígido", falha: "Lento ou com falhas", peca: "hd", tela: "parado",
      texto: "O disco rígido gira milhares de vezes por minuto e gasta com os anos. Primeiro tudo fica lento, depois os jogos travam sempre no mesmo lugar.",
      conserto: "Guarde seus jogos salvos em um pen drive. O disco sai por trás com um parafuso, e um SSD no lugar deixa o console mais rápido que novo." },
    { titulo: "Avisa que está quente demais", nome: "Ventoinha e dissipador", falha: "Cheios de poeira", peca: "ventoinha", tela: "aviso", aviso: ["O CONSOLE ESTÁ", "QUENTE DEMAIS"],
      texto: "Os rasgos de ar são finos e ficam escondidos no vão do meio. A poeira tampa a passagem, e o calor fica preso lá dentro.",
      conserto: "Aspire os lados com o console desligado e deixe espaço em volta dele. Depois de alguns anos, troque a pasta térmica." },
  ],
};
