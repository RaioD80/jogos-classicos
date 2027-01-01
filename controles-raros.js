// Controles dos consoles mais raros. Cada um vem em duas partes, para abrir na oficina, e inteiro, para ficar na mesa.
import { PlaneGeometry, SphereGeometry } from "./lib/three.js";
import { Group, circulo, comFuros, curvas, redondo, textura } from "./pecas.js";
import { cruz } from "./controles.js";
import { portateis } from "./pecas-portateis.js";
import { estriado } from "./pecas-antigas.js";

const ARCO = ["#e89a1a", "#d8401e", "#8a2a3a", "#3f5f9a", "#3f9a5a"];
/** Faixa prateada com o nome e a linha colorida. larg e alt em pontos. */
export const faixaAtari = (larg, alt, linhas, { x = 60, y = .3, corpo = 60, risca = .7, grossa = 8, cor = "#ffffff", a = "#aaa599", b = "#8b867a" } = {}) => textura(larg, alt, (g, w, h) => {
  const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, a); d.addColorStop(1, b); g.fillStyle = d; g.fillRect(0, 0, w, h); for (let i = 0; i < 240; i++) { g.fillStyle = i % 2 ? "rgba(255,255,255,.07)" : "rgba(60,50,40,.05)"; g.fillRect(0, (i * 37.7) % h, w, 1 + i % 2); }
  const q = g.createLinearGradient(0, 0, w, 0); ARCO.forEach((c, i) => q.addColorStop(i / 4, c)); g.fillStyle = q; g.fillRect(0, h * risca - grossa / 2, w, grossa); g.fillStyle = cor; g.textBaseline = "middle"; linhas.forEach(([t, tam, dy]) => { g.font = `900 ${corpo * tam}px Gabarito, sans-serif`; g.letterSpacing = "4px"; g.fillText(t, x, h * (y + dy)); });
});

