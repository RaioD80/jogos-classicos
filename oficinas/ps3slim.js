// PlayStation 3 Slim, deitado, por dentro e por fora.
import { redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, abertura, etiquetaTecnica } from "../pecas-modernas.js";
import comodo from "../comodos/ps3.js";

const LARG = 10.8, PROF = 10.6, F = PROF / 2, XL = 2.2; // XL: centro do leitor

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, perfil, letreiro, bandeja, disco, leitorOtico, placa, parafusos, plastico, liso, metal, luz, borracha, gCaixa, gTubo, frontal, botao, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, hd, fonte, hdmi, usb, rede, forca, avMultipla, plano } = modernas(kit);
  const carvao = plastico("#26262b", .62, .14), preto = plastico("#17171b", .45, .08), fosco = plastico("#101013", .6), piano = liso("#0a0a0d", .1), vao = liso("#040405", .95), chapa = metal("#b9bec5", .34);

  // Base
  const base = camada(0, -2.6, { nome: "Base" });
  bandeja(base, LARG, PROF, .4, 1.1, carvao); laje(base, redondo(LARG - .7, PROF - .7, .3), .05, chapa, 0, .2, 0, null, .01);
  repetir(base, gTubo(.3, .1), borracha("#0c0c0e"), [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (LARG / 2 - .9), -.04, b * (F - .9)]));
  repetir(base, gCaixa(.06, .5, .12, .02), vao, [-1, 1].flatMap((l) => Array.from({ length: 24 }, (_, i) => [l * (LARG / 2 + .006), .34, -4.2 + i * .28])));
  [-4.35, -3.6].forEach((x) => usb(base, x, .52, F - .02));

  // Ventoinha e dissipador, embaixo da placa: um só para os dois chips
  const frio = camada(.24, -.9, { nome: "Ventoinha e dissipador" }), V = "ventoinha", xv = -2.3, zv = -.6;
  laje(frio, comFuros(redondo(9.6, 8.4, .4, 0, -.4), circulo(1.15, xv, zv)), .06, chapa, 0, 0, 0, null, .015); laje(frio, comFuros(circulo(2.35, xv, zv), circulo(2.2, xv, zv)), .5, preto, 0, .04, 0, null, .03);
  ventoinha(frio, 2.1, .48, xv, .05, zv, { peca: V, quadro: false, radial: true, cor: "#24252a", corPas: "#33353c", marca: "17 PÁS" });
  aletas(frio, 4.2, .5, 3, 2.6, .05, -2.9, 30, metal("#c9cdd3", .3)); [[1.3, .2], [2, .7]].forEach(([x, z]) => tuboDeCalor(frio, [[x - .9, .36, z + .8], [x, .36, z], [x + .5, .36, -.6], [x + .6, .36, -3.8]], .15)); [[1, 1.6], [1.4, -.6]].forEach(([x, z]) => caixa(frio, 1.7, .22, 1.7, cobre(), x, .36, z, null, .05));
  parafusos(frio, [[-4.5, -4.2], [4.5, -4.2], [-4.5, 3.4], [4.5, 3.4]], .06);

  // Placa-mãe, virada para cima para mostrar os chips
  const nivel = camada(.86, .7, { nome: "Placa-mãe" }), p = placa(nivel, 9.6, 7.6, 0, -.9, { semente: 2009, verde: "#1b4e46", claro: "#2d7a6b" }), C = "cell";
  nucleo(nivel, p, "CELL", "45 nm", 1.75, -1.5, -.7, C, { tampa: true }); nucleo(nivel, p, "RSX", "VÍDEO", 1.8, 1.5, -.7, null, { tampa: true });
  memoria(nivel, p, [[-3.3, -1.7], [-3.3, -.7], [-3.3, .3], [-3.3, 1.3]], { nome: "XDR", codigo: "64 MB" });
  [[-2.1, -2.2], [-.9, -2.2], [-2.1, .8], [-.9, .8]].forEach(([x, z]) => { caixa(nivel, .72, .14, .42, plastico("#26272c", .5, .06), x, .08, z, C, .03); caixa(nivel, .76, .05, .26, metal("#d8b25a", .3), x, .09, z, C, .01); p.usar(x, z, .9, .55); });
  p.chip("PONTE SUL", "CXD9963GB", 1.2, 1.2, 3.6, 1.3, null, 4); p.chip("SYSCON", "", .8, .8, .6, 1.9, null, 4); p.chip("LEITOR", "", .8, .8, -1, 2, null, 4); regulagem(nivel, p, [[3.3, -2.6], [3.95, -2.6], [3.3, -1.3], [3.95, -1.3], [-4.1, -3.2]]);
  hdmi(nivel, .9, .08, -4.7); rede(nivel, 2.1, .07, -4.65); avMultipla(nivel, -.5, .07, -4.65); [[.9, .8], [2.1, .8], [-.5, 1.3]].forEach(([x, w]) => p.usar(x, -4.3, w, .8)); miudezas(nivel, p, 150);

  // Fonte fina, disco rígido e leitor de Blu-ray
  const andar = camada(1.02, 2.9, { nome: "Fonte, disco rígido e leitor" });
  fonte(andar, 3.9, .92, 5, -3.1, 0, -2.5, { linhas: ["FONTE", "100-240V  50/60Hz", "12V  23,5A"], cor: "#9aa0a7" }); forca(andar, -4.4, .1, -5, { peca: "fonte" });
  caixa(andar, 4, .07, 2.9, chapa, -3, .06, 2.7, "hd", .02); hd(andar, -3, .12, 2.7, { tamanho: "120 GB" }); [-1, 1].forEach((l) => caixa(andar, 4, .46, .07, chapa, -3, .06, 2.7 + l * 1.42, "hd", .02));
  laje(andar, comFuros(redondo(5.5, 6.9, .14, XL + .2, .9), redondo(4.2, 3.6, .2, XL + .3, .4)), .88, chapa, 0, 0, 0, null, .03); caixa(andar, 4.3, .05, 3.7, fosco, XL + .3, .06, .4, null, .01);
  tubo(andar, .5, .24, metal("#c9cdd3", .2), XL - .9, .46, .4); tubo(andar, .16, .18, metal("#eef0f3", .1), XL - .9, .7, .4); leitorOtico(andar, XL + .2, .2, .4, 2.1, null, "lente"); plano(andar, 2, .8, etiquetaTecnica(480, 190, ["LEITOR DE BLU-RAY", "CLASS 1 LASER PRODUCT"]), XL + 1.5, .886, 3.5);
  const R = "roletes"; caixa(andar, 5.2, .4, .26, fosco, XL + .2, .3, 4.5, R, .05); repetir(andar, gTubo(.15, .36, .15, .05), plastico("#4a4c54", .8), Array.from({ length: 8 }, (_, i) => [XL - 1.9 + i * .6, .34, 4.34]), R); [[-1.9, .3], [-1.45, .2]].forEach(([x, r]) => tubo(andar, r, .1, plastico("#e6e2d6", .4), XL + x, .9, 3.75, R));

  const cd = camada(1.66, 4.2, { frente: 3.3, nome: "Disco Blu-ray" });
  disco(cd, 2.26, rotuloDisco("cidadeverde", 2.4, "THE LAST OF US", "BLU-RAY", "#1c2a1ee0", "#fff6dc"), XL + .2, 0, 1.2);

  // Tampa fosca, com a frente em ângulo e uma faixa brilhante no meio
  const tampa = camada(1.1, 7.4, { nome: "Tampa" }), H = 1.3;
  perfil(tampa, [[-F, .28], [F - .16, .28], [F - .02, .34], [F - .02, .52], [F - .9, H], [-F + .12, H], [-F, H - .1]], LARG, carvao, 0, 0, 0, null, .05); caixa(tampa, LARG - .5, .4, PROF - .6, preto, 0, .1, -.05, null, .05);
  frontal(tampa, comFuros(abertura(LARG - .1, .27, 0, .135, .05), abertura(5, .13, XL + .2, .135, .05)), .2, piano, 0, 0, F - .24, null, .03, 2); caixa(tampa, 5.1, .2, .06, vao, XL + .2, .03, F - .2, null, .02);
  [[-4.35, "#ff3b26", .5], [-3.6, "#4aa3ff", 1.2]].forEach(([x, cor, forca]) => { botao(tampa, .2, .05, plastico("#2f3036", .4), x, .135, F - .06, null, .02); caixa(tampa, .16, .03, .03, luz(cor, forca), x + .38, .12, F - .045, null, .008); });
  letreiro(tampa, "PS3", 1.5, "#0b0b0e", 0, H + .003, .5, { peso: 800, espaco: 10 }); letreiro(tampa, "PS3", 1.46, "#5d606a", .012, H + .005, .488, { peso: 800, espaco: 10 }); letreiro(tampa, "SONY", .3, "#9da1aa", 4.4, .72, F - .24, { de: "frente", peso: 700, espaco: 4 }).rotation.x = -.84;
  letreiro(tampa, "BLU-RAY", .19, "#9da1aa", -1.5, .1, F - .036, { de: "frente", peso: 800, espaco: 2 });

  return { saida: [.9, 1.05, -F + .1], piso: [LARG, PROF], largo: 16.6, alto: 6.6, abre: 11.4, centro: 1.2, sobe: 2.2 };
}

