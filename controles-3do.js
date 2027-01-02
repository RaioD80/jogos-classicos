// Controles do 3DO: o da Panasonic, com saída de fone, e as variações dos outros modelos.
import { Group, Shape, circulo, comFuros, curvas } from "./pecas.js";
import { LatheGeometry, Vector2 } from "./lib/three.js";

const volta = (k, g, pontos, m, x, y, z) => k.por(g, new LatheGeometry(pontos.map((q) => new Vector2(...q)), 48), m, x, y, z), sai = (q) => { q.castShadow = false; return q; };
// Vista de cima: um feijão, com a frente para dentro. f: quanto encolhe
const feijao = (f = 0) => { const a = (x, y) => [x * (1 - f / 2.8), y * (1 - f / 1.22)], lado = [[a(.9, 1.22), a(1.7, 1.18), a(2.15, .95)], [a(2.62, .7), a(2.8, .4), a(2.8, -.02)], [a(2.8, -.74), a(2.3, -1.26), a(1.66, -1.26)], [a(1.3, -1.26), a(1.1, -1.06), a(.86, -.98)], [a(.56, -.9), a(.3, -.88), a(0, -.88)]], pontos = [[a(0, 1.22)], ...lado].flat(), volta2 = pontos.slice(0, -1).reverse().map(([x, y]) => [-x, y]), trinca = (l) => Array.from({ length: l.length / 3 }, (_, i) => l.slice(i * 3, i * 3 + 3).flat()); return curvas(a(0, 1.22), ...trinca(pontos.slice(1)), ...trinca(volta2)); };
const cruzeta = (t, e) => { const s = new Shape(); [[-e, t], [e, t], [e, e], [t, e], [t, -e], [e, -e], [e, -t], [-e, -t], [-e, -e], [-t, -e], [-t, e], [-e, e]].forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](x, y)); s.closePath(); return s; };

/** Controle com o fio atrás. tecla: cor da cruzeta e dos botões. fone: saída de fone com volume na frente. */
export function panasonic(k, pai, { corpo = "#2e3032", tecla = "#a8948a", letra = "#c9b8ae", nome = "Panasonic", fone = true, t = 1, ombro = "#1c1d1f" } = {}) {
  const g = new Group(); g.scale.setScalar(t); pai.add(g); const m = k.plastico(corpo, .6, .22), fundo = k.plastico("#232426", .6, .16), preto = k.plastico("#141416", .42, .05), b = k.plastico(tecla, .4, .05), T = .7;
  k.laje(g, feijao(.08), .34, fundo, 0, 0, 0, null, .14, 4); k.laje(g, feijao(), .42, m, 0, .28, 0, null, .17, 6);
  // Os dois lóbulos, com um friso em volta
  const X = -1.58, friso = (r, x, z) => sai(k.laje(g, comFuros(circulo(r, x, z), circulo(r - .035, x, z)), .008, preto, 0, T - .002, 0, null, 0)); friso(1, X, 0); friso(1, 1.68, .02);
  // Direcional: um disco com a cruz em relevo, dentro do poço escuro
  sai(volta(k, g, [[.84, 0], [.84, .03], [.78, .045], [.64, .012], [0, .012]], preto, X, T - .006, 0)); volta(k, g, [[.56, 0], [.56, .09], [.5, .13], [.3, .115], [0, .1]], b, X, T, 0); k.laje(g, cruzeta(.47, .16), .09, b, X, T + .07, 0, null, .03, 3); sai(k.repetir(g, k.gTubo(.028, .012), preto, [[.3, .3], [-.3, .3], [.3, -.3], [-.3, -.3]].map(([a, c]) => [X + a, T + .118, c]))); volta(k, g, [[.1, 0], [.08, .02], [0, .01]], preto, X, T + .158, 0);
  [["A", 1.12, .26], ["B", 1.64, -.06], ["C", 2.17, -.28]].forEach(([n, x, z]) => { sai(k.laje(g, comFuros(circulo(.3, x, z), circulo(.262, x, z)), .016, preto, 0, T - .002, 0, null, .004)); volta(k, g, [[.245, 0], [.245, .1], [.2, .145], [.08, .125], [0, .12]], b, x, T, z); sai(k.letreiro(g, n, .17, letra, x - .22, T + .006, z - .36, { peso: 800 })); });
  [["X", -.3], ["P", .3]].forEach(([n, x]) => { volta(k, g, [[.13, 0], [.13, .06], [.09, .09], [0, .08]], b, x, T, .42); sai(k.letreiro(g, n, .13, letra, x, T + .006, .68, { peso: 800 })); }); sai(k.letreiro(g, nome, .2, letra, .02, T + .006, -.74, { peso: 800 })); sai(k.letreiro(g, "3DO", .17, letra, 0, T + .006, -.2, { peso: 900, espaco: 1 }));
  // Atrás: L, R e a saída do fio. Na frente: o volume e o fone
  [[-1, "L"], [1, "R"]].forEach(([l, n]) => { const o = k.caixa(g, 1.15, .24, .34, k.plastico(ombro, .45, .06), l * 1.5, .36, -1.09, null, .09); o.rotation.y = -l * .17; sai(k.letreiro(g, n, .14, letra, l * .86, T + .006, -.94, { peso: 800 })); }); k.tubo(g, .15, .5, preto, 0, .44, -1.16, null, .12).rotation.x = -Math.PI / 2;
  if (fone) { const d = k.tubo(g, .24, .1, k.plastico("#3c3e42", .5), -.34, .36, .72, null, .24, .02); void d; k.tubo(g, .11, .06, k.metal("#b9bdc4", .3), .34, .4, .86).rotation.x = Math.PI / 2; k.tubo(g, .06, .07, k.liso("#050506", .9), .34, .4, .86).rotation.x = Math.PI / 2; } k.encostar(g, 5.5, 2.5, 0, 0);
}
/** O do FZ-10: um pouco menor, todo preto e sem a saída de fone. */
export const panasonic10 = (k, g, o) => panasonic(k, g, { corpo: "#26272a", tecla: "#18191b", letra: "#a9acb1", fone: false, t: .94, ...o });
/** O da GoldStar: cinza, com os botões claros. */
export const goldstar = (k, g, o) => panasonic(k, g, { corpo: "#3d3f44", tecla: "#c3c6cb", letra: "#e2e4e7", nome: "GoldStar", fone: false, t: .96, ombro: "#25262a", ...o });
/** O da Sanyo: preto, com as letras douradas. */
export const sanyo = (k, g, o) => panasonic(k, g, { corpo: "#1b1b1d", tecla: "#2c2c30", letra: "#d8b25a", nome: "SANYO", fone: true, t: .98, ...o });