// Controle do Atari 7800 americano: fino e comprido, com a alavanca em cima e um botão laranja de cada lado.
export const PROLINE = { corpo: "#1f1f22", laranja: "#ec5420" };
export function corpoProline(k, g, { corpo } = PROLINE, pecaPastilhas = null, pecaFio = null) {
  const m = k.plastico(corpo, .46, .1), ouro = k.metal("#d9b04a", .3), fora = () => redondo(1.74, 5.2, .16); k.laje(g, fora(), .1, m, 0, 0, 0, null, .03); k.laje(g, comFuros(fora(), redondo(1.54, 5, .1)), .42, m, 0, .05, 0, null, .025);
  k.laje(g, redondo(1.42, 4.3, .06, 0, -.25), .08, k.plastico("#2f7a48", .4, .04), 0, .14, 0, null, .01); const p = portateis(k); p.trilhas(g, [[0, -1.72, .2], [0, -.92, .2], [-.4, -1.32, .2], [.4, -1.32, .2], [-.5, -2.16, .15], [.5, -2.16, .15]], .225);
  k.repetir(g, new SphereGeometry(.17, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .5, 1), k.metal("#dfe3e8", .2), [[0, -1.72], [0, -.92], [-.4, -1.32], [.4, -1.32], [-.5, -2.16], [.5, -2.16]].map(([x, z]) => [x, .23, z]), pecaPastilhas);
  ["#e0483a", "#4aa85a", "#e8c83a", "#4a7ad0", "#e9e6de"].forEach((c, i) => k.cabo(g, [[-.44 + i * .22, .25, .3], [-.3 + i * .15, .4, -.2], [-.62, .36, -.9 - i * .05], [-.2 + i * .1, .3, -2.52]], .035, k.plastico(c, .5), pecaFio)); k.repetir(g, k.gCaixa(.12, .1, .2, .02), ouro, [0, 1, 2, 3, 4].map((i) => [-.44 + i * .22, .22, .36])); k.caixa(g, .7, .2, .42, k.plastico("#121214", .4), 0, .2, 1.1, null, .03);
}
export function tampaProline(k, g, { corpo, laranja } = PROLINE, pecaAlavanca = null) {
  const m = k.plastico(corpo, .42, .08), preto = k.plastico("#121214", .5, .04), al = k.metal("#cfd3d8", .22); k.perfil(g, [[-2.6, 0], [-2.6, .4], [-2.3, .68], [-.3, .68], [2.5, .2], [2.6, .1], [2.6, 0]], 1.74, m, 0, 0, 0, null, .06); k.repetir(g, k.gCaixa(1.5, .05, .05, .015), preto, Array.from({ length: 7 }, (_, i) => [0, .68, -2.24 + i * .09]));
  k.laje(g, comFuros(redondo(1.3, 1.16, .08, 0, -1.02), redondo(1.14, 1, .05, 0, -1.02)), .05, m, 0, .67, 0, null, .012); k.caixa(g, 1.14, .02, 1, k.liso("#08080a", .9), 0, .675, -1.02, null, 0); k.tubo(g, .36, .12, preto, 0, .68, -1.02, pecaAlavanca, .42, .04); k.tubo(g, .12, .78, al, 0, .76, -1.02, pecaAlavanca);
  k.laje(g, estriado(.44, 16, .035), .46, preto, 0, 1.42, -1.02, pecaAlavanca, .07, 3); k.tubo(g, .36, .07, preto, 0, 1.88, -1.02, pecaAlavanca, .41, .03); k.repetir(g, k.gCaixa(.16, .44, .74, .07), k.plastico(laranja, .3, .02), [[-.87, .12, -1.72], [.87, .12, -1.72]]);
  const q = new Group(); q.position.set(0, .68, -.3); q.rotation.x = .1698; g.add(q); k.caixa(q, 1.46, .05, 2.5, k.metal("#c9c5ba", .3), 0, -.02, 1.46, null, .02); const p = k.por(q, new PlaneGeometry(2.42, 1.38), k.estampa(faixaAtari(720, 410, [["ATARI", 1, 0]], { x: 90, y: .36, corpo: 150, risca: .74, grossa: 22 }), .34), 0, .034, 1.46); p.rotation.set(-Math.PI / 2, 0, Math.PI / 2); p.castShadow = false;
}
export function proline(k, g, outras) { const c = { ...PROLINE, ...outras }; corpoProline(k, g, c); tampaProline(k, k.grupo(g, 0, .46, 0), c); k.tubo(g, .15, .4, k.plastico("#111113", .5), 0, .34, -2.52).rotation.x = -Math.PI / 2; k.encostar(g, 1.9, 5.3, 0, 0); }

