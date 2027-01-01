// Mega Drive 2, de 1993: menor, quase quadrado, sem fone e sem volume. No Brasil, este corpo virou o Mega Drive 3.
import { Group, redondo, circulo, comFuros, curvas, rotulo } from "../pecas.js";
import original from "./mega.js";

const LARG = 8.5, PROF = 8.2, F = PROF / 2, ZC = -1.35;
const onda = (e = 0) => curvas([-3.6 + e, 3.68 - e], [-1.2, 3.68 - e, 1.2, 3.68 - e, 3.6 - e, 3.68 - e], [3.86 - e, 3.68 - e, 3.86 - e, 3.4, 3.86 - e, 3.1], [3.86 - e, 1.4, 3.86 - e, .7, 3.4 - e, 0], [2.3, -1.9 + e, -2.3, -1.9 + e, -3.4 + e, 0], [-3.86 + e, .7, -3.86 + e, 1.4, -3.86 + e, 3.1], [-3.86 + e, 3.4, -3.86 + e, 3.68 - e, -3.6 + e, 3.68 - e]);

/** Cartucho preto do Mega Drive. deitado: para o Nomad, em que ele entra por cima da tela. */
export function cartucho({ caixa, laje, repetir, adesivo, plastico, gCaixa }, cart, x, z) {
  const preto = plastico("#232227", .42), m = laje(cart, redondo(4.2, 2.3, .5), .74, preto, 0, 0, 0, null, .06); m.rotation.x = Math.PI / 2; m.position.set(x, 1.15, z - .37);
  caixa(cart, 4.2, .7, .74, preto, x, 0, z, null, .05); repetir(cart, gCaixa(.05, .5, .03, .01), plastico("#35343b", .45), [-1, 1].flatMap((l) => [0, 1, 2, 3].map((i) => [x + l * (1.55 + i * .13), .1, z + .375])));
  adesivo(cart, 3.5, 1.62, .02, rotulo(1050, 486, "looping", 3.75, { titulo: "SONIC THE HEDGEHOG", fundo: "#12357f", cor: "#ffd83d", faixa: .22 }), x, .56, z + .375);
}

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, bandeja, blindagem, encaixe, nove, placa, plastico, liso, metal, luz, gCaixa } = kit;
  const preto = plastico("#232227", .42), fosco = plastico("#17161a", .6, .2), grafite = plastico("#35343b", .45), vao = liso("#050506", .95), BRANCO = "#dcdbe2", deitado = (m) => { m.rotation.x = -Math.PI / 2; return m; };

  const base = camada(0, -2.7, { nome: "Base" }); bandeja(base, LARG, PROF, .75, .92, preto); caixa(base, 4.7, .78, .08, fosco, 0, .14, F - .01, null, .03);
  [[-1.2, "1"], [1.2, "2"]].forEach(([x, n]) => { nove(base, x, .56, F + .05); letreiro(base, n, .2, BRANCO, x + Math.sign(x) * .92, .56, F + .036, { de: "frente", peso: 800 }); });
  caixa(base, .06, .5, 2.6, fosco, LARG / 2, .3, .6, null, .02); repetir(base, gCaixa(.03, .36, .05, .01), grafite, Array.from({ length: 9 }, (_, i) => [LARG / 2 + .03, .37, -.4 + i * .25]));

  const nivel = camada(.44, -.8, { nome: "Placa-mãe" }), p = placa(nivel, 7.6, 7.2, 0, 0, { semente: 93, verde: "#1d5a3a", claro: "#2c7a50" }); encaixe(nivel, 4.9, 0, ZC); p.usar(0, ZC, 5.3, 1.1);
  p.chip("VÍDEO E SOM", "315-5960", 1.75, 1.75, .35, .75, "vdp", 4); p.chip("68000", "16 BITS", 1.55, 1.55, -2.1, .75, null, 4); p.chip("VRAM", "64 KB", 1.4, .7, 2.6, .5, "vdp"); p.chip("Z80", "", .95, .95, -2.7, 2.3, null, 4); p.chip("RAM", "32 KB", 1.2, .56, -1.1, 2.2); p.chip("RAM", "32 KB", 1.2, .56, .4, 2.2);
  const S = "forca", A = "saida", O = "som"; p.chip("SOM", "LM358", .62, .42, 2.3, 1.6, O); [[3.05, 1.55], [3.05, 2.05]].forEach(([x, z]) => p.capacitor(x, z, .13, .34, O)); [[1.75, 2.1], [1.95, 2.1], [2.15, 2.1], [2.35, 2.1]].forEach(([x, z]) => caixa(nivel, .1, .05, .2, liso("#2a2a2e", .5), x, .07, z, O, .01)); p.usar(2.4, 2, 1.8, .9);
  caixa(nivel, .84, .56, .86, plastico("#1b1b20", .5), -2.7, .07, -3.12, S, .06); deitado(tubo(nivel, .22, .06, plastico("#e6b820", .45), -2.7, .36, -3.54, S)); deitado(tubo(nivel, .13, .08, vao, -2.7, .36, -3.56, S)); p.usar(-2.7, -3.1, 1, 1);
  caixa(nivel, .8, .6, .8, metal("#c9cdd2", .28), 1.4, .07, -3.14, A, .05); deitado(tubo(nivel, .28, .06, plastico("#1b1b20", .5), 1.4, .38, -3.54, A)); repetir(nivel, gCaixa(.05, .05, .06, .01), metal("#d9b25a", .3), Array.from({ length: 8 }, (_, i) => [1.4 + Math.cos(i * .785) * .16, .355 + Math.sin(i * .785) * .16, -3.6]), A); p.chip("CXA1645", "", .8, .42, 2.6, -2.5, A); p.usar(1.4, -3.1, 1, 1);
  const r = "regulador", aleta = metal("#aeb3ba", .3); caixa(nivel, 1.7, .8, .12, aleta, -.95, .07, -2.75, r, .02); repetir(nivel, gCaixa(.07, .8, .32, .01), aleta, Array.from({ length: 6 }, (_, i) => [-1.65 + i * .28, .07, -2.92]), r); p.regulador(-.95, -2.48); p.usar(-.95, -2.8, 1.9, .9);
  [[.2, -2.7, .22, .62], [-3.3, -1.7, .2, .5], [3.25, -.6, .18, .46], [-3.35, -.4, .18, .46]].forEach((c) => p.capacitor(...c)); [-1.2, 1.2].forEach((x) => { caixa(nivel, 1.5, .6, .56, metal("#c9cdd2", .28), x, .07, 3.3, "portas", .03); p.usar(x, 3.2, 1.7, .8); }); p.espalhar(64);

  const blind = camada(.56, 1.4, { nome: "Blindagem" }); blindagem(blind, 6.6, 5.4, .36, [redondo(5.3, 1.15, .1, 0, ZC)], [[-2.8, .3, 20, 3], [-2.8, 1.7, 20, 2]]);

  // Tampa: a parte alta avança em curva até a frente
  const tampa = camada(.92, 4.6, { nome: "Tampa" }), T = 1.12, Z = 2.62; laje(tampa, redondo(LARG, PROF, .75), .58, preto, 0, 0, 0, null, .15, 5); laje(tampa, onda(), .62, preto, 0, .5, 0, null, .17, 6); laje(tampa, comFuros(onda(.34), onda(.4)), .02, grafite, 0, T - .006, 0, null, .005);
  laje(tampa, comFuros(redondo(4.75, 1.34, .2, 0, ZC), redondo(4.36, .96, .06, 0, ZC)), .09, grafite, 0, T - .01, 0, null, .03); caixa(tampa, 4.36, .02, .96, vao, 0, T - .01, ZC, null, .005); [-1, 1].forEach((l) => { caixa(tampa, 4.32, .03, .45, fosco, 0, T + .005, ZC + l * .235, null, .01).rotation.x = l * .07; });
  letreiro(tampa, "16-BIT", .4, "#8d8b95", 0, T, .22, { peso: 800, espaco: 4, italico: true });
  [[-3.05, "POWER"], [3.05, "RESET"]].forEach(([x, nome]) => { laje(tampa, redondo(1.34, .74, .3), .03, vao, 0, 0, 0, null, .005).position.set(x, .57, Z - .05); laje(tampa, redondo(1.2, .6, .25), .2, plastico("#8f8e98", .42), 0, 0, 0, null, .08, 4).position.set(x, .54, Z - .05); letreiro(tampa, nome, .19, BRANCO, x, .582, Z + .58, { peso: 800, espaco: 2 }); });
  tubo(tampa, .07, .04, luz("#ff2a1c"), -1.95, .57, Z + .05); letreiro(tampa, "MEGA DRIVE", .46, BRANCO, -.24, .582, Z + .55, { peso: 800, espaco: 2, italico: true }); letreiro(tampa, "2", .5, "#e8392d", 1.42, .582, Z + .55, { peso: 800, italico: true });

  cartucho(kit, camada(2, 6.3, { nome: "Cartucho" }), 0, ZC);
  return { saida: [1.4, .82, -F], porta: [-1.2, .56, F], piso: [LARG, PROF], largo: 12.4, alto: 7, abre: 9.8, centro: 1.5, sobe: 1.9 };
}

