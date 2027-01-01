// Controles de 2005 em diante, para a mesa. Cada função monta o controle no centro do grupo.
import { IcosahedronGeometry, PlaneGeometry } from "./lib/three.js";
import { Shape, redondo, circulo, comFuros, curvas } from "./pecas.js";

const cruz = (k, g, m, x, y, z, t, alto = .2) => { [[t, t * .34], [t * .34, t]].forEach(([w, d]) => k.caixa(g, w, alto, d, m, x, y, z, null, .06)); };
// Alavanca com a borda alta e o anel em volta.
const alavanca = (k, g, x, y, z, corpo, { r = .62, topo = "#2b2b31", anel = null } = {}) => {
  k.tubo(g, r + .3, .14, corpo, x, y - .06, z, null, r + .36, .07); k.tubo(g, r + .12, .02, k.liso("#070708", .9), x, y + .072, z); if (anel) k.laje(g, comFuros(circulo(r + .26), circulo(r + .14)), .02, k.metal(anel, .25), x, y + .08, z, null, .005);
  k.tubo(g, .22, .4, k.plastico("#1d1d21", .5), x, y + .05, z); k.tubo(g, r, .2, k.borracha(topo), x, y + .4, z, null, r - .05, .09); k.laje(g, comFuros(circulo(r * .8), circulo(r * .68)), .03, k.borracha("#17171a"), x, y + .59, z, null, .01);
};
const botoes = (k, g, x, y, z, passo, r, lista, extra = {}) => lista.forEach(([dx, dz, cor, letra, tinta = "#ffffff"]) => { k.tubo(g, r, .22, k.plastico(cor, extra.aspero ?? .22, .02), x + dx * passo, y, z + dz * passo, null, r, .09); if (letra) k.letreiro(g, letra, r * 1.05, tinta, x + dx * passo, y + .222, z + dz * passo, { peso: 800 }); });
// Triângulo, círculo, xis e quadrado, desenhados em cima do botão. s: tamanho.
export const simbolo = (k, g, f, m, x, y, z, s) => {
  const chapa = (forma) => k.laje(g, forma, .012, m, x, y, z, null, 0), tri = (r) => { const t = new Shape(); [[0, r], [r * .92, -r * .62], [-r * .92, -r * .62]].forEach(([u, v], i) => (i ? t.lineTo(u, v) : t.moveTo(u, v))); return t; };
  if (f === "o") chapa(comFuros(circulo(s), circulo(s * .76))); if (f === "q") chapa(comFuros(redondo(s * 1.8, s * 1.8, .02), redondo(s * 1.34, s * 1.34, .01))); if (f === "t") chapa(comFuros(tri(s * 1.2), tri(s * .66)));
  if (f === "x") [-1, 1].forEach((l) => { k.caixa(g, s * 2.3, .012, s * .26, m, x, y, z, null, .002).rotation.y = l * Math.PI / 4; });
};

