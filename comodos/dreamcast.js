import { novos, tabuas, impressao, escrever, liso2 } from "../moveis-novos.js";
import * as CONTROLES from "../controles-novos.js";

// Praia de cidade grande vista do apartamento: morros, mar, coqueiros e a calçada de ondas
const praia = () => impressao(900, 800, (g, w, h) => {
  const c = g.createLinearGradient(0, 0, 0, 430); [[0, "#1f8ae0"], [.7, "#8ad4f4"], [1, "#e4f6f2"]].forEach(([p, q]) => c.addColorStop(p, q)); g.fillStyle = c; g.fillRect(0, 0, w, 430); g.fillStyle = "#ffffff"; [[170, 110, 90], [250, 92, 70], [620, 160, 100], [700, 142, 70]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, r * .3, 0, 0, 7); g.fill(); });
  const morro = (cor, pts) => { g.fillStyle = cor; g.beginPath(); g.moveTo(...pts[0]); pts.slice(1).forEach((p) => (p.length === 4 ? g.quadraticCurveTo(...p) : g.lineTo(...p))); g.fill(); }; morro("#6fa8b8", [[0, 430], [0, 350], [90, 300, 190, 380], [260, 330, 340, 430]]); morro("#4f8f6e", [[430, 430], [470, 350, 560, 350], [590, 330, 620, 230], [660, 160, 715, 236], [750, 330, 790, 372], [850, 380, w, 430]]); morro("#6aa67c", [[640, 430], [650, 300, 664, 232], [686, 190, 706, 236], [700, 330, 690, 430]]);
  const m = g.createLinearGradient(0, 430, 0, 580); m.addColorStop(0, "#1c84b8"); m.addColorStop(1, "#4fd0d0"); g.fillStyle = m; g.fillRect(0, 428, w, 160); g.fillStyle = "#ffffffb0"; [[60, 460, 120], [330, 480, 170], [610, 470, 130], [180, 520, 210], [560, 530, 240]].forEach(([x, y, l]) => g.fillRect(x, y, l, 5)); g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(140, 462); g.lineTo(140, 396); g.lineTo(186, 456); g.fill(); g.fillStyle = "#e0452e"; g.fillRect(118, 462, 66, 9);
  g.fillStyle = "#f6dfa6"; g.beginPath(); g.moveTo(0, h); g.lineTo(0, 580); g.quadraticCurveTo(400, 548, w, 590); g.lineTo(w, h); g.fill(); g.strokeStyle = "#ffffff"; g.lineWidth = 12; g.beginPath(); g.moveTo(0, 580); g.quadraticCurveTo(400, 548, w, 590); g.stroke();
  [[250, 640, "#e0452e", "#fff6e0"], [430, 622, "#ffd23f", "#2f7de0"], [640, 646, "#2aa39a", "#fff6e0"]].forEach(([x, y, a, b]) => { g.fillStyle = "#8a6a4a"; g.fillRect(x - 3, y - 50, 6, 66); [a, b, a, b, a].forEach((q, i) => { g.fillStyle = q; g.beginPath(); g.moveTo(x, y - 78); g.lineTo(x - 60 + i * 24, y - 40); g.lineTo(x - 36 + i * 24, y - 40); g.fill(); }); });
  g.fillStyle = "#f3efe6"; g.fillRect(0, 700, w, 100); g.fillStyle = "#26262b"; for (let i = 0; i < 4; i++) { g.beginPath(); for (let x = 0; x <= w; x += 12) g.lineTo(x, 716 + i * 26 + Math.sin(x / 34) * 9); for (let x = w; x >= 0; x -= 12) g.lineTo(x, 728 + i * 26 + Math.sin(x / 34) * 9); g.fill(); }
  [[90, 800, 330, -1], [800, 800, 290, 1]].forEach(([x, y, topo, l]) => { g.strokeStyle = "#8a6440"; g.lineWidth = 22; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * 8, (y + topo) / 2, x - l * 34, topo); g.stroke(); [[-170, 60], [-150, -40], [-60, -110], [60, -112], [150, -40], [170, 60]].forEach(([a, b], i) => { g.fillStyle = i % 2 ? "#2f8a4a" : "#25703c"; const X = x - l * 34; g.beginPath(); g.moveTo(X, topo); g.quadraticCurveTo(X + a * .5, topo + b - 60, X + a, topo + b + 26); g.quadraticCurveTo(X + a * .5, topo + b + 6, X, topo); g.fill(); }); });
});
// Prancha com riscos e flores
const desenhoDaPrancha = () => impressao(300, 1200, (g, w, h) => { g.fillStyle = "#fff6e0"; g.fillRect(0, 0, w, h); [["#ff7a3c", 0, 330], ["#ffd23f", 330, 90], ["#1fa8b0", 420, 60]].forEach(([c, y, a]) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y - 90 * (y > 0)); g.lineTo(w, y + a - 90); g.lineTo(0, y + a); g.fill(); }); g.fillStyle = "#1fa8b0"; g.fillRect(0, 980, w, 60); g.fillStyle = "#ff7a3c"; g.fillRect(0, 1060, w, 140); [[90, 170, 46], [212, 100, 34], [204, 700, 52], [100, 840, 38]].forEach(([x, y, r]) => { g.fillStyle = y > 500 ? "#ff6f9c" : "#fff6e0"; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(x + Math.cos(i * 1.257) * r * .6, y + Math.sin(i * 1.257) * r * .6, r * .5, r * .34, i * 1.257, 0, 7); g.fill(); } g.fillStyle = "#ffd23f"; g.beginPath(); g.arc(x, y, r * .24, 0, 7); g.fill(); }); g.fillStyle = "#c9a878"; g.fillRect(w / 2 - 3, 0, 6, h); });

