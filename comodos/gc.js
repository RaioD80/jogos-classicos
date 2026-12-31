import { ShapeGeometry, TorusGeometry, CylinderGeometry, MeshStandardMaterial, DoubleSide } from "../lib/three.js";
import { Shape, redondo, circulo, comFuros, sorteio } from "../pecas.js";
import { tabuas, impressao, escrever, liso2, mobilia } from "../moveis.js";
import * as CONTROLES from "../controles.js";

// Papel de parede antigo, com um ornamento que se repete.
const damasco = () => liso2(512, 512, (g, w) => {
  g.fillStyle = "#27463f"; g.fillRect(0, 0, w, w); g.fillStyle = "#223e38"; [0, 256].forEach((x) => g.fillRect(x - 3, 0, 6, w));
  [[128, 128], [384, 384]].forEach(([x, y]) => [-1, 1].forEach((l) => {
    g.save(); g.translate(x, y); g.scale(l, 1); g.fillStyle = "#386054"; g.beginPath(); g.moveTo(0, -112); g.bezierCurveTo(34, -78, 40, -50, 12, -26); g.bezierCurveTo(52, -48, 92, -36, 96, 4); g.bezierCurveTo(78, -14, 52, -10, 40, 12); g.bezierCurveTo(76, 16, 84, 56, 52, 74); g.bezierCurveTo(56, 46, 36, 32, 14, 38); g.bezierCurveTo(30, 62, 20, 92, 0, 112); g.fill();
    g.fillStyle = "#4b7a69"; g.beginPath(); g.ellipse(0, -62, 9, 30, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(58, -14, 22, 7, .35, 0, 7); g.fill(); g.beginPath(); g.ellipse(50, 42, 6, 18, -.5, 0, 7); g.fill(); g.beginPath(); g.arc(0, 6, 13, 0, 7); g.fill(); g.restore();
  }));
});
// Noite de chuva, com a vila e a torre ao longe.
const chuva = () => impressao(900, 720, (g, w, h) => {
  const a = sorteio(8), ceu = g.createLinearGradient(0, 0, 0, h); [["#0b1626", 0], ["#1c3448", .5], ["#3c5a66", 1]].forEach(([c, p]) => ceu.addColorStop(p, c)); g.fillStyle = ceu; g.fillRect(0, 0, w, h);
  for (let i = 7; i > 0; i--) { g.globalAlpha = .07; g.fillStyle = "#dff0e8"; g.beginPath(); g.arc(640, 190, 60 + i * 16, 0, 7); g.fill(); } g.globalAlpha = 1; g.fillStyle = "#e6eed8"; g.beginPath(); g.arc(640, 190, 62, 0, 7); g.fill(); g.fillStyle = "#1b3040"; [[560, 170, 150, 20], [700, 226, 170, 24], [280, 120, 260, 34], [120, 210, 200, 26]].forEach(([x, y, rx, ry]) => { g.globalAlpha = .75; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }); g.globalAlpha = 1;
  g.fillStyle = "#16303a"; g.beginPath(); g.moveTo(0, 500); g.quadraticCurveTo(220, 400, 460, 490); g.quadraticCurveTo(700, 420, 900, 500); g.lineTo(900, 720); g.lineTo(0, 720); g.fill();
  g.fillStyle = "#0a161d"; g.fillRect(300, 300, 74, 240); g.beginPath(); g.moveTo(286, 304); g.lineTo(337, 200); g.lineTo(388, 304); g.fill(); g.fillStyle = "#ffb84a"; g.fillRect(324, 330, 26, 40); g.fillStyle = "#0a161d"; [[470, 90], [600, 120], [760, 100]].forEach(([x, l]) => { g.fillRect(x, 480, l, 90); g.beginPath(); g.moveTo(x - 14, 484); g.lineTo(x + l / 2, 430); g.lineTo(x + l + 14, 484); g.fill(); }); g.fillStyle = "#ffb84a"; [[496, 506], [630, 510], [672, 510], [790, 504]].forEach(([x, y]) => g.fillRect(x, y, 22, 26)); g.fillStyle = "#0a161d"; g.fillRect(0, 556, w, 170);
  g.strokeStyle = "#07121a"; const galho = (x, y, l, ang, e) => { if (l < 14) return; const x2 = x + Math.cos(ang) * l, y2 = y + Math.sin(ang) * l; g.lineWidth = e; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); galho(x2, y2, l * .74, ang - .35 - a() * .25, e * .66); galho(x2, y2, l * .7, ang + .3 + a() * .3, e * .62); }; galho(120, 720, 170, -1.5, 24); galho(860, 720, 150, -1.68, 20);
  g.strokeStyle = "#a9cfe0"; for (let i = 0; i < 260; i++) { const x = a() * w * 1.1, y = a() * h, l = 18 + a() * 40; g.globalAlpha = .1 + a() * .28; g.lineWidth = 1 + a() * 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x - l * .24, y + l); g.stroke(); } g.globalAlpha = 1;
  for (let i = 0; i < 70; i++) { const x = a() * w, y = a() * h, r = 3 + a() * 5; g.fillStyle = "#cfe6ee66"; g.beginPath(); g.ellipse(x, y, r, r * 1.3, 0, 0, 7); g.fill(); g.fillStyle = "#ffffffaa"; g.beginPath(); g.arc(x - r * .3, y - r * .4, r * .3, 0, 7); g.fill(); }
});
const filme = () => impressao(420, 580, (g, w, h) => {
  g.fillStyle = "#a81f24"; g.fillRect(0, 0, w, h); g.fillStyle = "#c8353a"; for (let i = 0; i < 14; i++) { g.save(); g.translate(w / 2, 250); g.rotate(i * Math.PI / 7); g.beginPath(); g.moveTo(0, 0); g.lineTo(-34, -520); g.lineTo(34, -520); g.fill(); g.restore(); }
  g.fillStyle = "#f6e7c4"; g.beginPath(); g.arc(w / 2, 226, 128, 0, 7); g.fill(); g.fillStyle = "#e4d0a0"; [[170, 190, 22], [250, 262, 30], [232, 168, 14]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
  g.fillStyle = "#120a0c"; g.beginPath(); g.moveTo(0, 400); g.quadraticCurveTo(120, 350, w / 2, 372); g.quadraticCurveTo(320, 350, w, 404); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.fillRect(300, 210, 50, 180); g.beginPath(); g.moveTo(290, 214); g.lineTo(325, 130); g.lineTo(360, 214); g.fill(); g.fillStyle = "#f0a83a"; g.fillRect(316, 236, 18, 28); g.strokeStyle = "#120a0c"; g.lineCap = "round"; [[70, 390, 78, 200, 16], [76, 260, 26, 176, 8], [78, 240, 132, 150, 8], [100, 200, 96, 128, 5], [40, 200, 10, 190, 5]].forEach(([x, y, u, v, e]) => { g.lineWidth = e; g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke(); });
  // Vulto com o machado
  g.fillStyle = "#120a0c"; g.beginPath(); g.arc(206, 262, 22, 0, 7); g.fill(); g.fillRect(176, 238, 60, 10); g.fillRect(188, 214, 36, 28); g.beginPath(); g.moveTo(176, 388); g.lineTo(172, 300); g.quadraticCurveTo(206, 276, 240, 300); g.lineTo(238, 388); g.fill(); g.lineWidth = 15; g.beginPath(); g.moveTo(236, 306); g.lineTo(268, 270); g.stroke(); g.lineWidth = 7; g.beginPath(); g.moveTo(266, 340); g.lineTo(270, 176); g.stroke(); g.beginPath(); g.moveTo(266, 180); g.quadraticCurveTo(306, 168, 308, 214); g.quadraticCurveTo(288, 212, 268, 222); g.fill();
  escrever(g, "NOITE NA", w / 2, 452, 330, 66, "#f6e7c4"); escrever(g, "VILA", w / 2, 522, 330, 92, "#f0a83a");
});

// Erva em um vaso de barro. As folhas saem do meio, dobradas para fora.
function erva(k, pai, x, z, cor, claro, t, giro) {
  const g = k.grupo(pai, x, 0, z, giro, t), barro = k.plastico("#b4623c", .75, .14); k.torno(g, [[0, 0], [1.05, 0], [1.1, .1], [1.42, 1.9], [1.62, 1.9], [1.66, 2.5], [1.5, 2.5], [1.44, 2.1], [0, 2.05]], barro); k.tubo(g, 1.42, .06, k.plastico("#3a2618", .95, .2), 0, 2.04, 0);
  const s = new Shape(); s.moveTo(0, 0); s.bezierCurveTo(.72, .7, .8, 1.9, 0, 3.5); s.bezierCurveTo(-.8, 1.9, -.72, .7, 0, 0); const geo = new ShapeGeometry(s, 14), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i); p.setZ(i, v * v * .13 + Math.abs(u) * .42); } geo.computeVertexNormals();
  const folha = (c) => new MeshStandardMaterial({ color: c, roughness: .5, side: DoubleSide }), a = sorteio(Math.round(x * 7 + 99)), listas = [[], []];
  for (let i = 0; i < 6; i++) listas[i % 2].push([0, 2, 0, i / 6 * 6.283 + a() * .3, -.62 - a() * .14, 0, .92 + a() * .2]); for (let i = 0; i < 5; i++) listas[(i + 1) % 2].push([0, 2.2, 0, i / 5 * 6.283 + .5, -.2 - a() * .12, 0, .8 + a() * .18]);
  listas.forEach((l, i) => l.forEach(([u, v, w, gy, gx, , e]) => { const ramo = k.grupo(g, u, v, w, gy, e), f = k.por(ramo, geo, folha(i ? claro : cor), 0, 0, .1); f.rotation.x = -gx; })); k.encostar(pai, 3 * t, 3 * t, x, z);
}
// Máquina de escrever: é nela que o jogo é salvo.
function maquina(k, pai, x, z, giro, t) {
  const g = k.grupo(pai, x, 0, z, giro, t), preto = k.liso("#16171b", .2), aco = k.metal("#c4c8ce", .25), fosco = k.plastico("#24252a", .5), creme = k.liso("#f2ead6", .3), vao = k.liso("#08080a", .9);
  k.perfil(g, [[4, 0], [4, .7], [1.2, 1.8], [.6, 3], [-3.2, 3.3], [-3.4, 0]], 7.8, preto, 0, .16, 0, null, .22); [[-3.4, 3.4], [3.4, 3.4], [-3.4, -2.8], [3.4, -2.8]].forEach(([a, b]) => k.tubo(g, .42, .2, fosco, a, 0, b));
  // Teclas em quatro fileiras
  const teclas = [], hastes = []; [[3.5, 9, 1.05], [2.76, 10, 1.42], [2.02, 9, 1.79], [1.3, 10, 2.16]].forEach(([b, n, y]) => { for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * .7; teclas.push([u, y + .5, b]); hastes.push([u, y - .3, b]); } }); k.repetir(g, k.gTubo(.09, .85), aco, hastes); k.repetir(g, k.gTubo(.31, .1, .31, .04), aco, teclas); k.repetir(g, k.gTubo(.26, .13, .26, .04), creme, teclas); teclas.forEach(([u, y, b], i) => k.letreiro(g, "ZXCVBNM,.ASDFGHJKLÇQWERTYUIO1234567890"[i % 39], .24, "#2a2320", u, y + .134, b, { peso: 700 })); k.caixa(g, 4, .16, .4, creme, 0, 1.12, 4.3, null, .1);
  // Cesto dos tipos, fitas e carro com o papel
  k.laje(g, comFuros(circulo(1.9, 0, .2), circulo(1.55, 0, .2)), .2, aco, 0, 3.3, 0, null, .05); k.repetir(g, k.gCaixa(.05, .05, 1.3, .01), aco, Array.from({ length: 19 }, (_, i) => { const a = (i - 9) * .15; return [Math.sin(a) * .95, 3.36, .1 + Math.cos(a) * .7, a]; })); [-2.7, 2.7].forEach((u) => { k.tubo(g, .92, .3, fosco, u, 3.35, -.8, null, .92, .08); k.tubo(g, .6, .1, k.plastico("#a5272c", .5), u, 3.62, -.8); k.tubo(g, .2, .2, aco, u, 3.65, -.8); });
  const rolo = k.tubo(g, .62, 8.4, k.borracha("#1d1d21"), 4.2, 4.1, -2.5, null, .62, .05); rolo.rotation.z = Math.PI / 2; k.caixa(g, 8.8, .3, 1.3, preto, 0, 3.3, -2.6, null, .1); [-1, 1].forEach((l) => { const b = k.tubo(g, .66, .5, fosco, l * 4.3, 4.1, -2.5, null, .66, .1); b.rotation.z = -l * Math.PI / 2; k.caixa(g, .2, 1.1, 1.5, aco, l * 4.25, 3.5, -2.5, null, .06); }); const alavanca = k.caixa(g, .16, .16, 2.2, aco, -4.7, 4.5, -1.6, null, .06); alavanca.rotation.y = .5;
  const folha = k.chapa(g, 5.6, 4.6, k.mapa(impressao(560, 460, (c, w, h) => { c.fillStyle = "#f7f1df"; c.fillRect(0, 0, w, h); c.fillStyle = "#3a3230"; c.textAlign = "left"; c.font = "600 34px monospace"; ["CAPITULO 1-1", "", "Chove na vila.", "Os sinos pararam.", "Tem alguem la fora."].forEach((l, i) => c.fillText(l, 50, 70 + i * 62)); }), .9, { side: DoubleSide }), 0, 6.3, -2.86, { rx: -.12, sombra: true }); folha.castShadow = true; k.caixa(g, 6.4, .1, .1, aco, 0, 4.85, -2.1, null, .03); k.letreiro(g, "NOTURNA", .4, "#e0b45a", 0, 2.55, 1.02, { de: "frente", peso: 800, espaco: 4 }).rotation.x = -.44; k.encostar(pai, 9 * t, 8.4 * t, x, z, giro);
}
// Maleta de couro com cantos de metal
function maleta(k, pai, x, z, giro, t) {
  const g = k.grupo(pai, x, 0, z, giro, t), couro = k.plastico("#6a4128", .6, .2), escuro = k.plastico("#4a2b1a", .6, .16), aco = k.metal("#c9a860", .3); k.caixa(g, 10.5, 7, 2.7, couro, 0, 0, 0, null, .34); k.caixa(g, 10.56, .3, 2.76, escuro, 0, 3.3, 0, null, .06); k.caixa(g, 10.56, .1, 2.8, aco, 0, 3.4, 0, null, .02);
  [-1, 1].forEach((l) => { [0, 6].forEach((y) => k.caixa(g, 1.1, 1.05, 2.84, aco, l * 4.76, y - .03 + (y ? .04 : 0), 0, null, .2)); k.caixa(g, 1.1, .9, .2, aco, l * 2.7, 3, 1.36, null, .06); k.caixa(g, .5, .5, .16, escuro, l * 2.7, 3.2, 1.46, null, .04); k.caixa(g, .5, .5, .7, aco, l * 1.35, 6.9, 0, null, .08); }); k.cabo(g, [[-1.35, 7.2, 0], [-1.2, 8, 0], [0, 8.25, 0], [1.2, 8, 0], [1.35, 7.2, 0]], .26, escuro); k.encostar(pai, 11 * t, 3.4 * t, x, z, giro);
}

