// Cartões dos jogos de 2001 em diante. Mesmo formato do cartoes.js: luz, fundo pintado, objetos e a caixa do jogo.
import { T, acaso, textura } from "./base.js";
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as F from "./fundos.js";
import { DIA, campina, colar, lombada, pista, radial, retrato, titulo } from "./partes.js";

const TAU = Math.PI * 2;
const chao = (k, objeto, piso) => O.terreno(k, objeto(0, 0, 0, { traco: 0 }), piso);
/** Espalha uma peça pequena: [x, z, tamanho]. */
const varios = (objeto, lista, fazer) => lista.forEach(([x, z, esc = 1], i) => fazer(objeto(x, 0, z, { giro: i * 1.7, esc }), i));
const degrade = (c, w, h, cores, y0 = 0, y1 = h) => { const d = c.createLinearGradient(0, y0, 0, y1); cores.forEach(([p, q]) => d.addColorStop(p, q)); c.fillStyle = d; c.fillRect(0, y0, w, y1 - y0); };
const poligono = (g, c, pontos) => { g.fillStyle = c; g.beginPath(); pontos.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
const bola = (g, c, x, y, rx, ry = rx) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); };

// ---------- Pinturas de fundo ----------

/** Mundo em forma de anel, que sobe do horizonte e se fecha no alto. */
const anel = (g, x, base, rx, ry, e = 1) => { for (const [d, c, f] of [[1.5, "#2f6488", 1], [0, "#cfeae4", 1], [-.4, "#8ec6c0", .62]]) for (let i = 0; i <= 220; i++) { const a = Math.PI * i / 220, s = Math.sin(a); bola(g, c, x + Math.cos(a) * rx + d * Math.sign(Math.cos(a)) * -1, base - s * ry + d * .5, (1.6 + 5.4 * (1 - s) ** 1.2) * e * f); } for (let i = 0; i < 34; i++) { const a = Math.PI * acaso(i * 3 + 2), s = Math.sin(a), r = (.8 + 2.6 * (1 - s)) * e; bola(g, i % 3 ? "#5d9f78" : "#fdfff8", x + Math.cos(a) * rx, base - s * ry, r, r * .8); } };
const arvoreSeca = (g, x, base, alt, c, semente = 1) => { g.strokeStyle = c; g.lineCap = "round"; const galho = (x0, y0, a, l, e, n) => { const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; g.lineWidth = e; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); if (n) [-1, 1].forEach((d) => galho(x1, y1, a + d * (.35 + acaso(semente + n * 3 + d + x0) * .4), l * .68, e * .62, n - 1)); }; galho(x, base, -Math.PI / 2, alt * .36, alt * .06, 4); };
/** Montanha com o topo branco. */
const picos = (g, base, lista, c, luz, neve = "#ffffff") => { F.serra(g, base, lista, c, luz); lista.forEach(([x, a, l]) => poligono(g, neve, [[x, base - a], [x + l * .3, base - a * .7], [x + l * .14, base - a * .76], [x + l * .04, base - a * .64], [x - l * .1, base - a * .75], [x - l * .28, base - a * .72]])); };
const respingo = (g, c, x, y, r, semente = 1) => { bola(g, c, x, y, r); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + acaso(i + semente), q = r * (1 + acaso(i * 3 + semente) * .7), e = r * (.2 + acaso(i * 5 + semente) * .2); g.strokeStyle = c; g.lineWidth = e; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); g.stroke(); bola(g, c, x + Math.cos(a) * q, y + Math.sin(a) * q, e * .8); } };
const arcoIris = (g, x, y, r, e = 5) => ["#ff5f6a", "#ffa53a", "#ffe45a", "#6fe07a", "#4ab8ff", "#a87aff"].forEach((c, i) => { g.strokeStyle = c; g.lineWidth = e + .6; g.beginPath(); g.arc(x, y, r - i * e, Math.PI, 0); g.stroke(); });
const fumaca = (g, x, y, c, passos = 7, r = 5, vento = 5) => { for (let i = 0; i < passos; i++) bola(g, c, x + i * vento * .8 + Math.sin(i * 1.7) * 3, y - i * r * 1.25, r * (.7 + i * .2)); };
const pinheiros = (g, base, xs, alt, c) => xs.forEach((x, i) => { const a = alt * (.7 + acaso(i + x) * .5); [0, .28, .54].forEach((p) => poligono(g, c, [[x - a * (.24 - p * .2), base - a * p], [x, base - a * (p + .5)], [x + a * (.24 - p * .2), base - a * p]])); });
const ondas = (g, y0, y1, w, c, luz) => { g.fillStyle = c; g.fillRect(0, y0, w, y1 - y0); g.fillStyle = luz; for (let i = 0; i < 46; i++) { const y = y0 + 3 + acaso(i * 3) * (y1 - y0 - 4); g.fillRect(acaso(i * 7) * w, Math.round(y), 5 + acaso(i) * 16 * ((y - y0) / (y1 - y0) + .3), 1.4); } };
/** Prédio em ruínas, com o topo quebrado. */
const ruina = (g, x, base, l, a, c, luz, janelas) => { const p = [[x, base]]; for (let i = 0; i <= 5; i++) p.push([x + l * i / 5, base - a * (.76 + acaso(i * 3 + x) * .24)]); p.push([x + l, base]); poligono(g, c, p); g.fillStyle = luz; g.fillRect(x, base - a * .76, l * .2, a * .76); g.fillStyle = janelas; for (let i = 0; i < Math.floor(l / 6); i++) for (let j = 0; j < Math.floor(a * .7 / 8); j++) if (acaso(i * 5 + j * 3 + x) > .35) g.fillRect(x + 3 + i * 6, base - a * .7 + j * 8, 3, 4.4); };

