import { tabuas, impressao, escrever, liso2 } from "../moveis-novos.js";
import { antigos } from "../moveis-antigos.js";
import { comFuros, redondo } from "../pecas.js";
import { odyssey } from "../controles-antigos.js";

// Parede azul-petróleo com listras finas
const parede = () => liso2(768, 768, (g, w) => { g.fillStyle = "#2c5766"; g.fillRect(0, 0, w, w); for (let x = 0; x < w; x += 64) { g.fillStyle = "#33616f"; g.fillRect(x, 0, 30, w); g.fillStyle = "#264c5a"; g.fillRect(x + 30, 0, 3, w); } });
// Folhinha do mês em que o Odyssey chegou ao Brasil
const folhinha = () => impressao(480, 680, (g, w, h) => {
  g.fillStyle = "#fbf3e0"; g.fillRect(0, 0, w, h); const c = g.createLinearGradient(0, 0, 0, 330); [[0, "#f2a03a"], [.6, "#ffd98a"], [1, "#ffe9b8"]].forEach(([p, q]) => c.addColorStop(p, q)); g.fillStyle = c; g.fillRect(18, 18, w - 36, 320); g.fillStyle = "#fff6dc"; g.beginPath(); g.arc(330, 130, 48, 0, 7); g.fill(); g.fillStyle = "#2f7f9a"; g.fillRect(18, 236, w - 36, 102); g.fillStyle = "#5aa8bd"; [[40, 260, 120], [240, 276, 160], [90, 304, 150]].forEach(([x, y, l]) => g.fillRect(x, y, l, 6));
  g.fillStyle = "#7a3a20"; g.beginPath(); g.moveTo(96, 222); g.lineTo(300, 222); g.lineTo(262, 272); g.lineTo(128, 272); g.fill(); g.fillStyle = "#fff6e6"; g.beginPath(); g.moveTo(192, 70); g.lineTo(192, 212); g.lineTo(90, 212); g.fill(); g.fillStyle = "#e8503a"; g.beginPath(); g.moveTo(204, 90); g.lineTo(204, 212); g.lineTo(290, 212); g.fill();
  escrever(g, "MAIO 1983", w / 2, 386, w * .7, 58, "#b02f22", 900); g.font = "800 32px Gabarito, sans-serif"; g.textAlign = "center"; for (let d = 1; d <= 31; d++) { const i = d - 1; g.fillStyle = i % 7 === 0 ? "#c8342a" : "#2a2a30"; g.fillText(String(d), 62 + (i % 7) * 59, 448 + Math.floor(i / 7) * 46); }
});
const bilhete = (g, w, h) => { g.fillStyle = "#fbf6e8"; g.fillRect(0, 0, w, h); g.fillStyle = "#2a2a34"; g.textAlign = "left"; g.font = "700 46px 'Courier New', monospace"; ["Querido Papai Noel,", "este ano eu quero", "um Odyssey.", "Obrigado, Pedro"].forEach((t, i) => g.fillText(t, 54, 120 + i * 84)); };

