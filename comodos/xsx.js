import { TorusGeometry, CylinderGeometry, SphereGeometry, MeshStandardMaterial, DoubleSide } from "../lib/three.js";
import { Shape, redondo, circulo, comFuros, sorteio } from "../pecas.js";
import { pintura, tabuas, impressao, escrever, liso2, modernos } from "../moveis-modernos.js";
import * as CONTROLES from "../controles-modernos.js";

// Bandeirinhas de papel recortado, penduradas em um barbante.
const recorte = (cor, desenho) => impressao(256, 300, (g, w, h) => {
  g.fillStyle = cor; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, 236); for (let i = 0; i < 8; i++) g.arc(w - 16 - i * 32, 236, 16, 0, Math.PI); g.lineTo(0, 0); g.fill();
  g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(22 + i * 26.5, 26, 7, 0, 7); g.fill(); } for (let j = 0; j < 6; j++) [18, w - 18].forEach((x) => { g.beginPath(); g.ellipse(x, 66 + j * 30, 6, 10, 0, 0, 7); g.fill(); });
  g.translate(w / 2, 138); if (desenho === 0) { for (let i = 0; i < 12; i++) { g.save(); g.rotate(i * Math.PI / 6); g.beginPath(); g.moveTo(-9, 34); g.lineTo(0, 78); g.lineTo(9, 34); g.fill(); g.restore(); } g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 25, 0, 7); g.stroke(); }
  if (desenho === 1) { g.beginPath(); g.roundRect(-10, -62, 20, 130, 10); g.roundRect(-50, -34, 17, 60, 8); g.roundRect(-50, 10, 46, 16, 8); g.roundRect(33, -48, 17, 60, 8); g.roundRect(4, -4, 46, 16, 8); g.fill(); [[-64, 60], [64, 60], [0, -78]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }); }
  if (desenho === 2) { for (let i = 0; i < 6; i++) { g.save(); g.rotate(i * Math.PI / 3); g.beginPath(); g.ellipse(0, -44, 17, 29, 0, 0, 7); g.fill(); g.restore(); } g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill(); }
});
// Pano listrado, tecido no tear.
const listrado = () => liso2(1024, 256, (g, w, h) => {
  const cores = ["#d8345f", "#f26a3a", "#f7b733", "#fff0d8", "#2aa6a0", "#5a3f9a", "#e85a8a", "#f26a3a", "#fff0d8", "#d8345f", "#2aa6a0", "#f7b733"], larg = [90, 50, 34, 14, 70, 60, 26, 80, 12, 110, 38, 44]; let x = 0, i = 0; while (x < w) { g.fillStyle = cores[i % 12]; g.fillRect(x, 0, larg[i % 12] + 1, h); if (i % 4 === 0) { g.fillStyle = "#fff0d8"; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(x + larg[i % 12] / 2, y + 2); g.lineTo(x + larg[i % 12] / 2 + 13, y + 16); g.lineTo(x + larg[i % 12] / 2, y + 30); g.lineTo(x + larg[i % 12] / 2 - 13, y + 16); g.fill(); } } x += larg[i % 12]; i++; }
  for (let y = 0; y < h; y += 4) { g.fillStyle = y % 8 ? "#00000014" : "#ffffff12"; g.fillRect(0, y, w, 2); }
});
// Vaso pintado de azul, com um cacto dentro.
const azulejo = () => liso2(1024, 256, (g, w, h) => {
  g.fillStyle = "#f7f1e2"; g.fillRect(0, 0, w, h); g.fillStyle = "#1f4fa0"; g.fillRect(0, 0, w, 26); g.fillRect(0, h - 26, w, 26); g.fillStyle = "#f2b233"; g.fillRect(0, 32, w, 8); g.fillRect(0, h - 40, w, 8);
  for (let i = 0; i < 8; i++) { const x = 64 + i * 128, y = h / 2; for (let j = 0; j < 8; j++) { g.save(); g.translate(x, y); g.rotate(j * Math.PI / 4); g.fillStyle = i % 2 ? "#1f4fa0" : "#d8453a"; g.beginPath(); g.ellipse(0, -30, 11, 22, 0, 0, 7); g.fill(); g.restore(); } g.fillStyle = "#f2b233"; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); g.fillStyle = "#2f8a5a"; [-1, 1].forEach((l) => { g.beginPath(); g.ellipse(x + 64, y + l * 34, 9, 24, l * .5, 0, 7); g.fill(); }); }
});
function cacto(k, pai, x, z, t, giro = 0) {
  const g = k.grupo(pai, x, 0, z, giro, t), barro = k.mapa(azulejo(), .3), verde = k.plastico("#3f8a55", .7, .12), espinho = k.plastico("#f3ecd0", .6), flor = k.plastico("#ff6fa8", .6);
  k.torno(g, [[0, 0], [1.5, 0], [1.65, .1], [2.05, 2.4], [2.3, 2.5], [2.3, 3], [2, 3], [1.9, 2.6], [0, 2.6]], barro, 0, 0, 0, 48); k.tubo(g, 1.95, .1, k.plastico("#5a4030", .95, .6), 0, 2.62, 0);
  // Tronco com gomos: uma estrela de pontas redondas, afinando no alto
  const gomo = (r, h, px, py, pz) => { const geo = new CylinderGeometry(1, 1, 1, 80, 14, false), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const v = p.getY(i) + .5, a = Math.atan2(p.getZ(i), p.getX(i)), d = Math.hypot(p.getX(i), p.getZ(i)), topo = v > .84 ? Math.sqrt(Math.max(0, 1 - ((v - .84) / .16) ** 2)) : 1, l = r * d * (.88 + .12 * Math.abs(Math.cos(a * 5))) * (topo || .001) * (.9 + .1 * Math.sin(v * 3)); p.setXYZ(i, Math.cos(a) * l, v * h, Math.sin(a) * l); } geo.computeVertexNormals(); const m = k.por(g, geo, verde, px, py, pz); k.repetir(g, new SphereGeometry(.05, 6, 4), espinho, Array.from({ length: 50 }, (_, i) => { const a = (i % 10) * Math.PI / 5, v = .12 + Math.floor(i / 10) * .17; return [px + Math.cos(a) * r * 1.0, py + v * h, pz + Math.sin(a) * r * 1.0]; })); return m; };
  gomo(.98, 6.6, 0, 2.5, 0); gomo(.62, 2.9, 1.9, 5, .1); gomo(.58, 2.3, -1.78, 4.3, .1); k.cabo(g, [[.6, 4.9, .05], [1.3, 4.7, .1], [1.8, 4.9, .1], [1.9, 5.4, .1]], .5, verde); k.cabo(g, [[-.6, 4.2, .05], [-1.2, 4, .1], [-1.7, 4.2, .1], [-1.78, 4.7, .1]], .46, verde);
  [[0, 9.05, .1, 1], [1.9, 7.9, .1, .7]].forEach(([a, b, c, e]) => k.repetir(g, new SphereGeometry(.3, 10, 6).scale(.7, .4, 1.3), flor, Array.from({ length: 7 }, (_, i) => { const v = i * .9; return [a + Math.sin(v) * .34 * e, b + .1, c + Math.cos(v) * .34 * e, v, -.5, 0, e]; }))); k.encostar(pai, 4.6 * t, 4.6 * t, x, z);
}
// Miniatura do supercarro do jogo.
function carrinho(k, pai, x, z, giro, t) {
  const g = k.grupo(pai, x, 0, z, giro, t), dePe = (f, esp, m, z0, quina, voltas) => { k.laje(g, f, esp, m, 0, 0, z0, null, quina, voltas).rotation.x = Math.PI / 2; }, azul = k.liso("#12a9bb", .12), preto = k.liso("#101014", .3), vidro = k.liso("#1a2436", .06), rosa = k.liso("#ff4f9a", .2), roda = k.prateado("#c9ced6", .25), corpo = new Shape();
  corpo.moveTo(-3.5, .42); corpo.lineTo(-3.55, .95); corpo.bezierCurveTo(-3.3, 1.42, -2.6, 1.42, -2, 1.44); corpo.bezierCurveTo(-1.2, 1.96, -.6, 2.12, .1, 2.1); corpo.bezierCurveTo(.9, 2, 1.5, 1.5, 1.9, 1.26); corpo.bezierCurveTo(2.7, 1.14, 3.3, .96, 3.72, .62); corpo.lineTo(3.7, .42); corpo.lineTo(-3.5, .42);
  dePe(corpo, 2.5, azul, -1.25, .22, 5); const baixo = new Shape(); baixo.moveTo(-3.5, .3); baixo.lineTo(-3.5, 1.06); baixo.bezierCurveTo(-1, 1.34, 1.6, 1.24, 3.74, .6); baixo.lineTo(3.74, .3); baixo.lineTo(-3.5, .3); dePe(baixo, 3.3, azul, -1.65, .2, 5);
  const cab = new Shape(); cab.moveTo(-1.5, 1.4); cab.bezierCurveTo(-.9, 1.92, -.4, 2.02, .1, 2); cab.bezierCurveTo(.8, 1.92, 1.3, 1.5, 1.6, 1.32); cab.lineTo(-1.5, 1.4); dePe(cab, 2.62, vidro, -1.31, .06, 3); [-.42, .42].forEach((d) => k.cabo(g, [[-2, 1.5, d], [-1.3, 1.96, d], [-.4, 2.2, d], [.3, 2.17, d], [1.2, 1.76, d], [1.9, 1.36, d], [2.8, 1.18, d], [3.66, .78, d]], .09, rosa));
  [[-2.25, 1], [2.3, 1], [-2.25, -1], [2.3, -1]].forEach(([a, l]) => { const p = k.tubo(g, .72, .5, preto, a, .72, l * 1.24, null, .72, .1); p.rotation.x = l * Math.PI / 2; const r = k.tubo(g, .5, .04, roda, a, .72, l * 1.75, null, .5, .02); r.rotation.x = l * Math.PI / 2; k.repetir(g, k.gCaixa(.1, .9, .05, .02), preto, [0, 1, 2].map((i) => [a, .72 - .45 * Math.cos(i * 1.05), l * 1.8, 0, 0, 0]).slice(0, 1)); });
  k.caixa(g, .7, .1, 3.5, preto, -3.2, 2.02, 0, null, .04); [-1.1, 1.1].forEach((d) => k.caixa(g, .3, .7, .1, preto, -3.1, 1.36, d, null, .03)); [-1.1, 1.1].forEach((d) => { k.caixa(g, .1, .14, .8, k.luz("#fff4d8", 1.6), 3.62, .74, d, null, .04); k.caixa(g, .06, .12, 1, k.luz("#ff3a4a", 1.4), -3.56, 1, d * .9, null, .03); }); k.encostar(pai, 7.6 * t, 3.8 * t, x, z, giro);
}

