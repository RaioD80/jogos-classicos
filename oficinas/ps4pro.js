// PlayStation 4 Pro, deitado, por dentro e por fora.
import { redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica } from "../pecas-modernas.js";
import comodo from "../comodos/ps4.js";

const LARG = 11.2, F = 6.3, XL = -2.1; // F: meia profundidade. XL: centro do leitor
// De lado, os três andares formam um paralelogramo: cada um fica um pouco mais para a frente que o de baixo.
const fatia = (y0, y1, recuo = 0) => { const z = (y) => 5.65 + y * .3 - recuo; return [[z(y0), y0], [z(y1), y1], [z(y1) - 11.8 + recuo * 2, y1], [z(y0) - 11.8 + recuo * 2, y0]]; };

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, perfil, letreiro, disco, leitorOtico, placa, parafusos, plastico, liso, metal, luz, gCaixa, gTubo, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, hd, fonte, hdmi, usb, rede, forca, plano, borracha } = modernas(kit);
  const fosco = plastico("#202025", .55, .14), escuro = plastico("#111114", .6), vao = liso("#040405", .95), chapa = metal("#b9bec5", .34);
  const moldura = (g, y0, y1, desce) => { const c = (a, b, r) => fatia(a, b, r).map(([z, y]) => [z, y - desce]); [-1, 1].forEach((l) => perfil(g, c(y0, y1, 0), .2, fosco, l * (LARG / 2 - .1), 0, 0, null, .04)); const [[a, b], [e, f], [m, n], [q, r]] = c(y0, y1, 0); perfil(g, [[a, b], [e, f], [e - .22, f], [a - .22, b]], LARG - .1, fosco, 0, 0, 0, null, .03); perfil(g, [[m, n], [q, r], [q + .22, r], [m + .22, n]], LARG - .1, fosco, 0, 0, 0, null, .03); };

  // Primeiro andar: a base
  const base = camada(0, -2.7, { nome: "Base" });
  perfil(base, fatia(.08, .22), LARG, fosco, 0, 0, 0, null, .04); moldura(base, .1, .66, 0); laje(base, redondo(LARG - .8, 10.6, .2, 0, .1), .04, chapa, 0, .22, 0, null, .01); repetir(base, gTubo(.32, .1), borracha("#101012"), [[-4.6, -5], [4.6, -5], [-4.6, 5], [4.6, 5]].map(([x, z]) => [x, 0, z]));

  const frio = camada(.28, -.9, { nome: "Ventoinha e dissipador" }), V = "ventoinha", xv = 2.7, zv = .9;
  laje(frio, comFuros(redondo(10.3, 9, .3, 0, -.6), circulo(1.1, xv, zv)), .05, chapa, 0, 0, 0, null, .012); laje(frio, comFuros(circulo(2.28, xv, zv), circulo(2.12, xv, zv)), .6, escuro, 0, .04, 0, null, .03);
  ventoinha(frio, 2.02, .56, xv, .05, zv, { peca: V, quadro: false, radial: true, cor: "#1f2025", corPas: "#2f3138", marca: "PRO" }); aletas(frio, 5.2, .6, 2.8, 1.2, .04, -3.3, 38, metal("#c9cdd3", .3), V); caixa(frio, 2.3, .24, 2.3, cobre(), -1.3, .4, .7, V, .05);
  [-.75, -.25, .25, .75].forEach((x) => tuboDeCalor(frio, [[-1.3 + x, .38, 1.6], [-1.3 + x, .38, .2], [-.6 + x * 1.4, .38, -1.6], [.6 + x * 2, .38, -4.4]], .14, V)); parafusos(frio, [[-4.8, -4.7], [4.8, -4.7], [-4.8, 3.5], [4.8, 3.5]], .05);

  // Placa-mãe, virada para cima para mostrar os chips
  const nivel = camada(.94, .7, { nome: "Placa-mãe" }), p = placa(nivel, 10.2, 8.4, 0, -1.3, { semente: 4200, verde: "#17405a", claro: "#29688f" });
  nucleo(nivel, p, "APU", "4,2 TERAFLOPS", 2.5, -.1, -1.1, "apu", { parte: .62 }); memoria(nivel, p, [[-2, -2.1], [-2, -1.1], [-2, -.1], [1.85, -2.1], [1.85, -1.1], [1.85, -.1], [-.8, 1, Math.PI / 2], [.6, 1, Math.PI / 2]], { nome: "GDDR5", codigo: "1 GB" }); p.chip("DDR3", "MAIS 1 GB", .9, .6, -2.2, 1.1);
  p.chip("PONTE SUL", "CXD90046GG", 1.2, 1.2, -3.8, -1.4, null, 4); p.chip("SYSCON", "", .85, .85, 3.9, .8, null, 4); p.chip("HDMI", "MN864729", .74, .74, -1.3, -3.9, "video", 4); regulagem(nivel, p, [[3.6, -3], [4.3, -3], [3.6, -1.7], [4.3, -1.7], [3.6, -.4]]);
  hdmi(nivel, -1.3, .08, -5.36); rede(nivel, .4, .07, -5.34); caixa(nivel, .5, .3, .26, plastico("#26272c", .5), 1.3, .07, -5.34, null, .04); p.usar(0, -5, 4, .9); miudezas(nivel, p, 190);

  // Fonte, disco rígido e leitor
  const andar = camada(1.08, 3, { nome: "Fonte, disco rígido e leitor" });
  fonte(andar, 5, .8, 4.6, 2.6, 0, -3.2, { linhas: ["FONTE", "100-240V  50/60Hz", "12V  23,5A"] }); forca(andar, 4.2, .1, -5.56, { peca: "fonte" });
  caixa(andar, 2.9, .06, 4.1, chapa, 3.4, .06, 2.2, "hd", .02); hd(andar, 3.4, .12, 2.2, { giro: Math.PI / 2, tamanho: "1 TB", nome: "DISCO RÍGIDO" });
  laje(andar, comFuros(redondo(5.6, 6.8, .14, XL, 2), redondo(4.2, 3.7, .2, XL + .1, 1.5)), .74, chapa, 0, 0, 0, null, .03); caixa(andar, 4.3, .04, 3.8, escuro, XL + .1, .05, 1.5, null, .01); tubo(andar, .5, .22, metal("#c9cdd3", .2), XL - 1.05, .36, 1.5); tubo(andar, .16, .16, metal("#eef0f3", .1), XL - 1.05, .56, 1.5); leitorOtico(andar, XL - .05, .12, 1.5, 2.2, null, "lente");
  plano(andar, 1.9, .7, etiquetaTecnica(480, 180, ["LEITOR DE BLU-RAY", "CLASS 1 LASER PRODUCT"], { barras: false }), XL + 1.3, .746, 4.6);

  const cd = camada(1.52, 4.3, { frente: 3.4, nome: "Disco Blu-ray" }); disco(cd, 2.26, rotuloDisco("neve", 2.4, "GOD OF WAR", "BLU-RAY", "#0f1c2ce0", "#ffffff"), XL, 0, 1.9);

  // Segundo e terceiro andares, com os vãos escuros entre eles
  const tampa = camada(.7, 6.9, { nome: "Tampa" }), corta = (y0, y1, r) => fatia(y0, y1, r).map(([z, y]) => [z, y - .7]), brilho = luz("#dfe6f2", .9);
  [[.66, .8], [1.34, 1.48]].forEach(([a, b]) => { [-1, 1].forEach((l) => perfil(tampa, corta(a, b, .16), .2, vao, l * (LARG / 2 - .26), 0, 0, null, .005)); perfil(tampa, corta(a, b, .16).map(([z, y], i) => [i < 2 ? z : z + 11.2, y]), LARG - .5, vao, 0, 0, 0, null, .005); perfil(tampa, corta(a, b, .16).map(([z, y], i) => [i < 2 ? z - 11.2 : z, y]), LARG - .5, vao, 0, 0, 0, null, .005); });
  moldura(tampa, .8, 1.34, .7); perfil(tampa, corta(1.48, 2.06, 0), LARG, fosco, 0, 0, 0, null, .05);
  const z1 = 5.65 + .73 * .3; caixa(tampa, 4.9, .05, .05, plastico("#3a3b41", .5), XL, .02, z1 - .12, null, .01); [[-5, .36], [-4.82, .36]].forEach(([x]) => usb(tampa, x + .35, -.03, z1 - .2, { w: .42 })); usb(tampa, 4.9, -.03, z1 - .2, { w: .42 }); caixa(tampa, 1.5, .05, .05, brilho, 2, .02, z1 - .1, null, .012); caixa(tampa, .5, .05, .05, plastico("#6c6f78", .4), 3.4, .02, z1 - .1, null, .012);
  letreiro(tampa, "SONY", .28, "#a4a8b2", -4.7, .36, 5.65 + 1.07 * .3 + .012, { de: "frente", peso: 700, espaco: 4 }).rotation.x = .29; letreiro(tampa, "PS4 PRO", .3, "#a4a8b2", 4.4, .36, 5.65 + 1.07 * .3 + .012, { de: "frente", peso: 700, italico: true }).rotation.x = .29;
  letreiro(tampa, "PS4 PRO", 1.3, "#5b5e68", 0, 1.364, .4, { peso: 700, italico: true, espaco: 6 });

  return { saida: [-1.3, 1.1, -F + .75], piso: [LARG, 12.2], largo: 17.6, alto: 6.2, abre: 12.2, centro: 1, sobe: 2.4 };
}

