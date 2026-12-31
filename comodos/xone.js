import { MeshStandardMaterial, LatheGeometry, CylinderGeometry, Vector2, DoubleSide } from "../lib/three.js";
import { Shape, circulo, comFuros } from "../pecas.js";
import { tabuas, impressao, escrever, modernos } from "../moveis-modernos.js";
import * as CONTROLES from "../controles-modernos.js";

// Leme de navio na parede.
function leme(k, pai, x, y, z, t) {
  const g = k.grupo(pai, x, y, z, 0, t), madeira = k.plastico("#8a5530", .45, .06), clara = k.plastico("#a86a3c", .45, .06), lata = k.metal("#d8a94a", .3), anel = (a, b, h, m, zz) => { const c = k.laje(g, b ? comFuros(circulo(a), circulo(b)) : circulo(a), h, m, 0, 0, zz, null, Math.min(.1, (b ? a - b : 1) * .2), 3); c.rotation.x = Math.PI / 2; }; g.rotation.z = .2;
  anel(3.7, 2.9, .8, madeira, 0); anel(3.5, 3.34, .1, lata, .8); anel(3.1, 2.98, .1, lata, .8); anel(1.1, 0, 1.1, madeira, 0); anel(.7, 0, .2, lata, 1.1);
  for (let i = 0; i < 8; i++) { const r = k.grupo(g, 0, 0, .4); r.rotation.z = i * Math.PI / 4; k.torno(r, [[.16, .8], [.16, 1.5], [.3, 1.9], [.16, 2.3], [.16, 3.7], [.22, 3.9], [.34, 4.5], [.26, 5.1], [0, 5.25]], clara); }
}
// Navio dentro da garrafa, em cima de um apoio de madeira.
function garrafa(k, pai, x, z, giro) {
  const g = k.grupo(pai, x, 0, z, giro), madeira = k.plastico("#7a4a2c", .5, .08), vidro = new MeshStandardMaterial({ color: "#c9f0ea", roughness: .04, metalness: .1, transparent: true, opacity: .2, depthWrite: false, side: DoubleSide });
  k.caixa(g, 6.6, .4, 2.6, madeira, 0, 0, 0, null, .12); [-1.9, 1.9].forEach((a) => k.caixa(g, .5, .9, 2.6, madeira, a, .3, 0, null, .12));
  const n = k.grupo(g, -.2, 2.55, 0); k.por(n, new LatheGeometry([[0, .5], [1.4, .32], [1.8, .1], [1.95, .5], [1.95, 5], [1.7, 5.7], [.8, 6.5], [.62, 6.9], [.62, 7.7], [.76, 7.76], [.76, 8.05]].map(([r, h]) => new Vector2(r, h)), 48), vidro, -3.6, 0, 0).rotation.z = -Math.PI / 2; n.children[0].castShadow = false; const r = k.tubo(n, .58, .8, k.plastico("#c79a62", .85, .3), 4, 0, 0, null, .52, .08); r.rotation.z = -Math.PI / 2;
  // Mar de massinha e o navio
  const mar = k.tubo(n, 1.3, .6, k.plastico("#1f8a94", .5, .3), -.9, -1.5, 0, null, 1.05, .2); mar.scale.set(1.9, 1, 1); const s = new Shape(); [[-1.6, .5], [-1.5, -.1], [-1.1, -.45], [.9, -.45], [1.6, .2], [2.1, .6], [1.3, .3], [-.7, .24], [-.8, .6]].forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); const casco = k.laje(n, s, .7, k.plastico("#8a4a2a", .5), -.9, -.55, -.35, null, .06); casco.rotation.x = Math.PI / 2;
  [[-1.8, 1.5], [-.9, 1.95], [.1, 1.6]].forEach(([a, h], i) => { k.tubo(n, .04, h, madeira, a, -.4, 0); [[.35, .55], [.95, .42]].forEach(([b, l], j) => { const v = k.por(n, new CylinderGeometry(l * (i === 1 ? 1.15 : 1), l * (i === 1 ? 1.25 : 1.1), .5, 14, 1, true, .5, 2.1), k.vela_, a - .18, b - .1 + j * .02, 0); v.castShadow = false; }); }); k.caixa(n, .4, .22, .02, k.plastico("#c8342a", .6), -.7, 1.46, 0, null, .005);
  k.encostar(pai, 6.8, 3, x, z, giro);
}
const estrela = (R, r) => { const s = new Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, l = i % 2 ? r : R; i ? s.quadraticCurveTo(Math.sin(a - .16) * (r + (R - r) * .4), Math.cos(a - .16) * (r + (R - r) * .4), Math.sin(a) * l, Math.cos(a) * l) : s.moveTo(0, l); } return s; };
const mapaDoTesouro = () => impressao(900, 640, (g, w, h) => {
  g.fillStyle = "#e9cf9c"; g.fillRect(0, 0, w, h); let s = 9; const a = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let i = 0; i < 260; i++) { g.globalAlpha = .05 + a() * .09; g.fillStyle = a() > .5 ? "#9a6a34" : "#fff0cc"; g.beginPath(); g.ellipse(a() * w, a() * h, 8 + a() * 46, 6 + a() * 26, a() * 3, 0, 7); g.fill(); } g.globalAlpha = 1;
  g.strokeStyle = "#7a4f2a"; g.lineWidth = 7; g.strokeRect(26, 26, w - 52, h - 52); g.lineWidth = 3; g.strokeRect(40, 40, w - 80, h - 80);
  const ilha = (x, y, r, n) => { g.beginPath(); for (let i = 0; i <= 18; i++) { const v = i / 18 * 6.283, q = r * (1 + Math.sin(v * 3 + n) * .16 + Math.sin(v * 5 + n * 2) * .1); g.lineTo(x + Math.cos(v) * q * 1.4, y + Math.sin(v) * q); } g.closePath(); g.fillStyle = "#b7b774"; g.fill(); g.strokeStyle = "#6b4526"; g.lineWidth = 6; g.stroke(); }; ilha(250, 230, 100, 1); ilha(640, 200, 72, 3); ilha(560, 460, 110, 5); ilha(180, 480, 54, 2);
  g.setLineDash([24, 18]); g.strokeStyle = "#a8342a"; g.lineWidth = 9; g.beginPath(); g.moveTo(230, 250); g.bezierCurveTo(360, 380, 420, 150, 600, 220); g.bezierCurveTo(760, 280, 660, 360, 590, 440); g.stroke(); g.setLineDash([]); g.lineWidth = 16; g.beginPath(); g.moveTo(548, 428); g.lineTo(612, 492); g.moveTo(612, 428); g.lineTo(548, 492); g.stroke();
  g.fillStyle = "#6b4526"; [[210, 200], [280, 190], [250, 270], [640, 180], [510, 480], [180, 470]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 20, y + 12); g.lineTo(x, y - 26); g.lineTo(x + 20, y + 12); g.fill(); }); g.save(); g.translate(790, 470); for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(-11, 0); g.lineTo(0, i % 2 ? -44 : -78); g.lineTo(11, 0); g.fill(); } g.restore(); escrever(g, "N", 790, 368, 60, 44, "#6b4526");
});

