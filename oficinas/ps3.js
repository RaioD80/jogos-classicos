// PlayStation 3 (primeiro modelo), deitado, por dentro e por fora.
import { PlaneGeometry } from "../lib/three.js";
import { Shape, redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica, abertura } from "../pecas-modernas.js";
import comodo from "../comodos/ps3.js";

const LARG = 12.1, PROF = 10.2, XL = 2.95, ARCO = .98; // XL: centro do leitor. ARCO: quanto o meio da tampa é mais alto que as pontas.

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, bandeja, disco, leitorOtico, placa, parafusos, plastico, liso, metal, prateado, luz, gCaixa, gTubo, frontal, botao, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, hd, fonte, hdmi, usb, rede, forca, avMultipla, plano } = modernas(kit);
  const piano = liso("#0a0a0d", .07), preto = plastico("#17171b", .42, .08), fosco = plastico("#101013", .6), vao = liso("#040405", .95), prata = prateado("#cfd3d9", .2), chapa = metal("#b9bec5", .34), f = PROF / 2;

  // Base
  const base = camada(0, -2.8, { nome: "Base" });
  bandeja(base, LARG - .4, PROF - .5, .3, 1.2, preto); laje(base, redondo(LARG - 1, PROF - 1.1, .3), .05, chapa, 0, .27, 0, null, .01);
  repetir(base, gCaixa(.06, .7, .11, .02), vao, [-1, 1].flatMap((l) => Array.from({ length: 30 }, (_, i) => [l * (LARG / 2 - .2), .36, -4.1 + i * .28])));

  // Ventoinha e dissipador, embaixo da placa
  const frio = camada(.34, -1, { nome: "Ventoinha e dissipador" }), V = "ventoinha", xv = -2.75, zv = .35;
  laje(frio, comFuros(redondo(11, 8.6, .4, 0, 0), circulo(1.3, xv, zv)), .07, chapa, 0, 0, 0, null, .015); laje(frio, comFuros(circulo(2.78, xv, zv), circulo(2.62, xv, zv)), .86, preto, 0, .05, 0, null, .03);
  ventoinha(frio, 2.5, .84, xv, .06, zv, { peca: V, quadro: false, radial: true, cor: "#24252a", corPas: "#33353c", marca: "19 PÁS" });
  aletas(frio, 5, .84, 3.2, 2.85, .06, -2.45, 34, metal("#c9cdd3", .3)); aletas(frio, 2.4, .7, 2.2, 3.9, .06, 2.8, 17, metal("#c9cdd3", .3));
  [[1.1, .2], [1.75, .75], [2.4, 1.3]].forEach(([x, z]) => tuboDeCalor(frio, [[x - 1, .5, z + .7], [x, .5, z], [x + .5, .5, -.4], [x + .7, .5, -1.2], [x + .75, .5, -3.6]], .17)); caixa(frio, 1.9, .3, 1.9, cobre(), 1.4, .55, 1.5, null, .05); caixa(frio, 1.9, .3, 1.9, cobre(), 1.3, .55, -.9, null, .05);
  parafusos(frio, [[-5.2, -4], [5.2, -4], [-5.2, 4], [5.2, 4], [.2, 3.9], [.2, -4]], .07);

  // Placa-mãe, virada para cima para mostrar os chips
  const nivel = camada(1.28, .7, { nome: "Placa-mãe" }), p = placa(nivel, 10.8, 8.3, 0, -.25, { semente: 331, verde: "#1c4f3d", claro: "#2f7a5c" });
  nucleo(nivel, p, "CELL", "3,2 GHz", 2.05, -1.9, -.3, null, { tampa: true }); nucleo(nivel, p, "RSX", "VÍDEO", 2.15, 1.7, -.3, "rsx", { tampa: true });
  memoria(nivel, p, [[-3.9, -1.5], [-3.9, -.4], [-3.9, .7], [-3.9, 1.8]], { nome: "XDR", codigo: "64 MB" });
  // Capacitores chatos em volta dos dois chips: são eles que perdem força com o calor
  const nec = [[-1.9, -2.05, Math.PI / 2], [-1.9, 1.5, Math.PI / 2], [1.2, -2.1, Math.PI / 2], [2.2, -2.1, Math.PI / 2], [1.2, 1.55, Math.PI / 2], [2.2, 1.55, Math.PI / 2]];
  nec.forEach(([x, z], i) => { caixa(nivel, .86, .16, .5, plastico("#26272c", .5, .06), x, .08, z, i > 1 ? "rsx" : null, .03); caixa(nivel, .9, .05, .3, metal("#d8b25a", .3), x, .09, z, i > 1 ? "rsx" : null, .01); letreiro(nivel, "NEC TOKIN", .13, "#d8dbe2", x, .245, z, { peso: 700 }).userData.peca = i > 1 ? "rsx" : null; p.usar(x, z, 1, .62); });
  p.chip("EE + GS", "CHIP DO PS2", 1.5, 1.5, 3.95, 2.35, null, 4); p.chip("PONTE SUL", "CXD2973", 1.25, 1.25, -2.3, 2.85, null, 4); p.chip("SYSCON", "", .9, .9, .4, 2.9, null, 4);
  regulagem(nivel, p, [[3.7, -2.4], [4.4, -2.4], [3.7, -.8], [4.4, -.8], [-4.8, -2.9]]);
  hdmi(nivel, .5, .08, -4.4, { peca: "hdmi" }); caixa(nivel, .7, .05, .5, metal("#cfd3d9", .3), .5, .07, -4.1, "hdmi", .01); rede(nivel, 1.7, .07, -4.35); avMultipla(nivel, -.8, .07, -4.35); [[.5, .8], [1.7, .8], [-.8, 1.3]].forEach(([x, w]) => p.usar(x, -4, w, .8)); miudezas(nivel, p, 170);

  // Fonte, disco rígido e leitor de Blu-ray
  const andar = camada(1.46, 3, { nome: "Fonte, disco rígido e leitor" });
  fonte(andar, 4.9, 1.16, 5.1, -3.2, 0, -2.1, { linhas: ["FONTE", "100-240V  50/60Hz", "12V  32A"], cor: "#8f949b" }); caixa(andar, .5, .4, .7, plastico("#e9e4d6", .4), -.6, .1, -1.2, "fonte", .04); forca(andar, -4.6, .1, -4.72, { tres: true, peca: "fonte" });
  caixa(andar, 4.2, .08, 3, chapa, -3.4, .1, 2.6, "hd", .02); hd(andar, -3.4, .18, 2.6, { tamanho: "60 GB" }); [-1, 1].forEach((l) => caixa(andar, 4.2, .56, .08, chapa, -3.4, .1, 2.6 + l * 1.48, "hd", .02)); caixa(andar, .1, .3, .8, plastico("#4a7ac9", .4), -1.25, .26, 2.6, "hd", .02);
  laje(andar, comFuros(redondo(5.6, 6.9, .14, XL, 1.2), redondo(4.3, 3.7, .2, XL + .1, .7)), 1.12, chapa, 0, 0, 0, null, .03); caixa(andar, 4.4, .05, 3.8, fosco, XL + .1, .1, .7, null, .01);
  tubo(andar, .52, .3, metal("#c9cdd3", .2), XL - 1.1, .6, .7); tubo(andar, .16, .2, metal("#eef0f3", .1), XL - 1.1, .88, .7); leitorOtico(andar, XL, .3, .7, 2.2, null, "lente"); plano(andar, 2, .8, etiquetaTecnica(480, 190, ["LEITOR DE BLU-RAY", "CLASS 1 LASER PRODUCT"]), XL + 1.3, 1.126, 3.75);
  caixa(andar, 5.4, .5, .3, fosco, XL, .4, 4.5, null, .06); repetir(andar, gTubo(.16, .4, .16, .05), plastico("#3a3c43", .8), Array.from({ length: 8 }, (_, i) => [XL - 2.2 + i * .62, .45, 4.36])); // roletes que puxam o disco

  // O disco entra pela fenda, sem gaveta
  const cd = camada(2.32, 4.35, { frente: 3.4, nome: "Disco Blu-ray" });
  disco(cd, 2.26, rotuloDisco("cidadeverde", 2.4, "THE LAST OF US", "BLU-RAY", "#1c2a1ee0", "#fff6dc"), XL, 0, 1.4);

  // Tampa curva, brilhante como piano
  const tampa = camada(1.2, 8.2, { nome: "Tampa" }), Y0 = 1.3, a = LARG / 2;
  const s = new Shape(); s.moveTo(-a, Y0 + .06); s.quadraticCurveTo(-a, Y0, -a + .1, Y0); s.lineTo(a - .1, Y0); s.quadraticCurveTo(a, Y0, a, Y0 + .06); s.lineTo(a, Y0 + .16); s.quadraticCurveTo(0, Y0 + .16 + ARCO * 2, -a, Y0 + .16); s.lineTo(-a, Y0 + .06);
  frontal(tampa, s, PROF, piano, 0, 0, -f, null, .05, 3); caixa(tampa, LARG - .4, 1.34, PROF - .5, preto, 0, 0, -.1, null, .06);
  frontal(tampa, comFuros(abertura(LARG - .3, 2.36, 0, .13, .16), abertura(5.1, .17, XL, .78, .07)), .3, piano, 0, 0, f - .42, null, .05, 3); caixa(tampa, 5.2, .3, .1, vao, XL, .64, f - .42, null, .02);
  const arco = new Shape(); arco.moveTo(-a + .1, Y0 - .02); arco.lineTo(a - .1, Y0 - .02); arco.lineTo(a - .1, Y0 + .05); arco.lineTo(-a + .1, Y0 + .05); frontal(tampa, arco, .1, prata, 0, 0, f - .11, null, .015);
  [[.95, .035], [.6, .035]].forEach(([y, h]) => caixa(tampa, 5.36, h, .05, prata, XL, y - h / 2, f - .13, null, .01));
  // Botões de toque, entradas e a portinha dos cartões
  [[4.7, "#ff3b26", "⏻"], [5.25, "#4aa3ff", "⏏"]].forEach(([x, cor, icone], i) => { caixa(tampa, .16, .05, .03, luz(cor, i ? 1.2 : .25), x, 1.14, f - .11, null, .01); }); letreiro(tampa, "BLU-RAY", .2, "#9da1aa", 4.75, .33, f - .1, { de: "frente", peso: 800, espaco: 2 });
  caixa(tampa, .12, .05, .03, luz("#4fe06a", 1.6), 4.7, 1.14, f - .1, null, .01);
  [-5.1, -4.3, -3.5, -2.7].forEach((x) => usb(tampa, x, -.66, f - .15)); caixa(tampa, 3.66, .72, .02, plastico("#2c2d33", .5), -3.9, .07, f - .122, null, .008); caixa(tampa, 3.6, .66, .03, piano, -3.9, .1, f - .12, null, .014);
  // Nome na tampa, dobrado para acompanhar a curva
  const nome = letreiro(tampa, "PLAYSTATION 3", .82, "#b9bdc7", 0, Y0 + .16 + ARCO, .6, { peso: 600, espaco: 12 }), { width: w, height: h } = nome.geometry.parameters, g = new PlaneGeometry(w, h, 40, 1), q = g.attributes.position;
  for (let i = 0; i < q.count; i++) q.setZ(i, -ARCO * (q.getX(i) / a) ** 2 + .004); g.computeVertexNormals(); nome.geometry = g;

  return { saida: [.5, 1.55, -f + .2], piso: [LARG, PROF], largo: 18, alto: 7.4, abre: 12.2, centro: 1.5, sobe: 2.3 };
}