export default {
  comodo,
  montar,
  cena: "neve",
  sobre: "Também de 2016, foi o PlayStation mais forte da época, feito para quem tinha TV 4K. É o mesmo videogame, com os mesmos jogos e mais que o dobro da força no vídeo.",
  ficha: [["Lançamento", "2016"], ["Processador", "AMD Jaguar, 8 núcleos de 2,1 GHz"], ["Memória", "8 GB, mais 1 GB para o sistema"], ["Jogo", "Blu-ray de até 50 GB"], ["Mudou", "Três andares, imagem em 4K e um vídeo de 4,2 teraflops, contra 1,84 do modelo comum"]],
  dentro: [
    "De cima para baixo: a tampa com dois andares, o disco, a fonte com o disco rígido e o leitor, a placa, a ventoinha com o dissipador e a base.",
    "O chip principal tem o dobro das unidades de vídeo. Isso dá muito calor, e por isso o dissipador e a ventoinha são os maiores de todos os PlayStation 4.",
  ],
  defeitos: [
    { titulo: "Faz barulho de avião", nome: "Ventoinha e dissipador", falha: "Entupidos de poeira", peca: "ventoinha", tela: "tremendo",
      texto: "É a fama desse modelo. Em jogos pesados o chip esquenta muito, e com poeira nas aletas a ventoinha gira no máximo o tempo todo.",
      conserto: "Limpe por dentro com pincel e ar, segurando as pás para elas não girarem. A maioria das vezes não é preciso trocar a ventoinha." },
    { titulo: "O jogo fecha sozinho com um erro", nome: "Chip principal", falha: "Pasta térmica seca", peca: "apu", tela: "aviso", aviso: ["OCORREU UM ERRO", "CE-34878-0"],
      texto: "Esse código aparece quando o jogo para de repente. Pode ser arquivo estragado, mas se acontece em vários jogos, depois de um tempo ligado, a suspeita é o calor.",
      conserto: "Primeiro atualize o sistema e instale o jogo de novo. Se o erro continuar em outros jogos, troque a pasta térmica do chip." },
    { titulo: "A TV fica sem sinal", nome: "Chip do HDMI", falha: "Queimou", peca: "video", tela: "semsinal",
      texto: "Esse chip prepara a imagem para a TV. Um raio, ou um choque ao plugar o cabo com tudo ligado, pode queimar a peça. O som some junto.",
      conserto: "Antes, teste outro cabo e olhe se os pinos da entrada estão retos. A troca do chip é serviço de assistência, com solda de ar quente." },
    { titulo: "Desliga no meio do jogo", nome: "Fonte de energia", falha: "Não aguenta mais a carga", peca: "fonte", tela: "apagado",
      texto: "Jogos pesados puxam muito mais energia que o menu. Uma fonte cansada funciona até a cena mais cheia e então apaga tudo de uma vez.",
      conserto: "Ligue direto na tomada, sem extensão. Se continuar, troque a fonte por outra com o mesmo código: há mais de um tipo no Pro." },
    { titulo: "O disco não é reconhecido", nome: "Lente do leitor", falha: "Suja ou gasta", peca: "lente", tela: "aviso", aviso: ["DISCO NÃO", "RECONHECIDO"],
      texto: "Com a lente suja ou o laser fraco, o disco gira, faz barulho e sai de novo sem abrir.",
      conserto: "Teste um disco sem riscos. A placa pequena do leitor é casada com o console, então numa troca ela precisa ser passada para o leitor novo." },
    { titulo: "Trava sempre na tela de carregar", nome: "Disco rígido", falha: "Com trechos ruins", peca: "hd", tela: "parado",
      texto: "Os jogos de hoje são enormes e forçam o disco o tempo todo. Quando um pedaço dele estraga, o jogo trava sempre no mesmo ponto.",
      conserto: "Guarde os jogos salvos em um pen drive e troque o disco. O Pro aceita SSD com a conexão mais rápida, e isso corta o tempo de espera." },
  ],
};
