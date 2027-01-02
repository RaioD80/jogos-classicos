// Master System Super Compact, da Tectoy: o console virou o controle e manda a imagem para a TV pelo ar.
import { Shape, redondo, circulo, comFuros, curvas } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { cruz } from "../controles.js";
import original, { cartucho } from "./master.js";

const LARG = 9.4, PROF = 5, F = PROF / 2;

/** cores: { corpo, escuro, tecla, letra, faixa }. nome: o que está escrito na frente. */
export const criar = (cores, nome) => function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, encaixe, nove, placa, parafusos, plastico, liso, metal, gCaixa } = modernas(kit), corpo = plastico(cores.corpo, .42), escuro = plastico(cores.escuro, .5), tecla = plastico(cores.tecla, .36), vao = liso("#050506", .95);
  // Vista de cima: as duas pontas descem para as mãos
  const forma = (f = 0) => curvas([-LARG / 2 + .9 + f, F - .7 - f], [-2, F - .9 - f, 2, F - .9 - f, LARG / 2 - .9 - f, F - .7 - f], [LARG / 2 + .1 - f, F - .5 - f, LARG / 2 + .1 - f, 1, LARG / 2 - .1 - f, 0], [LARG / 2 - .2 - f, -F + .3 + f, 3.4, -F + f, 2.6, -F + f], [1, -F + f, -1, -F + f, -2.6, -F + f], [-3.4, -F + f, -LARG / 2 + .2 + f, -F + .3 + f, -LARG / 2 + .1 + f, 0], [-LARG / 2 - .1 + f, 1, -LARG / 2 - .1 + f, F - .5 - f, -LARG / 2 + .9 + f, F - .7 - f]);

  const base = camada(0, -2.5, { nome: "Tampa de baixo" }); laje(base, forma(), .16, escuro, 0, 0, 0, null, .05, 3); laje(base, comFuros(forma(), forma(.16)), .72, escuro, 0, .08, 0, null, .03, 3); laje(base, comFuros(forma(.15), forma(.26)), .34, vao, 0, .62, 0, null, .01); nove(base, 3.2, .42, F - .72); letreiro(base, "2", .2, cores.letra, 2.35, .42, F - .78, { de: "frente", peso: 800 });
  // Pilhas, dentro da tampa de baixo
  const P = "pilhas"; laje(base, comFuros(redondo(5.4, 1.36, .12, 0, 1.05), redondo(5.2, 1.16, .08, 0, 1.05)), .5, escuro, 0, .14, 0, null, .02); [-1.3, 1.3].forEach((x) => [.76, 1.34].forEach((z, i) => { const l = i ? 1 : -1; tubo(base, .27, 2.1, plastico("#23252b", .4), x + 1.05, .46, z, P).rotation.z = Math.PI / 2; tubo(base, .275, .6, plastico("#d98b2b", .36), x + l * .76 + .3, .46, z, P).rotation.z = Math.PI / 2; tubo(base, .1, .12, metal("#d9dde2", .25), x + l * 1.1 + .06, .46, z, P).rotation.z = Math.PI / 2; }));

  const nivel = camada(.72, -.5, { nome: "Placa-mãe" }), p = placa(nivel, 7.8, 2.9, 0, -.7, { semente: 39, verde: "#23603a", claro: "#357f50" }); encaixe(nivel, 4.3, 0, -1.45); p.usar(0, -1.45, 4.7, 1); p.chip("CPU + VÍDEO", "315-5680", 1.3, 1.3, -.9, .02, "vdp", 4); p.chip("RAM", "24 KB", 1, .5, .6, -.1); p.chip("ROM", "JOGO", 1, .6, 2, -.1); p.capacitor(-3.2, -.3, .16, .36); p.capacitor(3.4, -.4, .16, .36);
  // Transmissor de TV, com a bobina e a antena
  const A = "antena"; caixa(nivel, 1.1, .5, .9, metal("#c3c8ce", .3), -3.1, .07, -1.35, A, .03); p.usar(-3.1, -1.35, 1.3, 1.1); tubo(nivel, .15, .3, plastico("#e8e6df", .4), -3.1, .55, -1.35, A); caixa(nivel, .56, .36, .56, plastico("#17171a", .5), 3.4, .07, -1.7, "forca", .05); p.usar(3.4, -1.7, .7, .7); p.espalhar(34);

  // Frente, com o direcional, os dois botões e a pausa: aqui ela finalmente fica nas mãos do jogador
  const frente = camada(.8, 3.3, { nome: "Frente" }), Y = .62, Q = "frente"; laje(frente, forma(), Y, corpo, 0, 0, 0, Q, .2, 5); laje(frente, redondo(3, 1.5, .3, 0, .75), .05, escuro, 0, Y - .015, 0, Q, .02); letreiro(frente, "MASTER SYSTEM", .25, cores.letra, 0, Y + .045, .5, { peso: 700, espaco: 2 }).userData.peca = Q; letreiro(frente, nome, .3, cores.faixa, 0, Y + .045, .98, { peso: 800, espaco: 2, italico: true }).userData.peca = Q;
  laje(frente, circulo(1.02, -3.1, .15), .05, escuro, 0, Y - .015, 0, Q, .02); cruz({ caixa, tubo, plastico }, frente, tecla, -3.1, Y, .15, 1.5, .2); [[2.6, .45, "1"], [3.75, 0, "2"]].forEach(([x, z, n]) => { laje(frente, circulo(.58, x, z), .05, escuro, 0, Y - .015, 0, Q, .02); tubo(frente, .46, .2, tecla, x, Y, z, "botoes", .46, .08); letreiro(frente, n, .24, cores.letra, x + .1, Y + .01, z - .78, { peso: 800 }).userData.peca = Q; });
  [[-.55, "PAUSE"], [.65, "POWER"]].forEach(([x, n]) => { laje(frente, redondo(.7, .26, .1, x, -.55), .12, n === "PAUSE" ? tecla : liso(cores.faixa, .4), 0, Y - .01, 0, Q, .04); letreiro(frente, n, .13, cores.letra, x, Y + .01, -.24, { espaco: 1 }).userData.peca = Q; });
  laje(frente, comFuros(redondo(4.6, 1, .14), redondo(4.12, .76, .06)), .12, escuro, 0, Y - .02, -1.45, Q, .03); caixa(frente, 4.12, .02, .76, vao, 0, Y + .06, -1.45, Q, .005); repetir(frente, gCaixa(.06, .03, .5, .01), vao, Array.from({ length: 7 }, (_, i) => [3.5 + i * .13, Y - .012, -1.2]), Q);
  // Antena de metal, puxada para cima
  const haste = camada(1.04, 3.9, { nome: "Antena" }); [[.13, 2.2, 0], [.11, 2.1, 2.1], [.09, 2, 4.1]].forEach(([r, h, y]) => { tubo(haste, r, h, metal("#d5d9de", .2), -3.1, y, -2.05, A, r, .02); }); tubo(haste, .14, .2, metal("#d5d9de", .2), -3.1, 6.1, -2.05, A, .14, .06); tubo(haste, .24, .34, escuro, -3.1, -.1, -2.05, A, .24, .06);

  const cart = camada(1.2, 5.2, { nome: "Cartucho" }); cartucho(kit, cart, 0, -1.45); parafusos(base, [[-3.9, 1.6], [3.9, 1.6], [-3.4, -1.6], [3.4, -1.6]], .18);
  return { piso: [LARG, PROF], largo: 13, alto: 8.6, abre: 7, centro: 2, sobe: 1.5 };
};

