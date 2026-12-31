import { Shape, DoubleSide } from "../lib/three.js";
import { textura } from "../pecas.js";
import { tabuas, impressao, escrever, mobilia, liso2, listras, cartaz } from "../moveis.js";
import * as CONTROLES from "../controles.js";

const papelNuvens = () => liso2(768, 512, (g, w, h) => {
  g.fillStyle = "#7fbfe2"; g.fillRect(0, 0, w, h);
  const nuvem = (x, y, t) => { g.fillStyle = "#a9d9f0"; [[0, 0, 46], [-46, 12, 32], [48, 12, 34], [14, -18, 34]].forEach(([a, b, r]) => { g.beginPath(); g.arc(x + a * t, y + b * t + 7 * t, r * t, 0, 7); g.fill(); }); g.fillStyle = "#e9f7fd"; [[0, 0, 44], [-46, 12, 28], [48, 12, 30], [14, -18, 32]].forEach(([a, b, r]) => { g.beginPath(); g.arc(x + a * t, y + b * t, r * t, 0, 7); g.fill(); }); };
  nuvem(180, 130, 1); nuvem(560, 390, 1.15); const estrela = (x, y, r) => { g.fillStyle = "#fff2a8"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); };
  estrela(560, 120, 18); estrela(180, 390, 20); estrela(380, 260, 13);
});
// Vista da janela de dia: morros, casas e uma pipa.
const bairro = () => textura(700, 700, (g, w, h) => {
  const c = g.createLinearGradient(0, 0, 0, h * .75); c.addColorStop(0, "#58b4ee"); c.addColorStop(1, "#dcf4fb"); g.fillStyle = c; g.fillRect(0, 0, w, h);
  g.fillStyle = "#ffffff"; [[150, 150, 1.2], [500, 240, .9]].forEach(([x, y, t]) => [[0, 0, 40], [44, 10, 30], [-42, 12, 28], [10, -20, 28]].forEach(([a, b, r]) => { g.beginPath(); g.arc(x + a * t, y + b * t, r * t, 0, 7); g.fill(); }));
  g.fillStyle = "#8cc98a"; g.beginPath(); g.moveTo(0, 480); g.quadraticCurveTo(180, 330, 380, 450); g.quadraticCurveTo(560, 360, w, 470); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.fillStyle = "#5fae62"; g.beginPath(); g.moveTo(0, 560); g.quadraticCurveTo(300, 470, w, 560); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  const casa = (x, y, l, a, p, t) => { g.fillStyle = p; g.fillRect(x, y, l, a); g.fillStyle = t; g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x + l / 2, y - l * .42); g.lineTo(x + l + 14, y); g.fill(); g.fillStyle = "#5b7f96"; g.fillRect(x + l * .16, y + a * .25, l * .22, a * .28); g.fillStyle = "#8a4a2a"; g.fillRect(x + l * .58, y + a * .3, l * .22, a * .7); };
  casa(60, 560, 150, 130, "#f6d9a8", "#c4552d"); casa(260, 540, 130, 150, "#f7f1e4", "#a84a2a"); casa(470, 565, 160, 130, "#bfe0d8", "#c4552d");
  g.fillStyle = "#3d8a48"; [[430, 560, 48], [230, 600, 34], [650, 590, 46]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
  g.save(); g.translate(330, 190); g.rotate(.35); [["#e8432f", 0], ["#ffd23f", 1], ["#2f7de0", 2], ["#ffffff", 3]].forEach(([q, i]) => { g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.lineTo(...[[0, -62], [48, 0], [0, 62], [-48, 0]][i]); g.lineTo(...[[48, 0], [0, 62], [-48, 0], [0, -62]][i]); g.fill(); }); g.strokeStyle = "#e8432f"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 62); g.bezierCurveTo(40, 110, -40, 140, 10, 200); g.stroke(); g.restore();
  g.strokeStyle = "#ffffffc0"; g.lineWidth = 2; g.beginPath(); g.moveTo(330, 190); g.quadraticCurveTo(300, 420, 160, 560); g.stroke();
});
const cartazFoguete = () => cartaz("#1c2f6b", (g, w) => {
  g.fillStyle = "#ffffff"; [[60, 70], [330, 60], [370, 200], [50, 250], [100, 380], [350, 350], [210, 40]].forEach(([x, y], i) => { g.beginPath(); g.arc(x, y, 3 + i % 3 * 2, 0, 7); g.fill(); });
  g.fillStyle = "#f2b63c"; g.beginPath(); g.arc(330, 130, 44, 0, 7); g.fill(); g.strokeStyle = "#ffe3a3"; g.lineWidth = 10; g.beginPath(); g.ellipse(330, 130, 74, 16, -.35, 0, 7); g.stroke();
  g.save(); g.translate(w / 2 - 20, 250); g.rotate(.35); g.fillStyle = "#e8432f"; g.beginPath(); g.moveTo(-34, 60); g.lineTo(-78, 118); g.lineTo(-30, 104); g.moveTo(34, 60); g.lineTo(78, 118); g.lineTo(30, 104); g.fill(); g.fillStyle = "#f7f1e4"; g.beginPath(); g.moveTo(0, -150); g.bezierCurveTo(66, -80, 58, 40, 34, 110); g.lineTo(-34, 110); g.bezierCurveTo(-58, 40, -66, -80, 0, -150); g.fill(); g.fillStyle = "#e8432f"; g.beginPath(); g.moveTo(0, -150); g.bezierCurveTo(30, -118, 42, -92, 47, -70); g.lineTo(-47, -70); g.bezierCurveTo(-42, -92, -30, -118, 0, -150); g.fill(); g.fillStyle = "#58b4ee"; g.beginPath(); g.arc(0, -14, 24, 0, 7); g.fill(); g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(-24, 112); g.lineTo(0, 190); g.lineTo(24, 112); g.fill(); g.restore();
}, "RUMO À LUA", "#ffe3a3");
const capaCaderno = () => impressao(430, 550, (g, w, h) => {
  g.fillStyle = "#e8432f"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(0, 380); g.lineTo(w, 250); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.fillStyle = "#2f7de0"; g.beginPath(); g.moveTo(0, 460); g.lineTo(w, 330); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  g.fillStyle = "#fffaf0"; g.beginPath(); g.roundRect(70, 110, w - 130, 130, 14); g.fill(); escrever(g, "CADERNO", w / 2 + 5, 152, 230, 50, "#1c2f6b"); g.fillStyle = "#9aa7c8"; g.fillRect(100, 188, w - 190, 4); g.fillRect(100, 214, w - 190, 4);
});