// Xbox 360: branco ou preto, alavancas desencontradas e o botão do meio com o anel de luz.
export function x360(k, g, { preto = false } = {}) {
  const corpo = k.plastico(preto ? "#1c1c20" : "#e6e3da", .42), cinza = k.plastico(preto ? "#2b2c31" : "#8d9096", .4), claro = k.plastico(preto ? "#33343a" : "#c4c6ca", .4);
  const s = curvas([-2.2, 1.9], [-1, 1.7, 1, 1.7, 2.2, 1.9], [3.6, 2, 4.2, .9, 4.35, -.6], [4.5, -2.6, 3.6, -3.5, 2.8, -2.6], [2.1, -1.8, 1.7, -1.35, .9, -1.3], [.3, -1.28, -.3, -1.28, -.9, -1.3], [-1.7, -1.35, -2.1, -1.8, -2.8, -2.6], [-3.6, -3.5, -4.5, -2.6, -4.35, -.6], [-4.2, .9, -3.6, 2, -2.2, 1.9]);
  k.laje(g, s, 1.2, corpo, 0, 0, 0, null, .46, 8);
  [-1, 1].forEach((l) => { k.caixa(g, 1.9, .36, .5, cinza, l * 2.6, .62, -1.78, null, .16); const q = k.caixa(g, 1, .5, .8, cinza, l * 2.7, .2, -1.95, null, .2); q.rotation.x = -.3; });
  alavanca(k, g, -2.5, 1.18, -.7, corpo, { r: .56, topo: "#8b8e95" }); alavanca(k, g, 1.2, 1.18, .72, corpo, { r: .56, topo: "#8b8e95" });
  k.tubo(g, .82, .1, claro, -1.2, 1.15, .72, null, .86, .05); cruz(k, g, cinza, -1.2, 1.18, .72, 1.3); botoes(k, g, 2.62, 1.18, -.62, .56, .29, [[0, -1, "#e8b21c", "Y"], [1, 0, "#d3392b", "B"], [0, 1, "#3f9a3a", "A"], [-1, 0, "#2f62c4", "X"]]);
  k.laje(g, comFuros(circulo(.56), circulo(.45)), .06, claro, 0, 1.17, -.72, null, .02); [0, 1, 2, 3].forEach((i) => { const a = new Shape(), i0 = i * Math.PI / 2 + .12, i1 = i0 + Math.PI / 2 - .24; a.absarc(0, 0, .53, i0, i1, false); a.absarc(0, 0, .47, i1, i0, true); k.laje(g, a, .02, i === 1 ? k.luz("#8be04a", 1.4) : k.plastico("#a4a7ac", .4), 0, 1.225, -.72, null, 0); });
  k.tubo(g, .44, .1, k.metal("#d3d6da", .22), 0, 1.16, -.72, null, .42, .06); [-1, 1].forEach((l) => k.tubo(g, .16, .09, cinza, l * .98, 1.17, -.6, null, .16, .04)); k.letreiro(g, "XBOX 360", .2, "#8d9096", 0, 1.205, .05, { peso: 800, espaco: 2 }); k.encostar(g, 8.4, 5, 0, .4);
}

