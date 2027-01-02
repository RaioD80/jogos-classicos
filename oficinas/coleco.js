// ColecoVision por dentro e por fora.
import { Group, comFuros, redondo, rotulo, textura } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas, escovado } from "../pecas-antigas.js";
import { COLECO, coleco, corpoColeco, tampaColeco } from "../controles-antigos.js";
import comodo from "../comodos/casinha82.js";
import "../cenas/kong.js";

const LARG = 12, PROF = 7, F = PROF / 2, CHAO = .62, C = CHAO + .01, ALTO = 1.3, VAO = [-2.75, .55]; // VAO: a altura, de trás para a frente, dos dois lugares de controle

/** Cartucho em pé, com ranhuras no alto. */
export function cartuchoColeco(kit, pai, x, z, { corpo = "#1c1c20", titulo = "DONKEY KONG", fundo = "#1f4fa8" } = {}) {
  const { laje, repetir, adesivo, plastico, gCaixa } = kit, m = plastico(corpo, .46), g = new Group(); g.position.set(x, 0, z); pai.add(g); const c = laje(g, redondo(3.1, 2.9, .14, 0, -1.45), .7, m, 0, 0, .35, null, .06, 3); c.rotation.x = Math.PI / 2; c.position.set(0, 0, -.35);
  repetir(g, gCaixa(2.7, .05, .74, .01), plastico("#0e0e10", .5), [0, 1, 2, 3].map((i) => [0, 2.74 - i * .12, 0])); adesivo(g, 2.5, 1.9, .02, rotulo(700, 532, "kong", 9.5, { titulo, fundo, cor: "#fff3d6", faixa: .22 }), 0, 1.28, .36); return g;
}
/** A placa: processador, vídeo com oito memórias, som e os dois chips que leem os controles. */
export function placaColeco(k, nivel, { w = 11.2, d = 6.1, verde = "#2a6a3e", claro = "#43905a", semente = 82, video = "TMS9928A", ocultos = 0 } = {}) {
  const v = antigas(k), p = k.placa(nivel, w, d, 0, 0, { semente, verde, claro }); [["Z80A", "PROCESSADOR", 2.1, .7, -3.9, .1, "processador"], [video, "VÍDEO", 2.1, .7, -.5, .1, "video"], ["SN76489", "SOM", 1, .5, -1, -1.1, "som"], ["ROM", "ABERTURA", 1.3, .6, .7, -1.1, "abertura"], ["74LS541", "CONTROLE 1", 1.3, .5, -4.6, -1.1, "controle1"], ["74LS541", "CONTROLE 2", 1.3, .5, -2.9, -1.1, "controles"]].forEach((c) => p.chip(...c));
  for (let i = 0; i < 8; i++) p.chip("4116", "", .86, .42, -4.8 + (i % 4) * 1.06, 1.3 + Math.floor(i / 4) * .86, i % 4 < ocultos ? "vram2" : "vram"); k.encaixe(nivel, 3.1, 2.9, .9, "encaixe", { alto: .8 }); p.usar(2.9, .9, 3.5, 1.1); v.modulador(nivel, -1.4, p.T, -2.4, { w: 1.5 }); p.usar(-1.4, -2.4, 1.8, 1.2); k.caixa(nivel, 1.1, .6, .9, k.plastico("#141416", .5), 1.4, p.T, -2.6, "entrada", .05); p.usar(1.4, -2.6, 1.4, 1.1);
  [[3.1, -2.5, .26, .52], [3.8, -2.5, .22, .46], [4.5, -2.5, .2, .42]].forEach((c) => p.capacitor(...c)); return p;
}

