import { novos, tabuas, impressao, escrever, liso2 } from "../moveis-novos.js";
import { comFuros, circulo, redondo } from "../pecas.js";

// Papel de parede verde-abacate com margaridas grandes, moda de 1977
const papel = () => liso2(768, 768, (g, w) => {
  g.fillStyle = "#8f9f3f"; g.fillRect(0, 0, w, w); g.fillStyle = "#9bab49"; for (let x = 0; x < w; x += 128) g.fillRect(x, 0, 64, w);
  const flor = (x, y, r, petala, miolo) => { for (let i = 0; i < 10; i++) { g.save(); g.translate(x, y); g.rotate(i * .6283); g.fillStyle = petala; g.beginPath(); g.ellipse(0, -r * .62, r * .2, r * .4, 0, 0, 7); g.fill(); g.restore(); } g.fillStyle = "#6b4a1c"; g.beginPath(); g.arc(x, y, r * .3, 0, 7); g.fill(); g.fillStyle = miolo; g.beginPath(); g.arc(x, y, r * .23, 0, 7); g.fill(); };
  const muitas = (x, y, r, a, b) => [-w, 0, w].forEach((i) => [-w, 0, w].forEach((j) => flor(x + i, y + j, r, a, b))); muitas(192, 190, 150, "#f7ecd0", "#f0a52a"); muitas(576, 576, 150, "#f7ecd0", "#f0a52a"); muitas(560, 180, 92, "#f2b233", "#7a3d14"); muitas(190, 570, 92, "#f2b233", "#7a3d14"); muitas(384, 384, 52, "#e8703a", "#f7ecd0"); muitas(0, 0, 52, "#e8703a", "#f7ecd0"); muitas(384, 0, 40, "#d9dfa0", "#e8703a"); muitas(0, 384, 40, "#d9dfa0", "#e8703a");
});
const capa = (fundo, pintar, nome, tinta) => impressao(480, 480, (g, w, h) => { g.fillStyle = fundo; g.fillRect(0, 0, w, h); pintar(g, w, h); escrever(g, nome, w / 2, h - 48, w * .84, 62, tinta, 900); });
const discoRaios = () => capa("#e8503a", (g, w) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? "#ffd23f" : "#f58a2a"; g.beginPath(); g.moveTo(w / 2, 210); g.arc(w / 2, 210, 460, i * .3927, i * .3927 + .3927); g.fill(); } g.fillStyle = "#3a1f5c"; g.beginPath(); g.arc(w / 2, 210, 120, 0, 7); g.fill(); g.fillStyle = "#fff3d6"; g.beginPath(); g.arc(w / 2, 210, 62, 0, 7); g.fill(); g.fillStyle = "#3a1f5c"; g.fillRect(0, 386, w, 94); }, "DANÇA TUDO", "#ffd23f");
const discoOndas = () => capa("#1f4f5c", (g, w) => { ["#2f8a8f", "#54b3a4", "#a6d9b0", "#f6e3a8", "#f2a03a", "#d8552a"].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, 130 + i * 42); g.bezierCurveTo(w * .3, 20 + i * 42, w * .6, 260 + i * 42, w, 110 + i * 42); g.lineTo(w, 480); g.lineTo(0, 480); g.fill(); }); g.fillStyle = "#4a1f14"; g.fillRect(0, 388, w, 92); }, "SAMBA DO MAR", "#f6e3a8");