// Wii: controle em pé na mão, com a cordinha, e a segunda parte com a alavanca, ligada por um fio.
export function wii(k, g) {
  const branco = k.liso("#f1efe8", .22), cinza = k.plastico("#c3c6ca", .4), azul = k.luz("#5cc8ff", 1.5);
  k.laje(g, redondo(1.36, 5.6, .24), 1.12, branco, -1.6, 0, 0, null, .2, 6); cruz(k, g, cinza, -1.6, 1.1, -1.95, .78, .12); k.tubo(g, .33, .1, k.liso("#e9e7df", .16), -1.6, 1.08, -1, null, .33, .05); k.letreiro(g, "A", .3, "#a9acb1", -1.6, 1.185, -1, { peso: 800 });
  [[-.42, "–"], [0, "⌂"], [.42, "+"]].forEach(([x, l]) => { k.tubo(g, .13, .06, cinza, -1.6 + x, 1.1, -.2, null, .13, .03); k.letreiro(g, l, .2, "#5a5d63", -1.6 + x, 1.165, -.2, { peso: 800 }); }); k.repetir(g, k.gTubo(.045, .02, .045, .005), k.liso("#5a5d63", .8), Array.from({ length: 9 }, (_, i) => [-1.8 + (i % 3) * .2, 1.115, .3 + Math.floor(i / 3) * .2]));
  [[1.05, "1"], [1.55, "2"]].forEach(([z, l]) => { k.tubo(g, .22, .08, cinza, -1.6, 1.09, z, null, .22, .04); k.letreiro(g, l, .24, "#5a5d63", -1.6, 1.175, z, { peso: 700 }); }); k.repetir(g, k.gCaixa(.12, .03, .12, .01), azul, [[-2, 1.105, 2.05]]); k.repetir(g, k.gCaixa(.12, .03, .12, .01), cinza, [-1.73, -1.47, -1.2].map((x) => [x, 1.105, 2.05])); k.letreiro(g, "Wii", .3, "#b4b7bc", -1.6, 1.125, 2.45, { peso: 700 });
  k.caixa(g, .9, .5, .05, k.liso("#141418", .1), -1.6, .32, -2.8, null, .1);
  // Cordinha
  k.cabo(g, [[-1.6, .4, 2.75], [-1.5, .2, 3.3], [-.7, .09, 3.7], [0, .09, 3.2], [-.3, .09, 2.5], [-1.1, .1, 2.9], [-1.55, .3, 2.8]], .06, k.plastico("#d9dadc", .7)); k.caixa(g, .3, .2, .4, cinza, -.05, .04, 3.05, null, .08);
  // Segunda parte
  const s = curvas([0, 1.9], [.9, 1.9, 1.15, 1.1, 1.05, .2], [.95, -.7, .75, -1.9, 0, -1.95], [-.75, -1.9, -.95, -.7, -1.05, .2], [-1.15, 1.1, -.9, 1.9, 0, 1.9]), n = k.grupo(g, 1.9, 0, .1, -.32); k.laje(n, s, 1.35, branco, 0, 0, 0, null, .5, 8);
  k.laje(n, comFuros(circulo(.72), circulo(.46)), .08, cinza, 0, 1.3, -.95, null, .03); k.tubo(n, .16, .3, cinza, 0, 1.25, -.95); k.tubo(n, .44, .16, cinza, 0, 1.5, -.95, null, .4, .07); k.laje(n, comFuros(circulo(.3), circulo(.23)), .02, k.plastico("#a4a7ac", .5), 0, 1.65, -.95, null, 0); k.caixa(n, .6, .4, .3, cinza, 0, .5, -1.86, null, .12);
  k.cabo(g, [[1.35, .5, -1.7], [1.1, .14, -2.8], [.1, .1, -3.6], [-.4, .1, -2.4], [.35, .1, -.6], [.2, .1, 1.6], [-.6, .12, 2.1], [-1.1, .3, 2.6], [-1.5, .5, 2.8]], .09, k.plastico("#dcdad2", .5)); k.encostar(g, 1.7, 5.8, -1.6, 0); k.encostar(g, 2.4, 4, 1.9, .1, -.32);
}

// PlayStation 4 (preto, com a barra de luz atrás) e PlayStation 5 (branco e preto, com a luz em volta da área de toque).
export function ps4(k, g) {
  const corpo = k.plastico("#1c1c21", .46), tecla = k.plastico("#2b2b32", .4), claro = k.plastico("#33333b", .42);
  const s = curvas([-2.3, 1.75], [-1, 1.62, 1, 1.62, 2.3, 1.75], [3.7, 1.9, 4.05, .9, 4.2, -.4], [4.4, -2.1, 4.3, -3.6, 3.5, -3.7], [2.8, -3.75, 2.6, -2.2, 2.1, -1.5], [1.7, -1.1, -1.7, -1.1, -2.1, -1.5], [-2.6, -2.2, -2.8, -3.75, -3.5, -3.7], [-4.3, -3.6, -4.4, -2.1, -4.2, -.4], [-4.05, .9, -3.7, 1.9, -2.3, 1.75]);
  k.laje(g, s, 1.15, corpo, 0, 0, 0, null, .42, 8); [-1, 1].forEach((l) => { k.caixa(g, 1.3, .32, .4, tecla, l * 2.75, .62, -1.68, null, .12); const q = k.caixa(g, 1.1, .46, .8, tecla, l * 2.75, .16, -1.8, null, .18); q.rotation.x = -.3; });
  k.caixa(g, 2.3, .1, 1.2, claro, 0, 1.1, -1.02, null, .05); k.caixa(g, 1.5, .3, .1, k.luz("#3f8cff", 2.4), 0, .55, -1.66, null, .04); [-1, 1].forEach((l) => k.caixa(g, .16, .08, .4, claro, l * 1.36, 1.12, -1.15, null, .04));
  k.repetir(g, k.gTubo(.05, .02, .05, .004), k.liso("#050507", .9), Array.from({ length: 10 }, (_, i) => [-.4 + (i % 5) * .2, 1.145, -.18 + Math.floor(i / 5) * .2])); k.tubo(g, .22, .08, claro, 0, 1.12, .55, null, .22, .04); k.letreiro(g, "PS", .17, "#c9ccd6", 0, 1.202, .55, { peso: 800 });
  k.tubo(g, 1.02, .06, corpo, -2.75, 1.12, -.35, null, 1.06, .03); [[0, -.46, 0], [.46, 0, Math.PI / 2], [0, .46, 0], [-.46, 0, Math.PI / 2]].forEach(([x, z, r]) => { k.caixa(g, .4, .18, .54, tecla, -2.75 + x, 1.14, -.35 + z, null, .08).rotation.y = r; });
  [["t", 0, -.58, "#3fbf9a"], ["o", .58, 0, "#e0564f"], ["x", 0, .58, "#6f8fe6"], ["q", -.58, 0, "#dd86ba"]].forEach(([f, x, z, c]) => { k.tubo(g, .32, .2, tecla, 2.75 + x, 1.12, -.35 + z, null, .32, .07); simbolo(k, g, f, k.liso(c, .4), 2.75 + x, 1.322, -.35 + z, .16); });
  [-1.28, 1.28].forEach((x) => alavanca(k, g, x, 1.12, .82, corpo, { r: .55, topo: "#26262c" })); k.encostar(g, 8.2, 5, 0, .8);
}

