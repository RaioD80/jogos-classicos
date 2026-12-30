// Nintendo 64, por dentro e por fora.
import { Group, Shape, redondo, comFuros, curvas, rotulo } from "../pecas.js";

function montar({ camada, repetir, caixa, tubo, laje, cabo, letreiro, adesivo, bandeja, encaixe, placa, plastico, liso, metal, ouro, luz, gCaixa, gTubo }) {
  const carvao = plastico("#3d3c42", .46), fundo = plastico("#333238", .5), cinza = plastico("#9a989f", .45), medio = plastico("#6c6a72", .45), vao = liso("#070708", .95), CLARO = "#d5d3da";
  const emPe = (m) => { m.rotation.x = Math.PI / 2; return m; }; // vira a forma para a frente

  // Base, com as quatro entradas de controle
  const base = camada(0, -2.9, { nome: "Base" }), f = 3.7;
  bandeja(base, 10.4, 7.4, 1.6, 1.2, fundo);
  [-3.75, -2, 2, 3.75].forEach((x, i) => {
    emPe(laje(base, redondo(1.24, 1.02, .42), .16, cinza, x, .62, f - .06, null, .05)); emPe(laje(base, redondo(.94, .74, .33), .03, vao, x, .62, f + .09, null, .005));
    emPe(repetir(base, gTubo(.06, .1), metal("#e4e7ea", .2), [[-.2, .1], [.2, .1], [0, -.14]].map(([a, b]) => [a, 0, -b]))).position.set(x, .62, f + .1);
    letreiro(base, String(i + 1), .17, CLARO, x, 1.2, f + .006, { de: "frente" });
  });
  caixa(base, .34, .12, .08, luz("#ff2a1c"), 0, .74, f - .02, null, .03);

  // Placa
  const nivel = camada(.5, -1, { nome: "Placa-mãe" }), p = placa(nivel, 8.8, 5.6, 0, .35, { semente: 91, verde: "#1b5f43", claro: "#2a7f5b" });
  encaixe(nivel, 4.6, 0, -1.35); p.usar(0, -1.35, 5, 1.1);
  p.chip("CPU", "CPU-NUS", 1.35, 1.35, -2.75, .55, null, 4); p.chip("RCP", "RCP-NUS", 1.6, 1.6, -.75, .6, null, 4);
  p.chip("RDRAM", "18-NUS", 1.7, .62, 1.55, .2, "memoria"); p.chip("RDRAM", "18-NUS", 1.7, .62, 1.55, 1.1, "memoria");
  p.chip("VÍDEO", "DENC-NUS", 1, .5, 3.5, .1); p.chip("PIF", "PIF-NUS", 1.05, .5, 3.45, 1.1); p.chip("AMP", "AMP-NUS", .8, .42, -3.7, 2.3);
  caixa(nivel, 2.7, .34, .46, plastico("#24252b", .5), 0, .07, 2.55, null, .03); repetir(nivel, gCaixa(.08, .03, .3, .005), ouro(), Array.from({ length: 15 }, (_, i) => [(i - 7) * .165, .4, 2.55])); p.usar(0, 2.55, 2.9, .7);
  [[-3.9, -1.6, .17, .42], [-3.4, -1.6, .17, .42], [3.3, -1.6, .17, .42], [3.8, -1.6, .17, .42]].forEach((a) => p.capacitor(...a, null));
  p.espalhar(62);

  // Dissipador de alumínio que cobre os chips
  const diss = camada(.84, 1, { nome: "Dissipador" }), al = metal("#c8ccd1", .3);
  laje(diss, comFuros(redondo(8, 2.9, .15, 0, .75), redondo(.7, .5, .1, 3.5, .1)), .09, al, 0, 0, 0, null, .015); repetir(diss, gCaixa(.07, .24, 2.2, .01), al, Array.from({ length: 19 }, (_, i) => [-3.3 + i * .33, .08, .75]));

  // Cartucho de memória da frente
  const pak = camada(1.02, 2.5, { nome: "Jumper Pak" }), j = "jumper";
  caixa(pak, 2.5, .56, 1.15, plastico("#2b2a30", .45), 0, 0, 2.55, j, .06); repetir(pak, gCaixa(.08, .03, .5, .01), plastico("#17171a", .5), Array.from({ length: 13 }, (_, i) => [(i - 6) * .16, .55, 2.36]), j); caixa(pak, .9, .1, .1, plastico("#17171a", .5), 0, .55, 2.98, j, .02);
  letreiro(pak, "JUMPER PAK", .17, CLARO, 0, .56, 2.76, { espaco: 3 }).userData.peca = j;

  // Fonte, que entra por trás como um tijolo
  const fonte = camada(.2, .35, { frente: -2.4, nome: "Fonte" }), F = "fonte", tijolo = plastico("#46454c", .5);
  caixa(fonte, 4.9, 1.3, 1.9, tijolo, 0, 0, -3.3, F, .1); repetir(fonte, gCaixa(.09, .05, 1.5, .02), plastico("#2c2b31", .5), Array.from({ length: 13 }, (_, i) => [-2.1 + i * .18, 1.28, -3.3]), F);
  adesivo(fonte, 1.9, .015, 1.1, rotulo(480, 278, null, 0, { titulo: "NUS-002  12V  3,3V", faixa: .94, fundo: "#d5d4d8", cor: "#34333a", borda: "#8d8c92" }), 1.25, 1.295, -3.3, F);
  caixa(fonte, 1.3, .4, .22, plastico("#1a1a1d", .5), 0, .35, -2.3, F, .03); repetir(fonte, gCaixa(.09, .2, .05, .01), ouro(), [-.4, -.2, 0, .2, .4].map((x) => [x, .45, -2.18]), F);

  // Tampa: corpo arredondado, parte alta do cartucho e os dois pés da frente
  const tampa = camada(1.2, 5, { nome: "Tampa" });
  laje(tampa, redondo(10.4, 7.4, 1.6), 1.02, carvao, 0, -.28, 0, null, .3, 7);
  laje(tampa, redondo(9, 5.6, 2), .98, carvao, 0, .34, -.75, null, .4, 7);
  [-1, 1].forEach((l) => laje(tampa, redondo(2.7, 3.7, 1.25), 1.08, carvao, l * 3.8, 0, 2.15, null, .42, 7));
  laje(tampa, redondo(3.6, 2.4, .5), .82, carvao, 0, 0, 2.62, null, .16, 5);
  // Fenda do cartucho, portinha da memória e botões
  laje(tampa, comFuros(redondo(5.2, 1.32, .3), redondo(4.76, .94, .1)), .06, fundo, 0, 1.3, -1.35, null, .02); caixa(tampa, 4.76, .02, .94, vao, 0, 1.31, -1.35, null, .005); [-1, 1].forEach((l) => { caixa(tampa, 4.7, .03, .44, medio, 0, 1.315, -1.35 + l * .235, null, .01).rotation.x = l * .06; });
  laje(tampa, comFuros(redondo(2.96, 1.5, .2), redondo(2.9, 1.44, .18)), .012, vao, 0, .815, 2.6, null, 0); caixa(tampa, .8, .03, .16, fundo, 0, .81, 3.1, null, .01); letreiro(tampa, "MEMORY EXPANSION", .15, CLARO, 0, .82, 2.5, { espaco: 3 });
  letreiro(tampa, "NINTENDO 64", .4, CLARO, 0, 1.325, .55, { peso: 800, espaco: 4 });
  caixa(tampa, .62, .03, 1, vao, -3, 1.31, -.2, null, .01); caixa(tampa, .54, .22, .5, medio, -3, 1.3, -.42, null, .06); repetir(tampa, gCaixa(.4, .03, .05, .01), fundo, [-.12, 0, .12].map((d) => [-3, 1.51, -.42 + d])); letreiro(tampa, "POWER", .17, CLARO, -3, 1.325, .55, { espaco: 3 });
  laje(tampa, redondo(.76, .76, .2), .16, medio, 3, 1.29, -.2, null, .05); letreiro(tampa, "RESET", .17, CLARO, 3, 1.325, .55, { espaco: 3 });

  // Cartucho dourado, como o da primeira edição do jogo. Dentro dele, a placa com a bateria
  const cart = camada(1.9, 7.1, { nome: "Cartucho" }), dourado = plastico("#b08a35", .3, .08), z = -1.35;
  const forma = new Shape(); forma.moveTo(-2.3, 0); forma.lineTo(2.3, 0); forma.lineTo(2.3, 2); forma.bezierCurveTo(2.2, 2.75, 1.2, 3.05, 0, 3.05); forma.bezierCurveTo(-1.2, 3.05, -2.2, 2.75, -2.3, 2);
  emPe(laje(cart, forma, .8, dourado, 0, 0, z - .4, null, .08, 4)).position.y = 0;
  repetir(cart, gCaixa(.1, .7, .03, .01), plastico("#8f6e27", .4), [-1, 1].flatMap((l) => [0, 1].map((i) => [l * (1.95 + i * .16), .16, z + .405])));
  adesivo(cart, 3.3, 1.85, .02, rotulo(990, 555, "campo", 6.4, { titulo: "OCARINA OF TIME", fundo: "#6d1414", cor: "#ffe08a", borda: "#e6c873", faixa: .24 }), 0, .72, z + .4);
  caixa(cart, 3.9, 1.9, .06, plastico("#1b5f43", .4), 0, .05, z, null, .01); caixa(cart, 1.5, .8, .12, plastico("#1c1d20", .5), -.9, .8, z + .06, null, .02);
  emPe(tubo(cart, .5, .14, metal("#d3d7dc", .16), 1, 1.2, z + .02, "bateria", .5, .05)); emPe(tubo(cart, .36, .02, metal("#b9bec6", .3), 1, 1.2, z + .155, "bateria"));
  [-1, 1].forEach((l) => caixa(cart, .14, .5, .03, metal("#e4e7ea", .2), 1 + l * .32, 1.2 - (l > 0 ? .7 : -.2), z + .15, "bateria", .005));

  // Controle de três pontas, com o fio até a primeira entrada
  const chao = camada(0, -2.9, { nome: "Controle" }), g = new Group(); g.position.set(2.1, .04, 6.6); g.rotation.y = -.12; g.scale.setScalar(.74); chao.add(g);
  const s = curvas([-3.2, 1.4], [-1.5, 2.1, 1.5, 2.1, 3.2, 1.4], [4.6, .9, 4.6, -.6, 4.2, -1.7], [4, -3.4, 2.7, -3.4, 2.5, -1.8], [2.3, -.9, 1.2, -.8, 1, -1.5], [.9, -4, -.9, -4, -1, -1.5], [-1.2, -.8, -2.3, -.9, -2.5, -1.8], [-2.7, -3.4, -4, -3.4, -4.2, -1.7], [-4.6, -.6, -4.6, .9, -3.2, 1.4]);
  laje(g, s, 1.05, cinza, 0, 0, 0, null, .34, 7);
  [[1.36, .46], [.46, 1.36]].forEach(([w, d]) => caixa(g, w, .26, d, medio, -2.9, .96, .1, null, .09));
  laje(g, comFuros(redondo(1.9, 1.9, .55), redondo(1.3, 1.3, .62)), .1, medio, 0, 1.02, .55, null, .03); tubo(g, .64, .03, vao, 0, 1.03, .55);
  tubo(g, .15, .5, plastico("#8b8991", .4), 0, 1.03, .55, "alavanca", .3); tubo(g, .5, .16, plastico("#8b8991", .4), 0, 1.5, .55, "alavanca", .44, .07); tubo(g, .3, .02, plastico("#75737b", .5), 0, 1.655, .55, "alavanca");
  const botao = (x, z, r, cor, letra, tam) => { tubo(g, r, .2, plastico(cor, .28, .03), x, 1, z, null, r, .08); if (letra) letreiro(g, letra, tam, "#ffffff", x, 1.205, z, { peso: 800 }); };
  botao(0, -.72, .3, "#b3261d"); botao(1.55, .05, .4, "#1f7a3c", "B", .42); botao(2.2, .85, .4, "#1f49b8", "A", .42);
  [[0, -.52, "▴"], [.52, 0, "▸"], [0, .52, "▾"], [-.52, 0, "◂"]].forEach(([x, dz, seta]) => botao(3.15 + x, dz - .45, .25, "#d9a012", seta, .3));
  letreiro(g, "START", .17, "#4c4a52", 0, 1.056, -1.2, { espaco: 2 });
  cabo(chao, [[2.2, .5, 5.2], [2.1, .35, 4.7], [.6, .14, 4.7], [-1.6, .12, 5.3], [-3.6, .16, 5.2], [-3.9, .45, 4.4], [-3.75, .62, 3.75]], .1, plastico("#2c2b30", .5));

  return { piso: [10.4, 7.4], largo: 14.6, alto: 9.2, abre: 11, centro: .5, sobe: 1.35 };
}

