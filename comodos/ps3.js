import { Shape, circulo, comFuros, curvas } from "../pecas.js";
import { pintura, tabuas, impressao, escrever, modernos } from "../moveis-modernos.js";
import * as CONTROLES from "../controles.js";

// Violão pequeno encostado na parede.
function violao(k, pai, x, z, giro) {
  const g = k.grupo(pai, x, 0, z, giro); g.rotation.x = -.17; const lado = k.plastico("#6b3a1e", .3, .03), madeira = k.mapa(k.veio, .24), escuro = k.plastico("#2a1710", .4), osso = k.plastico("#efe6d0", .4);
  const forma = () => curvas([0, 0], [3.4, 0, 4.6, 1.5, 4.5, 3.6], [4.4, 5.4, 2.7, 5.8, 2.7, 7], [2.7, 8, 3.5, 8.4, 3.4, 9.8], [3.3, 11.4, 1.7, 12, 0, 12], [-1.7, 12, -3.3, 11.4, -3.4, 9.8], [-3.5, 8.4, -2.7, 8, -2.7, 7], [-2.7, 5.8, -4.4, 5.4, -4.5, 3.6], [-4.6, 1.5, -3.4, 0, 0, 0]);
  const dePe = (f, h, m, zz, q) => { const c = k.laje(g, f, h, m, 0, 0, zz, null, q); c.rotation.x = Math.PI / 2; return c; };
  dePe(forma(), 2, lado, 0, .1); const t = dePe(comFuros(forma(), circulo(1.15, 0, -7.6)), .08, madeira, 2, .02); t.scale.set(.985, .985, 1); dePe(circulo(1.15, 0, -7.6), .02, k.liso("#120a06", .9), 1.995, 0); dePe(comFuros(circulo(1.42, 0, -7.6), circulo(1.17, 0, -7.6)), .03, escuro, 2.07, .005);
  k.caixa(g, 3, .55, .24, escuro, 0, 2.9, 2.18, null, .08); k.caixa(g, 1.9, .14, .1, osso, 0, 3.3, 2.32, null, .03); k.caixa(g, 1.25, 12.4, .5, lado, 0, 8.9, 1.75, null, .1); k.caixa(g, 1.2, 12.2, .12, escuro, 0, 8.9, 2.28, null, .03); k.repetir(g, k.gCaixa(1.18, .06, .05, .01), k.metal("#d9dde2", .2), Array.from({ length: 11 }, (_, i) => [0, 20.6 - i * (1.35 - i * .055), 2.4]));
  const cab = k.grupo(g, 0, 21.2, 1.9); cab.rotation.x = -.2; k.caixa(cab, 1.8, 3.4, .5, lado, 0, 0, 0, null, .14); k.repetir(cab, k.gTubo(.2, .7, .2, .06), osso, [-1, 1].flatMap((l) => [.6, 1.6, 2.6].map((y) => [l * 1.05, y, .1, 0, 0, Math.PI / 2]))); k.caixa(g, 1.2, .14, .2, osso, 0, 21.15, 2.36, null, .03);
  [-.42, -.25, -.08, .08, .25, .42].forEach((a) => k.cabo(g, [[a * 1.6, 3.42, 2.42], [a * 1.2, 12, 2.5], [a, 21.2, 2.5]], .018, k.metal("#e9ecef", .2)));
}
// Girafinha de madeira, com as manchas pintadas.
function girafa(k, pai, x, z, giro, t = 1) {
  const g = k.grupo(pai, x, 0, z, giro, t), m = k.plastico("#e0a850", .5, .05), e = k.plastico("#8a4f26", .5, .04); [[-1, -.42], [-1, .42], [1, -.42], [1, .42]].forEach(([a, b]) => { k.caixa(g, .42, 3, .42, m, a, 0, b, null, .14); k.caixa(g, .46, .4, .46, e, a, 0, b, null, .1); });
  k.caixa(g, 2.9, 1.6, 1.4, m, 0, 2.7, 0, null, .4); const p = k.grupo(g, 1.1, 3.6, 0); p.rotation.z = -.24; k.caixa(p, .74, 4.6, .74, m, 0, 0, 0, null, .26); [[.7], [1.8], [2.9]].forEach(([y]) => k.caixa(p, .5, .6, .8, e, .1, y, 0, null, .16)); const h = k.grupo(p, .3, 4.3, 0); h.rotation.z = .24; k.caixa(h, 1.7, .9, .86, m, .45, 0, 0, null, .3); k.caixa(h, .5, .56, .9, e, 1.15, .1, 0, null, .2); [-.24, .24].forEach((b) => { k.tubo(h, .1, .5, m, -.1, .8, b); k.tubo(h, .14, .16, e, -.1, 1.25, b, null, .14, .05); k.tubo(h, .09, .06, k.liso("#1a120c", .2), .5, .5, b * 1.75).rotation.x = Math.PI / 2; });
  [[-.8, 3.4, .7], [.2, 3.2, .72], [.8, 3.7, .7], [-.3, 3.9, .7], [-1, 2.95, .69]].forEach(([a, b, c]) => { [-1, 1].forEach((l) => k.caixa(g, .55, .44, .06, e, a, b, l * c, null, .02)); }); k.caixa(g, .12, 1.3, .12, e, -1.55, 2.3, 0, null, .05); k.encostar(pai, 3.4 * t, 1.8 * t, x, z, giro);
}
const folha = (fundo, tinta, tipo) => impressao(360, 460, (g, w, h) => {
  g.fillStyle = fundo; g.fillRect(0, 0, w, h); g.strokeStyle = g.fillStyle = tinta; g.lineWidth = 7; g.beginPath(); g.moveTo(w / 2, h - 60); g.quadraticCurveTo(w / 2 + 14, h / 2, w / 2, 70); g.stroke();
  for (let i = 0; i < 9; i++) [-1, 1].forEach((l) => { const y = h - 100 - i * 36, t = tipo ? 78 - i * 5 : 104 - Math.abs(i - 3) * 13; g.save(); g.translate(w / 2 + 4, y); g.rotate(l * (tipo ? .9 : 1.12)); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(tipo ? 26 : 15, -t * .5, 0, -t); g.quadraticCurveTo(tipo ? -26 : -15, -t * .5, 0, 0); g.fill(); g.restore(); });
});