const montar = (kit) => {
  const k = modernas(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, frontal, bandeja, plastico, liso, metal, borracha, gCaixa, gTubo } = k, preto = plastico("#1c1c1f", .44, .3), fosco = plastico("#101012", .58), grao = plastico("#232326", .7, .9), vao = liso("#050506", .95), prata = metal("#c9cdd3", .28);
  const base = camada(0, -2.6, { nome: "Base" }); bandeja(base, LARG, PROF, .28, CHAO, preto); repetir(base, gTubo(.36, .1), borracha("#111113"), [[-5.1, -2.7], [5.1, -2.7], [-5.1, 2.7], [5.1, 2.7]].map(([x, z]) => [x, -.03, z]));
  const nivel = camada(.26, -.9, { nome: "Placa-mãe" }), p = placaColeco(k, nivel); v.chaveNaPlaca(nivel, p, .5, 2.3, { peca: "chave", w: 1.1, d: .66, h: .62, haste: .5, cor: "#d9dce0" }); tubo(nivel, .2, .6, metal("#c2c6cb", .32), 5.1, p.T, 2.3, "reset", .24); p.usar(5.1, 2.3, .7, .7); p.espalhar(60);

  // Tampa: à esquerda, o lugar fundo dos dois controles. À direita, a área com textura e o encaixe do cartucho
  const tampa = camada(C, 2, { nome: "Tampa" }); laje(tampa, comFuros(redondo(LARG, PROF, .22), redondo(5.66, 2.5, .2, -2.95, VAO[0] + .72), redondo(5.66, 2.5, .2, -2.95, VAO[1]), redondo(3.4, 1, .08, 2.9, .9)), ALTO, preto, 0, 0, 0, null, .07, 3); caixa(tampa, 5.9, .1, 5.5, fosco, -2.95, .4, -.75, null, .03);
  const grade = (x, z, d, n) => repetir(tampa, gCaixa(.1, .03, d, .01), vao, Array.from({ length: n }, (_, i) => [x + i * .205, ALTO + .006, z])); grade(-5.5, 2.42, 1, 21); laje(tampa, comFuros(redondo(5.36, 4.9, .1, 2.94, -.86), redondo(5.28, 4.82, .07, 2.94, -.86)), .03, vao, 0, ALTO - .022, 0, null, .002); laje(tampa, comFuros(redondo(5.2, 3.9, .06, 2.94, -.4), redondo(3.4, 1, .08, 2.9, .9)), .02, grao, 0, ALTO, 0, null, .006); grade(.5, -2.82, .7, 24);
  laje(tampa, redondo(3.7, 1, .08, 2.86, 2.2), .05, prata, 0, ALTO, 0, null, .015); laje(tampa, redondo(3.54, .84, .05, 2.86, 2.2), .01, plastico("#e9e6dc", .4), 0, ALTO + .05, 0, null, 0); ["INSERT CARTRIDGE WITH LABEL", "FACING FRONT OF THE CONSOLE"].forEach((t, i) => k.letreiro(tampa, t, .16, "#26262a", 2.86, ALTO + .066, 2.05 + i * .3, { peso: 700, espaco: 1 }));
  laje(tampa, redondo(1, .78, .06, .5, 2.3), .02, fosco, 0, ALTO, 0, null, .005); v.corredica(tampa, .5, ALTO + .02, 2.3, { w: .8, d: .4, lado: 1, alto: .2 }); k.letreiro(tampa, "OFF  ON", .13, "#d9dce0", .5, ALTO + .024, 1.8, { peso: 700 }); laje(tampa, redondo(.84, .78, .06, 5.1, 2.3), .02, fosco, 0, ALTO, 0, null, .005); tubo(tampa, .22, .16, plastico("#34343a", .34), 5.1, ALTO + .01, 2.3, null, .24, .05); k.letreiro(tampa, "RESET", .13, "#d9dce0", 5.1, ALTO + .024, 1.8, { peso: 700 });
  // Frente: faixa de alumínio, nome colorido e a porta dos módulos
  const aluminio = escovado(1400, 60, () => {}, { a: "#d9dce0", b: "#a9adb4", c: "#eceef0" }); frontal(tampa, redondo(LARG - .34, 1.06, .07, 0, -.64), .04, prata, 0, 0, F - .01, null, .01); frontal(tampa, redondo(LARG - .44, .96, .04, 0, -.64), .02, fosco, 0, 0, F + .026, null, .004); k.adesivo(tampa, LARG - .46, .42, .03, aluminio, 0, .9, F + .05); k.letreiro(tampa, "EXPANSION MODULE INTERFACE", .18, "#17171a", 2.86, .96, F + .075, { de: "frente", peso: 800, espaco: 2 });
  k.adesivo(tampa, 3, .4, .02, textura(1200, 160, (g, w, h) => { g.fillStyle = "#101012"; g.fillRect(0, 0, w, h); g.font = "900 122px Gabarito, sans-serif"; g.textBaseline = "middle"; g.letterSpacing = "6px"; let x = 14; [..."COLECOVISION"].forEach((l, i) => { g.fillStyle = ["#ff4a3a", "#ff7a2a", "#ffb02a", "#ffe04a", "#8ade4a", "#3ad08a", "#3ac8e0", "#3a8af0", "#6a6af0", "#a45af0", "#e85ac0", "#ff4a7a"][i]; g.fillText(l, x, h / 2 + 8); x += g.measureText(l).width; }); }), -4.02, .44, F + .044);
  k.letreiro(tampa, "VIDEO GAME SYSTEM", .17, "#e4e6e8", -1.3, .4, F + .05, { de: "frente", peso: 600, espaco: 2 }); frontal(tampa, comFuros(redondo(.9, .24, .04, 5.27, -.4), redondo(.84, .18, .03, 5.27, -.4)), .01, prata, 0, 0, F + .046, null, .002); k.letreiro(tampa, "COLECO", .13, "#e4e6e8", 5.27, .4, F + .05, { de: "frente", peso: 800, espaco: 3 });
  const porta = camada(C, .6, { nome: "Porta dos módulos", mover: (n) => [0, 0, n * 2.2] }); frontal(porta, comFuros(redondo(3.9, 1.02, .1, 2.86, .03), redondo(3.4, .6, .06, 2.86, .01)), .3, plastico("#161618", .36, .1), 0, 0, F + .04, "porta", .05); frontal(porta, redondo(3.5, .7, .05, 2.86, .01), .14, fosco, 0, 0, F + .05, "porta", .01); frontal(tampa, redondo(3.4, .7, .06, 2.86, -.1), .03, vao, 0, 0, F + .012, null, .005);

  // Um controle fica guardado no lugar de trás. Ele abre em duas partes
  const Y = C + .51, lado = (c) => { const q = new Group(); q.position.set(-2.95, 0, VAO[0] + .72); q.rotation.y = Math.PI / 2; c.add(q); return q; }; corpoColeco(kit, lado(camada(Y, 3.5, { nome: "Controle" })), COLECO, "controle", "contatos"); tampaColeco(kit, lado(camada(Y + .7, 5, { nome: "Tampa do controle" })), COLECO, "numeros", "alavanca");
  cartuchoColeco(kit, camada(C + .5, 5.6, { nome: "Cartucho" }), 2.9, .9);
  k.fonteDeFora(camada(0, 0, { nome: "Fonte de fora", solta: true }), 10.7, -4.2, -.25, { w: 3, h: 2.1, d: 4.2, etiqueta: "#c9cdd3", linhas: ["COLECOVISION", "ENTRADA 120V 60Hz", "SAÍDA +5V  -5V  +12V"], acesa: null, cabo: [[1.4, .6, -F - .1], [1.7, .4, -4.6], [4.8, .12, -6], [8.6, .2, -5.8], [10.4, .9, -6.4]], parede: [[11.6, .5, -6.2], [12.6, .12, -8.4], [14.6, .12, -10.6]] });
  return { saida: [-1.4, .5, -F], porta: [-LARG / 2, 1.1, -1.2, -Math.PI / 2], piso: [LARG, PROF], largo: 17, alto: 6.4, abre: 11.4, centro: 1.7, sobe: 2.2 };
};

