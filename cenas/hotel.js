// Hotel Mario: um porteiro de bigode corre de andar em andar para fechar as portas que os hóspedes bagunceiros abrem.
// A fase é jogada uma vez só, ao carregar. Depois a tela mostra os quadros guardados.
import { registrar } from "../tela.js";
import { estudio, preso01, sorte } from "./pincel.js";

const L = 320, A = 240, DT = 1 / 30, K = "#1c1024", OURO = "#ffd24a";
const PISO = [76, 126, 176, 226], vaga = (i) => 40 + i * 48; // as vagas 0 e 5 são os elevadores
const ABERTAS = [[1, 2, 4], [2, 3], [1, 3, 4], [1, 2, 4]];

/** Um hóspede anda por conta própria. O roteiro dele já nasce pronto, com as portas que vai abrir. */
const hospede = (tipo, f, x, t, v, roteiro) => {
  const b = { tipo, f, seg: [], abre: [], morre: Infinity }; let X = x, T = t; const vai = (ate) => { const d = Math.abs(ate - X) / v || DT; b.seg.push([T, T + d, X, ate, "anda"]); T += d; X = ate; }, para = (s, pose) => { b.seg.push([T, T + s, X, X, pose]); T += s; };
  roteiro.forEach((r) => { if (typeof r === "string") { const i = +r[1]; vai(vaga(i)); b.abre.push([T + .3, i]); para(.8, "abre"); } else vai(r); });
  b.onde = (q) => { const s = b.seg.find((z) => q < z[1]) ?? b.seg.at(-1), u = preso01((q - s[0]) / (s[1] - s[0])); return { x: s[2] + (s[3] - s[2]) * u, lado: Math.sign(s[3] - s[2]) || 1, pose: q > s[1] ? "abre" : s[4] }; }; return b;
};

