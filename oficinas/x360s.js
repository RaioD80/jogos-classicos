// Xbox 360 S, deitado. Um chip só, uma ventoinha só e o disco rígido do lado de dentro.
import { Shape, redondo, circulo, comFuros } from "../pecas.js";
import { modernas, etiquetaTecnica, abertura } from "../pecas-modernas.js";
import { leitorDeDvd, gavetaDeDvd } from "./x360.js";
import * as CONTROLES from "../controles-modernos.js";
import comodo from "../comodos/x360.js";

const LARG = 9.6, PROF = 9.4, F = PROF / 2, B = .6, T = 2.07; // B: altura da base. T: altura da tampa.
export const XL = -1.75, XV = 2.85, ZV = -1.5; // XL: centro do leitor. XV e ZV: centro da ventoinha, que fica em cima do chip.

export const controlePreto = (k, g) => CONTROLES.x360(k, g, { preto: true });
/** Preto brilhante. Reflete menos de lado, senão a luz da janela deixa a tampa azul. */
export const pretoBrilhante = ({ liso }, aspero = .12) => Object.assign(liso("#161311", aspero), { metalness: .8, onBeforeCompile: (s) => { s.fragmentShader = s.fragmentShader.replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.specularF90 = .22;"); } });

// Vista de frente: as pontas são altas e o meio afina em quinas retas.
function ampulheta(w, y0, y1, funda) {
  const s = new Shape(), a = w / 2, r = .1;
  s.moveTo(-a + r, y0); s.lineTo(a - r, y0); s.lineTo(a, y0 + r); s.lineTo(a, y1 - r); s.lineTo(a - r, y1); s.lineTo(.75, y1); s.lineTo(-.45, y1 - funda); s.lineTo(-2.3, y1 - funda); s.lineTo(-3.5, y1); s.lineTo(-a + r, y1); s.lineTo(-a, y1 - r); s.lineTo(-a, y0 + r); s.closePath(); return s;
}

/** Tudo o que os modelos S e E têm igual: placa, dissipador, leitor, ventoinha e a fonte de fora. entradas: desenha as tomadas de trás. */
export function miolo(k, { f, larg, prof, entradas, semente = 360, nomeChip }) {
  const { camada, caixa, tubo, laje, placa, parafusos, plastico, metal, luz, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, fonteDeFora } = k, C = "chip", E = "energia", V = "ventoinha";
  const nivel = camada(.34, -.7, { nome: "Placa-mãe" }), p = placa(nivel, larg - .7, prof - 1, 0, -.1, { semente, verde: "#1f5f42", claro: "#3a9066" });
  nucleo(nivel, p, nomeChip, "3 NÚCLEOS + VÍDEO", 2.1, XV, ZV, C, { tampa: true }); memoria(nivel, p, [[XV - 1.75, ZV - .75], [XV - 1.75, ZV + .55], [XV - .65, ZV + 1.8, Math.PI / 2], [XV + .65, ZV + 1.8, Math.PI / 2]], { nome: "GDDR3", codigo: "128 MB" });
  p.chip("PONTE SUL", "X850744", 1.25, 1.25, -1.2, -.6, null, 4); p.chip("NAND", "16 MB", .9, .65, -2.7, .4); p.chip("WI-FI", "802.11N", 1, .8, -3.4, -1.7, null, 4); p.chip("SMC", "", .7, .7, .1, 1.7, null, 4); regulagem(nivel, p, [[XV - 1, ZV - 1.75], [XV - .2, ZV - 1.75]]);
  [[4.1, -2.75], [3.55, -2.75], [4.15, -.4]].forEach(([x, z]) => p.capacitor(x, z, .2, .5, E)); entradas(nivel, p); miudezas(nivel, p, 150);

  const frio = camada(.62, .9, { nome: "Dissipador" }); caixa(frio, 2.2, .14, 2.2, cobre(), XV, 0, ZV, null, .03); aletas(frio, 3.5, .42, 3.5, XV, .13, ZV, 24, metal("#c4c8ce", .3)); [-.7, 0, .7].forEach((d) => tuboDeCalor(frio, [[XV - 1, .12, ZV + d], [XV + 1, .12, ZV + d], [XV + 1.5, .3, ZV + d * 1.4], [XV + 1.62, .5, ZV + d * 1.6]], .12)); parafusos(frio, [[XV - 1.5, ZV - 1.5], [XV + 1.5, ZV - 1.5], [XV - 1.5, ZV + 1.5], [XV + 1.5, ZV + 1.5]], .55);

  const andar = camada(.95, 2.9, { nome: "Leitor e ventoinha" }), capa = plastico("#202126", .5); leitorDeDvd(k, andar, XL, .35);
  ventoinha(andar, 1.58, .74, XV, .26, ZV, { peca: V, quadro: false, cor: "#1d1e22", corPas: "#33353c", pas: 9, marca: "12V" }); laje(andar, comFuros(circulo(1.78, XV, ZV), circulo(1.64, XV, ZV)), .86, capa, 0, .2, 0, V, .03); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => tubo(andar, .22, .3, capa, XV + a * 1.32, .2, ZV + b * 1.32, V, .22, .04));
  // Placa do botão de ligar
  caixa(andar, 2, 1.1, .08, plastico("#1f5f42", .4), XV + .2, -.1, f - .62, "botao", .01); [[-.3, .2], [.3, .2], [-.3, -.4], [.3, -.4]].forEach(([x, y], i) => caixa(andar, .18, .11, .06, luz("#8be04a", i ? .3 : 1.4), XV + .2 + x, .55 + y, f - .57, "botao", .02)); caixa(andar, .5, .05, 1.1, plastico("#e9e6dd", .5), XV + .8, -.1, f - 1.2, "botao", .01);

  // Fonte de fora, preta e menor que a do primeiro modelo
  const fora = camada(0, 0, { solta: true, nome: "Fonte de fora" }); fonteDeFora(fora, -9.4, -4.6, .5, { w: 2.5, h: 1.7, d: 5.6, linhas: ["FONTE", "100-127V  50/60Hz", "12V  10,8A"], acesa: "#7be04a", raio: .13, cabo: [[-8.1, .75, -2.1], [-7.4, .25, -1.4], [-6.6, .14, -2.4], [-6.2, .14, -4.6], [-4, .14, -6.6], [1.6, .16, -7.6]], parede: [[-10.7, .75, -7], [-11.4, .2, -8.2], [-12.4, .14, -10], [-14, .14, -13]] });
  return { nivel, andar };
}

function montar(kit) {
  const k = modernas(kit), { camada, repetir, caixa, tubo, laje, letreiro, bandeja, plastico, liso, metal, prateado, luz, gTubo, frontal, botao, hd, hdmi, usb, rede, forca, avMultipla, respiro } = k;
  const piano = pretoBrilhante(k), fosco = plastico("#17181c", .5, .08), malha = plastico("#33343a", .5), cromo = prateado("#dfe2e7", .14), vao = liso("#050506", .95), H = "hd";

  const base = camada(0, -2.5, { nome: "Base" }); bandeja(base, LARG - .12, PROF - .4, .3, B, fosco); laje(base, redondo(LARG - .6, PROF - .9, .2), .05, metal("#b9bdc3", .36), 0, .2, 0, null, .01);

  const { andar } = miolo(k, { f: F, larg: LARG, prof: PROF, nomeChip: "VALHALLA", entradas: (n, p) => {
    const z = -F + .2; forca(n, 4, .07, z, { peca: "energia" }); hdmi(n, 3, .08, z); avMultipla(n, 1.95, .07, z); rede(n, .7, .07, z); caixa(n, .66, .4, .2, plastico("#e7792b", .5), -.2, .07, z, null, .04); [-1, -1.65, -2.3].forEach((x) => usb(n, x, .1, z, { lado: -1 })); p.usar(.9, z + .35, 7, .7);
  } });
  hd(andar, XV, .05, 2.75, { w: 3.5, d: 2.4, h: .42, tamanho: "250 GB" }); [-1, 1].forEach((l) => caixa(andar, .1, .6, 2.5, plastico("#3b3d44", .5), XV + l * 1.82, 0, 2.75, H, .03)); caixa(andar, .7, .02, 1.5, plastico("#c8452f", .8), XV + .9, .49, 3.5, H, .008);

  gavetaDeDvd(k, camada(1.79, 4.6, { frente: 3.2, nome: "Gaveta e disco" }), XL, F, { corpo: plastico("#26272c", .5), frente: piano, letra: "#c9ccd2" });

  // Tampa preta e brilhante, com a grade redonda da ventoinha
  const tampa = camada(B, 8.2, { nome: "Tampa" }); frontal(tampa, ampulheta(LARG, 0, T, .32), PROF - .3, piano, 0, 0, -F, null, .05, 3); frontal(tampa, comFuros(ampulheta(LARG, -B + .06, T, .32), abertura(5.56, .7, XL, 1.07, .1)), .32, piano, 0, 0, F - .32, null, .05, 3); caixa(tampa, 5.6, .74, .1, vao, XL, .7, F - .3, null, .02);
  tubo(tampa, 1.76, .02, malha, XV, T, ZV, null, 1.76, .01); laje(tampa, comFuros(circulo(1.86, XV, ZV), circulo(1.74, XV, ZV)), .045, cromo, 0, T, 0, null, .015); const furos = []; for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) { const x = (i + (j % 2) * .5) * .19, z = j * .165; if (Math.hypot(x, z) < 1.62) furos.push([XV + x, T + .021, ZV + z, 0, 0, 0]); } repetir(tampa, gTubo(.066, .008, .066, .001), vao, furos).castShadow = false;
  caixa(tampa, 5.5, .035, .05, cromo, XL, 1.42, F - .03, null, .012); caixa(tampa, 5.5, .035, .05, cromo, XL, .69, F - .03, null, .012);
  // Botão sensível ao toque, com o anel de luz
  const bx = 3.05, by = .72; frontal(tampa, comFuros(circulo(.84), circulo(.7)), .06, cromo, bx, by, F - .005, null, .02); botao(tampa, .7, .035, liso("#101014", .12), bx, by, F - .01, null, .01); [0, 1, 2, 3].forEach((i) => { const a = i * Math.PI / 2 + .13, s = new Shape(); s.absarc(0, 0, .6, a, a + Math.PI / 2 - .26, false); s.absarc(0, 0, .5, a + Math.PI / 2 - .26, a, true); frontal(tampa, s, .02, i === 1 ? luz("#8be04a", 1.8) : liso("#24252a", .3), bx, by, F + .02, null, 0); }); botao(tampa, .3, .05, prateado("#c9ccd2", .2), bx, by, F + .01, null, .02);
  botao(tampa, .11, .03, prateado("#b9bcc3", .3), 1.45, 1.06, F - .005); botao(tampa, .13, .03, liso("#2a1015", .15), 1.45, .3, F - .005); caixa(tampa, 2.1, .4, .03, fosco, -3.3, 0, F - .008, null, .012); botao(tampa, .08, .03, cromo, -1.8, .2, F - .005);
  respiro(tampa, 27, 5, .28, -LARG / 2 - .003, 1, -.1, { de: "lado", r: .085 }); respiro(tampa, 27, 5, .28, LARG / 2 + .003, 1, -.1, { de: "lado", r: .085 }); respiro(tampa, 13, 5, .28, -2.6, 1.3, -F - .003, { r: .09 }); letreiro(tampa, "XBOX 360", .3, "#5b5e66", XL + .35, T - .315, 2.6, { peso: 800, espaco: 5 });

  return { saida: [3, .62, -F + .05], piso: [LARG, PROF], largo: 17, alto: 6.6, abre: 11.2, centro: 1.1, sobe: 2.2 };
}

export default {
  comodo,
  fonteDaSala: false,
  controle: controlePreto,
  montar,
  cena: "trincheira",
  sobre: "Em 2010 o Xbox 360 ficou menor, mais quieto e com Wi-Fi de fábrica, que antes era um acessório vendido à parte. As três luzes vermelhas também acabaram: o anel deste botão só acende em verde.",
  ficha: [["Lançamento", "2010"], ["Processador", "IBM, 3 núcleos de 3,2 GHz, no mesmo chip do vídeo"], ["Memória", "512 MB"], ["Jogo", "DVD de até 8,5 GB"], ["Mudou", "Wi-Fi por dentro, uma ventoinha só e o disco rígido escondido"]],
  dentro: [
    "De cima para baixo: a tampa, a gaveta com o disco, o andar do leitor, da ventoinha e do disco rígido, o dissipador, a placa e a base.",
    "No primeiro modelo, processador e vídeo eram dois chips. Aqui viraram um só, que esquenta menos e se contenta com uma ventoinha em cima.",
  ],
  defeitos: [
    { titulo: "Acende um ponto vermelho no botão", nome: "Chip principal", falha: "Parou de responder", peca: "chip", tela: "apagado",
      texto: "O anel não tem mais luz vermelha. Quando uma peça importante falha, quem acende é o ponto no meio do botão, e a imagem não aparece.",
      conserto: "Tire da tomada por um minuto e tente ligar sem o disco rígido. Se o ponto voltar, o problema está na placa e pede assistência." },
    { titulo: "O disco sai riscado", nome: "Leitor de DVD", falha: "O disco balança", peca: "leitor", tela: "aviso", aviso: ["O DISCO ESTÁ SUJO", "OU DANIFICADO"],
      texto: "Quase tudo mudou, menos isso: o leitor continua sem proteção. Se o console é mexido com o jogo rodando, o disco raspa e fica com um risco em círculo.",
      conserto: "Nunca mude o console de posição com ele ligado, e prefira deitado, porque em pé ele tomba. Risco leve sai com polimento." },
    { titulo: "A gaveta só apita e não abre", nome: "Gaveta do disco", falha: "Correia frouxa", peca: "gaveta", tela: "aviso", aviso: ["ABRINDO A GAVETA"],
      texto: "O botão é sensível ao toque e apita sempre, mesmo quando nada acontece. Se você ouve o motor tentando e a gaveta não sai, a correia de borracha esticou.",
      conserto: "Dá para abrir com um clipe no furinho do leitor. Depois limpe a polia e troque a correia, que é barata. Sem barulho nenhum, o suspeito é o cabo da placa do botão." },
    { titulo: "Demora meio minuto para ligar", nome: "Capacitores da entrada", falha: "Cansados", peca: "energia", tela: "apagado",
      texto: "Depois de uns dias fora da tomada, ele apita e não liga. Trinta segundos depois, funciona. O capacitor velho demora para se encher de energia.",
      conserto: "Deixe o console sempre na tomada, para ele não descarregar. Se nem esperando ele liga, veja se a luz da fonte acende e teste outra." },
    { titulo: "Desliga e o botão pisca vermelho", nome: "Ventoinha", falha: "Suja ou parada", peca: "ventoinha", tela: "parado",
      texto: "Uma ventoinha só cuida do console inteiro. Se a grade redonda fica tampada ou cheia de poeira, o chip passa do limite e tudo se desliga para não queimar.",
      conserto: "Não ponha nada em cima da grade redonda. Aspire por fora, com o console desligado, e troque a ventoinha se ela não girar livre." },
    { titulo: "Os jogos salvos somem", nome: "Disco rígido", falha: "Mau contato", peca: "hd", tela: "aviso", aviso: ["DISPOSITIVO DE", "ARMAZENAMENTO", "NÃO ENCONTRADO"],
      texto: "O disco saiu da ponta do console e foi para dentro, atrás de uma portinha. Ele só encaixa, sem parafuso, e uma batida pode soltar o contato.",
      conserto: "Desligue, abra a portinha, puxe o disco pela fita e encaixe de novo até o fim. Se continuar sumindo, troque o disco." },
  ],
};
