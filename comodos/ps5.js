import { IcosahedronGeometry, MeshStandardMaterial, CylinderGeometry, DoubleSide } from "../lib/three.js";
import { Shape, sorteio } from "../pecas.js";
import { pintura, tabuas, impressao, escrever, liso2, modernos } from "../moveis-modernos.js";
import * as CONTROLES from "../controles-modernos.js";

// Mármore preto com veios dourados.
const marmore = () => { const m = liso2(1400, 1400, (g, w, h) => {
  const a = sorteio(77); g.fillStyle = "#1b1c21"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { const x = a() * w, y = a() * h, r = 120 + a() * 260, d = g.createRadialGradient(x, y, 0, x, y, r); d.addColorStop(0, i % 2 ? "#2a2c3455" : "#0f101455"); d.addColorStop(1, "#1b1c2100"); g.fillStyle = d; g.fillRect(x - r, y - r, r * 2, r * 2); }
  const veio = (x, y, dir, n, larg, cor, ramo) => { const giro = (a() - .5) * .05; for (let i = 0; i < n; i++) { const nx = x + Math.cos(dir) * 13, ny = y + Math.sin(dir) * 13; g.strokeStyle = cor; g.lineWidth = Math.max(.6, larg * Math.sin((i + 1) / n * 3.1) * (.55 + a() * .9)); g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); x = nx; y = ny; dir += (a() - .5) * .46 + giro; if (ramo && a() > .955) veio(x, y, dir + (a() > .5 ? .55 : -.55), 14 + a() * 22, larg * .5, cor, false); } };
  for (let i = 0; i < 14; i++) veio(a() * w, a() * h, a() * 6.28, 50 + a() * 60, 3, "#4d505caa", true);
  for (let i = 0; i < 8; i++) veio(a() * w, a() * h, .5 + (a() - .5) * .8, 70 + a() * 60, 4.2, i % 3 ? "#b98d3ecc" : "#e2bd6cd9", true);
}); m.offset.set(.5, .3); return m; }; // a emenda da estampa fica fora da vista
// Gravura da árvore dourada, no quadro da parede.
const gravura = () => impressao(520, 760, (g, w, h) => {
  g.fillStyle = "#14161b"; g.fillRect(0, 0, w, h); const a = sorteio(9), d = g.createRadialGradient(w / 2, 270, 20, w / 2, 270, 330); d.addColorStop(0, "#f7cf62aa"); d.addColorStop(1, "#f7cf6200"); g.fillStyle = d; g.fillRect(0, 0, w, h);
  g.strokeStyle = "#e9bd55"; const ramo = (x, y, dir, l, e) => { if (e < 1) return; const nx = x + Math.cos(dir) * l, ny = y + Math.sin(dir) * l; g.lineWidth = e; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); const n = e > 5 ? 3 : 2; for (let i = 0; i < n; i++) ramo(nx, ny, dir + (i - (n - 1) / 2) * .62 + (a() - .5) * .3, l * (.74 + a() * .14), e * .66); }; ramo(w / 2, 600, -Math.PI / 2, 132, 20);
  for (let i = 0; i < 260; i++) { const v = a() * 6.28, r = Math.sqrt(a()); g.fillStyle = ["#fff0b4", "#f2bd45", "#c98f2a"][i % 3]; g.beginPath(); g.ellipse(w / 2 + Math.cos(v) * r * 210, 250 + Math.sin(v) * r * 170, 7 + a() * 6, 4 + a() * 3, v, 0, 7); g.fill(); }
  g.fillStyle = "#e9bd55"; g.beginPath(); g.moveTo(60, 640); g.quadraticCurveTo(w / 2, 560, w - 60, 640); g.quadraticCurveTo(w / 2, 596, 60, 640); g.fill(); g.lineWidth = 6; g.strokeRect(26, 26, w - 52, h - 52); escrever(g, "ERA DOURADA", w / 2, 696, 400, 46, "#e9bd55", 700);
});
// Elmo de cavaleiro em um suporte de madeira.
function elmo(k, pai, x, z, giro, t) {
  const g = k.grupo(pai, x, 0, z, giro, t), aco = k.prateado("#a7b0bb", .3), ouro = k.metal("#e0ad42", .28), pau = k.plastico("#4a3426", .5, .1), vao = k.liso("#050506", .9), pena = k.plastico("#a8323a", .8, .3);
  k.tubo(g, 1.9, .4, pau, 0, 0, 0, null, 2.1, .12); k.tubo(g, .34, 1.4, pau, 0, .4, 0); const h = k.grupo(g, 0, 1.5, 0);
  k.torno(h, [[1.5, 0], [1.72, .08], [1.62, .5], [1.66, 1.4], [1.72, 2.3], [1.6, 3.1], [1.24, 3.8], [.66, 4.22], [0, 4.36]], aco, 0, 0, 0, 56).scale.z = 1.14; k.torno(h, [[1.56, 0], [1.82, .06], [1.78, .34], [1.62, .42]], ouro).scale.z = 1.14;
  const arco = (y, r, de, ate, n) => Array.from({ length: n + 1 }, (_, i) => { const a = de + (ate - de) * i / n; return [Math.sin(a) * r, y, Math.cos(a) * r * 1.14]; });
  k.cabo(h, arco(2.42, 1.7, -1.05, 1.05, 12), .13, vao); k.cabo(h, arco(2.66, 1.7, -1.3, 1.3, 14), .1, ouro); k.cabo(h, arco(2.18, 1.72, -1.3, 1.3, 14), .1, ouro); k.cabo(h, [[0, .3, 1.94], [0, 1.3, 1.96], [0, 2.1, 2.02], [0, 3, 1.92], [0, 3.7, 1.52], [0, 4.2, .86], [0, 4.4, 0], [0, 4.16, -.9]], .14, ouro);
  k.repetir(h, new IcosahedronGeometry(.08, 1), vao, [-1, 1].flatMap((l) => Array.from({ length: 8 }, (_, i) => { const a = l * (.24 + (i % 4) * .17); return [Math.sin(a) * 1.68, .95 + Math.floor(i / 4) * .4, Math.cos(a) * 1.68 * 1.14]; })));
  [[.42, 0], [.34, .5], [.34, -.5]].forEach(([r, d]) => k.cabo(h, [[d * .2, 4.2, -.1], [d * .4, 5.4, -.4], [d * .7, 5.9, -1.6], [d, 5.2, -2.9], [d * 1.2, 3.6, -3.6]], r, pena)); k.encostar(pai, 4.4 * t, 4.4 * t, x, z);
}
// Arvorezinha dourada em um vaso baixo.
function arvorezinha(k, pai, x, z, t) {
  const g = k.grupo(pai, x, 0, z, -.3, t), tronco = k.plastico("#7a5536", .8, .3), a = sorteio(31); k.caixa(g, 4.4, 1.2, 3, k.liso("#15161a", .22), 0, .2, 0, null, .2); [-1, 1].forEach((l) => k.caixa(g, .6, .3, 2.4, k.liso("#15161a", .3), l * 1.6, 0, 0, null, .08)); k.caixa(g, 4, .1, 2.6, k.plastico("#3c4a2c", .95, .6), 0, 1.36, 0, null, .04);
  k.cabo(g, [[-.5, 1.3, 0], [.1, 2.4, .1], [.5, 3.4, 0], [0, 4.6, -.1], [.3, 5.8, 0]], .3, tronco); [[[.4, 3.2, 0], [1.4, 3.9, .3], [2.5, 4.1, .4]], [[.1, 4.4, 0], [-1, 4.9, .2], [-2.1, 4.9, .3]], [[.2, 5.2, 0], [1, 6, -.3], [1.5, 6.6, -.4]]].forEach((d) => k.cabo(g, d, .16, tronco));
  const copas = [[2.5, 4.5, .4, 1.35], [-2.1, 5.4, .3, 1.35], [.2, 6.9, -.1, 1.7], [1.7, 6.2, -.5, 1.1], [-.6, 6, .8, 1.1]]; ["#f2bd45", "#d99a2a", "#ffe28a"].forEach((cor, c) => k.repetir(g, new IcosahedronGeometry(.36, 1), new MeshStandardMaterial({ color: cor, roughness: .5, metalness: .2, emissive: "#ffae2a", emissiveIntensity: .34, flatShading: true }), copas.flatMap(([cx, cy, cz, r]) => Array.from({ length: Math.round(r * 24) }, () => { const v = a() * 6.283, u = a() * 2 - 1, s = Math.sqrt(1 - u * u), q = r * (.72 + a() * .36); return [cx + Math.cos(v) * s * q, cy + u * q * .66, cz + Math.sin(v) * s * q, a() * 6, a() * 3, a() * 3, .7 + a() * .8]; }))));
  k.repetir(g, new IcosahedronGeometry(.2, 0), k.plastico("#e9b040", .6), Array.from({ length: 7 }, () => [(a() - .5) * 8, .1, 1.6 + a() * 2.6, a() * 6, 0, 0, .7 + a() * .6])); k.encostar(pai, 5 * t, 4 * t, x, z);
}

