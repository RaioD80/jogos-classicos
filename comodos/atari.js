import { tabuas, impressao, mobilia, liso2 } from "../moveis.js";
import * as CONTROLES from "../controles.js";

// Papel de parede dos anos 70: gomos em laranja, mostarda e marrom.
const papelGomos = () => liso2(512, 512, (g, w) => {
  g.fillStyle = "#d8b06a"; g.fillRect(0, 0, w, w);
  const gomo = (x, y) => [["#6e4424", 128], ["#e6c285", 110], ["#c98a35", 84], ["#ead09a", 56], ["#6e4424", 30]].forEach(([c, r]) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y - r * 1.02); g.bezierCurveTo(x + r * .62, y - r * .72, x + r * 1.02, y - r * .5, x + r * 1.02, y); g.bezierCurveTo(x + r * 1.02, y + r * .5, x + r * .62, y + r * .72, x, y + r * 1.02); g.bezierCurveTo(x - r * .62, y + r * .72, x - r * 1.02, y + r * .5, x - r * 1.02, y); g.bezierCurveTo(x - r * 1.02, y - r * .5, x - r * .62, y - r * .72, x, y - r * 1.02); g.fill(); });
  [[0, 0], [w, 0], [0, w], [w, w], [w / 2, w / 2]].forEach((p) => gomo(...p)); [[w / 2, 0], [0, w / 2], [w, w / 2], [w / 2, w]].forEach(([x, y]) => { g.fillStyle = "#6e4424"; g.beginPath(); g.arc(x, y, 26, 0, 7); g.fill(); g.fillStyle = "#ead09a"; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); });
});
const quadroPraia = () => impressao(640, 420, (g, w, h) => {
  const c = g.createLinearGradient(0, 0, 0, h * .6); c.addColorStop(0, "#e2793a"); c.addColorStop(1, "#ffd98a"); g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = "#fff0c0"; g.beginPath(); g.arc(420, 190, 46, 0, 7); g.fill();
  g.fillStyle = "#8a5a6a"; g.beginPath(); g.moveTo(0, 250); g.lineTo(110, 150); g.lineTo(190, 215); g.lineTo(270, 130); g.lineTo(390, 250); g.fill(); g.fillStyle = "#3f7f8f"; g.fillRect(0, 248, w, 90); g.fillStyle = "#ffe3a0"; for (let i = 0; i < 9; i++) g.fillRect(372 + (i % 3) * 14 - i * 2, 256 + i * 9, 96 - i * 7, 3); g.fillStyle = "#e0b878"; g.fillRect(0, 334, w, 90);
  g.strokeStyle = "#5a3318"; g.lineWidth = 12; g.beginPath(); g.moveTo(96, 390); g.quadraticCurveTo(120, 250, 170, 150); g.stroke(); g.strokeStyle = "#2c6b3a"; g.lineWidth = 14; [[-90, 10], [-60, -46], [10, -60], [78, -30], [84, 34]].forEach(([a, b]) => { g.beginPath(); g.moveTo(170, 150); g.quadraticCurveTo(170 + a * .5, 150 + b - 26, 170 + a, 150 + b + 20); g.stroke(); });
});

