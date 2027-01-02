// Odyssey 300, de 1976: amarelo, com um chip só, três níveis e um botão para cada jogador.
import { Group, redondo, circulo, comFuros, textura } from "../pecas.js";
import { portateis } from "../pecas-portateis.js";
import { antigas } from "../pecas-antigas.js";
import anterior from "./odyssey100.js";
import { quadrinho } from "./telejogo.js";
import "../cenas/pong.js";

const LARG = 11.8, PROF = 6, F = PROF / 2, BAIXO = .9, ALTO = 1.75, INC = Math.atan2(ALTO - BAIXO, PROF), MEIO = (BAIXO + ALTO) / 2, PX = 150, contorno = (s = 0) => redondo(LARG - s, PROF - s, 1.5 - s / 2);
const painel = () => textura(5.4 * PX, 4.9 * PX, (g, w, h) => {
  const X = (x) => w / 2 + x * PX, Y = (z) => h / 2 + z * PX, texto = (t, x, z, c, cor = "#fff6dc", peso = 800, e = 1) => { g.font = `${peso} ${c}px Gabarito, sans-serif`; g.letterSpacing = `${e}px`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = cor; g.fillText(t, X(x) + e / 2, Y(z)); g.letterSpacing = "0px"; };
  g.fillStyle = "#1a181b"; g.fillRect(0, 0, w, h); texto("ODYSSEY", -.5, -1.84, 110, "#fff6dc", 900, 8); texto("300", 1.95, -1.84, 110, "#ffc21f", 900, 4); texto("MAGNAVOX", 0, -1.26, 28, "#ffc21f", 700, 14);
  [["tenis", "TÊNIS", -1.6], ["futebol", "HÓQUEI", 0], ["paredao", "SMASH", 1.6]].forEach(([tipo, nome, x]) => { quadrinho(g, tipo, X(x), Y(-.48), 186, 116, "#ffc21f", "#1a181b"); texto(nome, x, .1, 26); }); texto("JOGO", -1.6, .62, 24, "#ffc21f"); texto("NÍVEL", 0, .62, 24, "#ffc21f"); texto("SAQUE", 1.6, .62, 24, "#ffc21f"); texto("FÁCIL   MÉDIO   DIFÍCIL", 0, 1.56, 20); texto("LIGA", -1.6, 1.56, 20); texto("RECOMEÇA", 1.6, 1.56, 20);
});

