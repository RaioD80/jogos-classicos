import { tabuas, impressao, escrever } from "../moveis-novos.js";
import { antigos } from "../moveis-antigos.js";

// Arco pintado na parede, do chão ao teto, como se usava em 1972
const arco = () => impressao(1480, 840, (g, w, h) => {
  g.fillStyle = "#1f6166"; g.fillRect(0, 0, w, h); const x = 810, y = 700; [[620, "#f2dfb4"], [570, "#e3a62e"], [518, "#d8652a"], [466, "#9a3a24"], [414, "#4a2419"], [362, "#1b5358"]].forEach(([r, c]) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
});
const trama = () => impressao(300, 360, (g, w, h) => { g.fillStyle = "#a8834a"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 6) for (let x = (y / 6 % 2) * 4; x < w; x += 8) { g.fillStyle = ["#d9b878", "#6a4a24", "#c39a58"][(x * 3 + y) % 3]; g.fillRect(x, y, 5, 3); } });
// Folhas de plástico dos outros jogos
const casarao = () => impressao(760, 600, (g, w, h) => {
  const c = g.createLinearGradient(0, 0, 0, h); c.addColorStop(0, "#1c1650"); c.addColorStop(.7, "#5a2f7a"); c.addColorStop(1, "#8a4a6a"); g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = "#ffe9a8"; g.beginPath(); g.arc(596, 120, 62, 0, 7); g.fill(); g.fillStyle = "#14102a"; g.fillRect(130, 236, 430, 320); g.fillRect(190, 130, 110, 140); g.fillRect(420, 170, 90, 110);
  [[110, 240, 345, 120, 580, 240], [176, 134, 245, 44, 314, 134], [406, 174, 465, 96, 524, 174]].forEach(([a, b, d, e, f, i]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(d, e); g.lineTo(f, i); g.fill(); }); g.fillStyle = "#ffc14a"; [[170, 300], [260, 300], [390, 300], [480, 300], [170, 420], [480, 420], [222, 176], [446, 210]].forEach(([a, b]) => g.fillRect(a, b, 44, 62)); g.fillStyle = "#6a2f1c"; g.fillRect(308, 430, 76, 126); g.fillStyle = "#241a3a"; g.fillRect(0, 548, w, 52);
  g.strokeStyle = "#14102a"; g.lineWidth = 12; [[660, 560, 640, 380], [640, 380, 700, 290], [646, 430, 590, 360], [640, 380, 610, 300]].forEach(([a, b, d, e]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(d, e); g.stroke(); });
});
const pista = () => impressao(760, 600, (g, w, h) => {
  g.fillStyle = "#eef6fa"; g.fillRect(0, 0, w, h); g.fillStyle = "#a9d3e6"; g.fillRect(0, 0, w, 74); g.strokeStyle = "#3d86b8"; g.lineWidth = 30; g.lineJoin = g.lineCap = "round"; g.beginPath(); g.moveTo(90, 90); [[240, 190], [130, 300], [330, 380], [520, 260], [650, 380], [500, 500], [680, 560]].forEach((p) => g.lineTo(...p)); g.stroke(); g.fillStyle = "#1f6a3e"; [[330, 150], [420, 200], [60, 420], [200, 470], [400, 470], [600, 160], [690, 240], [560, 420]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, y - 70); g.lineTo(x + 36, y + 20); g.lineTo(x - 36, y + 20); g.fill(); });
});
const placar = () => impressao(520, 660, (g, w, h) => {
  g.fillStyle = "#fdf7e2"; g.fillRect(0, 0, w, h); g.strokeStyle = "#3a8a8f"; g.lineWidth = 3; for (let y = 190; y < h - 20; y += 74) { g.beginPath(); g.moveTo(30, y); g.lineTo(w - 30, y); g.stroke(); } g.beginPath(); g.moveTo(w / 2, 120); g.lineTo(w / 2, h - 30); g.stroke(); escrever(g, "PLACAR", w / 2, 66, 320, 78, "#c8502a", 900);
  g.font = "800 52px 'Comic Sans MS', Gabarito, sans-serif"; g.textAlign = "center"; g.fillStyle = "#2a3a6a"; g.fillText("RITA", w * .26, 162); g.fillText("PAULO", w * .74, 162); g.strokeStyle = "#2a3a6a"; g.lineWidth = 7; g.lineCap = "round"; const r = (x, y, n) => { for (let i = 0; i < Math.min(n, 4); i++) { g.beginPath(); g.moveTo(x + i * 19, y); g.lineTo(x + i * 19 - 4, y + 46); g.stroke(); } if (n > 4) { g.beginPath(); g.moveTo(x - 12, y + 38); g.lineTo(x + 72, y + 6); g.stroke(); } };
  r(90, 204, 5); r(330, 204, 5); r(90, 278, 5); r(330, 278, 3); r(90, 352, 2);
});