// Sala colorida em 2021, no pôr do sol: papel recortado, cacto e pano listrado.
export default function salaDoEntardecer(kit, tela) {
  const k = modernos(kit), c = k.camada(0, 0), { plastico, metal } = k, T = [3, -9.8];
  k.parede(c, pintura("#c9694f", 53)); k.mesa(c, tabuas({ cores: ["#e0b784", "#e8c494", "#d8ab76", "#edcda0"], escuro: "#9c6a3f", claro: "#f8e2bc", n: 3, semente: 67, fresta: .5 }), { baixo: "#2f8f92", rough: .5, puxador: "#f2b233" });
  // Janela em arco, com o deserto e o vulcão
  const v = k.grupo(c, -13.6, 5.4, -22.9), arco = (w, h, y = 0) => { const s = new Shape(), r = w / 2; s.moveTo(-r, y); s.lineTo(r, y); s.lineTo(r, h - r); s.absarc(0, h - r, r, 0, Math.PI, false); s.lineTo(-r, y); return s; }, vista = impressao(700, 900, (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h * .74); [["#4a2c86", 0], ["#a8458f", .3], ["#ee6f6f", .58], ["#ffb35e", .82], ["#ffe09a", 1]].forEach(([cor, p]) => d.addColorStop(p, cor)); g.fillStyle = d; g.fillRect(0, 0, w, h); g.fillStyle = "#fff1c2"; g.beginPath(); g.arc(470, 560, 82, 0, 7); g.fill(); g.fillStyle = "#ff9f8a"; [[150, 250, 120], [420, 180, 150], [560, 330, 110]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, 16, 0, 0, 7); g.fill(); });
    g.fillStyle = "#5a2f72"; g.beginPath(); g.moveTo(0, 690); g.lineTo(150, 470); g.lineTo(220, 380); g.lineTo(270, 384); g.lineTo(350, 500); g.lineTo(520, 690); g.fill(); g.fillStyle = "#fff0e6"; g.beginPath(); g.moveTo(188, 420); g.lineTo(220, 380); g.lineTo(270, 384); g.lineTo(300, 430); g.lineTo(272, 418); g.lineTo(250, 452); g.lineTo(226, 420); g.fill(); g.fillStyle = "#7f3a72"; g.beginPath(); g.moveTo(0, 700); g.quadraticCurveTo(180, 620, 380, 680); g.quadraticCurveTo(560, 720, w, 650); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.fillStyle = "#b85a4a"; g.beginPath(); g.moveTo(0, 770); g.quadraticCurveTo(340, 710, w, 780); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    g.fillStyle = "#23493f"; [[560, 810, 1], [120, 800, .7]].forEach(([x, y, t]) => { g.beginPath(); g.roundRect(x - 17 * t, y - 190 * t, 34 * t, 200 * t, 17 * t); g.roundRect(x - 70 * t, y - 140 * t, 28 * t, 80 * t, 14 * t); g.roundRect(x - 70 * t, y - 84 * t, 70 * t, 26 * t, 13 * t); g.roundRect(x + 42 * t, y - 166 * t, 28 * t, 86 * t, 14 * t); g.roundRect(x, y - 106 * t, 70 * t, 26 * t, 13 * t); g.fill(); });
  }); vista.repeat.set(1 / 11.6, 1 / 14.6); vista.offset.set(.5, 0); vista.wrapS = vista.wrapT = 1001;
  k.laje(v, arco(11.6, 14.6), .05, k.acesa(vista, .95), 0, 0, .1, null, .004).rotation.x = Math.PI / 2; const moldura = plastico("#2f9a9c", .55, .12); k.laje(v, comFuros(arco(13.2, 15.4, -.8), arco(11.5, 14.5)), .7, moldura, 0, 0, 0, null, .12, 3).rotation.x = Math.PI / 2; k.caixa(v, .34, 14.4, .3, moldura, 0, 0, .3, null, .06); [5.2, 8.9].forEach((y) => k.caixa(v, 11.4, .3, .28, moldura, 0, y, .3, null, .06)); k.caixa(v, 14.8, .7, 2.4, moldura, 0, -.5, 1, null, .14);
  // Barbante com o papel recortado
  const fio = (x) => 20.3 - 2.6 * Math.cos((x + 1) / 27 * Math.PI / 2 * 1.02) + Math.abs(x + 1) * .02; k.cabo(c, Array.from({ length: 15 }, (_, i) => { const x = -28 + i * 4; return [x, fio(x), -20.8]; }), .06, plastico("#fff0d8", .8)); const cores = ["#e8346f", "#f7b733", "#2aa6a0", "#7a4fc0", "#f26a3a", "#4a9a4f"], papeis = [0, 1, 2, 3, 4, 5].map((i) => new MeshStandardMaterial({ map: recorte(cores[i], i % 3), roughness: .8, transparent: true, alphaTest: .5, side: DoubleSide })); Array.from({ length: 13 }, (_, i) => { const x = -25 + i * 4.25, f = k.chapa(c, 3.7, 4.34, papeis[(i * 5) % 6], x, fio(x) - 2.16, -20.7 + (i % 2) * .1, { rz: (fio(x + 1) - fio(x - 1)) / 2, ry: ((i * 7) % 5 - 2) * .06, sombra: true }); return f; });
  // Pano listrado atravessado na mesa, com franja
  const pano = k.mapa(listrado(), .95), p = k.grupo(c, -.6, 0, .6, -.06), l = 9.4; k.bloco(p, 46, .09, l, pano, 0, .002, 0, 26, .03); pano.map.repeat.set(1, 2.4);
  const t = k.tvFina(c, tela, { x: T[0], z: T[1], giro: -.045, w: 22.4, borda: .3, queixo: .55, d: .9, cor: "#0b0b0e", y: 1.9, pe: "pes", corPe: "#141417", canto: .14 }); k.caixa(t.g, .22, .1, .04, k.luz("#ffffff", .9), 0, t.base + .2, .01, null, .02);
  cacto(k, c, 17.2, -8.8, 1.16, .5); carrinho(k, c, 14.6, .4, -.5, .86); k.capas(c, -9.8, -10.2, .36, [["#7a2f8a", "CORRIDA MAXIMA"], ["#2f7a3f", "ANEL INFINITO"], ["#c8452a", "TERROR NA VILA"], ["#1f5fa0", "CEU ABERTO"], ["#d89a2a", "PALHACO", -.12]], { cor: "#1d8f2f", tarja: "#f3f3ef", alto: 6.2 });
  k.lata(c, -12.4, 1.4, "#e8346f", "#fff0d8", "HIBISCO", { giro: -.75 }); k.controle(c, CONTROLES.xsx, 8, 7.7, -.24, .84, [.1, 0]);
  // Maracas
  [[-13.6, 7.4, .5, "#f26a3a"], [-11.6, 8.6, .95, "#2aa6a0"]].forEach(([x, z, giro, cor]) => { const g = k.grupo(c, x, 0, z, giro, .92); const b = k.por(g, new SphereGeometry(1.15, 28, 20).scale(1.18, 1, 1), k.liso(cor, .25), 1.6, 1.12, 0); b.castShadow = true; [[.62, "#fff0d8"], [.0, "#f7b733"]].forEach(([d, c2]) => { const a = k.por(g, new TorusGeometry(Math.sqrt(1 - (d / 1.36) ** 2) * 1.13, .06, 8, 40), k.plastico(c2, .5), 1.6 + d, 1.12, 0); a.rotation.y = Math.PI / 2; }); const m = k.tubo(g, .24, 3.2, k.plastico("#b8794a", .55, .1), .5, 1.05, 0, null, .2, .08); m.rotation.z = Math.PI / 2 + .24; k.encostar(c, 3.4, 2, x + 1.2, z - 1, giro); });
  return {
    fundo: "#a85443", ceu: ["#fff4ec", "#a87a68", .95], sol: { cor: "#ffe6cc", forca: 2.5, de: [-11, 15, 11], suave: 3.2 },
    pontos: [["#ffa877", 120, -12, 13, -14, 32], ["#ff9ac0", 90, 18, 16, -8, 32], ["#f4f2ff", 170, 9, 12, 12, 34]],
    reflexo: { parede: "#d98a70", mesa: "#e0b784", teto: "#fff0e4", lado: "#ffcfa6", outro: "#f0dcf0", forca: .5 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [T[0] - .4, 9, -6.2], brilho: 100 },
    cabo: { cor: "#141417", plugue: "#141417", raio: .13, caminho: [[.2, 1.6, -4.6], [.6, .2, -7], [1.2, .3, -11.4], [2, 3.4, -12.2]] },
  };
}