// Xbox One: preto, com o botão do meio aceso.
export function xone(k, g, { cor = "#1b1b1f", luzCor = "#f2f6ff" } = {}) {
  const corpo = k.plastico(cor, .5), tecla = k.plastico("#2c2c32", .36), brilho = k.liso("#101013", .12);
  const s = curvas([-1.9, 1.95], [-.9, 1.7, .9, 1.7, 1.9, 1.95], [3.4, 2.1, 4.05, 1.1, 4.25, -.5], [4.5, -2.5, 3.8, -3.5, 3, -2.8], [2.3, -2, 1.8, -1.35, .9, -1.3], [.3, -1.28, -.3, -1.28, -.9, -1.3], [-1.8, -1.35, -2.3, -2, -3, -2.8], [-3.8, -3.5, -4.5, -2.5, -4.25, -.5], [-4.05, 1.1, -3.4, 2.1, -1.9, 1.95]);
  k.laje(g, s, 1.12, corpo, 0, 0, 0, null, .44, 8); [-1, 1].forEach((l) => { k.caixa(g, 1.9, .34, .5, brilho, l * 2.45, .6, -1.84, null, .16); k.caixa(g, 1, .5, .8, tecla, l * 2.6, .16, -1.98, null, .2).rotation.x = -.3; }); k.laje(g, redondo(1.5, 1.1, .3, 0, -1.15), .06, brilho, 0, 1.08, 0, null, .025);
  alavanca(k, g, -2.45, 1.08, -.72, corpo, { r: .55, topo: "#26262b" }); alavanca(k, g, 1.2, 1.08, .74, corpo, { r: .55, topo: "#26262b" }); cruz(k, g, tecla, -1.2, 1.08, .74, 1.34); k.tubo(g, .82, .05, corpo, -1.2, 1.06, .74, null, .86, .03);
  [[0, -1, "#e8b21c", "Y"], [1, 0, "#e0463a", "B"], [0, 1, "#5fc04a", "A"], [-1, 0, "#4a86e8", "X"]].forEach(([x, z, c, l]) => { k.tubo(g, .29, .22, k.liso("#141417", .12), 2.55 + x * .56, 1.08, -.64 + z * .56, null, .29, .09); k.letreiro(g, l, .32, c, 2.55 + x * .56, 1.302, -.64 + z * .56, { peso: 800 }); });
  k.tubo(g, .36, .08, k.luz(luzCor, .9), 0, 1.12, -1.15, null, .36, .04); [-1, 1].forEach((l) => k.letreiro(g, "|", .4, "#1b1b1f", 0, 1.202, -1.15, { peso: 800 }).rotation.set(-Math.PI / 2, 0, l * .7)); [-1, 1].forEach((l) => k.tubo(g, .13, .08, tecla, l * .46, 1.08, -.36, null, .13, .04)); k.encostar(g, 8.2, 5, 0, .4);
}

