// Xbox One X, deitado: uma laje preta apoiada em outra menor, com câmara de vapor.
import { redondo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, abertura } from "../pecas-modernas.js";
import { marca, leitorDeFenda, radio } from "./xones.js";
import comodo from "../comodos/xone.js";

const LARG = 11.32, PROF = 9.06, ALTO = 2.26, F = PROF / 2, B = .72, XL = -2.7, ZL = 1.72; // B: altura da parte de baixo. XL e ZL: leitor.

function montar(kit) {
  const k = modernas(kit), { camada, repetir, caixa, tubo, laje, letreiro, impresso, bandeja, disco, placa, parafusos, plastico, liso, metal, prateado, gCaixa, frontal, nucleo, memoria, miudezas, regulagem, aletas, cobre, ventoinha, hd, fonte, hdmi, usb, rede, forca, respiro } = k;
  const fosco = plastico("#1d1d20", .62, .16), escuro = plastico("#121214", .6, .1), vao = liso("#040405", .95), A = "apu", R = "regula", H = ALTO - B, zf = -2.35;

  // Parte de baixo, recuada, que faz a de cima parecer solta no ar
  const base = camada(0, -2.6, { nome: "Base" }); laje(base, redondo(LARG - 1.2, PROF - 1.1, .3), .12, escuro, 0, 0, 0, null, .03); bandeja(base, LARG - .8, PROF - .7, .1, B, escuro); laje(base, redondo(LARG - 1.3, PROF - 1.2, .2), .04, metal("#b7bcc3", .34), 0, .17, 0, null, .01); [-1, 1].forEach((l) => respiro(base, 30, 2, .24, l * (LARG / 2 - .398), .42, -.1, { de: "lado", r: .07 }));

  const nivel = camada(.28, -.7, { nome: "Placa-mãe" }), p = placa(nivel, 9.9, 7.8, 0, -.1, { semente: 1787, verde: "#1d2f3d", claro: "#33607c" });
  nucleo(nivel, p, "APU", "6 TERAFLOPS", 2.4, .7, zf + .35, A, { parte: .66 }); memoria(nivel, p, [[-1.35, zf - .7], [-1.35, zf + .35], [-1.35, zf + 1.4], [2.75, zf - .7], [2.75, zf + .35], [2.75, zf + 1.4], [-.55, zf + 2.4, Math.PI / 2], [.28, zf + 2.4, Math.PI / 2], [1.11, zf + 2.4, Math.PI / 2], [1.94, zf + 2.4, Math.PI / 2]], { nome: "GDDR5", codigo: "12 GB", w: .62, d: .82 });
  p.chip("PONTE SUL", "X863", 1.1, 1.1, -3, .4, null, 4); p.chip("NAND", "8 GB", .85, .65, -3, 1.7, null, 2); regulagem(nivel, p, [[4.1, -2.1], [4.1, -1.2], [4.1, -.3], [4.1, .6]]); [[4.1, -2.1], [4.1, -1.2], [4.1, -.3], [4.1, .6]].forEach(([x, zz]) => { caixa(nivel, .3, .1, .36, plastico("#17181b", .4), x - .62, p.T, zz, R, .02); caixa(nivel, .22, .02, .3, metal("#cfd3d9", .3), x - .62, p.T + .1, zz, R, .004); }); p.chip("ENERGIA", "NCP", .62, .62, 3.5, 1.5, R, 4); p.usar(-3.9, 2.9, 1.3, 1.8); radio(k, nivel, -3.6, .13, 2.7);
  const z = -F + .5; hdmi(nivel, -.2, .08, z, { peca: "hdmi" }); caixa(nivel, .7, .05, .5, metal("#cfd3d9", .3), -.2, .07, z + .28, "hdmi", .01); hdmi(nivel, .7, .08, z); [-1.1, -1.9].forEach((x) => usb(nivel, x, .07, z, { lado: -1, cor: "#3f74e6" })); rede(nivel, 2.7, .07, z); caixa(nivel, .6, .4, .22, plastico("#e9e6dd", .5), 1.7, .07, z, null, .04); p.usar(.4, z + .35, 6.4, .7); miudezas(nivel, p, 165);

  // A turbina empurra o ar por dentro das lâminas, direto para trás
  const frio = camada(.52, 1.1, { nome: "Câmara de vapor e turbina" }), V = "ventoinha"; caixa(frio, 5, .16, 3.5, cobre(), .7, 0, zf, null, .06); aletas(frio, 4.8, .78, 3.3, .7, .16, zf, 32, metal("#ccd1d7", .3), null, { base: .04 }); caixa(frio, 4.9, .04, 3.4, metal("#aeb3ba", .34), .7, .96, zf, null, .012); parafusos(frio, [[-1.5, zf - 1.4], [2.9, zf - 1.4], [-1.5, zf + 1.4], [2.9, zf + 1.4]], 1);
  ventoinha(frio, 1.62, .92, -3.55, .04, zf, { peca: V, cor: "#1a1b1f", corPas: "#2b2d33", radial: true, marca: "12V" });

  const andar = camada(.74, 2.9, { nome: "Leitor, disco rígido e fonte" }); leitorDeFenda(k, andar, XL, ZL, 4.6); hd(andar, 1.68, .02, 1.65, { giro: Math.PI / 2, w: 3.7, d: 2.6, tamanho: "1 TB" }); [-1, 1].forEach((l) => caixa(andar, .1, .46, 3.6, plastico("#26272c", .55), 1.68 + l * 1.36, 0, 1.65, "hd", .03)); fonte(andar, 2.1, .94, 7.4, 4.25, 0, -.25, { linhas: ["FONTE", "100-240V", "245W"] }); forca(andar, 4.25, .16, -F + .5, { peca: "fonte" });
  const cd = camada(1.36, 4.6, { frente: 3, nome: "Disco Blu-ray" }); disco(cd, 2.26, rotuloDisco("mar", 2.6, "SEA OF THIEVES", "BLU-RAY", "#0b2f3ae0", "#ffe9b0"), XL, 0, ZL);

  // A laje de cima é maior e cobre a fenda do disco
  const tampa = camada(B, 8, { nome: "Tampa" }), f = F; laje(tampa, redondo(LARG, PROF, .1), H - .36, fosco, 0, .36, 0, null, .035, 3); laje(tampa, comFuros(redondo(LARG - .3, PROF - .3, .1), redondo(LARG - .7, PROF - .7, .1)), .4, fosco, 0, 0, 0, null, .03); frontal(tampa, comFuros(abertura(LARG - .3, .4, 0, 0, .04), abertura(4.95, .15, XL, .04, .07)), .16, fosco, 0, .19, f - .3, null, .02); caixa(tampa, 5.1, .28, .06, vao, XL, .1, f - .27);
  repetir(tampa, gCaixa(.1, .5, .06, .02), vao, Array.from({ length: 34 }, (_, i) => [-4.2 + i * .255, .62, -F + .005])); hdmi(tampa, -.2, .02, -F + .16); usb(tampa, 4.7, .1, f - .16, { cor: "#3f74e6" }); tubo(tampa, .08, .04, plastico("#3a3b41", .5), 4.05, .21, f - .14, null, .08, .015).rotation.x = Math.PI / 2;
  tubo(tampa, .34, .05, plastico("#2a2b30", .4), 4.85, .95, f - .01, null, .34, .02).rotation.x = Math.PI / 2; impresso(tampa, marca(), .48, .48, "#e9edf6", 4.85, .95, f + .044, { de: "frente" }); letreiro(tampa, "XBOX ONE X", .3, "#3f4148", -3.6, H + .002, 3.7, { peso: 700, espaco: 5 }); [-1, 1].forEach((l) => letreiro(tampa, "|", .3, "#46484f", 0, H + .002, -.2 + l * .001, { peso: 300 }).rotation.set(-Math.PI / 2, 0, 0));

  return { saida: [-.2, .44, -F + .1], piso: [LARG - .6, PROF - .5], largo: 17.6, alto: 6.2, abre: 12.2, centro: .9, sobe: 2.2 };
}