export default {
  comodo,
  montar,
  controle: (k, g) => coleco(k, g),
  cena: "kong",
  sobre: "Prometia levar o fliperama para casa e cumpriu: vinha com Donkey Kong na caixa, quase igual ao das máquinas. A Coleco fazia brinquedos e piscinas de plástico e, com ele, passou a brigar com a Atari.",
  ficha: [["Lançamento", "Agosto de 1982"], ["Preço", "Cerca de 175 dólares"], ["Processador", "Z80A, 3,58 MHz"], ["Memória", "1 KB, mais 16 KB só para a imagem"], ["Vendidos", "Mais de 500 mil até o Natal de 1982"]],
  dentro: ["De cima para baixo: o cartucho, o controle aberto em dois, a tampa, a porta dos módulos, a placa-mãe e a base.", "Atrás da porta da frente há uma tomada grande. Nela entrava um módulo que rodava os cartuchos do Atari 2600, um volante com pedal e até um computador inteiro."],
  defeitos: [
    { titulo: "A imagem vem embaralhada ao ligar", nome: "Chave de ligar", falha: "Contatos sujos", peca: "chave", tela: "blocos", texto: "É o defeito mais comum dele. A graxa de dentro da chave endurece e as três tensões da fonte não chegam juntas.", conserto: "Ligue e desligue dezenas de vezes com limpa-contato. O certo mesmo é trocar a chave por uma nova." },
    { titulo: "Não liga", nome: "Fonte de fora", falha: "Cansou", peca: "fonte", tela: "apagado", texto: "Ela é pesada e manda três tensões diferentes por um cabo só. Com a idade, uma delas cai e o console fica com a tela preta.", conserto: "Meça as três saídas: 5 volts, 5 negativos e 12. Hoje existem fontes novas, menores e mais frias." },
    { titulo: "Riscos coloridos cobrem o jogo", nome: "Memória de vídeo", falha: "Um dos oito chips queimou", peca: "vram", tela: "riscado", texto: "Estes oito chips guardam o desenho da tela. Eles trabalham quentes, e basta um falhar para a imagem toda ficar riscada.", conserto: "Ache o chip que esquenta mais que os outros e troque. Muita gente troca os oito por chips modernos, que só pedem 5 volts." },
    { titulo: "O personagem não sai do lugar", nome: "Chip dos controles", falha: "Queimado por estática", peca: "controles", tela: "controle", texto: "Encostar no controle em um dia seco pode dar um choquinho. Ele entra pela tomada e queima o chip que lê a alavanca.", conserto: "Troque o 74LS541, que é barato e ainda se fabrica. E desligue o console antes de mexer nos controles." },
    { titulo: "Ele anda sozinho para um lado", nome: "Alavanca", falha: "Presa ou quebrada", peca: "alavanca", tela: "puxando", texto: "A alavanca é curta e dura, e a base dela racha de tanto uso. Aí ela não volta mais para o meio.", conserto: "Abra os parafusos de trás do controle, limpe e cole a base. Há peças novas feitas em impressora 3D." },
    { titulo: "Pede para desligar e pôr o cartucho", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "aviso", aviso: ["TURN GAME OFF", "BEFORE", "INSERTING", "CARTRIDGE"], texto: "É o aviso que aparece quando ele liga vazio. Com poeira no encaixe, ele não percebe que há um cartucho ali.", conserto: "Limpe os contatos do cartucho com álcool isopropílico e encaixe de novo, com o console desligado." },
  ],
};