const [blocos, regulador, , video, portas, capacitores] = original.defeitos;
export const daFonte = { titulo: "Desliga quando alguém mexe no fio", nome: "Entrada da fonte", falha: "Solda trincada", peca: "forca", tela: "piscando", texto: "A entrada esquenta e leva puxões do fio. A solda dela racha, e basta um esbarrão para o jogo apagar.", conserto: "Refaça a solda da entrada na placa. É um dos consertos mais simples e mais comuns deste modelo." };

export default {
  ...original,
  montar,
  sobre: "Em 1993 a Sega encolheu o Mega Drive e tirou o volume e a saída de fone. No Brasil, a Tectoy vendeu este corpo com o nome de Mega Drive 3.",
  ficha: [["Lançamento", "1993"], ...original.ficha.slice(1, 4), ["Mudou", "Menor, sem fone e sem volume. O vídeo e o som passaram a morar no mesmo chip"]],
  dentro: ["De cima para baixo: o cartucho, a tampa em curva, a blindagem de metal, a placa e a base.", "O chip de vídeo e o chip de som, que eram dois, viraram um só. Com menos peças, o console ficou mais barato e esquenta menos."],
  defeitos: [
    { ...blocos }, daFonte,
    { titulo: "A imagem some e volta", nome: "Saída de som e imagem", falha: "Solda trincada ou pino torto", peca: "saida", tela: "semsinal", texto: "Imagem e som saem por uma tomada redonda com nove pinos finos. De tanto pôr e tirar o cabo, a solda racha ou um pino entorta.", conserto: "Olhe os pinos com uma lanterna e endireite com cuidado. Se o cabo balança, refaça a solda." },
    { titulo: "O som sai abafado", nome: "Circuito de som", falha: "Mais simples que o antigo", peca: "som", tela: "mudo", texto: "Muita gente acha o som deste modelo pior que o do primeiro. As peças que levam o som do chip até a TV são mais simples.", conserto: "Não é defeito. Quem faz questão troca essa parte da placa por uma melhor, vendida pronta." },
    { ...regulador, nome: "Regulador de energia", falha: "Queimou com fonte errada", texto: "A fonte daqui não é a do primeiro modelo: o plugue é menor, de ponta amarela, e o polo é invertido. Uma fonte universal mal ajustada queima o regulador.", conserto: "Use uma fonte de 10 volts com o positivo no centro. Se ela estiver certa, troque o regulador, um 7805." },
    { ...capacitores },
  ],
};
