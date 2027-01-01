import { escrever, impressao, novos, tabuas } from "../moveis-novos.js";
import { inverno } from "../moveis-inverno.js";
import { nec } from "../controles-raros.js";
import { sorteio } from "../pecas.js";
import { RepeatWrapping } from "../lib/three.js";

// Lá fora: prédios com as janelas acesas, a torre vermelha e a neve caindo
const cidade = () => impressao(1300, 1100, (g, w, h) => {
  const a = sorteio(89), d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#131b40"); d.addColorStop(.55, "#2f3a78"); d.addColorStop(1, "#6a5a90"); g.fillStyle = d; g.fillRect(0, 0, w, h);
  const predio = (x, y, L, c, luzes) => { g.fillStyle = c; g.fillRect(x, y, L, h); g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(x, y, L * .16, h); g.fillStyle = "#dfe8fa"; g.fillRect(x - 3, y - 9, L + 6, 12); for (let j = y + 26; j < h; j += 34) for (let i = x + 12; i < x + L - 18; i += 28) if (a() < luzes) { g.fillStyle = ["#ffd98a", "#ffe9b8", "#ffc46a", "#bfe0ff"][Math.floor(a() * 4)]; g.globalAlpha = .55 + a() * .45; g.fillRect(i, j, 16, 19); g.globalAlpha = 1; } };
  for (let x = -20; x < w; x += 90 + a() * 30) predio(x, 420 + a() * 180, 84, "#27305e", .3);
  // A torre de treliça, acesa
  const X = 880, Y = 150, B = 980; g.save(); g.shadowColor = "#ff8a3a"; g.shadowBlur = 40; g.strokeStyle = "#ff8f4a"; g.lineCap = "round"; const larg = (y) => 7 + ((y - Y) / (B - Y)) ** 2 * 150; for (let y = Y + 60; y < B; y += 46) { const u = larg(y), v = larg(y + 46); g.strokeStyle = Math.floor((y - Y) / 138) % 2 ? "#ffe6c8" : "#ff7a36"; g.lineWidth = 9; g.beginPath(); g.moveTo(X - u, y); g.lineTo(X - v, y + 46); g.moveTo(X + u, y); g.lineTo(X + v, y + 46); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(X - u, y); g.lineTo(X + v, y + 46); g.moveTo(X + u, y); g.lineTo(X - v, y + 46); g.stroke(); } g.lineWidth = 7; g.beginPath(); g.moveTo(X, Y - 70); g.lineTo(X, Y + 70); g.stroke(); g.fillStyle = "#ffe6c8"; [[640, 1.16], [400, 1.5]].forEach(([y, f]) => g.fillRect(X - larg(y) * f - 6, y, larg(y) * f * 2 + 12, 32)); g.restore();
  for (let x = -40; x < w; x += 130 + a() * 50) predio(x, 690 + a() * 150, 124, ["#171d40", "#1d2249", "#141937"][Math.floor(a() * 3)], .42); [[120, 720, "#ff4f8a"], [520, 760, "#4fe0ff"], [1110, 750, "#ffd24a"]].forEach(([x, y, c]) => { g.save(); g.shadowColor = c; g.shadowBlur = 30; g.strokeStyle = c; g.lineWidth = 8; g.strokeRect(x, y, 46, 150); g.fillStyle = c; for (let i = 0; i < 4; i++) g.fillRect(x + 14, y + 20 + i * 32, 18, 16); g.restore(); });
  for (let i = 0; i < 420; i++) { const r = 1.5 + a() * a() * 8; g.fillStyle = `rgba(246,250,255,${.4 + a() * .5})`; g.beginPath(); g.arc(a() * w, a() * h, r, 0, 7); g.fill(); } g.fillStyle = "#eef4ff"; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 50) g.lineTo(x, h - 40 - Math.sin(x * .011) * 16 - Math.sin(x * .03) * 7); g.lineTo(w, h); g.fill();
});
// Colcha xadrez: vermelho, laranja e creme
const xadrez = () => { const t = impressao(700, 700, (g, w) => { g.fillStyle = "#b5352a"; g.fillRect(0, 0, w, w); const faixa = (c, p, L) => { g.fillStyle = c; g.fillRect(p, 0, L, w); g.fillRect(0, p, w, L); }; g.globalAlpha = .62; faixa("#e8873a", 60, 170); faixa("#7a1d1e", 330, 120); faixa("#f6dfae", 520, 46); faixa("#f6dfae", 600, 18); faixa("#2f5a5a", 440, 26); g.globalAlpha = 1; g.strokeStyle = "rgba(60,10,10,.3)"; g.lineWidth = 5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 175, 0); g.lineTo(i * 175, w); g.moveTo(0, i * 175); g.lineTo(w, i * 175); g.stroke(); } const a = sorteio(5); for (let i = 0; i < 5200; i++) { g.fillStyle = a() > .5 ? "rgba(255,240,210,.07)" : "rgba(40,0,0,.08)"; g.fillRect(a() * w, a() * w, 7, 2); } }); t.wrapS = t.wrapT = RepeatWrapping; return t; };
const reboco = () => { const t = impressao(700, 700, (g, w) => { const a = sorteio(12); g.fillStyle = "#8f8a66"; g.fillRect(0, 0, w, w); for (let i = 0; i < 9000; i++) { g.fillStyle = a() > .5 ? "rgba(255,244,200,.09)" : "rgba(40,40,20,.09)"; g.fillRect(a() * w, a() * w, 2 + a() * 4, 2 + a() * 2); } }); t.wrapS = t.wrapT = RepeatWrapping; return t; };
/** Cartaz da exposição de dinossauros: sol laranja, vulcão e um pescoçudo de sombra. */
const cartazDino = () => impressao(600, 820, (g, w, h) => {
  const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#f8a23a"); d.addColorStop(.7, "#f6d27a"); g.fillStyle = d; g.fillRect(0, 0, w, h); g.fillStyle = "#fff2c8"; g.beginPath(); g.arc(w * .62, h * .36, 130, 0, 7); g.fill(); g.fillStyle = "#c8562a"; g.beginPath(); g.moveTo(-20, h * .7); g.lineTo(150, h * .4); g.lineTo(230, h * .4); g.lineTo(400, h * .7); g.fill(); g.fillStyle = "#ffe9a0"; g.beginPath(); g.moveTo(150, h * .4); g.quadraticCurveTo(190, h * .47, 230, h * .4); g.fill(); g.fillStyle = "#1f4a44"; g.fillRect(0, h * .68, w, h);
  g.strokeStyle = g.fillStyle = "#14302e"; g.lineCap = g.lineJoin = "round"; g.lineWidth = 54; g.beginPath(); g.moveTo(300, 560); g.bezierCurveTo(400, 540, 390, 400, 440, 300); g.stroke(); g.beginPath(); g.ellipse(270, 560, 130, 76, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(470, 292, 50, 28, .2, 0, 7); g.fill(); g.lineWidth = 46; [[190, 690], [240, 700], [320, 700], [360, 690]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x, 580); g.lineTo(x, y); g.stroke(); }); g.lineWidth = 30; g.beginPath(); g.moveTo(160, 560); g.quadraticCurveTo(70, 570, 30, 650); g.stroke(); escrever(g, "DINOSSAUROS", w / 2, h * .9, 540, 84, "#fff2c8", 900); escrever(g, "MUSEU DA CIDADE · 1989", w / 2, h * .965, 460, 36, "#f8a23a", 700);
});
const folhinha = () => impressao(420, 560, (g, w, h) => { g.fillStyle = "#fffaf0"; g.fillRect(0, 0, w, h); g.fillStyle = "#1f4a7a"; g.fillRect(0, 0, w, 120); escrever(g, "1989", w / 2, 66, 260, 90, "#fffaf0", 900); escrever(g, "15", w / 2, 320, 340, 300, "#2a2a34", 900); g.fillStyle = "#c8352a"; g.fillRect(0, h - 76, w, 76); escrever(g, "DEZEMBRO", w / 2, h - 36, 330, 54, "#fffaf0", 900); });
const capaDeJogo = () => impressao(520, 490, (g, w, h) => { const a = sorteio(31); g.fillStyle = "#2a1a5a"; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = "#ffffff"; g.fillRect(a() * w, a() * h * .7, 3, 3); } g.fillStyle = "#ff6a3a"; g.beginPath(); g.arc(370, 200, 110, 0, 7); g.fill(); g.fillStyle = "#ffb04a"; g.beginPath(); g.ellipse(370, 200, 180, 22, -.3, 0, 7); g.fill(); g.fillStyle = "#dfe8f4"; g.beginPath(); g.moveTo(70, 300); g.lineTo(300, 210); g.lineTo(210, 300); g.lineTo(240, 340); g.fill(); g.fillStyle = "#3fc0e8"; g.beginPath(); g.ellipse(200, 268, 40, 14, -.35, 0, 7); g.fill(); escrever(g, "ESTRELA VELOZ", w / 2, 424, 450, 70, "#ffe25a", 900); });