/** parado: o controle não responde, e a bagunça toma conta do hotel. */
function turno(parado) {
  const q = [], m = { fechou: [], elevador: [], texto: [] }, bichos = []; let f = 3, x = 110, y = PISO[3], t = 0, lado = 1, passo = 0, pontos = 0;
  const grava = (pose, mais) => { t += DT; q.push({ t, f, x, y, lado, passo, pose, pontos, ...mais }); }, espera = (s, pose = "para", mais) => { for (let i = 0; i < s / DT; i++) grava(pose, mais); };
  const mudancas = (a, i) => [[-9, ABERTAS[a].includes(i)], ...m.fechou.filter((z) => z[1] === a && z[2] === i).map((z) => [z[0], false]), ...bichos.filter((b) => b.f === a).flatMap((b) => b.abre.filter((z) => z[1] === i && z[0] < b.morre).map((z) => [z[0], true]))].sort((p, r) => p[0] - r[0]), aberta = (i) => mudancas(f, i).filter((z) => z[0] <= t).at(-1)[1];
  const fim = () => { m.portas = PISO.map((_, a) => [1, 2, 3, 4].map((i) => mudancas(a, i))); return { q, m, bichos }; };
  if (parado) {
    bichos.push(hospede("lagarto", 1, 300, 0, 34, ["p4", "p1", 90]), hospede("lagarto", 0, 20, .4, 34, ["p1", "p3", 200]), hospede("lagarto", 2, 20, .2, 34, ["p2", 190]), hospede("mala", 3, 330, 1.6, 78, [150, 330, 330]));
    x = 136; espera(3.9); for (let i = 0; i < 24; i++) { if (i < 13) { x -= 2; y = PISO[3] - Math.sin(i / 12 * Math.PI) * 13; } grava("cai"); } y = PISO[3]; m.texto.push([t, "PORTAS ABERTAS", 2, 90, 9]); espera(3.6, "cai"); return fim();
  }
  bichos.push(hospede("lagarto", 3, 262, 0, 22, [170, "p3", 150, 250]), hospede("mala", 2, 250, 4, 52, [60, 250, 60, 250, 60, 250, 60]), hospede("lagarto", 1, 60, 6, 20, ["p1", 150, "p4", 90, 250]), hospede("lagarto", 1, 250, 9, 18, ["p4", 150, "p3", 90, 250, 90]));
  const perto = () => bichos.find((b) => b.f === f && b.morre === Infinity && t >= b.seg[0][0] && Math.abs(b.onde(t).x - x) < (b.tipo === "chinelo" ? 26 : 44));
  const pula = (ate, alto, tempo, chega = 0) => { const n = Math.round(tempo / DT), x0 = x; lado = Math.sign(ate - x) || lado; for (let i = 1; i <= n; i++) { const u = i / n; x = x0 + (ate - x0) * u; y = PISO[f] - Math.sin(u * Math.PI) * alto - chega * u; grava("pula"); } };
  const pisa = (b) => { if (b.tipo === "chinelo") { b.morre = 1e6; pula(x + lado * 34, 17, .5); y = PISO[f]; return; } pula(b.onde(t + .47).x, 15, .47, 13); b.morre = t; pontos += 200; const y0 = y; for (let i = 1; i <= 8; i++) { const u = i / 8; x += lado * 1.6; y = y0 - Math.sin(u * 3.14) * 6 + (PISO[f] - y0) * u * u; grava("pula"); } y = PISO[f]; };
  const anda = (ate, v = 82) => { while (Math.abs(ate - x) > v * DT) { const b = perto(); if (b) { pisa(b); return false; } lado = Math.sign(ate - x); x += lado * v * DT; passo += v * DT / 4.4; grava("anda"); } x = ate; return true; };
  /** Fecha o andar inteiro, sempre indo para o que estiver mais perto. */
  const arruma = () => { for (let n = 0; n < 40; n++) { const alvo = [...[1, 2, 3, 4].filter(aberta).map((i) => [vaga(i), i]), ...bichos.filter((b) => b.f === f && b.morre === Infinity && b.tipo !== "chinelo" && t >= b.seg[0][0]).map((b) => [b.onde(t).x])].sort((a, b) => Math.abs(a[0] - x) - Math.abs(b[0] - x))[0]; if (!alvo) return; if (!anda(alvo[0]) || !alvo[1]) continue; m.fechou.push([t + .1, f, alvo[1]]); const chefe = f === 0 && alvo[1] === 4; if (chefe) { m.blam = t + .1; m.texto.push([t + .1, "BLAM", 3, 44, .9]); } else m.texto.push([t + .1, "PLAC", 1, PISO[f] - 42, .45, vaga(alvo[1])]); pontos += chefe ? 2000 : 100; espera(chefe ? .8 : .26, "fecha"); } };
  const sobe = (novo, e = x < L / 2 ? 0 : 5) => { anda(vaga(e)); m.elevador.push([t, t + .75, f, e]); espera(.3); espera(.6, "dentro"); f = novo; y = PISO[f]; m.elevador.push([t, t + .95, f, e]); espera(.45, "dentro"); lado = e ? -1 : 1; };
  m.texto.push([.2, "FASE 7", 3, 92, 1.3]); espera(1.3); arruma(); sobe(2); arruma(); sobe(1); arruma(); sobe(0, 0); m.chefe = t; bichos.push(hospede("chinelo", 0, vaga(4) - 8, t + .35, 74, [-20]), hospede("chinelo", 0, vaga(4) - 8, t + 1.9, 74, [-20])); m.joga = [t + .35, t + 1.9]; arruma(); m.fim = t; m.texto.push([t + .2, "TODAS FECHADAS", 2, 88, 9], [t + .7, "BOA NOITE", 3, 136, 9]); pontos += 5000; espera(3.6, "festa"); return fim();
}