// Escritório da casa, à noite: a mesa com forro de couro verde, a máquina de escrever e o aquário aceso.
export default function escritorio83(kit, tela) {
  const k = antigos(kit), c = k.camada(0, 0), { plastico, liso, metal, luz, letreiro } = k, madeira = tabuas({ cores: ["#6a341c", "#743a20", "#602e18"], escuro: "#34160a", claro: "#9a5a34", n: 3, semente: 27 }), latao = metal("#d3a13c", .26);
  k.parede(c, parede(), { u: 17 }); k.mesa(c, madeira, { baixo: "#43200f", puxador: "#d3a13c", rough: .36 });
  k.laje(c, redondo(33, 15.4, .7), .06, plastico("#1f5a40", .5, .4), 0, .01, 2.4, null, .02); k.laje(c, comFuros(redondo(32, 14.4, .5), redondo(31.7, 14.1, .4)), .01, latao, 0, .07, 2.4, null, 0);
  // TV de madeira do começo dos anos 80, com botões de apertar
  const nogueira = k.mapa(tabuas({ cores: ["#4a2817", "#512c19", "#432414"], escuro: "#23100a", claro: "#7a4a2c", n: 1, semente: 5 }), .4), t = k.televisor(c, tela, { x: 4, z: -9.2, giro: -.1, w: 21, h: 15, d: 12.4, tela: [13.8, 10.4, -2.2, 7.9], corpo: nogueira, aro: plastico("#111114", .36), canto: .5, abaulado: .5 });
  k.caixa(t, 4.4, 13, .12, metal("#b4b8bd", .34), 7.8, .9, .02, null, .06); k.grade(t, 7, 6.5, 12.6, .14, { passo: .44, h: .9, w: .3, m: plastico("#26262b", .4) }); k.caixa(t, .3, .9, .16, luz("#ff4a2a", .8), 6.5 + .44 * 2, 11.3, .14, null, .03); [9.6, 8, 6.4].forEach((y) => { const b = k.tubo(t, .46, .5, plastico("#26262b", .4), 8.8, y, .12); b.rotation.x = Math.PI / 2; k.caixa(t, 1.5, .1, .04, liso("#3a3d42", .6), 7, y, .12, null, .01); }); k.grade(t, 11, 6, 1.5, .16, { h: 3.2, passo: .36, w: .16, m: liso("#2a2b30", .7) }); letreiro(t, "TRENDSET 20", .42, "#d9d4c4", -6.4, 1.3, .06, { de: "frente", espaco: 4 });
  const av = k.plugues(t, 2.2, 1.4, .12, ["#c8c4ba"]);
  // Prateleira com a enciclopédia, a folhinha e a lâmpada verde
  const alto = k.prateleira(c, 15, -14.4, 11.4, -23, madeira, { d: 4.6 }); k.lombadas(c, -21.4, alto, -20.7, Array.from({ length: 7 }, (_, i) => ["#8f2429", 1.3, 5.6, String(i + 1)])); k.globo(c, -10.2, alto, -20.6, { giro: .2 }); k.quadro(c, 6.4, 9.2, folhinha(), 20.4, 15.2, -22.8, { moldura: liso("#3a1a0e", .5) });
  k.lampadaDeBanqueiro(c, -10.6, -9.6, .3, { t: 1.06 }); k.maquinaDeEscrever(c, -15.2, -1.2, .56, bilhete, { t: .94 }); k.aquario(c, 19.4, -8.6, -.34);
  // Cartuchos na caixa, em pé como livros
  [["#e8482c", "COME-COME", 13.2, 3.2, -.5], ["#2b5fc9", "SENHOR DAS TREVAS", 15.4, 4.9, -.28]].forEach(([q, n, x, z, giro]) => { const o = k.grupo(c, x, 0, z, giro); k.caixa(o, 4.1, 5.3, 1.1, plastico(q, .4), 0, 0, 0, null, .08); k.chapa(o, 3.8, 5, k.mapa(impressao(456, 600, (p, w, h) => { p.fillStyle = q; p.fillRect(0, 0, w, h); p.fillStyle = "#101014"; p.fillRect(36, 150, w - 72, 300); ["#ffd23f", "#3f9cff", "#4fe07a"].forEach((s, i) => { p.strokeStyle = s; p.lineWidth = 14; p.strokeRect(74 + i * 36, 188 + i * 34, w - 148 - i * 72, 224 - i * 68); }); escrever(p, n, w / 2, 92, w - 60, 54, "#fff6dc", 900); escrever(p, "ODYSSEY", w / 2, 524, w * .6, 50, "#fff6dc", 800); }), .4), 0, 2.65, .57); k.encostar(c, 4.1, 1.2, x, z, giro); });
  k.caneca(c, 11.2, 7.9, .5, "#e9e2d0");
  const fio = k.controle(c, odyssey, -7.4, 7.6, .26, .78, [.55, 2.6]);
  return {
    fundo: "#142a33", ceu: ["#dff0f5", "#4a3a2c", .62], sol: { cor: "#ffdca8", forca: 1.9, de: [-13, 17, 11], suave: 4 },
    pontos: [["#ffcf7a", 260, -10.4, 7, -5.6, 30], ["#6fe0f5", 210, 17, 7, -3, 26], ["#ffd9a0", 120, 2, 20, 8, 50]],
    reflexo: { parede: "#2c5766", mesa: "#6a341c", teto: "#8fa4a8", lado: "#ffcf8a", outro: "#7fe0f0", forca: .42 },
    vista: { x: .6, y: 7, z: -4, alto: 27.5, largo: 29, elev: .27, nitido: 15 },
    tv: { frente: [3, 8, -11.4], brilho: 130 },
    cabo: { cor: "#17171b", caminho: [[8.8, .19, -3.4], [10.2, .19, -1.4], [10.8, .19, -3.4], ...av] },
    controle: { cor: "#17171b", plugue: "#1c1c20", raio: .13, caminho: [[-9.4, .17, -1.4], [-9.6, .17, 2.6], ...fio] },
  };
}