// Apartamento na praia no verão de 2000: janela aberta, prancha, água de coco e internet pela linha do telefone.
export default function veraoDoisMil(kit, tela) {
  const k = novos(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k;
  k.parede(c, liso2(512, 512, (g, w) => { g.fillStyle = "#f59a72"; g.fillRect(0, 0, w, w); g.fillStyle = "#f7a47e"; for (let i = 0; i < 90; i++) { g.globalAlpha = .35; g.beginPath(); g.ellipse((i * 197) % w, (i * 131) % w, 40, 16, .4, 0, 7); g.fill(); } g.globalAlpha = 1; }));
  k.mesa(c, tabuas({ cores: ["#3aa6ac", "#41b0b4", "#339ca3"], escuro: "#1d6f78", claro: "#7fd4d0", n: 4, semente: 44, fresta: .7 }), { baixo: "#2a858c", rough: .5, puxador: "#fff3d6" });
  k.janela(c, 17.6, 15.6, -13.6, 8.4, -22.8, praia(), { cor: "#fff8ea", forca: 1.12, travessa: .56 });
  k.prancha(c, 21, -21.4, -.07, desenhoDaPrancha(), { h: 26, w: 6.4 });
  // TV clara com os alto-falantes dos lados
  const claro = plastico("#cdc9c0", .4, .06), t = k.televisor(c, tela, { x: 3.4, z: -8.6, giro: -.08, w: 22.4, h: 15.2, d: 12.8, tela: [14.4, 10.8, 0, 8.7], corpo: claro, aro: plastico("#4a4a52", .4), canto: 1.5, quina: .5, abaulado: .22 });
  [-9.3, 9.3].forEach((x) => { k.caixa(t, 2.5, 11, .14, plastico("#8f8d8c", .5), x, 2.9, .02, null, .8); k.repetir(t, k.gCaixa(1.9, .1, .06, .02), plastico("#6a6a70", .5), Array.from({ length: 22 }, (_, i) => [x, 3.8 + i * .42, .17])); }); k.letreiro(t, "PRAIA 29", .46, "#4a4a52", 2.2, 1.7, .04, { de: "frente", espaco: 4 }); k.caixa(t, .3, .3, .1, luz("#46e05a", 1.1), 6.2, 1.56, .04, null, .06); k.repetir(t, k.gCaixa(.6, .3, .2, .08), plastico("#8f8d8c", .4), [-2.6, -1.7, -.8].map((x) => [x, 1.55, .04]));
  const av = k.plugues(t, -6.6, 1.75, .04, ["#e8b71e", "#e9e6df", "#c22a22"], -1);
  // Lembranças da praia, o táxi de brinquedo e o telefone que liga o console à internet
  k.coco(c, 13.2, 2.8, { t: 1.04 }); k.oculos(c, -10.4, 4.8, .5, "#ff5a3c"); k.taxi(c, -12.6, -1.4, .62, .92); k.telefone(c, 16.6, -5.6, -.42, "#f2e8d4"); k.espada(c, -17.4, -9.6, "#fff3dc", { t: 1.05, semente: 12 });
  k.lata(c, -9.4, -8.6, "#1f8a48", "#ffd23f", "GUARANÁ"); 
  const fio = k.controle(c, CONTROLES.dreamcast, 6.6, 7.8, -.2, .84, [.55, 1.8]);
  return {
    fundo: "#d98a66", ceu: ["#fff6e4", "#6fc0c0", 1.02], sol: { cor: "#fff0d0", forca: 2.7, de: [-12, 17, 8], suave: 3 },
    pontos: [["#8adcff", 170, -15, 15, 2, 42], ["#ffc48a", 130, 17, 16, 4, 40]],
    reflexo: { parede: "#f7ab88", mesa: "#3fa9ae", teto: "#ffffff", lado: "#cdeeff", outro: "#ffe0b8", forca: .4 },
    vista: { x: .4, y: 7.2, z: -4, alto: 28, largo: 28.5, elev: .27, nitido: 15 },
    tv: { frente: [2.4, 9, -11.2], brilho: 120 },
    cabo: { cor: "#1c1a20", caminho: [[-6.8, .19, -3.2], [-8.4, .19, -1.4], [-9, .19, -3.6], ...av] },
    controle: { cor: "#d9d6cf", plugue: "#cfccc5", raio: .14, caminho: [[4.8, .17, 5.2], ...fio] },
  };
}
