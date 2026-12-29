// Nintendo de 8 bits (NES) simplificado, por dentro e por fora.
import { textura, redondo } from "../modelo3d.js";
import { pintarCena } from "../tela.js";

const LARG = 9.6, PROF = 7.6;

function montar({ camada, mat, chip, capacitor, metal, ouro, bloco, tubo, laje, bandeja, placaVerde, blindagem, furinhos, adesivo }) {
  const claro = () => mat("#aba3a2"), escuro = () => mat("#575360"), preto = () => mat("#1d1c22");

  // Base, com liga, reset e as entradas dos controles na frente
  const base = camada(0, -2.8), f = 3.55;
  bandeja(base, 9.1, 7.1, .12, 1.24, escuro());
  [-3.35, -2.2].forEach((x) => bloco(base, .95, .42, .14, mat("#8d8791"), x, .5, f + .02));
  bloco(base, .16, .16, .1, mat("#ff4b3e"), -4.15, .62, f + .02);
  [1.75, 3.05].forEach((x) => { bloco(base, 1.05, .74, .08, preto(), x, .34, f + .02); for (let i = 0; i < 7; i++) bloco(base, .09, .09, .06, ouro(), x + (i % 4 - 1.5) * .2 + (i > 3 ? .1 : 0), i > 3 ? .56 : .78, f + .05); });
  [[-3.9, -2.9], [3.9, -2.9], [-3.9, 2.9], [3.9, 2.9]].forEach(([x, z]) => tubo(base, .18, .5, escuro(), x, .14, z, null, .22));

  // Placa
  const placa = camada(.6, -.9);
  placaVerde(placa, 8.2, 5.8, 0, .1);
  chip(placa, "CPU", 2.1, -2.7, .9, null, .7);
  chip(placa, "PPU", 2.1, -.2, .9, "ppu", .7);
  chip(placa, "RAM", 1.2, -2.7, 2.1);
  chip(placa, "RAM", 1.2, -.2, 2.1);
  chip(placa, "TRAVA", 1.2, 2.1, .9, "trava", .5);
  // Conector de 72 contatos, onde o cartucho entra deitado
  bloco(placa, 5.4, .72, .8, mat("#2c2d34"), -1.1, .04, -2.2, "conector");
  bloco(placa, 5, .16, .04, mat("#0b0b0d"), -1.1, .42, -1.79, "conector");
  for (let i = 0; i < 24; i++) [[.03, .34, .76, -2.2], [.1, .06, .44, -1.78]].forEach(([h, d, y, z]) => bloco(placa, .09, h, d, ouro(), -1.1 + (i - 11.5) * .2, y, z, "conector"));
  // Módulo de energia, com o regulador e o capacitor grande
  bloco(placa, 1.9, .1, 2.2, metal(), 2.95, .04, -1.55); bloco(placa, .08, .7, 2.2, metal(), 3.86, .1, -1.55); bloco(placa, 1.9, .7, .08, metal(), 2.95, .1, -2.61);
  bloco(placa, .6, .42, .22, preto(), 3.3, .16, -2.35, "regulador"); bloco(placa, .6, .72, .06, mat("#8b919c", { metalness: .6, roughness: .4 }), 3.3, .16, -2.5, "regulador");
  capacitor(placa, 2.55, -1.75, .32, .62); capacitor(placa, 3.3, -1.2, .2, .45);

  // Blindagem, com janela para o conector e o módulo de energia
  const blind = camada(.7, .7);
  blindagem(blind, 8, 5.6, .36, redondo(7.6, 2.3, .1, 0, -1.55)); furinhos(blind, 9, -3.2, .43, 1.1); furinhos(blind, 9, -3.2, .43, 2.1);

  // Gaveta que abaixa o cartucho
  const gaveta = camada(1.3, 2.3), g = "gaveta";
  bloco(gaveta, 5.3, .08, 5, mat("#34333c"), -1.1, 0, .5, g);
  [-3.7, 1.5].forEach((x) => bloco(gaveta, .12, .5, 5, mat("#34333c"), x, .06, .5, g));
  bloco(gaveta, 2.4, .1, .5, mat("#34333c"), -1.1, 0, 3.05, g); bloco(gaveta, .5, .34, .12, metal(), -1.1, .06, 2.85, g);

  // Cartucho deitado, que sai pela frente
  const cart = camada(1.42, 2.7, 3.3);
  bloco(cart, 4.7, .62, 4.7, mat("#77737d"), -1.1, 0, .4);
  for (let i = 0; i < 5; i++) bloco(cart, .5, .05, .1, mat("#5b5763"), -2.9, .61, 1.3 + i * .28);
  adesivo(cart, 3.1, .02, 3.6, textura(620, 720, (c, w, h) => pintarCena(c, w, h, "blocos", 1.1)), -.6, .62, .6);

  // Tampa
  const tampa = camada(1.24, 5.6);
  bloco(tampa, LARG, 1.85, PROF, claro(), 0, 0, 0);
  bloco(tampa, 1.7, 1.87, PROF + .04, preto(), 2.6, 0, 0);
  for (let i = 0; i < 7; i++) bloco(tampa, 1.4, .06, .3, mat("#8d8791"), 2.6, 1.86, -3.2 + i * .62);
  // Portinhola do cartucho
  bloco(tampa, 5.9, 1.2, .06, mat("#b8b0af"), -1.5, .42, PROF / 2); bloco(tampa, 5.9, .06, 1.7, mat("#b8b0af"), -1.5, 1.83, PROF / 2 - .85);
  bloco(tampa, 5.9, .07, .06, escuro(), -1.5, 1.83, PROF / 2 - 1.72); bloco(tampa, 5.9, .06, .08, escuro(), -1.5, .36, PROF / 2);

  return { largo: 13.4, alto: 7.6, abre: 7.4, centro: 1.4, sobe: 1.3 };
}

