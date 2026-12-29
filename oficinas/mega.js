// Mega Drive simplificado, por dentro e por fora.
import { textura, redondo, escrito, } from "../modelo3d.js";
import { pintarCena } from "../tela.js";

function montar({ camada, mat, chip, capacitor, metal, ouro, bloco, tubo, laje, bandeja, placaVerde, blindagem, furinhos, encaixe, adesivo }) {
  const preto = () => mat("#25252b"), fosco = () => mat("#17171b"), cinza = () => mat("#3b3b45");

  // Base, com as janelas dos controles
  const base = camada(0, -2.6);
  bandeja(base, 10.8, 8, 1, 1.1, preto());
  [-3.3, -1.4].forEach((x) => bloco(base, 1.6, .62, .06, fosco(), x, .3, 3.99));
  [[-4.3, -3], [4.3, -3], [-4.3, 2.8], [4.3, 2.8]].forEach(([x, z]) => tubo(base, .18, .5, preto(), x, .14, z, null, .22));

  // Placa
  const placa = camada(.58, -.6);
  placaVerde(placa, 9.4, 6.6, 0, 0);
  encaixe(placa, 4.6, .6, -.9);
  chip(placa, "68000", 3.1, -2.1, .7, null, .85);
  chip(placa, "VDP", 1.4, .8, .8, "vdp", 1.3);
  chip(placa, "VRAM", 1.1, 2.4, .5, "vdp", .5); chip(placa, "VRAM", 1.1, 2.4, 1.3, "vdp", .5);
  chip(placa, "Z80", 1.8, -1.5, 2, null, .6); chip(placa, "SOM", 1.1, .4, 2.3, null, .5); chip(placa, "RAM", 1.3, 2.4, 2.3, null, .5);
  // Reguladores presos ao dissipador
  bloco(placa, 2.2, .95, .12, mat("#8b919c", { metalness: .6, roughness: .4 }), -3.3, .04, -2.9, "regulador");
  [-3.8, -2.8].forEach((x) => { bloco(placa, .56, .5, .2, fosco(), x, .3, -2.74, "regulador"); [-.16, 0, .16].forEach((p) => bloco(placa, .05, .3, .05, metal(), x + p, .04, -2.72, "regulador")); });
  [[-1.5, -2.7, .26, .75], [-.7, -2.7, .22, .6], [0, -2.7, .22, .6]].forEach((c) => capacitor(placa, ...c));
  // Volume do fone de ouvido
  bloco(placa, .6, .32, 1.9, mat("#4a4d57"), -4.2, .04, .7, "volume"); bloco(placa, .14, .03, 1.6, fosco(), -4.2, .36, .7, "volume"); bloco(placa, .26, .42, .22, mat("#8f8f9c"), -4.2, .34, 1, "volume");
  // Entradas dos controles
  [-3.3, -1.4].forEach((x) => { bloco(placa, 1.4, .56, .6, mat("#6f757f", { metalness: .5, roughness: .4 }), x, .04, 3.2, "portas"); for (let i = 0; i < 9; i++) bloco(placa, .07, .07, .06, ouro(), x + (i % 5 - 2) * .2 + (i > 4 ? .1 : 0), i > 4 ? .2 : .38, 3.52, "portas"); });

  // Blindagem
  const blind = camada(.7, 1.2);
  blindagem(blind, 7.4, 5.6, .34, redondo(5, 1.1, .1, .6, .9 - 1.8));
  furinhos(blind, 8, -2.8, .41, .8); furinhos(blind, 8, -2.8, .41, 1.8);

  // Tampa, com o disco em volta do encaixe
  const tampa = camada(1.1, 3.9);
  laje(tampa, redondo(10.8, 8, 1), .8, preto(), 0, 0, 0, null, .12);
  laje(tampa, redondo(10, 6.8, 1), .32, mat("#2c2c34"), 0, .76, -.35, null, .1);
  tubo(tampa, 3.25, .36, fosco(), .6, 1.04, -.6, null, 3.4); tubo(tampa, 2.95, .08, cinza(), .6, 1.38, -.6); tubo(tampa, 2.6, .06, preto(), .6, 1.44, -.6);
  bloco(tampa, 4.3, .03, .95, mat("#050506"), .6, 1.49, -.9);
  adesivo(tampa, 1.9, .02, .42, escrito("16 BITS", "#25252b", "#ffd23f", 512, 113), .6, 1.5, .75);
  bloco(tampa, .5, .04, 1.9, mat("#050506"), -4.1, 1.06, .4); bloco(tampa, .44, .2, .36, mat("#8f8f9c"), -4.1, 1.08, .8);
  bloco(tampa, .9, .16, .5, mat("#c8c8d2"), -3.9, 1.06, -2.4); bloco(tampa, .8, .14, .5, mat("#b3271f"), -3.9, 1.06, 2.2);
  bloco(tampa, 2.6, .07, .05, mat("#b3271f"), 3, .36, 4);

  // Cartucho, com o canto de cima arredondado
  const cart = camada(2.55, 6.2);
  bloco(cart, 4, 1.7, .72, fosco(), .6, 0, -.9); bloco(cart, 3.5, .35, .72, fosco(), .6, 1.7, -.9);
  [-1, 1].forEach((l) => { const t = tubo(cart, .35, .72, fosco(), .6 + l * 1.65, 1.35, -.9); t.rotation.x = Math.PI / 2; });
  adesivo(cart, 3.1, 1.45, .02, textura(640, 300, (c, w, h) => pintarCena(c, w, h, "looping", 3.75)), .6, .32, -.53);

  return { largo: 14.4, alto: 7.4, abre: 8.6, centro: 1.6, sobe: 1.6 };
}

