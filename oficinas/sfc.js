// Super Famicom, o Super Nintendo do Japão: arredondado, cinza claro e com os botões coloridos. Por dentro é o mesmo.
import { Group, redondo, comFuros, rotulo } from "../pecas.js";
import * as CONTROLES from "../controles.js";
import snes, { miolo } from "./snes.js";
import comodo from "../comodos/snes.js";

const LARG = 9.4, PROF = 9.9, F = PROF / 2, ZC = -1.5, CORES = ["#d3392b", "#e8b21c", "#2f9a4a", "#2f5fc4"];

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, adesivo, bandeja, tomada, plastico, liso, luz, gCaixa } = kit;
  const claro = plastico("#d3d0ca", .48), medio = plastico("#a29f9f", .48), escuro = plastico("#68656b", .5), vao = liso("#0d0c11", .9), TINTA = "#5d5a62";

  const base = camada(0, -2.7, { nome: "Base" }); bandeja(base, LARG - .06, PROF - .06, 1.1, 1.12, claro);
  laje(base, redondo(6.5, 1.02, .5), .16, escuro, 0, .72, F - .1, null, .05, 3).rotation.x = Math.PI / 2; [[-1.62, "1"], [1.62, "2"]].forEach(([x, n]) => { tomada(base, 2.1, .54, x, .45, F + .06, [-.78, -.56, -.34, -.12, .32, .54, .76].map((a) => [a, 0]), { r: .2, corpo: "#1b1a1f" }); letreiro(base, n, .24, "#e9e6ea", Math.sign(x) * 2.94, .72, F + .066, { de: "frente", peso: 800 }); }); caixa(base, .34, .12, .06, luz("#ff3b26"), 0, .3, F - .01, null, .03);
  miolo(kit);

  // Tampa: corpo de cantos bem redondos e a parte alta do cartucho
  const tampa = camada(1.12, 5.1, { nome: "Tampa" }), t = "tampa", T = 1.36; laje(tampa, redondo(LARG, PROF, 1.15), .74, claro, 0, -.02, 0, t, .3, 7); laje(tampa, redondo(7.5, 5.5, 1.5, 0, -1.35), .94, claro, 0, T - .94, 0, t, .36, 7);
  // Fundo escuro em volta da fenda, com a portinha
  laje(tampa, comFuros(redondo(6.7, 2.3, .7, 0, ZC), redondo(5.3, 1, .08, 0, ZC)), .04, escuro, 0, T - .005, 0, null, .012); caixa(tampa, 5.3, .02, 1, vao, 0, T - .01, ZC, null, .005); [-1, 1].forEach((l) => { caixa(tampa, 5.2, .03, .47, medio, 0, T + .005, ZC + l * .245, null, .01).rotation.x = l * .07; });
  letreiro(tampa, "SUPER FAMICOM", .42, TINTA, .55, T + .002, .28, { peso: 800, espaco: 1 }); CORES.forEach((c, i) => tubo(tampa, .15, .03, plastico(c, .3, .03), -2.1 + (i % 2) * .34, T, .1 + Math.floor(i / 2) * .34, null, .15, .012));
  // Frente: moldura com ligar, ejetar e reiniciar
  const frente = new Group(); frente.position.set(0, .7, 3); tampa.add(frente); laje(frente, redondo(7.2, 2, .98), .06, medio, 0, 0, 0, null, .02, 3);
  [[-2.35, "POWER"], [2.35, "RESET"]].forEach(([x, nome], n) => { laje(frente, redondo(1.7, .84, .4), .02, vao, 0, 0, 0, null, .004).position.set(x, .055, -.14); caixa(frente, n ? 1.5 : .9, .26, .62, escuro, x + (n ? 0 : -.3), .04, -.14, null, .14); repetir(frente, gCaixa(.05, .03, .4, .01), medio, [-.14, 0, .14].map((d) => [x + (n ? 0 : -.3) + d, .29, -.14])); letreiro(frente, nome, .22, TINTA, x, .062, .56, { peso: 800, espaco: 3 }); });
  laje(frente, redondo(2.1, 1, .2), .02, vao, 0, .055, -.14, null, .004); caixa(frente, 1.96, .24, .84, claro, 0, .04, -.14, null, .12); letreiro(frente, "EJECT", .22, TINTA, 0, .062, .66, { peso: 800, espaco: 3 });

  // Cartucho de cantos redondos
  const cart = camada(2.1, 7, { nome: "Cartucho" }), corpo = laje(cart, redondo(5.05, 3, .42), .74, plastico("#8f8d92", .48), 0, 1.5, ZC - .37, null, .1, 4); corpo.rotation.x = Math.PI / 2; [-1, 1].forEach((l) => repetir(cart, gCaixa(.42, .07, .05, .01), plastico("#77757b", .5), Array.from({ length: 7 }, (_, i) => [l * 2.18, .5 + i * .2, ZC + .37])));
  adesivo(cart, 3.6, 1.85, .02, rotulo(1080, 555, "ovo", 3.2, { titulo: "SUPER MARIO WORLD", fundo: "#c42a22", cor: "#ffd93b" }), 0, .72, ZC + .37);

  return { saida: [1.2, .8, -F], porta: [-1.62, .72, F + .06], piso: [LARG, PROF], largo: 13.6, alto: 8, abre: 10.5, centro: 1.7, sobe: 2.1 };
}