export default {
  montar,
  cena: "blocos",
  sobre: "Lançado no Japão em 1983 como Famicom, ganhou esta forma nos Estados Unidos em 1985. No Brasil, muita gente jogou em clones como o Phantom System. Role a página para desmontar o console e arraste para girar.",
  dentro: [
    "De cima para baixo: a tampa com a portinhola, o cartucho deitado, a gaveta que abaixa ele, a blindagem de metal, a placa e a base.",
    "A CPU comanda o jogo e a PPU desenha a imagem. Cada uma tem só 2 KB de memória. O chip de trava confere se o cartucho é original e da mesma região.",
  ],
  defeitos: [
    { titulo: "A luz e a tela piscam sem parar", peca: "conector", tela: "piscando",
      texto: "É o defeito mais famoso deste console. O conector de 72 contatos fica sujo ou frouxo, o chip de trava não reconhece o cartucho e reinicia tudo, de novo e de novo.",
      conserto: "Limpe os contatos do cartucho e do conector com álcool isopropílico. Se continuar, troque o conector, que sai sem solda. Evite soprar o cartucho: a umidade oxida os contatos." },
    { titulo: "O jogo de outro país não abre", peca: "trava", tela: "piscando",
      texto: "O chip de trava só aceita cartuchos da mesma região. Um jogo europeu em um console americano fica reiniciando.",
      conserto: "Muita gente desliga a trava levantando a perna 4 do chip. O console passa a aceitar jogos das outras regiões." },
    { titulo: "O cartucho não para abaixado", peca: "gaveta", tela: "apagado",
      texto: "A gaveta tem uma trava com mola que segura o cartucho no lugar. Gasta ou torta, ela solta, e o jogo perde o contato.",
      conserto: "Limpe a gaveta e troque as molas se estiverem frouxas. Na montagem, a lingueta dela precisa prender embaixo da placa." },
    { titulo: "O console não liga", peca: "regulador", tela: "apagado",
      texto: "O regulador transforma a energia da fonte nos 5 volts que os chips usam. Quando queima, nada recebe energia.",
      conserto: "Teste a fonte primeiro. Se ela estiver boa, troque o regulador, um 7805." },
    { titulo: "Uma faixa escura passa pela imagem", peca: "capacitores", tela: "tremendo",
      texto: "O capacitor grande do módulo de energia seca com os anos e deixa de alisar a corrente. A sujeira elétrica vai parar na imagem.",
      conserto: "Troque os capacitores por novos, com os mesmos valores." },
    { titulo: "Faltam pedaços da imagem", peca: "ppu", tela: "riscado",
      texto: "A PPU desenha o cenário e os personagens. Se ela ou a memória dela falha, aparecem riscos e partes do jogo somem.",
      conserto: "Limpe o cartucho e o conector primeiro, porque o sintoma é parecido. Se for a PPU, só trocando o chip por um de outra placa." },
  ],
};
