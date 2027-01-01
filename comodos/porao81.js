import { tabuas, impressao, escrever, liso2 } from "../moveis-novos.js";
import { antigos } from "../moveis-antigos.js";
import { intellivision } from "../controles-antigos.js";
import { sorteio } from "../pecas.js";
import { SphereGeometry } from "../lib/three.js";

// Parede de tábuas de pinho em pé, com os nós da madeira
const pinho = () => liso2(1024, 1024, (g, w) => {
  const r = sorteio(12), N = 8, L = w / N; for (let i = 0; i < N; i++) {
    const x = i * L, f = g.createLinearGradient(x, 0, x + L, 0), c = ["#c99562", "#bd8954", "#d19e6b", "#c38e5a"][i % 4]; f.addColorStop(0, "#94643a"); f.addColorStop(.08, c); f.addColorStop(.92, c); f.addColorStop(1, "#865a34"); g.fillStyle = f; g.fillRect(x, 0, L, w); g.fillStyle = "#4a260e"; g.fillRect(x, 0, 5, w);
    g.save(); g.beginPath(); g.rect(x + 8, 0, L - 12, w); g.clip(); for (let j = 0; j < 9; j++) { const a = x + 14 + j * L / 9; g.strokeStyle = j % 3 ? "#a06c3e" : "#e6c094"; g.globalAlpha = .35; g.lineWidth = 2 + r() * 4; g.beginPath(); for (let y = 0; y <= w; y += 32) g.lineTo(a + Math.sin(y / w * 6.2832 + j * .6 + i) * 7, y); g.stroke(); } g.globalAlpha = 1;
    for (let n = 0; n < 2; n++) { const a = x + L * (.3 + r() * .4), y = 120 + r() * (w - 240); [[17, 26, "#8a4a1c"], [11, 18, "#6a3412"], [5, 9, "#42200a"]].forEach(([p, q, s]) => { g.fillStyle = s; g.beginPath(); g.ellipse(a, y, p, q, 0, 0, 7); g.fill(); }); } g.restore();
  }
});
const recordes = () => impressao(460, 560, (g, w, h) => {
  g.fillStyle = "#fdf6dc"; g.fillRect(0, 0, w, h); g.fillStyle = "#9cc4e8"; for (let y = 130; y < h; y += 62) g.fillRect(0, y, w, 3); g.fillStyle = "#f08a8a"; g.fillRect(58, 0, 3, h); escrever(g, "RECORDES", w / 2 + 20, 76, w * .72, 76, "#c8342a", 900);
  g.textAlign = "left"; g.fillStyle = "#2a3a8a"; g.font = "800 46px 'Comic Sans MS', Gabarito, sans-serif"; [["ANA", "152.300"], ["PAI", "97.450"], ["LÉO", "88.100"], ["VÓ", "61.000"], ["TIO", "4.200"]].forEach(([n, p], i) => { g.fillText(n, 80, 178 + i * 62 + 6); g.fillText(p, 226, 178 + i * 62 + 6); });
});

