// Controles dos consoles que entraram depois. Mesmo formato do controles.js: o controle fica no centro do grupo, com o fio saindo por trás.
import { redondo, circulo, comFuros, curvas } from "./pecas.js";
import { cruz, poco } from "./controles.js";
import { impressao } from "./moveis.js";

export function master(k, g) {
  const preto = k.plastico("#1d1d21", .42), fosco = k.plastico("#141417", .55), borda = k.liso("#9a9ca3", .4), vermelho = k.liso("#d8262b", .4);
  k.laje(g, redondo(7.4, 3.1, .22), .95, preto, 0, 0, 0, null, .1, 4); k.laje(g, comFuros(redondo(7.06, 2.76, .16), redondo(6.98, 2.68, .14)), .012, borda, 0, .95, 0, null, 0);
  // Direcional quadrado, com o furo da alavanca que vinha na caixa
  k.laje(g, redondo(2.5, 2.4, .2, -2.2, 0), .05, fosco, 0, .94, 0, null, .015); k.laje(g, comFuros(redondo(2.5, 2.4, .2, -2.2, 0), redondo(2.42, 2.32, .17, -2.2, 0)), .012, borda, 0, .985, 0, null, 0);
  k.laje(g, redondo(1.86, 1.8, .5, -2.2, 0), .2, k.plastico("#2a2a2f", .4), 0, .96, 0, null, .09, 4); k.tubo(g, .56, .012, k.plastico("#17171a", .5), -2.2, 1.155, 0); k.tubo(g, .13, .014, k.liso("#050506", .9), -2.2, 1.162, 0); poco(k, g, .56, -2.2, 1.166, 0, borda, .03);
  k.letreiro(g, "SEGA", .5, "#e8e9ee", .35, .955, .35, { peso: 800, espaco: 4 }); k.caixa(g, 2.6, .012, .1, vermelho, 2.2, .95, -.72, null, .002); k.caixa(g, 1.4, .012, .1, vermelho, .35, .95, .82, null, .002);
  [[1.62, "1"], [2.84, "2"]].forEach(([x, n]) => { k.laje(g, redondo(1.06, 1.06, .18, x, .3), .03, fosco, 0, .945, 0, null, .01); k.laje(g, redondo(.9, .9, .24, x, .3), .2, k.plastico("#2b2b30", .36), 0, .95, 0, null, .08, 4); k.letreiro(g, n, .24, "#e8e9ee", x, .955, -.42, { peso: 800 }); });
  k.letreiro(g, "START", .15, "#e8e9ee", 1.62, .955, 1.08, { espaco: 2 }); k.tubo(g, .2, .5, fosco, 0, .5, -1.5).rotation.x = -Math.PI / 2; k.encostar(g, 7.4, 3.2, 0, 0);
}

// tecla: cor dos botões. azul: os botões coloridos do modelo japonês.
export function saturn(k, g, { cor = "#26262a", tecla = "#3d3d45", letra = "#e6e7ec", azul = tecla } = {}) {
  const corpo = k.plastico(cor, .44), escuro = k.plastico(cor === "#26262a" ? "#18181b" : "#8d9097", .5);
  const s = curvas([-1.5, 1.5], [-.6, 1.66, .6, 1.66, 1.5, 1.5], [3, 1.7, 4.3, .9, 4.2, -.7], [4.1, -2.5, 3.1, -3.1, 2.5, -2.3], [2, -1.5, 1.4, -1.35, .9, -1.35], [.4, -1.35, -.4, -1.35, -.9, -1.35], [-1.4, -1.35, -2, -1.5, -2.5, -2.3], [-3.1, -3.1, -4.1, -2.5, -4.2, -.7], [-4.3, .9, -3, 1.7, -1.5, 1.5]);
  k.laje(g, s, .95, corpo, 0, .04, 0, null, .34, 7); [-1, 1].forEach((l) => k.caixa(g, 1.9, .5, .5, escuro, l * 2.6, .42, -1.42, null, .14)); k.tubo(g, 1.24, .05, escuro, -2.4, .96, -.05, null, 1.24, .02); k.tubo(g, .92, .13, k.plastico(tecla, .4), -2.4, .98, -.05, null, .92, .06); cruz(k, g, k.plastico(tecla, .4), -2.4, 1, -.05, 1.4, .2);
  [[1.45, .55, "A"], [2.3, .18, "B"], [3.12, -.2, "C"]].forEach(([x, z, l]) => { k.tubo(g, .38, .22, k.plastico(azul, .34, .02), x, .97, z, null, .38, .1); k.letreiro(g, l, .19, letra, x + .05, 1.01, z + .55, { peso: 800 }); });
  [[1.42, -.42, "X"], [2.12, -.72, "Y"], [2.8, -1.02, "Z"]].forEach(([x, z, l]) => { k.tubo(g, .25, .18, k.plastico(azul, .34, .02), x, .97, z, null, .25, .08); k.letreiro(g, l, .15, letra, x - .34, 1.01, z - .12, { peso: 800 }); });
  k.laje(g, redondo(.72, .3, .15, 0, .3), .14, k.plastico(tecla, .4), 0, .97, 0, null, .05); k.letreiro(g, "START", .15, letra, 0, 1.01, -.02, { espaco: 2 }); k.letreiro(g, "SEGA SATURN", .21, letra, 0, 1.01, -.62, { peso: 700, espaco: 2 }); k.tubo(g, .2, .6, escuro, 0, .5, -1.4).rotation.x = -Math.PI / 2; k.encostar(g, 8, 4.2, 0, .3);
}

