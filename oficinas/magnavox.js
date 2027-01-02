// Odyssey da Magnavox, de 1972: o primeiro videogame do mundo. Sem chip nenhum: doze plaquinhas de encaixe fazem tudo.
import { Group, redondo, circulo, comFuros, sorteio } from "../pecas.js";
import { portateis } from "../pecas-portateis.js";
import { antigas, lenha } from "../pecas-antigas.js";
import { magnavox as controle } from "../controles-antigos.js";
import comodo from "../comodos/sala72.js";
import "../cenas/tenis.js";

const LARG = 12, PROF = 7.2, F = PROF / 2, BEIRA = 1.3, CARTAO = 2.3;

// Uma plaquinha em pé no soquete. Com a mesma semente, saem peças iguais: é o caso dos quatro geradores de quadrado.
function plaquinha(k, pai, x, z, nome, peca, semente, w = 1.9) {
  const r = sorteio(semente), g = k.grupo(pai, x, .07, z), { repetir, caixa, gTubo, plastico, metal } = k, R = Math.PI / 2, lugar = (n, y0, y1) => Array.from({ length: n }, (_, i) => [(i + .5) / n * (w - .3) - (w - .3) / 2 + (r() - .5) * .12, y0 + r() * (y1 - y0), .06]);
  caixa(g, w * .9, .2, .26, plastico("#1b1a1c", .5), 0, 0, 0, peca, .02); caixa(g, w, 1.06, .07, plastico(peca === "antena" ? "#9a7238" : "#b58a4a", .62, .05), 0, .12, 0, peca, .012); k.repetir(g, k.gCaixa(.06, .02, .02, .003), metal("#dfe2e6", .3), Array.from({ length: 9 }, (_, i) => [(i - 4) * w * .09, .24, .045]), peca);
  repetir(g, gTubo(.055, .26), plastico("#c9a06a", .5), lugar(5, .4, .92).map(([a, b, c]) => [a + .13, b, c + .04, 0, 0, R]), peca); repetir(g, gTubo(.057, .03), plastico("#b8352a", .4), lugar(5, .4, .92).map(([a, b, c]) => [a + .06, b, c + .04, 0, 0, R]), peca);
  repetir(g, gTubo(.1, .17, .1, .02), metal("#cfd3d8", .26), lugar(3, .42, .86).map(([a, b, c]) => [a, b, c - .01, 0, R]), peca); repetir(g, gTubo(.11, .06, .11, .02), plastico("#d9742a", .4), lugar(2, .44, .84).map(([a, b, c]) => [a, b, c, 0, R]), peca);
  const t = k.letreiro(g, nome, .19, "#fff4d8", 0, 1.06, .05, { de: "frente", peso: 800, espaco: 1 }); t.userData.peca = peca; return g;
}