// Controle do Atari 7800 europeu: direcional, com uma alavanquinha que dá para tirar, e dois botões.
export const BOTOES78 = { corpo: "#1f1f22", botao: "#e2451e" };
const DOIS = [[1.04, .22], [1.92, .22]];
export function corpoBotoes78(k, g, { corpo } = BOTOES78, pecaBorracha = null) {
  const m = k.plastico(corpo, .46, .1), p = portateis(k), fora = () => redondo(5.3, 2.4, .9); k.laje(g, fora(), .1, m, 0, 0, 0, null, .03); k.laje(g, comFuros(fora(), redondo(5.1, 2.2, .82)), .36, m, 0, .05, 0, null, .025); k.laje(g, redondo(4.5, 1.7, .5), .08, k.plastico("#2f7a48", .4, .04), 0, .12, 0, null, .01);
  p.trilhas(g, [[-1.62, -.4, .18], [-1.62, .4, .18], [-2.02, 0, .18], [-1.22, 0, .18], ...DOIS.map(([x, z]) => [x, z, .28])], .205); k.caixa(g, .8, .14, .34, k.plastico("#121214", .4), 0, .2, .1, null, .03); p.borrachas(g, redondo(1.5, 1.5, .4, -1.62, 0), [[-1.62, -.4, .17], [-1.62, .4, .17], [-2.02, 0, .17], [-1.22, 0, .17]], null, "#8a9098", .24); p.borrachas(g, redondo(1.84, .92, .36, 1.48, .22), DOIS.map(([x, z]) => [x, z, .25]), pecaBorracha, "#8a9098", .24);
}
export function tampaBotoes78(k, g, { corpo, botao } = BOTOES78, pecaDirecional = null) {
  const m = k.plastico(corpo, .4, .08), preto = k.plastico("#121214", .46, .03); k.laje(g, redondo(5.3, 2.4, .9), .3, m, 0, 0, 0, null, .09, 4); k.laje(g, comFuros(circulo(.98, -1.62, 0), circulo(.9, -1.62, 0)), .03, preto, 0, .29, 0, null, .008); cruz(k, g, k.plastico("#2a2a2e", .4), -1.62, .27, 0, 1.44, .18); k.tubo(g, .08, .3, k.metal("#c9cdd3", .25), -1.62, .44, 0, pecaDirecional); k.tubo(g, .2, .22, preto, -1.62, .68, 0, pecaDirecional, .24, .05);
  DOIS.forEach(([x, z]) => { k.tubo(g, .41, .03, preto, x, .29, z, null, .41, .01); k.tubo(g, .33, .16, k.plastico(botao, .26, .02), x, .29, z, null, .33, .06); }); k.caixa(g, 1.12, .025, 1.62, k.metal("#c9c5ba", .3), -.08, .29, 0, null, .01); const p = k.por(g, new PlaneGeometry(1.06, 1.56), k.estampa(faixaAtari(320, 470, [["ATARI", 1, 0]], { x: 44, y: .3, corpo: 74, risca: .52, grossa: 14 }), .34), -.08, .32, 0); p.rotation.x = -Math.PI / 2; p.castShadow = false;
}
/** semFio: o modelo de 2024, com a luzinha e sem o fio. */
export function botoes78(k, g, { semFio = false, ...outras } = {}) { const c = { ...BOTOES78, ...outras }; corpoBotoes78(k, g, c); tampaBotoes78(k, k.grupo(g, 0, .4, 0), c); if (semFio) k.caixa(g, .2, .03, .08, k.luz("#5ab0ff", 1.5), -.08, .7, .95, null, .01); else k.tubo(g, .15, .36, k.plastico("#111113", .5), 0, .34, -1.14).rotation.x = -Math.PI / 2; k.encostar(g, 5.5, 2.6, 0, 0); }

