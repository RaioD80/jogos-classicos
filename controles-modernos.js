// Controles de 2005 em diante, para a mesa. Cada função monta o controle no centro do grupo.
import { Shape, redondo, circulo, comFuros, curvas } from "./pecas.js";

const cruz = (k, g, m, x, y, z, t, alto = .2) => { [[t, t * .34], [t * .34, t]].forEach(([w, d]) => k.caixa(g, w, alto, d, m, x, y, z, null, .06)); };
// Alavanca com a borda alta e o anel em volta.
const alavanca = (k, g, x, y, z, corpo, { r = .62, topo = "#2b2b31", anel = null } = {}) => {
  k.tubo(g, r + .3, .14, corpo, x, y - .06, z, null, r + .36, .07); k.tubo(g, r + .12, .02, k.liso("#070708", .9), x, y + .072, z); if (anel) k.laje(g, comFuros(circulo(r + .26), circulo(r + .14)), .02, k.metal(anel, .25), x, y + .08, z, null, .005);
  k.tubo(g, .22, .4, k.plastico("#1d1d21", .5), x, y + .05, z); k.tubo(g, r, .2, k.borracha(topo), x, y + .4, z, null, r - .05, .09); k.laje(g, comFuros(circulo(r * .8), circulo(r * .68)), .03, k.borracha("#17171a"), x, y + .59, z, null, .01);
};
const botoes = (k, g, x, y, z, passo, r, lista, extra = {}) => lista.forEach(([dx, dz, cor, letra, tinta = "#ffffff"]) => { k.tubo(g, r, .22, k.plastico(cor, extra.aspero ?? .22, .02), x + dx * passo, y, z + dz * passo, null, r, .09); if (letra) k.letreiro(g, letra, r * 1.05, tinta, x + dx * passo, y + .222, z + dz * passo, { peso: 800 }); });
const CRUZ4 = [[0, -1], [1, 0], [0, 1], [-1, 0]];

// Xbox 360: branco, alavancas desencontradas e o botão do meio com o anel de luz.
export function x360(k, g) {
  const corpo = k.plastico("#e6e3da", .42), cinza = k.plastico("#8d9096", .4), claro = k.plastico("#c4c6ca", .4);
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
