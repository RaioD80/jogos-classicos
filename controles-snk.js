// Controles da SNK: a alavanca grande do Neo Geo, que parece um pedaço de fliperama, e o controle pequeno do Neo Geo CD.
import { Group, Shape, circulo, comFuros, curvas, redondo } from "./pecas.js";
import { inclina } from "./pecas-antigas.js";
import { LatheGeometry, SphereGeometry, TorusGeometry, Vector2 } from "./lib/three.js";

const volta = (k, g, pontos, m, x, y, z) => k.por(g, new LatheGeometry(pontos.map((q) => new Vector2(...q)), 56), m, x, y, z);
/** Faixa com as pontas redondas que acompanha uma fila de pontos [x, z]. */
function banana(pontos, r) {
  const n = pontos.length, lado = (s) => pontos.map(([x, z], i) => { const a = pontos[Math.max(0, i - 1)], b = pontos[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return new Vector2(x - (b[1] - a[1]) / l * r * s, -(z + (b[0] - a[0]) / l * r * s)); }), ida = lado(1), vinda = lado(-1).reverse(), s = new Shape(), ponta = (p, q, c) => { const a = Math.atan2(p.y + c[1], p.x - c[0]); s.absarc(c[0], -c[1], r, a, a + Math.PI, false); };
  s.moveTo(ida[0].x, ida[0].y); s.splineThru(ida.slice(1)); ponta(ida.at(-1), vinda[0], pontos.at(-1)); s.splineThru(vinda.slice(1)); ponta(vinda.at(-1), ida[0], pontos[0]); return s;
}
// Vista de cima da alavanca: atrás, a borda faz um bico leve no meio
const planta = (f = 0) => curvas([-3.9 + f, 2.6 - f], [3.9 - f, 2.6 - f], [3.9 - f, -2.42 + f], [0, -2.68 + f], [-3.9 + f, -2.42 + f], [-3.9 + f, 2.6 - f]);
const DESCE = .087, ALTO = .98;

/** Alavanca do Neo Geo. nova: a versão de 2012, com fio de USB e letras claras. */
export function fliperama(k, g, { corpo = "#232427", botao = "#4b4d53", letra = "#e9e6de", ouro = "#d8b45a", nova = false } = {}) {
  const m = k.plastico(corpo, .5, .14), preto = k.plastico("#101012", .34, .03), vao = k.plastico("#17181a", .62, .08), T = ALTO, alto = (z) => T - DESCE * z, sai = (q) => { q.castShadow = false; return q; };
  inclina(k.laje(g, planta(), 1, m, 0, .06, 0, null, .09, 4), (y, z) => .06 + y * (alto(z) - .06), DESCE); k.laje(g, planta(.18), .1, preto, 0, 0, 0, null, .02); k.laje(g, comFuros(planta(-.012), planta(.05)), .03, vao, 0, .34, 0, null, 0);
  const t = new Group(); t.position.y = T; t.rotation.x = Math.atan(DESCE); g.add(t);
  // A bola preta sai de um prato redondo, que tapa o buraco da alavanca
  const X = -2.1, Z = -.42; sai(k.laje(t, comFuros(circulo(1.2, X, Z), circulo(1.14, X, Z)), .01, vao, 0, .002, 0, null, 0)); volta(k, t, [[1.08, 0], [1.02, .07], [.5, .13], [.3, .2], [0, .22]], k.plastico("#34363b", .4, .05), X, 0, Z); k.tubo(t, .13, 1.25, k.metal("#8d9199", .3), X, .14, Z, null, .15); volta(k, t, [[.3, .16], [.3, .3], [.2, .5], [0, .52]], preto, X, 0, Z); k.por(t, new SphereGeometry(.47, 32, 22), preto, X, 1.66, Z);
  // Os quatro botões fazem uma curva, para acompanhar os dedos
  const B = [[.62, .02], [1.1, -.62], [1.66, -1.18], [2.36, -1.6]]; sai(k.laje(t, banana(B, .52), .014, vao, 0, .002, 0, null, .004)); B.forEach(([x, z], i) => { k.tubo(t, .34, .1, preto, x, 0, z, null, .36, .03); volta(k, t, [[.29, 0], [.29, .2], [.25, .245], [.12, .225], [0, .22]], k.plastico(botao, .34, .03), x, 0, z); sai(k.letreiro(t, "ABCD"[i], .2, letra, x + .55, .02, z + .36, { peso: 800 })); });
  [[-.34, "SELECT"], [.62, "START"]].forEach(([x, n]) => { const q = k.laje(t, redondo(.5, .2, .1), .1, k.plastico(botao, .4, .03), x, 0, -2.02, null, .03); q.rotation.y = .06; sai(k.letreiro(t, n, .11, letra, x, .008, -1.76, { peso: 700, espaco: 1 })); });
  sai(k.letreiro(t, "SNK", .2, letra, -3.36, .008, -2.02, { peso: 900, espaco: 2 })); sai(k.letreiro(t, "NEO GEO", .36, ouro, .1, .008, 1.5, { peso: 700, espaco: 4 })); sai(k.letreiro(t, nova ? "CONTROLE USB" : "MAX 330 MEGA", .13, letra, .1, .008, 1.86, { peso: 700, espaco: 2 })); if (!nova) sai(k.letreiro(t, "PRO-GEAR SPEC", .11, letra, .1, .008, 2.06, { peso: 600, espaco: 2 }));
  k.tubo(g, .17, .5, k.plastico("#111113", .5), 0, .5, -2.5).rotation.x = -Math.PI / 2; k.encostar(g, 8, 5.4, 0, 0);
}

// Vista de cima do controle do Neo Geo CD. t encolhe por igual
const osso = (t = 1) => { const v = (...n) => n.map((q) => q * t); return curvas(v(-.5, -1.06), v(-.05, -.98, .3, -.95, .8, -.98), v(1.72, -1.02, 2.26, -.52, 2.22, .16), v(2.16, .94, 1.7, 1.28, 1.18, 1.22), v(.7, 1.15, .42, .86, 0, .84), v(-.42, .82, -.72, 1.02, -1.14, 1.06), v(-1.82, 1.1, -2.26, .6, -2.26, 0), v(-2.24, -.74, -1.72, -1.2, -1.1, -1.18), v(-.88, -1.18, -.7, -1.1, -.5, -1.06)); };
/** Controle do Neo Geo CD e do Mini, com os quatro botões em losango. */
export function osso4(k, g, { corpo = "#1d1e21", cor = ["#e23a30", "#f2c230", "#3aa855", "#2f7fe0"], letra = "#e9e6de", direcional = "#121214", nome = "NEO GEO" } = {}) {
  const m = k.plastico(corpo, .42, .1), T = .74, vao = k.plastico("#0c0c0e", .5, .03), seta = k.liso(letra, .5), sai = (q) => { q.castShadow = false; return q; }; k.laje(g, osso(.95), .42, m, 0, 0, 0, null, .15, 5); k.laje(g, osso(.985), .04, vao, 0, .36, 0, null, 0); k.laje(g, osso(), .36, m, 0, .38, 0, null, .15, 6);
  // O direcional é uma alavanca baixinha, que estala para oito lados
  const X = -1.12, Z = -.04; sai(k.laje(g, comFuros(circulo(.92, X, Z), circulo(.89, X, Z)), .008, vao, 0, T - .002, 0, null, 0)); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? .76 : .78, e = i % 2 ? .05 : .075, s = new Shape(); s.moveTo(e, 0); s.lineTo(-e * .6, e * .95); s.lineTo(-e * .6, -e * .95); s.closePath(); const q = sai(k.laje(g, s, .006, seta, X + Math.cos(a) * r, T, Z + Math.sin(a) * r, null, 0)); q.rotation.y = -a; }
  volta(k, g, [[.64, 0], [.62, .05], [.5, .02], [0, 0]], vao, X, T - .006, Z); k.tubo(g, .3, .2, k.plastico(direcional, .4, .04), X, T - .02, Z, null, .34, .03); volta(k, g, [[.34, .14], [.44, .2], [.45, .29], [.38, .33], [.2, .29], [0, .28]], k.plastico(direcional, .36, .06), X, T - .02, Z);
  [[.74, -.02], [1.03, .54], [1.3, -.34], [1.61, .22]].forEach(([x, z], i) => { k.tubo(g, .265, .012, vao, x, T - .004, z); volta(k, g, [[.225, 0], [.225, .1], [.19, .145], [.08, .165], [0, .17]], k.plastico(cor[i], .26, .01), x, T, z); sai(k.letreiro(g, "ABCD"[i], .15, letra, x + [-.27, -.3, .31, .27][i], T + .006, z + [.24, .16, .1, .25][i], { peso: 800 })); });
  [[.02, -.06, "SELECT"], [.02, .42, "START"]].forEach(([x, z, n]) => { const q = k.laje(g, redondo(.36, .15, .07), .07, k.plastico("#8a8e96", .36), x, T, z, null, .025); q.rotation.y = .5; sai(k.letreiro(g, n, .09, letra, x - .02, T + .006, z - .19, { peso: 700 })); }); sai(k.letreiro(g, nome, .15, letra, .04, T + .006, -.58, { peso: 700, espaco: 1 }));
  k.tubo(g, .13, .46, k.plastico("#111113", .5), 0, .46, -.92).rotation.x = -Math.PI / 2; k.encostar(g, 4.7, 2.7, 0, 0);
}
/** O mesmo controle, puxado para trás até encostar no fio que já está na mesa. */
export const osso4NaMesa = (k, g, opcoes) => osso4(k, k.grupo(g, 0, 0, -1.14), opcoes);
