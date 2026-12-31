// Nintendo Switch Lite: menor, só portátil, com os controles presos no corpo.
import { Shape, redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica, apoiado } from "../pecas-modernas.js";
import original from "./switch.js";

const LARG = 14.55, PROF = 6.37, XA = 5.95, R = 1.3, COR = "#35b5b0"; // XA: meio da coluna de botões, dos dois lados
const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const seta = (t) => { const s = new Shape(); s.moveTo(0, t); s.lineTo(t * .9, -t * .7); s.lineTo(-t * .9, -t * .7); return s; };

function montar(kit, _, telaPropria) {
  const { camada, repetir, caixa, tubo, laje, cabo, letreiro, placa, parafusos, plastico, liso, metal, borracha, gCaixa, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, plano, visor } = modernas(kit);
  const casco = plastico(COR, .5, .08), fosco = plastico("#1b1c20", .56, .1), vao = liso("#050506", .95), chapa = metal("#b9bec5", .34), tecla = plastico("#f0efea", .4), f = PROF / 2, deitado = (m) => { m.rotation.x = Math.PI / 2; return m; };
  const { pose, pisoEmPe } = apoiado(kit, LARG, PROF, .98, { para: [.5, -1] });

  const base = camada(0, -2.7, { nome: "Tampa traseira" }); laje(base, redondo(LARG, PROF, R), .14, casco, 0, 0, 0, null, .07, 4); laje(base, comFuros(redondo(LARG, PROF, R), redondo(LARG - .4, PROF - .4, R - .2)), .68, casco, 0, .06, 0, null, .03, 3); repetir(base, gCaixa(.05, .1, PROF - 1.4, .02), plastico("#2b9a96", .6), [-4.6, -2.3, 2.3, 4.6].map((x) => [x, .13, 0])); plano(base, 2.4, 1, etiquetaTecnica(480, 200, ["MODELO HDH-001", "15V  2,6A"], { fundo: "#2b9a96", tinta: "#e2fbf9", barras: false }), 0, .146, 1.9);
  repetir(base, gCaixa(.46, .12, .05, .02), vao, Array.from({ length: 5 }, (_, i) => [-1.4 + i * .6, .4, -f])); caixa(base, .44, .2, .1, tecla, -5, .34, -f, null, .05); caixa(base, 1.2, .2, .1, tecla, -3.9, .34, -f, null, .05); deitado(tubo(base, .17, .04, vao, 1.9, .45, -f - .03)); caixa(base, 2, .3, .06, casco, 3.4, .28, -f - .01, null, .03); caixa(base, .8, .26, .05, vao, 0, .32, f, null, .01); [-1, 1].forEach((l) => caixa(base, 2.1, .44, .4, tecla, l * 5.7, .3, -f + .14, null, .16));

  const frio = camada(.16, -1, { nome: "Ventoinha e dissipador" }), V = "ventoinha"; laje(frio, comFuros(redondo(9.6, 5.3, .3), circulo(.92, .5, -1.5), redondo(3.9, 3.9, .2, 2.7, .55)), .04, chapa, 0, 0, 0, null, .01); laje(frio, comFuros(circulo(1.04, .5, -1.5), circulo(.92, .5, -1.5)), .22, fosco, 0, .02, 0, null, .02); ventoinha(frio, .86, .22, .5, .01, -1.5, { peca: V, quadro: false, radial: true, cor: "#24252a", corPas: "#383a42" }); aletas(frio, 2.1, .22, .5, .4, .04, -2.45, 18, metal("#d7935f", .3), V, { base: .04, grosso: .03 }); tuboDeCalor(frio, [[-2.6, .16, .7], [-2.4, .16, -.2], [-1.6, .16, -.7], [-.7, .16, -1.4], [-.5, .18, -2.2], [1.3, .18, -2.3]], .12, V); caixa(frio, 1.3, .1, 1.3, cobre(), -2.4, .06, .2, V, .03); parafusos(frio, [[-4.5, -2.4], [4.5, -2.4], [-4.5, 2.4], [4.5, 2.4]], .04);

  const nivel = camada(.32, .9, { nome: "Placa-mãe e bateria" }), p = placa(nivel, 5, 5.2, -2.1, 0, { semente: 2019, verde: "#17424f", claro: "#2b7288" }); nucleo(nivel, p, "TEGRA X1", "NVIDIA", 1.4, -2.5, .1, null, { parte: .58 }); memoria(nivel, p, [[-1, -.35], [-1, .7]], { nome: "RAM", codigo: "2 GB", w: .86, d: .96 }); p.chip("WI-FI", "", .7, .7, -4, -.9, null, 4); p.chip("ENERGIA", "", .6, .6, -1.4, 1.95, null, 4); p.chip("32 GB", "", .9, .8, -3.8, 1.6, null, 4); regulagem(nivel, p, [[-3, -1.9], [-2.2, -1.9]]);
  const U = "usb", aco = metal("#d3d7dc", .24); caixa(nivel, .84, .27, .66, aco, 0, .08, 2.4, U, .08); caixa(nivel, .64, .14, .05, vao, 0, .145, 2.74, U, .03); caixa(nivel, 1.1, .05, .36, aco, 0, .08, 2.2, U, .01); p.usar(0, 2.3, 1.2, .9); miudezas(nivel, p, 100);
  const B = "bateria"; caixa(nivel, 3.7, .32, 3.5, plastico("#4a4d55", .5, .05), 2.75, 0, .75, B, .1); plano(nivel, 3.1, 2.7, etiquetaTecnica(620, 540, ["BATERIA", "3,8V  3570 mAh", "13,6 Wh"], { fundo: "#e9ebee", faixa: "#35b5b0" }), 2.75, .326, .75, B); [["#c8342a", -.1], ["#17181b", 0], ["#e8c23a", .1]].forEach(([c, d]) => cabo(nivel, [[1 + d, .2, -1], [.9 + d, .3, -1.3], [.5, .22, -1.4 + d], [.2, .16, -1.4 + d]], .035, plastico(c, .5), B));
  const C = "cartao"; caixa(nivel, 2.6, .06, 1.6, plastico("#17424f", .45), 3.4, 0, -2, C, .01); laje(nivel, comFuros(redondo(2, 1.5, .08, 3.4, -2), redondo(1.2, .4, .08, 3.4, -1.6)), .26, aco, 0, .06, 0, C, .03); caixa(nivel, 1.6, .12, .05, vao, 3.4, .14, -2.76, C, .01);
  // Dos dois lados, uma plaquinha com a alavanca presa por solda
  [-1, 1].forEach((l) => {
    const zA = l < 0 ? -1.3 : 1.05, A = l < 0 ? "alavanca" : null, X = l * XA; caixa(nivel, 1.9, .06, 4.9, plastico("#1d6a55", .45), X, .04, 0, null, .01); caixa(nivel, 1.24, .32, 1.24, metal("#c5cad1", .3), X, .1, zA, A, .06); caixa(nivel, .4, .14, .3, plastico("#d98a3a", .4), X - l * .76, .1, zA, A, .02); tubo(nivel, .3, .24, tecla, X, .4, zA, A, .5, .06); repetir(nivel, gCaixa(.3, .05, .3, .02), plastico("#2a2d33", .5), [[0, -.5], [.5, 0], [0, .5], [-.5, 0]].map(([a, b]) => [X + a, .1, -zA * .86 + b])); [-2.2, 2.2].forEach((z) => tubo(nivel, .09, .03, metal("#d9dde2", .25), X + .7, .1, z));
    tubo(nivel, .15, .4, tecla, X, .6, zA, A); tubo(nivel, .5, .16, borracha("#e4e3dd"), X, .92, zA, A, .45, .07); laje(nivel, comFuros(circulo(.4), circulo(.33)), .03, borracha("#cfcec8"), X, 1.07, zA, A, .01);
  });

  const cartao = camada(.46, 4.6, { nome: "Cartão do jogo", mover: (v) => [0, 0, -3.4 * suave(0, .13, v) + 2.8 * suave(.3, 1, v)] }); laje(cartao, redondo(1.5, 2.1, .1, 3.4, -2.1), .16, plastico("#3a3b42", .36, .05), 0, 0, 0, null, .04, 3); plano(cartao, 1.24, 1.24, rotuloDisco("ilha", 2, "ANIMAL CROSSING", "NEW HORIZONS", "#2f8a5ae0", "#fff6d8"), 3.4, .166, -1.85); repetir(cartao, gCaixa(1, .03, .04, .01), plastico("#26272c", .5), [0, 1, 2].map((i) => [3.4, .155, -2.95 + i * .1]));

  const tela = camada(.72, 2.7, { nome: "Tela" }), T = "tela"; laje(tela, redondo(9.7, 5.5, .2), .1, fosco, 0, 0, 0, T, .03); laje(tela, redondo(9.6, 5.4, .18), .05, liso("#070709", .07), 0, .08, 0, T, .02, 3); visor(tela, 8.52, 4.79, telaPropria(), 0, .136, 0).userData.peca = T;

  // Frente: a moldura colorida com os botões
  const frente = camada(.74, 5, { nome: "Frente" }), F = "frente"; laje(frente, comFuros(redondo(LARG, PROF, R), redondo(9.4, 5.2, .16), circulo(.64, -XA, -1.3), circulo(.64, XA, 1.05)), .24, casco, 0, 0, 0, F, .08, 4); [[-XA, -1.3], [XA, 1.05]].forEach(([x, z]) => laje(frente, comFuros(circulo(.76), circulo(.62)), .05, plastico("#2b9a96", .5), x, .22, z, F, .02));
  [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b], i) => { const z = -.98 + b * .5, x = XA + a * .5; tubo(frente, .26, .14, tecla, x, .21, z, F, .26, .05); letreiro(frente, "XABY"[i], .25, "#55585f", x, .352, z, { peso: 800 }).userData.peca = F; });
  { const x = -XA, z = 1.12; [[1.5, .5], [.5, 1.5]].forEach(([w, d]) => caixa(frente, w, .14, d, tecla, x, .21, z, F, .06)); [[0, -.52, 0], [.52, 0, 1], [0, .52, 2], [-.52, 0, 3]].forEach(([a, b, q]) => { const s = laje(frente, seta(.09), .01, plastico("#8b8e95", .5), x + a, .348, z + b, F, 0); s.rotation.y = -q * Math.PI / 2; }); }
  caixa(frente, .4, .1, .11, tecla, -4.96, .21, -2.52, F, .03); caixa(frente, .4, .1, .11, tecla, 4.96, .21, -2.52, F, .03); caixa(frente, .11, .1, .4, tecla, 4.96, .21, -2.52, F, .03); caixa(frente, .3, .08, .3, tecla, -5.06, .21, 2.5, F, .04); tubo(frente, .2, .08, tecla, 5.06, .21, 2.5, F, .2, .04); repetir(frente, gCaixa(.7, .02, .06, .01), vao, [-1, 1].flatMap((l) => [0, .16].map((d) => [l * 3.6, .225, 2.84 + d])), F);

  return { semTv: true, saida: [0, .5, -f], piso: [LARG, PROF], pisoEmPe, pose, escala: .74, largo: 17.4, alto: 8.6, abre: 4.4, centro: 2.9, sobe: .4 };
}