// Apartamento em Tóquio, noite de neve de dezembro de 1989: mesa aquecida com colcha, chá, mexericas e dinossauros de brinquedo.
export default function inverno89(kit, tela) {
  const k = inverno(novos(kit)), c = k.camada(0, 0), { plastico, liso, mapa, caixa, metal } = k, pau = plastico("#5f3d22", .5, .14), claro = tabuas({ cores: ["#a8703c", "#b27a44", "#9e6836"], escuro: "#4a2a12", claro: "#d8a468", n: 5, semente: 7 }), escura = tabuas({ cores: ["#5a3520", "#633c24", "#52301c"], escuro: "#24120a", claro: "#8a5c38", n: 4, semente: 21 });
  k.parede(c, reboco(), { u: 22 }); k.bloco(c, 120, 1.4, .9, pau, 0, 20.4, -22.4, 30, .1).castShadow = false; caixa(c, 1.8, 46, 1, pau, 20.6, -10, -22.4, null, .1);
  // Janela grande para a cidade, com neve no peitoril
  k.janela(c, 21, 17.4, -11.4, 2.6, -22.6, cidade(), { cor: "#d9d6cc", forca: .96, travessa: .5 }); caixa(c, 22.4, .7, 1.7, plastico("#f4f8ff", .9, .1), -11.4, 2, -21.5, null, .3); const pano = plastico("#d9a24a", .92, .3); k.cortina(c, 5.4, 20, -24, .4, -20.9, pano, { pregas: 4 }); k.cortina(c, 3.6, 20, .9, .4, -20.9, pano, { pregas: 3 });
  // O móvel baixo da TV, no fundo, e a mesa aquecida na frente
  k.bloco(c, 120, 12, 14, mapa(escura, .36), 0, -12.5, -15.8, 26, .3); k.mesaAquecida(c, claro, xadrez(), { w: 43, atras: -6, frente: 10 });
  const corpo = plastico("#33353c", .42, .08), t = k.televisor(c, tela, { x: 6.6, y: -.5, z: -9.4, giro: -.13, w: 17.6, h: 14, d: 11, tela: [13, 9.75, 0, 7.9], corpo, aro: plastico("#1a1b1f", .4), canto: .9, quina: .3, abaulado: .5 });
  k.grade(t, 22, 0, 1.3, .1, { passo: .24, w: .11, h: .9, m: liso("#0c0c0f", .9) }); [-6.6, -5.9, -5.2, 5.2, 5.9, 6.6].forEach((x) => caixa(t, .46, .3, .14, plastico("#8f939c", .4), x, 1.56, .04, null, .05)); caixa(t, .2, .2, .1, k.luz("#ff4a3a", 1.4), 7.5, 1.62, .06, null, .04); k.letreiro(t, "YUKI 14", .42, "#d9dbe2", 0, 13.35, .04, { de: "frente", espaco: 4, peso: 900 }); const av = k.plugues(t, -7.6, 2.6, .1, ["#c8c4ba"], -1);
  // Em cima da TV, o gato da sorte e o boneco dos pedidos
  k.gatoDaSorte(t, -4.6, 14, -4.2, .22, { t: .84 }); k.daruma(t, 4.9, 14, -4, -.2, { t: .8 });
  k.luminariaDePapel(c, 19.8, -.5, -14.6, { r: 3.5, forca: 1.5 }); k.quadro(c, 6.6, 9, cartazDino(), 13.2, 15, -22.2, { moldura: null, giro: .03 }); k.quadro(c, 4.4, 5.8, folhinha(), 25.4, 13.4, -22.2, { moldura: pau }); k.dinoComprido(c, -13.6, -12.6, -.28, { t: 1.02, y: -.5 });
  // Na mesa: mexericas, chá quente, os outros dinossauros e a pilha de jogos
  k.mexericas(c, -14.2, 1.4, .3, { t: .86 }); k.copoDeCha(c, -8.3, -2.4, { t: .92 }); k.bule(c, -14.6, -4, .5, { t: .84 }); k.dinoBravo(c, 12.4, .8, Math.PI + .5, { t: .96 }); k.dinoDeChifre(c, 13.2, 6.4, Math.PI - .5, { t: .66 }); k.estojos(c, 18.4, -3, -.34, [["#d8402e", "NINJA DO TROVÃO", .1], ["#2f7ad8", "GOLFE NA NEVE", -.08], ["#3a9a5a", "CORRIDA 200", .05], ["#8a4ac8", "ESTRELA VELOZ", -.14]], capaDeJogo(), { t: .86 });
  const fio = k.controle(c, nec, -6.9, 6.8, .24, 1.06, [.45, 1.5]);
  return {
    fundo: "#20203a", ceu: ["#cdd4f4", "#5a3a28", .74], sol: { cor: "#ffdcb0", forca: 2.35, de: [9, 19, 12], suave: 4 },
    pontos: [["#ffb45e", 260, 19, 5.6, -8.5, 32], ["#8fa8ff", 190, -13, 13, -15, 34], ["#ffcf94", 130, -3, 17, 8, 40]],
    reflexo: { parede: "#6a5a4a", mesa: "#a8703c", teto: "#ffe6c0", lado: "#ffcf94", outro: "#7f92d8", forca: .44 },
    vista: { x: .4, y: 6.6, z: -3.6, alto: 26.4, largo: 27.4, elev: .27, nitido: 15 },
    tv: { frente: [5.6, 7.6, -11.2], brilho: 110 },
    cabo: { cor: "#1b1b1f", caminho: [[2, .16, -4.2], [.4, .2, -5.4], [-1.4, .62, -7.1], [-2.6, .1, -8.9], ...av] },
    controle: { cor: "#1b1b1f", raio: .1, caminho: [[-1.7, .12, 6.5], ...fio.map(([x, y, z]) => [x, Math.max(.12, y), z])] },
  };
}
