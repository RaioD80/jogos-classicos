// PlayStation 4 (primeiro modelo), deitado, por dentro e por fora.
import { redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica } from "../pecas-modernas.js";
import comodo from "../comodos/ps4.js";

const LARG = 10.4, F = 5.6, ALTO = 2, XL = 2.35, CORTE = -1.75; // F: meia profundidade. CORTE: onde a tampa se divide, com a barra de luz.
// De lado o console é um paralelogramo: em cima ele avança para a frente. Contorno entre duas alturas.
const fatia = (y0, y1, recuo = 0) => { const z = (y) => 4.9 + y * .35 - recuo; return [[z(y0), y0], [z(y1), y1], [z(y1) - 10.5 + recuo * 2, y1], [z(y0) - 10.5 + recuo * 2, y0]]; };

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, perfil, letreiro, disco, leitorOtico, placa, parafusos, plastico, liso, metal, luz, gCaixa, gTubo, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, hd, fonte, hdmi, usb, rede, forca, plano, borracha } = modernas(kit);
  const fosco = plastico("#1d1d22", .52, .13), piano = liso("#0b0b0f", .08), vao = liso("#040405", .95), chapa = metal("#b9bec5", .34), escuro = plastico("#121215", .6);

  // Base: a metade de baixo, aberta
  const base = camada(0, -2.6, { nome: "Base" });
  perfil(base, fatia(.08, .2), LARG, fosco, 0, 0, 0, null, .03); [-1, 1].forEach((l) => perfil(base, fatia(.1, .94), .18, fosco, l * (LARG / 2 - .09), 0, 0, null, .04));
  perfil(base, [[4.93, .08], [5.23, .94], [5.05, .94], [4.75, .08]], LARG, fosco, 0, 0, 0, null, .03); perfil(base, [[-5.27, .94], [-5.57, .08], [-5.4, .08], [-5.1, .94]], LARG, fosco, 0, 0, 0, null, .03);
  repetir(base, gTubo(.3, .1), borracha("#101012"), [[-4.3, -4.4], [4.3, -4.4], [-4.3, 4], [4.3, 4]].map(([x, z]) => [x, 0, z])); laje(base, redondo(LARG - .8, 9.4, .2, 0, .3), .04, chapa, 0, .2, 0, null, .01); letreiro(base, "PS4", .5, "#8f939c", 4.1, .32, 5.06, { de: "frente", peso: 700, italico: true }).rotation.x = .34;

  // Ventoinha e dissipador
  const frio = camada(.28, -.9, { nome: "Ventoinha e dissipador" }), V = "ventoinha", xv = -2.3, zv = .7;
  laje(frio, comFuros(redondo(9.6, 7.8, .3, 0, -.6), circulo(1, xv, zv)), .05, chapa, 0, 0, 0, null, .012); laje(frio, comFuros(circulo(1.98, xv, zv), circulo(1.84, xv, zv)), .62, escuro, 0, .04, 0, null, .03);
  ventoinha(frio, 1.76, .6, xv, .05, zv, { peca: V, quadro: false, radial: true, cor: "#1f2025", corPas: "#2f3138", marca: "85 MM" });
  aletas(frio, 4.4, .6, 2.6, 2.2, .04, -2.7, 32, metal("#c9cdd3", .3), V); caixa(frio, 2, .26, 2, cobre(), 1.9, .36, .9, V, .05); [-.55, 0, .55].forEach((x) => tuboDeCalor(frio, [[1.9 + x, .34, 1.7], [1.9 + x, .34, .4], [2 + x * 1.6, .34, -1], [2.1 + x * 2, .34, -3.9]], .14, V)); parafusos(frio, [[-4.5, -4.2], [4.5, -4.2], [-4.5, 3], [4.5, 3], [.4, 3]], .05);

  // Placa-mãe, virada para cima para mostrar os chips
  const nivel = camada(.9, .7, { nome: "Placa-mãe" }), p = placa(nivel, 9.6, 7.8, 0, -.95, { semente: 447, verde: "#164a55", claro: "#28748a" });
  nucleo(nivel, p, "APU", "8 NÚCLEOS + VÍDEO", 2.25, .2, -.7, "apu", { parte: .56 }); memoria(nivel, p, [[-1.55, -1.5], [-1.55, -.5], [-1.55, .5], [1.95, -1.5], [1.95, -.5], [1.95, .5], [-.45, 1.25, Math.PI / 2], [.75, 1.25, Math.PI / 2]], { nome: "GDDR5", codigo: "1 GB" });
  p.chip("PONTE SUL", "CXD90025G", 1.2, 1.2, 3.6, -.9, null, 4); p.chip("SYSCON", "", .85, .85, -3.7, 1.5, null, 4); p.chip("HDMI", "", .55, .55, -.4, -3.4, null, 4); regulagem(nivel, p, [[-3.4, -2.6], [-4.1, -2.6], [-3.4, -1.2], [-4.1, -1.2], [-3.4, .2]]);
  hdmi(nivel, -.4, .08, -4.72, { peca: "hdmi" }); caixa(nivel, .7, .05, .5, metal("#cfd3d9", .3), -.4, .07, -4.45, "hdmi", .01); rede(nivel, 1.4, .07, -4.7); caixa(nivel, .5, .3, .26, plastico("#26272c", .5), .5, .07, -4.7, null, .04); p.usar(.4, -4.4, 3, .9); miudezas(nivel, p, 165);

  // Fonte, disco rígido e leitor
  const andar = camada(1.02, 2.9, { nome: "Fonte, disco rígido e leitor" });
  fonte(andar, 4.9, .76, 3.9, -2.4, 0, -2.75, { linhas: ["FONTE", "100-240V  50/60Hz", "12V  21A"] }); forca(andar, -4.1, .1, -4.76, { peca: "fonte" });
  caixa(andar, 2.9, .06, 4.1, chapa, -3.35, .06, 1.9, "hd", .02); hd(andar, -3.35, .12, 1.9, { giro: Math.PI / 2, tamanho: "500 GB", nome: "DISCO RÍGIDO" });
  laje(andar, comFuros(redondo(5.3, 6.6, .14, XL, 1.6), redondo(4.1, 3.7, .2, XL + .1, 1.2)), .74, chapa, 0, 0, 0, null, .03); caixa(andar, 4.2, .04, 3.8, escuro, XL + .1, .05, 1.2, null, .01); tubo(andar, .5, .22, metal("#c9cdd3", .2), XL - 1.05, .36, 1.2); tubo(andar, .16, .16, metal("#eef0f3", .1), XL - 1.05, .56, 1.2); leitorOtico(andar, XL - .05, .12, 1.2, 2.2, null, "lente");
  plano(andar, 1.9, .7, etiquetaTecnica(480, 180, ["LEITOR DE BLU-RAY", "CLASS 1 LASER PRODUCT"], { barras: false }), XL + 1.2, .746, 4.1);
  // Placa dos botões, atrás do corte da frente
  const E = "ejetar"; caixa(andar, 1.5, .62, .07, plastico("#1f6a45", .4), CORTE + .05, .08, 4.75, E, .01); [-.42, .42].forEach((x) => { caixa(andar, .1, .5, .16, metal("#d9b25a", .25), CORTE + .05 + x, .14, 4.86, E, .02); caixa(andar, .3, .12, .04, plastico("#1a1b1e", .5), CORTE + .05 + x * .4, .4, 4.79, E, .01); }); caixa(andar, .5, .03, 1.1, plastico("#e9e2cf", .4), CORTE + .05, .1, 4.2, E, .005);

  const cd = camada(1.5, 4.1, { frente: 3.3, nome: "Disco Blu-ray" }); disco(cd, 2.26, rotuloDisco("neve", 2.4, "GOD OF WAR", "BLU-RAY", "#0f1c2ce0", "#ffffff"), XL, 0, 1.6);

  // Tampa: metade brilhante, metade fosca, com a barra de luz no corte
  const tampa = camada(.94, 6.9, { nome: "Tampa" }), corta = (y0, y1, r) => fatia(y0 + .94, y1 + .94, r).map(([z, y]) => [z, y - .94]), esq = CORTE + LARG / 2, dir = LARG / 2 - CORTE;
  perfil(tampa, corta(0, .13, .14), LARG - .28, vao, 0, 0, 0, null, .01); perfil(tampa, corta(.12, 1.04, .1), LARG - .3, escuro, 0, 0, 0, null, .02);
  perfil(tampa, corta(.12, 1.06, 0), esq - .06, piano, CORTE - esq / 2 - .03, 0, 0, null, .035); perfil(tampa, corta(.12, 1.06, 0), dir - .06, fosco, CORTE + dir / 2 + .03, 0, 0, null, .035);
  caixa(tampa, .1, .05, 6.6, luz("#8fd0ff", 2.2), CORTE, 1.0, 2.1, null, .01); perfil(tampa, corta(.14, 1.04, .02).map(([z, y], i) => [i < 2 ? z : z + 10.2, y]), .1, luz("#8fd0ff", 1.6), CORTE, 0, 0, null, .01);
  // Frente: fenda do disco, USB e botões
  caixa(tampa, 4.8, .05, .05, plastico("#2c2d33", .5), XL + .1, .04, 5.2, null, .01); [-.95, -.35].forEach((x) => usb(tampa, x, -.06, 5.18, { cor: "#3f74e6", w: .44 })); [[-2, .5], [-1.5, .5]].forEach(([x, h]) => { caixa(tampa, .05, h, .03, luz("#dfe6f2", .5), x, .34, 5.42, null, .01).rotation.x = .34; });
  letreiro(tampa, "SONY", .3, "#c9ccd6", -4.35, .62, 5.44, { de: "frente", peso: 700, espaco: 4 }).rotation.x = .34;

  return { saida: [-.4, 1.05, -F + .55], piso: [LARG, 10.8], largo: 16.4, alto: 5.8, abre: 12, centro: .9, sobe: 2.4 };
}