export default {
  comodo,
  fonteDaSala: false,
  montar,
  cena: "mar",
  sobre: "Lançado em 2017 como o console mais forte da época, com jogos em 4K de verdade. Para esfriar tanta força em uma caixa fina, ganhou uma câmara de vapor, como a das placas de vídeo de computador.",
  ficha: [["Lançamento", "2017"], ["Processador", "AMD, 8 núcleos de 2,3 GHz"], ["Memória", "12 GB"], ["Jogo", "Blu-ray de até 50 GB"], ["Mudou", "Vídeo de 6 teraflops, contra 1,3 do primeiro, e 12 GB de memória em vez de 8"]],
  dentro: [
    "De cima para baixo: a tampa, o disco, o andar do leitor, do disco rígido e da fonte, a câmara de vapor com a turbina, a placa e a base.",
    "A câmara de vapor é uma chapa oca com um pouco de água. O calor do chip vira vapor, corre até as lâminas, esfria e volta a ser água.",
  ],
  defeitos: [
    { titulo: "Desliga no meio do jogo", nome: "Chip principal", falha: "Pasta térmica seca", peca: "apu", tela: "apagado",
      texto: "O calor chega à câmara de vapor por uma camada fina de pasta. Depois de anos ela endurece, sobra um vão de ar e o console se apaga para não queimar.",
      conserto: "Limpe primeiro as grades de trás. Se continuar, uma assistência troca a pasta e as almofadas térmicas, que precisam ter a espessura certa." },
    { titulo: "Liga e apaga em seguida", nome: "Reguladores de energia", falha: "Um deles queimou", peca: "regula", tela: "piscando",
      texto: "A luz acende, a turbina dá uma volta e tudo se apaga. Estas peças dividem a energia para o chip, e basta uma em curto para o console desistir.",
      conserto: "Tire tudo o que estiver ligado nele e teste outra tomada. Se não mudar, a troca é feita com microscópio, em uma assistência." },
    { titulo: "Não dá nenhum sinal", nome: "Fonte de energia", falha: "Queimou", peca: "fonte", tela: "apagado",
      texto: "No primeiro Xbox One a fonte ficava de fora, e trocar levava um minuto. Aqui ela está dentro do console, e é preciso abrir tudo para chegar nela.",
      conserto: "Tire da tomada por dez segundos, para a fonte se rearmar, e tente direto na parede. Se nada acender, a peça sai inteira e é trocada por outra." },
    { titulo: "A TV fica sem sinal", nome: "Saída HDMI", falha: "Suja ou amassada", peca: "hdmi", tela: "semsinal",
      texto: "Imagem em 4K exige um contato perfeito. Poeira, ferrugem ou um pino torto bastam para a TV perder o sinal, às vezes só nos jogos mais pesados.",
      conserto: "Use um cabo HDMI de alta velocidade, encaixado em HDMI OUT. Limpe a saída com ar. Se ela estiver frouxa, precisa ser trocada na placa." },
    { titulo: "Os jogos demoram para abrir", nome: "Disco rígido", falha: "Lento ou gasto", peca: "hd", tela: "aviso", aviso: ["CARREGANDO"],
      texto: "Os jogos em 4K são enormes, e o disco rígido comum não acompanha. Gasto, ele demora ainda mais, estala e começa a travar o jogo.",
      conserto: "Um SSD ligado na entrada USB acelera bastante, sem abrir nada. Se o disco estala, passe os jogos para outro antes que ele pare." },
    { titulo: "Faz barulho de turbina", nome: "Turbina", falha: "Poeira nas pás", peca: "ventoinha", tela: "tremendo",
      texto: "Uma turbina só empurra o ar por dentro das lâminas e joga tudo para trás. Com poeira no caminho, ela precisa girar no máximo.",
      conserto: "Deixe um palmo livre atrás do console e aspire as grades. Ligado em pé, ele também precisa de espaço dos dois lados." },
  ],
};