// Quarto de criança em 1988, manhã de sol: TV pequena, antena com palha de aço e brinquedos.
export default function quartoDeCrianca(kit, tela) {
  const k = mobilia(kit), c = k.camada(0, 0), { plastico, liso, metal } = k;
  k.parede(c, papelNuvens(), { u: 17, v: 11.3 });
  k.mesa(c, tabuas({ cores: ["#dfb473", "#d6a763", "#e8c081", "#dcae6b"], escuro: "#9a6428", claro: "#fbe6bd", semente: 6, n: 5 }), { baixo: "#e9e2d0", puxador: "#d8432f" });
  k.janela(c, 13, 14.6, 10.6, 8.6, -22.8, bairro(), { cor: "#ffffff", forca: 1.05 });
  const pano = k.mapa(listras(["#ffd64a", "#fff3c4"]), .95, { side: DoubleSide }); k.cortina(c, 5.4, 19, 3.2, 6.4, -21.2, pano, { pregas: 4, fundo: .6 }); k.cortina(c, 5.4, 19, 18, 6.4, -21.2, pano, { pregas: 4, fundo: .6 }); k.tubo(c, .28, 22, plastico("#d8432f", .3), 21.6, 25.2, -21.2).rotation.z = Math.PI / 2;
  k.quadro(c, 7, 9.3, cartazFoguete(), -12.4, 16, -22.8, { giro: -.04 });
  // TV
  const branco = plastico("#efe8d8", .4, .06), t = k.televisor(c, tela, { x: -1.4, z: -8.4, giro: .06, w: 17.6, h: 13.6, d: 12.4, tela: [11.8, 8.9, -1.5, 7.7], corpo: branco, aro: plastico("#33333b", .45), canto: 1.2, quina: .34 });
  k.caixa(t, 2.9, 9.6, .1, plastico("#d9d1be", .5), 6.7, 2.6, .02, null, .25); k.seletor(t, 6.7, 10.4, 1.1, ["2", "4", "5", "7", "9", "11", "13"], { cor: "#d8432f" }); [7.6, 6.1].forEach((y) => k.deitado(k.tubo(t, .5, .5, plastico("#33333b", .4), 6.7, y, .1, null, .5, .1)));
  k.grade(t, 7, 5.3, 3, .12, { passo: .32, w: 2, h: .13, emLinha: false, x0: 6.7 }); k.letreiro(t, "PORTÁTIL 14", .42, "#7d7565", -4.6, 1.6, .02, { de: "frente", espaco: 4 }); const av = k.plugues(t, -7.2, 1.7, .02, ["#e8b71e", "#c22a22"], -1);
  k.antena(t, -1.5, 13.7, -5.4, { t: .8, palha: true });
  [[-7.6, 11.8, "#ffd23f", -.2], [-7.7, 3.4, "#46b07c", .3]].forEach(([x, y, cor, giro]) => { const s = new Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2 + giro, r = i % 2 ? .28 : .62; if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } k.laje(t, s, .03, liso(cor, .35), x, y, .0, null, .005).rotation.x = Math.PI / 2; });
  // Brinquedos e escola
  k.robo(c, 11.2, -8.4, -.4); k.blocos(c, 9.4, -1.6, -.35, [[0, 0, 0, 4, 2, "#d8302a"], [0, 1, 0, 2, 2, "#ffd23f"], [2, 1, 0, 2, 2, "#2f7de0"], [1, 2, 0, 2, 2, "#1f9a4a"], [5, 0, 1, 2, 2, "#2f7de0"]]);
  k.lapis(c, -12.2, -8.6, "#2f7de0", ["#e8504a", "#ffd23f", "#46b07c", "#d76bc0", "#f07a1c", "#4f8bff"]);
  k.caderno(c, -11.6, 1.4, .3, capaCaderno(), { w: 7.4, d: 9.6 }); const l = k.tubo(c, .2, 5.6, plastico("#ffd23f", .4, .02), -9.4, .56, 3.4); l.rotation.set(Math.PI / 2, 0, .9);
  k.gudes(c, [[-6.6, 7.8, .5, "#2f7de0"], [-5.2, 8.7, .42, "#e8432f"], [-7.4, 9.2, .42, "#1f9a4a"]]);
  const fio = k.controle(c, CONTROLES.nes, 7.4, 7.8, -.25, .82, [.46, 1.9]);
  return {
    fundo: "#5c94b4", ceu: ["#dff3ff", "#d9b684", 1.15], sol: { cor: "#fff0cc", forca: 3.1, de: [11, 19, 6], suave: 2.6 },
    pontos: [["#cfe9ff", 150, 9, 15, -14, 34]],
    reflexo: { parede: "#a9d4ea", mesa: "#dfb473", teto: "#ffffff", lado: "#fff2d4", outro: "#e4f5ff", forca: .4 },
    vista: { x: .2, y: 7, z: -4, alto: 27.5, largo: 27.5, elev: .28, nitido: 15 },
    tv: { frente: [-2.8, 8.4, -10.8], brilho: 90 },
    cabo: { cor: "#26252a", caminho: [[-8, .19, -3.6], ...av] },
    controle: { cor: "#26252a", plugue: "#26252a", raio: .13, caminho: [[5.4, .16, 5], ...fio] },
  };
}
