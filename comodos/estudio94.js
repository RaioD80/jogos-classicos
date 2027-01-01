import { antigos } from "../moveis-antigos.js";
import { escrever, impressao, tabuas } from "../moveis-novos.js";
import { raros } from "../moveis-raros.js";
import { jaguar } from "../controles-raros.js";
import { sorteio } from "../pecas.js";
import { RepeatWrapping } from "../lib/three.js";

const repete = (t) => { t.wrapS = t.wrapT = RepeatWrapping; return t; };
// Parede de ripas de madeira escura
const parede = () => repete(impressao(512, 512, (g, w, h) => { const a = sorteio(94); g.fillStyle = "#1c1428"; g.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { const d = g.createLinearGradient(i * 32, 0, i * 32 + 24, 0); d.addColorStop(0, "#6a4a78"); d.addColorStop(.2, "#543a66"); d.addColorStop(1, "#3c2950"); g.fillStyle = d; g.fillRect(i * 32, 0, 24, h); g.fillStyle = "rgba(20,10,30,.16)"; for (let j = 0; j < 7; j++) g.fillRect(i * 32 + a() * 22, 0, 1.5, h); } }));
const noAr = () => impressao(640, 220, (g, w, h) => { const d = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, 380); d.addColorStop(0, "#ff4a3a"); d.addColorStop(1, "#8c0f16"); g.fillStyle = d; g.fillRect(0, 0, w, h); escrever(g, "GRAVANDO", w / 2, h / 2 + 6, 560, 124, "#fff4e0", 900); });
const partitura = () => impressao(430, 550, (g, w, h) => { const a = sorteio(5); g.fillStyle = "#f7f0de"; g.fillRect(0, 0, w, h); escrever(g, "MÚSICA NOVA", w / 2, 46, 300, 36, "#4a2a6a", 900); g.strokeStyle = "#8a8294"; g.fillStyle = "#2a2036"; g.lineWidth = 2; for (let j = 0; j < 5; j++) { const y = 100 + j * 88; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(26, y + i * 11); g.lineTo(w - 26, y + i * 11); g.stroke(); } for (let i = 0; i < 9; i++) { const x = 60 + i * 40, q = y + a() * 44; g.beginPath(); g.ellipse(x, q, 8, 6, -.4, 0, 7); g.fill(); g.fillRect(x + 5, q - 34, 3, 34); if (i % 3 === 1) g.fillRect(x + 5, q - 36, 42, 6); } } });
const capa = (t, a, b) => impressao(300, 300, (g, w, h) => { const d = g.createLinearGradient(0, 0, w, h); d.addColorStop(0, a); d.addColorStop(1, b); g.fillStyle = d; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 5; for (let i = 0; i < 6; i++) { g.beginPath(); for (let x = 0; x <= w; x += 8) g.lineTo(x, 200 - i * 24 + Math.sin(x * .03 + i) * 22 * (1 - i * .1)); g.stroke(); } escrever(g, t, w / 2, 262, 260, 44, "#ffffff", 900); });