export const MODERNOS = {
  "halo": {
    luz: { ...DIA, sol: ["#fff4de", 3.1, [-15, 24, 16]], ceu: ["#e8f6ff", "#5a8a7a", .9], contra: ["#8fd8ff", 1.7, [14, 10, -18]] },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#173a78"], [.2, "#2f73b4"], [.42, "#76bfdc"], [.6, "#dff4ea"]]); g.fillStyle = "#ffffff"; for (let i = 0; i < 26; i++) g.fillRect(acaso(i) * w, acaso(i * 7) * 70, 1.3, 1.3); F.sol(g, 226, 62, 17, "#d8c8f0", "#8a7ad0"); bola(g, "#b8a4e0", 231, 66, 11); anel(g, 146, 214, 122, 196);
      F.nuvem(g, 26, 118, .7, "#f4fcff", "#bfe0ea"); F.nuvem(g, 228, 134, .6, "#f4fcff", "#bfe0ea"); picos(g, 192, [[44, 66, 58], [250, 74, 62], [150, 42, 60]], "#4f7f9c", "#76a8bc", "#e8fbff"); F.morro(g, 96, 200, 150, 34, "#3f9268", "#6cbf8a", "#2f7452"); F.morro(g, 226, 200, 150, 28, "#358258", "#5fb07c", "#286846"); pinheiros(g, 196, [8, 20, 128, 140, 176, 270, 282], 26, "#1f5a48");
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, N.PISOS.anel()); caixa(-7.7, -3.4, .4); con(5.7, -1.1, -.4, 1.08); ctl(-3.6, 8.1, -.06, 1);
      N.capacete(k, objeto(11, 0, 7, { giro: -.62, esc: 1.02 })); const e = objeto(.6, .6, -7, { giro: .1, esc: 1.32 }); e.rotation.z = -.1; N.espadaDeLuz(k, e); const degrau = objeto(10.4, 0, -8.4); k.caixa(degrau, 11, 2.5, 5, O.cor("#3f8f68", .85), 0, 0, 0, null, .5); k.caixa(degrau, 11.2, .5, 5.2, O.cor("#79c493", .85), 0, 2.2, 0, null, .24); N.jipe(k, objeto(9.8, 2.6, -8.4, { giro: .85, esc: .92 }));
      N.cristais(k, objeto(-12.9, 0, 5.4, { esc: .92 }), "#5fd0ff"); N.cristais(k, objeto(3.9, 0, 9.4, { giro: 1, esc: .58 }), "#5fd0ff"); varios(objeto, [[-10.6, 9.2, .8], [13.4, 1.6, .8], [-14, 9.4, .7]], (g) => N.capim(k, g, ["#2f8258", "#5fb880", "#9ae0a0"]));
    },
    console: "xbox", controle: "xbox", fio: [[0, .6, -2.3], [-4.18, 1.05, 3.9]],
    caixa: {
      cor: "#4fae2f", lombada: lombada("#1c3f66", "HALO", "#dff6ff", "900 {}px Orbitron", 120),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#122f66"], [.45, "#2f7fb8"], [.75, "#a8dce0"], [1, "#3f8a6a"]]); radial(c, w, h, 500, 780, 620, "#dffcff"); c.save(); c.scale(3.6, 3.6); anel(c, 139, 330, 118, 290, 1.5); c.restore(); poligono(c, "#2c6a54", [[0, 1380], [0, 1190], [220, 1110], [430, 1190], [700, 1100], [1000, 1200], [1000, 1380]]);
        const e = retrato(560, 1000, 7, (k, g, objeto) => N.espadaDeLuz(k, objeto(0, -5.6, 0)), { olho: [0, 1, 30] }), f = retrato(900, 860, 8.4, (k, g, objeto) => N.capacete(k, objeto(0, -3, 0, { giro: -.42, esc: 1.12 })), { olho: [0, 3, 30] }); colar(c, e, 560, 420, 460, undefined, { giro: .5 }); colar(c, f, 60, 540, 830, undefined, { traco: 12 });
        c.fillStyle = "#6cc82e"; c.fillRect(0, 0, w, 62); titulo(c, [["HALO", .92]], { x: 40, y: 96, larg: w - 80, fonte: "900 {}px Orbitron", tintas: ["#f4fdff"], contorno: "#0e2a56", traco: .16 }); titulo(c, [["COMBAT EVOLVED", .78]], { x: 40, y: 372, larg: w - 80, fonte: "900 {}px Orbitron", tintas: ["#8ff0ff"], contorno: "#0e2a56", traco: .26 });
      },
    },
  },

  "resident-evil-4": {
    luz: { sol: ["#c8dcff", 2.3, [-14, 22, 13]], ceu: ["#a8c4dc", "#3a3a34", .85], contra: ["#ff9a4a", 2.3, [13, 8, -17]], reflexo: { parede: "#7f98a8", mesa: "#4a5444", teto: "#c8d8e0", lado: "#a8c0d0", outro: "#ff9a50", forca: .55 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#0f2030"], [.24, "#23464e"], [.44, "#4f7a68"], [.6, "#b0b880"]]); F.sol(g, 176, 66, 25, "#f8f2cc", "#a8d0b0"); bola(g, "#e4dcae", 168, 60, 5); bola(g, "#e4dcae", 184, 74, 7, 5); bola(g, "#e4dcae", 181, 56, 3);
      F.nuvem(g, 196, 82, .9, "#4a7070", "#33585c"); F.nuvem(g, 40, 54, .8, "#3a6064", "#284a50"); F.nuvem(g, 110, 104, .6, "#5f8674", "#4a7066"); F.serra(g, 190, [[60, 58, 90], [236, 66, 84]], "#2c4c4c", "#3c6460");
      // Igreja no morro
      F.morro(g, 214, 200, 170, 44, "#22393a", "#2f4e4c", "#1a2c2e"); g.fillStyle = "#14252a"; g.fillRect(214, 116, 14, 46); poligono(g, "#14252a", [[211, 117], [221, 92], [231, 117]]); g.fillRect(219.6, 82, 2.6, 13); g.fillRect(216, 86, 10, 2.4); g.fillRect(226, 136, 34, 26); poligono(g, "#14252a", [[222, 137], [242, 120], [264, 137]]); g.fillStyle = "#ffb84a"; [[219, 124, 4, 6], [232, 144, 4, 7], [241, 144, 4, 7], [250, 144, 4, 7]].forEach((q) => g.fillRect(...q));
      [[14, 118, 1], [92, 92, 7], [142, 84, 3], [276, 126, 5]].forEach(([x, a, s]) => arvoreSeca(g, x, 200, a, "#101e24", s)); F.morro(g, 60, 204, 190, 22, "#1c3030", "#28423e", "#152426"); g.globalAlpha = .3; F.nuvem(g, 20, 178, 1.6, "#c8dcc0", "#c8dcc0"); F.nuvem(g, 150, 184, 1.8, "#c8dcc0", "#c8dcc0"); g.globalAlpha = 1;
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, N.PISOS.noite()); caixa(-7.7, -3.4, .4); con(5.2, .2, -.42, 1.26); ctl(-3.4, 8.1, -.08, 1.06); N.cabana(k, objeto(9.6, 0, -8.4, { giro: -.42, esc: 1.12 })); N.tocha(k, objeto(.7, 0, -5.6, { esc: 1.35 })); N.tocha(k, objeto(13.2, 0, -2.4, { esc: .92 }), 5);
      N.maleta(k, objeto(10.4, 0, 7.4, { giro: -.46, esc: .84 })); N.vasoDeErva(k, objeto(-12.8, 0, 5.6, { esc: .92 })); N.vasoDeErva(k, objeto(-10.6, 0, 8.8, { giro: 1, esc: .7 }), "#e0402e", "#ff8a5a"); varios(objeto, [[3.4, 9.6, .8], [-14, 9.6, .7], [14, 3, .8]], (g) => N.capim(k, g, ["#3f5a34", "#64804a", "#8a9c5a"]));
    },
    console: "gc", controle: "gc", fio: [[0, .6, -2.2], [-2.85, 3, 4.1]],
    caixa: {
      cor: "#17171c", lombada: lombada("#101014", "RESIDENT EVIL 4", "#f0b84a", "700 {}px Oswald", 118),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#1a0f0c"], [.3, "#7a2c12"], [.58, "#f08a2a"], [.8, "#ffd070"], [1, "#6d2410"]]); radial(c, w, h, 560, 820, 480, "#fff0a8"); c.save(); [[120, 1300, 1], [860, 1260, 5], [330, 1120, 3], [680, 1080, 8]].forEach(([x, a, s]) => arvoreSeca(c, x, 1400, a, "#170c0c", s)); c.restore(); poligono(c, "#1c100e", [[0, 1380], [0, 1210], [300, 1170], [620, 1230], [1000, 1180], [1000, 1380]]);
        const f = retrato(900, 860, 12.4, (k, g, objeto) => N.cabana(k, objeto(0, -4.6, 0, { giro: -.36 }), { parede: ["#4a2c1c", "#3c2216"], telhado: "#241820" }), { olho: [0, 5, 30] }), t = retrato(300, 900, 3.6, (k, g, objeto) => N.tocha(k, objeto(0, -5, 0)), { olho: [0, 2, 30] }); colar(c, f, 330, 640, 640, undefined, { cor: "#170c0c" }); colar(c, t, 60, 520, 270, undefined, { cor: "#170c0c" });
        titulo(c, [["RESIDENT EVIL", .9]], { x: 40, y: 80, larg: w - 80, fonte: "700 {}px Oswald", tintas: ["#fff2dc"], contorno: "#170c0c", traco: .2 }); titulo(c, [["4", .28]], { x: 300, y: 260, larg: w - 80, fonte: "700 {}px Oswald", tintas: ["#ff3a24"], contorno: "#170c0c", traco: .12 });
      },
    },
  },

  "gears-of-war": {
    luz: { sol: ["#fff0dc", 2.9, [-15, 20, 15]], ceu: ["#f0dcc8", "#5a4a44", .85], contra: ["#ff7a3a", 2, [13, 9, -17]], reflexo: { parede: "#d8b090", mesa: "#7a6a60", teto: "#ffecd8", lado: "#e8c8a0", outro: "#ff9a60", forca: .56 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#3c2c34"], [.18, "#74484a"], [.36, "#c4724a"], [.5, "#f6b46c"], [.62, "#ffe2a4"]]); F.sol(g, 158, 128, 24, "#fff0c0", "#ffc880"); fumaca(g, 60, 128, "#5a3c40", 9, 9, 6); fumaca(g, 216, 120, "#6d4644", 9, 8, 4); fumaca(g, 126, 112, "#8a5648", 7, 5, 5);
      [[96, 30, 74], [150, 24, 58], [196, 30, 88]].forEach(([x, l, a]) => ruina(g, x, 190, l, a, "#b07a5c", "#c89070", "#f0b47c")); g.fillStyle = "#7a5048"; g.fillRect(226, 118, 44, 80); bola(g, "#7a5048", 248, 118, 22, 20); g.fillRect(246, 88, 4, 14); g.fillStyle = "#94665a"; [230, 240, 250, 260].forEach((x) => g.fillRect(x, 130, 5, 62)); bola(g, "#94665a", 240, 114, 8, 10);
      [[-6, 40, 112], [40, 34, 78], [266, 34, 104], [118, 30, 44]].forEach(([x, l, a]) => ruina(g, x, 196, l, a, "#55383a", "#6d4a48", "#d8804a")); g.fillStyle = "#ffc46a"; for (let i = 0; i < 40; i++) g.fillRect(acaso(i) * w, 30 + acaso(i * 3) * 150, 1.6, 1.6);
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, N.PISOS.lajes()); caixa(-7.7, -3.4, .4); con(5.9, -1.4, -.36, .98); ctl(-3.8, 8.1, -.04, 1.04); N.coluna(k, objeto(.4, 0, -7.6), 12.6); N.coluna(k, objeto(12.6, 0, -7, { giro: .5 }), 9.4); N.coluna(k, objeto(6.6, 0, -9.2, { giro: 1.2, esc: .9 }), 6.6);
      const f = objeto(7.8, .5, 7.8, { giro: -.2, esc: .78 }); N.fuzilSerra(k, f); N.engrenagem(k, objeto(6.6, 12.4, -6, { giro: -.3, esc: 1.06 })); N.sacos(k, objeto(-12.4, 0, 7.4, { giro: .35, esc: .56 })); N.entulho(k, objeto(13.4, 0, 1.4, { giro: .4, esc: .9 })); N.entulho(k, objeto(2.8, 0, -6, { giro: 1.4, esc: .7 }));
    },
    console: "x360", controle: "x360",
    caixa: {
      cor: "#7fc241", lombada: lombada("#2a1416", "GEARS OF WAR", "#f0d8c0", "400 {}px 'Black Ops One'", 112),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#1c1216"], [.4, "#5a1f1c"], [.7, "#b8442a"], [1, "#2a1416"]]); radial(c, w, h, 500, 800, 620, "#ff9a50"); const f = retrato(900, 900, 6, (k, g, objeto) => N.engrenagem(k, objeto(0, -2.6, 0, { giro: -.2 })), { olho: [0, 1, 30] }), r = retrato(1100, 480, 15, (k, g, objeto) => N.fuzilSerra(k, objeto(-.6, -2.2, 0, { giro: -.12 })), { olho: [0, 2, 30] });
        colar(c, f, 110, 470, 780, undefined, { cor: "#170b0d", traco: 14 }); colar(c, r, 0, 760, 1000, undefined, { cor: "#170b0d", traco: 13, giro: -.3 }); c.fillStyle = "#7fc241"; c.fillRect(0, 0, w, 62);
        titulo(c, [["GEARS", .84], ["OF WAR", .84]], { x: 40, y: 86, larg: w - 80, fonte: "400 {}px 'Black Ops One'", tintas: ["#ffeede"], contorno: "#170b0d", traco: .16, folga: .86 });
      },
    },
  },

  "wii-sports": {
    luz: DIA,
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#3aa4ee"], [.3, "#7fd0ff"], [.58, "#e8faff"]]); F.nuvem(g, 40, 44, .95); F.nuvem(g, 196, 30, .8); F.nuvem(g, 128, 78, .6); F.nuvem(g, 250, 88, .7);
      // Arquibancada com a torcida
      F.morro(g, 40, 176, 150, 44, "#7fd46c", "#aef08c", "#5fb84f"); F.morro(g, 252, 176, 150, 52, "#7fd46c", "#aef08c", "#5fb84f"); g.fillStyle = "#f6fbff"; g.fillRect(0, 122, w, 9); g.fillStyle = "#c8dcec"; g.fillRect(0, 131, w, 3); g.fillStyle = "#8fb0cc"; g.fillRect(0, 134, w, 66); [14, 80, 146, 212, 278].forEach((x) => { g.fillStyle = "#e6f0f8"; g.fillRect(x, 131, 4, 60); });
      for (let j = 0; j < 7; j++) for (let i = 0; i < 48; i++) { const x = i * 6.2 + (j % 2) * 3, y = 140 + j * 7; if (acaso(i * 3 + j * 7) < .12) continue; bola(g, ["#ffd9b0", "#e8b088", "#b87a50"][Math.floor(acaso(i + j * 5) * 3)], x, y, 2); g.fillStyle = ["#ff5a5a", "#ffd23f", "#3f8ff0", "#5fc85a", "#ff8ac0", "#ffffff"][Math.floor(acaso(i * 7 + j) * 6)]; g.fillRect(x - 2.2, y + 1.6, 4.4, 4); }
      for (let i = 0; i < 14; i++) poligono(g, ["#ff5a5a", "#ffd23f", "#3f8ff0", "#5fc85a"][i % 4], [[i * 21, 122], [i * 21 + 12, 122], [i * 21 + 6, 110]]);
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      campina(k, objeto, false); const l = objeto(0, 0, 0, { traco: 0 }), b = O.cor("#fffaf0", .6); k.caixa(l, 40, .04, .5, b, 0, 0, -6.4, null, .01); k.caixa(l, 40, .04, .5, b, 0, 0, 5.6, null, .01); k.caixa(l, .5, .04, 12, b, 1.2, 0, -.4, null, .01); caixa(-7.7, -3.4, .4); con(3.8, -1.6, -.52, 1.34); ctl(-4.4, 8, .14, 1.1);
      [[8.6, -6.4], [7.4, -8], [9.8, -8], [6.2, -9.6], [8.6, -9.6], [11, -9.6]].forEach(([x, z]) => N.pino(k, objeto(x, 0, z, { esc: .9 }))); N.bolaDeBoliche(k, objeto(9.6, 0, 7.6, { giro: -.2, esc: 1.05 })); const r = objeto(12.1, .5, 1.2, { giro: -.3, esc: .9 }); r.rotation.z = -.12; N.raquete(k, r); const t = objeto(.2, .2, -6.6, { esc: 1.1 }); t.rotation.z = .16; N.taco(k, t);
      N.bolinha(k, objeto(13, 0, 8, { esc: .86 }), "tenis"); N.bolinha(k, objeto(3, 0, 9.4, { esc: .74 }), "beisebol"); N.luvaDeBoxe(k, objeto(-12.6, 0, 5.8, { giro: .4, esc: .78 })); N.bolinha(k, objeto(8, 15.6, -6, { esc: .9 }), "tenis");
    },
    console: "wii", controle: "wii",
    caixa: {
      cor: "#f4f6f8", lombada: lombada("#ffffff", "Wii Sports", "#2f9fe0", "900 {}px Gabarito", 124),
      pintar(c, w, h) {
        c.fillStyle = "#fbfdff"; c.fillRect(0, 0, w, h); const paineis = [["#59c1f2", "#bfeaff"], ["#f2b24a", "#ffe9b0"], ["#6fce5c", "#d4f8b8"], ["#f2705a", "#ffcdb8"], ["#9a86ec", "#dcd2ff"]], ob = [(k, g) => { g.position.y = -5.6; N.raquete(k, g); }, (k, g) => { g.position.y = -5; g.rotation.z = -.35; g.position.x = -2; N.taco(k, g); }, (k, g) => { g.position.set(-1.2, -4.8, 0); N.bandeiraDeGolfe(k, g); }, (k, g) => { g.position.y = -2.7; g.rotation.y = -.3; N.luvaDeBoxe(k, g); }, (k, g) => { g.position.y = -3.4; N.pino(k, g); }], larg = [12.4, 11.6, 11.4, 7, 7.6];
        [[30, 440, 300, 440], [350, 440, 300, 440], [670, 440, 300, 440], [30, 900, 460, 440], [510, 900, 460, 440]].forEach(([x, y, a, b], i) => { c.save(); c.beginPath(); c.roundRect(x, y, a, b, 40); c.clip(); const d = c.createLinearGradient(0, y, 0, y + b); d.addColorStop(0, paineis[i][0]); d.addColorStop(1, paineis[i][1]); c.fillStyle = d; c.fillRect(x, y, a, b); const f = retrato(a, b, larg[i] * a / Math.max(a, b), ob[i], { olho: [0, 3, 30] }); colar(c, f, x, y, a, b, { traco: 8 }); c.restore(); });
        titulo(c, [["Wii Sports", .92]], { x: 40, y: 150, larg: w - 80, fonte: "900 {}px Gabarito", tintas: ["#2f9fe0"], contorno: "#ffffff", traco: .1 }); c.fillStyle = "#8fd4f4"; c.fillRect(30, 60, w - 60, 26);
      },
    },
  },

  "the-last-of-us": {
    luz: { sol: ["#fff0c4", 3.1, [-15, 22, 14]], ceu: ["#eefae0", "#6a7a5a", .9], contra: ["#ffd88a", 1.7, [13, 9, -17]], reflexo: { parede: "#d8e0b8", mesa: "#74845e", teto: "#fdfbea", lado: "#f4ecc0", outro: "#ffdf9a", forca: .52 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#5fa8b4"], [.22, "#98cfc0"], [.42, "#e4eab4"], [.6, "#ffdc92"]]); F.sol(g, 146, 134, 21, "#fff8d8", "#fff0b0"); F.nuvem(g, 24, 40, .85, "#eefaf0", "#c0e0d0"); F.nuvem(g, 196, 26, .7, "#eefaf0", "#c0e0d0"); F.nuvem(g, 128, 66, .5, "#f8fbe8", "#d8e8c8"); F.serra(g, 190, [[70, 60, 90], [220, 70, 100]], "#8fb8a0", "#a8ccae");
      // Dois prédios altos encostados um no outro
      const torre = (x, l, a, tomba, c, luz, jan) => { g.save(); g.translate(x, 194); g.rotate(tomba); ruina(g, 0, 0, l, a, c, luz, jan); for (let i = 0; i < 9; i++) bola(g, ["#6d9a58", "#86b466"][i % 2], acaso(i * 3 + x) * l, -a * (.1 + acaso(i * 7 + x) * .7), 3 + acaso(i) * 4, 4 + acaso(i * 5) * 6); g.restore(); };
      torre(186, 26, 122, .16, "#7f9a94", "#98b2a4", "#5c7a7c"); torre(236, 28, 136, -.04, "#74908c", "#8caaa0", "#546f74"); [[92, 26, 62], [120, 20, 46], [262, 30, 74], [-8, 26, 80], [16, 24, 58]].forEach(([x, l, a], i) => torre(x, l, a, (i % 2 ? .03 : -.03), "#5f7f78", "#76968a", "#48646a"));
      F.morro(g, 60, 202, 170, 22, "#6fa04c", "#96c464", "#58843c"); F.morro(g, 214, 202, 190, 20, "#689a48", "#90be60", "#527e3a"); g.strokeStyle = "#3c5a5c"; g.lineWidth = 1.4; [[108, 90], [120, 84], [132, 92], [100, 80]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 4, y - 2); g.quadraticCurveTo(x - 1.5, y - 3, x, y); g.quadraticCurveTo(x + 1.5, y - 3, x + 4, y - 2); g.stroke(); });
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, N.PISOS.cidade()); caixa(-7.7, -3.4, .4); con(5.4, -.6, -.36, .94); ctl(-3.8, 8.1, -.06, 1.04, { cor: "#1e1e23", escuro: "#34343c", alavancas: true, semFio: true }); N.girafa(k, objeto(2.6, 0, -7.6, { giro: -.35, esc: 1.12 })); N.predioTomado(k, objeto(12, 0, -8.8, { giro: -.3 }), { alt: 13, larg: 5.4, semente: 3 });
      const v = objeto(11.9, 0, .6, { giro: -.4, esc: .84 }); v.rotation.order = "YXZ"; v.rotation.z = -.1; v.rotation.x = -.12; N.violao(k, v); N.mochila(k, objeto(9.4, 0, 7.8, { giro: -.35, esc: .86 })); varios(objeto, [[-12.9, 5.8, 1.2], [-10.8, 8.8, .9], [13.6, 8.4, 1], [3.4, 9.4, .9], [.6, -4.6, 1.1], [-13.8, 1, 1], [6.4, 6.4, .7]], (g) => N.capim(k, g));
    },
    console: "ps3", controle: "ps",
    caixa: {
      cor: "#d8dce4", lombada: lombada("#12181a", "THE LAST OF US", "#f0ece0", "700 {}px Oswald", 118),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#22383c"], [.35, "#5a8478"], [.62, "#d8c88a"], [.8, "#f4e0a0"], [1, "#2a3a2c"]]); radial(c, w, h, 520, 860, 420, "#fff4c4"); const p = (x, l, a, torto, s) => { const f = retrato(420, 900, 9.4, (k, g, objeto) => N.predioTomado(k, objeto(0, -8.4, 0, { giro: -.3 }), { alt: 15, larg: 5.4, semente: s, torto }), { olho: [0, 4, 30] }); colar(c, f, x, a, l, undefined, { cor: "#16211f" }); }; p(40, 420, 380, -.06, 2); p(600, 400, 420, .08, 5);
        poligono(c, "#2c4a30", [[0, 1380], [0, 1190], [240, 1140], [520, 1190], [800, 1130], [1000, 1180], [1000, 1380]]); const f = retrato(760, 900, 12.4, (k, g, objeto) => N.girafa(k, objeto(-.4, -6.6, 0, { giro: -.25 })), { olho: [0, 3, 30] }), v = retrato(420, 1000, 6.4, (k, g, objeto) => N.violao(k, objeto(0, -7.2, 0, { giro: -.2 })), { olho: [0, 2, 30] }); colar(c, f, 260, 640, 560, undefined, { cor: "#16211f" }); colar(c, v, 40, 770, 240, undefined, { cor: "#16211f", giro: -.1 });
        c.fillStyle = "#12181acc"; c.fillRect(0, 60, w, 330); titulo(c, [["THE LAST", .8], ["OF US", .8]], { x: 60, y: 72, larg: w - 120, fonte: "700 {}px Oswald", tintas: ["#fbf6e6"], contorno: "#12181a", traco: .1, folga: .82 });
      },
    },
  },

  "splatoon": {
    luz: { ...DIA, sol: ["#ffffff", 3.1, [-15, 24, 16]], ceu: ["#f0fbff", "#8a90c0", .95], contra: ["#b0f0ff", 1.5, [14, 12, -18]] },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#0fa0dc"], [.32, "#58d4f0"], [.6, "#dcfff6"]]); F.nuvem(g, 30, 40, .9, "#ffffff", "#c0f0fa"); F.nuvem(g, 210, 24, .8, "#ffffff", "#c0f0fa"); F.predios(g, 190, [[80, 22, 96], [150, 20, 84], [226, 18, 112]], "#9fd8ea");
      // Prédios coloridos com letreiros
      const bloco = (x, l, a, c, luz) => { g.fillStyle = c; g.fillRect(x, 194 - a, l, a); g.fillStyle = luz; g.fillRect(x, 194 - a, l * .22, a); g.fillStyle = "#2f3a7a"; for (let i = 0; i < Math.floor(l / 9); i++) for (let j = 0; j < Math.floor(a / 11) - 1; j++) g.fillRect(x + 4 + i * 9, 200 - a + j * 11, 5, 6); g.fillStyle = "#8a86c8"; g.fillRect(x - 2, 191 - a, l + 4, 4); };
      bloco(-4, 40, 70, "#f4f0ff", "#ffffff"); bloco(100, 38, 78, "#ff9ad0", "#ffc0e2"); bloco(176, 36, 92, "#fff0b0", "#fff9dc"); bloco(246, 46, 74, "#b8a8ff", "#d4c8ff"); g.fillStyle = "#23285c"; g.fillRect(180, 80, 30, 17); respingo(g, "#ff7a1c", 195, 88, 5, 3); g.fillStyle = "#23285c"; g.fillRect(254, 98, 28, 20); respingo(g, "#4a5cff", 268, 108, 5.6, 5); g.fillStyle = "#5a5f98"; [[108, 98], [120, 101]].forEach(([x, y]) => g.fillRect(x, y, 2, 18));
      respingo(g, "#ff7a1c", 118, 146, 13, 2); respingo(g, "#4a5cff", 202, 150, 12, 7); respingo(g, "#ff7a1c", 20, 150, 11, 9); respingo(g, "#ff7a1c", 262, 154, 10, 4); g.strokeStyle = "#3a4080"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, 104); g.quadraticCurveTo(70, 134, 140, 112); g.quadraticCurveTo(210, 128, 288, 96); g.stroke(); for (let i = 0; i < 12; i++) poligono(g, ["#ff7a1c", "#4a5cff", "#ffe14a"][i % 3], [[8 + i * 24, 114 + Math.sin(i * .62) * 8], [16 + i * 24, 114 + Math.sin(i * .62 + .3) * 8], [12 + i * 24, 124 + Math.sin(i * .62) * 8]]);
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      const L = "#ff7a1c", A = "#4a5cff"; chao(k, objeto, N.PISOS.praca()); [[-11.4, 5.8, 3.6, L, 2], [.4, 3.2, 3, L, 5], [9.4, 6.2, 3.5, A, 3], [12.4, -4, 2.8, A, 8], [2.7, 8.7, 1.3, A, 6], [2.4, -7.4, 3, L, 9]].forEach(([x, z, r, c, s]) => N.poca(k, objeto(x, 0, z, { traco: 1 }), c, r, s)); caixa(-7.7, -3.4, .4); con(5.2, -.6, -.36, 1.12);
      const jogo = textura(320, 180, (c) => { c.fillStyle = "#dfe4f6"; c.fillRect(0, 0, 320, 180); respingo(c, L, 90, 110, 56, 3); respingo(c, A, 236, 70, 52, 5); respingo(c, L, 200, 160, 20, 7); c.fillStyle = "#23285c"; c.fillRect(0, 0, 320, 22); c.fillStyle = "#ffffff"; c.fillRect(140, 5, 40, 12); });
      ctl(-4.2, 7.8, -.06, .98, { tela: O.pintura(jogo, .3, { emissive: "#ffffff", emissiveMap: jogo, emissiveIntensity: .55 }) }); N.lula(k, objeto(12, 0, -5.4, { giro: -.3, esc: 1.12 }), L); const s = objeto(1, 9.6, -6, { giro: .25, esc: .9 }); s.rotation.z = .3; N.lula(k, s, A); N.pistolaDeTinta(k, objeto(8.6, .3, 7.6, { giro: -.3, esc: .84 }), L); N.vidroDeTinta(k, objeto(13, 0, 4.2, { esc: .86 }), A); N.tenis(k, objeto(-12, .2, 6.2, { giro: -.5, esc: .74 }), A);
      [[6.4, 15.6, .9, L], [8, 17.2, .55, A], [-1.4, 17.8, .7, L], [4.6, 13.6, .45, A]].forEach(([x, y, r, c]) => k.por(objeto(x, y, -6), O.esfera(r, 18), O.cor(c, .1), 0, 0, 0));
    },
    console: "wiiu", controle: "wiiu",
    caixa: {
      cor: "#1f9fd8", lombada: lombada("#ff7a1c", "SPLATOON", "#ffffff", "400 {}px 'Luckiest Guy'", 128),
      pintar(c, w, h) {
        c.fillStyle = "#ffe14a"; c.fillRect(0, 0, w, h); respingo(c, "#ff7a1c", 210, 560, 330, 4); respingo(c, "#ff7a1c", 760, 1180, 300, 8); respingo(c, "#4a5cff", 800, 560, 300, 2); respingo(c, "#4a5cff", 190, 1210, 280, 6); const l = retrato(900, 1000, 8.6, (k, g, objeto) => { const o = objeto(0, -4.4, 0, { giro: -.2 }); o.rotation.z = .1; N.lula(k, o, "#ff7a1c"); }, { olho: [0, 2, 30] }), p = retrato(900, 620, 11, (k, g, objeto) => N.pistolaDeTinta(k, objeto(-.2, -3.6, 0, { giro: -.2 }), "#4a5cff"), { olho: [0, 2, 30] });
        colar(c, l, 110, 400, 700, undefined, { traco: 14 }); colar(c, p, 330, 930, 640, undefined, { traco: 12, giro: -.14 }); c.fillStyle = "#1fa8e0"; c.fillRect(0, 0, w, 60); titulo(c, [["SPLATOON", .94]], { x: 30, y: 120, larg: w - 60, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#ffffff"], contorno: "#1b1a4a", traco: .24, torto: 1.5 });
      },
    },
  },

  "god-of-war": {
    luz: { sol: ["#fff6ea", 2.9, [-15, 22, 15]], ceu: ["#eef8ff", "#7f98b4", .95], contra: ["#9fdcff", 1.9, [13, 9, -17]], reflexo: { parede: "#cfe4f2", mesa: "#a8c4d8", teto: "#ffffff", lado: "#e0f0f8", outro: "#a8dcf4", forca: .55 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#3f6f9c"], [.24, "#76a8cc"], [.46, "#b8dcea"], [.62, "#eef8f6"]]); F.nuvem(g, 14, 52, 1.1, "#d4e8f2", "#a8c8dc"); F.nuvem(g, 178, 32, .9, "#d4e8f2", "#a8c8dc"); F.nuvem(g, 104, 88, .7, "#e4f2f8", "#c0dcea");
      picos(g, 192, [[84, 116, 78], [210, 132, 84]], "#7f9fbc", "#a4c0d6", "#ffffff"); picos(g, 192, [[24, 88, 62], [148, 78, 58], [276, 96, 60]], "#64849f", "#88a8c0", "#f4fbff"); pinheiros(g, 192, [4, 14, 26, 112, 124, 138, 150, 262, 274, 286], 34, "#33566a"); g.fillStyle = "#9cc8dc"; g.fillRect(0, 186, w, 20); g.fillStyle = "#e0f4fa"; for (let i = 0; i < 20; i++) g.fillRect(acaso(i) * w, 187 + acaso(i * 3) * 9, 8 + acaso(i * 7) * 16, 1.4);
      g.fillStyle = "#ffffff"; for (let i = 0; i < 90; i++) { const r = 1 + acaso(i * 5) * 1.8; g.fillRect(acaso(i) * w, acaso(i * 3) * 190, r, r); }
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, N.PISOS.neve()); caixa(-7.7, -3.4, .4); con(5.2, -.4, -.36, 1); ctl(-3.8, 8.1, -.06, 1.04); N.serpente(k, objeto(6.6, -2.4, -9.4, { giro: -.12, esc: .98 })); const m = objeto(.3, -.4, -5.8, { giro: .12, esc: 1.12 }); m.rotation.z = .2; N.machado(k, m); N.pedraDeRuna(k, objeto(12.7, 0, -2.6, { giro: -.3, esc: 1 }), 7);
      const e = objeto(10.6, .1, 7.2, { giro: -.35, esc: .86 }); e.rotation.order = "YXZ"; e.rotation.x = -.2; N.escudoRedondo(k, e); N.pinheiroComNeve(k, objeto(-13, 0, 4.6, { esc: .72 })); varios(objeto, [[-10.6, 9, .9], [3.6, 9.6, .8], [14, 9, 1], [-14.2, 9, 1.1], [1.4, 5.6, .6]], (g) => { k.por(g, O.esfera(1.1, 18), O.cor("#fbfeff", .7), 0, 0, 0).scale.set(1.3, .5, .9); });
    },
    console: "ps4", controle: "ps4",
    caixa: {
      cor: "#2458b8", lombada: lombada("#dfe9ee", "GOD OF WAR", "#8a1a1c", "900 {}px Cinzel", 112),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#c8dce6"], [.4, "#eaf4f6"], [.7, "#9fbfd0"], [1, "#4a6a80"]]); c.save(); c.scale(3.5, 3.5); picos(c, 330, [[60, 150, 110], [230, 180, 120]], "#8fadc0", "#b4cbd8", "#ffffff"); c.restore(); poligono(c, "#f6fbfd", [[0, 1380], [0, 1170], [260, 1110], [560, 1190], [1000, 1090], [1000, 1380]]); c.fillStyle = "#ffffff"; for (let i = 0; i < 90; i++) bola(c, "#ffffff", acaso(i) * w, acaso(i * 3) * h, 3 + acaso(i * 7) * 7);
        const m = retrato(700, 1100, 7.6, (k, g, objeto) => N.machado(k, objeto(-.9, -5.5, 0, { giro: -.1 })), { olho: [0, 1, 30] }), e = retrato(700, 700, 7, (k, g, objeto) => N.escudoRedondo(k, objeto(0, -3, 0, { giro: .2 })), { olho: [0, 1, 30] }); colar(c, e, 60, 800, 500, undefined, { traco: 12 }); colar(c, m, 370, 520, 540, undefined, { traco: 12, giro: .24 }); c.fillStyle = "#2458b8"; c.fillRect(0, 0, w, 64);
        titulo(c, [["GOD OF", .72], ["WAR", .6]], { x: 30, y: 84, larg: w - 60, fonte: "900 {}px Cinzel", tintas: ["#a81c1e"], contorno: "#fbfdfe", traco: .16, folga: .84 });
      },
    },
  },

  "sea-of-thieves": {
    luz: { sol: ["#fff0cc", 3.2, [-15, 23, 15]], ceu: ["#f0fbf4", "#8a9a7a", .9], contra: ["#ffd08a", 1.6, [14, 10, -18]], reflexo: { parede: "#c8f0e4", mesa: "#c8b07a", teto: "#fffdf4", lado: "#fff0d0", outro: "#ffd8a0", forca: .52 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#1a78c0"], [.2, "#3fb0d8"], [.38, "#9fe4dc"], [.5, "#ffeebc"], [.56, "#ffd49a"]]); F.nuvem(g, 6, 96, 1.7, "#fff2dc", "#f4cfae"); F.nuvem(g, 176, 74, 1.4, "#fff2dc", "#f4cfae"); F.nuvem(g, 104, 34, .8, "#eefaf6", "#c4e6e4"); F.nuvem(g, 236, 26, .7, "#eefaf6", "#c4e6e4"); F.nuvem(g, 96, 128, 1.2, "#ffe6c0", "#f0c090");
      // Ilha em forma de caveira
      g.fillStyle = "#7f9a86"; bola(g, "#7f9a86", 244, 132, 31, 29); g.fillRect(228, 146, 34, 26); g.fillStyle = "#a4bca0"; bola(g, "#a4bca0", 234, 122, 15, 14); [[232, 137, 7], [255, 137, 7]].forEach(([x, y, r]) => bola(g, "#3f5f5c", x, y, r, r * 1.05)); poligono(g, "#3f5f5c", [[240, 152], [244, 144], [248, 152]]); g.fillStyle = "#3f5f5c"; [234, 241, 248, 255].forEach((x) => g.fillRect(x, 160, 2, 12)); bola(g, "#4f9a58", 244, 105, 24, 7); bola(g, "#6fbf66", 236, 102, 14, 5); bola(g, "#e8c888", 244, 173, 44, 5);
      ondas(g, 172, 206, w, "#1fb0ae", "#8ff0e0"); g.fillStyle = "#6fe0d4"; g.fillRect(0, 172, w, 2); g.strokeStyle = "#ffffff"; g.lineWidth = 1.5; [[120, 70], [134, 62], [66, 76]].forEach(([x, y]) => { g.beginPath(); g.moveTo(x - 5, y - 2); g.quadraticCurveTo(x - 2, y - 4, x, y); g.quadraticCurveTo(x + 2, y - 4, x + 5, y - 2); g.stroke(); });
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, N.PISOS.areia()); const agua = objeto(0, 0, 0, { traco: 0 }), t = N.mar(); t.repeat.set(3, .4); const a = k.por(agua, new T.PlaneGeometry(40, 4.6), O.pintura(t, .3), 0, .05, -7.8); a.rotation.x = -Math.PI / 2; k.caixa(agua, 40, .12, .5, O.cor("#f4fffb", .6), 0, 0, -5.4, null, .05); caixa(-7.7, -3.4, .4); con(5.6, 1, -.36, .92); ctl(-3.8, 8.2, -.06, 1.02); N.navioPirata(k, objeto(4.4, -.5, -8.2, { giro: -.12, esc: 1.06 }));
      O.palmeira(k, objeto(12.7, 0, -5), 10.6); O.bau(k, objeto(10.6, 0, 7.4, { giro: -.45, esc: .98 })); N.caveira(k, objeto(-12.6, -.3, 5.6, { giro: .5, esc: .66 })); N.lampiao(k, objeto(-10.4, 0, 8.9, { esc: .6 })); N.mapa(k, objeto(3.9, 0, 9, { giro: .2, esc: .62 })); [[8, 9.9, .4], [13.6, 9.6, .2], [7.2, 8.8, 1]].forEach(([x, z, r]) => k.tubo(objeto(x, 0, z, { giro: r }), .5, .18, O.cor("#ffc72e", .3, { metalness: .5 }), 0, 0, 0, null, .5, .05));
    },
    console: "xone", controle: "xone",
    caixa: {
      cor: "#4fae2f", lombada: lombada("#0f5a5e", "SEA OF THIEVES", "#ffd98a", "400 {}px 'Pirata One'", 138),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#0f4a6a"], [.3, "#1f9aa8"], [.52, "#8fe6cc"], [.68, "#ffe9b0"], [.7, "#17a0a4"], [1, "#0d5a66"]]); radial(c, w, h, 500, 900, 430, "#fff6cc"); c.fillStyle = "#14868e"; c.fillRect(0, 990, w, 390); c.fillStyle = "#7fe8da"; for (let i = 0; i < 36; i++) c.fillRect(acaso(i) * w, 1000 + acaso(i * 3) * 360, 50 + acaso(i * 7) * 130, 8);
        const n = retrato(1000, 960, 18, (k, g, objeto) => N.navioPirata(k, objeto(-1.4, -8.1, 0, { giro: -.2 })), { olho: [0, 3, 30] }), v = retrato(560, 560, 7, (k, g, objeto) => N.caveira(k, objeto(0, -3, 0, { giro: .35 }), "#fff2d4", "#ffd23f"), { olho: [0, 2, 30] }); colar(c, n, 60, 360, 890, undefined, { cor: "#0c2c3a", traco: 12 }); colar(c, v, 40, 960, 380, undefined, { cor: "#0c2c3a", traco: 12 }); c.fillStyle = "#6cc82e"; c.fillRect(0, 0, w, 62);
        titulo(c, [["SEA OF", .5], ["THIEVES", .8]], { x: 40, y: 80, larg: w - 80, fonte: "400 {}px 'Pirata One'", tintas: ["#ffe09a"], contorno: "#0c2c3a", traco: .2, folga: .76 });
      },
    },
  },

  "animal-crossing": {
    luz: { ...DIA, sol: ["#fff6de", 3.1, [-15, 24, 16]], ceu: ["#f6fffb", "#8fb87a", .92] },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#4ab0f0"], [.34, "#96dcff"], [.58, "#eafcff"]]); F.nuvem(g, 22, 42, 1); F.nuvem(g, 150, 26, .85); F.nuvem(g, 236, 64, .8); F.nuvem(g, 120, 84, .55); ondas(g, 160, 206, w, "#3fc4dc", "#b8f6fa"); g.fillStyle = "#8fe8f0"; g.fillRect(0, 160, w, 2);
      // Avião com boias, chegando na ilha
      g.fillStyle = "#ffd23f"; g.beginPath(); g.ellipse(196, 104, 17, 5.4, -.06, 0, TAU); g.fill(); g.fillStyle = "#ffffff"; g.fillRect(186, 97, 22, 3); poligono(g, "#ff8a3a", [[180, 104], [174, 94], [179, 94], [187, 102]]); g.fillStyle = "#5a7fa8"; g.fillRect(203, 101, 6, 3); g.fillStyle = "#e8f0f4"; g.fillRect(188, 113, 18, 2.6); g.fillRect(192, 108, 1.6, 6); g.fillRect(201, 108, 1.6, 6); g.fillStyle = "#5a6a88"; g.fillRect(213, 98, 1.6, 12);
      F.morro(g, 32, 178, 130, 34, "#5fbf6a", "#8fe07e", "#48a058"); F.morro(g, 262, 182, 130, 46, "#5fbf6a", "#8fe07e", "#48a058"); pinheiros(g, 178, [6, 20, 34, 50, 236, 250, 268, 280], 26, "#2f8f5c"); g.fillStyle = "#f6e0a4"; bola(g, "#f6e0a4", 32, 180, 72, 5); bola(g, "#f6e0a4", 262, 184, 70, 5); F.morro(g, 146, 208, 260, 22, "#74cc58", "#a4ea78", "#5cb048");
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, N.PISOS.ilha()); caixa(-7.7, -3.4, .4); con(5.2, .2, -.3, 1.36); ctl(-4, 8.1, -.06, 1.04); N.arvoreDeFruta(k, objeto(.9, 0, -7.6, { esc: 1.5 }), "cereja"); N.barraca(k, objeto(7.6, 0, -8.4, { giro: -.5, esc: 1.34 })); N.arvoreDeFruta(k, objeto(13, 0, -4.6, { giro: .3, esc: 1.12 }), "laranja");
      N.sacoDeMoedas(k, objeto(10.8, 0, 7.6, { giro: -.2, esc: .84 })); N.peixe(k, objeto(4.7, .1, 8.9, { giro: .2, esc: .74 })); O.placaMadeira(k, objeto(-12.6, 0, 5.4, { giro: .4, esc: .92 })); [[-13.6, 9.2, "#ff5fa2"], [-10.6, 9, "#ffd23f"], [1.4, 9.6, "#ff7a3a"], [8, 9.6, "#ffffff"], [14, 8.8, "#ff5fa2"], [-14, 2.2, "#ffffff"], [13.4, 1.6, "#ffd23f"]].forEach(([x, z, c]) => O.flor(k, objeto(x, 0, z, { esc: .92 }), c));
    },
    console: "switch", controle: "pro",
    caixa: {
      cor: "#e8392c", lombada: lombada("#e8392c", "ANIMAL CROSSING", "#ffffff", "900 {}px Gabarito", 116),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#5fd0e4"], [.4, "#a8f0ec"], [.62, "#fff4d0"], [.63, "#5cc6d8"], [1, "#3fb0cc"]]); c.fillStyle = "#c8f8f4"; for (let i = 0; i < 22; i++) c.fillRect(acaso(i) * w, 880 + acaso(i * 3) * 180, 60 + acaso(i * 7) * 90, 9); bola(c, "#f8e2a8", 500, 1330, 720, 280); bola(c, "#7cd05c", 500, 1420, 660, 300);
        const b = retrato(800, 640, 11.4, (k, g, objeto) => N.barraca(k, objeto(0, -3.2, 0, { giro: -.45 })), { olho: [0, 6, 30] }), a = retrato(640, 700, 8.2, (k, g, objeto) => N.arvoreDeFruta(k, objeto(0, -4, 0), "laranja"), { olho: [0, 3, 30] }), f = retrato(300, 340, 2.6, (k, g, objeto) => O.flor(k, objeto(0, -1.1, 0), "#ff5fa2"), { olho: [0, 2, 30] }); colar(c, a, 40, 560, 470, undefined, { cor: "#1d4a4a", traco: 11 }); colar(c, b, 330, 740, 640, undefined, { cor: "#1d4a4a", traco: 11 }); colar(c, f, 130, 1080, 170, undefined, { cor: "#1d4a4a" }); colar(c, f, 800, 1130, 150, undefined, { cor: "#1d4a4a" });
        c.fillStyle = "#8a5228"; c.beginPath(); c.roundRect(70, 90, w - 140, 400, 60); c.fill(); c.fillStyle = "#b87838"; c.beginPath(); c.roundRect(84, 100, w - 168, 366, 52); c.fill(); titulo(c, [["ANIMAL", .62], ["CROSSING", .74]], { x: 60, y: 96, larg: w - 120, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#fff6d8"], contorno: "#4f2c12", traco: .22, folga: .88, torto: 1 });
      },
    },
  },

  "forza-horizon-5": {
    luz: { sol: ["#ffe6bc", 3.2, [-15, 19, 15]], ceu: ["#ffeed8", "#a8705a", .9], contra: ["#ff8ab0", 1.9, [13, 9, -17]], reflexo: { parede: "#ffc8a0", mesa: "#8a6a68", teto: "#fff4e4", lado: "#ffd8a8", outro: "#ff9ac0", forca: .6 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#3a6fd0"], [.2, "#6fa8ec"], [.38, "#ffc4b0"], [.5, "#ffb07a"], [.62, "#ffe0a0"]]); F.nuvem(g, 20, 52, 1, "#ffe6dc", "#ffc0b0"); F.nuvem(g, 118, 34, .7, "#ffe6dc", "#ffc0b0");
      // Vulcão com fumaça
      fumaca(g, 200, 66, "#f4d4c8", 8, 7, 7); fumaca(g, 198, 68, "#fff0e6", 6, 5, 7); picos(g, 192, [[204, 128, 104]], "#8a5f8a", "#b07fa0", "#fff4ee"); poligono(g, "#6d4a74", [[193, 72], [200, 64], [210, 64], [216, 73], [204, 77]]); F.serra(g, 192, [[90, 54, 80], [276, 60, 70]], "#b0708a", "#cc8c98");
      // Casinhas coloridas subindo o morro
      F.morro(g, 60, 204, 180, 48, "#c98a5a", "#e6ae78", "#a86c44"); [[2, 166, "#ff7a6a"], [15, 158, "#ffd25a"], [28, 163, "#5fc0c8"], [42, 152, "#ff9ac0"], [56, 160, "#fff0cc"], [70, 153, "#8fd07a"], [84, 162, "#ff8a4a"], [98, 168, "#b08ae0"], [22, 176, "#fff0cc"], [48, 174, "#ff8a4a"], [76, 176, "#5fc0c8"], [102, 182, "#ffd25a"]].forEach(([x, y, c]) => { g.fillStyle = c; g.fillRect(x, y, 13, 18); g.fillStyle = "#ffffff50"; g.fillRect(x, y, 3, 18); g.fillStyle = "#5a3048"; g.fillRect(x + 5, y + 5, 3, 5); g.fillStyle = "#a8503a"; g.fillRect(x - .6, y - 1.6, 14.2, 2.4); });
      F.morro(g, 240, 206, 170, 20, "#d09a5c", "#f0c080", "#ac7844");
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      pista(k, objeto); caixa(-7.7, -3.4, .4); con(3.6, -1.8, -.5, 1.12); ctl(-5.2, 8, -.06, 1); N.supercarro(k, objeto(7.6, 0, 6.6, { giro: -.95, esc: 1.04 }), "#ff4fa0"); N.arcoDeFesta(k, objeto(5.4, 0, -9.2, { giro: 0 }), 15.4, 9.6); N.piramide(k, objeto(12.8, 0, -6.4, { giro: -.35, esc: .54 }));
      N.balao(k, objeto(9.2, 13.6, -6, { giro: .2, esc: .62 })); N.balao(k, objeto(1.6, 17, -7, { giro: .7, esc: .42 }), ["#2fb8e8", "#ffffff", "#ffd23f"]); N.cacto(k, objeto(-13.2, 0, 4.8, { giro: .2, esc: .74 })); N.agave(k, objeto(-11.8, 0, 8.7, { esc: .7 })); N.agave(k, objeto(13.6, 0, 1.6, { esc: .8 }));
    },
    console: "xsx", controle: "xsx",
    caixa: {
      cor: "#4fae2f", lombada: lombada("#e0357a", "FORZA HORIZON 5", "#ffffff", "400 {}px 'Racing Sans One'", 118),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#e0357a"], [.36, "#ff7a5a"], [.62, "#ffd070"], [1, "#5a2a5a"]]); radial(c, w, h, 640, 640, 420, "#fff4c0"); c.save(); c.scale(3.6, 3.6); picos(c, 268, [[170, 128, 130]], "#a8507a", "#c8708a", "#fff0e6"); F.serra(c, 268, [[40, 60, 90], [260, 56, 80]], "#8a3f70", "#a8587c"); c.restore(); poligono(c, "#4a2850", [[0, 1380], [0, 950], [1000, 950], [1000, 1380]]); c.fillStyle = "#ffe28a"; [[60, 1310, 200], [400, 1310, 200], [740, 1310, 200]].forEach(([x, y, l]) => c.fillRect(x, y, l, 22));
        const a = retrato(1000, 640, 12, (k, g, objeto) => N.supercarro(k, objeto(0, -1.7, 0, { giro: -.72 }), "#ffc21c"), { olho: [0, 7, 30] }), d = retrato(500, 760, 8.4, (k, g, objeto) => N.cacto(k, objeto(0, -4.4, 0)), { olho: [0, 2, 30] }), b = retrato(420, 520, 9, (k, g, objeto) => N.balao(k, objeto(0, -5.4, 0)), { olho: [0, 1, 30] }); colar(c, d, 650, 560, 330, undefined, { cor: "#2c1230" }); colar(c, b, 90, 450, 230, undefined, { cor: "#2c1230" }); colar(c, a, 20, 740, 960, undefined, { cor: "#2c1230", traco: 12 }); c.fillStyle = "#6cc82e"; c.fillRect(0, 0, w, 62);
        titulo(c, [["FORZA", .8], ["HORIZON 5", .8]], { x: 40, y: 84, larg: w - 80, fonte: "400 {}px 'Racing Sans One'", tintas: ["#ffffff"], contorno: "#4a1238", traco: .18, folga: .82 });
      },
    },
  },

  "elden-ring": {
    luz: { sol: ["#ffe6b0", 2.9, [-15, 21, 14]], ceu: ["#ffeec8", "#5a4a34", .85], contra: ["#ffc24a", 2.4, [11, 12, -16]], reflexo: { parede: "#e8c880", mesa: "#6d6040", teto: "#fff4d8", lado: "#f0dca8", outro: "#ffcf6a", forca: .58 } },
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#4a3a2c"], [.16, "#7f6434"], [.34, "#c89a40"], [.5, "#f2cf74"], [.62, "#fff2c0"]]); g.globalAlpha = .16; for (let i = 0; i < 12; i++) { const a = -Math.PI * (.06 + i * .08); poligono(g, "#fff4c0", [[176, 96], [176 + Math.cos(a - .05) * 330, 96 + Math.sin(a - .05) * 330], [176 + Math.cos(a + .05) * 330, 96 + Math.sin(a + .05) * 330]]); } g.globalAlpha = 1; F.nuvem(g, 14, 60, 1.2, "#c8a45a", "#9a7a40"); F.nuvem(g, 232, 44, 1, "#c8a45a", "#9a7a40"); F.nuvem(g, 80, 108, .8, "#e6c678", "#c09a50");
      F.serra(g, 192, [[36, 76, 70], [120, 48, 60], [262, 84, 76]], "#a8854a", "#c4a05c"); F.serra(g, 194, [[78, 40, 56], [226, 46, 60]], "#7a6238", "#94784a"); [[8, 34, 44], [24, 12, 70], [38, 18, 52]].forEach(([x, l, a]) => { g.fillStyle = "#5f4c30"; g.fillRect(x, 194 - a, l, a); poligono(g, "#5f4c30", [[x - 2, 195 - a], [x + l / 2, 180 - a], [x + l + 2, 195 - a]]); }); F.morro(g, 40, 206, 170, 26, "#6d5f30", "#8f8040", "#524722"); F.morro(g, 226, 206, 190, 22, "#786a34", "#9c8c48", "#5a4e26");
      g.fillStyle = "#fff0a8"; for (let i = 0; i < 46; i++) { const r = 1.2 + acaso(i * 3) * 1.4; g.fillRect(90 + acaso(i) * 190, 20 + acaso(i * 7) * 160, r, r); }
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, N.PISOS.dourado()); caixa(-7.7, -3.4, .4); con(2.4, -1.2, -.55, 1.18); ctl(-5, 8.1, -.06, 1.02); N.arvoreDourada(k, objeto(6.6, 0, -9.6, { giro: .2 }), 21); N.castelo(k, objeto(11.9, 0, -5.6, { giro: -.4, esc: .74 })); N.elmo(k, objeto(10.2, 0, 7, { giro: -.55, esc: .94 })); const e = objeto(5.9, 0, 5.4, { giro: -.35, esc: .92 }); O.espadaNaPedra(k, e);
      N.graca(k, objeto(-12.5, 0, 6, { esc: .84 })); N.estandarte(k, objeto(13.4, 0, 2.2, { giro: -.3, esc: .7 })); varios(objeto, [[-14, 9.6, .9], [-9.6, 9.4, .8], [1.4, 9.6, .8], [14, 9.2, 1], [7.4, 9.8, .7]], (g) => N.capim(k, g, ["#8a7430", "#b89a40", "#e0c45c"]));
    },
    console: "ps5", controle: "ps5",
    caixa: {
      cor: "#eef1f6", lombada: lombada("#100d0a", "ELDEN RING", "#e8c468", "700 {}px Cinzel", 116),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#0f0c0a"], [.4, "#3a2c14"], [.7, "#8a6a28"], [1, "#1a140c"]]); radial(c, w, h, 500, 640, 560, "#ffd56a"); const a = retrato(1000, 1000, 21, (k, g, objeto) => N.arvoreDourada(k, objeto(0, -10, 0), 20), { olho: [0, 1, 30] }), e = retrato(420, 900, 4.6, (k, g, objeto) => O.espadaNaPedra(k, objeto(0, -4.9, 0, { giro: .1 }), false), { olho: [0, 1, 30] }); colar(c, a, 70, 420, 860, undefined, { cor: "#2c1f0a", traco: 8 }); poligono(c, "#1a140c", [[0, 1380], [0, 1200], [260, 1160], [500, 1210], [760, 1150], [1000, 1200], [1000, 1380]]); colar(c, e, 330, 560, 340, undefined, { cor: "#1a120a", traco: 11, giro: Math.PI });
        c.fillStyle = "#eef1f6"; c.fillRect(0, 0, w, 64); titulo(c, [["ELDEN", .74], ["RING", .58]], { x: 40, y: 84, larg: w - 80, fonte: "700 {}px Cinzel", tintas: ["#ffe9a8"], contorno: "#1a120a", traco: .14, folga: .84 });
      },
    },
  },

  "mario-kart-world": {
    luz: DIA,
    fundo(g, w, h) {
      F.ceu(g, w, h, [[0, "#2f86ee"], [.34, "#7fd0ff"], [.58, "#e8fbff"]]); arcoIris(g, 170, 190, 128, 6); F.nuvem(g, 12, 50, .95); F.nuvem(g, 222, 34, .8); F.nuvem(g, 40, 118, .7); F.nuvem(g, 268, 96, .6);
      // Castelo ao longe
      g.fillStyle = "#fff0e0"; [[196, 12, 44], [212, 18, 60], [234, 12, 44]].forEach(([x, l, a]) => { g.fillRect(x, 178 - a, l, a); poligono(g, "#ff6a7a", [[x - 2, 179 - a], [x + l / 2, 160 - a], [x + l + 2, 179 - a]]); }); g.fillStyle = "#f4d8c8"; g.fillRect(202, 152, 38, 30); g.fillStyle = "#a8704a"; g.fillRect(216, 164, 9, 16);
      F.morro(g, 26, 200, 120, 70, "#5fce5a", "#98f07a", "#44a848"); F.morro(g, 116, 200, 110, 44, "#48b84f", "#7fe06a", "#349a40"); F.morro(g, 206, 200, 140, 28, "#6fd65f", "#a4f285", "#52b44c"); F.morro(g, 276, 200, 90, 62, "#48b84f", "#7fe06a", "#349a40"); g.fillStyle = "#ffffff"; g.fillRect(0, 188, w, 3); g.fillStyle = "#e5352b"; for (let i = 0; i < 20; i++) g.fillRect(i * 16, 188, 8, 3);
    },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      pista(k, objeto); caixa(-7.7, -3.4, .4); con(4.8, -.6, -.3, 1.26); ctl(-4.8, 8.1, -.06, 1.02, { cor: "#1d1d22", tampa: "#30313a", conversa: true }); N.largada(k, objeto(6, 0, -8.8), 14.6, 9.4); N.kart(k, objeto(8.6, 0, 6.8, { giro: -.72, esc: 1.12 })); [[3, 16.4, .3], [7.4, 17.6, -.2], [11.8, 16.2, .5]].forEach(([x, y, r]) => { const c = objeto(x, y, -6, { giro: r, esc: .92 }); c.rotation.x = .16; N.caixaDeItem(k, c); });
      N.casco(k, objeto(-12.6, 0, 5.8, { giro: .4, esc: .92 })); N.banana(k, objeto(2.4, 0, 9, { giro: .3, esc: .54 })); N.pneus(k, objeto(13.4, 0, -2.2, { esc: 1 })); N.pneus(k, objeto(13.6, 0, 1.4, { esc: 1 }), ["#fff6e4", "#e5352b", "#fff6e4"]); O.cogumelo(k, objeto(-11.6, 0, 9.2, { esc: .7 })); [[-.4, 11.4], [.2, 14], [1.6, 11.8]].forEach(([x, y], i) => O.moeda(k, objeto(x, y, -6, { giro: .3 * i, esc: .9 })));
    },
    console: "switch2", controle: "pro",
    caixa: {
      cor: "#e8392c", lombada: lombada("#e8392c", "MARIO KART WORLD", "#ffffff", "900 {}px Gabarito", 112),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#2f86ee"], [.5, "#8fd8ff"], [.72, "#eafcff"], [1, "#48b84f"]]); c.save(); c.scale(3.5, 3.5); arcoIris(c, 142, 292, 124, 8); F.morro(c, 40, 296, 180, 60, "#5fce5a", "#98f07a", "#44a848"); F.morro(c, 240, 296, 180, 74, "#48b84f", "#7fe06a", "#349a40"); c.restore(); poligono(c, "#57566c", [[0, 1380], [230, 1020], [770, 1020], [1000, 1380]]); poligono(c, "#fff6e4", [[0, 1380], [230, 1020], [262, 1020], [90, 1380]]); poligono(c, "#fff6e4", [[1000, 1380], [770, 1020], [738, 1020], [910, 1380]]);
        const a = retrato(1000, 700, 9.8, (k, g, objeto) => N.kart(k, objeto(0, -1.8, 0, { giro: -.45 })), { olho: [0, 7, 30] }), b = retrato(500, 500, 5.6, (k, g, objeto) => N.caixaDeItem(k, objeto(0, -1.7, 0, { giro: -.5 })), { olho: [0, 9, 30] }), d = retrato(500, 400, 5, (k, g, objeto) => N.casco(k, objeto(0, -1.4, 0, { giro: -.3 })), { olho: [0, 6, 30] }); colar(c, b, 90, 560, 270, undefined, { giro: -.15 }); colar(c, b, 680, 540, 250, undefined, { giro: .2 }); colar(c, d, 40, 1060, 280); colar(c, a, 60, 690, 900, undefined, { traco: 12 });
        titulo(c, [["MARIO KART", .92], ["WORLD", .66]], { x: 30, y: 90, larg: w - 60, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#ff5a4a", "#ffd23f", "#5fd86a", "#4ab8ff", "#ff9ad0"], contorno: "#14113d", traco: .24, folga: 1, torto: 1.2 });
      },
    },
  },
};
