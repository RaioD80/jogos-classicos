import { Shape, redondo, circulo, comFuros } from "../pecas.js";
import { pintura, tabuas, impressao, modernos } from "../moveis-modernos.js";
import * as CONTROLES from "../controles-modernos.js";

// Escudo redondo de tábuas, com aro de ferro, e um machado cruzado atrás.
function escudo(k, pai, x, y, z, t) {
  const g = k.grupo(pai, x, y, z, 0, t); g.rotation.set(0, -.08, .3); const ferro = k.metal("#8d949e", .42), couro = k.plastico("#5a3a26", .7, .12), dePe = (f, h, m, zz, q) => { const c = k.laje(g, f, h, m, 0, 0, zz, null, q); c.rotation.x = Math.PI / 2; return c; };
  const m = k.grupo(g, 0, 0, -.7); m.rotation.set(0, Math.PI, .92); // o fio do machado fica virado para a TV
  k.caixa(m, .62, 17, .62, k.plastico("#7a5236", .6, .1), 0, -9, 0, null, .2); k.repetir(m, k.gTubo(.42, .9, .42, .1), couro, [-8.6, -7.5, -6.4, -5.3].map((b) => [0, b, 0]));
  const l = new Shape(); l.moveTo(-.5, -1.1); l.lineTo(1.4, -1.5); l.bezierCurveTo(2.6, -2.2, 3.4, -3.4, 4.2, -3.6); l.bezierCurveTo(5.1, -1.2, 5.1, 1.4, 4.3, 3.2); l.bezierCurveTo(3.2, 2.6, 2.4, 1.7, 1.4, 1.4); l.lineTo(-1.6, 1.2); l.lineTo(-1.6, -.9); l.lineTo(-.5, -1.1);
  const lam = k.laje(m, l, .5, k.prateado("#aeb9c6", .3), 0, 6.4, -.25, null, .12, 3); lam.rotation.x = Math.PI / 2; [[1, .3], [1.9, -.3], [2.8, .3]].forEach(([a, b], i) => { const r = k.caixa(m, .12, .9, .04, k.luz("#7fdcff", 2.6), a, 6 + b, -.3, null, .02); r.rotation.z = i % 2 ? .5 : -.5; k.caixa(m, .5, .12, .04, k.luz("#7fdcff", 2.6), a, 6.4 + b, -.3, null, .02); });
  dePe(circulo(4.5), .5, k.mapa(tabuas({ cores: ["#7d5a3c", "#8a6544", "#6f4f34"], escuro: "#3a2617", claro: "#a87f57", n: 6, semente: 9, fresta: 1 }), .7), 0, .08); g.children.at(-1).geometry.attributes.uv && k.escala(g.children.at(-1), 9);
  dePe(comFuros(circulo(4.7), circulo(4.05)), .66, ferro, 0, .1); dePe(circulo(1.35), .8, ferro, .2, .3); dePe(circulo(.5), .5, ferro, .8, .2); k.repetir(g, k.gTubo(.2, .16, .2, .06), ferro, Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.283; return [Math.cos(a) * 4.38, Math.sin(a) * 4.38, .62, 0, Math.PI / 2]; }));
}
// Pinheirinho de mesa, com neve nas pontas.
function pinheiro(k, pai, x, z, t) {
  const g = k.grupo(pai, x, 0, z, 0, t), verde = k.plastico("#2f5e50", .85, .3), neve = k.plastico("#eef4f6", .8, .1); k.tubo(g, 1, .9, k.plastico("#6b4a30", .7), 0, 0, 0, null, .85, .1); [[2.5, 3, .8], [2, 2.7, 2.5], [1.45, 2.4, 4.1], [.9, 2, 5.6]].forEach(([r, h, y]) => { k.tubo(g, .16, h, verde, 0, y, 0, null, r, .05); k.repetir(g, k.gTubo(.05, .34, .24, .04), neve, Array.from({ length: Math.round(r * 7) }, (_, i) => { const a = i / Math.round(r * 7) * 6.283 + y; return [Math.cos(a) * r * .86, y + .04, Math.sin(a) * r * .86]; })); k.tubo(g, .14, h * .36, neve, 0, y + h * .66, 0, null, r * .4, .03); }); k.encostar(pai, 5 * t, 5 * t, x, z);
}