// Xbox Series: como o do Xbox One, com a cruz dentro de um disco e o botão de compartilhar no meio.
export function xsx(k, g, { cor = "#1d1d21" } = {}) {
  xone(k, g, { cor }); const brilho = k.liso("#0f0f12", .12); k.laje(g, comFuros(circulo(.82), circulo(.6)), .1, brilho, -1.2, 1.1, .74, null, .03, 3);
  const s = k.caixa(g, .42, .09, .22, k.plastico("#34343b", .36), 0, 1.09, -.1, null, .04); s.castShadow = false; k.repetir(g, new IcosahedronGeometry(.035, 0), k.plastico("#2c2c32", .5), [-1, 1].flatMap((l) => Array.from({ length: 26 }, (_, i) => [l * (3.1 + (i % 4) * .2), .98 - (i % 4) * .06, 1 + Math.floor(i / 4) * .26])));
}

// Controle grande dos consoles da Nintendo de 2017 em diante: preto, com as letras claras e a cruz.
export function pro(k, g, { cor = "#212126", anel = null, tampa = "#2c2c33", conversa = false } = {}) { // conversa: o botão C, do Switch 2
  const corpo = k.plastico(cor, .46), tecla = k.plastico(tampa, .34), fosco = k.plastico("#17171b", .6);
  const s = curvas([-2.1, 1.95], [-1, 1.85, 1, 1.85, 2.1, 1.95], [3.6, 2.1, 4.15, 1, 4.25, -.6], [4.4, -2.5, 3.7, -3.4, 2.95, -2.7], [2.3, -2, 1.9, -1.5, 1, -1.45], [.3, -1.42, -.3, -1.42, -1, -1.45], [-1.9, -1.5, -2.3, -2, -2.95, -2.7], [-3.7, -3.4, -4.4, -2.5, -4.25, -.6], [-4.15, 1, -3.6, 2.1, -2.1, 1.95]);
  k.laje(g, s, 1.12, corpo, 0, 0, 0, null, .44, 8); [-1, 1].forEach((l) => { k.caixa(g, 1.9, .36, .5, tecla, l * 2.6, .56, -1.84, null, .16); k.caixa(g, 1.5, .5, .7, tecla, l * 2.7, .12, -1.94, null, .18).rotation.x = -.3; });
  alavanca(k, g, -2.5, 1.08, -.66, corpo, { r: .56, topo: "#26262b", anel }); alavanca(k, g, 1.25, 1.08, .7, corpo, { r: .56, topo: "#26262b", anel }); k.tubo(g, .86, .04, fosco, -1.25, 1.08, .7, null, .88, .02); cruz(k, g, tecla, -1.25, 1.1, .7, 1.3);
  botoes(k, g, 2.55, 1.1, -.6, .56, .31, [[0, -1, tampa, "X", "#e9ebf0"], [1, 0, tampa, "A", "#e9ebf0"], [0, 1, tampa, "B", "#e9ebf0"], [-1, 0, tampa, "Y", "#e9ebf0"]], { aspero: .3 });
  [[-1.05, -1.02, "-"], [1.05, -1.02, "+"]].forEach(([x, z, l]) => { k.tubo(g, .19, .1, tecla, x, 1.1, z, null, .19, .04); k.letreiro(g, l, .34, "#e9ebf0", x, 1.202, z, { peso: 800 }); }); k.caixa(g, .3, .1, .3, tecla, -.5, 1.1, -.42, null, .05); k.tubo(g, .2, .1, tecla, .5, 1.1, -.42, null, .2, .04); k.laje(g, comFuros(circulo(.27), circulo(.21)), .02, k.prateado("#aeb2ba"), .5, 1.1, -.42, null, .005); if (conversa) { k.caixa(g, .34, .1, .34, tecla, 0, 1.1, .02, null, .08); k.letreiro(g, "C", .24, "#e9ebf0", 0, 1.202, .02, { peso: 800 }); } k.encostar(g, 8.2, 5, 0, .4);
}