const [encaixe] = original.defeitos;

export default {
  ...original,
  montar: criar({ corpo: "#26262b", escuro: "#17171a", tecla: "#5a5b64", letra: "#e6e7ec", faixa: "#ff4a40" }, "SUPER COMPACT"),
  sobre: "Criado pela Tectoy e vendido só por aqui. O console inteiro virou um controle com antena: ele transmite o jogo pelo ar e a TV pega como se fosse um canal. Funciona com quatro pilhas.",
  ficha: [["Lançamento", "1994"], ...original.ficha.slice(1, 3), ["Jogo", "Cartucho, e um que vem na memória"], ["Mudou", "Ficou sem fio: o próprio console é o controle"]],
  dentro: ["De cima para baixo: o cartucho, a antena, a frente com os botões, a placa e a tampa de baixo com as pilhas.", "Um chip só faz o trabalho do processador, do vídeo e do som. A caixinha de metal é um transmissor de TV em miniatura, ligado na antena."],
  defeitos: [
    { titulo: "A imagem chega com chuvisco", nome: "Antena", falha: "Sinal fraco ou haste quebrada", peca: "antena", tela: "tremendo", texto: "O sinal viaja pelo ar e é bem fraquinho. Longe da TV, com a haste quebrada ou perto de um ventilador, a imagem chuvisca.", conserto: "Puxe a antena inteira e chegue mais perto da TV. As TVs novas, só digitais, não pegam esse canal: elas precisam de um aparelho antigo no meio." },
    { titulo: "As pilhas vazaram", nome: "Caixa de pilhas", falha: "Contatos corroídos", peca: "pilhas", tira: "frente", tela: "apagado", texto: "Pilha esquecida por meses solta um pó branco que come as molas. Sem contato, nada liga.", conserto: "Limpe com vinagre branco e um cotonete, depois com álcool isopropílico. Mola muito comida precisa ser trocada." },
    { ...encaixe, texto: "O cartucho fica em pé no meio do aparelho e balança enquanto se joga. Com sujeira nos contatos, a leitura falha no meio da partida." },
    { titulo: "Um botão parou de funcionar", nome: "Botões 1 e 2", falha: "Borracha gasta", peca: "botoes", tela: "controle", texto: "Aqui o controle faz parte do console. Quando a borracha do botão gasta, não dá para trocar só o controle.", conserto: "Abra a frente e limpe a borracha e a placa com álcool isopropílico. Também existe tinta condutiva para refazer o contato." },
    { titulo: "Não liga na tomada", nome: "Entrada da fonte", falha: "Solda trincada ou fonte errada", peca: "forca", tira: "frente", tela: "apagado", texto: "A fonte dele é de 5 volts, diferente da dos outros Master System. Uma fonte de 9 volts pode queimar o console.", conserto: "Teste com pilhas. Se funcionar, refaça a solda da entrada e confira os volts da fonte." },
    { titulo: "Aparecem quadrados na tela", nome: "Chip principal", falha: "Solda rachada", peca: "vdp", tira: "frente", tela: "blocos", texto: "O chip que faz quase tudo tem pernas muito finas. Uma queda racha a solda delas, e a imagem se desmancha.", conserto: "Refazer essas soldas pede ferro de ponta fina e lupa. Vale levar a um técnico." },
  ],
};
