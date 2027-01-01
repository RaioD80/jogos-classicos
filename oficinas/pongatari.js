// Pong da Atari, de 1976: o videogame que levou a máquina do fliperama para a sala. Funciona com pilhas grandes.
import { Group, redondo, circulo, comFuros, textura } from "../pecas.js";
import { portateis } from "../pecas-portateis.js";
import { antigas } from "../pecas-antigas.js";
import original from "./telejogo.js";

const LARG = 11.6, PROF = 5.5, F = PROF / 2, FAIXA = ["#d8332c", "#ee7f2b", "#f3cf3a", "#3f9a4a", "#2f6fc4", "#7a3b9c"];
const arcoIris = () => textura(900, 300, (g, w, h) => {
  g.font = "900 300px Gabarito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.letterSpacing = "16px"; g.fillStyle = "#ffffff"; g.fillText("PONG", w / 2 + 8, h / 2 + 12);
  g.globalCompositeOperation = "source-atop"; FAIXA.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, 38 + i * 38, w, 39); });
});
const contorno = (s = 0) => redondo(LARG - s, PROF - s, 2.3 - s / 2);

function montar(kit) {
  const k = portateis(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, perfil, placa, parafusos, letreiro, plastico, liso, metal, borracha, pilha, contato, falante, gCaixa, gTubo } = k, preto = plastico("#232124", .46, .2), fosco = plastico("#151417", .6), marrom = plastico("#6b4429", .42, .12), vao = liso("#060607", .95);

  const base = camada(0, -2.3, { nome: "Base" }); laje(base, contorno(), .14, preto, 0, .1, 0, null, .05); laje(base, comFuros(contorno(), contorno(.32)), 1.14, preto, 0, .2, 0, null, .03); repetir(base, gTubo(.36, .12), borracha("#17171a"), [[-4, -1.5], [4, -1.5], [-4, 1.5], [4, 1.5]].map(([x, z]) => [x, 0, z]));
  laje(base, comFuros(redondo(5, 2.9, .1), redondo(4.8, 2.7, .06)), .7, fosco, 0, .22, 0, null, .01); const tras = new Group(); tras.position.z = -F; tras.rotation.y = Math.PI; base.add(tras); tubo(tras, .2, .07, metal("#d9dce0", .25), -1.5, .8, .02).rotation.x = Math.PI / 2; tubo(tras, .15, .06, fosco, 1.4, .8, .02).rotation.x = Math.PI / 2;
  const pilhas = camada(0, -1.2, { nome: "Quatro pilhas grandes" }); [-1.18, 1.18].forEach((x) => [-.64, .64].forEach((z, i) => pilha(pilhas, x, .84, z, .55, 2, { emZ: false, lado: i ? 1 : -1, peca: "pilhas" }))); [[-2.3, 1], [2.3, -1]].forEach(([x, l]) => [-.64, .64].forEach((z) => contato(pilhas, x, .84, z, .5, { emZ: false, lado: l, peca: "contatos" }))); pilhas.children.forEach((m) => { if (m.userData.peca === "contatos" && m.position.x < 0) m.userData.fio = true; }); // a seta aponta para o lado direito

  const nivel = camada(1.46, .1, { nome: "Placa-mãe" }), p = placa(nivel, 6.3, 4.2, 0, 0, { semente: 75, verde: "#8a7a2e", claro: "#a89a46" }); p.chip("PONG", "C010073", 2.5, .66, -.6, .1, "chip"); v.modulador(nivel, 1.4, p.T, -1.5, { w: 1.3, px: 0 }); p.usar(1.4, -1.5, 1.5, 1.1);
  p.capacitor(-1.75, -1.5, .22, .46); p.capacitor(-1.2, -1.6, .16, .38); p.capacitor(.3, -1.6, .15, .36); v.chaveNaPlaca(nivel, p, -1.1, 1.5, { peca: "chaves", w: .74, h: .3, haste: .4 }); { const q = "comeca"; caixa(nivel, .6, .28, .6, metal("#c2c6cb", .32), .6, p.T, 1.5, q, .04); tubo(nivel, .2, .4, plastico("#c9281f", .4), .6, p.T + .26, 1.5, q); p.usar(.6, 1.5, .9, .8); } p.espalhar(44);

  const meio = camada(1.5, 1.2, { nome: "Potenciômetros e alto-falante" }); [[-3.75, "pot"], [3.75, "pot2"]].forEach(([x, q]) => { laje(meio, comFuros(redondo(1.8, 1.8, .2, x, .1), circulo(.18, x, .1)), .1, fosco, 0, -.06, 0, null, .02); v.potenciometro(meio, x, -.06, .1, { peca: q, haste: .66 }); }); falante(meio, 0, .66, -.9, .95, "som");

  // Tampa: dois discos marrons para os botões e o bloco alto no meio, com o nome em arco-íris
  const tampa = camada(1.36, 2.6, { nome: "Tampa" }), furos = () => [circulo(.24, -3.75, .1), circulo(.24, 3.75, .1)]; laje(tampa, comFuros(contorno(), ...furos()), .3, preto, 0, 0, 0, null, .1, 4); [-3.75, 3.75].forEach((x) => { laje(tampa, comFuros(circulo(1.78, x, .1), circulo(.24, x, .1)), .1, marrom, 0, .27, 0, null, .04); laje(tampa, comFuros(circulo(1.56, x, .1), circulo(1.5, x, .1)), .015, liso("#e8a04a", .5), 0, .37, 0, null, 0); });
  perfil(tampa, [[F - .1, .1], [F - .1, .42], [1, 1.28], [-F + .4, 1.28], [-F + .1, .98], [-F + .1, .1]], 4.5, preto, 0, 0, 0, null, .1); repetir(tampa, gCaixa(3, .02, .09, .005), vao, Array.from({ length: 8 }, (_, i) => [0, 1.272, -1.9 + i * .26])); letreiro(tampa, "ATARI", .34, "#e9e2d2", 0, 1.28, .46, { peso: 800, espaco: 8 });
  const rampa = new Group(); rampa.position.set(0, .85, (F + .9) / 2); rampa.rotation.x = Math.atan2(.86, F - 1.1); tampa.add(rampa); const nome = k.plano(rampa, 2.7, .9, arcoIris(), .3, .02, -.16, null, { transparent: true, depthWrite: false }); nome.position.x = 0;
  tubo(rampa, .24, .16, plastico("#c9281f", .36), .6, 0, .62, null, .24, .05); v.corredica(rampa, -1.1, .002, .62, {}); letreiro(rampa, "START", .15, "#e9e2d2", 1.2, .01, .62, { espaco: 1 }); letreiro(rampa, "ON", .15, "#e9e2d2", -1.72, .01, .62); parafusos(tampa, [[-5, .1], [5, .1]], .3);

  const cima = camada(1.74, 3.9, { nome: "Botões giratórios" }); [[-3.75, -.7], [3.75, .4]].forEach(([x, giro]) => v.giratorio(cima, x, 0, .1, 1, { giro, alto: .66, topo: "#b98a4c" }));
  return { saida: [1.5, .8, -F], piso: [LARG, PROF], largo: 14.4, alto: 4.6, abre: 7.8, centro: 1.4, sobe: 1.1 };
}