export default {
  comodo,
  montar,
  cena: "neve",
  sobre: "Lançado em 2013, vendeu mais de 117 milhões de unidades. A barra de luz na tampa mostra o que ele está fazendo. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2013"], ["Processador", "AMD Jaguar, 8 núcleos de 1,6 GHz"], ["Memória", "8 GB"], ["Jogo", "Blu-ray de até 50 GB"], ["Vendidos", "117,2 milhões"]],
  dentro: [
    "De cima para baixo: a tampa, o disco, o andar da fonte, do disco rígido e do leitor, a placa, a ventoinha com o dissipador e a base.",
    "Processador e vídeo ficam no mesmo chip, encostado no dissipador, do lado de baixo da placa. Aqui a placa aparece virada para cima, para você ver as peças.",
  ],
  defeitos: [
    { titulo: "A luz azul pisca e nada aparece", nome: "Processador", falha: "Solda cansada", peca: "apu", tela: "apagado",
      texto: "O console liga, pisca em azul e desliga sem mostrar imagem. O chip principal pode ter perdido contato com a placa, mas a fonte, o disco rígido e a TV também causam isso.",
      conserto: "Teste outro cabo e outra TV e encaixe o disco rígido de novo. Se a luz azul continuar, uma assistência precisa examinar a solda do chip." },
    { titulo: "A TV fica sem sinal", nome: "Entrada HDMI", falha: "Pinos tortos", peca: "hdmi", tela: "semsinal",
      texto: "É um dos consertos mais pedidos. Um puxão no cabo, ou o cabo encaixado torto, amassa os pinos lá dentro.",
      conserto: "Olhe a entrada com uma lanterna: os pinos devem estar retos e alinhados. Se houver pino torto, a entrada precisa ser trocada por quem sabe soldar." },
    { titulo: "O disco sai sozinho", nome: "Botão de ejetar", falha: "Sensor disparando", peca: "ejetar", tela: "aviso", aviso: ["NENHUM DISCO", "INSERIDO"],
      texto: "No primeiro modelo, o botão não aperta: ele sente o toque do dedo. Um pezinho de borracha embaixo dele pode encostar no sensor, e o console acha que alguém tocou.",
      conserto: "Limpe a frente e apoie o console reto. Se continuar apitando e soltando o disco, a borracha ou a plaquinha do botão precisa de reparo." },
    { titulo: "Faz barulho de turbina", nome: "Ventoinha e dissipador", falha: "Poeira e pasta seca", peca: "ventoinha", tela: "aviso", aviso: ["O CONSOLE ESTÁ", "QUENTE DEMAIS"],
      texto: "A poeira se acumula nas lâminas do dissipador, onde ninguém vê. O ar não passa, o chip esquenta e a ventoinha acelera até parecer um secador.",
      conserto: "Aspire as grades com cuidado. Depois de alguns anos, vale uma limpeza por dentro com troca da pasta térmica." },
    { titulo: "Os jogos demoram e travam", nome: "Disco rígido", falha: "Gasto", peca: "hd", tela: "parado",
      texto: "Todos os jogos são instalados no disco rígido. Com os anos ele fica lento, faz estalos e trava a imagem no meio da partida.",
      conserto: "Salve seus dados em um pendrive e troque o disco. Ele fica embaixo da parte brilhante da tampa, preso por poucos parafusos. Um SSD deixa tudo mais rápido." },
    { titulo: "Não liga nem apita", nome: "Fonte de energia", falha: "Queimou", peca: "fonte", tela: "apagado",
      texto: "A fonte fica dentro do console. Raio, tomada ruim e calor queimam componentes dela, e aí não acende luz nenhuma.",
      conserto: "Teste outro cabo e outra tomada, sem régua. Se nada mudar, peça a troca da fonte. Não abra a caixa preta: ela guarda energia." },
  ],
};
