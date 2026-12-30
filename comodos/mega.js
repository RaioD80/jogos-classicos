import { pintura, impressao, escrever, mobilia, liso2, cartaz } from "../moveis.js";
import * as CONTROLES from "../controles.js";

// Parede dos anos 90: riscos, raios e bolinhas.
const papelRadical = () => liso2(768, 768, (g, w) => {
  g.fillStyle = "#1f8f93"; g.fillRect(0, 0, w, w); g.lineWidth = 17;
  const zigue = (x, y, c, giro, n = 5) => { g.save(); g.translate(x, y); g.rotate(giro); g.strokeStyle = c; g.beginPath(); for (let i = 0; i <= n; i++) g.lineTo(i * 34, i % 2 ? -30 : 0); g.stroke(); g.restore(); };
  const tri = (x, y, r, c, giro, cheio) => { g.save(); g.translate(x, y); g.rotate(giro); g.beginPath(); [0, 1, 2].forEach((i) => g.lineTo(Math.cos(i * 2.094) * r, Math.sin(i * 2.094) * r)); g.closePath(); if (cheio) { g.fillStyle = c; g.fill(); } else { g.strokeStyle = c; g.lineWidth = 11; g.stroke(); g.lineWidth = 17; } g.restore(); };
  zigue(70, 150, "#ffd23f", -.2); zigue(470, 560, "#f0559c", .3); zigue(480, 110, "#4b2f8f", .5, 4); zigue(110, 640, "#4b2f8f", -.5, 4);
  tri(380, 330, 54, "#f0559c", .4, true); tri(640, 330, 46, "#ffd23f", 1, false); tri(210, 440, 40, "#b9f0e8", 2, false); tri(660, 680, 36, "#ffd23f", .2, true);
  g.fillStyle = "#b9f0e8"; [[300, 60], [600, 230], [70, 330], [330, 560], [560, 440], [300, 700]].forEach(([x, y]) => [[0, 0], [30, 8], [12, 32], [42, 38]].forEach(([a, b]) => { g.beginPath(); g.arc(x + a, y + b, 7, 0, 7); g.fill(); }));
});
const cartazRaio = () => cartaz("#4b2f8f", (g, w, h) => {
  g.fillStyle = "#f0559c"; g.beginPath(); g.arc(w / 2, 230, 160, 0, 7); g.fill(); g.fillStyle = "#4b2f8f"; for (let i = 0; i < 7; i++) g.fillRect(0, 240 + i * 24, w, 5 + i * 2.4);
  g.fillStyle = "#1a1330"; g.beginPath(); g.moveTo(250, 30); g.lineTo(110, 262); g.lineTo(206, 262); g.lineTo(150, 440); g.lineTo(322, 190); g.lineTo(222, 190); g.closePath(); g.fill(); g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(238, 24); g.lineTo(98, 256); g.lineTo(194, 256); g.lineTo(138, 434); g.lineTo(310, 184); g.lineTo(210, 184); g.closePath(); g.fill();
}, "A MIL POR HORA", "#ffffff");

// Quarto de adolescente em 1991: som portátil, fitas, skate e parede cheia de riscos.
export default function quartoRadical(kit, tela) {
  const k = mobilia(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k;
  k.parede(c, papelRadical(), { u: 21 });
  k.mesa(c, pintura("#e8e3ea", 9), { baixo: "#4b2f8f", rough: .3, puxador: "#f0559c" }); k.caixa(c, 120, .5, .2, plastico("#f0559c", .4), 0, -.85, 12.5, null, .05);
  k.quadro(c, 8, 10.6, cartazRaio(), -11, 16.6, -22.8, { giro: .05 });
  // TV
  const preto = plastico("#26262c", .42), t = k.televisor(c, tela, { x: 4.4, z: -8.2, giro: -.1, w: 18.4, h: 15, d: 13, tela: [14.2, 10.7, 0, 8.7], corpo: preto, aro: plastico("#141417", .4), canto: .8, abaulado: .5 });
  k.caixa(t, 17, 1.9, .1, plastico("#1a1a1e", .35), 0, .75, .02, null, .1); k.letreiro(t, "TURBO SOM", .46, "#d9dde4", -5.6, 1.7, .13, { de: "frente", espaco: 5 }); k.repetir(t, k.gCaixa(.8, .36, .2, .08), plastico("#3b3b43", .4), Array.from({ length: 3 }, (_, i) => [5.4 + i * 1.05, 1.5, .1])); k.caixa(t, .3, .3, .1, luz("#ff3b26", 1), 8, 1.52, .1, null, .06);
  const av = k.plugues(t, 2.6, 1.8, .12, ["#e8b71e", "#e9e6df", "#c22a22"]);
  [[-7.6, 13.3, "#ffd23f"], [7.8, 12.9, "#f0559c"]].forEach(([x, y, cor]) => { const a = k.deitado(k.tubo(t, .75, .03, liso(cor, .35), x * .98, y + .2, 0)); a.scale.setScalar(1); k.letreiro(t, x < 0 ? "90" : "OK", .62, "#1a1330", x * .98, y + .2, .036, { de: "frente", peso: 800 }); });
  // Som, fitas, cubo e skate
  const som = k.grupo(c, 0, 0, 0); k.radio(som, 0, 0, 0); som.position.set(-11.4, 0, -10.6); som.rotation.y = .3; som.scale.setScalar(.82);
  k.fitas(c, [[-11.4, .6, .35, 0, "#f0559c", "Mix do verão"], [-11.1, .5, .12, .52, "#ffd23f", "Rock 91"], [-10.2, 4.7, -.3, 0, "#2aa39a", "Gravadas do rádio"]]);
  k.cubo(c, 12.2, -3.6, .5); k.skate(c, 18.4, -20.4, -.1, impressao(256, 1024, (g, w, h) => { g.fillStyle = "#1a1330"; g.fillRect(0, 0, w, h); [["#f0559c", 0], ["#ffd23f", 60], ["#2aa39a", 120]].forEach(([q, d]) => { g.fillStyle = q; g.beginPath(); g.moveTo(0, 240 + d * 2); g.lineTo(w, 120 + d * 2); g.lineTo(w, 190 + d * 2); g.lineTo(0, 310 + d * 2); g.fill(); }); g.save(); g.translate(w / 2, 700); g.rotate(-Math.PI / 2); escrever(g, "RADICAL", 0, 0, 420, 150, "#ffffff"); g.restore(); }));
  const fio = k.controle(c, CONTROLES.mega, 7.6, 7.8, -.24, .82, [.5, 1.7]);
  return {
    fundo: "#123f46", ceu: ["#c9e6ff", "#a07cc4", .95], sol: { cor: "#fff1dc", forca: 2.6, de: [-10, 18, 8], suave: 3 },
    pontos: [["#ff8fc4", 230, -13, 14, 4, 40], ["#6fe0e8", 210, 16, 16, 4, 44]],
    reflexo: { parede: "#4fa9ac", mesa: "#e8e3ea", teto: "#ffffff", lado: "#ffd9ec", outro: "#bdf4f6", forca: .4 },
    vista: { x: .6, y: 7, z: -4, alto: 27.5, largo: 27.5, elev: .27, nitido: 15 },
    tv: { frente: [3.8, 9, -10.6], brilho: 130 },
    cabo: { cor: "#1c1a20", caminho: [[7.6, .19, -3], [9.4, .19, -.6], [10.6, .19, -2.8], ...av] },
    controle: { cor: "#1c1c20", plugue: "#26252a", raio: .14, caminho: [[5.6, .17, 5.2], ...fio] },
  };
}