const [treme, , , , , ] = original.defeitos;
export default {
  ...original,
  montar,
  sobre: "Foi assim que o Pong saiu do fliperama e entrou nas casas. A Atari fez o aparelho para uma loja americana no fim de 1975 e, no ano seguinte, lançou este, com o próprio nome. Só tem um jogo, e ninguém reclamava.",
  ficha: [["Lançamento", "1976. Na loja Sears, fim de 1975"], ["Jogo", "Um só na memória: o próprio Pong"], ["Pilhas", "Quatro grandes"], ["Som", "Sai do próprio aparelho, e não da TV"], ["Preço", "Perto de 80 dólares"]],
  dentro: ["De cima para baixo: os botões, a tampa, os potenciômetros com o alto-falante, a placa, as pilhas e a base.", "A máquina do fliperama usava dezenas de chips comuns. Para caber na sala, a Atari juntou tudo em um chip só. A loja Sears pediu 150 mil aparelhos para o primeiro Natal."],
  defeitos: [
    { ...treme, conserto: "Aplique limpa-contatos e gire de um lado ao outro várias vezes. Se não resolver, troque o potenciômetro por outro igual." },
    { titulo: "A bola some e a raquete anda sozinha", nome: "Pilhas", falha: "Fracas", peca: "pilhas", tela: "pulando", texto: "Com pouca energia, o chip se perde no meio do jogo. O defeito era tão comum que o aparelho trazia um aviso: se o jogo ficar estranho, troque as pilhas.", conserto: "Ponha quatro pilhas novas, todas da mesma marca, ou use uma fonte do valor certo." },
    { titulo: "Não liga nem com pilha nova", nome: "Contatos das pilhas", falha: "Comidos pelo vazamento", peca: "contatos", tela: "apagado", texto: "Pilha esquecida por anos vaza, e o líquido come as molas de metal. A energia não chega à placa.", conserto: "Tire a crosta com vinagre branco e cotonete, seque bem e lixe de leve. Se a mola quebrou, troque." },
    { titulo: "A imagem chega borrada na TV", nome: "Saída de antena", falha: "Ligação solta", peca: "antena", tela: "borrado", texto: "O jogo vai para a TV como se fosse um canal. Com o plugue frouxo ou o cabo ruim, a imagem chega repetida e com chuvisco.", conserto: "Aperte o plugue, troque o cabo por um blindado e sintonize o canal de novo." },
    { titulo: "O jogo ficou mudo", nome: "Alto-falante", falha: "Cone rasgado", peca: "som", tela: "mudo", texto: "O bipe da bola sai de um alto-falante dentro do aparelho. O cone é de papel e rasga com a umidade e a idade.", conserto: "Troque por outro do mesmo tamanho e da mesma resistência. São só dois fios." },
    { titulo: "Aperto o botão e a partida não começa", nome: "Botão vermelho", falha: "Não faz contato", peca: "comeca", tela: "parado", texto: "É o botão mais apertado do aparelho: cada partida começa nele. Por dentro, o contato gasta e escurece.", conserto: "Aplique limpa-contatos e aperte várias vezes. Se não voltar, troque a peça." },
  ],
};