// ---------- Desenhos ----------
/** O porteiro, 38 por 40, com o pé em (18, 37), virado para a direita. */
function porteiro({ r, o, t }, pose, n) {
  const X = 18, Y = 37, a = n / 8 * Math.PI * 2, anda = pose === "anda", pele = "#ffc9a0", roxo = "#6f4cd0", escuro = "#452c90", luva = "#ffffff", Q = Y - 8 - (anda ? Math.round(Math.abs(Math.sin(a)) * 1.6) : 0), T = Q - 9;
  const pes = anda ? [0, Math.PI].map((d) => [X + Math.sin(a + d) * 6.4, Y - Math.max(0, Math.cos(a + d)) * 4]) : pose === "pula" ? [[X - 5, Y - 1], [X + 5, Y - 4]] : pose === "cai" ? [[X - 6, Y], [X + 7, Y - 1]] : [[X - 4, Y], [X + 3, Y]]; [pes[1], pes[0]].forEach(([x, y], i) => { t(i ? "#37307a" : "#241f52", 4, X, Q, (X + x) / 2 + 1, (Q + y) / 2, x, y - 3); r("#201826", x - 2, y - 3, 7, 3); });
  o(roxo, X, T + 4, 6.4, 6); r(escuro, X - 6, T + 8, 12, 2); r(escuro, X - 6, T, 2, 8); r(OURO, X + 2, T + 1, 2, 1); r(OURO, X + 2, T + 4, 2, 1); r(OURO, X + 2, T + 7, 2, 1); r(OURO, X - 4, T - 2, 8, 1);
  const hx = X + 1, hy = T - 6; o(pele, hx, hy, 6, 5.4); r("#dfe3f2", hx - 7, hy - 1, 3, 5); r("#ffffff", hx, hy - 3, 3, 3); r("#ffffff", hx + 4, hy - 3, 2, 3); r(K, hx + 2, hy - 2, 1, 2); r(K, hx + 5, hy - 2, 1, 2); o("#f3946e", hx + 6, hy + 1, 2, 2); if (pose === "pula" || pose === "festa" || pose === "cai") r("#7a1f2c", hx + 1, hy + 4, 4, 2); o("#ffffff", hx + 3, hy + 3, 4.6, 1.6); r("#ffffff", hx + 7, hy + 1, 2, 2); r("#ffffff", hx - 3, hy + 1, 2, 2);
  r(roxo, hx - 5, hy - 10, 10, 5); r("#9478ec", hx - 4, hy - 10, 4, 2); r(OURO, hx - 5, hy - 6, 11, 2); r(OURO, hx - 1, hy - 11, 2, 1);
  const braco = (c, ...z) => { t(c, 3, ...z); r(luva, z.at(-2) - 2, z.at(-1) - 2, 4, 4); }; if (pose === "fecha") { braco(roxo, X + 1, T + 2, X + 6, T + 2, X + 12, T); braco(escuro, X, T + 4, X + 6, T + 5, X + 11, T + 4); } else if (pose === "festa" || pose === "pula") { const s = n % 2 * 2; braco(escuro, X - 4, T + 1, X - 8, T - 3, X - 9, T - 8 - s); braco(roxo, X + 4, T + 1, X + 9, T - 2, X + 11, T - 7 - s); } else if (pose === "cai") { braco(escuro, X - 4, T + 1, X - 10, T - 1); braco(roxo, X + 4, T + 1, X + 10, T - 2); } else { const s = anda ? Math.sin(a) * 5 : 0; braco(roxo, X - 1, T + 1, X - 2 - s * .6, T + 5, X + 1 - s, T + 7); }
}
/** Lagarto de toalha na cabeça, 40 por 32, com o pé em (18, 29). */
function lagarto({ r, o, t }, pose, n, abafado) {
  const X = 18, Y = 29, v = "#7fd05a", s = "#4a9a3c", b = "#fff0b8", rosa = "#ff8ab4", z = "#d65a8c", p = pose === "anda" ? Math.round(Math.sin(n / 4 * Math.PI * 2) * 3) : 0; t(s, 4, X - 4, Y - 6, X - 10, Y - 4, X - 14, Y - 8); t(v, 2, X - 4, Y - 7, X - 10, Y - 5, X - 14, Y - 9); [[-3 - p, 1], [3 + p, 0]].forEach(([d, e]) => { r(e ? s : v, X + d - 1, Y - 5, 4, 5); r(e ? s : v, X + d - 1, Y - 2, 6, 2); });
  o(v, X, Y - 9, 6, 6); r(rosa, X - 6, Y - 10, 12, 7); r(z, X - 6, Y - 5, 12, 1); r("#ffd0e2", X - 5, Y - 10, 3, 5); o(v, X + 3, Y - 17, 6, 4.6); o(v, X + 8, Y - 15, 4, 3); r(b, X + 3, Y - 14, 9, 2); r(K, X + 11, Y - 17, 1, 1); o("#ffffff", X + 4, Y - 19, 2.4, 2.4); r(K, X + 4, Y - 20, 2, 3); o(rosa, X, Y - 22, 6, 4); o("#ffd0e2", X - 2, Y - 23, 3, 2); o(z, X - 5, Y - 21, 3, 3); if (abafado) r("#7a1f2c", X + 6, Y - 13, 5, 2); if (pose === "abre") { t(v, 3, X + 2, Y - 9, X + 8, Y - 10, X + 12, Y - 11); } else t(v, 3, X + 2, Y - 9, X + 5, Y - 6 + p * .4);
}
/** Mala fujona, 36 por 30, com o pé em (18, 27). */
function mala({ r, o, t }, n) {
  const X = 18, Y = 27, p = Math.round(Math.sin(n / 4 * Math.PI * 2) * 4); [[-4 - p, "#3a2420"], [4 + p, "#5a3a2c"]].forEach(([d, c]) => { t(c, 2, X + d * .4, Y - 6, X + d, Y - 2); r("#d84a3a", X + d - 2, Y - 3, 6, 3); }); r("#a8622c", X - 11, Y - 19, 22, 14); r("#d48a44", X - 11, Y - 19, 22, 3); r("#7a421c", X - 11, Y - 7, 22, 2); [-7, 5].forEach((d) => { r("#5f3216", X + d, Y - 19, 3, 14); r(OURO, X + d, Y - 13, 3, 2); }); r("#5f3216", X - 4, Y - 23, 8, 2); r("#5f3216", X - 4, Y - 22, 2, 3); r("#5f3216", X + 2, Y - 22, 2, 3);
  r("#2a1018", X - 3, Y - 11, 12, 4); for (let i = 0; i < 4; i++) { r("#ffffff", X - 3 + i * 3, Y - 11, 2, 2); r("#ffffff", X - 1 + i * 3, Y - 9, 1, 2); } [[-1, 0], [5, 0]].forEach(([d]) => { o("#ffffff", X + d, Y - 15, 2.4, 2.4); r(K, X + d + 1, Y - 16, 1, 2); }); t(K, 1, X - 4, Y - 19, X, Y - 18); t(K, 1, X + 8, Y - 19, X + 4, Y - 18);
}
/** O hóspede mais bravo: um jacaré de touca, na porta. 30 por 34. */
function jacare({ r, o, t }, joga) {
  const v = "#4fae4a", s = "#2f7a3a", b = "#ffe9a0"; r("#4a6ad8", 9, 20, 20, 14); r("#7f9cf4", 9, 20, 20, 2); r("#ffffff", 16, 22, 2, 12); o(v, 19, 13, 9, 7); o(s, 19, 17, 9, 3); r(v, 1, 12, 16, 6); r(s, 1, 17, 17, 2); r(b, 2, 18, 15, 1); for (let i = 0; i < 5; i++) r("#ffffff", 2 + i * 3, 17, 1, 2); r(K, 2, 12, 2, 1); [[12, 8], [20, 8]].forEach(([x, y]) => { o(v, x, y, 3.6, 3.6); o("#ffffff", x - 1, y, 2.4, 2.4); r(K, x - 2, y, 2, 2); r(s, x - 4, y - 4, 7, 2); }); o("#4a6ad8", 20, 3, 8, 3); r("#ffffff", 11, 4, 17, 2); t("#4a6ad8", 4, 24, 2, 28, 8); o("#ffffff", 27, 11, 2, 2); t(v, 4, 12, 24, joga ? 4 : 8, joga ? 20 : 29); if (!joga) r("#ff8ab4", 3, 27, 8, 4);
}