const [alavanca, usb, bateria, cartao, ventoinha] = original.defeitos;

export default {
  ...original,
  montar,
  legenda: "Na tela fica assim",
  sobre: "Saiu em 2019, mais barato, para quem só joga na mão. É menor, mais leve e tem os controles presos no corpo. Não liga na TV e não treme.",
  ficha: [["Lançamento", "2019"], ...original.ficha.slice(1, 4), ["Mudou", "Tela de 5,5 polegadas, controles que não saem e sem saída para a TV. Em troca, custa menos e pesa menos"]],
  dentro: ["De cima para baixo: a moldura com os botões, o cartão do jogo, a tela, a placa ao lado da bateria, a ventoinha e a tampa traseira.", "Como os controles não saem, as alavancas ficam presas por solda em duas plaquinhas, uma de cada lado. Sem a base e os trilhos, ele ficou mais fino."],
  defeitos: [
    { ...alavanca, nome: "Alavanca", tira: "frente", texto: "É o mesmo defeito dos Joy-Con, só que aqui dói mais: a alavanca não sai do console. Com o uso ela gasta por dentro, e o personagem anda sozinho.",
      conserto: "Calibre as alavancas nas configurações. Se voltar, é preciso abrir o console para trocar a peça. Já existem alavancas com ímã, que não gastam." },
    { ...usb, titulo: "A imagem não vai para a TV", falha: "Só serve para carregar", tela: "aviso", aviso: ["SEM SAÍDA", "PARA A TV"], texto: "Muita gente compra uma base e acha que ele quebrou. A entrada é igual à do Switch comum, mas dentro dele falta o circuito que manda a imagem para a TV.",
      conserto: "Não tem conserto, porque não é defeito. Para jogar na TV, só com o Switch comum ou o OLED." },
    bateria, cartao,
    { ...ventoinha, texto: "A ventoinha tem menos de três centímetros. Com poeira ela faz barulho, perde força, e o console se desliga para não queimar." , conserto: "Aspire a saída de ar do topo com ele desligado. Se o barulho continuar, a peça é barata e sai com poucos parafusos." },
    { titulo: "Riscos e manchas na imagem", nome: "Tela", falha: "Trincada por batida", peca: "tela", tela: "riscado",
      texto: "Sem capa, a tela vai para a mochila junto com chaves e moedas. Uma batida trinca a camada de dentro, e aparecem riscos e manchas coloridas.",
      conserto: "Use uma capa e uma película de vidro. A troca da tela é trabalhosa, porque a moldura é colada, mas a peça é fácil de achar." },
  ],
};