const [blocos, fusivel, ppu, som, capacitores, amarelo] = snes.defeitos;

export default {
  comodo,
  controle: (k, g) => CONTROLES.snes(k, g, { coloridos: true }),
  montar,
  cena: "ovo",
  sobre: "É o Super Nintendo do Japão, de 1990, e o da Europa tem a mesma forma. Os quatro botões coloridos do controle viraram a marca dele. A Nintendo dos Estados Unidos achou redondo demais e pediu outro desenho.",
  ficha: [["Lançamento", "1990, no Japão"], ["Processador", "5A22, até 3,58 MHz"], ["Memória", "128 KB, mais 64 KB de vídeo"], ["Jogo", "Cartucho de cantos redondos"], ["Mudou", "Só por fora: a forma, as cores e a fenda, que não aceita os cartuchos quadrados dos Estados Unidos"]],
  dentro: ["De cima para baixo: o cartucho, a tampa arredondada com as três chaves, a blindagem de metal, a placa e a base.", "A placa é a mesma do modelo americano. O que impede um cartucho do outro país de entrar são dois ressaltos de plástico na fenda."],
  defeitos: [
    { titulo: "O cartucho americano não entra", nome: "Fenda do cartucho", falha: "Formato diferente", peca: "encaixe", tela: "apagado",
      texto: "Os jogos dos Estados Unidos e do Brasil são quadrados e mais largos, e batem na fenda. Por dentro, os contatos são iguais.",
      conserto: "Use um adaptador, que entra na fenda como se fosse um cartucho. Os jogos japoneses funcionam nos dois consoles." },
    { ...blocos, texto: "Os contatos do encaixe ou do cartucho estão sujos ou oxidados, e o console lê dados errados. É o defeito mais comum dele também.", conserto: "Limpe os contatos dos dois com álcool isopropílico e espere secar. Se não resolver, o encaixe sai da placa sem solda e pode ser trocado." },
    { ...fusivel, texto: "A fonte dele é a mesma do primeiro Famicom. Com outra de plugue parecido, o fusível queima para salvar os chips.", conserto: "Confira a fonte: 10 volts, com o negativo no centro. Depois troque o fusível por um do mesmo valor." },
    { ...ppu, falha: "Um deles falhou" }, som,
    { ...amarelo, texto: "O cinza claro mostra mais que o do modelo americano. Às vezes só metade amarela, porque a tampa e a base saíram de lotes diferentes de plástico.", tinta: "#c2a05a" },
  ],
};