// ---------- Hotel ----------
const PAREDES = [["#8cc4e4", "#a2d4ee", "#4a86b0"], ["#94d4a8", "#aae2ba", "#4a9a68"], ["#f4bd8c", "#fbcfa4", "#c47a44"], ["#c8a8ea", "#d8bef4", "#8860b8"]];
function predio({ r, o }) {
  r("#1b1444", 0, 0, L, 34); for (let i = 0; i < 46; i++) r(i % 5 ? "#8f86d8" : "#ffffff", sorte(i) * L, sorte(i + 60) * 26, 1, 1); o("#fff3c4", 262, 15, 6); o("#1b1444", 259, 13, 5); r("#8a4a24", 0, 26, L, 6); r("#f2b63c", 0, 26, L, 2); for (let i = 0; i < 40; i++) r("#ffe08a", i * 8 + 2, 29, 4, 2);
  PISO.forEach((p, f) => { const [a, b, c] = PAREDES[f]; r(a, 0, p - 44, L, 44); for (let i = 0; i < 20; i++) r(b, i * 16, p - 44, 8, 44); for (let i = 0; i < 20; i++) for (let j = 0; j < 2; j++) { const x = i * 16 + 12, y = p - 36 + j * 14 + (i % 2) * 7; r(c, x, y, 1, 3); r(c, x - 1, y + 1, 3, 1); } r("#fff6e0", 0, p - 11, L, 11); r("#dcc8a0", 0, p - 12, L, 1); for (let i = 0; i < 27; i++) { r("#e6d4b0", i * 12 + 2, p - 9, 8, 7); r("#fffdf4", i * 12 + 3, p - 8, 7, 6); }
    r("#7a3a22", 0, p - 44, L, 2); r("#d22f45", 0, p, L, 2); r("#8f1a30", 0, p + 2, L, 1); r("#a8603a", 0, p + 3, L, 2); r("#6a3420", 0, p + 5, L, 1);
    for (let i = 0; i < 5; i++) { const x = vaga(i) + 24; o("#fff3c0", x, p - 27, 7, 8); o("#ffffff", x, p - 28, 3, 4); r("#c8862a", x - 1, p - 24, 2, 5); r("#f2b63c", x - 3, p - 24, 6, 1); if (i === 2) { r("#7a3e1e", x - 6, p - 9, 13, 2); r("#b86a34", x - 7, p - 10, 15, 2); r("#7a3e1e", x - 5, p - 8, 2, 8); r("#7a3e1e", x + 4, p - 8, 2, 8); r("#4a78c8", x - 2, p - 16, 5, 6); r("#8fb4f4", x - 2, p - 16, 2, 5); [[-5, 21, "#ff6a8a"], [0, 23, "#fff2c0"], [5, 21, "#ff6a8a"], [-3, 19, "#3f9a4a"], [3, 19, "#3f9a4a"]].forEach(([d, h, c]) => o(c, x + d, p - h, 2.6, 2.2)); } } });
  [[0, 1], [L - 12, 0]].forEach(([x, e]) => { r("#5a2a3a", x, 32, 12, A); for (let y = 32, j = 0; y < A; y += 6, j++) { r("#8a4450", x + (j % 2 ? 0 : 1), y, 5, 5); r("#9a5058", x + 6, y, 5, 5); } r("#fff2d4", e ? 12 : x - 5, 32, 5, A); r("#d8bc8c", e ? 16 : x - 5, 32, 1, A); });
  r("#3a2440", 0, 232, L, 8); r("#efe4d0", 0, 232, L, 3); r("#b8a68c", 0, 235, L, 1); for (let i = 0; i < 20; i++) r("#5a3c5c", i * 16 + 2, 237, 12, 2);
}
/** Porta de quarto. a: quanto está aberta, de 0 a 1. */
function porta({ r, o }, a) {
  r("#fff2d0", 0, 0, 28, 37); r("#caa468", 0, 0, 28, 1); r("#caa468", 27, 0, 1, 37); r("#1c1138", 2, 2, 24, 35); r("#46509c", 12, 8, 11, 11); o("#fff3c4", 19, 12, 2.4); r("#1c1138", 17, 8, 1, 11); r("#1c1138", 12, 13, 11, 1); r("#5a3a7c", 9, 28, 17, 9); r("#d8c8f0", 10, 26, 6, 3); r("#7a54a4", 15, 28, 11, 3);
  const w = Math.round(24 - a * 18); r("#9a5426", 2, 2, w, 35); r("#c47a3c", 2, 2, w, 2); r("#6a3416", 2 + w - 1, 2, 1, 35); if (a < .1) { [[6, 6], [6, 22]].forEach(([x, y]) => { r("#7a3e1a", x, y, 16, 11); r("#b06830", x + 1, y + 1, 15, 10); r("#a05a28", x + 1, y + 1, 14, 9); }); o(OURO, 22, 20, 1.6); r("#fff2c0", 8, 8, 12, 7); } else { r("#b8682e", 3, 6, Math.max(1, w - 4), 11); r("#b8682e", 3, 22, Math.max(1, w - 4), 11); }
}
/** Elevador dourado. a: quanto está aberto. atras: só o fundo. */
function elevador({ r }, a, atras) { if (atras) { r("#c8862a", 0, 0, 32, 40); r(OURO, 1, 1, 30, 39); r("#fff6dc", 4, 5, 24, 35); r("#ffe2a0", 4, 30, 24, 10); r("#c8a468", 15, 6, 1, 24); return; } const w = Math.round(12 * (1 - a)); [[4, 1], [28 - w, 0]].forEach(([x, e]) => { if (!w) return; r("#b4702a", x, 5, w, 35); r("#dc9a44", x + (e ? 0 : Math.max(0, w - 3)), 5, Math.min(3, w), 35); r("#8a4e1a", x + (e ? w - 1 : 0), 5, 1, 35); }); }