// Sala de 1972: arco pintado na parede, relógio de sol, lâmpada de lava e tudo o que vinha na caixa do jogo.
export default function sala72(kit, tela) {
  const k = antigos(kit), c = k.camada(0, 0), { plastico, liso, metal, mapa } = k, nogueira = { cores: ["#6e3c1f", "#794424", "#64351a"], escuro: "#34170a", claro: "#a5683a" };
  k.parede(c, impressao(64, 64, (g) => { g.fillStyle = "#1f6166"; g.fillRect(0, 0, 64, 64); }), { u: 20 }); k.chapa(c, 50, 28.4, mapa(arco(), .9), 0, 13.6, -22.96, { sombra: false }); k.mesa(c, tabuas({ ...nogueira, n: 4, semente: 72 }), { baixo: "#45230f", puxador: "#d8ab4c", rough: .32 });
  // TV de móvel: caixa de nogueira, tela arredondada e o tecido do alto-falante
  const ouro = metal("#d3a13c", .28), t = k.televisor(c, tela, { x: 3.4, z: -8.8, giro: -.1, w: 21.4, h: 14.8, d: 12.4, tela: [13.4, 10.1, -2.7, 7.8], corpo: mapa(tabuas({ ...nogueira, n: 1, semente: 31 }), .3), aro: plastico("#efe3c6", .36), miolo: plastico("#151417", .45), canto: .5, abaulado: .8 });
  k.caixa(t, 4.9, 12.6, .12, ouro, 7.6, 1.1, .02, null, .06); k.caixa(t, 4.6, 12.3, .14, plastico("#1d1a19", .4), 7.6, 1.25, .04, null, .05); k.chapa(t, 4.1, 4.9, mapa(trama(), .95), 7.6, 4.1, .2, { sombra: false }); [[11.4, 1.3, ["2", "4", "5", "7", "9", "11", "13"]], [8.3, .9, ["U", "14", "28", "42", "56"]]].forEach(([y, r, n]) => k.seletor(t, 7.6, y, r, n, { cor: "#2a211b" }));
  k.letreiro(t, "SIRIUS 19", .46, "#e6c27a", -7.2, 1.45, .06, { de: "frente", espaco: 5, italico: true }); k.antena(t, -2, 14.8, -7, { t: .7 }); const av = k.plugues(t, -8.6, 1.5, .1, ["#c8c4ba"]);
  k.relogioSol(c, -17.4, 14.4, -22.7, 4.5); k.lampadaDeLava(c, -12.2, -8.2, { t: 1.06 });
  // Folhas de plástico dos outros jogos, uma em pé e outra na mesa
  const atras = k.grupo(c, 18.6, 0, -9.4, -.24); atras.rotation.x = -.16; k.chapa(atras, 9.4, 7.4, mapa(casarao(), .16), 0, 3.75, 0); const f = k.chapa(c, 7.6, 6, mapa(pista(), .16), 15.4, .05, 1.6, { rx: -Math.PI / 2, rz: -.22 }); f.castShadow = false;
  // O que vinha na caixa: dados, fichas, dinheiro de brinquedo e a folha do placar
  const p = k.grupo(c, -12.2, 0, 4.6, .3); k.chapa(p, 5.6, 7.1, mapa(placar(), .85), 0, .04, 0, { rx: -Math.PI / 2 }); k.lapisSolto(p, 2.6, 1.5, 1.1); k.dado(c, -7.6, 8.2, .5, 1.05); k.dado(c, -9.2, 9.6, -.3, 1.05, "#d8452e"); k.fichas(c, 11.6, 5.8, 5, "#c8342a"); k.fichas(c, 13.2, 6.7, 3, "#2f62b8"); k.fichas(c, 11.9, 7.5, 2, "#f0ead8"); k.dinheirinho(c, 14.8, 9.2, .2);
  kit.controleDaMesa = { camada: k.camada(0, 0), lugar: [0, 0, 0, 1] }; // só o modelo com controles soltos usa
  return {
    fundo: "#16393c", ceu: ["#fff0d6", "#5a4a34", .86], sol: { cor: "#fff0d4", forca: 2.4, de: [-11, 18, 12], suave: 3.6 },
    pontos: [["#ff9a4a", 210, -11.6, 7.5, -4.6, 30], ["#ffdcae", 170, 15, 16, 4, 44], ["#fff2dc", 110, 2, 20, 9, 50]],
    reflexo: { parede: "#5a9a98", mesa: "#5e3420", teto: "#fff2dc", lado: "#ffd9a0", outro: "#cfe6de", forca: .46 },
    vista: { x: .6, y: 7, z: -4, alto: 27.5, largo: 29, elev: .28, nitido: 15 },
    tv: { frente: [2, 8, -11.2], brilho: 130 },
    cabo: { cor: "#2a1a10", caminho: [[-5.6, .19, -4.8], ...av] },
  };
}
