// Master System de 1990, menor: perdeu o cartão, o botão Reset e a luz. No Brasil, este corpo foi vendido como Master System III Compact.
import { Shape, redondo, comFuros, curvas } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import original, { cartucho } from "./master.js";

const LARG = 9.6, PROF = 6.6, F = PROF / 2, B = .8, T = 1.1; // 27 x 18,5 x 5,5 cm

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, bandeja, encaixe, nove, placa, plastico, liso, metal, gCaixa, frontal } = modernas(kit);
  const preto = plastico("#212125", .4), fosco = plastico("#151518", .6, .2), grafite = plastico("#3a3a41", .45), vao = liso("#050506", .95), vermelho = liso("#c3222a", .42), BRANCO = "#e6e7ec";

  const base = camada(0, -2.6, { nome: "Base" }); bandeja(base, LARG, PROF, .7, B, preto);
  [[-3, "1"], [-1.3, "2"]].forEach(([x, n]) => { caixa(base, 1.5, .62, .05, fosco, x, .1, F, null, .02); nove(base, x, .44, F + .04); letreiro(base, n, .16, BRANCO, x, .79, F + .012, { de: "frente", peso: 800 }); });

  const nivel = camada(.4, -.6, { nome: "Placa-mãe" }), p = placa(nivel, 8.6, 5.4, 0, 0, { semente: 37, verde: "#23603a", claro: "#357f50" });
  encaixe(nivel, 4.3, 0, -1.3); p.usar(0, -1.3, 4.7, 1.1); p.chip("Z80A", "3,58 MHz", 2.1, .66, -2.6, .3); p.chip("VDP", "315-5246", 2.5, .86, .4, .35, "vdp"); p.chip("RAM", "8 KB", 1.35, .5, -2.7, 1.3); p.chip("VRAM", "16 KB", 1.35, .5, 2.9, .35, "vdp"); p.chip("ROM", "ALEX KIDD", 1.8, .66, .5, 1.5, "memoria"); p.chip("E/S", "315-5237", 1.6, .6, 2.9, 1.5);
  const R = "rf"; caixa(nivel, 1.7, .78, 1.1, metal("#c3c8ce", .3), -3.3, .07, -2, R, .03); const j = tubo(nivel, .24, .3, metal("#d9dde2", .25), -3.3, .48, -2.6, R); j.rotation.x = -Math.PI / 2; p.usar(-3.3, -2, 1.9, 1.3);
  const E = "regulador"; caixa(nivel, 1.3, .9, .12, metal("#aeb3ba", .3), 3.4, .07, -1.5, E, .02); p.regulador(3.4, -1.24, E); p.usar(3.4, -1.5, 1.5, .9); caixa(nivel, .8, .56, .66, plastico("#17171a", .5), 3.5, .07, -2.3, E, .05);
  [-3, -1.3].forEach((x) => { caixa(nivel, 1.4, .46, .5, metal("#c9cdd2", .28), x, .07, 2.4, "portas", .03); p.usar(x, 2.3, 1.6, .7); }); [[2.4, -1.4, .2, .5], [2.4, -2.1, .17, .42], [-1.8, -2.2, .17, .4], [.8, 2.35, .15, .34]].forEach((c) => p.capacitor(...c));
  const L = "liga"; caixa(nivel, .74, .36, .8, metal("#c9cdd2", .28), 3.6, .07, 2.2, L, .03); caixa(nivel, .2, .3, .2, plastico("#e8e6df", .4), 3.6, .4, 2.2, L, .02); p.usar(3.6, 2.2, .9, 1); p.espalhar(46);

  // Tampa com o vão redondo do cartucho e a portinha que corre para o lado
  const tampa = camada(B + .02, 4.2, { nome: "Tampa" }), a = LARG / 2; laje(tampa, redondo(LARG, PROF, .7), T * .62, preto, 0, 0, 0, null, .16, 4);
  const onda = curvas([-a + .5, -F + .35], [-a + .9, -F + .2, a - .9, -F + .2, a - .5, -F + .35], [a - .4, -.6, 2.9, .5, 0, .55], [-2.9, .5, -a + .4, -.6, -a + .5, -F + .35]); const s = laje(tampa, onda, T * .42, plastico("#2a2a2f", .36), 0, T * .58, 0, null, .12, 4); s.scale.z = -1; s.position.z = 0;
  laje(tampa, comFuros(redondo(4.6, 1.2, .16), redondo(4.12, .78, .06)), .1, grafite, 0, T - .02, -1.75, null, .03); caixa(tampa, 4.12, .02, .78, vao, 0, T, -1.75, null, .005); const porta = frontal(tampa, new Shape().absellipse(0, 0, 2.5, .3, 0, Math.PI), .5, grafite, 0, T - .02, -2.95, null, .04); porta.visible = false;
  letreiro(tampa, "SEGA", .34, BRANCO, -3.3, T * .62 + .055, 2.1, { peso: 800, espaco: 4 }); letreiro(tampa, "MASTER SYSTEM", .34, "#ff4a40", -.5, T * .62 + .055, 2.1, { peso: 700, espaco: 3, italico: true }); caixa(tampa, 7.4, .012, .05, vermelho, -.6, T * .62 + .05, 2.5, null, .002);
  [[3.1, "PAUSE"], [4.05, "POWER"]].forEach(([x, n], i) => { laje(tampa, redondo(.66, .9, .16, x, 1.5), .15, i ? vermelho : grafite, 0, T * .58, 0, i ? "liga" : null, .05); letreiro(tampa, n, .13, BRANCO, x, T * .62 + .055, 2.2, { espaco: 1 }); }); repetir(tampa, gCaixa(.06, .03, 1.5, .01), vao, Array.from({ length: 9 }, (_, i) => [-4.1 + i * .2, T * .62 + .035, .6]));

  const cart = camada(B + T - .5, 6.1, { nome: "Cartucho" }); cartucho(kit, cart, 0, -1.75);
  return { saida: [-3.3, .6, -F], porta: [-3, .44, F], piso: [LARG, PROF], largo: 13.4, alto: 6.2, abre: 8.8, centro: 1.4, sobe: 1.8 };
}

