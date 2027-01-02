// Telejogo da Philco-Ford, de 1977: caixa de madeira, painel de inox e um botão giratório em cada ponta.
import { Group, redondo, circulo, comFuros } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas, escovado, lenha } from "../pecas-antigas.js";
import comodo from "../comodos/sala70.js";
import "../cenas/pong.js";

const LARG = 10.4, PROF = 5.2, F = PROF / 2, BAIXO = 1.2, ALTO = 2.3, INC = Math.atan2(ALTO - BAIXO, PROF), MEIO = (BAIXO + ALTO) / 2, PW = LARG - .74, PD = 5.24, PX = 160;

/** Desenho de cada jogo, para imprimir no painel. */
export const quadrinho = (g, tipo, x, y, w, h, fundo, tinta) => {
  g.fillStyle = fundo; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 10); g.fill(); g.fillStyle = tinta; const r = (a, b, c, d) => g.fillRect(x + a * w, y + b * h, c * w, d * h);
  r(-.42, -.4, .84, .05); r(-.42, .35, .84, .05); if (tipo === "paredao") { r(-.42, -.4, .05, .8); r(.24, -.2, .04, .28); r(.33, .02, .04, .28); r(-.06, .06, .05, .09); return; }
  for (let i = 0; i < 5; i++) r(-.015, -.3 + i * .13, .03, .07); r(-.34, -.1, .04, .28); r(.3, -.24, .04, .28); r(.1, .08, .05, .09); if (tipo === "futebol") { r(-.18, .1, .04, .2); r(.16, -.28, .04, .2); [-.42, .38].forEach((a) => { r(a, -.4, .04, .24); r(a, .16, .04, .24); }); }
};
const painelInox = () => escovado(Math.round(PW * PX), Math.round(PD * PX), (g, w, h) => {
  const preto = "#1b1b1e", laranja = "#d8622a", X = (x) => w / 2 + x * PX, Y = (z) => h / 2 + z * PX, texto = (t, x, y, c, cor = preto, peso = 800, e = 0) => { g.font = `${peso} ${c}px Gabarito, sans-serif`; g.letterSpacing = `${e}px`; g.fillStyle = cor; g.fillText(t, x + e / 2, y); g.letterSpacing = "0px"; };
  [-3.7, 3.7].forEach((x, i) => { g.strokeStyle = laranja; [1.18, 1.3, 1.42].forEach((r, j) => { g.lineWidth = 9 - j * 2; g.beginPath(); g.arc(X(x), Y(.1), r * PX, 2.36, .78); g.stroke(); }); g.fillStyle = preto; for (let n = 0; n < 11; n++) { const a = 2.36 + n * .471; g.save(); g.translate(X(x) + Math.cos(a) * 1.04 * PX, Y(.1) + Math.sin(a) * 1.04 * PX); g.rotate(a); g.fillRect(-9, -2.5, 18, 5); g.restore(); } texto(i ? "JOGADOR 2" : "JOGADOR 1", X(x), Y(1.72), 30, preto, 800, 2); });
  texto("TELEJOGO", X(0), Y(-1.86), 122, preto, 900, 12); g.fillStyle = laranja; g.fillRect(X(-2.05), Y(-1.36), 4.1 * PX, 8); texto("PHILCO-FORD", X(0), Y(-1.14), 34, preto, 700, 9);
  [["tenis", "TÊNIS", -1.4], ["futebol", "FUTEBOL", 0], ["paredao", "PAREDÃO", 1.4]].forEach(([tipo, nome, x]) => { quadrinho(g, tipo, X(x), Y(-.28), 188, 128, preto, "#e9ebee"); texto(nome, X(x), Y(.32), 27); });
  [["LIGA", -1.5], ["CANAL", -.5], ["TREINO", .5], ["ESCOLHE", 1.5]].forEach(([n, x]) => texto(n, X(x), Y(.96), 23)); [["DESLIGA", -1.5], ["3    4", -.5], ["JOGO", .5], ["O JOGO", 1.5]].forEach(([n, x]) => texto(n, X(x), Y(1.98), 23));
});