// PlayStation 5: branco, com o miolo preto e a luz azul em volta da área de toque.
export function ps5(k, g) {
  const branco = k.plastico("#e6e6ea", .4, .08), preto = k.plastico("#1b1b20", .42), claro = k.liso("#d9dae0", .25), risco = k.liso("#7d8290", .4);
  const s = curvas([-2.2, 1.85], [-1, 1.8, 1, 1.8, 2.2, 1.85], [3.7, 2, 4.2, .9, 4.35, -.6], [4.55, -2.4, 4.2, -3.9, 3.4, -3.75], [2.7, -3.6, 2.4, -2.2, 1.7, -1.75], [1, -1.45, -1, -1.45, -1.7, -1.75], [-2.4, -2.2, -2.7, -3.6, -3.4, -3.75], [-4.2, -3.9, -4.55, -2.4, -4.35, -.6], [-4.2, .9, -3.7, 2, -2.2, 1.85]);
  k.laje(g, s, 1.18, branco, 0, 0, 0, null, .46, 8); const m = curvas([-2.55, .1], [-1.7, -.3, 1.7, -.3, 2.55, .1], [2.5, -.9, 2.35, -1.5, 1.75, -1.72], [1, -1.42, -1, -1.42, -1.75, -1.72], [-2.35, -1.5, -2.5, -.9, -2.55, .1]); k.laje(g, m, .16, preto, 0, 1.06, 0, null, .06, 3); k.laje(g, curvas([-1.6, -1.2], [-1, -1.35, 1, -1.35, 1.6, -1.2], [2, -1.6, 2.2, -2, 1.9, -1.9], [1.2, -1.75, -1.2, -1.75, -1.9, -1.9], [-2.2, -2, -2, -1.6, -1.6, -1.2]), .8, preto, 0, .2, 0, null, .2, 4);
  [-1, 1].forEach((l) => { k.caixa(g, 1.3, .3, .4, preto, l * 2.85, .66, -1.78, null, .12); k.caixa(g, 1.15, .5, .8, preto, l * 2.85, .16, -1.86, null, .18).rotation.x = -.3; k.caixa(g, .16, .07, .34, claro, l * 1.68, 1.15, -1.32, null, .04); });
  const t = curvas([-1.45, 1.72], [-.6, 1.68, .6, 1.68, 1.45, 1.72], [1.5, 1, 1.4, .5, 1.22, .22], [.6, .1, -.6, .1, -1.22, .22], [-1.4, .5, -1.5, 1, -1.45, 1.72]); const a = k.laje(g, t, .05, k.luz("#3f8cff", 2.2), 0, 1.12, 0, null, .01); a.scale.set(1.05, 1, 1.03); k.laje(g, t, .12, k.plastico("#dfdfe4", .5, .16), 0, 1.12, 0, null, .04, 3);
  k.tubo(g, 1, .05, branco, -2.85, 1.14, -.4, null, 1.04, .03); [[0, -.44, 0], [.44, 0, Math.PI / 2], [0, .44, 0], [-.44, 0, Math.PI / 2]].forEach(([x, z, r]) => { k.caixa(g, .36, .16, .5, claro, -2.85 + x, 1.16, -.4 + z, null, .08).rotation.y = r; });
  [["t", 0, -.58], ["o", .58, 0], ["x", 0, .58], ["q", -.58, 0]].forEach(([f, x, z]) => { k.tubo(g, .3, .18, claro, 2.85 + x, 1.14, -.4 + z, null, .3, .07); simbolo(k, g, f, risco, 2.85 + x, 1.322, -.4 + z, .15); });
  [-1.32, 1.32].forEach((x) => alavanca(k, g, x, 1.18, .78, preto, { r: .55, topo: "#26262c" })); k.letreiro(g, "PS", .3, "#8a8f9c", 0, 1.225, .5, { peso: 800 }); k.caixa(g, .42, .06, .13, preto, 0, 1.2, 1, null, .03); k.encostar(g, 8.4, 5.2, 0, .8);
}

