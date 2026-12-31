import { MeshStandardMaterial, TorusGeometry, LatheGeometry, SphereGeometry, Vector2, DoubleSide } from "../lib/three.js";
import { Shape } from "../pecas.js";
import { tabuas, impressao, escrever, liso2, modernos } from "../moveis-modernos.js";
import * as CONTROLES from "../controles-modernos.js";

// Papel de parede verde-água com folhinhas.
const folhinhas = () => liso2(768, 768, (g, w) => {
  g.fillStyle = "#9fcdb8"; g.fillRect(0, 0, w, w);
  const folha = (x, y, r, giro, cor) => { g.save(); g.translate(x, y); g.rotate(giro); g.fillStyle = cor; g.beginPath(); g.moveTo(0, r); g.bezierCurveTo(-r * 1.1, r * .3, -r * .7, -r * .8, 0, -r); g.bezierCurveTo(r * .7, -r * .8, r * 1.1, r * .3, 0, r); g.fill(); g.strokeStyle = "#9fcdb8"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, r * 1.2); g.lineTo(0, -r * .5); g.stroke(); g.restore(); };
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) folha(96 + i * 192, 96 + j * 192, 34, (i + j) % 2 ? .6 : -.6, (i * 3 + j) % 3 ? "#aad7c3" : "#b8e0cd");
});
// Borboletas em um quadro, como as de coleção.
const borboletas = () => impressao(600, 760, (g, w, h) => {
  g.fillStyle = "#fbf4e4"; g.fillRect(0, 0, w, h);
  const borboleta = (x, y, t, c1, c2, c3) => { g.save(); g.translate(x, y); g.scale(t, t); [-1, 1].forEach((l) => { g.save(); g.scale(l, 1); g.fillStyle = c3; g.beginPath(); g.moveTo(4, 0); g.bezierCurveTo(30, -90, 130, -110, 128, -40); g.bezierCurveTo(126, 0, 60, 8, 4, 4); g.moveTo(4, 0); g.bezierCurveTo(60, 0, 104, 40, 80, 78); g.bezierCurveTo(54, 104, 16, 60, 4, 10); g.fill(); g.fillStyle = c1; g.beginPath(); g.moveTo(10, -4); g.bezierCurveTo(36, -74, 112, -90, 112, -42); g.bezierCurveTo(108, -10, 56, -2, 10, -4); g.moveTo(12, 6); g.bezierCurveTo(54, 6, 86, 38, 70, 66); g.bezierCurveTo(50, 84, 22, 50, 12, 12); g.fill(); g.fillStyle = c2; g.beginPath(); g.arc(84, -48, 13, 0, 7); g.arc(54, 42, 10, 0, 7); g.fill(); g.restore(); }); g.fillStyle = "#3a2a22"; g.beginPath(); g.ellipse(0, 2, 6, 34, 0, 0, 7); g.fill(); g.strokeStyle = "#3a2a22"; g.lineWidth = 3; [-1, 1].forEach((l) => { g.beginPath(); g.moveTo(0, -30); g.quadraticCurveTo(l * 10, -58, l * 26, -66); g.stroke(); }); g.restore(); };
  borboleta(300, 200, 1.6, "#3f8fe0", "#bfe6ff", "#1f3f7a"); borboleta(180, 440, .95, "#f3a03a", "#fff0c0", "#7a3a1c"); borboleta(430, 460, .95, "#f07aa0", "#ffe0ea", "#8a2f52"); borboleta(300, 630, .8, "#f3d84a", "#fffbe0", "#8a6a1c");
});
// Barraquinha de pano com uma luz dentro.
function barraca(k, pai, x, z, giro) {
  const g = k.grupo(pai, x, 0, z, giro), pano = new MeshStandardMaterial({ color: "#f5e3b8", roughness: .9, emissive: "#ffb85a", emissiveIntensity: .42, side: DoubleSide }), lista = k.plastico("#5fa876", .85, .3), pau = k.plastico("#a5714a", .6), s = new Shape(); [[-3, 0], [0, 5.4], [3, 0], [1.5, 0], [0, 3.7], [-1.5, 0]].forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b)));
  k.laje(g, s, .08, pano, 0, 0, 2.2, null, .02).rotation.x = Math.PI / 2;
  [-1, 1].forEach((l) => { const c = k.caixa(g, .1, 6.18, 4.6, pano, l * 1.5, -.38, 0, null, .03); c.rotation.z = l * .507; c.position.set(l * 3, 0, 0); [-1.5, 0, 1.5].forEach((b) => { const r = k.caixa(g, .12, 6.2, .5, lista, l * 3.02, 0, b, null, .03); r.rotation.z = l * .507; }); });
  k.caixa(g, 5.6, .08, 4.2, k.plastico("#e0866a", .9, .4), 0, .02, 0, null, .03); k.tubo(g, .1, 5.2, pau, 0, 5.38, 2.6).rotation.x = -Math.PI / 2; const b = new Shape(); b.moveTo(0, 0); b.lineTo(1.5, .4); b.lineTo(0, .9); k.laje(g, b, .05, k.plastico("#f3b63f", .8), .1, 5.6, 2.4, null, .01).rotation.x = Math.PI / 2; k.tubo(g, .07, 1.3, pau, 0, 5.3, 2.42);
  const luz = k.por(g, new SphereGeometry(.5, 20, 14), k.luz("#ffd58a", 2.4), 0, 1.1, 0); luz.castShadow = false; k.encostar(pai, 6.4, 5, x, z, giro);
}
// Saquinho de moedas, amarrado com corda.
function saquinho(k, pai, x, z) {
  const g = k.grupo(pai, x, 0, z, -.3, .72), pano = k.plastico("#c9a06a", .9, .45), ouro = k.metal("#f0c04a", .24); k.torno(g, [[0, 0], [1.5, .05], [2.05, .7], [2.1, 1.7], [1.6, 2.7], [.72, 3.3], [.62, 3.5], [.8, 3.75], [1.15, 4.3], [.95, 4.25], [.5, 3.7], [0, 3.5]], pano); const c = k.por(g, new TorusGeometry(.7, .13, 10, 40), k.plastico("#8a5a38", .8, .3), 0, 3.42, 0); c.rotation.x = Math.PI / 2;
  k.cabo(g, [[.3, 3.42, .68], [.5, 2.9, 1.3], [.4, 2.3, 1.9]], .09, k.plastico("#8a5a38", .8, .3)); k.cabo(g, [[.1, 3.42, .7], [-.2, 2.9, 1.4], [-.1, 2.5, 1.9]], .09, k.plastico("#8a5a38", .8, .3)); [[-1.7, 0, 2], [-2.4, 0, 1.2], [-2, .22, 1.6, .5], [2.2, 0, 1.9]].forEach(([a, b, d, i = 0]) => { const m = k.tubo(g, .72, .2, ouro, a, b, d, null, .72, .06); m.rotation.y = i; k.tubo(g, .5, .02, k.metal("#d89a2a", .3), a, b + .2, d, null, .5, .005); }); k.encostar(pai, 3.4, 3.2, x, z);
}

