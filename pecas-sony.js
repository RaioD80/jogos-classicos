// Botões que se repetem nos portáteis da Sony: as quatro setas, o disquinho do PSP e o triângulo, o círculo, o xis e o quadrado.
import { Shape } from "./pecas.js";
import { simbolo } from "./controles-modernos.js";

export const LADOS = [["t", 0, -1], ["o", 1, 0], ["x", 0, 1], ["q", -1, 0]];
/** Direcional de quatro setas separadas. t: tamanho, com 1 no PSP. braco: contorno de uma seta, a de cima, da ponta para o meio. */
export const setas = ({ laje, plastico }, pai, X, Z, Y, t, m, letra, peca, braco = [[-.16, .55], [.16, .55], [.17, .3], [0, .1], [-.17, .3]]) => [0, 1, 2, 3].forEach((i) => { const c = Math.cos(i * Math.PI / 2) * t, n = Math.sin(i * Math.PI / 2) * t, b = braco[0][1], desenho = (pontos) => { const s = new Shape(); pontos.forEach(([a, b], j) => s[j ? "lineTo" : "moveTo"](X + a * c - b * n, -Z + a * n + b * c)); s.closePath(); return s; }; laje(pai, desenho(braco), .1, m, 0, Y - .02, 0, peca, .035 * t, 4); laje(pai, desenho([[-.06, b - .17], [.06, b - .17], [0, b - .08]]), .006, plastico(letra, .5), 0, Y + .08, 0, peca, 0); });
/** O disquinho que desliza, com a textura de bolinhas. */
export const disquinho = ({ tubo, repetir, plastico, gTubo }, pai, X, Z, Y, t, cor, ponto, peca) => { tubo(pai, .31 * t, .1, plastico(cor, .55), X, Y - .02, Z, peca, .29 * t, .04 * t); repetir(pai, gTubo(.022 * t, .012), plastico(ponto, .5), [[0, 0], ...[[.09, 6], [.18, 12], [.255, 17]].flatMap(([r, n]) => Array.from({ length: n }, (_, i) => [r * t, i / n * 6.283]))].map(([r, a]) => [X + Math.cos(a) * r, Y + .078, Z + Math.sin(a) * r]), peca); };
/** Triângulo, círculo, xis e quadrado. */
export const acoes = (k, pai, X, Z, Y, passo, r, m, letra, peca) => LADOS.forEach(([f, a, b]) => { const x = X + a * passo, z = Z + b * passo, antes = pai.children.length; k.tubo(pai, r, .12, m, x, Y - .02, z, peca, r, r * .22); simbolo(k, pai, f, k.plastico(letra, .5), x, Y + .101, z, r * .44); pai.children.slice(antes).forEach((q) => { q.userData.peca = peca; }); });