/** opcoes: madeira (cores), painel (textura), verde e claro da placa, chip [nome, código], e soltos: controles com fio no lugar dos botões. */
export const criar = ({ madeira = {}, painel = painelInox, semente = 77, verde = "#6b7a2e", claro = "#8c9a46", chip = ["MM57100N", "TÊNIS · FUTEBOL · PAREDÃO"], soltos = false, chaves = [-1.5, -.5, .5, 1.5] } = {}) => (kit) => {
  const k = modernas(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, perfil, cabo, placa, parafusos, plastico, liso, metal, borracha, estampa, frontal, gTubo } = k, pau = lenha(k, madeira), cru = lenha(k, { cor: "#c79a62", escuro: "#8a5f30", claro: "#e2bd88", semente: 9, rough: .7 }), preto = plastico("#1c1c1f", .46), inclinado = (c) => { const g = new Group(); g.rotation.x = INC; c.add(g); return g; };

  // Caixa: duas laterais, frente e fundo, com o transformador preso no chão
  const base = camada(0, -2.5, { nome: "Caixa de madeira" }); laje(base, redondo(LARG - .3, PROF - .3, .06), .14, cru, 0, .12, 0, null, .02); repetir(base, gTubo(.32, .12), borracha("#17171a"), [[-4.3, -1.8], [4.3, -1.8], [-4.3, 1.8], [4.3, 1.8]].map(([x, z]) => [x, 0, z]));
  [-1, 1].forEach((l) => perfil(base, [[F, .1], [F, BAIXO], [-F, ALTO], [-F, .1]], .36, pau, l * (LARG / 2 - .18), 0, 0, null, .05)); frontal(base, redondo(LARG - .7, BAIXO - .2, .02), .28, pau, 0, .1 + (BAIXO - .2) / 2, F - .3, null, .03); frontal(base, redondo(LARG - .7, ALTO - .3, .02), .28, pau, 0, .1 + (ALTO - .3) / 2, -F + .02, null, .03);
  v.trafo(base, -3.35, .26, -1.15, { w: 1.9, h: 1.1, d: 1.4 }); cabo(base, [[-3.35, .9, -1.7], [-3.3, .7, -2], [-3.2, .55, -2.25], [-3.1, .5, -F - .1]], .09, preto, "trafo"); [["#c8402f", -.3], ["#e8c23a", 0], ["#2f6fc4", .3]].forEach(([c, d]) => cabo(base, [[-3.35 + d, .9, -.5], [-3.2 + d, .7, .1], [-2.7 + d * .6, .42, .4], [-2.3, .4, .1 + d]], .045, liso(c, .5)));
  const tras = new Group(); tras.position.z = -F; tras.rotation.y = Math.PI; base.add(tras); tubo(tras, .2, .07, metal("#d9dce0", .25), -1.5, .95, .04).rotation.x = Math.PI / 2; if (soltos) [.6, 1.9].forEach((x) => { tubo(tras, .24, .05, preto, x, .92, .04).rotation.x = Math.PI / 2; const q = "entradas"; caixa(base, .86, .8, .06, metal("#c9cdd2", .3), -x, .52, -F + .34, q, .02); tubo(base, .29, .34, preto, -x, .92, -F + .36, q).rotation.x = Math.PI / 2; [["#c8402f", -.12], ["#e8c23a", 0], ["#2f6fc4", .12]].forEach(([c, d]) => cabo(base, [[-x + d, .92 + d, -F + .68], [-x + d, .8, -F + .96], [-x + d * 1.3, .5, -F + .9]], .035, liso(c, .5), q)); }); base.children.forEach((m) => { if (m.userData.peca === "entradas" && m.position.x < -1) m.userData.fio = true; }); // a seta aponta para uma só

  // Placa: as chaves são soldadas nela e empurram a placa toda vez que alguém mexe
  const nivel = camada(.42, -.6, { nome: "Placa-mãe" }), p = placa(nivel, 6.1, 4.3, 1.35, 0, { semente, verde, claro, peca: "placa" }); p.chip(chip[0], chip[1], 2.5, .66, 1.5, -.15, "chip");
  chaves.forEach((x) => v.chaveNaPlaca(nivel, p, x, 1.5, { w: .74, d: .46, h: .34, haste: .5 })); v.modulador(nivel, 2.4, p.T, -1.55, { w: 1.5, px: -.9 }); p.usar(2.4, -1.55, 1.7, 1.2); p.capacitor(-1, -1.5, .32, .78); p.capacitor(-.25, -1.62, .2, .5); p.regulador(.55, -1.6, "chip"); [[-1.15, -.55], [-.75, -.55]].forEach(([x, z]) => { const d = tubo(nivel, .08, .3, plastico("#17171a", .4), x, p.T + .1, z + .15, "chip"); d.rotation.x = -Math.PI / 2; p.usar(x, z, .3, .6); }); p.espalhar(40);

  // Os potenciômetros são presos em uma tábua, e não na placa
  const meio = camada(MEIO, 1, { nome: soltos ? "Chave dos jogos" : "Potenciômetros" }), gm = inclinado(meio);
  (soltos ? [[-2.4, "seletor", null]] : [[-3.7, "pot", null], [3.7, "pot2", "suporte"]]).forEach(([x, q, s]) => { const z = soltos ? .35 : .1; laje(gm, comFuros(redondo(1.9, 2.3, .06, x, z), circulo(.18, x, z)), .13, cru, 0, -.24, 0, s, .02); v.potenciometro(gm, x, -.24, z, { peca: q, r: soltos ? .6 : .46, haste: .7 }); tubo(gm, .24, .07, metal("#dfe2e6", .22), x, -.11, z, q, .24, .02); parafusos(gm, [[x - .7, z - .9], [x + .7, z + .9]], -.11, s); });

  // Painel e botões
  const frente = camada(MEIO, 2.5, { nome: soltos ? "Painel" : "Painel de inox" }), gf = inclinado(frente), placaFina = (r = 0) => comFuros(redondo(PW - r, PD - r, .04), ...(soltos ? [] : [circulo(.22, -3.7, .1), circulo(.22, 3.7, .1)])); laje(gf, placaFina(), .05, metal("#c4c8cc", .3), 0, -.08, 0, null, .012); k.plano(gf, PW - .04, PD - .04, painel(), 0, -.018, 0, null, { roughness: .36, metalness: .5 });
  const ligado = [-1, -1, 1, 1]; chaves.forEach((x, i) => (i < 3 ? v.corredica(gf, x, -.015, 1.5, { peca: null, lado: ligado[i] }) : tubo(gf, .2, .16, plastico("#d8622a", .4), x, -.015, 1.5, null, .2, .05))); parafusos(gf, [[-PW / 2 + .22, -PD / 2 + .22], [PW / 2 - .22, -PD / 2 + .22], [-PW / 2 + .22, PD / 2 - .22], [PW / 2 - .22, PD / 2 - .22]], -.02);
  const cima = camada(MEIO, 3.9, { nome: soltos ? "Botão dos jogos" : "Botões giratórios" }), gc = inclinado(cima); if (soltos) v.giratorio(gc, -2.4, .01, .35, .84, { giro: -2.2 }); else [[-3.7, -.5], [3.7, .6]].forEach(([x, giro]) => v.giratorio(gc, x, .01, .1, .84, { giro }));
  return { saida: [1.5, .95, -F], piso: [LARG, PROF], largo: 13.4, alto: 4.4, abre: 7.4, centro: 1.3, sobe: 1.1 };
};

