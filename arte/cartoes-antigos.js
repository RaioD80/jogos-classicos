// Cartões dos jogos dos consoles mais antigos. Mesmo formato do cartoes.js: luz, fundo pintado, objetos e a caixa do jogo.
import { acaso } from "./base.js";
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as R from "./objetos-antigos.js";
import * as P from "./objetos-portateis.js";
import * as F from "./fundos.js";
import { estrelas } from "./cartoes-portateis.js";
import { DIA, colar, lombada, radial, retrato, titulo } from "./partes.js";

const chao = (k, objeto, piso) => O.terreno(k, objeto(0, 0, 0, { traco: 0 }), piso);
const degrade = (c, w, h, cores, y0 = 0, y1 = h) => { const d = c.createLinearGradient(0, y0, 0, y1); cores.forEach(([p, q]) => d.addColorStop(p, q)); c.fillStyle = d; c.fillRect(0, y0, w, y1 - y0); };
const faixaDeCima = (c, w, texto, fundo, tinta = "#ffffff", larg = w - 120) => { c.fillStyle = fundo; c.fillRect(0, 0, w, 118); c.fillStyle = tinta; c.font = "900 66px Gabarito"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(texto, w / 2, 62, larg); };

/** Noite na obra: céu roxo, lua e esqueletos de prédios. w repete a cada volta. e: o tamanho. */
export const noiteNaObra = (g, w, base, e = 1) => {
  degrade(g, w, base, [[0, "#16123a"], [.55, "#43206e"], [1, "#a83a74"]], 0, base); estrelas(g, w, base * .6, 46, 12, "#ffffff"); const torre = (x, l, alt, c, n) => { g.strokeStyle = c; g.lineWidth = 3.2 * e; const q = alt / n; g.strokeRect(x, base - alt, l, alt + 6); for (let i = 0; i < n; i++) { const y = base - alt + i * q; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y); g.moveTo(x, y); g.lineTo(x + l, y + q); g.moveTo(x + l, y); g.lineTo(x, y + q); g.stroke(); } };
  [[.06, 40, 96, 4], [.3, 54, 64, 3], [.55, 36, 118, 5], [.78, 50, 82, 4]].forEach(([x, l, a, n]) => torre(x * w, l * e, a * e, "#6a2c7a", n)); [[.18, 32, 52, 3], [.44, 30, 40, 2], [.68, 34, 58, 3], [.93, 18, 44, 2]].forEach(([x, l, a, n]) => torre(x * w, l * e, a * e, "#2e1650", n)); g.fillStyle = "#ffd06a"; [[.1, 30], [.34, 48], [.6, 92], [.82, 60], [.22, 20], [.71, 34]].forEach(([x, y]) => { g.beginPath(); g.arc(x * w, base - y * e, 2.6 * e, 0, 7); g.fill(); });
};

/** Arcos grossos dos papéis de parede dos anos 70. x e y: o centro. r: o raio de fora. */
export function arcos(g, x, y, r, passo, cores) { cores.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(1, r - i * passo), 0, 7); g.fill(); }); }
export const SETENTA = ["#7a2f12", "#c8481a", "#f0932b", "#ffc94a", "#f6e3b8"];
/** A partida, para pintar em uma tela. u: o tamanho de um quadradinho. */
export function partida(c, w, h, u = w / 40, [a, b] = [3, 2], fundo = "#121114") {
  c.fillStyle = fundo; c.fillRect(0, 0, w, h); c.fillStyle = "#fffdf0"; c.fillRect(0, u, w, u); c.fillRect(0, h - u * 2, w, u); for (let y = u * 3; y < h - u * 3; y += u * 2) c.fillRect(w / 2 - u / 2, y, u, u);
  const n = { 2: "111001111100111", 3: "111001111001111", 0: "111101101101111", 1: "010110010010111" }; [[a, w / 2 - u * 6.4], [b, w / 2 + u * 2.5]].forEach(([d, x]) => [...n[d]].forEach((v, i) => v === "1" && c.fillRect(x + (i % 3) * u * 1.3, u * 4 + Math.floor(i / 3) * u * 1.3, u * 1.32, u * 1.32)));
  c.fillRect(u * 3, h * .52, u * 1.2, u * 7); c.fillRect(w - u * 4.2, h * .36, u * 1.2, u * 7); c.fillRect(w * .3, h * .66, u * 1.3, u * 1.3);
}

/** Paredes do labirinto ao longe, no horizonte. */
export function labirintoDeFundo(g, w, base, c = ["#5a2fc0", "#b58aff"]) { [[8, 46], [44, 30], [74, 62], [118, 36], [150, 54], [196, 32], [228, 66], [262, 40]].forEach(([x, h], i) => { const y = base - h, l = 22 + i % 3 * 6; g.fillStyle = c[0]; g.fillRect(x, y, l, h); g.fillStyle = c[1]; g.fillRect(x, y, l, 3); g.fillRect(x, y, 3, h); g.fillRect(x + l - 3, y, 3, h); if (i % 2) g.fillRect(x + l, base - 12, 16, 3); }); }

