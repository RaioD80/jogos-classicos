// Xbox 360 (primeiro modelo), deitado, por dentro e por fora.
import { Shape, redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica, abertura } from "../pecas-modernas.js";
import comodo from "../comodos/x360.js";

const LARG = 11, PROF = 9.7, XL = -1.25, CURVA = .17; // XL: centro do leitor. CURVA: quanto a caixa afina no meio.

// Vista de frente: em cima e embaixo a caixa entra um pouco no meio, como quem prende a respiração.
function cintura(w, y0, y1, r, baixo, cima) {
  const s = new Shape(), a = w / 2;
  s.moveTo(-a + r, y0); s.quadraticCurveTo(0, y0 + baixo * 2, a - r, y0); s.quadraticCurveTo(a, y0, a, y0 + r); s.lineTo(a, y1 - r); s.quadraticCurveTo(a, y1, a - r, y1);
  s.quadraticCurveTo(0, y1 - cima * 2, -a + r, y1); s.quadraticCurveTo(-a, y1, -a, y1 - r); s.lineTo(-a, y0 + r); s.quadraticCurveTo(-a, y0, -a + r, y0); return s;
}
/** Leitor de DVD sem a gaveta, com o centro em x. Os três modelos usam o mesmo. */
export function leitorDeDvd({ laje, caixa, tubo, leitorOtico, plano, metal, plastico }, pai, x, z = .6) {
  laje(pai, comFuros(redondo(5.5, 6.4, .12, x, z + .75), redondo(4.1, 3.6, .2, x + .15, z)), 1.1, metal("#b7bbc1", .34), 0, 0, 0, null, .03); caixa(pai, 4.2, .05, 3.7, plastico("#1b1c20", .6), x + .15, .1, z, null, .01);
  tubo(pai, .5, .3, metal("#c9cdd3", .2), x - 1.05, .62, z); tubo(pai, .16, .2, metal("#eef0f3", .1), x - 1.05, .9, z); leitorOtico(pai, x + .05, .3, z, 2.1, null, "leitor"); plano(pai, 1.9, .9, etiquetaTecnica(420, 200, ["LEITOR DE DVD", "CLASS 1 LASER PRODUCT"]), x + 1.35, 1.106, z + 3.3);
}
/** Gaveta com o disco. f: frente do console. corpo: plástico da bandeja. frente: plástico da ponta que aparece fechada. */
export function gavetaDeDvd({ laje, caixa, letreiro, repetir, disco, plastico, gCaixa }, pai, x, f, { corpo, frente, letra, alto = .6, larg = 5.45, y = -.42 }) {
  const G = "gaveta";
  laje(pai, comFuros(redondo(5, 5.6, .3, x, f - 3.1), redondo(1.2, 2.6, .5, x, f - 2.45)), .13, corpo, 0, -.16, 0, G, .03); laje(pai, comFuros(circulo(2.46, x, f - 3.3), circulo(2.32, x, f - 3.3)), .06, corpo, 0, -.04, 0, G, .015);
  caixa(pai, larg, alto, .2, frente, x, y, f - .02, G, .07); letreiro(pai, "XBOX 360", .23, letra, x + larg / 2 - .98, y + .3, f + .085, { de: "frente", peso: 800, espaco: 5 }).userData.peca = G;
  repetir(pai, gCaixa(.08, .1, .12, .01), plastico("#8b8e94", .4), Array.from({ length: 22 }, (_, i) => [x - 2.52, -.16, f - 5.75 + i * .22]), G);
  disco(pai, 2.26, rotuloDisco("trincheira", 2.4, "GEARS OF WAR", "DVD", "#1a0f0ce0", "#ffffff"), x, .02, f - 3.3);
}
const setor = (r0, r1, a0, a1) => { const s = new Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); return s; };