export default {
  montar,
  cena: "campo",
  sobre: "Lançado em 1996, continuou no cartucho e já veio com quatro entradas de controle. Role a página para desmontar o console e arraste para girar.",
  dentro: [
    "De cima para baixo: o cartucho, a tampa, o Jumper Pak, a fonte que entra por trás, o dissipador de alumínio, a placa e a base.",
    "O RCP, criado pela Silicon Graphics, desenha os cenários em 3D e ainda processa o som. A memória tem 4 MB e dobra com o cartucho de expansão, que entra no lugar do Jumper Pak.",
  ],
  defeitos: [
    { titulo: "A luz acende, mas a tela fica preta", peca: "jumper", tela: "apagado",
      texto: "O Jumper Pak completa o circuito da memória. Sem ele, ou com ele mal encaixado, o console liga e não mostra nada.",
      conserto: "Abra a portinha da frente, tire o Jumper Pak, limpe os contatos com álcool isopropílico e encaixe até o fim." },
    { titulo: "O personagem anda devagar ou torto", peca: "alavanca", tela: "controle",
      texto: "Por dentro da alavanca, plástico raspa em plástico. Com o uso ela vira pó, fica mole e já não chega até o fim do curso.",
      conserto: "Troque o miolo da alavanca por um novo. Existem versões com engrenagens de metal." },
    { titulo: "O jogo trava no meio", peca: "encaixe", tela: "parado",
      texto: "Um contato sujo ou um cartucho mal encaixado interrompe a leitura, e a imagem congela.",
      conserto: "Limpe os contatos do cartucho e do encaixe com álcool isopropílico e espere secar." },
    { titulo: "O console não liga", peca: "fonte", tela: "apagado",
      texto: "A fonte é um bloco que se encaixa atrás do console. Com a idade ela perde força ou deixa de funcionar.",
      conserto: "Encaixe de novo e teste com a fonte de outro Nintendo 64. Trocar o bloco inteiro resolve sem abrir o console." },
    { titulo: "Aparecem riscos e manchas na imagem", peca: "memoria", tela: "riscado",
      texto: "Os chips de memória esquentam bastante. Com solda trincada ou defeito, os desenhos saem corrompidos.",
      conserto: "Se houver cartucho de expansão, teste sem ele e com o Jumper Pak. Depois confira a solda e o contato com o dissipador." },
    { titulo: "O jogo salvo sumiu", peca: "bateria", tela: "aviso", aviso: ["NENHUM JOGO", "SALVO"],
      texto: "Em Ocarina of Time, o progresso fica em uma memória mantida por uma pilha dentro do cartucho. Depois de uns 20 anos ela acaba, e tudo se apaga.",
      conserto: "Troque a pilha, uma CR2032 com terminais soldados. O que estava salvo se perde na troca." },
  ],
};