// Sala azul em 2018, noite de neve: TV grande com luz atrás, barra de som, velas e chocolate quente.
export default function noiteDeNeve(kit, tela) {
  const k = modernos(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k, T = [2.2, -10.4];
  k.escala = (m, u) => { const p = m.geometry.attributes.position, uv = m.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / u, p.getZ(i) / u); };
  k.parede(c, pintura("#33476b", 41)); [-26, -13, 0, 13, 26].forEach((x) => k.caixa(c, .22, 60, .2, plastico("#2a3b5a", .6), x, -4, -22.98, null, .05));
  k.mesa(c, tabuas({ cores: ["#3f3029", "#4a3830", "#372a24", "#513e35"], escuro: "#1d1512", claro: "#6b5548", n: 3, semente: 93, fresta: .3 }), { baixo: "#29201c", rough: .4, puxador: "#8d949e" });
  k.janela(c, 13, 17, -12.6, 6.6, -22.8, impressao(640, 840, (g, w, h) => {
    const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#0e1a36"); d.addColorStop(.6, "#36507e"); d.addColorStop(1, "#8fa9cc"); g.fillStyle = d; g.fillRect(0, 0, w, h); g.fillStyle = "#f4f0dc"; g.beginPath(); g.arc(470, 150, 52, 0, 7); g.fill(); g.fillStyle = "#dfe8f2"; g.beginPath(); g.moveTo(0, h); g.lineTo(0, 640); g.quadraticCurveTo(200, 560, 400, 640); g.quadraticCurveTo(540, 690, w, 610); g.lineTo(w, h); g.fill();
    const arvore = (x, y, t) => { for (let i = 0; i < 4; i++) { const b = y - i * 58 * t, l = (92 - i * 19) * t; g.fillStyle = "#1c3040"; g.beginPath(); g.moveTo(x - l, b); g.lineTo(x, b - 104 * t); g.lineTo(x + l, b); g.fill(); g.fillStyle = "#e6eef6"; g.beginPath(); g.moveTo(x - l, b); g.lineTo(x - l * .4, b - 50 * t); g.lineTo(x, b - 104 * t); g.lineTo(x + l * .3, b - 60 * t); g.lineTo(x - l * .1, b - 26 * t); g.fill(); } }; arvore(150, 690, 1.1); arvore(520, 700, .8); arvore(330, 660, .6);
    let s = 5; const a = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; g.fillStyle = "#ffffff"; for (let i = 0; i < 170; i++) { g.globalAlpha = .5 + a() * .5; g.beginPath(); g.arc(a() * w, a() * h, 2 + a() * 5, 0, 7); g.fill(); } g.globalAlpha = 1;
  }), { cor: "#d9dfe6", forca: .95 });
  k.caixa(c, 14.4, .5, 1.6, plastico("#f2f6fa", .9, .1), -12.6, 6.05, -21.6, null, .24); // neve no peitoril
  escudo(k, c, 20.6, 13.6, -22, .8);
  const t = k.tvFina(c, tela, { x: T[0], z: T[1], giro: -.045, w: 23.6, borda: .34, queixo: .6, d: .9, cor: "#0a0a0d", y: 1.9, pe: "arco", canto: .16 });
  k.clarao(c, 44, 28, T[0], 10, -22.6, "#3f7cff", .8); k.clarao(c, 30, 14, T[0], 3, -22.5, "#8a5cff", .6); k.caixa(t.g, .22, .1, .04, luz("#dfe6f2", 1), 0, t.base + .22, .01, null, .02);
  k.barraDeSom(c, T[0] + .2, T[1] + 3.6, 17, { giro: -.045, h: 1.15 });
  k.capas(c, -10.6, -9.6, .36, [["#24405f", "FILHO DO INVERNO"], ["#7a2a24", "SANGUE E NEVE"], ["#2f5a44", "FLORESTA"], ["#6a5a2a", "TEMPESTADE"], ["#3a3a42", "DEZ REINOS", -.12]], { cor: "#2a4f96", tarja: "#e9ebee", alto: 6.3 });
  pinheiro(k, c, 15.6, -9.4, 1.02); k.vela(c, 12.9, -2.2, 2.6); k.vela(c, 14.9, -3.4, 4); k.vela(c, 15.3, -.6, 1.6, { r: .85 });
  k.caneca(c, -11.4, 3.4, .7, "#b5483a", "#4a2616"); k.repetir(c, k.gCaixa(.62, .5, .62, .16), plastico("#fff6e8", .8), [[-11.7, 2.25, 3.2, .3], [-11.1, 2.28, 3.7, 1], [-11.2, 2.26, 2.9, .6, .2], [-11.8, 2.3, 3.9, 1.3, -.2]]);
  k.controle(c, CONTROLES.ps4, 6.8, 7.6, -.22, .84, [0, 0]);
  return {
    fundo: "#1c2944", ceu: ["#a9c0ea", "#4a3a34", .68], sol: { cor: "#ffd9ac", forca: 2.1, de: [12, 15, 9], suave: 4 },
    pontos: [["#ff9d4a", 210, 13.6, 6.4, 1, 26], ["#a9c4ff", 170, -14, 14, -4, 38], ["#4f82ff", 70, 2, 19, -17, 26], ["#ffb068", 120, 20, 16, -14, 24], ["#3f8cff", 9, 6.4, 1.6, 4.6, 6]],
    reflexo: { parede: "#4a5f88", mesa: "#4a3830", teto: "#cfdcff", lado: "#8fb0ff", outro: "#ffcf9a", forca: .46 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [T[0] - .4, 9, -6.4], brilho: 130 },
    cabo: { cor: "#141417", plugue: "#141417", raio: .15, caminho: [[-7, .17, -6.6], [-8.4, .17, -9.4], [-6.4, .5, -13.4], [-2, 3.6, -12.6]] },
  };
}