// Wii U: o GamePad, um controle largo com uma tela no meio. tela: material aceso, com o desenho do jogo.
export function wiiu(k, g, { tela, cor = "#17181b" } = {}) {
  const corpo = k.liso(cor, .16), fosco = k.plastico("#26272c", .5), tecla = k.plastico("#2c2d33", .3), claro = "#c9ccd4";
  k.laje(g, redondo(9.8, 5.2, 1.15), .84, corpo, 0, .06, 0, null, .3, 7); k.laje(g, redondo(9, 4.4, 1), .2, k.plastico("#111113", .7), 0, 0, 0, null, .05); [-1, 1].forEach((l) => k.caixa(g, 2.1, .4, .6, fosco, l * 3.5, .36, -2.45, null, .18));
  k.laje(g, redondo(5.9, 3.62, .16, 0, .12), .03, k.liso("#070709", .1), 0, .89, 0, null, .01); const vidro = k.por(g, new PlaneGeometry(5.44, 3.06), tela, 0, .925, -.16); vidro.rotation.x = -Math.PI / 2; vidro.castShadow = false;
  alavanca(k, g, -3.88, .88, -1.25, corpo, { r: .46, topo: "#2b2c31" }); alavanca(k, g, 3.88, .88, -1.25, corpo, { r: .46, topo: "#2b2c31" }); k.tubo(g, .74, .03, fosco, -3.88, .88, .42, null, .76, .01); cruz(k, g, tecla, -3.88, .9, .42, 1.16, .16);
  botoes(k, g, 3.88, .89, .42, .47, .26, [[0, -1, "#2c2d33", "X", claro], [1, 0, "#2c2d33", "A", claro], [0, 1, "#2c2d33", "B", claro], [-1, 0, "#2c2d33", "Y", claro]], { aspero: .3 }); [[3.6, "+"], [4.05, "-"]].forEach(([x, l], i) => { k.tubo(g, .13, .08, tecla, x, .88, 1.5 + i * .12, null, .13, .03); k.letreiro(g, l, .2, claro, x, .962, 1.5 + i * .12, { peso: 800 }); });
  k.tubo(g, .2, .06, tecla, 0, .89, 2.06, null, .2, .03); k.laje(g, comFuros(circulo(.27), circulo(.21)), .02, k.luz("#4fb8ff", 1.5), 0, .89, 2.06, null, .005); k.tubo(g, .12, .06, tecla, 3.9, .88, 2.02, null, .12, .02); k.tubo(g, .13, .03, k.liso("#1c2740", .08), 0, .89, -2.12, null, .13, .01); k.letreiro(g, "WII U", .19, "#8d929b", -2.2, .925, 2.06, { peso: 700 });
  k.repetir(g, k.gTubo(.04, .012, .04, .003), k.liso("#000000", .9), [-1, 1].flatMap((l) => Array.from({ length: 8 }, (_, i) => [l * (3.3 + (i % 4) * .13) + (l < 0 ? -.2 : -.35), .9, 1.86 + Math.floor(i / 4) * .14]))); k.laje(g, comFuros(redondo(.5, .4, .06), redondo(.42, .32, .04)), .01, k.plastico("#8d929b", .5), -3.88, .9, 1.62, null, 0); k.encostar(g, 9.8, 5.2, 0, 0);
}
