// PlayStation 3 Super Slim, com a porta de correr por cima do disco.
import { redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import comodo from "../comodos/ps3.js";

const LARG = 10.8, PROF = 8.6, F = PROF / 2, XD = -.5, ZD = -.35; // XD e ZD: centro do disco

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, perfil, letreiro, bandeja, disco, leitorOtico, placa, parafusos, plastico, liso, metal, luz, borracha, gCaixa, gTubo, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, fonte, hdmi, usb, rede, forca, avMultipla, botao } = modernas(kit);
  const carvao = plastico("#212125", .5, .12), preto = plastico("#17171b", .45, .08), fosco = plastico("#101013", .6), piano = liso("#0b0b0e", .09), vao = liso("#040405", .95), chapa = metal("#b9bec5", .34);

  // Base
  const base = camada(0, -2.5, { nome: "Base" });
  bandeja(base, LARG, PROF, .5, .92, carvao); repetir(base, gTubo(.3, .1), borracha("#0c0c0e"), [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (LARG / 2 - 1), -.04, b * (F - .9)]));
  repetir(base, gCaixa(.06, .42, .12, .02), vao, [-1, 1].flatMap((l) => Array.from({ length: 20 }, (_, i) => [l * (LARG / 2 + .006), .28, -3 + i * .28]))); [-4.1, -3.4].forEach((x) => usb(base, x, .42, F - .02));

  const frio = camada(.2, -1, { nome: "Ventoinha e dissipador" }), V = "ventoinha", xv = -3, zv = -.8;
  laje(frio, comFuros(redondo(9.8, 6.9, .4, 0, -.3), circulo(1, xv, zv)), .06, chapa, 0, 0, 0, null, .015); laje(frio, comFuros(circulo(1.98, xv, zv), circulo(1.85, xv, zv)), .44, preto, 0, .04, 0, null, .03);
  ventoinha(frio, 1.76, .42, xv, .05, zv, { peca: V, quadro: false, radial: true, cor: "#24252a", corPas: "#33353c" }); aletas(frio, 3, .44, 2.2, .9, .05, -2.4, 24, metal("#c9cdd3", .3)); [[.7, .4], [1.3, .9]].forEach(([x, z]) => tuboDeCalor(frio, [[x - .8, .3, z + .6], [x, .3, z], [x + .3, .3, -.8], [x + .2, .3, -3.2]], .14));
  [[.6, 1.3], [.6, -.3]].forEach(([x, z]) => caixa(frio, 1.5, .18, 1.3, cobre(), x, .3, z, null, .04)); parafusos(frio, [[-4.5, -3.4], [4.5, -3.4], [-4.5, 2.7], [4.5, 2.7]], .06);

  // Placa-mãe e, ao lado, a fonte fina
  const nivel = camada(.74, .7, { nome: "Placa-mãe" }), p = placa(nivel, 7.4, 6.6, -1.3, -.5, { semente: 4000, verde: "#1c4d49", claro: "#2e7872" });
  nucleo(nivel, p, "CELL", "45 nm", 1.55, -2.4, -.2, null, { tampa: true }); nucleo(nivel, p, "RSX", "VÍDEO", 1.55, .3, -.2, null, { tampa: true }); memoria(nivel, p, [[-4.1, -1.2], [-4.1, -.2], [-4.1, .8]], { nome: "XDR", codigo: "64 MB" });
  p.chip("PONTE SUL", "CXD9963GB", 1.1, 1.1, -1.1, 1.9, null, 4); p.chip("SYSCON", "", .7, .7, .5, 1.9, null, 4); p.chip("12 GB", "MEMÓRIA INTERNA", 1.3, .8, -3.2, 1.9, "memoria"); regulagem(nivel, p, [[1.7, -1.6], [1.7, -.6], [1.7, .4]]);
  hdmi(nivel, -.6, .08, -3.75, { peca: "hdmi" }); caixa(nivel, .7, .05, .5, metal("#cfd3d9", .3), -.6, .07, -3.45, "hdmi", .01); rede(nivel, .7, .07, -3.7); avMultipla(nivel, -2.1, .07, -3.7); [[-.6, .8], [.7, .8], [-2.1, 1.3]].forEach(([x, w]) => p.usar(x, -3.4, w, .8)); miudezas(nivel, p, 110);
  fonte(nivel, 2.5, .8, 6.4, 3.85, 0, -.5, { linhas: ["FONTE", "100-240V", "12V  16A"], cor: "#9aa0a7" }); forca(nivel, 3.9, .06, -3.75, { peca: "fonte" });

  // O leitor fica logo embaixo da porta, e o disco é posto com a mão
  const andar = camada(1.06, 2.4, { nome: "Leitor de Blu-ray" }), LX = XD + 1.35;
  laje(andar, comFuros(redondo(6.6, 6.2, .3, XD, ZD), redondo(2.9, 2.1, .16, LX + .15, ZD)), .2, fosco, 0, 0, 0, null, .04); caixa(andar, 3, .04, 2.2, plastico("#2b2c31", .6), LX + .15, -.08, ZD, null, .01);
  tubo(andar, .56, .1, metal("#c9cdd3", .2), XD, .19, ZD); tubo(andar, .34, .12, preto, XD, .27, ZD); tubo(andar, .15, .12, metal("#eef0f3", .1), XD, .38, ZD); leitorOtico(andar, LX, -.14, ZD, 1.9, null, "lente"); parafusos(andar, [[XD - 2.9, ZD - 2.7], [XD + 2.9, ZD - 2.7], [XD - 2.9, ZD + 2.7], [XD + 2.9, ZD + 2.7]], .2);
  caixa(andar, .5, .22, .34, plastico("#24252a", .5), XD - 2.7, .2, ZD + 1.7, "chave", .03); caixa(andar, .16, .2, .16, plastico("#e9e7e0", .4), XD - 2.7, .4, ZD + 1.7, "chave", .04);

  const cd = camada(1.5, 4, { nome: "Disco Blu-ray" }); disco(cd, 2.26, rotuloDisco("cidadeverde", 2.4, "THE LAST OF US", "BLU-RAY", "#1c2a1ee0", "#fff6dc"), XD, 0, ZD);

  // Tampa com riscos dos dois lados e, no meio, a porta de correr
  const tampa = camada(.94, 5.6, { nome: "Tampa" }), H = 1.02, vaoX = 5.9;
  [-1, 1].forEach((l) => { const w = (LARG - vaoX) / 2 + (l < 0 ? XD : -XD), x = l * (LARG / 2 - w / 2); perfil(tampa, [[-F, 0], [F - .05, 0], [F, .2], [F - .3, .74], [F - .8, H], [-F + .3, H], [-F, H - .3]], w, carvao, x, 0, 0, null, .06); repetir(tampa, gCaixa(w - .3, .05, .09, .025), plastico("#2c2c31", .42), Array.from({ length: 22 }, (_, i) => [x, H - .012, -F + .75 + i * .3])); });
  perfil(tampa, [[F - .62, 0], [F - .05, 0], [F, .2], [F - .3, .74], [F - .52, .93], [F - .62, .93]], vaoX + .1, carvao, XD, 0, 0, null, .04); caixa(tampa, vaoX + .1, 1, .52, carvao, XD, 0, -F + .3, null, .06); [-1, 1].forEach((l) => caixa(tampa, .1, .5, PROF - 1.2, vao, XD + l * (vaoX / 2 - .02), .36, 0, null, .01)); caixa(tampa, LARG - .2, .06, .05, piano, 0, .1, F - .01, null, .01);
  [[3.6, "#ff3b26", .5, .24], [4.4, "#4aa3ff", 1.2, .24]].forEach(([x, cor, forca, r]) => { botao(tampa, r, .06, plastico("#34353b", .35), x, .4, F - .16, null, .02); caixa(tampa, .16, .03, .03, luz(cor, forca), x, .1, F + .014, null, .008); });
  letreiro(tampa, "SONY", .26, "#9da1aa", -4.3, .4, F - .1, { de: "frente", peso: 700, espaco: 3 }).rotation.x = -.5;
  const porta = camada(1.87, 7.6, { nome: "Porta de correr" });
  laje(porta, redondo(vaoX - .06, PROF - 1.16, .12, XD, -.03), .1, piano, 0, 0, 0, null, .03); repetir(porta, gCaixa(.05, .03, 1, .012), plastico("#3a3b42", .4), Array.from({ length: 7 }, (_, i) => [XD - 2.45 + i * .13, .09, 0])); letreiro(porta, "PS3", 1.3, "#b9bdc7", XD + .3, .104, 0, { peso: 800, espaco: 10 });

  return { saida: [-.6, .95, -F + .1], piso: [LARG, PROF], largo: 15.8, alto: 6, abre: 10.4, centro: 1.1, sobe: 2.3 };
}

