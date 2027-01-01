// PlayStation 2 Slim, deitado, com a tampa do disco em cima e a fonte do lado de fora.
import { redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import comodo from "../comodos/ps2.js";

const LARG = 8.6, PROF = 5.7, ALTO = 1.06, XL = 1.15, ZL = -.2, F = PROF / 2; // XL e ZL: centro do disco

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, perfil, letreiro, tomada, disco, leitorOtico, placa, parafusos, plastico, liso, metal, luz, gCaixa, gTubo, borracha, frontal, botao, nucleo, memoria, miudezas, regulagem, aletas, ventoinha, rede, avMultipla, usb, fonteDeFora, respiro } = modernas(kit);
  const preto = plastico("#232329", .44, .13), fosco = plastico("#151518", .6), grafite = plastico("#2c2c33", .45), vao = liso("#050506", .95), chapa = metal("#b9bec5", .34), CLARO = "#b9bcc6";

  // A fonte saiu de dentro: fica na mesa, no meio do cabo
  const fora = camada(0, 0, { solta: true, nome: "Fonte de fora" });
  fonteDeFora(fora, -6.7, 3.6, .5, { linhas: ["FONTE", "100-240V  50/60Hz", "8,5V  5,65A"], cabo: [[-7.8, .6, 1.4], [-8, .16, .2], [-7, .1, -2.4], [-5.2, .1, -4.4], [-3.6, .3, -4.3], [-3.5, .44, -3.1]], parede: [[-5.6, .6, 5.6], [-5.2, .14, 6.8], [-7.6, .1, 8.6], [-13, .1, 8.8], [-17, .1, 5]] });

  // Base
  const base = camada(0, -2.3, { nome: "Base" });
  laje(base, redondo(LARG, PROF, .16), .12, preto, 0, .06, 0, null, .04, 3); laje(base, comFuros(redondo(LARG, PROF, .16), redondo(LARG - .26, PROF - .26, .1)), .36, preto, 0, .1, 0, null, .02);
  repetir(base, gTubo(.22, .08), borracha("#101012"), [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (LARG / 2 - .6), 0, b * (F - .5)])); repetir(base, gTubo(.13, .3, .16), preto, [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1]].map(([a, b]) => [a * (LARG / 2 - .35), .14, b * (F - .32)]));

  // Placa única, com processador e vídeo no mesmo chip
  const nivel = camada(.24, -.9, { nome: "Placa-mãe" }), p = placa(nivel, 8.2, 5.2, 0, 0, { semente: 704, verde: "#1a5748", claro: "#2a7d69" });
  nucleo(nivel, p, "EE + GS", "CXD9797GP", 1.35, -.2, .1, null, { parte: .62 }); p.chip("RDRAM", "16 MB", 1.2, .5, -.95, 1.5); p.chip("RDRAM", "16 MB", 1.2, .5, .55, 1.5);
  p.chip("IOP", "CPU DO PS1", 1, 1, 1.9, .3, null, 4); p.chip("SPU2", "SOM", .86, .86, 3.1, .1, null, 4); p.chip("REDE", "", .62, .62, 3, -1.5, null, 4); p.chip("BIOS", "", .9, .44, 2.1, 1.45); p.chip("LEITOR", "", .7, .7, 1.1, -1.3, null, 4);
  const b = "bateria"; tubo(nivel, .46, .1, plastico("#1c1c20", .5), 3.4, .07, 1.75, b); tubo(nivel, .37, .08, metal("#d6dade", .16), 3.4, .15, 1.75, b, .37, .03); caixa(nivel, .15, .02, .96, metal("#e4e7ea", .2), 3.4, .235, 1.75, b, .008); letreiro(nivel, "+", .36, "#8b9099", 3.24, .238, 1.75).userData.peca = b; p.usar(3.4, 1.75, 1.1, 1.1);
  regulagem(nivel, p, [[-1.5, -2], [-.9, -2]]); p.usar(-2.9, -.4, 2.3, 3.6);
  avMultipla(nivel, .7, .07, -2.55, { w: 1 }); rede(nivel, 2.6, .05, -2.56); caixa(nivel, .4, .34, .3, plastico("#17171a", .5), -3.5, .07, -2.5, null, .05); caixa(nivel, .42, .34, .24, plastico("#17171a", .5), 1.8, .07, -2.54, null, .03); caixa(nivel, .22, .12, .05, liso("#6a2230", .3), 1.8, .18, -2.66, null, .02); p.usar(.9, -2.5, 4.2, .6); p.usar(-3.5, -2.5, .8, .6);
  // Entradas dos controles e dos cartões, uma em cima da outra
  caixa(nivel, 3.7, .62, .74, plastico("#17171b", .5), -2.2, .07, 2.2, null, .04); p.usar(-2.2, 2.2, 3.9, 1); [.45, 1].forEach((x) => usb(nivel, x, .1, 2.6, { w: .44 })); p.usar(.72, 2.5, 1.2, .5); miudezas(nivel, p, 110);

  // Ventoinha de lado e a chapa que espalha o calor
  const frio = camada(.4, .5, { nome: "Ventoinha e dissipador" }), V = "ventoinha";
  laje(frio, comFuros(redondo(3.9, 3.7, .2, -2.1, -.4), circulo(.86, -2.95, -1.1)), .05, chapa, 0, 0, 0, null, .012); ventoinha(frio, .92, .36, -2.95, .02, -1.1, { peca: V, quadro: false, radial: true, cor: "#1b1b1f", corPas: "#2c2c33" }); laje(frio, comFuros(circulo(1.06, -2.95, -1.1), circulo(.97, -2.95, -1.1)), .36, fosco, 0, .03, 0, V, .02);
  aletas(frio, 1.7, .3, 1, -1.15, .03, .1, 13, metal("#c9cdd3", .3), V); aletas(frio, 1.5, .3, .62, -2.95, .03, -2.35, 14, metal("#c9cdd3", .3), V); parafusos(frio, [[-3.8, 1.2], [-.4, 1.2], [-.4, -2]], .05);

  // Leitor preso em uma chapa: o disco gira direto em cima dele
  const andar = camada(.5, 2, { nome: "Leitor de DVD" }), LX = XL + 1.25;
  laje(andar, comFuros(redondo(5, 4.7, .3, XL, ZL), redondo(2.16, 1.9, .16, LX + .05, ZL)), .06, chapa, 0, 0, 0, null, .014); laje(andar, comFuros(redondo(5, 4.7, .3, XL, ZL), redondo(4.8, 4.5, .22, XL, ZL)), .16, chapa, 0, -.1, 0, null, .01); parafusos(andar, [[XL - 2.2, ZL - 2.05], [XL + 2.2, ZL - 2.05], [XL - 2.2, ZL + 2.05], [XL + 2.2, ZL + 2.05]], .06);
  tubo(andar, .42, .1, metal("#c9cdd3", .2), XL, .05, ZL); tubo(andar, .32, .14, plastico("#1b1b1f", .4), XL, .08, ZL); tubo(andar, .14, .16, metal("#eef0f3", .1), XL, .2, ZL); leitorOtico(andar, LX, -.22, ZL, 1.35, null, "lente");
  // Cabo chato da lente: quando solta, faz uma barriga e encosta no disco
  const fita = plastico("#e4dcc6", .4, .03), onda = (n, sobe) => { const cima = Array.from({ length: n + 1 }, (_, i) => [i / n * 1.5, .03 + Math.sin(i / n * Math.PI) ** 2 * sobe]); return [...cima, ...cima.map(([z, y]) => [z, y - .02]).reverse()]; };
  perfil(andar, onda(12, .2), .72, fita, LX - .15, .07, ZL + .72, "fita", .003); caixa(andar, .72, .02, .9, fita, LX - .15, .08, ZL + 2, "fita", .004); caixa(andar, .8, .07, .16, plastico("#1a1b1e", .5), LX - .15, .07, ZL + 2.42, "fita", .01);
  // Chavinha que sente a tampa fechada
  const T = "tampa"; caixa(andar, .5, .2, .24, plastico("#1c1d21", .5), XL - 2.25, .06, ZL - 1.2, T, .02); caixa(andar, .12, .18, .12, plastico("#e6e3da", .4), XL - 2.25, .24, ZL - 1.2, T, .03); [-.16, .16].forEach((x) => caixa(andar, .04, .12, .04, metal("#e4e7ea", .2), XL - 2.25 + x, -.04, ZL - 1.2, T, .005));

  const cd = camada(.82, 3.9, { nome: "Disco" }); disco(cd, 2.23, rotuloDisco("praia", 2.4, "SAN ANDREAS", "DVD", "#14101ce0", "#ffffff"), XL, 0, ZL);

  // Tampa de cima, com a porta do disco, o corte dela e as entradas da frente
  const tampa = camada(.44, 5.9, { nome: "Tampa" }), y = ALTO - .44;
  laje(tampa, comFuros(redondo(LARG, PROF, .16), redondo(LARG - .3, PROF - .3, .1)), y - .06, preto, 0, 0, 0, null, .03, 3); laje(tampa, redondo(LARG, PROF, .16), .16, preto, 0, y - .16, 0, null, .05, 4);
  laje(tampa, comFuros(redondo(5.5, 5.2, .42, XL + .25, -.05), redondo(5.42, 5.12, .39, XL + .25, -.05)), .012, vao, 0, y - .006, 0, null, 0); laje(tampa, redondo(5.38, 5.08, .38, XL + .25, -.05), .035, preto, 0, y - .012, 0, null, .014, 2);
  letreiro(tampa, "PS2", 1, "#4f7fd6", XL + .25, y + .024, .1, { peso: 800, espaco: 10 }); letreiro(tampa, "SONY", .3, CLARO, -3.05, y + .002, 2.25, { peso: 700, espaco: 4 }); repetir(tampa, gCaixa(1.7, .02, .05, .006), fosco, Array.from({ length: 13 }, (_, i) => [-3.1, y - .006, -2.3 + i * .16]));
  // Frente: cartões em cima, controles embaixo, USB e os dois botões
  caixa(tampa, LARG - .3, .03, .03, fosco, 0, .3, F - .01, null, .008);
  [-3.3, -1.45].forEach((x) => { caixa(tampa, 1.6, .2, .05, grafite, x, .36, F - .02, null, .02); caixa(tampa, 1.42, .1, .05, vao, x, .41, F - .005, null, .02); tomada(tampa, 1.56, .36, x, -.22, F - .02, [-.54, -.41, -.28, -.13, 0, .13, .28, .41, .54].map((a) => [a, 0]), { r: .13, fundo: .07 }); });
  [.45, 1].forEach((x) => { frontal(tampa, redondo(.42, .2, .03), .05, vao, x, -.02, F - .03, null, .008); caixa(tampa, .3, .05, .03, liso("#dedad0", .5), x, -.02, F + .01, null, .008); }); letreiro(tampa, "PlayStation 2", .26, CLARO, 1.3, .48, F + .004, { de: "frente", peso: 700, espaco: 1 });
  [[3.15, "#2fae6a"], [3.75, "#3f74e6"]].forEach(([x, cor]) => { botao(tampa, .19, .06, grafite, x, .02, F - .02, null, .03); caixa(tampa, .16, .05, .03, luz(cor, .9), x, .3, F, null, .008); }); respiro(tampa, 5, 2, .18, -LARG / 2 - .003, .1, -.6, { de: "lado", r: .055 });

  return { saida: [.7, .55, -F + .1], porta: [-3.3, .46, F - .1], piso: [LARG, PROF], largo: 13.8, alto: 5, abre: 9, centro: .7, sobe: 1.9 };
}

