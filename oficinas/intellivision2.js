// Intellivision II: menor, cinza-claro, com a fonte do lado de fora e os controles que soltam.
import { Group, comFuros, redondo } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { corpoMattel, folhaMattel, intellivision, tampaMattel } from "../controles-antigos.js";
import original, { cartuchoMattel, placaMattel } from "./intellivision.js";

const LARG = 10.8, PROF = 6.8, F = PROF / 2, CHAO = .5, C = CHAO + .01, ALTO = 1.36, VAO = 3.98; // VAO: o lugar de cada controle
const CINZA = { corpo: "#a9aba8", escuro: "#1b1c1f", tecla: "#26272b", brilho: "#6a6d74", letra: "#f0f0ec", disco: "#8d9196" };

const montar = (kit) => {
  const k = modernas(kit), { camada, repetir, caixa, tubo, laje, bandeja, plastico, liso, borracha, gCaixa, gTubo } = k, cinza = plastico("#aeb0ac", .5), preto = plastico("#1b1c1f", .42), vao = liso("#060607", .95);
  const base = camada(0, -2.3, { nome: "Base" }); bandeja(base, LARG, PROF, .3, CHAO, plastico("#9fa19d", .52)); repetir(base, gTubo(.34, .1), borracha("#1b1c1f"), [[-4.5, -2.6], [4.5, -2.6], [-4.5, 2.6], [4.5, 2.6]].map(([x, z]) => [x, -.03, z]));

  const nivel = camada(.26, -.9, { nome: "Placa-mãe" }), p = placaMattel(k, nivel, { x: 0, w: 9.9, d: 5.9, semente: 91, verde: "#1f6a58", claro: "#358a74", fita: null, fenda: [4.2, 1.5], chips: [["CP1610", "PROCESSADOR", 2.3, .74, -2.9, -.9, "processador"], ["AY-3-8900", "VÍDEO (STIC)", 2.3, .74, .5, -.9, "stic"], ["RA-3-9600", "MEMÓRIA", 2.3, .74, -2.9, .5, "ram"], ["AY-3-8914", "SOM", 2.3, .74, .5, .5, "som"], ["RO-3-9506", "PROGRAMA DE ABERTURA", 2.7, .74, -.5, 1.9, "programa"]] });
  k.caixa(nivel, .9, .62, 1, plastico("#141416", .5), 2.7, p.T, -2.6, "entrada", .05); tubo(nivel, .13, .1, k.metal("#dfe3e8", .25), 2.7, p.T + .31, -3.14, "entrada").rotation.x = Math.PI / 2; p.usar(2.7, -2.6, 1.2, 1.3); p.capacitor(1.4, -2.4, .3, .56); p.capacitor(.6, -2.4, .24, .5); p.regulador(-.5, -2.4, "regulador"); p.capacitor(-4.3, 2, .2, .42); p.espalhar(52);

  // Tampa: um lugar fundo de cada lado para os controles e a placa preta no meio
  const tampa = camada(C, 1.9, { nome: "Tampa" }), corpo = () => comFuros(redondo(LARG, PROF, .3), redondo(2.34, 5.1, .2, -VAO, -.3), redondo(2.34, 5.1, .2, VAO, -.3), redondo(5.1, 6, .16)); laje(tampa, corpo(), ALTO, cinza, 0, 0, 0, null, .07, 3); [-1, 1].forEach((l) => caixa(tampa, 2.5, .1, 5.3, preto, l * VAO, .5, -.3, null, .03)); caixa(tampa, 5.2, .12, 6.1, vao, 0, .9, 0, null, .02);
  laje(tampa, redondo(4.94, 5.84, .1), .3, preto, 0, 1.02, 0, null, .04, 3); const risca = plastico("#c8281e", .36, .01); laje(tampa, comFuros(redondo(LARG + .05, PROF + .05, .32), redondo(LARG - .2, PROF - .2, .2)), .09, risca, 0, .2, 0, null, .01);
  repetir(tampa, gCaixa(4.2, .03, .09, .01), vao, Array.from({ length: 12 }, (_, i) => [0, 1.325, -2.5 + i * .24])); k.letreiro(tampa, "INTELLIVISION II", .34, "#f4f4f0", -.5, 1.325, 1.1, { peso: 900, espaco: 2, italico: true }); k.letreiro(tampa, "MATTEL ELECTRONICS", .15, "#b9bbb8", 1.3, 1.325, 2.5, { peso: 700, espaco: 2 });
  laje(tampa, redondo(1, .62, .1, -1.7, 2.3), .14, cinza, 0, 1.3, 0, "botao", .04, 3); k.letreiro(tampa, "POWER / RESET", .13, "#b9bbb8", -1.7, 1.325, 1.8, { peso: 700, espaco: 1 }); tubo(tampa, .08, .05, k.luz("#ff3b2a", 2.2), -.9, 1.3, 2.3);
  caixa(tampa, .12, .62, 2.94, vao, LARG / 2 - .05, .1, 1.5, null, .02); const lado = new Group(); lado.position.set(-LARG / 2 + .03, .62, -1.9); lado.rotation.y = -Math.PI / 2; tampa.add(lado); k.nove(lado, 0, 0, 0, "tomada");

  const Y = C + .61, Z = -.3; corpoMattel(kit, grupo(camada(Y, 3.2, { nome: "Controle" }), VAO, Z), CINZA, "controle"); folhaMattel(kit, grupo(camada(Y + .5, 4.2, { nome: "Folha de contatos" }), VAO, Z), "folha"); tampaMattel(kit, grupo(camada(Y + .5, 5.4, { nome: "Tampa do controle" }), VAO, Z), CINZA, "disco");
  cartuchoMattel(kit, camada(C + .12, .7, { nome: "Cartucho", mover: (n) => [n * 3.2, 0, 0] }), LARG / 2, 1.5);
  k.fonteDeFora(camada(0, 0, { nome: "Fonte de fora", solta: true }), 9.9, -4.5, -.3, { w: 2.5, h: 1.9, d: 3, etiqueta: "#d9dad6", linhas: ["INTELLIVISION II", "ENTRADA 120V 60Hz", "SAÍDA: CORRENTE ALTERNADA"], acesa: null, cabo: [[2.7, .6, -F - .1], [2.9, .4, -4.6], [5.4, .12, -5.6], [8.2, .2, -5.4]], parede: [[10.6, .3, -6], [11.6, .12, -8.2], [13.4, .12, -10.5]] });
  return { saida: [-2, .5, -F], porta: [-LARG / 2, 1.13, -1.9, -Math.PI / 2], piso: [LARG, PROF], largo: 15.4, alto: 5.2, abre: 10.4, centro: 1.3, sobe: 1.9 };
};
const grupo = (pai, x, z) => { const g = new Group(); g.position.set(x, 0, z); pai.add(g); return g; };