function montar(kit) {
  const k = portateis(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, placa, parafusos, letreiro, plastico, liso, metal, borracha, pilha, contato, falante, plano, gTubo } = k, amarelo = plastico("#f5b81c", .3, .04), preto = plastico("#1d1b1e", .46, .12), fosco = plastico("#131214", .6), inclinado = (c) => { const g = new Group(); g.rotation.x = INC; c.add(g); return g; };
  const base = camada(0, -2.5, { nome: "Base" }); laje(base, contorno(.1), .14, preto, 0, .1, 0, null, .05); laje(base, comFuros(contorno(.1), contorno(.44)), .5, preto, 0, .2, 0, null, .03); repetir(base, gTubo(.34, .12), borracha("#17171a"), [[-4.4, -2], [4.4, -2], [-4.4, 2], [4.4, 2]].map(([x, z]) => [x, 0, z]));
  const tras = new Group(); tras.position.z = -F; tras.rotation.y = Math.PI; base.add(tras); [[-1.9, .22], [-.7, .17]].forEach(([x, r]) => tubo(tras, r, .1, metal("#d9dce0", .25), x, .46, -.02).rotation.x = Math.PI / 2);
  const pilhas = camada(0, -1.4, { nome: "Seis pilhas médias" }); [-3.1, -1, 1.1].forEach((x, i) => [-2.05, -1.05].forEach((z, j) => pilha(pilhas, x, .72, z, .42, 1.6, { emZ: false, lado: (i + j) % 2 ? -1 : 1, peca: "pilhas", faixa: "#3f9a4a" }))); [[-4.02, 1], [2.02, -1]].forEach(([x, l]) => [-2.05, -1.05].forEach((z) => contato(pilhas, x, .72, z, .36, { emZ: false, lado: l, peca: "contatos" }))); pilhas.children.forEach((m) => { if (m.userData.peca === "contatos" && m.position.x < 0) m.userData.fio = true; });
  const nivel = camada(.52, 0, { nome: "Placa-mãe" }), p = placa(nivel, 8.6, 3.2, 0, 1.05, { semente: 300, verde: "#3f6a2a", claro: "#5c8a3e", peca: "placa" }); p.chip("GENERAL INSTRUMENT", "AY-3-8500-1", 2.9, .72, .1, .4, "chip"); [[-1.6, "jogos"], [0, "nivel"]].forEach(([x, q]) => v.chaveNaPlaca(nivel, p, x, 1.75, { peca: q, w: .9, h: .26, haste: .3 })); tubo(nivel, .26, .24, preto, 1.6, p.T, 1.75, "saque", .26, .04); p.usar(1.6, 1.75, .8, .8);
  { const q = "relogio"; caixa(nivel, .62, .62, .62, metal("#c9cdd2", .3), 2.6, p.T, .5, q, .04); tubo(nivel, .17, .05, plastico("#d9742a", .4), 2.6, p.T + .6, .5, q); caixa(nivel, .24, .02, .05, fosco, 2.6, p.T + .65, .5, q); p.usar(2.6, .5, .8, .8); } v.modulador(nivel, -2.9, p.T, .5, { w: 1.5, h: .46, nome: "TV" }); p.usar(-2.9, .5, 1.6, 1.2); { const q = "tomada"; caixa(nivel, .7, .5, .6, preto, 3.7, p.T, .1, q, .05); tubo(nivel, .17, .08, metal("#d9dce0", .25), 3.7, p.T + .25, -.24, q).rotation.x = -Math.PI / 2; p.usar(3.7, .1, .9, .9); } p.capacitor(3.6, 1.5, .2, .46); p.capacitor(-3.7, 1.9, .17, .4); p.espalhar(40);
  const meio = camada(MEIO, 1.6, { nome: "Potenciômetros" }), gm = inclinado(meio); [[-4.25, "pot"], [4.25, "pot2"]].forEach(([x, q]) => { laje(gm, comFuros(redondo(1.7, 1.7, .16, x, .2), circulo(.18, x, .2)), .08, metal("#b9bec4", .36), 0, -.34, 0, null, .015); v.potenciometro(gm, x, -.34, .2, { peca: q, haste: .7 }); }); falante(gm, 4.1, -.5, -1.7, .72, "som");
  // Tampa amarela com o painel preto no meio e uma roda preta em volta de cada botão
  const tampa = camada(.66, 3.2, { nome: "Tampa" }), gt = inclinado(tampa); gt.position.y = MEIO - .66; laje(tampa, comFuros(contorno(), contorno(.36)), .36, amarelo, 0, -.02, 0, null, .04, 4); laje(gt, comFuros(contorno(), circulo(.3, -4.25, .2), circulo(.3, 4.25, .2)), .5, amarelo, 0, -.5, 0, null, .18, 5);
  laje(gt, redondo(5.7, 5.2, .5), .05, preto, 0, -.02, 0, null, .02); plano(gt, 5.3, 4.8, painel(), 0, .036, 0, null, { roughness: .42 }); [-4.25, 4.25].forEach((x) => laje(gt, comFuros(circulo(1.34, x, .2), circulo(.3, x, .2)), .05, preto, 0, -.02, 0, null, .02)); [-1, 1].forEach((l) => letreiro(gt, l < 0 ? "JOGADOR 1" : "JOGADOR 2", .2, "#2a2016", l * 4.25, .006, 1.78, { peso: 800, espaco: 2 }));
  v.corredica(gt, -1.6, .038, 1.1, { cor: "#ffc21f", lado: -1 }); v.corredica(gt, 0, .038, 1.1, { cor: "#ffc21f", lado: 0, w: 1.1 }); tubo(gt, .26, .16, plastico("#ffc21f", .36), 1.6, .036, 1.1, null, .26, .05); parafusos(tampa, [], 0);
  const cima = camada(MEIO, 4.4, { nome: "Botões giratórios" }), gc = inclinado(cima); [[-4.25, -.7], [4.25, .5]].forEach(([x, giro]) => v.giratorio(gc, x, .036, .2, .98, { giro, alto: .6, topo: "#f5b81c", risco: "#1a181b" }));
  return { saida: [1.9, .46, -F], piso: [LARG, PROF], largo: 14.8, alto: 4.8, abre: 8.6, centro: 1.3, sobe: 1.2 };
}