export default {
  comodo,
  montar: criar(),
  cena: "pong",
  sobre: "O primeiro videogame feito no Brasil, de 1977. É uma caixa de madeira com três jogos na memória e um botão giratório em cada ponta, um para cada jogador. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "Agosto de 1977, pela Philco-Ford"], ["Jogo", "Três na memória: tênis, futebol e paredão"], ["Controles", "Dois botões giratórios, no próprio aparelho"], ["Tela", "TV em preto e branco, no canal 3 ou 4"], ["Preço", "1.600 cruzeiros, perto de 1.150 reais de hoje"]],
  dentro: [
    "De cima para baixo: os botões, o painel de inox, os potenciômetros presos em tábuas, a placa e a caixa de madeira, com o transformador no fundo.",
    "Não há processador nem programa. Um único chip já sai da fábrica sabendo desenhar as raquetes, a bola e o placar. E cada raquete é guiada por um potenciômetro, a mesma peça do volume de um rádio.",
  ],
  defeitos: [
    { titulo: "A raquete treme e pula sozinha", nome: "Potenciômetro", falha: "Gasto por dentro", peca: "pot", tela: "raquete",
      texto: "Girar o botão raspa uma trilha de carvão dentro do potenciômetro. Com os anos ela gasta e junta sujeira, e a raquete treme sem ninguém mexer.",
      conserto: "Aplique limpa-contatos e gire de um lado ao outro várias vezes. Se não resolver, troque por outro de 500 mil ohms." },
    { titulo: "O botão gira, mas a raquete não anda", nome: "Tábua de apoio", falha: "Potenciômetro solto", peca: "suporte", tela: "controle",
      texto: "O potenciômetro é preso na madeira. Quando esse apoio afrouxa, a peça inteira gira junto com o botão e a raquete fica parada.",
      conserto: "Reforce a madeira com cola, espere secar e aperte a porca de novo." },
    { titulo: "Liga, mas só aparece chuvisco", nome: "Placa-mãe", falha: "Trincada pelo esforço", peca: "placa", tela: "chuvisco",
      texto: "As chaves são soldadas direto na placa. Cada vez que alguém muda de canal ou de jogo, a placa entorta um pouco, até trincar e romper as trilhas.",
      conserto: "Refaça as trilhas rompidas com fios finos e apoie a placa para ela não entortar mais." },
    { titulo: "Não dá sinal de vida", nome: "Transformador", falha: "Queimou", peca: "trafo", tela: "apagado",
      texto: "O transformador baixa a energia da tomada para 15 volts. Se o fio fino de dentro queima, quase nada chega à placa.",
      conserto: "Com o aparelho fora da tomada, um técnico mede a saída e troca por outro de 15 mais 15 volts." },
    { titulo: "A imagem some quando mexe na chave", nome: "Chaves", falha: "Sujas por dentro", peca: "chaves", tela: "piscando",
      texto: "As chaves de correr pegam poeira e oxidam. O contato falha, e a imagem vai e volta com qualquer toque.",
      conserto: "Aplique limpa-contatos e corra a chave de um lado ao outro umas vinte vezes." },
    { titulo: "Faixas escuras sobem pela tela", nome: "Capacitores", falha: "Secaram com o tempo", peca: "capacitores", tela: "zumbido",
      texto: "O capacitor grande alisa a energia que vem do transformador. Seco, ele deixa passar a ondulação da tomada, e ela aparece na imagem.",
      conserto: "Troque por um novo de 1.000 microfarads e 40 volts, respeitando o lado positivo." },
  ],
};