function montar(kit) {
  const k = modernas(kit), { camada, repetir, caixa, laje, letreiro, bandeja, placa, parafusos, plastico, liso, metal, prateado, luz, gTubo, frontal, botao, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, rede, usb, forca, avMultipla, respiro } = k;
  const branco = plastico("#e4e1d8", .44, .05), claro = plastico("#cfcdc6", .46, .05), cinza = plastico("#8b8e94", .42), prata = prateado("#c9ccd1", .3), vao = liso("#0a0a0b", .9), f = PROF / 2, aluminio = metal("#c4c8ce", .3);

  // Base, com a chapa de metal furada
  const base = camada(0, -2.6, { nome: "Base" });
  bandeja(base, LARG - .15, PROF - .5, .5, 1.05, branco); laje(base, redondo(LARG - .7, PROF - 1, .3), .05, metal("#b9bdc3", .36), 0, .27, 0, null, .01);
  respiro(base, 26, 4, .3, 0, .325, 3.6, { de: "cima", r: .07 });

  // Placa-mãe
  const nivel = camada(.42, -.7, { nome: "Placa-mãe" }), p = placa(nivel, 10, 8.5, 0, -.15, { semente: 211, verde: "#2b7348", claro: "#4a9c68" });
  nucleo(nivel, p, "CPU", "3 NÚCLEOS", 1.75, 2.9, -1.1); nucleo(nivel, p, "GPU", "VÍDEO", 2, -1.3, .5, "gpu", { parte: .44, outros: [[.66, 0, .26, .4]] });
  memoria(nivel, p, [[-3, -.2], [-3, 1], [-1.9, 2.25, Math.PI / 2], [-.7, 2.25, Math.PI / 2]], { nome: "GDDR3", codigo: "128 MB" });
  p.chip("PONTE SUL", "X802478", 1.25, 1.25, 1.6, 2.7, null, 4); p.chip("HANA", "IMAGEM", 1.05, 1.05, 3.1, -3.25, "imagem", 4); p.chip("NAND", "16 MB", .95, .7, 3.9, 1.9);
  regulagem(nivel, p, [[4.45, -2.3], [4.45, -1.1], [4.45, .1], [.7, -2.9], [0, -2.9]]); [[-4.4, -2.6], [-4.4, -1.9], [-4.4, 2.6], [1.5, -.2], [1.5, .5], [1.5, -.9]].forEach(([x, z]) => p.capacitor(x, z, .21, .56));
  avMultipla(nivel, 3.1, .07, -4.45); forca(nivel, 4.4, .07, -4.45, { tres: true }); rede(nivel, 1.9, .07, -4.45); usb(nivel, 1.1, .1, -4.5, { lado: -1 }); [3.1, 4.4, 1.9, 1.1].forEach((x) => p.usar(x, -4.2, 1.1, .6)); miudezas(nivel, p, 150);

  // Dissipadores: um alto para o processador e um baixo para o chip de vídeo, que fica embaixo do leitor
  const frio = camada(.66, 1.1, { nome: "Dissipadores" });
  caixa(frio, 1.9, .16, 1.9, cobre(), 2.9, 0, -1.1, null, .03); aletas(frio, 2.5, 1.75, 2.5, 2.9, .14, -1.1, 21, aluminio); [-.5, .5].forEach((x) => tuboDeCalor(frio, [[2.9 + x, .22, -.6], [2.9 + x, .3, .1], [2.9 + x, .8, .42], [2.9 + x, 1.6, .42]], .13));
  aletas(frio, 2.7, .62, 3, -1.3, 0, .5, 21, aluminio, null); parafusos(frio, [[1.75, -2.2], [4.05, -2.2], [-2.5, -.8], [-.1, -.8], [-2.5, 1.8], [-.1, 1.8]], .12);

  // Andar do leitor: o leitor de DVD, as duas ventoinhas e o duto branco que leva o ar
  const andar = camada(1.36, 3.3, { nome: "Leitor e ventoinhas" }), V = "ventoinha";
  leitorDeDvd(k, andar, XL);
  [-3.35, -1].forEach((x) => ventoinha(andar, .98, .62, x, .34, -4.5, { eixo: "z", peca: V, cor: "#3a3c43", corPas: "#2b2c32", pas: 11 }));
  const d = new Shape(); [[-4.5, 3.8], [1.6, 3.8], [4.3, 2.5], [4.3, -.2], [1.62, -.2], [1.62, 1.95], [-4.5, 1.95]].forEach(([x, y], i) => (i ? d.lineTo(x, y) : d.moveTo(x, y)));
  laje(andar, d, 1.35, plastico("#d9d6cc", .4, .04), 0, -.05, 0, "duto", .08); caixa(andar, 2.3, .02, 2.2, plastico("#c6c3b9", .5, .04), 2.95, 1.3, -1.05, "duto", .01);
  // Placa da frente, com as luzes do anel
  caixa(andar, 1.9, 1.5, .08, plastico("#2b7348", .4), 4.2, -.2, 4.05, null, .01); [[-.4, .3], [.4, .3], [-.4, -.4], [.4, -.4]].forEach(([x, y], i) => caixa(andar, .2, .12, .06, luz(i ? "#ff3a24" : "#8be04a", i ? .25 : 1), 4.35 + x, .55 + y, 4.1, null, .02));

  // Gaveta, que sai pela frente com o disco
  gavetaDeDvd(k, camada(2.2, 4.3, { frente: 3.2, nome: "Gaveta e disco" }), XL, f, { corpo: claro, frente: prata, letra: "#5c6067" });

  // Tampa com a frente e o disco rígido na ponta esquerda
  const tampa = camada(1.05, 8.5, { nome: "Tampa" }), T = 2.08, H = "hd";
  frontal(tampa, cintura(LARG, 0, T, .42, 0, CURVA), PROF - .3, branco, 0, 0, -f, null, .1, 4);
  frontal(tampa, comFuros(cintura(LARG, -.98, T, .42, .06, CURVA), abertura(5.56, .72, XL, 1.03, .1)), .32, branco, 0, 0, f - .32, null, .09, 4);
  caixa(tampa, 5.6, .76, .1, vao, XL, .66, f - .3, null, .02);
  // Furinhos de ar nas pontas, que diminuem até sumir
  const alto = (x) => { const t = (x + LARG / 2 - .42) / (LARG - .84); return T - 4 * CURVA * t * (1 - t); }, furos = [];
  for (let i = 0; i < 9; i++) for (let j = 0; j < 30; j++) [-1, 1].forEach((l) => { const x = l * (4.86 - i * .22), t = 1 - i * .105; furos.push([x, alto(x) - .006, -4.2 + (j + (i % 2) * .5) * .285, 0, 0, l * .06, t]); });
  repetir(tampa, gTubo(.085, .012, .085, .001), liso("#4c4e52", .9), furos).castShadow = false;
  respiro(tampa, 30, 6, .3, LARG / 2 + .003, 1, -.3, { de: "lado", r: .09 }); respiro(tampa, 15, 6, .3, -2.2, 1, -f - .003, { r: .1 });
  // Botão de ligar, com o anel de luz
  const bx = 4.42, by = .5; frontal(tampa, comFuros(circulo(.74), circulo(.62)), .05, prata, bx, by, f - .005, null, .015); botao(tampa, .63, .035, plastico("#d8d5cc", .4), bx, by, f - .01, null, .01);
  [0, 1, 2, 3].forEach((i) => { const a = i * Math.PI / 2 + .13; frontal(tampa, setor(.43, .56, a, a + Math.PI / 2 - .26), .02, i === 1 ? luz("#8be04a", 1.6) : plastico("#b4b7bb", .4), bx, by, f + .02, null, 0); }); botao(tampa, .37, .07, prateado("#dcdee1", .24), bx, by, f + .01, null, .03);
  botao(tampa, .15, .05, prata, 1.9, 1.02, f - .005); botao(tampa, .13, .03, liso("#17171a", .15), 3.1, 1.02, f - .005); botao(tampa, .1, .04, prata, 2.75, -.12, f - .005);
  // Portas dos cartões de memória e do USB
  [[-3.35, 1.3], [-1.85, 1.3], [1.35, 1.9]].forEach(([x, w]) => { caixa(tampa, w + .05, .47, .02, plastico("#9b9da2", .5), x, -.42, f - .008, null, .008); caixa(tampa, w, .42, .035, branco, x, -.395, f - .006, null, .016); });
  // Disco rígido, encaixado na ponta
  const lado = camada(1.05, 8.5, { mover: (v) => [-1.7 * v, 0, 0], nome: "Disco rígido" }), xh = -LARG / 2 - .3;
  caixa(lado, .74, 2.5, 6.4, cinza, xh, -.62, 1.3, H, .16); caixa(lado, .76, 2.52, .7, prateado("#d6d9dd", .2), xh, -.63, 4.22, H, .14); caixa(lado, .3, .06, 1, plastico("#6d7077", .5), xh + .02, 1.87, 3, H, .03); caixa(lado, .1, .5, 1.5, plastico("#1c1d21", .5), xh + .38, .5, 1.6, H, .03);
  letreiro(lado, "60 GB", .34, "#e9ebee", xh, 1.885, .6, { peso: 800 }).userData.peca = H;

  return { saida: [3.1, .72, -f + .1], piso: [LARG + .5, PROF], largo: 17.2, alto: 7, abre: 12, centro: 1.3, sobe: 2.3 };
}

