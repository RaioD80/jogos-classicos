// PlayStation 2 (primeiro modelo), deitado, por dentro e por fora.
import { Group, redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { COMODOS } from "../comodos.js";

const LARG = 11.2, PROF = 6.9, XL = 2.2; // XL: centro do leitor

function montar({ camada, repetir, caixa, tubo, laje, letreiro, bandeja, blindagem, tomada, disco, leitorOtico, placa, plastico, liso, metal, ouro, luz, gCaixa, gTubo }) {
  const preto = plastico("#25252b", .46, .14), fosco = plastico("#151518", .6), grafite = plastico("#2a2a31", .45), vao = liso("#050506", .95), CLARO = "#b9bcc6";
  const f = PROF / 2;

  // Base
  const base = camada(0, -2.8, { nome: "Base" });
  bandeja(base, LARG - .3, PROF - .7, .12, 1.02, preto);
  repetir(base, gCaixa(.05, .6, .1, .02), fosco, [-1, 1].flatMap((l) => Array.from({ length: 20 }, (_, i) => [l * (LARG / 2 - .14), .26, -2.4 + i * .25])));

  // Placa, com a bateria do relógio
  const nivel = camada(.38, -1, { nome: "Placa-mãe" }), p = placa(nivel, 10.1, 5.7, 0, 0, { semente: 113, verde: "#1a5748", claro: "#287a66" });
  p.chip("EMOTION ENGINE", "CXD9542GB", 1.9, 1.9, -1.45, .1, null, 4); p.chip("GS", "CXD2934GB", 1.7, 1.7, 1.05, .1, null, 4);
  p.chip("RDRAM", "16 MB", 1.3, .56, -1.9, 1.85); p.chip("RDRAM", "16 MB", 1.3, .56, -.3, 1.85); p.chip("IOP", "CPU DO PS1", 1.15, 1.15, -3.9, .3, null, 4); p.chip("SPU2", "SOM", 1, 1, -3.9, 1.8, null, 4); p.chip("BIOS", "", 1.15, .5, 1.3, 1.95);
  const b = "bateria"; tubo(nivel, .62, .14, plastico("#1c1c20", .5), 3.7, .07, 1.2, b); tubo(nivel, .5, .13, metal("#d6dade", .16), 3.7, .18, 1.2, b, .5, .05); caixa(nivel, .2, .03, 1.3, metal("#e4e7ea", .2), 3.7, .31, 1.2, b, .01); letreiro(nivel, "+", .5, "#8b9099", 3.5, .315, 1.2).userData.peca = b; p.usar(3.7, 1.2, 1.5, 1.5);
  [[2.7, -2.2, .17, .42], [3.2, -2.2, .17, .42], [3.7, -2.2, .17, .42], [-2.7, -2.2, .17, .42], [-3.2, -2.2, .17, .42]].forEach((a) => p.capacitor(...a, null));
  caixa(nivel, 1.5, .4, .6, metal("#c6cacf", .28), .2, .07, -2.4, null, .03); p.usar(.2, -2.4, 1.7, .8);
  p.espalhar(84);

  const blind = camada(.6, .85, { nome: "Blindagem" });
  blindagem(blind, 10.2, 5.7, .34, [redondo(1.6, 1.6, .1, 3.7, 1.2)], [[-4.6, 1.2, 24, 4], [-4.6, -2.4, 30, 2]]);

  // Andar de cima: fonte, ventoinha e leitor
  const andar = camada(1.02, 2.5, { nome: "Fonte e leitor" }), F = "fonte", q = placa(andar, 4.4, 4.1, -3.15, .75, { semente: 29, verde: "#a07a42", claro: "#b48f55", peca: F });
  q.transformador(-3.2, .4, 1.3, F); q.capacitor(-4.55, .2, .46, .86, F); [[-1.6, -.4], [-1.6, .4], [-2, 1.35]].forEach(([x, z]) => q.capacitor(x, z, .24, .6, F));
  caixa(andar, 1.5, .66, .1, metal("#aeb3ba", .3), -3.2, .07, 1.5, F, .01); caixa(andar, .1, .66, 1.6, metal("#aeb3ba", .3), -2.25, .07, .2, F, .01); q.usar(-3.2, 1.5, 1.7, .4); q.usar(-2.25, .2, .4, 1.8);
  tubo(andar, .11, .62, liso("#e9e1cf", .15), -4.2, .2, 2.15, F).rotation.z = Math.PI / 2; [-4.24, -4.72].forEach((x) => { tubo(andar, .135, .14, metal("#dfe2e6", .2), x, .2, 2.15, F).rotation.z = Math.PI / 2; }); q.usar(-4.5, 2.15, .9, .4); caixa(andar, .8, .5, .5, liso("#e9e5da", .5), -2, .07, 2.3, F, .03); q.usar(-2, 2.3, 1, .7); q.espalhar(16);
  // Ventoinha em pé, no fundo
  const v = "ventoinha", zv = -2.35, xv = -3.4, cx = plastico("#232329", .5);
  const quadro = laje(andar, comFuros(redondo(1.9, 1.62, .1), circulo(.72)), .5, cx, xv, .81, zv - .25, v, .03); quadro.rotation.x = Math.PI / 2;
  const miolo = tubo(andar, .3, .34, plastico("#35353d", .45), xv, .81, zv - .15, v); miolo.rotation.x = Math.PI / 2;
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, eixo = new Group(); eixo.position.set(xv, .81, zv); eixo.rotation.z = a; andar.add(eixo); const pa = caixa(eixo, .42, .06, .42, plastico("#3f3f48", .4), .5, -.03, 0, v, .02); pa.rotation.x = .6; }
  // Leitor de DVD, sem a tampa de metal
  laje(andar, comFuros(redondo(6, 5.9, .15, XL, 0), redondo(3.8, 2.4, .1, XL + .75, -.2)), .46, metal("#b4b8be", .34), 0, 0, 0, null, .03); laje(andar, comFuros(redondo(5.6, 5.5, .12, XL, 0), redondo(3.8, 2.4, .1, XL + .75, -.2)), .05, grafite, 0, .45, 0, null, .015); caixa(andar, 3.9, .05, 2.5, fosco, XL + .75, .06, -.2, null, .01);
  tubo(andar, .52, .3, metal("#c9cdd3", .2), XL - 1.75, .42, -.2); tubo(andar, .16, .2, metal("#eef0f3", .1), XL - 1.75, .7, -.2);
  leitorOtico(andar, XL + .75, .2, -.2, 3.6, null, "lente");
  // Cabo chato da lente
  const fita = plastico("#d9d3c2", .4, .03); caixa(andar, 1.3, .02, .74, fita, XL + 1.75, .34, -.2, null, .005); const dobra = tubo(andar, .1, .74, fita, XL + 2.4, .44, -.57); dobra.rotation.x = Math.PI / 2; caixa(andar, .8, .02, .74, fita, XL + 2, .53, -.2, null, .005);
  // Botões de ligar e abrir, com o cabinho deles
  const bt = "botoes"; caixa(andar, 1, .56, .08, plastico("#1f5c3a", .4), 4.88, .1, 2.72, bt, .01); [4.64, 5.12].forEach((x) => caixa(andar, .3, .26, .16, plastico("#d8d6d0", .4), x, .25, 2.82, bt, .03)); caixa(andar, .4, .02, 1, fita, 4.88, .09, 2.2, bt, .005);

  // Gaveta, que sai pela frente com o disco
  const gaveta = camada(1.98, 3.5, { frente: 3, nome: "Gaveta e disco" }), G = "gaveta";
  laje(gaveta, comFuros(redondo(5.1, 5.7, .3, XL, 0), redondo(1.2, 2.9, .5, XL, .5)), .14, grafite, 0, -.24, 0, G, .03); laje(gaveta, comFuros(circulo(2.52, XL, -.2), circulo(2.36, XL, -.2)), .06, grafite, 0, -.11, 0, G, .015);
  caixa(gaveta, 5.7, .64, .16, preto, XL, -.46, 2.95, G, .04); caixa(gaveta, 5.3, .05, .02, fosco, XL, -.12, 3.035, G, .005); letreiro(gaveta, "PlayStation 2", .24, CLARO, XL, -.3, 3.034, { de: "frente", peso: 700, espaco: 1 }).userData.peca = G;
  repetir(gaveta, gCaixa(.08, .1, .12, .01), plastico("#e4e0d4", .4), Array.from({ length: 22 }, (_, i) => [XL - 2.58, -.24, -2.6 + i * .22]), G);
  disco(gaveta, 2.3, rotuloDisco("praia", 2.4, "SAN ANDREAS", "DVD", "#14101ce0", "#ffffff"), XL, -.05, -.2);

  // Tampa: a metade de cima avança sobre a de baixo
  const tampa = camada(1.02, 7, { nome: "Tampa" });
  caixa(tampa, LARG - .3, .82, PROF - .7, preto, 0, 0, 0, null, .05); caixa(tampa, LARG, 1.24, PROF, preto, 0, .8, 0, null, .07);
  repetir(tampa, gCaixa(.13, .05, PROF - .5, .02), fosco, Array.from({ length: 21 }, (_, i) => [-5.25 + i * .25, 2.02, 0])); letreiro(tampa, "PS2", 1.15, "#4f7fd6", 2.7, 2.045, .4, { peso: 800, espaco: 10 });
  repetir(tampa, gCaixa(LARG - .2, .05, .04, .01), fosco, [.98, 1.16, 1.34, 1.52, 1.7, 1.88].map((y) => [0, y, f])); caixa(tampa, 5.9, .76, .05, preto, XL, 1.08, f + .01, null, .03); letreiro(tampa, "PlayStation 2", .24, CLARO, XL, 1.45, f + .04, { de: "frente", espaco: 1 });
  // Frente de baixo: cartões, controles, USB e os botões
  const fb = f - .35;
  [-4.2, -2.35].forEach((x) => { caixa(tampa, 1.76, .3, .04, grafite, x, .51, fb, null, .015); caixa(tampa, 1.6, .18, .06, vao, x, .57, fb, null, .02); tomada(tampa, 1.62, .38, x, .08, fb + .01, [-.56, -.43, -.3, -.13, 0, .13, .3, .43, .56].map((a) => [a, 0]), { r: .15, fundo: .07 }); });
  [.2, .8].forEach((x) => { caixa(tampa, .42, .2, .05, vao, x, .3, fb, null, .02); caixa(tampa, .34, .05, .03, liso("#dedad0", .5), x, .37, fb + .02, null, .01); }); caixa(tampa, .3, .18, .05, vao, 1.4, .31, fb, null, .02); repetir(tampa, gCaixa(.05, .5, .04, .01), fosco, Array.from({ length: 12 }, (_, i) => [2.1 + i * .16, .16, fb]));
  [[4.72, "#2fae6a"], [5.2, "#3f74e6"]].forEach(([x, cor]) => { caixa(tampa, .38, .34, .07, grafite, x, .26, fb + .01, null, .03); caixa(tampa, .2, .06, .03, luz(cor, .7), x, .49, fb + .045, null, .01); });

  return { saida: [-2.4, .8, -PROF / 2 + .3], porta: [-4.2, 1.3, PROF / 2 - .3], piso: [LARG - .3, PROF - .7], largo: 14.6, alto: 6.4, abre: 10.4, centro: 1.2, sobe: 2 };
}