export default {
  ...original,
  montar,
  controle: (k, g) => intellivision(k, g, CINZA),
  sobre: "O Intellivision menor e mais barato, feito para brigar com o ColecoVision. Os controles agora soltam, a fonte foi para fora e um botão só liga, desliga e reinicia. Com um acessório, ele até roda os cartuchos do Atari 2600.",
  ficha: [["Lançamento", "Começo de 1983"], ...original.ficha.slice(2, 4), ["Mudou", "Caixa menor, controles que soltam e fonte de fora"]],
  dentro: ["De cima para baixo: o controle aberto, a tampa, o cartucho, a placa-mãe e a base. A fonte fica do lado de fora.", "Os chips são quase os mesmos do primeiro modelo. O que mudou foi o programa de abertura, que agora confere quem fez o jogo."],
  defeitos: [
    { titulo: "O canhão para de obedecer", nome: "Folha de contatos", falha: "Trilhas gastas", peca: "folha", tela: "controle", texto: "Por dentro, o controle é igual ao do primeiro modelo: uma folha com trilhas de prata que racham com o uso.", conserto: "Como agora ele solta, teste com outro controle antes de abrir. Se for a folha, troque por uma nova." },
    { titulo: "Não liga", nome: "Fonte de fora", falha: "Queimada ou trocada", peca: "fonte", tela: "apagado", texto: "Ela manda corrente alternada, diferente da fonte de quase todo videogame. Muita gente perde a original e tenta ligar com uma comum.", conserto: "Use só uma fonte de corrente alternada com o plugue certo. Confira a etiqueta antes de ligar." },
    { titulo: "Liga só se mexer no cabo", nome: "Entrada da fonte", falha: "Solda rachada", peca: "entrada", tela: "piscando", texto: "O plugue da fonte força esta peça toda vez que entra e sai. Com o tempo, a solda dela racha e a energia vai e volta.", conserto: "Solde de novo os pinos da entrada na placa. É um conserto rápido e barato." },
    { titulo: "Alguns jogos da Coleco não abrem", nome: "Programa de abertura", falha: "Bloqueio de fábrica", peca: "programa", tela: "parado", texto: "A Mattel mudou este chip para barrar jogos de outras fábricas. Donkey Kong e Carnival, feitos pela Coleco, param antes de começar.", conserto: "Não é defeito. Esses cartuchos funcionam no primeiro Intellivision." },
    { titulo: "A tela enche de letras e blocos", nome: "Memória", falha: "Chip queimado", peca: "ram", tela: "blocos", texto: "É a mesma memória do primeiro modelo, e ela queima do mesmo jeito. Os desenhos da tela saem todos trocados.", conserto: "Troque o chip RA-3-9600 por um tirado de outro aparelho." },
    { titulo: "A imagem some depois de alguns minutos", nome: "Chip de vídeo", falha: "Esquenta demais", peca: "stic", tela: "apagado", texto: "A caixa menor deixa menos espaço para o ar. O chip que desenha a tela é o que mais esquenta.", conserto: "Deixe as grades de cima livres e cole um dissipador de alumínio no chip." },
  ],
};
