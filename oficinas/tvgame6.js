// Color TV-Game 6, de 1977: o primeiro videogame da Nintendo, todo laranja e com os botões no corpo.
import { Group, redondo, circulo, comFuros } from "../pecas.js";
import { portateis } from "../pecas-portateis.js";
import { antigas } from "../pecas-antigas.js";
import original from "./telejogo.js";
import pong from "./pongatari.js";

const LARG = 10.2, PROF = 5, F = PROF / 2, BAIXO = .75, ALTO = 1.3, INC = Math.atan2(ALTO - BAIXO, PROF), CHAO = .86;

function montar(kit) {
  const k = portateis(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, perfil, placa, parafusos, letreiro, plastico, liso, metal, borracha, pilha, contato, gTubo } = k, laranja = plastico("#e4521c", .34, .06), escura = plastico("#b83c12", .42, .06), preto = plastico("#1f1e21", .44), creme = "#f3ead6", vao = liso("#060607", .95);

  const base = camada(0, -2.2, { nome: "Base" }); laje(base, redondo(LARG, PROF, .14), .14, escura, 0, .1, 0, null, .05); laje(base, comFuros(redondo(LARG, PROF, .14), redondo(LARG - .3, PROF - .3, .06)), CHAO - .2, escura, 0, .2, 0, null, .02); repetir(base, gTubo(.34, .12), borracha("#17171a"), [[-4.2, -1.7], [4.2, -1.7], [-4.2, 1.7], [4.2, 1.7]].map(([x, z]) => [x, 0, z]));
  const tras = new Group(); tras.position.z = -F; tras.rotation.y = Math.PI; base.add(tras); tubo(tras, .2, .07, metal("#d9dce0", .25), -1.5, .55, .02).rotation.x = Math.PI / 2; tubo(tras, .15, .06, preto, 1.4, .55, .02).rotation.x = Math.PI / 2;
  const pilhas = camada(0, -1.2, { nome: "Pilhas" }); [-3, -1.3, .4].forEach((x, i) => [-.5, .5].forEach((z) => pilha(pilhas, x, .7, z + .9, .42, 1.55, { emZ: false, lado: i % 2 ? -1 : 1, peca: "pilhas", faixa: "#3f9a4a" }))); [[-3.95, 1], [1.35, -1]].forEach(([x, l]) => [.4, 1.4].forEach((z) => contato(pilhas, x, .7, z, .38, { emZ: false, lado: l, peca: "contatos" }))); pilhas.children.forEach((m) => { if (m.userData.peca === "contatos" && m.position.x < 0) m.userData.fio = true; }); // a seta aponta para o lado direito

  const nivel = camada(1.22, .2, { nome: "Placa-mãe" }); nivel.scale.y = .72; const p = placa(nivel, 7.2, 3.9, 0, -.1, { semente: 66, verde: "#7a6a2a", claro: "#9a8a42" }); p.chip("MITSUBISHI", "TV-GAME 6", 2.4, .66, .2, -.4, "chip"); v.modulador(nivel, 2.5, p.T, -1.4, { w: 1.3, px: -.9, h: .42 }); p.usar(2.5, -1.4, 1.5, 1.1);
  tubo(nivel, .2, .16, plastico("#e9e2cf", .4), -1.7, p.T, -.5, "ajuste"); caixa(nivel, .26, .02, .05, vao, -1.7, p.T + .16, -.5, "ajuste"); p.usar(-1.7, -.5, .6, .6); p.capacitor(-2.9, -1.4, .2, .42); p.capacitor(-2.3, -1.4, .15, .34); [-1.35, -.45, .45].forEach((x) => v.chaveNaPlaca(nivel, p, x, 1.1, { w: .7, h: .26, haste: .3, peca: "chaves" })); { const q = "saque"; caixa(nivel, .56, .24, .56, metal("#c2c6cb", .32), 1.35, p.T, 1.1, q, .04); tubo(nivel, .18, .34, preto, 1.35, p.T + .22, 1.1, q); p.usar(1.35, 1.1, .8, .8); } p.espalhar(40);

  const meio = camada(CHAO + .56, 1.3, { nome: "Potenciômetros" }); [[-3.9, "pot"], [3.9, "pot2"]].forEach(([x, q]) => { laje(meio, comFuros(redondo(1.5, 1.5, .1, x, .7), circulo(.18, x, .7)), .08, preto, 0, -.3, 0, null, .02); v.potenciometro(meio, x, -.3, .7, { peca: q, haste: .66 }); });

  // Tampa inclinada, com a faixa preta do nome e as chaves no meio
  const tampa = camada(CHAO, 2.7, { nome: "Tampa" }); perfil(tampa, [[F, 0], [F, BAIXO], [-F, ALTO], [-F, 0]], LARG, laranja, 0, 0, 0, null, .12); const cara = new Group(); cara.position.y = (BAIXO + ALTO) / 2; cara.rotation.x = INC; tampa.add(cara);
  laje(cara, redondo(LARG - .8, 1.3, .12, 0, -1.5), .03, preto, 0, -.005, 0, null, .01); letreiro(cara, "COLOR TV-GAME 6", .54, creme, 0, .026, -1.66, { peso: 800, espaco: 5 }); letreiro(cara, "NINTENDO", .22, creme, 0, .026, -1.12, { peso: 700, espaco: 10 }); laje(cara, redondo(4.4, 2, .16, 0, .72), .03, preto, 0, -.005, 0, null, .01);
  [["TÊNIS", "HÓQUEI", -1.35], ["DUPLA", "SIMPLES", -.45], ["LIGA", "DESLIGA", .45]].forEach(([a, b, x], i) => { v.corredica(cara, x, .026, .72, { emPe: true, cor: creme, lado: i % 2 ? -1 : 1 }); letreiro(cara, a, .15, creme, x, .026, .12); letreiro(cara, b, .15, creme, x, .026, 1.4); }); tubo(cara, .24, .14, plastico(creme, .36), 1.35, .02, .72, null, .24, .05); letreiro(cara, "SAQUE", .15, creme, 1.35, .026, .12);
  [-3.9, 3.9].forEach((x) => { laje(cara, comFuros(circulo(1.12, x, .68), circulo(1.02, x, .68)), .02, liso(creme, .5), 0, 0, 0, null, .004); tubo(cara, .26, .02, vao, x, 0, .68); }); parafusos(tampa, [], 0);

  const cima = camada(CHAO + (BAIXO + ALTO) / 2, 3.9, { nome: "Botões giratórios" }), gc = new Group(); gc.rotation.x = INC; cima.add(gc); [[-3.9, -.6], [3.9, .5]].forEach(([x, giro]) => v.giratorio(gc, x, .01, .68, .8, { giro, cor: creme, topo: null, risco: "#1f1e21", alto: .56 }));
  return { saida: [1.5, .55, -F], piso: [LARG, PROF], largo: 13.2, alto: 4.2, abre: 7.6, centro: 1.2, sobe: 1.1 };
}