export default {
  comodo,
  montar,
  cena: "praia",
  sobre: "Em 2004 o PlayStation 2 encolheu: ficou com um quarto do volume do primeiro e já veio com a entrada de rede. A gaveta sumiu, e o disco entra por cima.",
  ficha: [["Lançamento", "2004"], ["Processador", "Emotion Engine e vídeo no mesmo chip"], ["Memória", "32 MB, mais 4 MB de vídeo"], ["Jogo", "DVD de 4,7 GB"], ["Mudou", "Sem gaveta, sem espaço para disco rígido e com a fonte do lado de fora"]],
  dentro: [
    "De cima para baixo: a tampa, o disco, a chapa com o leitor, a ventoinha, a placa e a base. A fonte fica na mesa.",
    "Processador e vídeo, que eram dois chips grandes, viraram um só. Ele esquenta menos, e por isso basta uma ventoinha bem fina.",
  ],
  defeitos: [
    { titulo: "Os discos saem riscados em círculo", nome: "Cabo chato da lente", falha: "Descolou e encosta no disco", peca: "fita", tela: "pulando",
      texto: "Uma fita colada na chapa leva o sinal da lente. Com o calor e o tempo a cola solta, a fita faz uma barriga e raspa o disco enquanto ele gira.",
      conserto: "Pare de usar até resolver. O conserto mais comum é prender a fita para baixo com uma tirinha de plástico firme, sem encostar na lente." },
    { titulo: "Aparece erro de leitura do disco", nome: "Lente do leitor", falha: "Suja ou gasta", peca: "lente", tela: "aviso", aviso: ["ERRO AO LER", "O DISCO"],
      texto: "Aqui a lente fica bem embaixo da tampa e pega toda a poeira. Suja ou gasta, ela não consegue ler o disco.",
      conserto: "Passe um cotonete com álcool isopropílico, sem apertar. Se não resolver, troque a peça inteira da lente." },
    { titulo: "Não liga de jeito nenhum", nome: "Fonte de fora", falha: "Queimou ou esquentou demais", peca: "fonte", tela: "apagado",
      texto: "A fonte agora é uma caixinha no cabo. As primeiras esquentavam tanto que, em 2005, a Sony trocou de graça 3,5 milhões delas.",
      conserto: "Teste outra fonte original de 8,5 volts. Se a sua estiver quente demais ou com o plástico mole, tire da tomada e não use mais." },
    { titulo: "O disco não gira", nome: "Chave da tampa", falha: "Não sente a tampa fechada", peca: "tampa", tela: "aviso", aviso: ["SEM DISCO"],
      texto: "Uma chavinha embaixo da tampa avisa que ela fechou. Suja ou quebrada, o console acha que a tampa está aberta e não gira o disco.",
      conserto: "Aperte a tampa com o dedo: se o disco girar, é a chave. Limpe em volta dela. Se continuar, troque a peça, que é barata." },
    { titulo: "Esquenta e trava no meio do jogo", nome: "Ventoinha e dissipador", falha: "Cheios de poeira", peca: "ventoinha", tela: "parado",
      texto: "Tudo ficou apertado em menos de três centímetros de altura. Com poeira nas lâminas, o ar quente não sai.",
      conserto: "Deixe as laterais livres e nunca coloque nada em cima. Pincel e ar comprimido resolvem a sujeira." },
    { titulo: "O relógio volta para o começo", nome: "Bateria do relógio", falha: "Acabou", peca: "bateria", tela: "aviso", aviso: ["01/01/2000", "00:00", "ACERTE O RELÓGIO"],
      texto: "A bateria mantém a data e a hora com o console fora da tomada. Quando acaba, ele pede o ajuste toda vez.",
      conserto: "Troque a bateria redonda da placa. Os jogos salvos não se perdem, porque ficam no cartão de memória." },
  ],
};