// Sala de casa em 2013, de manhã: plantas por toda parte, violão, aparador de madeira e TV fina.
export default function salaVerde(kit, tela) {
  const k = modernos(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k, T = [2.4, -9.6];
  k.veio = tabuas({ cores: ["#d9984e", "#e0a45c", "#d28f46"], escuro: "#a96a2c", claro: "#f0bf80", n: 1, semente: 5, fresta: 0 });
  k.parede(c, pintura("#8fa88a", 23)); k.caixa(c, 150, 1, .5, plastico("#7a9276", .6), 0, 24.6, -22.9);
  k.mesa(c, tabuas({ cores: ["#b98352", "#c18c5a", "#b07a4a", "#c79562"], escuro: "#8a5a32", claro: "#dcb384", n: 3, semente: 71, fresta: .35 }), { baixo: "#a87446", rough: .44, puxador: "#2b2b2e" });
  // Janela com o jardim, à direita
  k.janela(c, 15, 18, 19, 3.6, -22.8, impressao(700, 840, (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#bfe6ee"); d.addColorStop(.55, "#fff3c9"); d.addColorStop(1, "#cfe3a0"); g.fillStyle = d; g.fillRect(0, 0, w, h); let s = 9; const a = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    ["#a9cf8a", "#86b86a", "#5f9a50"].forEach((c2, j) => { g.fillStyle = c2; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(a() * w, h * (.62 + j * .13) + a() * 60, 46 + a() * 40, 0, 7); g.fill(); } }); g.fillStyle = "#7a5a3a"; g.fillRect(500, 200, 34, 520); for (let i = 0; i < 46; i++) { g.fillStyle = ["#6fae58", "#8cc46c", "#4f9148"][i % 3]; g.beginPath(); g.arc(400 + a() * 260, 80 + a() * 260, 30 + a() * 34, 0, 7); g.fill(); }
  }), { cor: "#f4efe2", forca: 1.1 });
  k.cortina(c, 5.4, 25, 28.4, -1, -21.4, plastico("#efe6d0", .9, .1), { pregas: 5 }); k.cortina(c, 3.4, 25, 10.2, -1, -21.4, plastico("#efe6d0", .9, .1), { pregas: 3 });
  // Quadros de folhas e violão, à esquerda
  const mold = plastico("#5a3a22", .4); k.quadro(c, 5.4, 7, folha("#f2ead6", "#4a7a4e", 0), -8.6, 18.4, -22.7, { moldura: mold }); k.quadro(c, 5.4, 7, folha("#e9dcc0", "#b5673a", 1), -15.6, 17.2, -22.7, { moldura: mold }); violao(k, c, -14.2, -18.2, .2);
  const t = k.tvFina(c, tela, { x: T[0], z: T[1], giro: -.05, w: 22.6, borda: .5, queixo: .9, d: 1.1, cor: "#0d0d10", pe: "pes", y: 2.1, canto: .22 });
  k.caixa(t.g, 1.6, .12, .05, prata(k), 0, t.base + .38, .01, null, .02); k.caixa(t.g, .2, .2, .06, luz("#ff3b26", .4), 10.6, t.base + .34, .01, null, .06);
  k.costela(c, 15.8, -10.6, "#d9cdb4", { t: 1.06, semente: 4 }); k.espada(c, -9.4, -12.4, "#b5673a", { t: .74, alto: 6, semente: 8 });
  k.capas(c, -8.9, -6.6, .42, [["#2a4a34", "A ÚLTIMA ESTRADA"], ["#8a2f24", "TESOURO PERDIDO"], ["#2c3a5e", "CIDADE DE VIDRO"], ["#c9892c", "DESERTO", -.14]], { cor: "#3d86c9", tarja: "#e9ebee", alto: 6.3 });
  girafa(k, c, 12.4, .8, -.5, 1); k.caneca(c, -10.4, 4.6, .6, "#3f6a52", "#3a2010"); k.livros(c, 13.2, 6.2, -.3, [["#6b4a2e", 6.6, .9, "PLANTAS DE CASA", 0, "#f0e0bd"], ["#4a6a52", 5.8, .8, "TRILHAS", .16, "#f0e0bd"]]);
  k.controle(c, CONTROLES.ps, 5.6, 8.4, -.2, .8, [0, 0], { cor: "#1f1f24", escuro: "#34343c", alavancas: true, semFio: true });
  return {
    fundo: "#6f8a72", ceu: ["#fff6dc", "#8a8a62", 1.02], sol: { cor: "#ffe6b0", forca: 3.3, de: [15, 15, 6], suave: 2.4 },
    pontos: [["#ffe9b8", 260, 18, 15, -13, 40], ["#bfe3c8", 150, -15, 15, 4, 44]],
    reflexo: { parede: "#a9c0a2", mesa: "#c79562", teto: "#fffbea", lado: "#fff0c4", outro: "#cfe6d4", forca: .5 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [T[0] - .4, 9, -6], brilho: 130 },
    cabo: { cor: "#17171a", plugue: "#17171a", raio: .15, caminho: [[-4.6, .17, -7.6], [-4.2, .17, -10.4], [-2, .6, -13], [-1, 3.4, -12.4]] },
  };
}
const prata = (k) => k.prateado("#c9ccd1", .3);