const [encaixe, regulador, rf, , , portas] = original.defeitos;

export default {
  ...original,
  montar,
  sobre: "É o Master System menor e mais barato, de 1990. Perdeu a entrada de cartão, o botão Reset e até a luz de ligado, mas ganhou o Alex Kidd na memória. No Brasil, este corpo se chamou Master System III Compact.",
  ficha: [["Lançamento", "1990"], ...original.ficha.slice(1, 3), ["Jogo", "Cartucho"], ["Mudou", "Ficou menor, sem cartão e sem luz, e já vinha com um jogo na memória"]],
  dentro: ["De cima para baixo: o cartucho, a tampa com os botões, a placa e a base.", "A placa faz o mesmo trabalho com menos peças. O jogo Alex Kidd mora em um chip e começa sozinho quando não há cartucho."],
  defeitos: [
    { ...encaixe, texto: "Com os contatos sujos, o console lê o cartucho errado e mostra esse aviso. Às vezes ele nem percebe o cartucho e abre o Alex Kidd da memória." },
    { ...rf, titulo: "A imagem da antena é ruim", nome: "Saída da antena", texto: "Este modelo só tem a saída de antena, que mistura som e imagem em um fio. Com os anos ela enfraquece e a imagem treme.", conserto: "Troque o cabo por um novo. Muita gente instala uma saída de áudio e vídeo na placa, e a melhora é enorme." },
    { ...regulador, conserto: "Confira a fonte: 9 volts, com o negativo no centro. Como não há luz de ligado, meça a energia antes de condenar o console. Depois troque o regulador 7805." },
    { titulo: "O console liga e desliga sozinho", nome: "Botão de ligar", falha: "Contato gasto", peca: "liga", tela: "piscando", texto: "O botão corre para o lado e o contato fica gasto. Qualquer toque no console corta a energia por um instante e o jogo recomeça.", conserto: "Pingue limpa-contatos na chave e mexa várias vezes. Se continuar, troque a chave." },
    { titulo: "Some um pedaço do desenho", nome: "Memória de vídeo", falha: "Solda fria ou chip cansado", peca: "vdp", tela: "blocos", texto: "O chip de vídeo monta a tela usando 16 KB só dele. Se um contato falha, surgem quadrados trocados por cima do jogo.", conserto: "Limpe o cartucho primeiro, porque o sintoma é parecido. Se continuar, refaça a solda do chip de vídeo e da memória." },
    portas,
  ],
};