// Quarto em 2005, noite de chuva: abajur aceso, máquina de escrever e três vasos de erva.
export default function quartoNaChuva(kit, tela) {
  const k = mobilia(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k;
  k.parede(c, damasco(), { u: 11, v: 11 }); k.mesa(c, tabuas({ cores: ["#4f2e1c", "#573422", "#482818", "#5f3a26"], escuro: "#2c170c", claro: "#7a4e33", semente: 71 }), { baixo: "#2c1a11", rough: .5 });
  const lambri = plastico("#3f281b", .55, .08); k.caixa(c, 90, 4.4, .4, lambri, 0, 0, -22.9); k.caixa(c, 90, .5, .8, lambri, 0, 4.4, -22.8, null, .15); k.repetir(c, k.gCaixa(6.4, 2.9, .24, .12), plastico("#4d3222", .5, .08), Array.from({ length: 11 }, (_, i) => [-38 + i * 7.6, .8, -22.7]));
  k.janela(c, 15, 13.6, -11, 6.4, -22.7, chuva(), { cor: "#4a3022", forca: 1 }); const pano = plastico("#7a2a2c", .9, .1); [[-20.6, 4], [-1.6, 3.4]].forEach(([x, w]) => k.cortina(c, w, 17, x, 4.8, -21.3, pano, { pregas: 3, fundo: .5 })); const varao = k.tubo(c, .28, 23, metal("#a8854a", .35), 0, 21.4, -21.3); varao.rotation.z = Math.PI / 2;
  k.quadro(c, 6.6, 9.1, filme(), 20.9, 14.6, -22.6, { moldura: plastico("#17120f", .4), giro: -.02 });
  // TV com videocassete embutido
  const t = k.televisor(c, tela, { x: 3, z: -8.8, giro: -.08, w: 19, h: 15.6, d: 12, tela: [14.2, 10.65, 0, 9.1], corpo: plastico("#9a9ca6", .4, .06), aro: plastico("#2b2c33", .4), canto: .8, abaulado: .3 }); k.caixa(t, 15.6, 2.5, .1, plastico("#5b5d68", .45), 0, .75, 0, null, .2); k.caixa(t, 7.6, 1.02, .1, liso("#0b0b0e", .4), .6, 1.7, .05, null, .08); k.caixa(t, 7.2, .72, .06, plastico("#1c1c21", .4), .6, 1.86, .12, null, .05); k.letreiro(t, "TV COM VIDEO", .32, "#d5d8e2", .6, 1.2, .07, { de: "frente", espaco: 4 }); k.repetir(t, k.gCaixa(.62, .3, .16, .06), plastico("#b9bcc7", .4), Array.from({ length: 4 }, (_, i) => [5.2 + (i % 2) * .9, 1.2 + Math.floor(i / 2) * .7, .12])); k.caixa(t, .22, .22, .1, luz("#ff4a2a", 1.6), 7.3, 1.6, .1, null, .05);
  [-8.55, 8.55].forEach((x) => k.repetir(t, k.gCaixa(.9, .1, .06, .02), plastico("#6b6d78", .5), Array.from({ length: 24 }, (_, i) => [x, 3.9 + i * .44, .02]))); const av = k.plugues(t, -7.2, 1.85, .06, ["#e8b71e", "#e9e6df", "#c22a22"], -1);
  maleta(k, c, -14.6, -10, .3, .92); erva(k, c, -14.4, -3, "#2f8f46", "#5bbf5a", .98, .3); erva(k, c, -11.2, .6, "#b3262c", "#e2564a", .86, 1.1); erva(k, c, -15.4, 3, "#d99c1c", "#ffd04f", .8, 2); maquina(k, c, 14.4, -1.6, -.42, .86); k.abajur(c, 18, -12.4, { base: "#7a3a2a", pano: "#ffb45e", forca: 1.2, t: .88 });
  // Cartão de memória e chave antiga
  { const g = k.grupo(c, 14.6, 0, 7.6, .5, .9); k.caixa(g, 1.7, .32, 2.3, plastico("#8f8e9a", .4), 0, .01, 0, null, .07); k.caixa(g, 1.4, .04, .8, plastico("#c8302c", .5), 0, .32, .4, null, .01); k.letreiro(g, "ILHA E VILA", .2, "#ffffff", 0, .365, .4, { peso: 800 }); k.encostar(c, 1.8, 2.4, 14.6, 7.6, .5); const h = k.grupo(c, -7.4, .02, 7.6, .5, 1.05), o = metal("#d9b04a", .3), anel = k.por(h, new TorusGeometry(.5, .13, 10, 30), o, -1.2, .14, 0); anel.rotation.x = Math.PI / 2; const vara = k.por(h, new CylinderGeometry(.12, .12, 2.4, 16), o, .4, .14, 0); vara.rotation.z = Math.PI / 2; [[1.2, .5], [1.52, .7]].forEach(([x, d]) => k.caixa(h, .16, .16, d, o, x, .06, d / 2, null, .03)); k.encostar(c, 3.6, 1.3, -7.4, 7.6, .5); }
  const fio = k.controle(c, CONTROLES.gc, 7.2, 7.6, -.24, .8, [.5, 1.6]);
  return {
    fundo: "#16282a", ceu: ["#a9c4e0", "#4a3426", .62], sol: { cor: "#ffe6c4", forca: 2.3, de: [9, 17, 9], suave: 4 },
    pontos: [["#ffa24a", 250, 17.4, 8.4, -9.6, 34], ["#6fa8e8", 200, -12, 15, -16, 40], ["#fff0dc", 120, -4, 13, 14, 34]],
    reflexo: { parede: "#38605a", mesa: "#4a2e1e", teto: "#46546a", lado: "#8fb8f0", outro: "#ffbf73", forca: .5 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [2.4, 9, -11], brilho: 130 },
    cabo: { cor: "#1c1a20", caminho: [[-2.4, .19, -5.2], [-4.6, .19, -4.4], [-6.2, .19, -4.4], ...av] },
    controle: { cor: "#1f1b38", plugue: "#8b8a96", raio: .13, caminho: [[1.4, .16, 6.2], [4.6, .16, 4.4], ...fio] },
  };
}