registrar("hotel", {
  tamanho: [L, A], fina: true, instante: 3.4, vazia: "#1b1444", cheia: OURO,
  cena: (lapis) => {
    const { g, contorno, escrever } = lapis, { fundo, peca, poe, ret } = estudio(g, { K }); let certo, errado;
    return (t0, { controle, personagem = true, placar }) => {
      const { q, m, bichos } = controle === false ? (errado ??= turno(true)) : (certo ??= turno()), total = q.at(-1).t, T = ((t0 % total) + total) % total, e = q[Math.min(q.length - 1, Math.floor(T / DT))], tic = Math.floor(T * 8), treme = m.blam && T > m.blam && T < m.blam + .3 ? (tic % 2 ? 2 : -1) : 0;
      g.imageSmoothingEnabled = false; g.save(); g.translate(0, treme); g.drawImage(fundo("predio", L, A, predio), 0, 0);
      m.portas.forEach((andar, f) => andar.forEach((muda, j) => { const u = muda.filter((z) => z[0] <= T).at(-1), v = preso01((T - u[0]) / .16), a = u[1] ? v : 1 - v, passo = Math.round(a * 4) / 4, x = vaga(j + 1), p = PISO[f]; g.drawImage(fundo(`porta${passo}`, 28, 37, (d) => porta(d, passo)), x - 14, p - 37); if (passo < .1) escrever(`${4 - f}0${j + 1}`, x - 5, p - 28, "#7a3e1a", 1); if (f === 0 && j === 3 && m.chefe && passo > .4) { const joga = m.joga.some((z) => T > z && T < z + .3); g.save(); g.beginPath(); g.rect(x - 12, p - 35, 24, 35); g.clip(); if (T > m.chefe - 4) g.drawImage(peca(`jacare${joga}`, 32, 36, (d) => jacare(d, joga)), x - 12, p - 34 + (tic % 4 < 2 ? 0 : 1)); g.restore(); } }));
      const dentro = e.pose === "dentro"; PISO.forEach((p, f) => [0, 5].forEach((i) => { const u = m.elevador.find((z) => z[2] === f && z[3] === i && T > z[0] && T < z[1]), a = u ? Math.min(preso01((T - u[0]) / .22), preso01((u[1] - T) / .22)) : 0, passo = Math.round(a * 6) / 6, x = vaga(i) - 16; g.drawImage(fundo("fundo-elevador", 32, 40, (d) => elevador(d, 0, true)), x, p - 40); if (personagem && dentro && u && e.f === f && Math.abs(e.x - vaga(i)) < 9) poe(peca("ppara0", 38, 40, (d) => porteiro(d, "para", 0)), e.x - 18, p - 37); g.drawImage(fundo(`folha${passo}`, 32, 40, (d) => elevador(d, passo)), x, p - 40); const luz = m.elevador.filter((z) => z[3] === i && z[0] <= T).at(-1)?.[2] ?? 3; [0, 1, 2, 3].forEach((n) => ret(n === 3 - luz ? "#ff4a3a" : "#8a4e1a", x + 9 + n * 4, p - 38, 2, 2)); }));
      bichos.forEach((b, k) => {
        if (T < b.seg[0][0]) return; const p = PISO[b.f], morto = T - b.morre, w = b.onde(Math.min(T, b.morre)), X = w.x; if (b.tipo === "chinelo") { if (X > 24) { const gi = (T * 9 + k) % 6.28; poe(peca("chinelo", 14, 10, (d) => { d.r("#ff8ab4", 2, 5, 10, 3); d.r("#ffd0e2", 2, 5, 10, 1); d.r("#4a6ad8", 5, 2, 4, 4); }), X - 7, p - 10 - Math.abs(Math.sin(gi)) * 3); } return; }
        if (morto > .9) return; const mala0 = b.tipo === "mala", n = Math.floor(T * (mala0 ? 15 : 9)) % 4, pose = w.pose === "anda" ? "anda" : "abre", im = mala0 ? peca(`mala${n}`, 36, 30, (d) => mala(d, n)) : peca(`lagarto${pose}${n}${morto > 0}`, 40, 32, (d) => lagarto(d, pose, n, morto > 0)), baixo = mala0 ? 27 : 29;
        if (morto > 0) { const u = morto / .9; if (u < .55 || tic % 2) poe(im, X - 18, p - baixo, { espelho: w.lado < 0, amassa: Math.max(.24, 1 - morto * 7) }); const cores = mala0 ? ["#ffffff", "#ff6a5a", "#5ac8ff", OURO, "#ffffff", "#7fd05a"] : [OURO, "#ffffff", OURO, "#ffffff", OURO, "#ffffff"]; cores.forEach((c, i) => { const a = -.4 - i * .46, d = morto * 52, r = mala0 ? 4 : 2; ret(c, X + Math.cos(a) * d - 1, p - 14 + Math.sin(a) * d + morto * morto * 70, r, r - (mala0 ? i % 2 : 0)); }); if (u < .8) contorno("200", X - 5, p - 30 - u * 12, "#ffffff", 1); return; } poe(im, X - 18, p - baixo, { espelho: w.lado < 0 });
      });
      if (personagem && !dentro) { const n = e.pose === "anda" ? ((Math.floor(e.passo) % 8) + 8) % 8 : e.pose === "festa" ? tic % 2 : 0, pulo = e.pose === "festa" ? Math.abs(Math.sin(T * 8)) * 5 : 0; poe(peca(`p${e.pose}${n}`, 38, 40, (d) => porteiro(d, e.pose, n)), e.x - (e.lado < 0 ? 20 : 18), e.y - 37 - pulo, { espelho: e.lado < 0, gira: e.pose === "cai" && e.y >= PISO[e.f] - .5 && T > 4 ? -1.45 : 0 }); }
      if (m.fim && T > m.fim) for (let i = 0; i < 44; i++) { const u = T - m.fim - sorte(i) * .8; if (u > 0) ret(["#ff6a5a", OURO, "#5ac8ff", "#7fd05a", "#ffffff"][i % 5], 16 + sorte(i + 50) * 288 + Math.sin(u * 4 + i) * 5, 34 + u * (54 + sorte(i + 9) * 40), 3, i % 2 ? 2 : 3); }
      g.restore(); m.texto.forEach(([a, txt, n, y, dura, x]) => { if (T > a && T < a + dura) contorno(txt, x === undefined ? Math.round((L - (txt.length * 4 - 1) * n) / 2) : x - 8, y - (x === undefined ? 0 : (T - a) * 8), n > 1 ? "#ffe98a" : "#ffffff", n); });
      contorno("HOTEL MIRANTE", 109, 11, "#ff8ab4", 2); if (placar !== false) { contorno("PONTOS", 22, 11, OURO, 1); contorno(String(e.pontos).padStart(6, "0"), 22, 18, "#ffffff", 1); contorno("TEMPO", 278, 11, OURO, 1); contorno(String(Math.max(0, 99 - Math.floor(T * (controle === false ? 9 : 1.7)))).padStart(2, "0"), 290, 18, "#ffffff", 1); }
      const some = Math.max(preso01(1 - T / .35), preso01((T - total + .4) / .4)); if (some > 0) { g.globalAlpha = some; ret("#0c0818", 0, 0, L, A); g.globalAlpha = 1; }
    };
  },
});