// Sala de casa em 1977: TV laranja em preto e branco, vitrola, pinguim de louça e espada-de-são-jorge.
export default function sala70(kit, tela) {
  const k = novos(kit), c = k.camada(0, 0), { plastico, liso, metal, mapa, grupo, torno } = k;
  k.parede(c, papel(), { u: 15 });
  k.mesa(c, tabuas({ cores: ["#5e2f1a", "#6a3820", "#552a16"], escuro: "#2a1008", claro: "#9a5a34", n: 4, semente: 21 }), { baixo: "#40200f", puxador: "#e0b455" });
  // TV portátil de plástico laranja, com alça e antena
  const laranja = plastico("#ef6a22", .24, .02), t = k.televisor(c, tela, { x: 3.4, z: -8.4, giro: -.1, w: 19.4, h: 14.2, d: 11.6, tela: [11.6, 8.9, -2, 7.5], corpo: laranja, aro: plastico("#f7efdd", .34), miolo: plastico("#131316", .45), canto: 2.1, abaulado: .7 });
  k.laje(t, redondo(4, 11.4, .7), .1, plastico("#f7efdd", .36), 7, 7.3, -.02, null, .04).rotation.x = Math.PI / 2; k.seletor(t, 7, 10.8, 1.36, ["2", "4", "5", "7", "9", "11", "13"], { cor: "#26201c" }); [[6.1, 7.6], [7.9, 7.6]].forEach(([x, y]) => { k.deitado(k.tubo(t, .5, .6, plastico("#26201c", .4), x, y, .08)); k.deitado(k.tubo(t, .34, .04, metal("#d9dce0", .25), x, y, .68)); });
  k.grade(t, 9, 6.2, 2.2, .12, { passo: .34, w: 3, h: .13, m: liso("#26201c", .7), emLinha: false, x0: 7 }); k.letreiro(t, "COSMOS 12", .5, "#f7efdd", -2, 1.5, .06, { de: "frente", espaco: 6 });
  k.cabo(t, [[-5, 14, -5], [-5, 15.3, -5], [-3.6, 15.9, -5], [3.6, 15.9, -5], [5, 15.3, -5], [5, 14, -5]], .36, plastico("#f7efdd", .36)); k.antena(t, 0, 14.1, -7.6, { t: .74 }); const av = k.plugues(t, -7.6, 1.9, .02, ["#c8c4ba"], -1);
  // Vitrola portátil, com a tampa encostada e um disco tocando
  const vi = grupo(c, -12.2, 0, -7.2, .34), creme = plastico("#f4ead2", .4), preto = plastico("#1a1a1d", .4); k.laje(vi, redondo(11, 9, .8), 2.4, laranja, 0, .2, 0, null, .16, 3); k.laje(vi, redondo(10.3, 8.3, .6), .2, creme, 0, 2.5, 0, null, .05); k.tubo(vi, 3.55, .22, metal("#c9ccd1", .3), -1.3, 2.68, -.1);
  k.tubo(vi, 3.4, .09, liso("#131316", .22), -1.3, 2.9, -.1); [3, 2.6, 2.2, 1.8].forEach((r) => k.laje(vi, comFuros(circulo(r + .14, -1.3, -.1), circulo(r, -1.3, -.1)), .012, liso("#24242a", .3), 0, 2.985, 0, null, 0)); k.tubo(vi, 1.2, .02, liso("#e8432f", .4), -1.3, 2.985, -.1); k.tubo(vi, .1, .4, metal("#e6e8eb", .2), -1.3, 2.9, -.1);
  k.tubo(vi, .7, .6, preto, 4, 2.7, -2.7); k.cabo(vi, [[4, 3.5, -2.7], [3.9, 3.6, -.6], [3.2, 3.5, 1.3], [1.9, 3.3, 1.9]], .13, metal("#d9dce0", .25)); k.caixa(vi, .5, .3, 1, preto, 1.5, 3.06, 2, null, .08).rotation.y = -1.1; [3.4, 4.6].forEach((x) => k.tubo(vi, .36, .34, preto, x, 2.7, 3)); k.grade(vi, 13, 0, .7, 4.5, { passo: .42, h: 1.3, w: .16, m: liso("#7a2c0c", .7) });
  // Discos encostados na parede
  [[-16.4, discoOndas(), .2, -11.6], [-8.6, discoRaios(), -.06, -13.2]].forEach(([x, m, giro, z]) => { const d = grupo(c, x, 0, z, giro); d.rotation.x = -.14; k.caixa(d, 8.8, 8.8, .22, plastico("#efe6d2", .7), 0, 0, 0, null, .03); k.chapa(d, 8.6, 8.6, mapa(m, .5), 0, 4.4, .13); });
  // Pinguim de louça
  const pin = grupo(c, 15.4, 0, -5.6, -.5, 1.1), branco = plastico("#fbf7ee", .14, .01), nanquim = plastico("#17171c", .14, .01), bico = plastico("#f08a1c", .2, .01); torno(pin, [[0, .2], [1.5, .2], [1.9, 1], [1.95, 2.6], [1.6, 4.2], [1, 5], [0, 5.1]], nanquim); const barriga = k.por(pin, new k.SphereGeometry(1, 32, 24), branco, 0, 2.5, .72); barriga.scale.set(1.4, 2.1, 1.5);
  const cab = k.por(pin, new k.SphereGeometry(1.25, 32, 24), nanquim, 0, 5.7, 0); cab.castShadow = true; [-1, 1].forEach((l) => { const f = k.por(pin, new k.SphereGeometry(.62, 24, 18), branco, l * .44, 5.75, .74); f.scale.set(.8, 1, .62); k.por(pin, new k.SphereGeometry(.17, 16, 12), nanquim, l * .4, 5.9, 1.12); const asa = k.por(pin, new k.SphereGeometry(1, 24, 18), nanquim, l * 1.9, 3, .1); asa.scale.set(.28, 1.5, .62); asa.rotation.z = l * .22; k.laje(pin, redondo(1.1, 1.5, .4, l * .75, .9), .3, bico, 0, 0, 0, null, .1, 3); });
  torno(pin, [[0, 0], [.5, 0], [.36, .6], [0, 1.1]], bico, 0, 5.42, 1.05).rotation.x = Math.PI / 2; torno(pin, [[0, 0], [1.1, 0], [1.1, .22], [.72, .3], [.72, 1.3], [0, 1.34]], liso("#c9242a", .2), 0, 6.72, -.1).rotation.z = -.14;
  k.espada(c, 20.4, -13.4, "#e9dcc0", { t: 1.5, n: 12 }); k.copo(c, 10.9, 6.8, "#b0541c", "#f4ead2"); k.revista(c, -11.6, 5.6, .3, impressao(700, 480, (g, w, h) => { g.fillStyle = "#f6ecd6"; g.fillRect(0, 0, w, h); g.fillStyle = "#1f7a8a"; g.fillRect(0, 0, w / 2, h); g.fillStyle = "#f2b233"; g.beginPath(); g.arc(w / 4, h * .5, 120, 0, 7); g.fill(); escrever(g, "1977", w / 4, h * .5, 200, 90, "#1f3a44", 900); escrever(g, "O JOGO CHEGOU", w * .75, 70, 290, 46, "#c8402f", 900); g.fillStyle = "#b9ad94"; for (let i = 0; i < 8; i++) g.fillRect(w * .56, 130 + i * 38, w * .38 - (i % 3) * 30, 12); }));
  kit.controleDaMesa = { camada: k.camada(0, 0), lugar: [0, 0, 0, 1] }; // só os modelos com controle solto usam
  return {
    fundo: "#33381a", ceu: ["#fff3d8", "#7d6a3c", .95], sol: { cor: "#ffeccb", forca: 2.6, de: [-10, 17, 11], suave: 3.4 },
    pontos: [["#ffcf8a", 260, -15, 15, 4, 42], ["#fff0c8", 170, 16, 16, 6, 44]],
    reflexo: { parede: "#a3ad58", mesa: "#5e2f1a", teto: "#fff6e0", lado: "#ffdca6", outro: "#e9f0c4", forca: .4 },
    vista: { x: .6, y: 7, z: -4, alto: 27, largo: 28.5, elev: .28, nitido: 15 },
    tv: { frente: [1.6, 8, -11], brilho: 130 },
    cabo: { cor: "#2a1a10", caminho: [[-5, .19, -4.4], ...av] },
  };
}