const [contatos, treme, , , , antena] = anterior.defeitos;
export default {
  ...anterior,
  montar,
  cena: "pong",
  sobre: "Em 1976 um único chip já fazia um videogame inteiro, e o preço caiu bastante. O Odyssey 300 é amarelo, tem placar com números na tela e três níveis de dificuldade, para brigar com o Telstar da Coleco.",
  ficha: [["Lançamento", "1976, nos Estados Unidos"], ["Jogo", "Três na memória: tênis, hóquei e Smash"], ["Controles", "Um botão de girar para cada jogador, no aparelho"], ["Preço", "69 dólares"], ["Mudou", "Um chip só, placar com números e três níveis"]],
  dentro: ["De cima para baixo: os botões, a tampa amarela com o painel, os potenciômetros, a placa, as pilhas e a base.", "O chip AY-3-8500, da General Instrument, tinha o jogo inteiro dentro dele. A mesma peça foi parar em videogames de dezenas de marcas pelo mundo."],
  defeitos: [
    { titulo: "Liga, mas não aparece jogo nenhum", nome: "Chip do jogo", falha: "Queimou", peca: "chip", tela: "apagado", texto: "Tudo está neste chip: a quadra, as raquetes, a bola e o placar. Quando ele queima, não sobra nada para mostrar.", conserto: "Ele não é mais fabricado, mas ainda se acha barato, por perto de 7 dólares. Use um soquete na troca." },
    { titulo: "A raquete muda de tamanho sozinha", nome: "Chave do nível", falha: "Contato oxidado", peca: "nivel", tela: "nivel", texto: "No nível difícil, a raquete fica menor e a bola, mais rápida. Com a chave suja, o chip não sabe qual nível foi escolhido e fica trocando.", conserto: "Aplique limpa-contatos e corra a chave de um lado ao outro umas vinte vezes." },
    { titulo: "A imagem aparece toda torta", nome: "Bobina do relógio", falha: "Saiu do ajuste", peca: "relogio", tela: "torto", texto: "O chip precisa de um relógio de 2 milhões de batidas por segundo. Aqui quem marca o tempo é uma bobina, que muda com o calor e a idade.", conserto: "Gire o ajuste bem devagar, com uma chave de plástico, até a imagem parar." },
    { ...treme, titulo: "A raquete treme e pula" },
    { titulo: "Desliga quando mexe no fio", nome: "Tomada da fonte", falha: "Solda rachada", peca: "tomada", tela: "piscando", texto: "Cada vez que o plugue entra e sai, força a solda da tomada, até ela rachar. Aí qualquer toque no fio apaga o jogo.", conserto: "Refaça a solda dos pinos da tomada com estanho novo." },
    { ...contatos, titulo: "A imagem fica fraca com pilhas", tela: "fraco", texto: "Pilha velha vaza e corrói o metal. Sobra pouco contato, e chega pouca energia ao chip." },
  ],
};