function montar(kit) {
  const k = portateis(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, placa, parafusos, letreiro, plastico, liso, metal, borracha, pilha, contato, gCaixa, gTubo } = k, branco = plastico("#efeadb", .34, .04), preto = plastico("#1e1c1e", .44, .12), fosco = plastico("#131214", .6), pau = lenha(k, { cor: "#7c4522", escuro: "#3a1c0a", claro: "#b5743c", semente: 72, rough: .36, u: 9, v: 3.6 }), vao = liso("#060607", .95), contorno = (s, r = 1.1) => redondo(LARG - s, PROF - s, Math.max(.1, r - s / 2));

  const base = camada(0, -2.7, { nome: "Caixa branca" }); laje(base, contorno(.1), .14, branco, 0, .12, 0, null, .05); laje(base, comFuros(contorno(0), contorno(.34)), BEIRA - .2, branco, 0, .2, 0, null, .08, 4); laje(base, comFuros(contorno(.2), contorno(.96)), .08, fosco, 0, BEIRA - .14, 0, null, .01); repetir(base, gTubo(.36, .14), borracha("#17171a"), [[-4.8, -2.5], [4.8, -2.5], [-4.8, 2.5], [4.8, 2.5]].map(([x, z]) => [x, 0, z]));
  [[-.3, -2.02, 6.4, .1], [-.3, 2.02, 6.4, .1]].forEach(([x, z, w, d]) => caixa(base, w, .74, d, branco, x, .24, z, null, .02)); [-3.5, 2.9].forEach((x) => caixa(base, .1, .74, 4.1, branco, x, .24, 0, null, .02)); v.corredica(base, 3.9, .27, .4, { emPe: true, cor: "#d9742a" }); letreiro(base, "CANAL", .22, "#8a8474", 3.9, .275, -.3, { espaco: 1 });
  const tras = new Group(); tras.position.z = -F; tras.rotation.y = Math.PI; base.add(tras); [[-3.4, .24], [1.9, .3], [4, .3]].forEach(([x, r]) => tubo(tras, r, .06, fosco, x, .74, .02).rotation.x = Math.PI / 2);
  const pilhas = camada(0, -1.5, { nome: "Seis pilhas médias" }); [-2.4, -.3, 1.8].forEach((x, i) => [-.95, .95].forEach((z) => pilha(pilhas, x, .7, z, .43, 1.62, { lado: i % 2 ? -1 : 1, peca: "pilhas", faixa: "#c8342a" }))); [-2.4, -.3, 1.8].forEach((x) => [[-1.84, 1], [1.84, -1]].forEach(([z, l]) => contato(pilhas, x, .7, z, .36, { lado: l, peca: "contatos" })));

  // Placa principal: o conector do cartão na frente e as plaquinhas em três filas
  const nivel = camada(1.28, .1, { nome: "Placa-mãe" }), p = placa(nivel, 11, 6.3, 0, 0, { semente: 1972, verde: "#a67a3c", claro: "#c99a58", peca: "placa" });
  [[["VERTICAL", "vertical", 5], ["HORIZONTAL", "horizontal", 6], ["SOMA", "soma", 7]], [["LINHA", "linha", 9], ["BOLA", "bola", 9], ["JOGADOR 1", "jogador", 9], ["JOGADOR 2", "jogador2", 9]], [["VAI E VOLTA", "volta", 12], ["CURVA", "curva", 12], ["ENCONTRO", "portas", 14]]].forEach((fila, f) => fila.forEach(([nome, peca, s], i) => { const x = f === 1 ? -3.75 + i * 2.5 : f ? [-3.9, -1.4, 3.6][i] : -3.8 + i * 2.4, z = -2.35 + f * 1.55; plaquinha(k, nivel, x, z, nome, peca, s); p.usar(x, z, 2.1, .7); }));
  v.modulador(nivel, 3.8, p.T, -2.2, { w: 1.9, d: 1, h: .74, nome: "TV" }); p.usar(3.8, -2.2, 2, 1.5); caixa(nivel, 4.3, .74, .62, preto, .2, p.T, CARTAO, "conector", .04); caixa(nivel, 3.9, .02, .2, vao, .2, p.T + .735, CARTAO, "conector", .004); [-.17, .17].forEach((d) => repetir(nivel, gCaixa(.09, .03, .1, .006), metal("#dcae4c", .25), Array.from({ length: 22 }, (_, i) => [-1.7 + i * .181, p.T + .74, CARTAO + d]), "conector")); p.usar(.2, CARTAO, 4.6, 1);
  [[-4.6, 1.9], [-4, 2.4], [-3.2, 1.9], [3.4, 2.2], [4.4, 2]].forEach(([x, z], i) => p.capacitor(x, z, .17 + i % 2 * .06, .4)); p.espalhar(34);

  // Tampa preta com o painel que imita madeira e a abertura do cartão
  const tampa = camada(BEIRA, 4.1, { nome: "Tampa" }), fenda = () => redondo(3.9, .36, .05, .2, CARTAO); laje(tampa, comFuros(contorno(.5), contorno(.86)), 1.24, preto, 0, .02, 0, null, .04); laje(tampa, comFuros(contorno(.5), fenda()), .16, preto, 0, 1.2, 0, null, .07, 4);
  laje(tampa, redondo(10.3, 3.5, .34, 0, -1.25), .05, metal("#d2d5d9", .28), 0, 1.345, 0, null, .012); laje(tampa, redondo(10.1, 3.3, .28, 0, -1.25), .03, pau, 0, 1.385, 0, null, .01); letreiro(tampa, "ODYSSEY", .84, "#f6efdc", 3.22, 1.42, -1.14, { peso: 900, espaco: 4 }); letreiro(tampa, "MAGNAVOX", .26, "#f0d9a8", 3.22, 1.42, -2.16, { peso: 700, espaco: 8 }); tubo(tampa, .42, .03, fosco, -4.2, 1.41, -1.2); v.giratorio(tampa, -4.2, 1.43, -1.2, .32, { alto: .2, topo: "#d4d7db" }); letreiro(tampa, "CENTRO", .2, "#f0d9a8", -4.2, 1.42, -.52, { espaco: 1 });
  laje(tampa, comFuros(redondo(4.5, .96, .16, .2, CARTAO), redondo(4, .46, .06, .2, CARTAO)), .08, fosco, 0, 1.35, 0, null, .025); letreiro(tampa, "CARTÃO DO JOGO", .2, "#efe6cf", .2, 1.37, 1.4, { espaco: 2 }); parafusos(tampa, [], 0);

  // O cartão é o botão de ligar: só tem contatos e uns fios que religam o circuito
  const cartao = camada(1.5, 5.7, { nome: "Cartão do jogo" }), cg = k.grupo(cartao, .2, .2, CARTAO), laranja = plastico("#e0672a", .4, .04); cg.rotation.x = -.05; caixa(cg, 3.5, .8, .09, plastico("#b58a4a", .6, .05), 0, 0, 0, "cartao", .01); repetir(cg, gCaixa(.1, .46, .012, .003), metal("#dcae4c", .25), Array.from({ length: 18 }, (_, i) => [-1.53 + i * .18, .04, .052]), "cartao");
  caixa(cg, 3.7, 1.9, .2, laranja, 0, .72, 0, "cartao", .08); caixa(cg, 3.3, 1.24, .02, plastico("#f5ecd4", .5), 0, 1.06, .1, "cartao", .03); letreiro(cg, "3", 1, "#1f5f63", -1.1, 1.66, .125, { de: "frente", peso: 900 }); letreiro(cg, "TÊNIS", .46, "#c8502a", .5, 1.8, .125, { de: "frente", peso: 900, espaco: 2 }); letreiro(cg, "ODYSSEY", .2, "#3a2a1c", .5, 1.36, .125, { de: "frente", peso: 700, espaco: 4 });
  return { saida: [3.4, .74, -F], piso: [LARG, PROF], largo: 15, alto: 6, abre: 9.6, centro: 1.7, sobe: 1.2 };
}