// Controle do Atari Jaguar: largo, com o direcional, três botões vermelhos na diagonal e um teclado de doze teclas.
const contornoJaguar = (f = 0) => curvas([-2.5 + f, -2.34 + f], [-1.7, -2.26 + f, -1.4, -2.02 + f, 0, -2.02 + f], [1.4, -2.02 + f, 1.7, -2.26 + f, 2.5 - f, -2.34 + f], [2.98 - f, -2.38 + f, 3.14 - f, -2.1 + f, 3.08 - f, -1.7], [2.98 - f, .1, 2.8 - f, 1.06, 2.2 - f, 1.72 - f], [1.72 - f, 2.24 - f, 1, 2.34 - f, 0, 2.34 - f], [-1, 2.34 - f, -1.72 + f, 2.24 - f, -2.2 + f, 1.72 - f], [-2.8 + f, 1.06, -2.98 + f, .1, -3.08 + f, -1.7], [-3.14 + f, -2.1 + f, -2.98 + f, -2.38 + f, -2.5 + f, -2.34 + f]);
const teclado12 = (cor) => textura(520, 420, (g, w, h) => { g.fillStyle = cor; g.fillRect(0, 0, w, h); g.fillStyle = "#d9d6ce"; g.font = "700 30px Gabarito, sans-serif"; g.textAlign = "center"; "123456789*0#".split("").forEach((n, i) => g.fillText(n, w * (.5 + (i % 3 - 1) * .288), h * (.13 + Math.floor(i / 3) * .235))); });
/** pro: o de 1995, com seis botões e borracha dos lados. */
export function jaguar(k, g, { corpo = "#2b2c30", botao = "#d3281f", pro = false } = {}) {
  const m = k.plastico(corpo, .48, .12), preto = k.plastico("#131316", .5, .04), cinza = k.plastico("#9a9ea6", .4), T = .86; k.laje(g, contornoJaguar(.05), .46, m, 0, 0, 0, null, .1, 4); k.laje(g, contornoJaguar(.08), .06, preto, 0, .43, 0, null, 0); k.laje(g, contornoJaguar(0), .4, m, 0, .46, 0, null, .13, 5);
  k.laje(g, comFuros(circulo(.86, -1.74, -1.02), circulo(.76, -1.74, -1.02)), .05, m, 0, T - .01, 0, null, .015); k.laje(g, circulo(.77, -1.74, -1.02), .012, preto, 0, T, 0, null, 0); cruz(k, g, k.plastico("#232327", .42), -1.74, T, -1.02, 1.18, .17);
  const B = pro ? [[1.86, -1.3, .25], [1.54, -.84, .25], [1.24, -.36, .25], [1.24, -1.68, .17], [.92, -1.24, .17], [.62, -.8, .17]] : [[1.78, -1.56, .27], [1.5, -1.02, .27], [1.22, -.48, .27]], letra = pro ? "ABCXYZ" : "ABC"; B.forEach(([x, z, r], i) => { k.laje(g, circulo(r + .05, x, z), .012, preto, 0, T, 0, null, 0); if (pro) k.tubo(g, r, .16, k.plastico(botao, .28, .02), x, T, z, null, r, .06); else { const q = k.laje(g, redondo(r * 2, r * 1.8, .16), .17, k.plastico(botao, .28, .02), x, T, z, null, .06, 4); q.rotation.y = .3; } k.letreiro(g, letra[i], .15, "#e9e6de", pro && i < 3 ? x + .36 : x - .4, T + .008, z + (pro && i < 3 ? .1 : -.12), { peso: 800 }); });
  [[-.42, "PAUSE"], [.02, "OPTION"]].forEach(([x, t]) => { const q = k.laje(g, redondo(.17, .56, .07), .09, cinza, x + .1, T, -.64, null, .03); q.rotation.y = -.5; k.letreiro(g, t, .085, "#e9e6de", x - .02, T + .008, -.24, { peso: 700, espaco: 0 }); });
  if (pro) k.repetir(g, k.gCaixa(.56, .03, .13, .01), preto, [-1, 1].flatMap((l) => Array.from({ length: 6 }, (_, i) => [l * (1.86 + i * .05), T + .006, .16 + i * .3]))); else k.repetir(g, k.gCaixa(1.5, .07, .1, .03), m, Array.from({ length: 5 }, (_, i) => [0, T + .01, -2.06 + i * .19])); const fora = () => redondo(2.84, 2.02, .14, 0, .9);
  k.laje(g, comFuros(fora(), redondo(2.68, 1.86, .1, 0, .9)), .05, m, 0, T - .01, 0, null, .015); const p = k.por(g, new PlaneGeometry(2.68, 1.86), k.estampa(teclado12("#202024"), .6), 0, T + .01, .9); p.rotation.x = -Math.PI / 2; p.castShadow = false; for (let i = 0; i < 12; i++) k.laje(g, redondo(.42, .17, .08, (i % 3 - 1) * .772, .16 + Math.floor(i / 3) * .437), .09, cinza, 0, T, 0, null, .03); k.tubo(g, .17, .5, k.plastico("#111113", .5), 0, .46, -2.3).rotation.x = -Math.PI / 2; k.encostar(g, 6.2, 4.8, 0, 0);
}

