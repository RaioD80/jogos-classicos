import { tabuas, impressao, escrever, liso2 } from "../moveis-novos.js";
import { antigos } from "../moveis-antigos.js";
import { coleco } from "../controles-antigos.js";
import { sorteio } from "../pecas.js";

// Tábuas velhas deitadas, umas pintadas e outras não, com pregos e frestas
const tabuasVelhas = () => liso2(1024, 1024, (g, w) => {
  const r = sorteio(31), N = 8, H = w / N; for (let i = 0; i < N; i++) {
    const y = i * H, c = ["#7d6a58", "#4f7f86", "#87735f", "#75624f", "#5b8a8c", "#8b7762", "#7a6653", "#a8884e"][i], f = g.createLinearGradient(0, y, 0, y + H); f.addColorStop(0, c); f.addColorStop(.86, c); f.addColorStop(1, "#33291f"); g.fillStyle = f; g.fillRect(0, y, w, H); g.fillStyle = "#14100c"; g.fillRect(0, y + H - 7, w, 7);
    for (let j = 0; j < 22; j++) { const b = y + 8 + r() * (H - 26); g.strokeStyle = j % 2 ? "#2a2018" : "#d8c4a0"; g.globalAlpha = .1 + r() * .16; g.lineWidth = 1.5 + r() * 3; g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, b + Math.sin(x / w * 6.2832 * (1 + j % 3) + j) * 4); g.stroke(); } g.globalAlpha = 1;
    const corte = 120 + ((i * 397) % 780); g.fillStyle = "#1a140e"; g.fillRect(corte, y, 5, H - 6); [corte - 26, corte + 30].forEach((x) => [y + 26, y + H - 34].forEach((b) => { g.fillStyle = "#1c1814"; g.beginPath(); g.arc(x, b, 7, 0, 7); g.fill(); g.fillStyle = "#a8a8a8"; g.beginPath(); g.arc(x - 1, b - 2, 4, 0, 7); g.fill(); }));
  }
});
// Noite de lua cheia vista da janela, com uma coruja no galho
const noite = () => impressao(620, 560, (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); [[0, "#0a1446"], [.6, "#2a4c9a"], [1, "#6a8fd0"]].forEach(([p, c]) => f.addColorStop(p, c)); g.fillStyle = f; g.fillRect(0, 0, w, h); const r = sorteio(6); for (let i = 0; i < 70; i++) { g.fillStyle = i % 4 ? "#dfe8ff" : "#fff3b0"; g.globalAlpha = .5 + r() * .5; g.beginPath(); g.arc(r() * w, r() * h * .7, 1.4 + r() * 2.2, 0, 7); g.fill(); } g.globalAlpha = 1;
  const X = w * .66, Y = h * .3; [[150, .1], [120, .16], [98, .26]].forEach(([q, a]) => { g.globalAlpha = a; g.fillStyle = "#fff6d0"; g.beginPath(); g.arc(X, Y, q, 0, 7); g.fill(); }); g.globalAlpha = 1; g.fillStyle = "#fff6d8"; g.beginPath(); g.arc(X, Y, 82, 0, 7); g.fill(); g.fillStyle = "#e4d6ac"; [[-26, -20, 18], [22, 10, 24], [-14, 36, 13], [40, -34, 9]].forEach(([a, b, q]) => { g.beginPath(); g.arc(X + a, Y + b, q, 0, 7); g.fill(); });
  [["#1f3a70", 120, .9], ["#142850", 74, 2.3]].forEach(([c, a, s]) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 10) g.lineTo(x, h - a - Math.sin(x / 90 + s) * 26 - Math.abs(Math.sin(x / 17)) * 24); g.lineTo(w, h); g.fill(); }); g.fillStyle = "#ffd06a"; [[96, 508], [122, 508], [470, 520]].forEach(([x, y]) => g.fillRect(x, y, 13, 14));
  g.strokeStyle = "#0c1630"; g.lineWidth = 20; g.lineCap = "round"; g.beginPath(); g.moveTo(-10, 352); g.quadraticCurveTo(130, 338, 292, 366); g.stroke(); g.fillStyle = "#0c1630"; g.beginPath(); g.ellipse(176, 288, 40, 58, 0, 0, 7); g.fill(); [[146, 236], [206, 236]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 12, y + 16); g.lineTo(x, y - 18); g.lineTo(x + 12, y + 16); g.fill(); }); [158, 194].forEach((x) => { g.fillStyle = "#ffd84a"; g.beginPath(); g.arc(x, 262, 14, 0, 7); g.fill(); g.fillStyle = "#0c1630"; g.beginPath(); g.arc(x, 262, 7, 0, 7); g.fill(); });
});
const placa = () => impressao(720, 500, (g, w, h) => { g.fillStyle = "#b98a54"; g.fillRect(0, 0, w, h); const r = sorteio(4); for (let i = 0; i < 40; i++) { g.strokeStyle = "#8a6034"; g.globalAlpha = .3; g.lineWidth = 2 + r() * 4; g.beginPath(); const y = r() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 14, w * .6, y - 14, w, y + 6); g.stroke(); } g.globalAlpha = 1; escrever(g, "CLUBE", w / 2, 116, w * .7, 150, "#c8281e", 900); escrever(g, "SECRETO", w / 2, 250, w * .82, 138, "#c8281e", 900); escrever(g, "SÓ ENTRA COM SENHA", w / 2, 384, w * .84, 66, "#1f3a70", 900); });
const gibi = () => impressao(1100, 760, (g, w, h) => {
  g.fillStyle = "#fff6e0"; g.fillRect(0, 0, w, h); const q = (x, y, l, a, c, fn) => { g.save(); g.beginPath(); g.rect(x, y, l, a); g.clip(); g.fillStyle = c; g.fillRect(x, y, l, a); fn(x, y, l, a); g.restore(); g.strokeStyle = "#1b1b2a"; g.lineWidth = 7; g.strokeRect(x, y, l, a); };
  const raios = (c) => (x, y, l, a) => { g.fillStyle = c; for (let i = 0; i < 12; i++) { const b = i * .5236; g.beginPath(); g.moveTo(x + l / 2, y + a / 2); g.arc(x + l / 2, y + a / 2, l, b, b + .26); g.fill(); } }, fala = (x, y, s, t) => { g.fillStyle = "#ffffff"; g.strokeStyle = "#1b1b2a"; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, s, s * .5, 0, 0, 7); g.fill(); g.stroke(); escrever(g, t, x, y + 4, s * 1.6, 44, "#1b1b2a", 900); };
  q(30, 30, 490, 330, "#ffd23a", (...p) => { raios("#ff9a2a")(...p); escrever(g, "ZUM!", 275, 200, 360, 150, "#d8281e", 900); }); q(30, 390, 230, 340, "#4a9ae0", (x, y) => { g.fillStyle = "#fff6d8"; g.beginPath(); g.arc(x + 160, y + 80, 44, 0, 7); g.fill(); g.fillStyle = "#1f3a70"; g.fillRect(x, y + 240, 230, 100); fala(x + 104, y + 176, 84, "OI?"); }); q(290, 390, 230, 340, "#e85a8a", raios("#ff8ab0")); q(580, 30, 490, 200, "#5ac07a", (x, y) => { g.fillStyle = "#2a7a4a"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(x + i * 96, y + 200, 70, 0, 7); g.fill(); } fala(x + 330, y + 70, 120, "CORRE!"); }); q(580, 260, 490, 470, "#3a2f8a", (x, y) => { raios("#4f42b0")(x, y, 490, 470); g.fillStyle = "#ff6a2a"; g.beginPath(); g.arc(x + 245, y + 250, 120, 0, 7); g.fill(); g.fillStyle = "#ffd23a"; g.beginPath(); g.arc(x + 245, y + 250, 76, 0, 7); g.fill(); escrever(g, "BUM!", x + 245, y + 256, 380, 160, "#ffffff", 900); });
});