// Quarto claro e cheio de plantas em 2020: papel de parede de folhas, luzinhas e lembranças da ilha.
export default function quartoClaro(kit, tela) {
  const k = modernos(kit), c = k.camada(0, 0), { plastico, liso } = k, T = [2.6, -9.6], madeira = "#c9975f";
  k.parede(c, folhinhas(), { u: 15, v: 15, rough: .95 });
  k.mesa(c, tabuas({ cores: ["#d9b283", "#e1bd90", "#d0a775", "#e6c69c"], escuro: "#9a7142", claro: "#f3ddb8", n: 3, semente: 23, fresta: .35 }), { baixo: "#f1e8d8", rough: .46, puxador: "#c9975f" });
  k.janela(c, 14, 15.5, -13.4, 6.6, -22.8, impressao(700, 780, (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#7cc8ee"); d.addColorStop(1, "#e2f4f2"); g.fillStyle = d; g.fillRect(0, 0, w, h); g.fillStyle = "#ffffff"; [[120, 150, 60], [190, 130, 74], [270, 156, 56], [520, 250, 48], [590, 236, 60]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, r * .6, 0, 0, 7); g.fill(); }); g.fillStyle = "#8fcf78"; g.beginPath(); g.ellipse(200, 800, 460, 210, 0, 0, 7); g.fill(); g.fillStyle = "#74bd62"; g.beginPath(); g.ellipse(620, 820, 380, 190, 0, 0, 7); g.fill();
    g.fillStyle = "#7d5033"; g.beginPath(); g.moveTo(410, 700); g.quadraticCurveTo(440, 560, 420, 430); g.lineTo(470, 430); g.quadraticCurveTo(480, 560, 500, 700); g.fill(); let s = 4; const a = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; [["#d9709c", 0], ["#f590ba", -14], ["#ffb9d3", -34], ["#ffd9e6", -52]].forEach(([cor, sobe], n) => { g.fillStyle = cor; for (let i = 0; i < 46 - n * 8; i++) { const v = a() * 6.28, r = Math.sqrt(a()); g.beginPath(); g.arc(445 + Math.cos(v) * r * (210 - n * 16), 350 + sobe + Math.sin(v) * r * (140 - n * 20), 24 + a() * 22, 0, 7); g.fill(); } });
  }), { cor: "#fdf9f0", forca: .92 });
  k.cortina(c, 5.4, 25, -22.4, 0, -21.4, new MeshStandardMaterial({ color: "#f6d98a", roughness: .9, side: DoubleSide }), { pregas: 3, fundo: .6 });
  k.quadro(c, 6.4, 8, borboletas(), 20.4, 13.4, -22.7, { moldura: plastico(madeira, .5, .08), giro: -.02 });
  k.lampadas(c, [[-27, 20, -21.8], [-15, 18, -21.4], [-4, 19.6, -21.6], [6, 17.9, -21.4], [15, 19.7, -21.6], [26, 18.6, -21.6]], 24, ["#ffe2a0"], { r: .34, forca: 1.5, fio: "#f3ead6" });
  const t = k.tvFina(c, tela, { x: T[0], z: T[1], giro: -.045, w: 21.8, borda: .55, queixo: .8, d: 1.1, cor: madeira, aspero: .5, corpo: "#efe7d8", corPe: madeira, pe: "pes", y: 1.7, canto: .18 }); k.caixa(t.g, .28, .1, .04, k.luz("#ffffff", .8), 0, t.base + .3, .01, null, .02);
  // Rede de borboleta encostada na janela
  const r = k.grupo(c, -18.6, .1, -15.5); r.rotation.set(-.3, 0, -.2); k.tubo(r, .2, 12, plastico("#c9975f", .5, .08), 0, 0, 0); const aro = k.por(r, new TorusGeometry(2.1, .14, 10, 50), plastico("#e0564a", .4), 0, 14, 0); aro.rotation.x = .1; const rede = k.por(r, new LatheGeometry([[2.1, 0], [2, -1.4], [1.6, -3], [.9, -4.2], [0, -4.6]].map((q) => new Vector2(...q)), 40), new MeshStandardMaterial({ color: "#ffffff", roughness: .9, transparent: true, opacity: .5, side: DoubleSide, map: impressao(512, 512, (g) => { g.strokeStyle = "#ffffff"; g.lineWidth = 5; for (let i = -16; i < 34; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 512, 512); g.moveTo(i * 32, 0); g.lineTo(i * 32 - 512, 512); g.stroke(); } }) }), 0, 14, .1); rede.rotation.x = Math.PI / 2 - .4; rede.castShadow = false;
  k.espada(c, -14.6, -11.8, "#fbf4e6", { t: .92, n: 12, alto: 7.4 }); k.costela(c, 17.8, -14.2, "#f0a48a", { t: 1.02, n: 10, semente: 6 }); barraca(k, c, 15, -2.4, .42); saquinho(k, c, 10.4, -5.2);
  k.caneca(c, -11.6, 3.6, .6, "#f3a9bd", "#8a4a24"); k.celularNovo(c, -13.2, 8, .3, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#f6ecd0"); d.addColorStop(1, "#cfe8c8"); g.fillStyle = d; g.fillRect(0, 0, w, h); ["#f07a6a", "#6ac0e0", "#f3c04a", "#8acf7a", "#c79ae8", "#f59ac0", "#5fb0a0", "#f3a05a", "#8a9ae8"].forEach((cor, i) => { g.fillStyle = cor; g.beginPath(); g.roundRect(26 + (i % 3) * 88, 140 + Math.floor(i / 3) * 100, 72, 72, 24); g.fill(); g.fillStyle = "#ffffffcc"; g.beginPath(); g.arc(62 + (i % 3) * 88, 176 + Math.floor(i / 3) * 100, 16, 0, 7); g.fill(); }); escrever(g, "10:24", w / 2, 80, 220, 64, "#6b5136"); }, { cor: "#f4f1ea" });
  k.capas(c, -9.6, -10.6, .34, [["#3f9a5a", "ILHA FELIZ"], ["#e0463a", "PULO DUPLO"], ["#2f7fc0", "REINO SELVAGEM"], ["#f0a03a", "COZINHA MALUCA"], ["#8a5ac0", "MANSAO", -.12]], { cor: "#d8362c", tarja: "#fff6ee", alto: 6, fundo: 3.8 });
  k.controle(c, CONTROLES.pro, 7.6, 7.5, -.22, .82, [0, 0]);
  return {
    fundo: "#8fc2ac", ceu: ["#f2fbff", "#c9a878", .6], sol: { cor: "#fff0d6", forca: 2.1, de: [-10, 17, 9], suave: 4 },
    pontos: [["#ffb85a", 60, 15, 1.6, -2.4, 14], ["#ffe2a0", 120, 4, 19, -16, 34], ["#fff6e4", 90, -14, 13, -14, 30]],
    reflexo: { parede: "#a9d6c2", mesa: "#d9b283", teto: "#ffffff", lado: "#dff4ff", outro: "#ffe6b8", forca: .42 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [T[0] - .4, 9, -6], brilho: 90 },
    cabo: { cor: "#1d1d20", plugue: "#1d1d20", raio: .13, caminho: [[-3.4, .15, -6.6], [-2.6, .15, -9.8], [-.8, .4, -13], [1.6, 3.4, -12.6]] },
  };
}