// Alavanca do SG-1000, de 1983: uma barra cinza, com a alavanca preta e um botão vermelho de cada lado.
export function sega83(k, g, { corpo = "#716e67", botao = "#d3301c" } = {}) {
  const m = k.plastico(corpo, .55, .12), preto = k.plastico("#151517", .42, .04), fora = () => redondo(2.1, 4.9, .16), Z = -.95; k.laje(g, fora(), .44, m, 0, 0, 0, null, .07, 4); k.laje(g, redondo(2, 4.8, .12), .05, preto, 0, .42, 0, null, 0); k.laje(g, comFuros(fora(), circulo(.5, 0, Z)), .5, m, 0, .45, 0, null, .08, 4);
  k.laje(g, comFuros(circulo(.8, 0, Z), circulo(.66, 0, Z)), .05, m, 0, .93, 0, null, .018, 3); k.tubo(g, .36, .34, preto, 0, .76, Z, null, .56, .1); k.tubo(g, .19, 1.2, preto, 0, 1, Z, null, .24, .05); k.tubo(g, .25, .8, preto, 0, 1.75, Z, null, .19, .16); k.repetir(g, k.gCaixa(.16, .4, 1, .05), k.plastico(botao, .36, .04), [[-1.06, .3, -1.3], [1.06, .3, -1.3]]);
  k.laje(g, redondo(1.8, .66, .03, 0, -2), .015, preto, 0, .945, 0, null, .004); k.caixa(g, 1.8, .02, .16, k.plastico("#e9e6de", .4), 0, .945, -1.74, null, .004); k.letreiro(g, "SEGA", .34, "#4ab0e8", 0, .965, -2.06, { peso: 900, espaco: 3 }); k.tubo(g, .16, .4, preto, 0, .44, -2.36).rotation.x = -Math.PI / 2; k.encostar(g, 2.3, 5.1, 0, 0);
}
// Controle do SG-1000 II: deitado, com um disco escuro no lugar da cruz e dois botões compridos.
export function sj150(k, g, { corpo = "#e9e5d9", escuro = "#36373c", fio = true } = {}) {
  const m = k.plastico(corpo, .46, .08), e = k.plastico(escuro, .44, .05), preto = k.plastico("#141416", .5, .03), fora = () => redondo(4.4, 1.7, .22), T = .58, D = -1.3; k.laje(g, fora(), .28, m, 0, 0, 0, null, .06, 4); k.laje(g, redondo(4.32, 1.62, .18), .04, preto, 0, .265, 0, null, 0); k.laje(g, fora(), .29, m, 0, .29, 0, null, .08, 4);
  k.tubo(g, .68, .02, preto, D, T - .01, 0, null, .68, .005); k.tubo(g, .62, .14, e, D, T, 0, null, .64, .05); [[0, -.36, 0], [0, .36, 0], [-.36, 0, 1], [.36, 0, 1]].forEach(([x, z, r]) => k.caixa(g, r ? .24 : .1, .02, r ? .1 : .24, preto, D + x, T + .13, z, null, .006)); k.tubo(g, .15, .03, preto, D, T + .125, 0, null, .15, .01);
  [.82, 1.56].forEach((x, i) => { k.laje(g, redondo(.56, .88, .24, x, .22), .015, preto, 0, T - .005, 0, null, 0); k.laje(g, redondo(.46, .78, .22, x, .22), .15, e, 0, T, 0, null, .05, 4); k.letreiro(g, String(i + 1), .16, "#55565c", x - .34, T + .008, .62, { peso: 800 }); });
  k.laje(g, redondo(1.5, .32, .04, 1.18, -.52), .015, preto, 0, T - .004, 0, null, .004); k.letreiro(g, "SEGA", .2, "#4a86e8", 1.18, T + .014, -.5, { peso: 900, espaco: 2 }); if (fio) k.tubo(g, .1, .3, preto, 0, .28, -.76).rotation.x = -Math.PI / 2; k.encostar(g, 4.6, 1.9, 0, 0);
}