// Sala de casa em 1983, no fim da tarde: TV de madeira com seletor de canais e toalhinha de crochê.
export default function salaDeCasa(kit, tela) {
  const k = mobilia(kit), c = k.camada(0, 0), { plastico, liso, metal } = k;
  k.parede(c, papelGomos(), { u: 10.5 });
  k.mesa(c, tabuas({ cores: ["#b87a40", "#aa6d36", "#c28548", "#b0733a"], escuro: "#5a2e10", claro: "#e8b478", semente: 4, n: 5 }), { baixo: "#6b3d1c" });
  k.quadro(c, 9.6, 6.3, quadroPraia(), 13.6, 18.6, -22.7, { moldura: metal("#c9a14a", .35) });
  // TV
  const nogueira = k.mapa(tabuas({ cores: ["#6a3b1c", "#744322"], escuro: "#2c1406", claro: "#a86a38", n: 2, semente: 12, fresta: 0 }), .36), latao = metal("#d6b46a", .28);
  const t = k.televisor(c, tela, { x: 2.6, z: -8, giro: -.08, w: 21, h: 14.6, d: 13, tela: [12.8, 9.7, -2.9, 7.7], corpo: nogueira, aro: metal("#c9c2b2", .3), canto: .7, grossura: 1.2, abaulado: .75 });
  k.caixa(t, 5.4, 12, .1, plastico("#221d1a", .5), 7.1, 1.3, .02, null, .08); k.seletor(t, 7.1, 10.7, 1.5, ["2", "4", "5", "7", "9", "11", "13"]); k.seletor(t, 7.1, 7, 1.5, ["14", "20", "32", "44", "56", "68", "83"]);
  k.grade(t, 9, 5.2, 1.7, .12, { passo: .32, w: 3.8, h: .13, m: latao, emLinha: false, x0: 7.1 }); [6, 8.2].forEach((x) => k.deitado(k.tubo(t, .34, .5, latao, x, 4.95, .1)));
  k.letreiro(t, "TELESTAR", .5, "#e9d6a4", -2.9, 1.5, .02, { de: "frente", espaco: 8 }); k.caixa(t, 20.2, .12, .08, latao, 0, .75, 0, null, .02); const av = k.plugues(t, -8.4, 1.9, .02, ["#e8b71e", "#c22a22"], -1);
  k.croche(t, 4.6, -3, 14.64, -3.1); k.antena(t, -3, 14.66, -4.4, { t: .95 });
  k.vaso(t, 5.6, 14.7, -5, plastico("#e8e0cc", .18, .01), 1.05); k.flores(t, 5.6, 16.8, -5, ["#e8432f", "#f2a23c", "#f6e6c0", "#e8432f", "#f2a23c"]);
  // Objetos
  k.abajur(c, -12.2, -12.4, { base: "#8f5a2a", pano: "#ffb469", forca: 1, t: 1.12 });
  k.telefone(c, -11.2, -2.4, .55, "#a32c20");
  const papel = [k.selo("ESPAÇO", "#24346e", "#ffe25a", (g, w, h) => { g.fillStyle = "#ffffff"; for (let i = 0; i < 24; i++) g.fillRect((i * 83) % w, 80 + (i * 47) % (h - 90), 5, 5); g.fillStyle = "#e8432f"; g.fillRect(150, 170, 60, 40); g.fillRect(170, 140, 20, 40); }), k.selo("LABIRINTO", "#7a1f3a", "#ffd9e4", (g, w, h) => { g.strokeStyle = "#ffb14a"; g.lineWidth = 9; for (let i = 0; i < 4; i++) g.strokeRect(40 + i * 28, 90 + i * 24, w - 80 - i * 56, h - 110 - i * 48); }), k.selo("PESCARIA", "#1f6f6a", "#eafff7", (g, w, h) => { g.fillStyle = "#f2b63c"; g.beginPath(); g.ellipse(170, 180, 60, 30, 0, 0, 7); g.moveTo(220, 180); g.lineTo(270, 150); g.lineTo(270, 210); g.fill(); })];
  k.cartuchos(c, 3.9, .85, 4.2, "#1c1b1e", papel, [[12, -5.4, -.35], [12.2, -5.2, -.15, .86], [11.8, -5.5, -.5, 1.72], [-6.4, 6.2, .35]]);
  const fio = k.controle(c, CONTROLES.atari, 7.4, 6.6, -.3, .74, [.8, 2.1]);
  return {
    fundo: "#3b1f0e", ceu: ["#ffeccb", "#8a5a34", .85], sol: { cor: "#ffe6bd", forca: 2.5, de: [10, 16, 9], suave: 4 },
    pontos: [["#ffb870", 430, -12.2, 9.4, -10, 34], ["#ffe0b0", 150, 14, 16, 8, 46]],
    reflexo: { parede: "#c79a5c", mesa: "#b87a40", teto: "#fff0d8", lado: "#ffd09a", outro: "#ffe6c4", forca: .36 },
    vista: { x: .4, y: 7.2, z: -4, alto: 27.5, largo: 27.5, elev: .26, nitido: 15 },
    tv: { frente: [.4, 8.6, -10.4], brilho: 210 },
    cabo: { cor: "#2a1a10", caminho: [[-6.6, .19, -3.4], ...av] },
    controle: { cor: "#1b1b1e", plugue: "#1b1b1e", raio: .15, caminho: [[7.6, .17, -1.6], [9.6, .17, .8], ...fio] },
  };
}
