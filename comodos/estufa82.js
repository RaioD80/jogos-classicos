import { tabuas, impressao, escrever } from "../moveis-novos.js";
import { antigos } from "../moveis-antigos.js";
import { atari5200 } from "../controles-antigos.js";
import { sorteio } from "../pecas.js";

const VERDES = ["#5fae4a", "#7cc45a", "#3f8a3e", "#98d468"];
// O jardim, visto pelos vidros da estufa: cerca branca, canteiros e árvores
const jardim = () => impressao(1600, 1000, (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h * .6), a = sorteio(52), bola = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }; f.addColorStop(0, "#8fd0f0"); f.addColorStop(1, "#e4f6e8"); g.fillStyle = f; g.fillRect(0, 0, w, h); [[260, 150, 1], [1180, 110, 1.3], [760, 210, .7]].forEach(([x, y, s]) => [[0, 0, 44], [44, 12, 34], [-46, 14, 32], [88, 22, 22], [-84, 24, 20]].forEach(([b, c, r]) => bola(x + b * s, y + c * s, r * s, "#ffffffd8")));
  for (let i = 0; i < 46; i++) { const x = i * 37 - 30, r = 60 + a() * 66; bola(x, 470 - a() * 70, r, ["#a8d88a", "#8cc874", "#bce29a"][i % 3]); } for (let i = 0; i < 9; i++) { const x = 70 + i * 190 + a() * 50; g.fillStyle = "#8a6240"; g.fillRect(x - 11, 400, 22, 170); for (let j = 0; j < 9; j++) bola(x - 70 + a() * 140, 400 - a() * 130, 44 + a() * 26, ["#6fb85a", "#5aa64c", "#84c868"][j % 3]); }
  g.fillStyle = "#a2d478"; g.fillRect(0, 560, w, h); g.fillStyle = "#fbfaf2"; for (let x = 8; x < w; x += 46) { g.beginPath(); g.moveTo(x, 650); g.lineTo(x, 542); g.lineTo(x + 13, 522); g.lineTo(x + 26, 542); g.lineTo(x + 26, 650); g.fill(); } [560, 616].forEach((y) => g.fillRect(0, y, w, 15));
  [[660, "#5f9a44"], [760, "#548f3e"], [870, "#4a8438"]].forEach(([y, c], n) => { g.fillStyle = c; g.fillRect(0, y + 14, w, 92); for (let i = 0; i < 90; i++) bola(a() * w, y + 14 + a() * 18, 15 + a() * 14, ["#6fb34e", "#7fc25a", "#5a9f44"][i % 3]); for (let i = 0; i < 74; i++) { const x = a() * w, z = y + a() * 62, r = 9 + n * 2 + a() * 5, q = ["#ff5a4a", "#ffd23f", "#ff8ac0", "#ffffff", "#c07aff"][Math.floor(a() * 5)]; for (let j = 0; j < 5; j++) bola(x + Math.cos(j * 1.257) * r * .7, z + Math.sin(j * 1.257) * r * .7, r * .55, q); bola(x, z, r * .42, "#ffb02a"); } });
});
const pacote = (nome, fundo, tinta, pintar) => impressao(360, 500, (g, w, h) => { g.fillStyle = "#fdf6e0"; g.fillRect(0, 0, w, h); g.fillStyle = fundo; g.fillRect(16, 16, w - 32, h - 32); escrever(g, nome, w / 2, 76, w * .78, 66, tinta, 900); pintar(g, w, h); g.fillStyle = "#fdf6e0"; g.fillRect(16, h - 76, w - 32, 34); escrever(g, "SEMENTES", w / 2, h - 58, w * .6, 32, "#3a5a2a", 900); });
const cenoura = (g, w) => [[-64, .22], [0, 0], [64, -.22]].forEach(([d, r]) => { g.save(); g.translate(w / 2 + d, 200); g.rotate(r); g.fillStyle = "#3f9a3a"; for (let i = -2; i < 3; i++) { g.beginPath(); g.ellipse(i * 10, -26, 7, 40, i * .25, 0, 7); g.fill(); } g.fillStyle = "#f0802a"; g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(0, -20, 34, 0); g.quadraticCurveTo(22, 110, 0, 196); g.quadraticCurveTo(-22, 110, -34, 0); g.fill(); g.strokeStyle = "#c85f14"; g.lineWidth = 5; [40, 78, 112].forEach((y, i) => { g.beginPath(); g.moveTo(i % 2 ? 6 : -24 + i * 5, y); g.lineTo(i % 2 ? 24 - i * 3 : -2, y + 5); g.stroke(); }); g.restore(); });
const girassol = (g, w) => { g.strokeStyle = "#3f8a3a"; g.lineWidth = 16; g.beginPath(); g.moveTo(w / 2, 250); g.lineTo(w / 2, 420); g.stroke(); g.fillStyle = "#3f8a3a"; g.beginPath(); g.ellipse(w / 2 + 50, 350, 54, 22, -.5, 0, 7); g.fill(); g.fillStyle = "#ffc42a"; for (let i = 0; i < 16; i++) { g.save(); g.translate(w / 2, 234); g.rotate(i * .3927); g.beginPath(); g.ellipse(0, -88, 21, 50, 0, 0, 7); g.fill(); g.restore(); } g.fillStyle = "#6a3a18"; g.beginPath(); g.arc(w / 2, 234, 60, 0, 7); g.fill(); g.fillStyle = "#8f5626"; for (let i = 0; i < 40; i++) { const r = Math.sqrt(i / 40) * 52, b = i * 2.4; g.beginPath(); g.arc(w / 2 + Math.cos(b) * r, 234 + Math.sin(b) * r, 4.5, 0, 7); g.fill(); } };