// Casa de praia em 2018, no fim da tarde: parede de tábuas azuis, mar na janela e lembranças de pirata.
export default function casaDePraia(kit, tela) {
  const k = modernos(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k, T = [2.7, -9.4], couro = plastico("#5a3422", .7, .14), lata = metal("#dcae52", .28); k.vela_ = new MeshStandardMaterial({ color: "#fff2d6", roughness: .8, side: DoubleSide });
  k.parede(c, tabuas({ cores: ["#5fb3b0", "#69bdb8", "#55a8a7", "#74c4bd"], escuro: "#2f7478", claro: "#a5e0d6", n: 7, semente: 61, fresta: 1 }), { u: 30, v: 22, rough: .7 });
  k.mesa(c, tabuas({ cores: ["#c79f6e", "#d3ae7d", "#ba9160", "#deba8a"], escuro: "#7f5a34", claro: "#f0d6ac", n: 4, semente: 19, fresta: .6 }), { baixo: "#8a6540", rough: .5, puxador: "#e8e2d4" });
  k.janela(c, 14, 16, -13, 7, -22.8, impressao(700, 800, (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, 480); [[0, "#3aa0b0"], [.4, "#9fd0b0"], [.72, "#ffd98a"], [1, "#ff9a5a"]].forEach(([p, c]) => d.addColorStop(p, c)); g.fillStyle = d; g.fillRect(0, 0, w, 480); g.fillStyle = "#fff3c0"; g.beginPath(); g.arc(430, 430, 74, 0, 7); g.fill(); g.fillStyle = "#ffffff99"; [[160, 130, 90], [260, 110, 70], [540, 210, 84], [610, 226, 60]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, r * .26, 0, 0, 7); g.fill(); });
    const m = g.createLinearGradient(0, 480, 0, 680); m.addColorStop(0, "#57b6b0"); m.addColorStop(1, "#1f7f8c"); g.fillStyle = m; g.fillRect(0, 480, w, 220); g.fillStyle = "#ffe7a8"; for (let i = 0; i < 9; i++) g.fillRect(430 - 70 + i * 5, 490 + i * 20, 140 - i * 10, 6); g.fillStyle = "#f3dba6"; g.beginPath(); g.moveTo(0, h); g.lineTo(0, 690); g.quadraticCurveTo(300, 640, w, 700); g.lineTo(w, h); g.fill(); g.strokeStyle = "#ffffff"; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 688); g.quadraticCurveTo(300, 638, w, 698); g.stroke();
    g.strokeStyle = "#6b4a2e"; g.lineWidth = 24; g.beginPath(); g.moveTo(120, 760); g.quadraticCurveTo(130, 480, 210, 300); g.stroke(); [[-150, 40], [-130, -60], [-40, -130], [80, -110], [150, -20], [120, 80]].forEach(([a, b], i) => { g.fillStyle = i % 2 ? "#2f7a4a" : "#25663e"; g.beginPath(); g.moveTo(210, 300); g.quadraticCurveTo(210 + a * .5, 300 + b - 50, 210 + a, 300 + b + 30); g.quadraticCurveTo(210 + a * .5, 300 + b + 10, 210, 300); g.fill(); });
  }), { cor: "#fbf6ea", forca: 1 });
  k.cortina(c, 5, 25, -21.6, 0, -21.4, new MeshStandardMaterial({ color: "#f3e8d2", roughness: .9, side: DoubleSide }), { pregas: 3, fundo: .6 });
  leme(k, c, 20.6, 14, -22.6, .92);
  const t = k.tvFina(c, tela, { x: T[0], z: T[1], giro: -.05, w: 22.6, borda: .5, queixo: .9, d: 1.1, cor: "#0b0b0e", pe: "pes", y: 1.7, canto: .2 }); k.caixa(t.g, .3, .1, .04, luz("#e8f2ff", 1), 0, t.base + .36, .01, null, .02);
  // Fonte do console, com a luz branca, e os cabos dela
  const fonte = k.camada(0, 0), f = k.grupo(fonte, -9.8, 0, -6.6, .4), fm = plastico("#1b1b1e", .5); k.caixa(f, 3, 1.9, 6.2, fm, 0, 0, 0, null, .26); k.repetir(f, k.gCaixa(2.2, .03, .1, .01), liso("#050506", .9), Array.from({ length: 12 }, (_, i) => [0, 1.89, -2.2 + i * .3])); k.caixa(f, .3, .12, .06, luz("#f2f6ff", 2), .8, 1.1, 3.08, null, .03); k.encostar(fonte, 3.2, 6.4, -9.8, -6.6, .4);
  k.cabo(fonte, [[-8.6, .8, -3.8], [-8, .3, -3], [-6.9, .22, -3.6], [-6.2, .22, -6.4], [-5.4, .5, -7.4], [-4.5, .8, -6.6]], .16, plastico("#17171a", .5)); k.caixa(fonte, .95, .6, 1.2, plastico("#17171a", .5), -4.4, .52, -6.5, null, .12).rotation.y = .85;
  k.costela(c, -16.8, -12.4, "#c9694a", { t: 1, n: 10, semente: 8 }); k.capas(c, 14.6, -11.4, -.24, [["#1f7f8c", "MAR DE LADRÕES"], ["#c8452f", "TESOURO"], ["#2f5f3a", "SELVA"], ["#d99a2e", "TURBO"], ["#3a3f5a", "CASTELO", -.12]], { cor: "#5fb83a", tarja: "#e9ebee", alto: 6.4 });
  garrafa(k, c, 14.4, -4.2, -.32);
  // Mapa do tesouro com a bússola e a luneta em cima
  k.chapa(c, 9.4, 6.7, k.mapa(mapaDoTesouro(), .85), -11.4, .03, 4.6, { rx: -Math.PI / 2, rz: .22 }); k.encostar(c, 9.2, 6.4, -11.4, 4.6, .22, .008);
  const b = k.grupo(c, -13.4, .04, 6.6, .5); k.tubo(b, 1.3, .55, lata, 0, 0, 0, null, 1.35, .12); k.chapa(b, 2.2, 2.2, k.mapa(impressao(256, 256, (g) => { g.fillStyle = "#c8963c"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#fff6e0"; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); "NLSO".split("").forEach((l, i) => escrever(g, l, 128 + [0, 84, 0, -84][i], 128 + [-84, 0, 84, 0][i], 60, 42, "#3a2a1c")); g.save(); g.translate(128, 128); g.rotate(.6); g.fillStyle = "#c8342a"; g.beginPath(); g.moveTo(-15, 0); g.lineTo(0, -78); g.lineTo(15, 0); g.fill(); g.fillStyle = "#2f5f8a"; g.beginPath(); g.moveTo(-15, 0); g.lineTo(0, 78); g.lineTo(15, 0); g.fill(); g.restore(); }), .3), 0, .56, 0, { rx: -Math.PI / 2 }); const tampa = k.tubo(b, 1.3, .2, lata, 0, .4, -1.3, null, 1.3, .08); tampa.rotation.x = -1.9;
  const l = k.grupo(c, -9.6, .5, 2.6, .5); [[.42, 2.2, couro, 0], [.5, .3, lata, 2.1], [.36, 1.9, lata, 2.3], [.44, .3, lata, 4.1], [.28, 1.5, lata, 4.3], [.36, .3, lata, 5.7]].forEach(([r, h, m, a]) => { k.tubo(l, r, h, m, a - 2.8, 0, 0, null, r, .05).rotation.z = -Math.PI / 2; });
  // Estrela-do-mar e concha
  const e = k.laje(c, estrela(1.7, .62), .42, plastico("#e8704a", .75, .5), 0, 0, 0, null, .2, 4); e.position.set(14.8, 0, 3.4); e.rotation.y = .4; k.encostar(c, 2.8, 2.8, 14.8, 3.4); k.repetir(c, k.gTubo(.07, .05, .1, .02), plastico("#ffd0a8", .6), Array.from({ length: 25 }, (_, i) => { const a = Math.floor(i / 5) * 1.2566 + .4, r = .2 + (i % 5) * .26; return [14.8 + Math.sin(a) * r, .42, 3.4 + Math.cos(a) * r]; }));
  const n = k.grupo(c, 12.6, .5, 1.2, .9); n.rotation.z = 1.35; k.torno(n, [[0, -1.4], [.35, -1.1], [.5, -.7], [.95, -.4], [.85, -.1], [.62, .1], [.72, .3], [.5, .6], [.52, .75], [.3, 1.05], [.3, 1.2], [0, 1.7]], plastico("#f3d6bd", .4, .1)); k.encostar(c, 3, 1.6, 12.6, 1.2, .9);
  k.controle(c, CONTROLES.xone, 7.4, 7.4, -.22, .84, [0, 0]);
  return {
    fonte, fundo: "#3f8f92", ceu: ["#fff0d2", "#b08858", .74], sol: { cor: "#ffd9a0", forca: 2.7, de: [-11, 15, 9], suave: 4 },
    pontos: [["#ffb35e", 220, -15, 13, -12, 36], ["#ffd9a0", 130, 19, 15, -12, 28], ["#ffffff", 6, -9, 2, -2, 6]],
    reflexo: { parede: "#6fc0b8", mesa: "#c79f6e", teto: "#fff0cf", lado: "#ffc87a", outro: "#a8e6e0", forca: .5 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [T[0] - .5, 9, -5.8], brilho: 130 },
    cabo: { cor: "#17171a", plugue: "#17171a", raio: .15, caminho: [[-3, .17, -7.6], [-2.2, .17, -10.4], [-.6, .4, -13], [1.6, 3.4, -12.4]] },
  };
}