// Sala escura em 2022: mármore, ripas de madeira e luz dourada.
export default function salaDourada(kit, tela) {
  const k = modernos(kit), c = k.camada(0, 0), { plastico, liso, metal } = k, T = [3.6, -10], ripa = plastico("#7a5638", .6, .1);
  k.parede(c, pintura("#454a54", 47)); k.mesa(c, marmore(), { baixo: "#17181c", rough: .3, u: 48, puxador: "#e0ad42" });
  k.caixa(c, 15, 50, .2, plastico("#1c1a1b", .8), 25, 0, -23, null, .04); k.repetir(c, k.gCaixa(.62, 50, .8, .06), ripa, Array.from({ length: 13 }, (_, i) => [18.2 + i * 1.12, 0, -22.6])); k.caixa(c, .16, 50, .16, k.luz("#ffc56a", 1.6), 17.3, 0, -22.7, null, .04); k.clarao(c, 9, 60, 14.6, 10, -22.8, "#ffb04a", .7);
  k.quadro(c, 8.2, 12, gravura(), -14.6, 12.6, -22.7, { moldura: metal("#d9a83f", .3) }); // arandela ao lado do quadro
  [-21.4].forEach((x) => { k.tubo(c, .62, 2.2, metal("#d9a83f", .3), x, 11.6, -21.7, null, .62, .08); k.caixa(c, .5, .5, .9, metal("#d9a83f", .3), x, 12.4, -22.6, null, .06); [[15.4, 1], [9.6, -1]].forEach(([y]) => { k.clarao(c, 5.6, 9, x, y, -22.86, "#ffb65a", .95); }); [13.82, 11.58].forEach((y) => { const d = k.por(c, new CylinderGeometry(.5, .5, .03, 24), k.luz("#ffe2a8", 2.4), x, y, -21.7); d.castShadow = false; }); });
  const t = k.tvFina(c, tela, { x: T[0], z: T[1], giro: -.05, w: 23.4, borda: .22, queixo: .4, d: .8, cor: "#08080a", y: 2, pe: "centro", corPe: "#141417", canto: .12 }); k.clarao(c, 40, 26, T[0], 10.4, -22.5, "#ffb04a", .62); k.caixa(t.g, .2, .08, .04, k.luz("#ffffff", 1), 0, t.base + .16, .01, null, .02);
  k.barraDeSom(c, T[0] + 1, T[1] + 4.4, 15, { giro: -.05, h: 1.1, cor: "#1f2025" });
  k.capas(c, -11.4, -9.4, .42, [["#2a2d34", "TERRAS DO MEIO"], ["#8a2f2a", "SAMURAI"], ["#2f5a86", "ROBOS DO GELO"], ["#c8862f", "ARANHA NOTURNA"], ["#3f6a4a", "RATO E ROBO", -.12]], { cor: "#e6e9ee", tarja: "#2a2d34", alto: 6.4 });
  arvorezinha(k, c, 16.4, -7.4, 1.06); elmo(k, c, -14.8, -3.6, .5, .9); k.vela(c, 13.9, .8, 3, { cor: "#d9a83f" }); k.vela(c, 15.9, 1.8, 1.8, { cor: "#efe6d2", r: .82 });
  k.caneca(c, -11.4, 5, .6, "#23252b", "#3a2014"); k.controle(c, CONTROLES.ps5, 7, 7.4, -.22, .84, [0, 0]);
  return {
    fundo: "#2b2e35", ceu: ["#e6ecf8", "#4a4038", .95], sol: { cor: "#fff3e2", forca: 2.15, de: [9, 15, 12], suave: 4 },
    pontos: [["#ffb04a", 190, 17, 15, -15, 30], ["#ffc987", 130, -14, 15, -14, 26], ["#dfe8ff", 150, -10, 12, 11, 36], ["#ffc06a", 40, 15, 5, 3, 14]],
    reflexo: { parede: "#5a5e68", mesa: "#23242a", teto: "#ffe9c4", lado: "#c9d6f2", outro: "#ffc97a", forca: .5 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [T[0] - .4, 9, -6.4], brilho: 120 },
    cabo: { cor: "#141417", plugue: "#141417", raio: .13, caminho: [[.6, 2.4, -5.4], [1, .2, -7.4], [1.8, .3, -11.6], [2.6, 3.6, -12.4]] },
  };
}