export default {
  comodo,
  montar,
  cena: "cidadeverde",
  sobre: "Lançado em 2006, foi o primeiro videogame a usar discos Blu-ray. Vendeu 87,4 milhões de unidades. Este é o primeiro modelo. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2006"], ["Processador", "Cell, 3,2 GHz"], ["Memória", "256 MB, mais 256 MB de vídeo"], ["Jogo", "Blu-ray de até 50 GB"], ["Vendidos", "87,4 milhões"]],
  dentro: [
    "De cima para baixo: a tampa, o disco, o andar da fonte, do disco rígido e do leitor de Blu-ray, a placa, a ventoinha com o dissipador e a base.",
    "Dentro do console, os chips ficam virados para baixo, encostados no dissipador. Aqui a placa aparece virada para cima, para você ver as peças. A ventoinha é enorme, com 16 centímetros.",
  ],
  defeitos: [
    { titulo: "Pisca uma luz amarela e ele desliga", nome: "Chip de vídeo", falha: "Capacitores ou solda gastos", peca: "rsx", tela: "apagado",
      texto: "É a famosa luz amarela. O console apita, pisca e desliga em segundos. O calor cansa os capacitores chatos em volta do chip de vídeo, ou a solda embaixo dele.",
      conserto: "Um técnico mede a placa e troca os capacitores, que costuma ser o conserto que dura. Esquentar a placa com soprador só funciona por pouco tempo." },
    { titulo: "Faz barulho de avião", nome: "Ventoinha", falha: "Pasta térmica seca e poeira", peca: "ventoinha", tela: "aviso", aviso: ["O CONSOLE ESTA", "QUENTE DEMAIS"],
      texto: "Quando a pasta térmica resseca, o calor não chega ao dissipador. A ventoinha gira no máximo para compensar, e o barulho toma a sala.",
      conserto: "Limpe a poeira das grades. Se o barulho continuar, peça a troca da pasta térmica dos dois chips." },
    { titulo: "O disco não é lido", nome: "Leitor de Blu-ray", falha: "Laser fraco ou sujo", peca: "lente", tela: "aviso", aviso: ["NAO FOI POSSIVEL", "LER O DISCO"],
      texto: "O leitor tem um laser azul para Blu-ray e outro vermelho para DVD. É comum um deles falhar antes do outro: lê filme em DVD e não lê jogo.",
      conserto: "Teste mais de um disco e limpe a lente. Se só um tipo de disco falhar, o laser está no fim e a peça precisa ser trocada." },
    { titulo: "Pede para restaurar o sistema", nome: "Disco rígido", falha: "Setores com defeito", peca: "hd", tela: "aviso", aviso: ["O SISTEMA DE", "ARQUIVOS ESTA", "CORROMPIDO"],
      texto: "Os jogos e o sistema ficam em um disco de notebook. Quedas, picos de energia e o tempo estragam partes dele, e o console trava ou não passa da abertura.",
      conserto: "Salve seus dados e tente restaurar pelo menu de recuperação. Se voltar, troque o disco: é só um parafuso e uma gavetinha na lateral." },
    { titulo: "Não acende nenhuma luz", nome: "Fonte de energia", falha: "Queimou", peca: "fonte", tela: "apagado",
      texto: "Ligado na tomada, o console deve mostrar uma luz vermelha. Sem luz nenhuma, a fonte interna costuma ser a culpada.",
      conserto: "Teste outro cabo, outra tomada e a chave de trás. A fonte guarda energia mesmo desligada: deixe a troca para um técnico." },
    { titulo: "A TV fica sem sinal", nome: "Entrada HDMI", falha: "Pinos gastos ou soltos", peca: "hdmi", tela: "semsinal",
      texto: "Puxar o cabo com força entorta a entrada e solta os pinos da placa. A imagem pisca, muda de cor ou some.",
      conserto: "Segure o botão de ligar até ouvir dois apitos, para o console procurar a TV de novo. Se só funcionar mexendo no cabo, a entrada precisa ser trocada." },
  ],
};