export default {
  comodo,
  montar,
  cena: "cidadeverde",
  sobre: "Em 2009 o PlayStation 3 perdeu um terço do tamanho e do peso. O brilho de piano deu lugar ao plástico fosco, que não marca dedo.",
  ficha: [["Lançamento", "2009"], ["Processador", "Cell, 3,2 GHz"], ["Memória", "256 MB, mais 256 MB de vídeo"], ["Jogo", "Blu-ray de até 50 GB"], ["Mudou", "Chip menor, que gasta um terço a menos de energia. Não roda jogos de PlayStation 2"]],
  dentro: [
    "De cima para baixo: a tampa, o disco, o andar da fonte, do disco rígido e do leitor, a placa, a ventoinha com o dissipador e a base.",
    "O processador Cell passou a ser feito com peças de 45 nanômetros, a metade das do primeiro modelo. Com menos calor, a ventoinha encolheu junto.",
  ],
  defeitos: [
    { titulo: "Não acende nem a luz vermelha", nome: "Fonte de energia", falha: "Queimou", peca: "fonte", tela: "apagado",
      texto: "A luz vermelha mostra que chega energia. Se ela não aparece e a tomada está boa, a suspeita é a fonte, que fica dentro do console.",
      conserto: "Teste outro cabo e outra tomada. A fonte é vendida inteira e troca com poucos parafusos, mas pode dar choque: deixe para um técnico." },
    { titulo: "Apita três vezes e pisca em vermelho", nome: "Processador", falha: "Contato ruim com a placa", peca: "cell", tela: "apagado",
      texto: "É o parente da luz amarela do modelo antigo. O console tenta ligar, apita três vezes e desiste. Pode ser o processador, os capacitores em volta dele ou o disco rígido.",
      conserto: "Tire e recoloque o disco rígido, que é o teste mais fácil. Se continuar igual, um técnico mede a placa." },
    { titulo: "O jogo não aparece no menu", nome: "Lente do leitor", falha: "Gasta ou suja", peca: "lente", tela: "aviso", aviso: ["INSIRA UM", "DISCO"],
      texto: "Cada tipo de disco usa um laser diferente na mesma peça. Por isso ele pode tocar um DVD e não enxergar mais os jogos em Blu-ray.",
      conserto: "Limpe com um disco próprio para leitor de Blu-ray. Se não adiantar, troque a lente pela do código escrito no seu leitor." },
    { titulo: "O disco não entra ou não sai", nome: "Roletes do leitor", falha: "Gastos ou travados", peca: "roletes", tela: "aviso", aviso: ["DISCO PRESO"],
      texto: "Roletes de borracha puxam o disco para dentro. Eles gastam, e uma engrenagem fora do lugar trava tudo com o disco no meio.",
      conserto: "Não puxe o disco com força. Quem abre o leitor solta o disco girando a engrenagem com a mão e limpa os roletes." },
    { titulo: "Trava e pede para restaurar os arquivos", nome: "Disco rígido", falha: "Está falhando", peca: "hd", tela: "aviso", aviso: ["RESTAURANDO OS", "ARQUIVOS DO SISTEMA"],
      texto: "Quando falta luz com o console ligado, o disco rígido pode ficar com trechos que não abrem mais. A mensagem volta toda vez que você liga.",
      conserto: "Guarde seus jogos salvos em um pen drive. O disco rígido sai com um parafuso, e qualquer um de notebook de 2,5 polegadas serve no lugar." },
    { titulo: "Faz barulho de turbina e desliga", nome: "Ventoinha", falha: "Entupida de poeira", peca: "ventoinha", tela: "parado",
      texto: "A poeira tampa as aletas, e a pasta térmica seca com os anos. A ventoinha acelera para compensar, até o console desligar para se proteger.",
      conserto: "Aspire as entradas de ar com o console desligado. Depois de uns anos, vale abrir para limpar e trocar a pasta térmica." },
  ],
};
