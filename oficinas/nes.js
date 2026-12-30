// Nintendo de 8 bits (NES), por dentro e por fora.
import { Group, redondo, comFuros, rotulo } from "../pecas.js";
import { COMODOS } from "../comodos.js";

const LARG = 9.6, PROF = 7.6;

function montar({ camada, repetir, caixa, tubo, laje, perfil, mola, letreiro, adesivo, bandeja, blindagem, tomada, placa, plastico, liso, metal, ouro, luz, gCaixa }) {
  const claro = plastico("#adabab", .5), escuro = plastico("#5a5960", .52), preto = plastico("#1f1e22", .5), botao = plastico("#9b969a", .45), vao = liso("#08080a", .95), VERMELHO = "#c8202c";
  const f = PROF / 2;

  // Base, com liga, reset e as entradas dos controles na frente
  const base = camada(0, -2.9, { nome: "Base" });
  bandeja(base, LARG - .24, PROF - .24, .14, 1.36, escuro);
  const fb = f - .12;
  caixa(base, 2.85, .62, .06, plastico("#4d4a51", .55), -2.75, .42, fb, null, .03);
  [[-3.35, "POWER"], [-2.05, "RESET"]].forEach(([x, nome]) => { caixa(base, 1.1, .44, .22, botao, x, .51, fb + .06, null, .05); letreiro(base, nome, .19, VERMELHO, x, .73, fb + .175, { de: "frente", peso: 800, espaco: 3 }); });
  tubo(base, .09, .06, luz("#ff2a1c"), -4.35, .73, fb).rotation.x = Math.PI / 2;
  [[1.95, "1"], [3.35, "2"]].forEach(([x, n]) => {
    tomada(base, 1.12, .8, x, .44, fb, [[-.3, .16], [-.1, .16], [.1, .16], [.3, .16], [-.3, -.1], [-.1, -.1], [.1, -.1]], { r: .06 });
    letreiro(base, n, .26, VERMELHO, x, .29, fb + .012, { de: "frente", peso: 800 });
  });

  // Placa
  const nivel = camada(.56, -1, { nome: "Placa-mãe" }), p = placa(nivel, 8.7, 6.4, 0, 0, { semente: 41, verde: "#1f6a45", claro: "#2f8a5c" });
  p.chip("CPU", "RP2A03G", 2.3, .7, -2.75, .7); p.chip("PPU", "RP2C02G-0", 2.3, .7, -.1, .7, "ppu");
  p.chip("RAM", "LH2A16", 1.3, .56, -2.9, 2.1); p.chip("RAM", "LH2A16", 1.3, .56, -1.2, 2.1); p.chip("TRAVA", "3193A", 1.15, .56, 2.5, .8, "trava"); p.chip("74LS373", "", 1.1, .48, .5, 2.1);
  caixa(nivel, .7, .3, .24, metal("#dfe2e6", .2), 2.2, .07, 2.1, null, .1); p.usar(2.2, 2.1, .9, .5); // cristal
  // Conector de 72 contatos, onde o cartucho entra deitado
  const c = "conector", xc = -1.15, zc = -2.3;
  caixa(nivel, 5.6, .3, .95, plastico("#232329", .5), xc, .07, zc, c, .03); caixa(nivel, 5.6, .24, .95, plastico("#232329", .5), xc, .62, zc, c, .03); caixa(nivel, 5.6, .8, .3, plastico("#232329", .5), xc, .07, zc - .32, c, .03);
  [-1, 1].forEach((l) => caixa(nivel, .2, .79, .95, plastico("#232329", .5), xc + l * 2.7, .07, zc, c, .03));
  repetir(nivel, gCaixa(.075, .05, .72, .01), ouro(), Array.from({ length: 34 }, (_, i) => xc + (i - 16.5) * .15).flatMap((x) => [[x, .37, zc + .12], [x, .57, zc + .12]]), c);
  p.usar(xc, zc, 5.9, 1.2);
  // Módulo de energia: caixa de metal aberta, com o regulador e o capacitor grande
  const xm = 3.1, zm = -1.75, chapa = metal("#bcc1c7", .32);
  caixa(nivel, 2.1, .05, 2.6, chapa, xm, .08, zm, null, .01); [-1, 1].forEach((l) => caixa(nivel, .05, .74, 2.6, chapa, xm + l * 1.03, .08, zm, null, .01)); [-1, 1].forEach((l) => caixa(nivel, 2.1, .74, .05, chapa, xm, .08, zm + l * 1.28, null, .01));
  p.regulador(xm + .5, zm - .85); p.capacitor(xm - .4, zm - .3, .36, .82); p.capacitor(xm + .45, zm + .25, .22, .56); p.capacitor(xm - .35, zm + .65, .18, .42); p.usar(xm, zm, 2.4, 2.9);
  p.espalhar(58);

  // Blindagem, com janelas para o conector e o módulo de energia
  const blind = camada(.68, 1.05, { nome: "Blindagem" });
  blindagem(blind, 8.4, 6.1, .36, [redondo(8, 2.75, .1, 0, -1.6)], [[-3.7, .5, 25, 2], [-3.7, 1.9, 25, 3]]);

  // Gaveta que abaixa o cartucho, com as duas molas
  const gaveta = camada(1.42, 3, { nome: "Gaveta" }), g = "gaveta", carvao = plastico("#2f2e34", .5);
  laje(gaveta, comFuros(redondo(5.7, 5.4, .1, 0, 0), redondo(3.4, 1.6, .1, 0, 1.2), redondo(3.4, 1.3, .1, 0, -1)), .1, carvao, xc, 0, .55, g);
  [-1, 1].forEach((l) => { caixa(gaveta, .14, .72, 5.4, carvao, xc + l * 2.78, .02, .55, g, .03); mola(gaveta, .11, .62, 7, xc + l * 3.05, .05, -1.3, g); tubo(gaveta, .06, .8, metal(), xc + l * 3.05, 0, -1.3, g); repetir(gaveta, gCaixa(.05, .05, 4.8, .02), carvao, [.2, .36, .52].map((y) => [xc + l * 2.87, y, .55]), g); });
  caixa(gaveta, 2.6, .12, .5, carvao, xc, 0, 3.45, g, .04); caixa(gaveta, .7, .3, .16, metal("#c9cdd2", .25), xc, .1, 3.2, g, .03);

  // Cartucho deitado, que sai pela frente
  const cart = camada(1.56, 3.75, { frente: 3.4, nome: "Cartucho" }), cinza = plastico("#8d898f", .5);
  caixa(cart, 5, .66, 5.3, cinza, xc, 0, .5, null, .06);
  repetir(cart, gCaixa(.62, .05, .1, .02), escuro, Array.from({ length: 13 }, (_, i) => [xc - 2.05, .64, -1.5 + i * .3]));
  caixa(cart, 4.9, .04, .5, escuro, xc, .64, 2.85, null, .015);
  adesivo(cart, 3.7, .02, 4.2, rotulo(888, 1008, "blocos", 1.1, { titulo: "SUPER MARIO BROS.", fundo: "#1c3f94", cor: "#ffb14a", faixa: .15 }), xc + .55, .66, .25);

  // Tampa: metade de cima clara, faixa preta de ventilação e a portinhola
  const tampa = camada(1.36, 6.7, { nome: "Tampa" }), H = 1.98;
  perfil(tampa, [[-f, 0], [f, 0], [f, H], [-f, H]], LARG, claro, 0, 0, 0, null, .07);
  caixa(tampa, 1.72, H + .015, PROF + .03, preto, 2.55, 0, 0, null, .04);
  repetir(tampa, gCaixa(.09, .06, 6.7, .02), plastico("#2c2b30", .5), Array.from({ length: 9 }, (_, i) => [2.55 + (i - 4) * .175, H, -.1]));
  // Portinhola: placa que dobra da frente para cima
  const porta = plastico("#b3b1b1", .48);
  perfil(tampa, [[f - 2.3, H - .02], [f - 2.3, H + .05], [f + .06, H + .05], [f + .06, .36], [f - .04, .36], [f - .04, H - .02]], 6, porta, -1.62, 0, 0, null, .025);
  caixa(tampa, 6.06, .03, .05, vao, -1.62, H + .002, f - 2.35, null, .005); caixa(tampa, 6, .05, .03, vao, -1.62, .3, f + .005, null, .005);
  letreiro(tampa, "Nintendo", .46, VERMELHO, -3.15, 1.24, f + .062, { de: "frente", peso: 800 });
  letreiro(tampa, "ENTERTAINMENT SYSTEM", .2, VERMELHO, -1.18, 1.17, f + .062, { de: "frente", peso: 700, espaco: 4 });


  return { saida: [-2.6, .8, -PROF / 2], porta: [1.95, .84, PROF / 2], piso: [LARG, PROF], largo: 13.6, alto: 6.6, abre: 9.6, centro: 1.6, sobe: 1.9 };
}