export default {
  montar,
  cena: "looping",
  sobre: "Lançado no Japão em 1988, chegou ao Brasil em 1990 pela Tectoy. Role a página para desmontar o console e arraste para girar.",
  dentro: [
    "De cima para baixo: o cartucho, a tampa com o disco e o volume do fone, a blindagem de metal, a placa e a base.",
    "O 68000 comanda o jogo e é o mesmo processador do primeiro Macintosh. O Z80 cuida do som e o VDP desenha a imagem. A memória principal tem 64 KB.",
  ],
  defeitos: [
    { titulo: "O jogo não abre ou aparecem blocos", peca: "encaixe", tela: "blocos",
      texto: "É o defeito mais comum. Os contatos do encaixe ou do cartucho estão sujos ou oxidados, e o console lê dados errados.",
      conserto: "Limpe os contatos dos dois com álcool isopropílico e espere secar." },
    { titulo: "O console não liga", peca: "regulador", tela: "apagado",
      texto: "Dois reguladores entregam os 5 volts da placa. Uma fonte errada, com o polo trocado, pode queimar os dois.",
      conserto: "Confira a fonte: 9 volts, com o negativo no centro. Se ela estiver certa, troque os reguladores, do tipo 7805." },
    { titulo: "O som do fone chia ou some", peca: "volume", tela: "mudo",
      texto: "Este modelo tem um volume só para o fone. A poeira entra na fenda e o controle deslizante perde o contato.",
      conserto: "Aplique limpa-contatos na fenda e mexa o volume várias vezes, de ponta a ponta." },
    { titulo: "A imagem fica embaralhada", peca: "vdp", tela: "riscado",
      texto: "O VDP monta a imagem usando duas memórias só dele, as VRAM. Se uma falha, surgem riscos e desenhos trocados.",
      conserto: "Limpe o encaixe primeiro, porque o sintoma é parecido. Depois teste e troque as memórias de vídeo." },
    { titulo: "O controle não responde", peca: "portas", tela: "controle",
      texto: "De tanto encaixar e puxar o controle, a solda das entradas trinca, e os botões param de chegar ao jogo.",
      conserto: "Teste outro controle. Se continuar igual, refaça a solda da entrada na placa." },
    { titulo: "A imagem ondula e o som chia", peca: "capacitores", tela: "tremendo",
      texto: "Com os anos, os capacitores secam e deixam de alisar a energia. A sujeira elétrica aparece na imagem e no som.",
      conserto: "Troque os capacitores por novos, com os mesmos valores." },
  ],
};