export default {
  comodo,
  montar,
  // Os dois controles, com o fio até a parte de trás
  controle: (k, g) => [[-4.7, 7.5, .28, [[-5.25, .5, 5.5], [-6.6, .11, 4.6], [-7.5, .11, 1.6], [-7.3, .11, -3], [-5.6, .2, -4.8], [-4, .74, -3.7]]], [5.5, 7.4, -.3, [[6.1, .5, 5.4], [7.2, .11, 4.4], [7.8, .11, 1], [7.4, .11, -3.6], [3, .11, -5.2], [-1, .2, -4.9], [-1.9, .74, -3.7]]]].forEach(([x, z, giro, fio]) => { const c = k.grupo(g, x, 0, z, giro, .94); controle(k, c); k.cabo(g, fio, .1, k.plastico("#1a1717", .5)); }),
  cena: "tenis",
  sobre: "O primeiro videogame da história, de 1972. Ele só desenha três quadrados e uma linha, sem som e sem placar. A quadra é uma folha de plástico que a família grudava na TV. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "Setembro de 1972, nos Estados Unidos"], ["Jogo", "Cartões que religam o circuito, sem programa dentro"], ["Controles", "Dois, com três botões de girar em cada um"], ["Pilhas", "Seis médias, que já vinham na caixa"], ["Vendidos", "Cerca de 350 mil"], ["Preço", "99,95 dólares"]],
  dentro: [
    "De cima para baixo: o cartão do jogo, a tampa, a placa com as plaquinhas de encaixe, as seis pilhas e a caixa branca.",
    "Não há chip, memória nem programa. Cada plaquinha cuida de uma coisa da tela. Quatro delas são iguais: uma desenha a bola, outra a linha e duas os jogadores. Dá até para trocar uma pela outra e descobrir qual queimou.",
  ],
  defeitos: [
    { titulo: "A imagem vai e volta", nome: "Conector do cartão", falha: "Solda rachada", peca: "conector", tela: "piscando",
      texto: "O cartão do jogo também é o botão de ligar. Cada vez que ele entra e sai, força o conector, até a solda dos pinos rachar.",
      conserto: "Refaça a solda de todos os pinos e limpe os contatos do cartão com álcool isopropílico." },
    { titulo: "Só aparece a linha do meio", nome: "Plaquinha vertical", falha: "Parou de marcar o tempo", peca: "vertical", tela: "solinha",
      texto: "Esta plaquinha avisa a TV, 60 vezes por segundo, que começou uma imagem nova. Sem ela, os jogadores e a bola somem e sobra a linha.",
      conserto: "Teste os transistores e capacitores dela um por um, ou use uma plaquinha boa de outro aparelho." },
    { titulo: "A bola escorrega sozinha", nome: "Plaquinha da curva", falha: "Não segura a bola", peca: "curva", tela: "deriva",
      texto: "Um dos botões do controle faz a bola curvar no ar. Quando a plaquinha dele falha, a bola anda errada ou escorrega devagar.",
      conserto: "Ela é igual à plaquinha do vai e volta. Troque as duas de lugar: se o defeito mudar, você achou a culpada." },
    { titulo: "A bola sumiu da tela", nome: "Plaquinha da bola", falha: "Deixou de desenhar", peca: "bola", tela: "sembola",
      texto: "Cada quadrado da tela nasce em uma plaquinha só dele. Se a da bola para, os jogadores continuam lá, sem nada para rebater.",
      conserto: "Troque a plaquinha da bola com a da linha. Se a bola voltar e a linha sumir, o defeito está nela." },
    { titulo: "A imagem aparece toda torta", nome: "Plaquinha horizontal", falha: "Perdeu o ritmo", peca: "horizontal", tela: "rasgado",
      texto: "É ela que diz onde cada linha da imagem começa. Com a bobina ou um capacitor ruim, cada linha começa em um lugar.",
      conserto: "Troque os capacitores secos e meça a bobina. Depois, ajuste até a imagem parar." },
    { titulo: "Só aparece chuvisco", nome: "Saída para a TV", falha: "Soltou da placa", peca: "antena", tela: "sochuvisco",
      texto: "O encaixe do cabo é muito apertado e fica preso direto na placa. Cada puxão força a trilha, até ela romper.",
      conserto: "Refaça a ligação com um fio fino e segure o encaixe com a outra mão quando tirar o cabo." },
  ],
};