export default {
  comodo: COMODOS.nes,
  montar,
  cena: "blocos",
  sobre: "Lançado no Japão em 1983 como Famicom, ganhou esta forma nos Estados Unidos em 1985. No Brasil, muita gente jogou em clones como o Phantom System. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "1983 no Japão, 1985 nos EUA"], ["Processador", "Ricoh 2A03, 1,79 MHz"], ["Memória", "2 KB, mais 2 KB de vídeo"], ["Jogo", "Cartucho"], ["Vendidos", "61,9 milhões"]],
  dentro: [
    "De cima para baixo: a tampa com a portinhola, o cartucho deitado, a gaveta que abaixa ele, a blindagem de metal, a placa e a base.",
    "A CPU comanda o jogo e a PPU desenha a imagem. Cada uma tem só 2 KB de memória. O chip de trava confere se o cartucho é original e da mesma região.",
  ],
  defeitos: [
    { titulo: "A luz e a tela piscam sem parar", nome: "Conector de 72 contatos", falha: "Sujo ou frouxo", peca: "conector", tela: "piscando",
      texto: "É o defeito mais famoso deste console. O conector de 72 contatos fica sujo ou frouxo, o chip de trava não reconhece o cartucho e reinicia tudo, de novo e de novo.",
      conserto: "Limpe os contatos do cartucho e do conector com álcool isopropílico. Se continuar, troque o conector, que sai sem solda. Evite soprar o cartucho: a umidade oxida os contatos." },
    { titulo: "O jogo de outro país não abre", nome: "Chip de trava", falha: "Recusa jogos de outra região", peca: "trava", tela: "piscando",
      texto: "O chip de trava só aceita cartuchos da mesma região. Um jogo europeu em um console americano fica reiniciando.",
      conserto: "Muita gente desliga a trava levantando a perna 4 do chip. O console passa a aceitar jogos das outras regiões." },
    { titulo: "O cartucho não para abaixado", nome: "Gaveta do cartucho", falha: "Trava gasta ou torta", peca: "gaveta", tela: "apagado",
      texto: "A gaveta tem uma trava com mola que segura o cartucho no lugar. Gasta ou torta, ela solta, e o jogo perde o contato.",
      conserto: "Limpe a gaveta e troque as molas se estiverem frouxas. Na montagem, a lingueta dela precisa prender embaixo da placa." },
    { titulo: "O console não liga", nome: "Regulador de energia", falha: "Queimou", peca: "regulador", tela: "apagado",
      texto: "O regulador transforma a energia da fonte nos 5 volts que os chips usam. Quando queima, nada recebe energia.",
      conserto: "Teste a fonte primeiro. Se ela estiver boa, troque o regulador, um 7805." },
    { titulo: "Uma faixa escura passa pela imagem", nome: "Capacitores", falha: "Secaram com o tempo", peca: "capacitores", tela: "tremendo",
      texto: "O capacitor grande do módulo de energia seca com os anos e deixa de alisar a corrente. A sujeira elétrica vai parar na imagem.",
      conserto: "Troque os capacitores por novos, com os mesmos valores." },
    { titulo: "Faltam pedaços da imagem", nome: "Chip de imagem (PPU)", falha: "Parou de desenhar direito", peca: "ppu", tela: "riscado",
      texto: "A PPU desenha o cenário e os personagens. Se ela ou a memória dela falha, aparecem riscos e partes do jogo somem.",
      conserto: "Limpe o cartucho e o conector primeiro, porque o sintoma é parecido. Se for a PPU, só trocando o chip por um de outra placa." },
  ],
};