// Porão de jogos em 1981: paredes de pinho, troféus de boliche, alvo de dardos e um abajur de vitral.
export default function porao81(kit, tela) {
  const k = antigos(kit), c = k.camada(0, 0), { plastico, liso, metal, mapa, letreiro } = k, escura = tabuas({ cores: ["#5a3018", "#63361c", "#522a14"], escuro: "#2a1206", claro: "#8a5430", n: 3, semente: 44 });
  k.parede(c, pinho(), { u: 19 }); k.mesa(c, escura, { baixo: "#3a1c0c", puxador: "#d3a13c", rough: .34 });
  // TV de 1981: caixa de madeira e frente prateada, com dois seletores de canal
  const prata = metal("#c2c6cb", .34), t = k.televisor(c, tela, { x: 4.2, z: -9.2, giro: -.1, w: 21.4, h: 15, d: 12.6, tela: [13.8, 10.4, -2.3, 7.8], corpo: mapa(tabuas({ cores: ["#7a4522", "#824a26", "#723e1e"], escuro: "#3a1c0a", claro: "#a8693a", n: 1, semente: 9 }), .36), aro: plastico("#17171a", .34), canto: .5, abaulado: .5 });
  k.caixa(t, 4.5, 13, .14, prata, 7.9, .9, .02, null, .06); [[11.2, 1.3, ["2", "4", "5", "7", "9", "11", "13"]], [7.8, 1, ["U", "14", "28", "42", "56", "70"]]].forEach(([y, r, n]) => k.seletor(t, 7.9, y, r, n, { cor: "#1b1b1f" })); k.grade(t, 12, 6.1, 1.5, .18, { h: 3.6, passo: .34, w: .15, m: liso("#2a2b30", .7) }); letreiro(t, "GALÁXIA 20", .42, "#e8c98a", -6.6, 1.3, .06, { de: "frente", espaco: 4 }); const av = k.plugues(t, 2, 1.4, .12, ["#c8c4ba"]);
  // Parede: troféus na prateleira, flâmulas, alvo de dardos e a folha dos recordes
  const alto = k.prateleira(c, 12.6, -13.6, 12.6, -23, escura, { d: 4 }); k.trofeu(c, -18, alto, -20.8, { t: 1.12 }); k.trofeu(c, -14.3, alto, -20.8, { t: 1.02, tipo: "estrela", placa: "TORNEIO" }); k.trofeu(c, -10.4, alto, -20.8, { t: 1.24, placa: "CAMPEÃO" }); k.flamula(c, -18.6, 9.4, -22.9, "BOLICHE 81", "#1f4fa8", "#ffe08a", -.06, 1.02);
  k.alvoDeDardos(c, 21.4, 14.6, -23, 3.5); k.quadro(c, 4.8, 5.9, recordes(), 21, 7.2, -22.9, { giro: .04 });
  k.abajurDeVitral(c, -11.6, -9.4, { t: .98 }); k.pino(c, -18.2, -3.2, 1.05); k.pino(c, -15.6, -5.6, 1.05); const bola = k.por(c, new SphereGeometry(2.3, 40, 30), plastico("#2b3f9a", .1, .02), -16.4, 2.3, .6); bola.castShadow = true; [[-.3, .5], [.3, .5], [0, -.1]].forEach(([x, z]) => { const f = k.tubo(c, .24, .04, liso("#0a0a10", .9), -16.1 + x, 4.5 - Math.abs(z) * .1, 1.2 + z * .8); f.rotation.x = .26; }); k.encostar(c, 3.6, 3.6, -16.4, .6);
  k.pipoca(c, 15, -1.8); k.lata(c, 11.6, 7.4, "#e8a32a", "#c8342a", "LARANJA", { giro: 1.5 });
  const fio = k.controle(c, intellivision, -6.6, 8.4, .3, 1.06, [.4, 2.4]);
  return {
    fundo: "#4a2a12", ceu: ["#fff0d8", "#6a4020", .78], sol: { cor: "#fff0d6", forca: 2.1, de: [-13, 18, 12], suave: 4 },
    pontos: [["#ffd084", 300, -11.6, 7, -5.4, 34], ["#ffcc98", 120, 14, 15, -12, 34], ["#fff0dc", 130, 3, 20, 9, 50]],
    reflexo: { parede: "#b88a5c", mesa: "#5a3a26", teto: "#f4ead8", lado: "#ffe2b8", outro: "#d8c0a4", forca: .5 },
    vista: { x: .6, y: 7, z: -4, alto: 27.5, largo: 29, elev: .27, nitido: 15 },
    tv: { frente: [3.1, 8, -11.4], brilho: 130 },
    cabo: { cor: "#1c1310", caminho: [[9, .19, -3.4], [10.4, .19, -1.4], [11, .19, -3.4], ...av] },
    controle: { cor: "#1c1310", raio: .07, mola: [.2, 34], caminho: [[-9.6, .28, 2.6], [-8.6, .28, 4.4], ...fio.map(([x, y, z]) => [x, Math.max(.28, y), z])] },
  };
}