// O cartão de memória fica no meio do controle, com uma telinha acesa.
export function dreamcast(k, g, { cor = "#eceae4", detalhe = "#b9b7b2", visor = "#5f8f86" } = {}) {
  const corpo = k.plastico(cor, .4), cinza = k.plastico(detalhe, .42), preto = k.plastico("#2a2a2f", .42);
  const s = curvas([-1.7, 2.3], [-.8, 2.5, .8, 2.5, 1.7, 2.3], [3.3, 2.2, 4.1, 1.5, 4.2, .2], [4.3, -1.3, 4.2, -3.2, 3.3, -3.6], [2.6, -3.9, 2.3, -2.5, 1.7, -1.9], [1, -1.4, -1, -1.4, -1.7, -1.9], [-2.3, -2.5, -2.6, -3.9, -3.3, -3.6], [-4.2, -3.2, -4.3, -1.3, -4.2, .2], [-4.1, 1.5, -3.3, 2.2, -1.7, 2.3]);
  k.laje(g, s, 1.05, corpo, 0, .06, 0, null, .38, 7); [-1, 1].forEach((l) => k.caixa(g, 1.4, .7, .8, cinza, l * 3.1, .3, -1.9, null, .2));
  k.laje(g, redondo(2.7, 2.9, .4, 0, -1.05), .08, cinza, 0, 1.08, 0, null, .03); k.laje(g, redondo(2.4, 2.6, .34, 0, -1.05), .1, k.plastico("#dedcd6", .4), 0, 1.1, 0, null, .04); k.laje(g, redondo(1.7, 1.2, .1, 0, -1.2), .02, k.plastico("#3a4a48", .4), 0, 1.2, 0, null, .006); k.chapa(g, 1.46, .98, k.acesa(impressao(96, 64, (c, w, h) => { c.fillStyle = visor; c.fillRect(0, 0, w, h); c.fillStyle = "#1f3a36"; [[3, 3], [4, 3], [5, 3], [6, 3], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [2, 5], [4, 5], [5, 5], [7, 5], [3, 6], [6, 6]].forEach(([x, y]) => c.fillRect(x * 7 + 14, y * 7 - 4, 7, 7)); }), .5), 0, 1.226, -1.2, { rx: -Math.PI / 2 });
  k.tubo(g, .86, .06, cinza, -2.85, 1.06, -.75, null, .86, .02); k.tubo(g, .3, .34, cinza, -2.85, 1.08, -.75); k.tubo(g, .62, .2, k.plastico("#c9c7c1", .5, .2), -2.85, 1.36, -.75, null, .58, .08); cruz(k, g, preto, -2.35, 1.06, 1, 1.1, .2);
  [[2.85, -1.35, "Y", "#2f9a48"], [2.2, -.7, "X", "#e8b71e"], [3.5, -.7, "B", "#2a64c8"], [2.85, -.05, "A", "#d8322a"]].forEach(([x, z, l, c]) => { k.tubo(g, .33, .22, k.plastico(c, .26, .02), x, 1.05, z, null, .33, .1); k.letreiro(g, l, .22, "#ffffff", x, 1.28, z, { peso: 800 }); });
  const tri = curvas([0, .42], [.1, .3, .3, -.02, .4, -.24], [.2, -.3, -.2, -.3, -.4, -.24], [-.3, -.02, -.1, .3, 0, .42]); k.laje(g, tri, .16, cinza, 0, 1.06, 1.3, null, .05); k.tubo(g, .2, .7, cinza, .9, .5, 1.6).rotation.x = Math.PI / 2; k.encostar(g, 8, 5.4, 0, .4);
}