// Estúdio de música em 1994: neon na parede, sintetizador e mesa de som. O Jaguar é a folga entre uma gravação e outra.
export default function estudio94(kit, tela) {
  const k = raros(antigos(kit)), c = k.camada(0, 0), { plastico, liso, luz, mapa } = k, onda = (f, a, v, n = 15, w = 11.4) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return [(u - .5) * w, Math.sin(u * f + v) * a * Math.sin(u * Math.PI) ** .7]; });
  k.parede(c, parede(), { z: -23, u: 16, v: 16, rough: .7 }); k.mesa(c, tabuas({ cores: ["#4a2f2a", "#553630", "#422a26", "#5c3b32"], escuro: "#22120f", claro: "#8a5c4c", n: 5, semente: 9 }), { u: 26, baixo: "#1d1420", rough: .46, gavetas: [] });
  const t = k.televisor(c, tela, { x: 3.4, z: -8.8, giro: -.08, w: 20.6, h: 15, d: 12, tela: [13.6, 10.2, 0, 8.4], corpo: plastico("#3a3a44", .42, .1), aro: plastico("#111114", .4), canto: 1, quina: .4, abaulado: .24 }); [-8.5, 8.5].forEach((x) => k.repetir(t, k.gCaixa(1.7, .16, .06, .02), liso("#0b0b0e", .8), Array.from({ length: 18 }, (_, i) => [x, 3.2 + i * .58, .1]))); k.letreiro(t, "AURORA 29", .44, "#b9b4c4", 2.4, 1.5, .06, { de: "frente", espaco: 4 }); k.caixa(t, .3, .3, .1, luz("#46e05a", 1.1), 6.6, 1.36, .04, null, .06); k.repetir(t, k.gCaixa(.7, .3, .2, .08), plastico("#4a4a54", .4), [-3, -2, -1].map((x) => [x, 1.5, .06]));
  const av = k.plugues(t, -6.4, 1.7, .06, ["#e8b71e", "#e9e6df", "#c22a22"], -1);
  // A parede: espuma, neon e a luz de gravação
  k.espuma(c, -30, 7.6, -22.7, 5, 4, { cores: ["#3a2c4c", "#7a2c5e"] }); k.neon(c, -14.4, 15.4, -20.6, 12.6, 7, [[onda(12.6, 2.5, 0), "#ff4fa8"], [onda(18.8, 1.5, 1.4, 21), "#45d8ff"], [[[-5.6, -2.9], [5.6, -2.9]], "#ffd23a"]]);
  k.espuma(c, 15.4, 7.6, -22.7, 4, 4, { cores: ["#3a2c4c", "#2c5a74"] }); k.caixa(c, 9, 3.4, .9, plastico("#16131c", .4), 20.6, 16.4, -21.6, null, .2).castShadow = false; k.chapa(c, 8.4, 2.9, k.acesa(noAr(), 1.15), 20.6, 18.1, -21.1);
  // Os instrumentos
  k.caixaDeSom(c, -20.8, 0, -14.4, .5, { t: 1.02 }); k.caixaDeSom(c, 20.2, 0, -14, -.5, { t: 1.02 }); k.sintetizador(c, -13.8, -6.4, .34, { t: .74 }); k.mesaDeSom(c, -15.7, 2.9, .44, { t: .74 });
  k.microfone(c, 17.2, -6.2, -.5, { t: .98 }); k.fone(c, 18.4, 1.6, -.9, { cor: "#1d1d24", detalhe: "#ff4fa8", micro: false, t: .92 }); k.caderno(c, 11.4, 6.6, -.22, partitura(), { w: 6.6, d: 8.4 }); k.lapisSolto(c, 12.6, 6.4, .6, "#ffc93a");
  [[18.8, 7.2, .5, "NOITE", "#ff4fa8", "#3a1a6a"], [18.5, 7.5, .2, "PULSO", "#45d8ff", "#1a2a7a"]].forEach(([x, z, g, n, a, b], i) => { const q = k.grupo(c, x, i * .42, z, g); k.caixa(q, 4.6, .4, 4, plastico("#dfe6ee", .2, .01), 0, 0, 0, null, .05); k.chapa(q, 3.9, 3.8, mapa(capa(n, a, b), .3), .28, .41, 0, { rx: -Math.PI / 2 }); k.caixa(q, .5, .42, 4, plastico("#17171b", .4), -2.05, 0, 0, null, .04); if (!i) k.encostar(c, 4.8, 4.2, x, z, g); });
  const fio = k.controle(c, jaguar, -7.4, 7.4, .3, .9, [.5, 2.3]);
  return {
    fundo: "#4a3466", ceu: ["#f4e6ff", "#5a3a6a", .98], sol: { cor: "#ffeedd", forca: 2.5, de: [-11, 21, 12], suave: 4 },
    pontos: [["#ff4fa8", 420, -13, 14, -12, 40], ["#45c8ff", 260, 19, 15, -8, 40], ["#ffb07a", 90, 6, 16, 12, 40]],
    reflexo: { parede: "#8a5ab0", mesa: "#6a4038", teto: "#fff2ff", lado: "#ff9ad0", outro: "#8adcff", forca: .46 },
    vista: { x: .6, y: 7.2, z: -4, alto: 28, largo: 29, elev: .27, nitido: 15 },
    tv: { frente: [2.8, 8.6, -11], brilho: 130 },
    cabo: { cor: "#17171a", caminho: [[-2.4, .19, -5.5], [-4.2, .19, -4.9], [-5.7, .19, -5.7], ...av] },
    controle: { cor: "#17171a", raio: .13, caminho: [[-1.5, .2, 6.6], [-3, .14, 7.8], [-4.4, .14, 5.6], [-7.6, .14, 3.6], ...fio.map(([x, y, z]) => [x, Math.max(.14, y), z])] },
  };
}
