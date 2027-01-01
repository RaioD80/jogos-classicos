// Controles dos videogames mais antigos. Mesmo formato do controles.js: o controle fica no centro do grupo, com o fio saindo por trás.
import { redondo, circulo, comFuros } from "./pecas.js";
import { SphereGeometry } from "./lib/three.js";
import { antigas, lenha } from "./pecas-antigas.js";

// Os dois controles do Telejogo II, com o fio até a parte de trás da caixa. Aqui as medidas são as da mesa.
export function telejogo2(k, g) {
  const pau = lenha(k, { cor: "#c08a4e", escuro: "#7a4c22", claro: "#e6bb82", semente: 13 }), preto = k.plastico("#222226", .44), fosco = k.plastico("#141416", .6);
  [[-3.6, 6.4, .3, [[-3.9, .3, 4.4], [-5, .11, 3.6], [-6.5, .11, 2], [-6.7, .11, -1.6], [-5, .11, -4], [-2.4, .4, -3.7], [-1.9, .92, -2.68]]], [4.4, 6.7, -.34, [[4.95, .3, 4.8], [6.2, .11, 3.8], [7, .11, 1], [6.7, .11, -2.6], [4, .11, -4.5], [0, .11, -4.5], [-.6, .5, -3.6], [-.6, .92, -2.68]]]].forEach(([x, z, giro, fio]) => {
    const c = k.grupo(g, x, 0, z, giro); k.laje(c, comFuros(redondo(2.7, 3.7, .12), redondo(2.3, 3.3, .06)), 1, pau, 0, .04, 0, null, .05); k.laje(c, redondo(2.34, 3.34, .06), .9, preto, 0, .06, 0, null, .02);
    k.laje(c, comFuros(circulo(.72, 0, -.45), circulo(.56, 0, -.45)), .06, k.metal("#c9cdd2", .3), 0, .95, 0, null, .015); k.tubo(c, .58, .02, fosco, 0, .95, -.45); k.tubo(c, .13, .9, k.metal("#dfe2e6", .2), 0, .95, -.45); const b = k.por(c, new SphereGeometry(.3, 24, 18), preto, 0, 1.95, -.45); b.castShadow = true;
    k.tubo(c, .3, .18, k.plastico("#d8402e", .36), 0, .95, 1, null, .3, .06); k.letreiro(c, "TELEJOGO II", .2, "#e9e4d6", 0, .965, .42, { espaco: 2 }); k.encostar(g, 2.8, 3.8, x, z, giro); k.cabo(g, fio, .1, fosco);
  });
}