export default {
  comodo: COMODOS.ps2,
  montar,
  cena: "praia",
  sobre: "Lançado no Japão em 2000, é o console mais vendido da história, com mais de 155 milhões de unidades. Este é o primeiro modelo. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2000"], ["Processador", "Emotion Engine, 294 MHz"], ["Memória", "32 MB, mais 4 MB de vídeo"], ["Jogo", "DVD de 4,7 GB"], ["Vendidos", "Mais de 155 milhões"]],
  dentro: [
    "De cima para baixo: a tampa, a gaveta com o disco, o andar da fonte, da ventoinha e do leitor de DVD, a blindagem, a placa e a base.",
    "A memória principal tem 32 MB, 16 vezes a do PlayStation. O processador do console anterior também está na placa, e é por isso que ele roda os jogos antigos.",
  ],
  defeitos: [
    { titulo: "Aparece erro de leitura do disco", nome: "Lente do leitor", falha: "Suja ou gasta", peca: "lente", tela: "aviso", aviso: ["ERRO AO LER", "O DISCO"],
      texto: "É o defeito mais famoso deste console. A lente suja ou gasta não consegue ler o disco. Às vezes ela lê CD e não lê DVD.",
      conserto: "Teste outro disco. Depois limpe a lente com um cotonete e álcool isopropílico, sem apertar. Se não resolver, troque a lente." },
    { titulo: "O console não liga", nome: "Fonte de energia", falha: "Queimou", peca: "fonte", tela: "apagado",
      texto: "A fonte fica dentro do console e tem um fusível. Um pico de energia queima ele ou outra peça da placa.",
      conserto: "Teste outro cabo e veja se a chave de trás está ligada. A fonte pode dar choque mesmo desligada, então deixe essa parte para um técnico." },
    { titulo: "O botão de ligar não responde", nome: "Placa dos botões", falha: "Cabinho rasgado ou solto", peca: "botoes", tela: "apagado",
      texto: "Os botões da frente se ligam à placa por um cabinho chato e frágil. É fácil rasgar ou desencaixar ele ao abrir o console.",
      conserto: "Encaixe o cabinho de novo. Se estiver rasgado, troque a peça, que é barata." },
    { titulo: "A gaveta do disco não abre", nome: "Gaveta do disco", falha: "Correia frouxa ou trilho sujo", peca: "gaveta", tela: "aviso", aviso: ["SEM DISCO"],
      texto: "A gaveta corre em trilhos, puxada por um motor pequeno. Correia frouxa, sujeira ou engrenagem gasta fazem ela emperrar.",
      conserto: "Limpe e lubrifique os trilhos e troque a correia. Não force a gaveta com a mão." },
    { titulo: "O relógio volta para o começo", nome: "Bateria do relógio", falha: "Acabou", peca: "bateria", tela: "aviso", aviso: ["01/01/2000", "00:00", "ACERTE O RELOGIO"],
      texto: "Uma bateria pequena mantém a data e a hora com o console desligado. Quando acaba, ele pede o ajuste toda vez.",
      conserto: "Troque a bateria, uma CR2032 comum. Os jogos salvos não se perdem, porque ficam no cartão de memória." },
    { titulo: "O console esquenta e o jogo trava", nome: "Ventoinha", falha: "Cheia de poeira", peca: "ventoinha", tela: "parado",
      texto: "A ventoinha puxa ar para resfriar os chips. Com poeira nas pás e nas grades, o ar não passa e o calor sobe.",
      conserto: "Limpe a ventoinha e as grades com pincel e ar comprimido, e deixe espaço livre em volta do console." },
  ],
};