export default {
  comodo,
  montar,
  cena: "trincheira",
  sobre: "Lançado em 2005, levou as partidas pela internet para a sala de muita gente. Vendeu mais de 84 milhões de unidades. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2005"], ["Processador", "IBM Xenon, 3 núcleos de 3,2 GHz"], ["Memória", "512 MB"], ["Jogo", "DVD de até 8,5 GB"], ["Vendidos", "Mais de 84 milhões"]],
  dentro: [
    "De cima para baixo: a tampa, o disco rígido, que encaixa na ponta, a gaveta com o disco, o andar do leitor e das ventoinhas, os dissipadores, a placa e a base.",
    "O leitor de DVD fica bem em cima do chip de vídeo. Por isso o dissipador dele é baixinho, e o calor se acumula ali.",
  ],
  defeitos: [
    { titulo: "Acendem três luzes vermelhas", nome: "Chip de vídeo", falha: "Solda rachada pelo calor", peca: "gpu", tela: "apagado",
      texto: "É o defeito mais famoso do console: três partes do anel do botão ficam vermelhas e a imagem não aparece. O calor entorta a placa e racha a solda embaixo do chip.",
      conserto: "O conserto duradouro é refazer a solda com máquina própria, em uma assistência. Enrolar o console em toalha, como se fazia na época, só piora." },
    { titulo: "Aparece o erro E74", nome: "Chip de imagem", falha: "Solda solta", peca: "imagem", tela: "aviso", aviso: ["ERRO DE SISTEMA", "E 74"],
      texto: "Este chip prepara a imagem que vai para a TV. Quando a solda dele falha, a tela fica cheia de linhas ou mostra o erro. Era tão comum que a garantia desse caso subiu para três anos.",
      conserto: "Teste outro cabo de vídeo primeiro. Se o erro continuar, o chip precisa ser soldado de novo ou trocado." },
    { titulo: "O disco sai riscado", nome: "Leitor de DVD", falha: "O disco balança", peca: "leitor", tela: "aviso", aviso: ["O DISCO ESTÁ SUJO", "OU DANIFICADO"],
      texto: "Se o console é mexido com o jogo rodando, o disco balança e raspa no leitor. Fica um risco em círculo, e o jogo para de abrir.",
      conserto: "Nunca vire o console ligado. Risco leve sai com polimento. Se o leitor não lê nenhum disco, troque a lente." },
    { titulo: "A gaveta não abre", nome: "Gaveta do disco", falha: "Correia frouxa", peca: "gaveta", tela: "aviso", aviso: ["ABRINDO A GAVETA"],
      texto: "Uma correia de borracha puxa a gaveta. Com o tempo ela estica, escorrega e a gaveta fica presa, ou abre só até a metade.",
      conserto: "Dá para abrir com um clipe no furinho do leitor. Depois limpe a polia e troque a correia, que é barata." },
    { titulo: "O console esquenta e desliga", nome: "Ventoinhas", falha: "Paradas ou com poeira", peca: "ventoinha", tela: "parado", tira: "duto",
      texto: "Duas ventoinhas puxam o ar pelo duto branco. Com poeira ou uma delas parada, o console trava, acende duas luzes vermelhas e desliga.",
      conserto: "Limpe as grades e as ventoinhas e deixe o console fora de estantes fechadas. Ventoinha que não gira deve ser trocada." },
    { titulo: "Os jogos salvos somem", nome: "Disco rígido", falha: "Mau contato ou defeito", peca: "hd", tela: "aviso", aviso: ["DISPOSITIVO DE", "ARMAZENAMENTO", "NÃO ENCONTRADO"],
      texto: "O disco rígido encaixa na ponta do console. Contato sujo ou disco cansado fazem ele sumir da lista de aparelhos.",
      conserto: "Com o console desligado, solte o disco, limpe os contatos e encaixe de novo. Se continuar sumindo, troque o disco." },
  ],
};