export default {
  comodo,
  montar,
  cena: "cidadeverde",
  sobre: "O último PlayStation 3 saiu em 2012. Para ficar menor e mais barato, trocou o leitor que puxava o disco por uma porta de correr.",
  ficha: [["Lançamento", "2012"], ["Processador", "Cell, 3,2 GHz"], ["Memória", "256 MB, mais 256 MB de vídeo"], ["Jogo", "Blu-ray de até 50 GB"], ["Mudou", "Um quarto menor que o Slim. Tinha versão com só 12 GB para guardar jogos"]],
  dentro: [
    "De cima para baixo: a porta de correr, a tampa, o disco, o leitor, a placa com a fonte ao lado, a ventoinha com o dissipador e a base.",
    "O disco é posto com a mão em cima do motor, como no primeiro PlayStation. Sem roletes e engrenagens, sobrou menos coisa para quebrar.",
  ],
  defeitos: [
    { titulo: "Toca DVD, mas não lê os jogos", nome: "Lente do leitor", falha: "Um dos lasers cansou", peca: "lente", tela: "aviso", aviso: ["INSIRA UM", "DISCO"],
      texto: "A lente tem um laser para cada tipo de disco. O do Blu-ray costuma gastar primeiro, e aí filmes em DVD tocam e os jogos não.",
      conserto: "Limpe a lente com um cotonete seco, já que ela fica à vista. Se não resolver, a peça tem o código KES-850A e pode ser trocada." },
    { titulo: "O disco não gira com a porta fechada", nome: "Chave da porta", falha: "Não sente a porta fechada", peca: "chave", tela: "aviso", aviso: ["FECHE A PORTA", "DO DISCO"],
      texto: "Uma chavinha avisa que a porta correu até o fim. Com poeira ou sujeira no trilho, a porta para um pouco antes e o console não gira o disco.",
      conserto: "Limpe o trilho com um pincel seco e empurre a porta até o fim. Se a chave estiver quebrada, ela pode ser trocada." },
    { titulo: "Não cabe mais nenhum jogo", nome: "Memória de 12 GB", falha: "Encheu", peca: "memoria", tela: "aviso", aviso: ["NÃO HÁ ESPAÇO", "SUFICIENTE"],
      texto: "Não é defeito, mas parece. A versão mais barata vinha com só 12 GB, e um jogo grande já ocupava quase tudo.",
      conserto: "Dá para colocar um disco rígido de notebook, de 2,5 polegadas, com um suporte vendido separado. O console passa a usar o disco no lugar da memória." },
    { titulo: "Não liga de jeito nenhum", nome: "Fonte de energia", falha: "Queimou", peca: "fonte", tela: "apagado",
      texto: "A fonte fica dentro do console, do lado direito. Um pico de luz queima o fusível ou outra peça dela, e nem a luz vermelha acende.",
      conserto: "Teste outro cabo e outra tomada. A fonte guarda energia mesmo desligada, então deixe essa parte para um técnico." },
    { titulo: "A TV diz que não há sinal", nome: "Saída HDMI", falha: "Entortou ou soltou da placa", peca: "hdmi", tela: "semsinal",
      texto: "Um puxão no cabo entorta os contatos da saída HDMI ou solta a peça da placa. O console liga normal, mas a imagem não chega.",
      conserto: "Teste outro cabo e outra entrada da TV. Enquanto isso, a saída antiga, de três pinos coloridos, ainda funciona." },
    { titulo: "Esquenta, faz barulho e trava", nome: "Ventoinha", falha: "Cheia de poeira", peca: "ventoinha", tela: "parado",
      texto: "O ar entra pelos lados e sai por trás. Dentro de um móvel fechado, ou com poeira nas aletas, o calor não tem por onde sair.",
      conserto: "Deixe um palmo livre em volta e aspire as entradas de ar. Se o console tem muitos anos, troque também a pasta térmica." },
  ],
};