/** Céu da noite com um planeta, pedras caindo com o rastro de fogo e morros verdes. base: a linha do chão. */
export function ceuDeMeteoros(g, w, base, e = 1) {
  const d = g.createLinearGradient(0, 0, 0, base); [[0, "#0d1440"], [.42, "#3a2f9a"], [.74, "#c05a9a"], [1, "#ffb46a"]].forEach(([p, q]) => d.addColorStop(p, q)); g.fillStyle = d; g.fillRect(0, 0, w, base); g.save(); g.scale(e, e); const W = w / e, B = base / e; estrelas(g, W, B * .6, Math.round(W / 6), 9);
  F.bola(g, "#f0d8a8", W * .83, 34, 23); F.bola(g, "#dcbc84", W * .83 + 6, 28, 6); F.bola(g, "#dcbc84", W * .83 - 8, 42, 4); F.bola(g, "#dcbc84", W * .83 + 9, 44, 3); [[W * .14, 52, 46], [W * .42, 26, 32], [W * .6, 74, 40], [W * .97, 92, 38]].forEach(([x, y, l], i) => { const f = g.createLinearGradient(x, y, x + l * .7, y - l); f.addColorStop(0, "#fff0a8"); f.addColorStop(.3, "#ff9a3acc"); f.addColorStop(1, "#ff5a3a00"); g.fillStyle = f; g.beginPath(); g.moveTo(x - 3, y - 2); g.lineTo(x + l * .7, y - l); g.lineTo(x + 3, y + 3); g.fill(); F.bola(g, ["#ffd23f", "#ff8a5a", "#8af08a", "#8ac8ff"][i], x, y, 4); });
  [["#2a7a5a", 34, 12.566, 1.6], ["#1d5a48", 20, 6.283, 4.1]].forEach(([q, a, v, s]) => { g.fillStyle = q; g.beginPath(); g.moveTo(0, B); for (let x = 0; x <= W + 3; x += 3) g.lineTo(x, B - a - Math.sin(x / W * v + s) * a * .46 - Math.sin(x / W * v * 2 + s) * a * .22); g.lineTo(W + 3, B); g.fill(); }); g.restore();
}
/** Arquibancada cheia, pintada com pontinhos. w repete a cada volta. */
export const torcida = (g, w, y0, y1, t = 1, semente = 7) => {
  g.fillStyle = "#17453c"; g.fillRect(0, y0, w, y1 - y0); let s = semente * 97; const a = () => acaso(s++), passo = 7 * t, n = Math.round(w / passo); for (let l = 0, y = y0 + 5 * t; y < y1 - 3 * t; l++, y += 7.4 * t) for (let i = 0; i < n; i++) { const x = (i + (l % 2) * .5 + .25) * w / n, c = a(); g.fillStyle = ["#f2c9a0", "#c98a5a", "#8a5634", "#f6dcc0"][Math.floor(a() * 4)]; g.beginPath(); g.arc(x, y, 2 * t, 0, 7); g.fill(); g.fillStyle = ["#f2b233", "#e4611c", "#5fb3d8", "#fff6e0", "#c8342a", "#3f9a6a"][Math.floor(c * 6)]; g.beginPath(); g.roundRect(x - 2.7 * t, y + 1.8 * t, 5.4 * t, 4.6 * t, 1.6 * t); g.fill(); }
};
const CEU72 = ["#f2dfb4", "#e3a62e", "#d8652a", "#9a3a24"];

/** Painel de luzes do pinball: raios claros e escuros e lâmpadas em arcos. */
export const painelDeLuzes = (g, w, h, x, y, e = 1, cores = ["#3b2a9a", "#2a1c74"]) => {
  for (let i = 0; i < 28; i++) { g.fillStyle = cores[i % 2]; g.beginPath(); g.moveTo(x, y); const a = i / 28 * Math.PI * 2; g.arc(x, y, w + h, a, a + Math.PI / 14 + .01); g.fill(); }
  [[62, 11, "#ffe14a"], [98, 17, "#ff7ab0"], [134, 23, "#3ad6c0"]].forEach(([r, n, q], j) => { for (let i = 0; i <= n; i++) { const a = Math.PI + (i + (j % 2) * .5) / n * Math.PI, lx = x + Math.cos(a) * r * e, ly = y + Math.sin(a) * r * e; g.fillStyle = q + "40"; g.beginPath(); g.arc(lx, ly, 9 * e, 0, 7); g.fill(); g.fillStyle = q; g.beginPath(); g.arc(lx, ly, 4.6 * e, 0, 7); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(lx - 1.2 * e, ly - 1.2 * e, 1.7 * e, 0, 7); g.fill(); } });
};