// Casa na árvore em 1982, numa noite de lua: lampião, pote de vagalumes, rádio de mão e uma TV pequena com o fio que sobe pelo tronco.
export default function casinha82(kit, tela) {
  const k = antigos(kit), c = k.camada(0, 0), { plastico, liso, metal, letreiro } = k, folhas = ["#3f8a44", "#5aa850", "#2c6a3a", "#7cc05a"];
  k.parede(c, tabuasVelhas(), { u: 22 }); k.mesa(c, tabuas({ cores: ["#a8784a", "#b38354", "#9c6e42"], escuro: "#4a2e18", claro: "#d8ac78", n: 6, semente: 52 }), { baixo: "#4a3220", puxador: "#8a8f98", rough: .62 });
  k.janela(c, 11.4, 9.8, -13.4, 8.6, -22.9, noite(), { cor: "#8a6844", forca: .92 });
  // TV pequena e vermelha, com antena
  const verm = plastico("#c9302a", .24, .02), t = k.televisor(c, tela, { x: 3.6, z: -8.8, giro: -.1, w: 19.8, h: 14.4, d: 11, tela: [11.9, 9.1, -2.2, 7.7], corpo: verm, aro: plastico("#e9e6de", .34), canto: 1.7, abaulado: .55 });
  k.seletor(t, 7, 10.9, 1.26, ["2", "4", "5", "7", "9", "11", "13"], { cor: "#1b1b1f" }); [[6.2, 7.9], [7.8, 7.9]].forEach(([x, y]) => { k.deitado(k.tubo(t, .46, .5, plastico("#1b1b1f", .4), x, y, .08)); k.deitado(k.tubo(t, .3, .04, metal("#d9dce0", .25), x, y, .58)); }); k.grade(t, 9, 7, 2.5, .12, { passo: .34, w: 2.8, h: .13, m: liso("#4a100c", .7), emLinha: false, x0: 7 }); letreiro(t, "COMETA", .5, "#fff3d6", -2, 1.5, .06, { de: "frente", espaco: 8, peso: 900 }); k.antena(t, 0, 14.4, -5, { t: .8 }); const av = k.plugues(t, -7.4, 1.8, .1, ["#c8c4ba"], -1);
  // O tronco que atravessa a casa, folhas, luzinhas e a placa do clube
  k.galho(c, [[27, -6, -19], [24.4, 6, -20], [23.6, 15, -20.6], [19, 24, -21], [15, 32, -21]], 2.2); k.galho(c, [[24, 12, -20], [18.4, 18.4, -20], [10, 20.8, -20.4], [0, 20.2, -21], [-6, 21.6, -21.4]], .82); k.folhagem(c, [[19.6, 21, -18.4, 3.6, 12], [13, 22, -18.6, 2.6, 10], [5, 22.2, -19, 2.4, 9], [-2.6, 22.4, -19.4, 2.6, 9], [23, 16.4, -17.4, 4, 11]], folhas, { tam: 1.25, semente: 12, abre: 1.7 });
  k.lampadas(c, [[-24, 20.6, -20], [-14, 19, -19.4], [-4, 18.4, -18.6], [7, 18.6, -18.2], [17, 17.6, -18.4], [24, 18.6, -18.6]], 17, ["#ffd25a", "#ff6a4a", "#6adf8a", "#6ab8ff"], { r: .3, forca: 1.9 });
  k.quadro(c, 6.6, 4.6, placa(), 18.6, 11.6, -21.6, { giro: -.05, moldura: plastico("#6a4426", .8, .2) });
  k.lampiao(c, -12.6, -7.4, { t: .98 }); k.walkieTalkie(c, -17.6, -1.6, .42); k.poteDeVagalumes(c, 15.4, -3.4, 1.16); k.revista(c, 15, 6.6, -.32, gibi(), { w: 9.6, h: 6.6 }); k.estilingue(c, -15.6, 7.2, .7);
  const fio = k.controle(c, coleco, -7.4, 8.5, .34, .98, [.4, 2.7]);
  return {
    fundo: "#0d1a2c", ceu: ["#a8c0f0", "#2a2018", .56], sol: { cor: "#b8ccff", forca: 1.5, de: [-15, 17, 11], suave: 5 },
    pontos: [["#ffb65e", 420, -12.2, 5.6, -3.4, 36], ["#ccff72", 150, 14.8, 5, .4, 20], ["#ffd8a8", 190, 3, 18, 12, 50]],
    reflexo: { parede: "#56646c", mesa: "#8a6440", teto: "#27364e", lado: "#ffcb86", outro: "#8fb0ea", forca: .42 },
    vista: { x: .6, y: 7, z: -4, alto: 27.5, largo: 29, elev: .27, nitido: 15 },
    tv: { frente: [3, 8, -11], brilho: 130 },
    cabo: { cor: "#15151a", caminho: [[-5.6, .19, -4.2], [-7.4, .19, -5.4], [-6.6, .19, -6.8], ...av] },
    controle: { cor: "#111114", raio: .08, mola: [.24, 30], caminho: [[-10, .34, 2.4], [-9.4, .34, 4.4], ...fio.map(([x, y, z]) => [x, Math.max(.34, y), z])] },
  };
}