// Estufa do quintal em uma manhã de 1982: vasos, cogumelos, a lagarta de madeira e o Atari 5200 no meio da bancada.
export default function estufa82(kit, tela) {
  const k = antigos(kit), c = k.camada(0, 0), { caixa, plastico, liso, metal, letreiro } = k, branco = plastico("#f6f8f2", .46, .04), barro = plastico("#c8683a", .8, .16), terra = plastico("#4a2f1e", .95, .4);
  k.parede(c, impressao(64, 64, (g) => { g.fillStyle = "#dcefd8"; g.fillRect(0, 0, 64, 64); }), { z: -24.4 }); const fora = k.chapa(c, 56, 35, k.acesa(jardim(), .86), 0, 12.6, -24); fora.receiveShadow = false; [-22.5, -15, -7.5, 0, 7.5, 15, 22.5].forEach((x) => { caixa(c, .5, 34, .6, branco, x, -2, -23.2, null, .08).castShadow = false; }); [7.6, 17.6].forEach((y) => { caixa(c, 52, .5, .5, branco, 0, y, -23.1, null, .08).castShadow = false; });
  k.mesa(c, tabuas({ cores: ["#efe6d2", "#e6dbc2", "#f5eedd"], escuro: "#a8946e", claro: "#fffaf0", n: 6, semente: 27 }), { baixo: "#b8a684", puxador: "#4f9a5a", rough: .62 });
  // TV amarela de levar para qualquer canto
  const amarelo = plastico("#f0b429", .24, .02), t = k.televisor(c, tela, { x: 4, z: -9.4, giro: -.1, w: 20, h: 14.6, d: 11, tela: [12, 9.2, -2.3, 7.8], corpo: amarelo, aro: plastico("#fbf3de", .34), canto: 2, abaulado: .55 }); k.seletor(t, 7.1, 11.1, 1.26, ["2", "4", "5", "7", "9", "11", "13"], { cor: "#2b2320" }); [[6.3, 8.1], [7.9, 8.1]].forEach(([x, y]) => { k.deitado(k.tubo(t, .46, .5, plastico("#2b2320", .4), x, y, .08)); k.deitado(k.tubo(t, .3, .04, metal("#d9dce0", .25), x, y, .58)); });
  k.grade(t, 9, 7.1, 2.5, .12, { passo: .34, w: 2.8, h: .13, m: liso("#5a3a08", .7), emLinha: false, x0: 7.1 }); letreiro(t, "PRIMAVERA", .5, "#7a4408", -2.1, 1.5, .06, { de: "frente", espaco: 6, peso: 900 }); k.antena(t, -4, 14.6, -5, { t: .74 }); const av = k.plugues(t, -7.5, 1.8, .1, ["#c8c4ba"], -1); k.joaninha(c, 9.6, 14.6, -12.4, .7, 1.1);
  // Vasos: cogumelos e girassóis na esquerda; o regador e mais folhas na direita
  k.vaso(c, -14.6, 0, -9.6, barro, 1.7); k.tubo(c, 2.6, .1, terra, -14.6, 4, -9.6); k.cogumelos(c, -14.6, 4, -9.6, [[-.5, .2, 3.4, 2.1], [1.5, .9, 2, 1.3], [-1.7, 1.1, 1.3, .95]]); k.vaso(c, -19.4, 0, -15.6, plastico("#4f9ab0", .5, .06), 1.5); k.folhagem(c, [[-19.4, 10.6, -15.6, 7, 16], [-21, 8.4, -15, 4, 9], [-17.6, 8.8, -15, 4.4, 10]], VERDES, { tam: 1.5, semente: 4, abre: 1.5 });
  k.regador(c, 20.4, -8.6, -.2, { t: 1.02, cor: "#e0523a" }); k.vaso(c, 16.6, 0, -17.4, barro, 1.5); k.folhagem(c, [[16.6, 10.4, -17.4, 6.6, 15], [14.8, 8.4, -17, 4, 9], [18.6, 8.8, -17, 4.2, 9]], VERDES, { tam: 1.4, semente: 8, abre: 1.5 }); k.folhagem(c, [[-20, 24.6, -20, 5, 14], [-16.4, 25, -20, 4, 12], [-12.6, 25, -20.6, 3, 9], [18, 25, -20, 4.4, 13], [21.6, 24.6, -19.6, 5.6, 14]], VERDES, { tam: 1.3, semente: 15, abre: 1.6 });
  k.sementes(c, -11.4, 0, -4.6, .3, pacote("CENOURA", "#8fd0c0", "#1f5a4a", cenoura)); k.sementes(c, -15.8, 0, -3.4, .5, pacote("GIRASSOL", "#6ab0e8", "#ffffff", girassol)); k.pazinha(c, -14, 2.4, .9, "#3f8fc0"); k.lagartinha(c, 9.2, 8.4, .24, { t: .8 }); k.joaninha(c, -12.8, 0, -1.2, 2.4, .9);
  const fio = k.controle(c, atari5200, -9.4, 7.6, .3, 1.02, [.46, 2.4]);
  return {
    fundo: "#d6eee0", ceu: ["#f4fff4", "#a89a6a", 1.02], sol: { cor: "#fff1cc", forca: 3, de: [-15, 20, 12], suave: 4 },
    pontos: [["#fff6d8", 150, 2, 17, 10, 46], ["#d8ffd0", 90, 14, 10, -14, 30]],
    reflexo: { parede: "#cfe8c8", mesa: "#eadfc8", teto: "#e8f8ff", lado: "#fff2cc", outro: "#bfe6c0", forca: .5 },
    vista: { x: .6, y: 7, z: -4, alto: 27.5, largo: 29, elev: .27, nitido: 15 },
    tv: { frente: [3.4, 8, -11.4], brilho: 120 },
    cabo: { cor: "#17171a", caminho: [[3.2, .19, -7.6], [-2, .19, -8.2], [-5.4, .19, -7.6], ...av] },
    controle: { cor: "#17171a", raio: .1, caminho: [[-4.2, .12, 8.2], [-6.4, .12, 9.4], [-7.6, .12, 6], [-9.6, .12, 2.6], ...fio.map(([x, y, z]) => [x, Math.max(.12, y), z])] },
  };
}