/** Espaço desenhado com linhas: a grade azul, as estrelas de quatro pontas e os pontinhos das minas. passo: o lado de cada quadrado. */
export const espacoDeLinhas = (g, w, h, passo, n = 9, semente = 4, e = 1) => {
  degrade(g, w, h, [[0, "#081240"], [1, "#1a3c9a"]]); g.strokeStyle = "#3f78e0"; g.globalAlpha = .55; g.lineWidth = 1.2 * e; for (let x = 0; x <= w; x += passo) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += passo) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.globalAlpha = 1; let s = semente * 31; const a = () => acaso(s++);
  for (let i = 0; i < n * 3; i++) { g.fillStyle = "#cfe6ff"; g.beginPath(); g.arc(a() * w, a() * h, 1.5 * e, 0, 7); g.fill(); } for (let i = 0; i < n; i++) { const x = a() * w, y = a() * h, r = (5 + a() * 7) * e; g.strokeStyle = "#9fd0ff"; g.lineWidth = 1.7 * e; g.beginPath(); for (let j = 0; j < 9; j++) { const b = j / 8 * Math.PI * 2, q = j % 2 ? r * .4 : r; g.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } g.stroke(); }
};

export const ANTIGOS = {
  centipede: {
    luz: { ...DIA, sol: ["#fff2dc", 3, [-15, 24, 16]], contra: ["#ff7ad0", 2, [14, 12, -18]] },
    fundo(g, w, h) { R.jardimNoturno(g, w, 192); [["#fff0b822", 40], ["#fff0b844", 31], ["#fff3c8", 23]].forEach(([c, r]) => { g.fillStyle = c; g.beginPath(); g.arc(232, 42, r, 0, 7); g.fill(); }); g.fillStyle = "#f0dc9c"; [[225, 36, 5], [240, 48, 3.6], [236, 31, 2.6]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); g.fillStyle = "#2c7a4a"; g.fillRect(0, 186, w, 40); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, R.PISOS.canteiro()); caixa(-7.7, -3.4, .4); con(4.9, .2, -.34, .92); ctl(-4.4, 8, .3, 1.16); const cogu = (x, y, z, esc, c) => O.cogumelo(k, objeto(x, y, z, { esc }), c);
      cogu(10.4, 0, -7.4, 2.5, "#ff4a5e"); cogu(3, 0, -8.6, 2.9, "#ff8a2a"); cogu(-12.3, 0, 3.4, 1.16, "#ff4a5e"); cogu(-13.2, 0, 7.6, .62, "#ff8a2a"); R.centopeia(k, objeto(0, 0, 0), [[-.6, 12, -4.2], [2.1, 11.2, -5], [4.5, 10.9, -5.4], [6.9, 10.3, -5.4], [9.2, 9.9, -5.2], [11.4, 10.6, -5.2], [13, 12, -5.6]], { r: 1.36, vira: -.1 }); R.aranha(k, objeto(11, 0, 8.4, { giro: -.3 }), "#b04aff", 1.16);
    },
    console: "atari5200", controle: "atari5200", fio: [[0, .6, -2.5], [-3.6, .76, 5.9]],
    caixa: {
      cor: "#c9ccd1", lombada: lombada("#5b2392", "CENTIPEDE", "#ffe27a", "900 {}px 'Bowlby One'", 84),
      pintar(c, w, h) {
        c.save(); c.scale(3.5, 3.5); R.jardimNoturno(c, w / 3.5, 318, 1.5); c.restore(); degrade(c, w, h, [[0, "#2c7a4a"], [1, "#123f2a"]], 1108, h);
        const b = retrato(w, h, 18, (k, g, objeto) => { R.centopeia(k, objeto(0, 0, 0), [[-3.5, -1.8, 2.4], [-5.6, .2, 1.2], [-4.2, 2.6, .2], [-1.3, 2.9, 0], [1.5, 2.7, 0], [4.3, 2.9, 0], [6.3, 4.8, -.6], [4.9, 7, -1.2], [2.1, 7.4, -1.4]], { r: 1.72, vira: .2 }); O.cogumelo(k, objeto(5.6, -5.6, 1, { esc: 1.7 }), "#ff4a5e"); O.cogumelo(k, objeto(-6.4, -6.6, 1.6, { esc: 1.1 }), "#ff8a2a"); O.cogumelo(k, objeto(3.4, -1.6, -1, { esc: .8 }), "#ff4a5e"); const q = objeto(-.4, -7.2, 3, { giro: .1 }); R.atirador(k, q, 1.06); [[-1.2], [1.1]].forEach(([y], i) => k.tubo(objeto(-.4, y - i * .3, 3, { traco: 0 }), .17, 1, P.brilho("#fff6c0", 1, .3), 0, 0, 0)); }, { olho: [0, 3, 30], alvo: [0, -2.1, 0] }); colar(c, b, w * .5 - 520, 330, 1040, undefined, { cor: "#1b0c3c", traco: 9 });
        titulo(c, [["CENTIPEDE", 1]], { x: 56, y: 170, larg: w - 112, fonte: "900 {}px 'Bowlby One'", tintas: ["#fffbe0", "#ffe27a", "#ffb02a", "#ff7a2a"], contorno: "#1b0c3c", traco: .2, sombra: .06 }); faixaDeCima(c, w, "ATARI 5200", "#1d1d22", "#d9dce0");
      },
    },
  },
  "mine-storm": {
    luz: { ...DIA, sol: ["#eaf2ff", 3, [-15, 24, 16]], contra: ["#5aa8ff", 2, [14, 12, -18]] },
    fundo(g, w, h) { espacoDeLinhas(g, w, 190, 24, 7, 9); g.fillStyle = "#0a1a52"; g.fillRect(0, 184, w, 40); },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, R.PISOS.vetor()); caixa(-7.7, -3.4, .4); con(5.6, -1.6, -.3, .94); const mina = (x, y, z, tipo, r, luz, giro = 0) => R.minaDeLuz(k, objeto(x, y, z, { giro }), tipo, r, luz);
      mina(11.4, 12.4, -6, 2, 2.2, "#ff6ad0", -.3); mina(-.8, 11.8, -6.4, 1, 1.9, "#4aa8ff", .3); mina(11.5, 0, 6.4, 0, 2.2, "#ff8a3a", -.4); mina(-12.2, 0, 3.6, 2, 1.8, "#3ad6c0", .3); const q = objeto(-6.2, 3.2, 6.6, { giro: .3 }); q.rotation.z = -.9; R.naveDeLuz(k, q, 1.02); [[-2.3, 5.7], [-.5, 6.9]].forEach(([x, y]) => k.por(objeto(x, y, 6, { traco: 0 }), O.esfera(.34, 14), P.brilho("#fff6c0", 1, .3), 0, 0, 0));
    },
    console: "vectrex",
    caixa: {
      cor: "#1d3fa8", lombada: lombada("#0a1440", "MINE STORM", "#9fd8ff", "900 {}px Orbitron", 84),
      pintar(c, w, h) {
        espacoDeLinhas(c, w, h, 96, 12, 3, 4.4); degrade(c, w, h, [[0, "#1a3c9a00"], [1, "#081240"]], h * .7, h);
        const b = retrato(w, h, 18, (k, g, objeto) => { const q = objeto(0, 2.4, 2, { giro: .2 }); q.rotation.z = .5; R.naveDeLuz(k, q, 1.5); [[-5.9, 5.2, 0, 1, 2, "#4aa8ff"], [5.6, 5.4, 0, 2, 2, "#ff6ad0"], [-5.4, -3.4, 0, 2, 1.9, "#3ad6c0"], [5.4, -3.6, 1, 0, 2.6, "#ff8a3a"]].forEach(([x, y, z, t, r, l]) => R.minaDeLuz(k, objeto(x, y, z, { giro: -x * .04 }), t, r, l)); }, { olho: [0, 2, 30], alvo: [0, 2, 0] }); colar(c, b, w * .5 - 520, 330, 1040, undefined, { cor: "#060d30", traco: 9 });
        titulo(c, [["MINE", .84], ["STORM"]], { x: 70, y: 150, larg: w - 140, fonte: "900 {}px Orbitron", tintas: ["#ffffff", "#bfe2ff", "#5ab0ff", "#2f7af0"], contorno: "#060d30", traco: .2, sombra: .06 }); faixaDeCima(c, w, "VECTREX", "#060d30", "#f0c93a");
      },
    },
  },
  "pinball-challenge": {
    luz: { ...DIA, sol: ["#fff0d8", 3, [-15, 24, 16]], contra: ["#ff8ad0", 1.8, [14, 12, -18]] },
    fundo(g, w, h) { g.fillStyle = "#2a1c74"; g.fillRect(0, 0, w, h); painelDeLuzes(g, w, h, 190, 178); g.fillStyle = "#1c1250"; g.fillRect(0, 184, w, 40); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, R.PISOS.pinball()); caixa(-7.7, -3.4, .4); con(5, .2, -.34, .94); ctl(-4.2, 8, .5, 1.04);
      R.paredeDeTijolos(k, objeto(5.6, 3.2, -8.4, { giro: -.08 }), ["#ff4a5e", "#4a7aff", "#2fc46a", "#ff4a5e"], 6, ["3,1", "3,2", "2,1"], { w: 2.9, h: 1.5, d: 1.6 }); const q = objeto(-1.2, 11.2, -5.6, { giro: .3 }); q.rotation.z = .5; k.caixa(q, 2.7, 1.36, 1.6, P.brilho("#2fc46a", .34, .32), 0, 0, 0, null, .14);
      R.pinoDeBater(k, objeto(12.2, 0, -3.4), "#ff4a5e", .92); R.pinoDeBater(k, objeto(-12.6, 0, 3.6), "#ff9a3c", .9); R.palheta(k, objeto(12.6, 0, 7.9, { giro: -.2 }), "#ff4a5e", -1); R.bolaDeAco(k, objeto(2.6, 0, 8.4), 1.3);
    },
    console: "channelf", controle: "channelf", fio: [[0, .5, -2.5], [-5.3, .9, -1.4]],
    caixa: {
      cor: "#3b2a9a", lombada: lombada("#170f45", "PINBALL CHALLENGE", "#ffe14a", "400 {}px 'Bowlby One'", 74),
      pintar(c, w, h) {
        c.fillStyle = "#2a1c74"; c.fillRect(0, 0, w, h); painelDeLuzes(c, w, h, w * .5, h * .7, 4.6); degrade(c, w, h, [[0, "#3b2a9a"], [1, "#170f45"]], h * .8, h);
        const b = retrato(w, h, 18, (k, g, objeto) => { R.paredeDeTijolos(k, objeto(0, 6.6, -3), ["#ff4a5e", "#4a7aff", "#2fc46a"], 5, ["2,1", "2,2"], { w: 3.3, h: 1.6, d: 1.7 }); R.pinoDeBater(k, objeto(-4.4, 0, 1.4, { giro: 0 }), "#ff4a5e", 1.16); R.pinoDeBater(k, objeto(4.6, 0, .4), "#ff9a3c", 1.06); R.bolaDeAco(k, objeto(.2, 4.2, 2.4), 1.9); R.palheta(k, objeto(-6, -1.6, 7, { giro: -.26 }), "#3ad6c0", 1); R.palheta(k, objeto(6, -1.6, 7, { giro: .26 }), "#3ad6c0", -1); }, { olho: [0, 15, 29], alvo: [0, 4.4, 0] }); colar(c, b, w * .5 - 520, 470, 1040, undefined, { cor: "#120b38", traco: 9 });
        titulo(c, [["PINBALL", .96], ["CHALLENGE", .7]], { x: 60, y: 146, larg: w - 120, fonte: "400 {}px 'Bowlby One'", tintas: ["#fffbe0", "#ffe14a", "#ff9a3c", "#ff4a5e"], contorno: "#170f45", traco: .2, sombra: .06 }); faixaDeCima(c, w, "CHANNEL F", "#170f45", "#ffe14a");
      },
    },
  },
  "tennis": {
    luz: { ...DIA, sol: ["#fff0d0", 3, [-15, 24, 16]], contra: ["#9be0d8", 1.6, [14, 12, -18]] },
    fundo(g, w, h) { g.fillStyle = "#1f6166"; g.fillRect(0, 0, w, h); arcos(g, 196, 150, 142, 20, CEU72); g.fillStyle = "#2a7a72"; g.fillRect(0, 128, w, 90); torcida(g, w, 132, 182); g.fillStyle = "#f4efe0"; g.fillRect(0, 181, w, 4); g.fillStyle = "#8f3a22"; g.fillRect(0, 185, w, 40); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, R.PISOS.tenis()); caixa(-7.7, -3.4, .4); con(4.4, .2, -.34, .98); ctl(-4.4, 8.1, .2, 1.1); R.redeDeTenis(k, objeto(5.4, 0, -6.8), 15, 4.6); R.quadradoDeLuz(k, objeto(9.4, 3.4, -9.4, { giro: -.2 }), 3.8); R.quadradoDeLuz(k, objeto(-11.5, 0, 4.4, { giro: .24 }), 3.1);
      R.bolaQuadrada(k, objeto(3.4, 11.6, -6.6, { giro: -.2 }), 1.9, [-1.5, -.9, .2]); const q = objeto(11.2, 0, 5.4, { giro: -.3, esc: .8 }); q.rotation.z = .14; R.raqueteDeMadeira(k, q);
    },
    console: "magnavox", controle: "magnavox", fio: [[0, .6, -2.1], [-4.2, .74, -3.2]],
    caixa: {
      cor: "#1f6166", lombada: lombada("#16393c", "TENNIS", "#f2dfb4", "400 {}px 'Bowlby One'", 110),
      pintar(c, w, h) {
        c.fillStyle = "#1f6166"; c.fillRect(0, 0, w, h); arcos(c, w * .5, h * .62, 620, 84, CEU72); torcida(c, w, h * .58, h * .76, 4.4); c.fillStyle = "#f4efe0"; c.fillRect(0, h * .755, w, 16); degrade(c, w, h, [[0, "#d2703f"], [1, "#a8472a"]], h * .765, h);
        const b = retrato(w, h, 19, (k, g, objeto) => { R.redeDeTenis(k, objeto(0, 0, -1), 19, 4.6); const q = objeto(-3, .2, 1.6, { giro: .3, esc: .98 }); q.rotation.z = .3; R.raqueteDeMadeira(k, q); R.bolaQuadrada(k, objeto(3.4, 8.2, 1, { giro: -.3 }), 2.5, [-1.5, -1, 0]); R.quadradoDeLuz(k, objeto(6, 0, 2, { giro: -.3 }), 3.2); }, { olho: [0, 6.6, 30], alvo: [0, 5.6, 0] }); colar(c, b, w * .5 - 500, 470, 1000, undefined, { cor: "#16282a", traco: 9 });
        titulo(c, [["TENNIS"]], { x: 64, y: 156, larg: w - 128, fonte: "400 {}px 'Bowlby One'", tintas: ["#fffaf0", "#f2dfb4", "#e3a62e", "#d8652a"], contorno: "#16282a", traco: .2, sombra: .06 }); faixaDeCima(c, w, "ODYSSEY", "#16282a", "#f2dfb4");
      },
    },
  },
  "pong": {
    luz: { ...DIA, sol: ["#fff0d0", 3, [-15, 24, 16]], contra: ["#ffb078", 1.5, [14, 12, -18]] },
    fundo(g, w, h) { g.fillStyle = "#f6e3b8"; g.fillRect(0, 0, w, h); arcos(g, 214, 176, 168, 20, SETENTA); arcos(g, 20, 40, 92, 14, [...SETENTA].reverse()); g.fillStyle = "#3a1a10"; g.fillRect(0, 184, w, 40); },
    montar(k, objeto, { console: con, caixa }) {
      chao(k, objeto, R.PISOS.quadra()); caixa(-7.7, -3.4, .4); con(5, .6, -.3, 1.06); R.tvDeTubo(k, objeto(6.9, 0, -7.2, { giro: -.16, esc: .9 }), (c, a, b) => partida(c, a, b, a / 26));
      R.raquete(k, objeto(-12.9, 0, 3.4), 7.4); R.raquete(k, objeto(13, 0, 2.2), 7.4); R.bolaQuadrada(k, objeto(-1.6, .2, 7.8), 2.1, [-2.1, .1, -.7]); N.bolinha?.(k, objeto(8.8, 0, 8.6, { esc: 1.2 }));
    },
    console: "telejogo",
    caixa: {
      cor: "#c8481a", lombada: lombada("#7a2f12", "PONG", "#ffc94a", "400 {}px 'Bowlby One'", 120),
      pintar(c, w, h) {
        c.fillStyle = "#f6e3b8"; c.fillRect(0, 0, w, h); arcos(c, w * .5, h * .98, 900, 96, SETENTA); c.fillStyle = "#3a1a10"; c.beginPath(); c.roundRect(96, 560, w - 192, 640, 90); c.fill(); c.save(); c.beginPath(); c.roundRect(140, 604, w - 280, 552, 60); c.clip(); c.translate(140, 604); partida(c, w - 280, 552); c.restore();
        titulo(c, [["PONG"]], { x: 70, y: 170, larg: w - 140, fonte: "400 {}px 'Bowlby One'", tintas: ["#ffc94a", "#f0932b", "#e85a24", "#c8481a"], contorno: "#3a1a10", traco: .22, sombra: .06 });
        c.fillStyle = "#3a1a10"; c.font = "900 66px Gabarito"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("TÊNIS, FUTEBOL E PAREDÃO", w / 2, 1276, w - 130); faixaDeCima(c, w, "TELEJOGO", "#3a1a10", "#ffc94a");
      },
    },
  },
  "come-come": {
    luz: { ...DIA, sol: ["#fff2e0", 3, [-15, 24, 16]], contra: ["#c89aff", 2, [14, 12, -18]] },
    fundo(g, w, h) { degrade(g, w, h, [[0, "#3a1f9a"], [.5, "#8a4fe0"], [1, "#ff9ad0"]], 0, 200); estrelas(g, w, 120, 46, 7); labirintoDeFundo(g, w, 198); g.fillStyle = "#170f2c"; g.fillRect(0, 198, w, 30); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, R.PISOS.labirinto()); caixa(-7.7, -3.4, .4); con(5.2, .5, -.34, 1); ctl(-4.2, 8.1, .1, .92); R.paredeAcesa(k, objeto(0, 0, -8.8), [[-2.4, 3], [-2.4, 0], [14, 0], [14, 7]], "#8a5af0", { h: 2.6, t: 1.1 });
      R.comilao(k, objeto(3.4, 0, -6.2, { giro: .16, esc: 1.24 })); R.polvinho(k, objeto(10.6, 0, -5.9, { giro: -.2, esc: 1.02 })); R.polvinho(k, objeto(12.6, 0, 5.4, { giro: -.3, esc: .74 }), "#4fd97a"); R.polvinho(k, objeto(-12.7, 0, 5, { giro: .3, esc: .74 }), "#ffb02e"); R.pontinho(k, objeto(-1.7, 6.4, -5), true, 1.2); [[1.2, .2, 9], [5.4, .2, 9.4], [9.4, .2, 8.8]].forEach(([x, y, z], i) => R.pontinho(k, objeto(x, y, z), i === 1));
    },
    console: "odyssey", controle: "odyssey", fio: [[0, .9, -3.6], [-3, .48, -4.4]],
    caixa: {
      cor: "#e8482c", lombada: lombada("#1b1030", "COME-COME", "#ffd23f", "400 {}px 'Luckiest Guy'", 104),
      pintar(c, w, h) {
        degrade(c, w, h, [[0, "#23106a"], [.55, "#6a35d8"], [1, "#ff8ac0"]]); radial(c, w, h, w * .5, h * .56, 620, "#ffe08acc"); c.strokeStyle = "#b08cff"; c.lineWidth = 26; c.lineJoin = "round"; [[[60, 560], [300, 560], [300, 760], [60, 760]], [[w - 60, 620], [w - 260, 620], [w - 260, 900], [w - 60, 900]], [[60, 1010], [210, 1010], [210, 1330]]].forEach((p) => { c.beginPath(); p.forEach(([x, y], i) => c[i ? "lineTo" : "moveTo"](x, y)); c.stroke(); });
        const b = retrato(w, h, 15.5, (k, g, objeto) => { R.comilao(k, objeto(0, 0, 0, { giro: -.1 })); R.polvinho(k, objeto(5.6, 2.4, -4, { giro: -.3, esc: .8 })); R.polvinho(k, objeto(-5.7, 3, -4, { giro: .3, esc: .8 }), "#4fd97a"); R.pontinho(k, objeto(4.9, .6, 3, { giro: -.3 }), true, 1.1); R.pontinho(k, objeto(-4.9, .7, 3, { giro: .3 }), true, 1.1); }, { olho: [0, 7, 25], alvo: [0, 3.9, 0] }); colar(c, b, w * .5 - 480, 470, 960, undefined, { cor: "#1b1030", traco: 9 });
        titulo(c, [["COME-"], ["COME"]], { x: 60, y: 150, larg: w - 120, fonte: "400 {}px 'Luckiest Guy'", tintas: ["#fff3a0", "#ffd23f", "#ff9a2a", "#f0562a"], contorno: "#1b1030", traco: .2, sombra: .07 }); faixaDeCima(c, w, "ODYSSEY", "#1b1030", "#ffd23f");
      },
    },
  },
  "donkey-kong": {
    luz: { ...DIA, sol: ["#fff0dc", 3.1, [-15, 24, 16]], contra: ["#8ab0ff", 2.4, [14, 12, -18]] },
    fundo(g, w, h) { noiteNaObra(g, w, 200); g.fillStyle = "#3a0c1e"; g.fillRect(0, 196, w, 30); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, R.PISOS.obra()); caixa(-7.7, -3.4, .4); con(5.2, .5, -.34, .87); ctl(-4.3, 7.9, .12, 1.24); R.gorilaDaObra(k, objeto(8.3, 0, -7.6, { giro: -.16, esc: .9 })); const v = objeto(5.2, 13.2, -9.4); v.rotation.z = -.07; R.viga(k, v, 21, { h: 1.8, esp: 1.2 });
      R.escada(k, objeto(.6, 0, -9.2), 13.4); R.barrilDaObra(k, objeto(3.6, 15.1, -9.4, { giro: .24, esc: .86 }), true); R.barrilDaObra(k, objeto(12.4, 0, 4.9, { giro: -.3, esc: .9 }), true); R.marreta(k, objeto(-12.3, 0, 4.4, { giro: .42, esc: .62 }));
    },
    console: "coleco", controle: "coleco", fio: [[0, .34, -2.6], [-6, 1.1, -1.2]], mola: [.3, 17],
    caixa: {
      cor: "#1f4fa8", lombada: lombada("#16123a", "DONKEY KONG", "#ffd23f", "400 {}px 'Bowlby One'", 84),
      pintar(c, w, h) {
        noiteNaObra(c, w, h * .9, w / 288); degrade(c, w, h, [[0, "#a8305c"], [1, "#3a0c2a"]], h * .86, h); radial(c, w, h, w * .5, h * .52, 620, "#ff6a9acc");
        const b = retrato(w, h, 19, (k, g, objeto) => { const e = (x, y, z, giro, comp) => { const v = objeto(x, y, z); v.rotation.z = giro; R.viga(k, v, comp, { h: 1.9, esp: 1.6 }); }; e(0, 3.4, 0, .05, 21); e(0, -1.6, 2, -.05, 21); R.gorilaDaObra(k, objeto(-2.2, 5.1, -.4, { giro: .14, esc: .92 })); R.barrilDaObra(k, objeto(6.6, 5.7, .6, { giro: -.2, esc: .86 }), true); R.barrilDaObra(k, objeto(-5.4, .7, 2.4, { giro: .2, esc: .74 }), true); R.escada(k, objeto(4.8, 0, 1.4), 3.7); R.marreta(k, objeto(.4, .4, 2.8, { giro: -.3, esc: .42 })); }, { olho: [0, 7.4, 30], alvo: [0, 6.2, 0] }); colar(c, b, w * .5 - 500, 420, 1000, undefined, { cor: "#16123a", traco: 9 });
        titulo(c, [["DONKEY"], ["KONG"]], { x: 60, y: 150, larg: w - 120, fonte: "400 {}px 'Bowlby One'", tintas: ["#fff6b8", "#ffd23f", "#ff9a2a", "#e8304a"], contorno: "#16123a", traco: .18, sombra: .07 }); faixaDeCima(c, w, "COLECOVISION", "#16123a", "#ffd23f");
      },
    },
  },
  "astrosmash": {
    luz: { ...DIA, sol: ["#fff0dc", 3.1, [-15, 24, 16]], contra: ["#8ab8ff", 2.2, [14, 12, -18]] },
    fundo(g, w, h) { ceuDeMeteoros(g, w, 196); g.fillStyle = "#552b10"; g.fillRect(0, 194, w, 30); },
    montar(k, objeto, { console: con, controle: ctl, caixa }) {
      chao(k, objeto, R.PISOS.cratera()); caixa(-7.7, -3.4, .4); con(5.5, .7, -.34, .88); ctl(-4.1, 7.9, .14, 1.24); R.canhaoEspacial(k, objeto(8.6, 0, -7.2, { giro: -.16, esc: .86 })); R.tiro(k, objeto(8.6, 9.2, -7.2), 2.6); R.tiro(k, objeto(8.6, 14.6, -7.2), 2.6);
      const p = (c, x, y, z, r, s, giro = 0) => R.pedraEspacial(k, objeto(x, y, z, { giro }), c, r, s); p("#ff6a3c", 2.9, 12, -7, 2.5, 2); p("#4fd35a", 12.2, 12.6, -8, 1.8, 5); p("#ffd23f", -2.9, 17.4, -7, 1.5, 3); p("#6ab8ff", 12.9, 0, 5.4, 1.9, 7, .6); p("#ff8ad0", -12.8, 0, 5.2, 1.7, 4, .3); R.bombaGiratoria(k, objeto(2.2, 5.7, -7.4), .92);
    },
    console: "intellivision", controle: "intellivision", fio: [[0, .26, -2.5], [-6.5, 1.5, 0]], mola: [.34, 15],
    caixa: {
      cor: "#d8402c", lombada: lombada("#14122e", "ASTROSMASH", "#ffd23f", "400 {}px 'Bowlby One'", 92),
      pintar(c, w, h) {
        ceuDeMeteoros(c, w, h * .86, w / 288); degrade(c, w, h, [[0, "#b8743c"], [1, "#552b10"]], h * .84, h); radial(c, w, h, w * .5, h * .5, 560, "#ffd08acc");
        const b = retrato(w, h, 17, (k, g, objeto) => { R.canhaoEspacial(k, objeto(0, 0, 0)); R.tiro(k, objeto(0, 8.4, 0), 3.2); R.pedraEspacial(k, objeto(.3, 12.4, -1, { giro: .4 }), "#ff6a3c", 2.5, 2); R.pedraEspacial(k, objeto(-5.9, 7.2, -2), "#4fd35a", 1.8, 5); R.pedraEspacial(k, objeto(5.8, 8.2, -2), "#6ab8ff", 1.9, 7); R.bombaGiratoria(k, objeto(5.7, 2.6, 1), .95); R.pedraEspacial(k, objeto(-5.6, 2.3, 1), "#ffd23f", 1.2, 3); }, { olho: [0, 7.4, 30], alvo: [0, 7.8, 0] }); colar(c, b, w * .5 - 500, 420, 1000, undefined, { cor: "#14122e", traco: 9 });
        titulo(c, [["ASTRO"], ["SMASH"]], { x: 60, y: 150, larg: w - 120, fonte: "400 {}px 'Bowlby One'", tintas: ["#fff6b8", "#ffd23f", "#ff9a2a", "#e8482c"], contorno: "#14122e", traco: .18, sombra: .07 }); faixaDeCima(c, w, "INTELLIVISION", "#14122e", "#ffd23f");
      },
    },
  },
};