const [treme, , , , chaves] = original.defeitos, [, , contatos, antena] = pong.defeitos;
export default {
  ...original,
  montar,
  cena: "pong6",
  sobre: "Antes do Mario, do Donkey Kong e do Famicom, a Nintendo fez este: um videogame laranja só com jogos de raquete, lançado no Japão em junho de 1977. Foi o primeiro console da empresa.",
  ficha: [["Lançamento", "Junho de 1977, só no Japão"], ["Jogo", "Seis variações de tênis, hóquei e vôlei"], ["Controles", "Dois botões giratórios, no próprio aparelho"], ["Preço", "9.800 ienes, bem menos que os rivais"], ["Vendidos", "Cerca de 1 milhão"]],
  dentro: ["De cima para baixo: os botões, a tampa com as chaves, os potenciômetros, a placa, as pilhas e a base.", "A Nintendo ainda não sabia fazer a parte eletrônica e pediu ajuda à Mitsubishi. Uma semana depois saiu o Color TV-Game 15, com mais jogos e controles soltos."],
  defeitos: [
    { ...treme, conserto: "Aplique limpa-contatos e gire de um lado ao outro várias vezes. Se não resolver, troque o potenciômetro por outro igual." },
    { ...chaves, titulo: "O jogo não muda quando mexe na chave", tela: "parado", texto: "As três chaves escolhem o jogo e o número de jogadores. Paradas por décadas, elas oxidam e deixam de fazer contato." },
    { titulo: "As cores sumiram", nome: "Ajuste de cor", falha: "Saiu do lugar", peca: "ajuste", tela: "cores", texto: "Uma pecinha de girar na placa acerta a cor com a da TV. Ela sai do ponto com o tempo, e a imagem fica em preto e branco.", conserto: "Com o console ligado, gire bem devagar com uma chave de plástico até a cor voltar." },
    contatos, antena,
    { titulo: "O saque não funciona", nome: "Botão de saque", falha: "Não faz contato", peca: "saque", tela: "parado", texto: "Sem esse botão a bola não volta para o jogo depois de um ponto. Por dentro, o contato escurece com a idade.", conserto: "Aplique limpa-contatos e aperte várias vezes. Se não voltar, troque a peça." },
  ],
};
