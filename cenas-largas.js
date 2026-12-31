// Cenas de tela larga, para os jogos de 2005 em diante, com personagens próprios. Funcionam como as de cenas.js:
// cada função recebe o lápis (tela.js) e devolve o desenho de um instante. placar: falso para desenhar só a cena.
import { sorte } from "./cenas.js";

const L = 240, A = 135;
const ciclo = (v, n) => ((v % n) + n) % n, limitar = (v) => Math.min(1, Math.max(0, v)), suave = (v) => { v = limitar(v); return v * v * (3 - 2 * v); };
const numero = (v, n) => String(Math.floor(v)).padStart(n, "0");
// Céu em faixas, com um degrau pontilhado entre uma cor e outra.
const faixas = ({ ret }, cores, y0, alto) => { const h = alto / cores.length; cores.forEach((c, i) => { ret(c, 0, y0 + i * h, L, h + 1); if (i) for (let x = i % 2 * 2; x < L; x += 4) ret(cores[i - 1], x, y0 + i * h, 2, 1); }); };

// Pista vista de trás do carro, linha por linha até o horizonte (H). pos: distância andada. beira(d): meio e meia largura, de 0 (longe) a 1 (perto).
function asfalto({ ret }, H, pos, beira, { chao, detalhe, beirada, pista, meio }) {
  for (let y = H + 2; y < A; y++) {
    const d = (y - H) / (A - H), z = 2.6 / d + pos, k = ciclo(z, 2) < 1 ? 0 : 1, [c, w] = beira(d), b = 1 + d * 7;
    ret(chao[k], 0, y, L, 1); if (y % 3 === 0) ret(detalhe, ciclo(y * 47 + k * 60, 236), y, 5, 1); ret(beirada[k], c - w - b, y, b * 2 + w * 2, 1); ret(pista[k], c - w, y, w * 2, 1); if (ciclo(z, 4) < 2) ret(meio, c - .4 - d * 2.2, y, .8 + d * 4.4, 1);
  }
}

// Praça em ruínas no fim da tarde: o soldado levanta de trás do muro, atira e se abaixa.
function trincheira(p) {
  const { g, ret, poli, bola, contorno } = p;
  const coluna = (x, y, h, quebra) => { ret("#2c2523", x - 7, y - 4, 20, 4); ret("#4c403a", x - 4, y - h, 14, h - 4); ret("#6e5d50", x - 4, y - h, 4, h - 4); ret("#382f2c", x + 7, y - h, 3, h - 4); if (quebra) poli("#4c403a", x - 4, y - h, x, y - h - 7, x + 4, y - h - 2, x + 8, y - h - 5, x + 10, y - h); else { ret("#5c4d44", x - 7, y - h - 5, 20, 6); } };
  // Soldado de armadura visto de lado, com o fuzil de serra.
  const soldado = (x, y, atira, t) => {
    poli("#23262c", x - 16, y + 30, x - 13, y + 8, x + 11, y + 8, x + 15, y + 30); poli("#3d444f", x - 14, y + 30, x - 11, y + 10, x + 9, y + 10, x + 12, y + 30);
    poli("#23262c", x - 21, y + 14, x - 19, y - 9, x - 8, y - 14, x + 9, y - 14, x + 17, y - 7, x + 15, y + 13); poli("#59626f", x - 19, y + 12, x - 17, y - 8, x - 7, y - 12, x + 8, y - 12, x + 15, y - 6, x + 13, y + 11);
    poli("#7a8593", x - 19, y - 1, x - 17, y - 8, x - 8, y - 12, x - 3, y - 10, x - 7, y - 1); poli("#434b57", x + 1, y + 11, x + 3, y - 4, x + 15, y - 5, x + 13, y + 11);
    bola("#0f3a4a", x - 5, y + 3, 5, 5); bola("#3fd8ff", x - 5, y + 3, 3.4, 3.4); bola("#dffaff", x - 6, y + 2, 1.4, 1.4); ret("#3fd8ff", x + 6, y - 2, 6, 2);
    poli("#23262c", x - 8, y - 13, x - 8, y - 25, x - 3, y - 30, x + 7, y - 30, x + 12, y - 24, x + 11, y - 14); poli("#6a7482", x - 6, y - 14, x - 6, y - 24, x - 2, y - 28, x + 6, y - 28, x + 10, y - 23, x + 9, y - 15); poli("#3a414c", x + 1, y - 14, x + 3, y - 20, x + 11, y - 20, x + 10, y - 14); ret("#3fd8ff", x + 4, y - 24, 6, 3);
    // Fuzil com a serra embaixo do cano
    const r = atira ? Math.sin(t * 46) * .8 : 0; g.save(); g.translate(r, 0);
    poli("#17191d", x + 2, y - 2, x + 4, y - 8, x + 24, y - 9, x + 46, y - 7, x + 46, y - 3, x + 26, y + 1, x + 12, y + 3, x + 8, y + 9, x + 4, y + 9); ret("#4c535e", x + 8, y - 7, 26, 3); poli("#8f979f", x + 24, y - 1, x + 50, y - 2, x + 53, y + 1, x + 49, y + 4, x + 24, y + 4);
    for (let i = 0; i < 8; i++) ret("#e6e9ec", x + 25 + ciclo(i * 3.4 + t * 14, 26), y + 4, 2, 2); bola("#59626f", x + 9, y + 3, 5, 4); bola("#59626f", x + 24, y - 1, 4, 4);
    if (atira && Math.sin(t * 40) > -.2) { poli("#ff9a2e", x + 46, y - 8, x + 60, y - 12, x + 55, y - 6, x + 64, y - 4, x + 54, y - 2, x + 58, y + 3, x + 46, y - 2); poli("#fff3b0", x + 46, y - 7, x + 55, y - 8, x + 52, y - 5, x + 56, y - 4, x + 46, y - 3); } g.restore();
  };
  const bicho = (x, y, t, some) => { if (some >= 1) return; y += some * 26; poli("#1d1a1a", x - 13, y + 22, x - 15, y + 1, x - 7, y - 6, x + 8, y - 6, x + 14, y + 2, x + 12, y + 22); poli("#5a4a44", x - 12, y + 22, x - 13, y + 2, x - 6, y - 4, x + 7, y - 4, x + 12, y + 3, x + 10, y + 22); poli("#c9b8a4", x - 6, y - 4, x - 7, y - 15, x - 2, y - 19, x + 5, y - 18, x + 8, y - 12, x + 6, y - 4); poli("#9a8876", x - 6, y - 5, x - 6, y - 9, x + 5, y - 9, x + 5, y - 4); ret("#ff4a2a", x - 5, y - 14, 3, 2); ret("#ff4a2a", x + 1, y - 14, 3, 2); poli("#17191d", x + 4, y + 1, x - 22, y - 3, x - 22, y, x - 2, y + 7); if (Math.sin(t * 23 + x) > .55) poli("#ffb52e", x - 22, y - 4, x - 31, y - 6, x - 27, y - 2, x - 32, y + 1, x - 22, y + 1); };
  return (t, { controle, placar }) => {
    faixas(p, ["#3b3030", "#573f38", "#7c5340", "#a56a48", "#cc8650", "#e5a566"], 0, 78);
    bola("#f7cf92", 168, 58, 15, 15); bola("#fbe3b4", 168, 58, 11, 11);
    for (let i = 0; i < 5; i++) { const x = ciclo(i * 63 + t * 2.4, 320) - 50; bola("#4a3a36", x, 14 + (i % 3) * 9, 34, 6); bola("#5c4640", x + 9, 12 + (i % 3) * 9, 22, 4); }
    // Catedral quebrada e prédios ao longe
    poli("#7c5a4a", 0, 78, 0, 40, 12, 40, 12, 32, 22, 32, 24, 46, 34, 46, 34, 58, 46, 58, 46, 78); poli("#8a6550", 96, 78, 96, 44, 104, 44, 104, 30, 109, 12, 114, 30, 114, 44, 136, 44, 136, 28, 141, 34, 146, 26, 146, 78); bola("#a87a58", 121, 58, 7, 9); ret("#a87a58", 114, 58, 15, 20); poli("#7c5a4a", 200, 78, 200, 36, 214, 30, 214, 44, 226, 44, 226, 24, 240, 28, 240, 78);
    [[104, 50], [138, 50], [206, 50], [230, 40], [16, 50]].forEach(([x, y]) => ret("#5a4038", x, y, 4, 9));
    ret("#6a564a", 0, 78, L, A); for (let i = 0; i < 6; i++) ret("#5a483f", 0, 80 + i * i * 1.9, L, 1); for (let i = -7; i < 8; i++) poli("#5a483f", 120 + i * 15, 78, 121 + i * 15, 78, 122 + i * 52, A, 119 + i * 52, A);
    coluna(56, 92, 60, true); coluna(84, 88, 74, false); coluna(184, 90, 68, false); coluna(216, 95, 46, true); ret("#5c4d44", 77, 5, 0, 0); poli("#5c4d44", 77, 14, 97, 14, 104, 9, 97, 7, 77, 7);
    for (let i = 0; i < 16; i++) ret(i % 2 ? "#4c403a" : "#7a6757", sorte(i) * L, 82 + sorte(i + 9) * 40, 3 + sorte(i + 4) * 5, 2);
    // Inimigos atrás das barricadas
    const f = ciclo(t, 6.4), sobe = controle ? suave((f - 1.2) / .4) * (1 - suave((f - 4.6) / .4)) : 0, atira = sobe > .95 && ciclo(f, .9) < .62;
    bicho(158, 82, t, 1 - suave(Math.sin(t * .9) * 2 + 1)); bicho(203, 88, t + 2, 1 - suave(Math.sin(t * .7 + 2) * 2 + 1.2));
    const muro = (x, y, w, h) => { ret("#2c2523", x - 1, y - 1, w + 2, h + 2); ret("#8a7664", x, y, w, h); ret("#a8917a", x, y, w, 3); for (let j = 0; j * 9 < h - 4; j++) { ret("#5f5044", x, y + 3 + j * 9, w, 1); for (let i = 0; i * 18 < w; i++) ret("#5f5044", x + ciclo(i * 18 + j * 9, w), y + 3 + j * 9, 1, 9); } };
    muro(138, 96, 40, 18); muro(186, 102, 46, 20);
    if (atira && Math.sin(t * 40) > -.2) { ret("#ffe39a", 112, 76, 30 + sorte(Math.floor(t * 30)) * 40, 1); poli("#fff3b0", 150, 95, 153, 90, 156, 95, 161, 96, 155, 98); }
    soldado(44, 104 - sobe * 23, atira, t); muro(0, 104, 104, 31); poli("#6a564a", 82, 103, 88, 110, 95, 106, 104, 112, 105, 103);
    for (let i = 0; i < 14; i++) ret("#f7cf9288", ciclo(sorte(i) * L + t * (5 + i % 4), L), ciclo(sorte(i + 30) * A - t * 4, A), 1, 1);
    if (!placar) return;
    // Engrenagem, munição e a barra de recarga
    bola("#14101a", 19, 19, 14, 14); for (let i = 0; i < 8; i++) { const a = i * .785; ret("#c8342a", 17 + Math.cos(a) * 10, 17 + Math.sin(a) * 10, 5, 5); } bola("#c8342a", 19, 19, 9.5, 9.5); bola("#14101a", 19, 19, 4.5, 4.5);
    ret("#14101acc", 172, 7, 62, 15); contorno(numero(60 - ciclo(t * 5, 48), 2) + "/240", 195, 10, "#ffffff"); ret("#59626f", 176, 12, 14, 3); ret("#59626f", 178, 15, 3, 3); ret("#3a3f48", 176, 25, 58, 4); ret("#8f979f", 200, 25, 12, 4); ret("#ffffff", 204, 25, 4, 4); if (sobe < .1) ret("#ff5a48", 176 + ciclo(t * 30, 56), 23, 2, 8);
  };
}

// Cidade tomada pelas plantas, de manhã: a girafa passa e os dois param para olhar.
function cidadeverde(p) {
  const { g, ret, poli, bola } = p;
  const folhas = (x, y, w, h, n, s, cores) => { for (let i = 0; i < n; i++) bola(cores[i % cores.length], x + sorte(s + i) * w, y + sorte(s + i * 3 + 1) * h, 3 + sorte(s + i + 7) * 4, 2 + sorte(s + i + 5) * 3); };
  const predio = (x, y, w, h, giro, cor, luz, s) => { g.save(); g.translate(x + w / 2, y + h); g.rotate(giro); g.translate(-w / 2, -h); ret(cor, 0, 0, w, h + 20); ret(luz, 0, 0, w * .3, h + 20); for (let j = 0; j < h / 9; j++) for (let i = 0; i < w / 8 - 1; i++) if (sorte(s + i * 7 + j) > .25) ret(sorte(s + i + j * 5) > .5 ? "#6f8f86" : "#4f6f68", 4 + i * 8, 5 + j * 9, 5, 5); for (let i = 0; i < 9; i++) { const vx = sorte(s + i * 2) * w, vh = 10 + sorte(s + i) * h * .7; ret(i % 2 ? "#4f8a4a" : "#6aa552", vx, 0, 3, vh); bola("#7fb85a", vx + 1, vh, 3, 3); } bola("#5f9a4c", w * .3, 1, w * .3, 4); bola("#7fb85a", w * .66, 0, w * .26, 4); g.restore(); };
  // Girafa com as manchas em duas cores, mastigando.
  const girafa = (x, y, t) => {
    const b = Math.sin(t * .9), passo = Math.sin(t * 1.6) * 2; const C = "#e8bd6a", M = "#a86a34", E = "#6a4424";
    [[0, passo], [7, -passo], [33, -passo], [40, passo]].forEach(([a, d], i) => { poli(i % 2 ? "#c99a4e" : C, x + a, y - 34, x + a + 6, y - 34, x + a + 5 + d, y, x + a + 1 + d, y); ret(E, x + a + 1 + d, y - 2, 4, 2); ret(M, x + a + 1, y - 26, 4, 5); });
    poli(C, x - 2, y - 32, x - 3, y - 45, x + 8, y - 52, x + 36, y - 60, x + 49, y - 56, x + 48, y - 36, x + 40, y - 31); poli(C, x + 34, y - 54, x + 58, y - 98 + b, x + 66, y - 97 + b, x + 51, y - 46);
    [[4, -44, 7, 5], [15, -47, 8, 6], [27, -51, 8, 6], [10, -37, 8, 4], [22, -40, 7, 5], [34, -42, 8, 6], [40, -52, 6, 6], [47, -62, 6, 6], [51, -72, 5, 6], [55, -82, 5, 5], [58, -90, 4, 4]].forEach(([a, c, w, h]) => ret(M, x + a, y + c + (c < -60 ? b * .6 : 0), w, h));
    poli(C, x + 57, y - 97 + b, x + 61, y - 107 + b, x + 69, y - 108 + b, x + 81, y - 101 + b, x + 81, y - 97 + b, x + 68, y - 95 + b); ret(E, x + 77, y - 100 + b, 5, 3); ret("#1d1410", x + 67, y - 104 + b, 2, 2); [[60, -112], [64, -113]].forEach(([a, c]) => { ret(M, x + a, y + c + b, 2, 6); ret(E, x + a, y + c - 1 + b, 2, 2); }); poli(C, x + 56, y - 105 + b, x + 52, y - 108 + b, x + 60, y - 107 + b); ret(E, x - 4, y - 44, 2, 14); ret(E, x - 5, y - 30, 4, 4);
    if (Math.sin(t * 5) > 0) ret("#5f9a4c", x + 82, y - 100 + b, 4, 3);
  };
  // Os dois de costas, com mochila.
  const pessoa = (x, y, t, alto) => {
    const r = Math.sin(t * 1.3 + (alto ? 0 : 1)) * .6; if (alto) {
      ret("#2b3140", x - 8, y - 22, 7, 22); ret("#343b4d", x + 1, y - 22, 7, 22); ret("#1d1a1c", x - 9, y - 3, 8, 3); ret("#1d1a1c", x + 1, y - 3, 8, 3);
      poli("#4c6a5c", x - 13, y - 21, x - 13, y - 42 + r, x - 8, y - 47 + r, x + 8, y - 47 + r, x + 13, y - 42 + r, x + 13, y - 21); [-10, -4, 4, 10].forEach((a) => ret("#3a5246", x + a, y - 45 + r, 1, 24)); [-40, -34, -28].forEach((b) => ret("#3a5246", x - 13, y + b + r, 26, 1));
      poli("#7a5a38", x - 8, y - 24, x - 9, y - 42 + r, x - 6, y - 45 + r, x + 6, y - 45 + r, x + 9, y - 42 + r, x + 8, y - 24); ret("#94704a", x - 7, y - 42 + r, 14, 6); ret("#5a4028", x - 6, y - 33 + r, 12, 8); ret("#c9a86a", x - 1, y - 37 + r, 2, 3); ret("#3a3f48", x - 14, y - 46 + r, 3, 24); ret("#d3a07a", x - 14, y - 22, 4, 4); ret("#d3a07a", x + 11, y - 22, 4, 4);
      ret("#d3a07a", x - 3, y - 51 + r, 6, 5); bola("#4a3a30", x, y - 56 + r, 6.5, 7); bola("#5e4a3c", x - 1, y - 58 + r, 4, 4);
    } else {
      ret("#4a5a78", x - 6, y - 16, 5, 16); ret("#54668a", x + 1, y - 16, 5, 16); ret("#b03a34", x - 6, y - 2, 5, 2); ret("#b03a34", x + 1, y - 2, 5, 2);
      poli("#b8483c", x - 9, y - 15, x - 9, y - 30 + r, x - 5, y - 33 + r, x + 5, y - 33 + r, x + 9, y - 30 + r, x + 9, y - 15); poli("#5a4a6a", x - 6, y - 17, x - 6, y - 30 + r, x + 6, y - 30 + r, x + 6, y - 17); ret("#75628a", x - 5, y - 29 + r, 10, 4); bola("#ffd23f", x + 2, y - 21 + r, 1.6, 1.6);
      ret("#e0b08a", x - 2, y - 36 + r, 4, 4); bola("#8a4a28", x, y - 40 + r, 5.5, 6); ret("#8a4a28", x - 1, y - 38 + r, 4, 8); ret("#c87a48", x - 1, y - 37 + r, 4, 2); poli("#e0b08a", x + 9, y - 29 + r, x + 17, y - 37 + r * 2, x + 19, y - 35 + r * 2, x + 11, y - 25 + r);
    }
  };
  return (t, { personagem }) => {
    faixas(p, ["#8fc3c4", "#a8d2c0", "#c4dfb8", "#dfe8b0", "#f4ecae", "#fbe9a8"], 0, 92);
    bola("#fff6cc", 60, 44, 22, 22); bola("#ffffff", 60, 44, 15, 15); for (let i = 0; i < 4; i++) poli("#fff6cc55", 60, 44, 120 + i * 44, 135, 134 + i * 44, 135);
    poli("#a9c8a8", 0, 92, 0, 58, 14, 52, 26, 60, 40, 50, 52, 64, 70, 58, 86, 66, 104, 54, 120, 62, 150, 50, 170, 60, 196, 48, 220, 58, 240, 50, 240, 92);
    predio(6, 26, 26, 72, -.03, "#86a898", "#9cbca8", 3); predio(38, 44, 22, 52, .05, "#7c9e8e", "#94b4a0", 11); predio(150, 14, 30, 84, .12, "#7a9c8c", "#92b29e", 19); predio(186, 36, 26, 62, -.05, "#6f9282", "#88aa96", 27); predio(214, 20, 30, 80, .02, "#7a9c8c", "#92b29e", 35);
    for (let i = 0; i < 5; i++) { const x = ciclo(i * 57 + t * 7, 280) - 20, y = 18 + i * 5 + Math.sin(t + i) * 2; poli("#4f6f68", x, y, x - 4, y - 2 - Math.sin(t * 6 + i) * 2, x, y - 1, x + 4, y - 2 - Math.sin(t * 6 + i) * 2); }
    ret("#7fae58", 0, 90, L, 45); folhas(0, 82, L, 14, 46, 60, ["#6a9f4c", "#86b858", "#568a44"]); girafa(96 + Math.sin(t * .12) * 9, 114, t); folhas(0, 108, L, 10, 40, 140, ["#5f9a48", "#7ab552", "#4a8240"]);
    // Árvore que a girafa come
    ret("#6a4a30", 205, 44, 8, 76); ret("#8a6444", 205, 44, 3, 76); folhas(178, 8, 62, 40, 44, 200, ["#4a8a44", "#66a84e", "#8cc45c"]);
    ret("#4f8a40", 0, 118, L, 17); for (let x = 0; x < L; x += 3) { const h = 5 + sorte(x) * 8, v = Math.sin(t * 1.4 + x * .08) * 2; poli(x % 2 ? "#6aa84c" : "#3f7638", x, 124, x + 3, 124, x + 1.5 + v, 124 - h); }
    if (personagem) { pessoa(38, 132, t, true); pessoa(64, 133, t, false); } ret("#2f5a30", 0, 131, L, 4);
    for (let i = 0; i < 22; i++) ret("#fffbe0", ciclo(sorte(i) * L + t * 4 + Math.sin(t + i) * 5, L), ciclo(sorte(i + 40) * A + Math.sin(t * .7 + i * 2) * 6, A), i % 4 ? 1 : 2, 1);
  };
}

// Pista de boliche: o boneco corre, solta a bola e os pinos voam.
function boliche(p) {
  const { g, ret, poli, bola, contorno, escrever } = p;
  const pino = (x, y, e, giro) => { g.save(); g.translate(x, y); g.rotate(giro); g.scale(e, e); bola("#8f98a8", 1, -7, 4.4, 7); bola("#ffffff", 0, -7, 4, 7); ret("#ffffff", -1.6, -18, 3.4, 7); bola("#ffffff", 0, -19, 2.8, 3.4); ret("#e23b2e", -2, -15.5, 4, 1.4); ret("#e23b2e", -2, -13, 4, 1.4); g.restore(); };
  const PINOS = [[0, 0], [-1, 1], [1, 1], [-2, 2], [0, 2], [2, 2], [-3, 3], [-1, 3], [1, 3], [3, 3]];
  const boneco = (x, y, braco, corre) => {
    const s = Math.sin(corre * 9) * (corre ? 3 : 0); ret("#3f4a66", x - 8, y - 14 + Math.max(0, s), 7, 14 - Math.max(0, s)); ret("#3f4a66", x + 1, y - 14 + Math.max(0, -s), 7, 14 - Math.max(0, -s)); ret("#ffffff", x - 9, y - 3, 8, 3); ret("#ffffff", x + 1, y - 3, 8, 3);
    poli("#1f6fc4", x - 11, y - 12, x - 9, y - 36, x + 9, y - 36, x + 11, y - 12); poli("#4a9cf0", x - 9, y - 13, x - 7, y - 35, x + 2, y - 35, x + 2, y - 13); poli("#1f6fc4", x - 9, y - 34, x - 16, y - 22, x - 12, y - 19, x - 6, y - 28); bola("#f3c9a0", x - 15, y - 19, 3.6, 3.6);
    const a = braco, bx = x + 10 + Math.cos(a) * 15, by = y - 32 + Math.sin(a) * 15; g.strokeStyle = "#1f6fc4"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(x + 8, y - 32); g.lineTo(bx, by); g.stroke(); bola("#f3c9a0", bx, by, 4, 4);
    bola("#f3c9a0", x, y - 49, 14, 14); bola("#6a3f22", x, y - 53, 14.5, 12); ret("#6a3f22", x - 14, y - 53, 28, 9); bola("#8a5836", x - 5, y - 58, 6, 4); bola("#f3c9a0", x - 14, y - 47, 2.6, 3.6); bola("#f3c9a0", x + 14, y - 47, 2.6, 3.6); return [bx, by];
  };
  return (t, { controle, placar }) => {
    const f = controle ? ciclo(t, 7) : 0, solta = 1.5, chega = 3.1;
    faixas(p, ["#7fd0f4", "#97daf6", "#b3e4f8", "#d0eefa"], 0, 44); for (let i = 0; i < 6; i++) { ret("#ffffff", i * 44 - 6, 0, 6, 40); ret("#e4f4fb", i * 44, 0, 2, 40); } ret("#f7f3e6", 0, 38, L, 8); ret("#d8cdb0", 0, 44, L, 2);
    // Fundo das pistas
    ret("#2b3350", 0, 28, L, 18); ret("#1a2038", 78, 26, 84, 20); ret("#ff8a3c", 78, 22, 84, 5); ret("#ffd23f", 78, 22, 84, 2); [[0, 74], [166, 74]].forEach(([x, w]) => { ret("#ff8a3c", x, 22, w, 5); ret("#ffd23f", x, 22, w, 2); });
    ret("#d9b27c", 0, 46, L, A); poli("#8a93a8", 86, 46, 154, 46, 214, A, 26, A); poli("#5a6278", 90, 46, 150, 46, 206, A, 34, A); poli("#f0c88a", 94, 46, 146, 46, 194, A, 46, A);
    for (let i = 0; i <= 10; i++) poli("#dcae6c", 94 + i * 5.2, 46, 94.6 + i * 5.2, 46, 47.4 + i * 14.8, A, 46 + i * 14.8, A); [[108, 78], [114, 74], [120, 70], [126, 74], [132, 78]].forEach(([x, y]) => poli("#b0522e", x, y, x - 2, y + 7, x + 2, y + 7)); poli("#fff3d6", 80, 46, 94, 46, 46, A, 26, A, 86, 46);
    poli("#e9c48c", 0, 46, 82, 46, 16, A, 0, A); poli("#e9c48c", 158, 46, L, 46, L, A, 224, A); for (let i = 0; i < 5; i++) { poli("#d9ae70", i * 17, 46, 1 + i * 17, 46, i * 17 - 36, A, i * 17 - 39, A); poli("#d9ae70", L - i * 17, 46, L - 1 - i * 17, 46, L - i * 17 + 36, A, L - i * 17 + 39, A); }
    const voa = f > chega ? f - chega : 0;
    [...PINOS].reverse().forEach(([a, n], i) => { const x = 120 + a * 4.6, y = 54 - n * 1.7, e = .62 - n * .03; if (!voa) pino(x, y, e, 0); else if (voa < 2.2) pino(x + (sorte(i + 3) - .5) * 60 * voa, y - voa * (26 + sorte(i) * 34) + voa * voa * 42, e, voa * (4 + sorte(i + 8) * 7) * (i % 2 ? 1 : -1)); });
    const bolaEm = (x, y, r) => { bola("#5a1a78", x, y, r, r); bola("#9a3ac8", x - r * .1, y - r * .1, r * .86, r * .86); bola("#e0a8ff", x - r * .35, y - r * .4, r * .24, r * .24); };
    const v = limitar((f - solta) / (chega - solta)); if (f > solta && voa < .25) { const z = 1 - (1 - v) ** 1.7, y = mais(116, 52, z), r = mais(9, 2.6, z), x = mais(97, 120, suave(z)) + Math.sin(v * 3) * 4; bola("#a8763c", x, y + r * .8, r, r * .3); bolaEm(x, y, r); }
    const anda = f < 1.3 ? f : 0, braco = f < 1 ? 1.6 + suave(f) * 1.5 : f < solta ? mais(3.1, .9, suave((f - 1) / .5)) : f < 2.3 ? mais(.9, -1.1, suave((f - solta) / .5)) : -1.1 + suave((f - 5.6) / .8) * 2.7;
    const [bx, by] = boneco(62 + suave(f / 1.4) * 14 - suave((f - 5.4) / 1.4) * 14, 132, braco, anda); if (f <= solta) bolaEm(bx + 1, by + 6, 9);
    if (voa > .3 && voa < 2.6) { const q = suave((voa - .3) * 4), n = q > .6 ? 4 : 3; contorno("STRIKE", 132 - n * 12, 74 - n * 2, "#ffd23f", n); }
    if (!placar) return;
    ret("#ffffffe0", 6, 6, 100, 15); for (let i = 0; i < 10; i++) { ret(i % 2 ? "#dfe9f4" : "#cfdcec", 7 + i * 9.8, 7, 9, 13); if (i < 4) escrever(["9", "X", "7", "X"][i], Math.round(10 + i * 9.8), 11, i % 2 ? "#d8482a" : "#3f4a66"); } ret("#ff8a3c", 7 + 4 * 9.8, 18, 9, 2); contorno(numero(voa ? 132 : 102, 3), 112, 9, "#ffffff", 2);
  };
}

// Lago gelado no inverno: pai e filho remam, e uma serpente gigante olha do alto da névoa.
function neve(p) {
  const { g, ret, poli, bola, contorno } = p;
  const pinheiro = (x, y, h, c1, c2) => { ret("#2a2430", x - 1, y - 5, 3, 6); for (let i = 0; i < 4; i++) { const w = h * (.42 - i * .085), b = y - 4 - i * h * .22; poli(c1, x - w, b, x, b - h * .36, x + w, b); poli(c2, x - w, b, x - w * .5, b - h * .16, x, b - h * .36, x + w * .34, b - h * .2, x, b - h * .12); } };
  const traco = (cor, w, ...d) => { g.strokeStyle = cor; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(d[0], d[1]); g.bezierCurveTo(...d.slice(2)); g.stroke(); };
  const homem = (x, y, r) => {
    poli("#2b2220", x - 11, y, x - 13, y - 15, x - 8, y - 22, x + 7, y - 22, x + 12, y - 14, x + 10, y); poli("#6b4a36", x - 9, y - 1, x - 11, y - 14, x - 6, y - 20, x + 5, y - 20, x + 9, y - 13, x + 8, y - 1);
    [[-11, -17], [-7, -21], [-2, -22], [3, -21], [8, -18]].forEach(([a, b], i) => bola(i % 2 ? "#b9ab98" : "#8f8272", x + a, y + b, 5, 4)); bola("#d9b494", x + 1, y - 28, 6.5, 7); poli("#4a2e20", x - 5, y - 27, x + 8, y - 27, x + 8, y - 20, x + 3, y - 14, x - 3, y - 18); ret("#2b1a14", x + 3, y - 30, 4, 2); ret("#8f6a4e", x - 5, y - 35, 11, 2);
    // Machado nas costas
    g.save(); g.translate(x - 9, y - 16); g.rotate(-.5); ret("#6a4a2e", -1, -14, 3, 24); poli("#c9d6e2", 2, -15, 11, -19, 12, -8, 2, -9); poli("#7fd8ff", 9, -17, 11, -18, 12, -9, 9, -9); g.restore();
    g.strokeStyle = "#d9b494"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath(); g.moveTo(x + 8, y - 15); g.lineTo(x + 17 + r * 3, y - 9 + r); g.stroke();
  };
  const menino = (x, y) => { poli("#2b2220", x - 6, y, x - 7, y - 11, x + 6, y - 11, x + 6, y); poli("#8a6a3e", x - 5, y - 1, x - 5, y - 10, x + 5, y - 10, x + 5, y - 1); ret("#c23a2e", x - 6, y - 12, 12, 3); bola("#e6c3a2", x + 1, y - 17, 4.6, 5); bola("#5a3a26", x, y - 20, 5, 3.4); ret("#1d1410", x + 3, y - 17, 1, 2); g.strokeStyle = "#5a3a22"; g.lineWidth = 1.6; g.beginPath(); g.arc(x - 9, y - 11, 10, -1.2, 1.4); g.stroke(); };
  return (t, { controle, personagem, placar }) => {
    faixas(p, ["#30435f", "#3f5776", "#547291", "#7393ad", "#9ab5c6", "#c3d6de", "#e0eaec"], 0, 84);
    poli("#8ba6b9", 0, 84, 0, 52, 22, 34, 44, 54, 66, 28, 92, 58, 118, 44, 142, 62, 170, 36, 200, 58, 222, 40, 240, 52, 240, 84); [[22, 34], [66, 28], [170, 36], [222, 40]].forEach(([x, y]) => poli("#e6eff2", x - 9, y + 9, x, y, x + 10, y + 10, x + 3, y + 7, x - 2, y + 11)); poli("#a9c0ce", 0, 84, 0, 66, 40, 58, 80, 68, 120, 60, 160, 70, 200, 62, 240, 68, 240, 84);
    // Serpente: o corpo sai do lago e a cabeça se curva para olhar
    const b = Math.sin(t * .7) * 3, corpo = [200, 104, 232, 58, 214, 2 + b, 148, 16 + b];
    traco("#1f3a48", 34, ...corpo); traco("#3a6675", 29, ...corpo); traco("#4f8494", 12, 192, 104, 222, 60, 204, 10 + b, 146, 18 + b); g.setLineDash([2, 7]); traco("#24485a", 25, ...corpo); g.setLineDash([]); traco("#8fc0c6", 5, 187, 104, 214, 62, 198, 18 + b, 146, 24 + b);
    const cx = 134, cy = 26 + b * 1.4, abre = Math.max(0, Math.sin(t * .45)) * 4;
    poli("#1f3a48", cx + 26, cy - 22, cx + 4, cy - 21, cx - 24, cy - 3, cx - 33, cy + 9, cx - 30, cy + 17, cx + 2, cy + 20, cx + 28, cy + 14); poli("#1f3a48", cx - 27, cy + 15 + abre, cx - 4, cy + 25 + abre, cx + 24, cy + 14, cx + 4, cy + 12); poli("#2f5665", cx - 24, cy + 15 + abre, cx - 4, cy + 22 + abre, cx + 20, cy + 13, cx + 4, cy + 12);
    poli("#3f6f7f", cx + 24, cy - 20, cx + 4, cy - 19, cx - 22, cy - 2, cx - 31, cy + 9, cx - 28, cy + 15, cx + 2, cy + 17, cx + 26, cy + 12); poli("#6fa3ae", cx + 18, cy - 18, cx + 4, cy - 17, cx - 20, cy - 1, cx - 28, cy + 7, cx - 8, cy + 1, cx + 10, cy - 7);
    for (let i = 0; i < 6; i++) poli("#e8f2ee", cx - 26 + i * 6, cy + 14, cx - 22 + i * 6, cy + 14.5, cx - 24 + i * 6, cy + 18.5); [[12, -19, 20, -35], [22, -18, 34, -32]].forEach(([x1, y1, x2, y2]) => poli("#24485a", cx + x1 - 4, cy + y1, cx + x2, cy + y2, cx + x1 + 5, cy + y1 + 2)); bola("#14242c", cx - 1, cy - 5, 5.4, 4.4); bola(Math.sin(t * 1.1) > -.93 ? "#ffd23f" : "#24485a", cx - 1, cy - 5, 4, 3.2); ret("#14242c", cx - 1.6, cy - 8, 1.6, 6); bola("#1f3a48", cx - 26, cy + 5, 2, 1.4);
    // Névoa e lago
    g.globalAlpha = .5; for (let i = 0; i < 6; i++) bola("#e6eff2", ciclo(i * 62 + t * 5, 340) - 50, 84 + (i % 2) * 5, 44, 6); g.globalAlpha = 1;
    faixas(p, ["#9db9c7", "#7fa1b4", "#64899f", "#4c7089", "#3a5a74"], 88, 47); for (let i = 0; i < 26; i++) ret("#c9dbe3", ciclo(sorte(i) * 270 - t * (3 + i % 3 * 2), 270) - 20, 91 + sorte(i + 7) * 42, 5 + sorte(i + 3) * 12, 1); g.globalAlpha = .4; poli("#1f3a48", 176, 92, 214, 92, 204, 112, 186, 112); g.globalAlpha = 1; for (let i = 0; i < 3; i++) { g.strokeStyle = "#dfeaee"; g.lineWidth = 1; g.beginPath(); g.ellipse(200, 100, 18 + i * 8 + ciclo(t * 4, 8), 3 + i * 1.6, 0, 0, 7); g.stroke(); }
    for (let i = 0; i < 5; i++) { const x = ciclo(i * 61 - t * 6, 310) - 40, y = 96 + (i * 17) % 32; poli("#dfeaee", x, y, x + 8, y - 3, x + 24, y - 2, x + 28, y + 2, x + 6, y + 3); poli("#8fb0c0", x + 6, y + 3, x + 28, y + 2, x + 24, y + 5, x + 8, y + 5); }
    // Canoa
    if (personagem) {
      const rema = controle ? Math.sin(t * 2.4) : 0, x = 60 + Math.sin(t * .3) * 10, y = 113 + Math.sin(t * 1.3) * 1.2; menino(x - 22, y); homem(x + 6, y + 1, rema);
      g.strokeStyle = "#4a3220"; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x + 18 + rema * 4, y - 20); g.lineTo(x + 28 - rema * 9, y + 13); g.stroke(); bola("#6b4a2e", x + 28 - rema * 9, y + 12, 3, 5);
      poli("#1d1512", x - 48, y - 9, x - 38, y - 3, x + 40, y - 3, x + 52, y - 11, x + 44, y + 7, x + 32, y + 11, x - 30, y + 11, x - 41, y + 6); poli("#7a5233", x - 45, y - 6, x - 37, y - 1, x + 41, y - 1, x + 49, y - 8, x + 42, y + 6, x + 31, y + 9, x - 29, y + 9, x - 39, y + 5); poli("#9c6d44", x - 44, y - 5, x - 37, y - 1, x + 41, y - 1, x + 48, y - 7, x + 45, y, x + 38, y + 2, x - 36, y + 2); [-24, -8, 8, 24].forEach((a) => ret("#5a3a22", x + a, y - 1, 2, 10)); ret("#dfeaee", x - 44, y + 11, 84, 1); ret("#dfeaee", x + 38 + rema * 3, y + 9, 14, 1);
    }
    pinheiro(12, 136, 66, "#23394a", "#e6eff2"); pinheiro(226, 137, 54, "#23394a", "#e6eff2"); pinheiro(-2, 134, 44, "#1b2d3c", "#c9dbe3"); ret("#eef4f5", 0, 131, 34, 4); ret("#eef4f5", 206, 132, 34, 3);
    for (let i = 0; i < 70; i++) { const v = 9 + (i % 4) * 5; ret("#ffffff", ciclo(sorte(i) * L + Math.sin(t * .8 + i) * 7 - t * 4, L), ciclo(sorte(i + 80) * A + t * v, A), i % 5 ? 1 : 2, i % 5 ? 1 : 2); }
    if (!placar) return;
    ret("#14101acc", 124, 122, 80, 8); ret("#2f7a3f", 126, 124, 76, 4); ret("#5fd05a", 126, 124, 60 + Math.sin(t * .5) * 5, 4); ret("#b6f0a0", 126, 124, 58, 1); ret("#14101acc", 124, 115, 52, 5); ret("#c8342a", 125, 116, 32, 3); contorno("N", 118, 6, "#ffffff"); [-40, -26, -13, 13, 26, 40].forEach((a) => ret("#ffffffaa", 119.5 + a, 8, 1, a % 13 ? 3 : 4));
  };
}

// Galeão no pôr do sol, perto de uma ilha em forma de caveira. De vez em quando um tentáculo sai da água.
function mar(p) {
  const { g, ret, poli, bola, contorno } = p;
  const pano = (x, y, w, h, b, riscas) => {
    const forma = (m) => { g.beginPath(); g.moveTo(x - m, y - m); g.lineTo(x + w + m, y - m); g.quadraticCurveTo(x + w + b + m, y + h * .55, x + w + 1 + m, y + h + m); g.quadraticCurveTo(x + w * .5 + b * .5, y + h - 4 + m, x - m, y + h + m); g.quadraticCurveTo(x + b * .8 - m, y + h * .5, x - m, y - m); };
    g.fillStyle = "#2a1a16"; forma(1); g.fill(); g.save(); forma(0); g.clip(); ret("#f6e6c2", x - 4, y - 2, w + 20, h + 6); ret("#d9bd8e", x - 4, y - 2, w * .3 + b * .7, h + 6); if (riscas) { ret("#c8452f", x + w * .42, y - 2, 5, h + 6); ret("#c8452f", x + w * .78, y - 2, 5, h + 6); } ret("#fff6dc", x - 4, y - 2, w + 20, 2); g.restore(); ret("#4a2c1c", x - 3, y - 2, w + 6, 2);
  };
  const palmeira = (x, y, h, t) => { for (let i = 0; i < h; i++) ret(i % 4 ? "#7a5a3a" : "#5a4028", x + Math.sin(i / h * 1.4) * 5, y - i, 2, 1); const cx = x + 5, cy = y - h; [[-10, 2], [-8, -4], [0, -7], [8, -4], [10, 3]].forEach(([a, b], i) => poli(i % 2 ? "#3f8a4a" : "#2f6f42", cx, cy, cx + a * .5, cy + b - 3, cx + a, cy + b + 2 + Math.sin(t + i), cx + a * .5, cy + b)); };
  const pirata = (x, y, casaco, chapeu, luneta) => { ret("#2a1a16", x - 2, y - 4, 5, 4); ret(casaco, x - 3, y - 10, 7, 7); ret("#e8b98a", x - 1, y - 14, 5, 4); ret(chapeu, x - 4, y - 16, 10, 2); ret(chapeu, x - 2, y - 18, 6, 2); if (luneta) { ret("#e0b04a", x + 4, y - 13, 6, 1); ret(casaco, x + 3, y - 11, 4, 2); } else ret("#e8b98a", x + 4, y - 8, 2, 2); };
  return (t, { controle, personagem, placar }) => {
    faixas(p, ["#1c5f78", "#2f8291", "#5aa8a2", "#94c9a6", "#d6dc9c", "#f8d684", "#ffb95e", "#ff9a4e"], 0, 82);
    bola("#ffe7a0", 128, 70, 25, 25); bola("#fff0b8", 128, 70, 19, 19); bola("#fffbe0", 128, 70, 14, 14);
    for (let i = 0; i < 7; i++) { const x = ciclo(sorte(i) * 320 + t * (1.4 + i % 3), 320) - 44, y = 9 + sorte(i + 9) * 40; bola("#f7b77e", x, y + 2, 26, 4); bola("#ffe3b0", x + 5, y, 20, 4); bola("#ffe3b0", x - 7, y - 2, 10, 4); }
    for (let i = 0; i < 4; i++) { const x = ciclo(150 + i * 19 + t * 5, 270) - 15, y = 20 + i * 5 + Math.sin(t * 2 + i) * 2, a = Math.sin(t * 6 + i * 2) * 2; poli("#fff6dc", x - 5, y - a, x, y + 1, x + 5, y - a, x, y - 1); }
    // Ilha da caveira
    poli("#2b4a4c", 152, 84, 158, 66, 166, 60, 169, 44, 178, 30, 194, 23, 211, 25, 223, 35, 228, 52, 236, 60, 240, 62, 240, 84); poli("#4d6f66", 155, 84, 161, 68, 169, 61, 172, 45, 180, 33, 194, 26, 208, 28, 200, 40, 204, 60, 214, 72, 214, 84); poli("#6f9280", 172, 52, 175, 44, 182, 34, 194, 28, 190, 36, 182, 44);
    bola("#142a30", 187, 49, 8, 8); bola("#142a30", 208, 49, 7, 8); bola("#ffb95e", 187, 51, 2, 3 + Math.sin(t * 5) * .6); bola("#ffb95e", 208, 51, 2, 3 + Math.sin(t * 5 + 1) * .6); poli("#142a30", 197, 55, 193, 63, 201, 63); for (let i = 0; i < 6; i++) { ret("#142a30", 182 + i * 6, 68, 5, 9); ret("#8fae98", 183 + i * 6, 68, 3, 6); }
    for (let i = 0; i < 12; i++) bola(i % 2 ? "#3f8a4a" : "#2f6f42", 178 + i * 4.2, 27 + Math.abs(i - 5) * 1.2 + sorte(i) * 3, 5, 4); palmeira(160, 80, 17, t); palmeira(228, 80, 20, t + 2); palmeira(168, 82, 12, t + 1); poli("#f3d798", 146, 84, 158, 80, 200, 79, 240, 80, 240, 85); ret("#5a3a24", 176, 77, 8, 5); ret("#e0b04a", 176, 78, 8, 1); ret("#e0b04a", 179, 79, 2, 2);
    // Mar, em ondas que cobrem o casco
    const onda = (y, a, c, v, cor, crista) => { const linha = () => { g.beginPath(); for (let x = -2; x <= L + 2; x += 3) g.lineTo(x, y + Math.sin(x / c + t * v) * a + Math.sin(x / (c * .41) - t * v * .8) * a * .45); }; linha(); g.lineTo(L + 2, A); g.lineTo(-2, A); g.fillStyle = cor; g.fill(); if (crista) { linha(); g.strokeStyle = crista; g.lineWidth = 1; g.stroke(); } };
    ret("#4fb0a4", 0, 82, L, 60); onda(86, 1, 16, .9, "#3a9f9c", "#a8e0c4"); for (let i = 0; i < 12; i++) { const w = 30 - i * 1.5 + Math.sin(t * 3 + i) * 5; ret(i % 2 ? "#ffe7a0" : "#ffc873", 128 - w / 2 + Math.sin(t * 2 + i * 2) * 3, 84 + i * 2.6, w, 1); } onda(93, 1.8, 20, 1.1, "#2a8a90", "#7fd0c0");
    // Navio
    const b = Math.sin(t * 1.1), tiro = controle ? ciclo(t, 6) : 9, x0 = 74, y0 = 101 + Math.sin(t * 1.3) * 2; g.save(); g.translate(x0, y0); g.rotate(b * .032);
    const v = 6 + Math.sin(t * 1.7) * 1.4; [[-26, -58, 3], [2, -80, 3], [28, -64, 3]].forEach(([x, y, w]) => { ret("#2a1a16", x - 1, y, w + 2, -y - 8); ret("#6b4428", x, y, w, -y - 8); });
    g.strokeStyle = "#3a241a"; g.lineWidth = 1; [[3, -78, -44, -20], [3, -78, 54, -16], [29, -62, 56, -17], [-25, -56, -46, -21]].forEach(([a, c, d, e]) => { g.beginPath(); g.moveTo(a, c); g.lineTo(d, e); g.stroke(); });
    pano(-35, -52, 17, 24, v); pano(-10, -73, 23, 19, v, true); pano(-13, -51, 29, 27, v + 1, true); pano(19, -57, 18, 16, v); pano(17, -39, 22, 20, v); poli("#2a1a16", 42, -24, 62, -21, 40, -46); poli("#f6e6c2", 43, -26, 59, -22, 41, -43);
    for (let i = 0; i < 13; i++) ret("#17131a", 5 + i, -88 + Math.sin(t * 6 - i * .7) * 1.4 * i / 12, 1, 8); ret("#f6e6c2", 9, -87 + Math.sin(t * 6 - 3) * .5, 4, 3); ret("#f6e6c2", 10, -84 + Math.sin(t * 6 - 3) * .5, 2, 2);
    if (personagem) { pirata(-32, -20, "#8a2f3a", "#1d1a24", false); pirata(38, -12, "#2f5f8a", "#5a3a24", true); }
    g.strokeStyle = "#e0b04a"; g.lineWidth = 1; g.beginPath(); g.arc(-23, -25, 4, 0, 7); g.moveTo(-28, -25); g.lineTo(-18, -25); g.moveTo(-23, -30); g.lineTo(-23, -20); g.stroke();
    poli("#241410", -50, -24, -50, -9, -42, 9, 34, 10, 48, -3, 68, -20, 66, -23, 46, -15, 40, -13, -15, -11, -17, -20, -47, -24); poli("#7a4728", -48, -22, -48, -9, -40, 8, 33, 8, 46, -4, 60, -17, 44, -12, -14, -9, -16, -18, -46, -22); poli("#9d6237", -47, -13, -45, -6, 44, -6, 52, -12, 43, -10, -13, -7, -18, -12); poli("#e0b04a", -47, -14, -46, -12, -17, -11, -14, -7, 43, -10, 50, -14, 43, -12, -13, -9, -16, -13);
    [-42, -34, -26].forEach((x) => { ret("#241410", x, -20, 5, 5); ret("#ffd66b", x + 1, -19, 3, 3); }); [-8, 4, 16, 28].forEach((x) => { ret("#241410", x, -4, 6, 5); ret("#5a6068", x + 1, -2, 5, 2); }); bola("#e0b04a", 64, -21, 3, 3); ret("#241410", -49, -31, 3, 7); bola("#ffe08a", -47.5, -33, 2.6, 3);
    if (tiro < .9) { const f = tiro / .9; if (f < .16) { poli("#ffe08a", 8, -2, 18, -7, 15, -1, 21, 1, 14, 2, 16, 7, 8, 1); poli("#ffffff", 8, -2, 14, -3, 13, 0, 8, 1); } g.globalAlpha = 1 - f; for (let i = 0; i < 5; i++) bola("#fff6dc", 12 + i * 4 + f * 16, -1 - f * 9 - (i % 2) * 3, 4 + f * 5, 3 + f * 4); g.globalAlpha = 1; } g.restore();
    if (tiro > .1 && tiro < 1.3) { const f = (tiro - .1) / 1.2; bola("#241410", 90 + f * 78, 98 - Math.sin(f * 3.1) * 26 - f * 6, 2, 2); } if (tiro > 1.3 && tiro < 2) { const f = (tiro - 1.3) / .7; for (let i = 0; i < 6; i++) ret("#dff6e8", 160 + i * 3 + (i - 2.5) * f * 5, 90 - Math.sin(f * 3.1) * (12 - Math.abs(i - 2.5) * 3), 2, 4); }
    onda(105, 2.4, 24, 1.3, "#1f7480", "#64c0b6"); for (let i = 0; i < 12; i++) ret("#e6fbef", 28 + i * 8 + sorte(i + Math.floor(t * 5)) * 5, 102 + sorte(i + 5) * 4, 5, 1); for (let i = 0; i < 6; i++) bola("#e6fbef", 124 + sorte(i + Math.floor(t * 6)) * 12, 101 + sorte(i + 3 + Math.floor(t * 6)) * 5, 2, 1.6);
    // Tubarão e tentáculo
    const s = ciclo(t * 11, 330) - 40; poli("#123f4e", s, 114, s + 9, 104, s + 12, 114); poli("#3a6d7a", s + 3, 113, s + 9, 106, s + 10, 113); ret("#a8e0c4", s - 6, 114, 22, 1);
    onda(116, 2.8, 28, 1.5, "#165a6c", "#4aa6a6"); const e = suave(Math.sin(t * .5 - 1) * 1.6 + .5); if (e > .02) { const c = (i) => { const q = i / 30; return [204 + Math.sin(q * 3.4 + t * .8) * 13 * q + q * 9, 134 - q * 56 * e + Math.max(0, q - .75) * 34 * e, 6.5 * (1 - q) + 1.4]; }; for (let i = 0; i < 30; i++) { const [x, y, r] = c(i); bola("#3a1838", x, y, r + 1, r + 1); } for (let i = 0; i < 30; i++) { const [x, y, r] = c(i); bola("#a8486f", x, y, r, r); bola("#d0708a", x - r * .4, y, r * .4, r * .6); if (i % 3 === 0) bola("#ffd0c0", x + r * .55, y, r * .32, r * .32); } }
    onda(127, 2.4, 22, 1.8, "#0f4458", "#368e96");
    if (!placar) return;
    bola("#5a3a12", 14, 13, 7.5, 7.5); bola("#ffcf4a", 14, 13, 6, 6); bola("#e09a1e", 14, 13, 3.6, 3.6); contorno(numero(12750 + Math.floor(t / 2) * 25, 5), 25, 10, "#ffe9b0"); poli("#3a241a", 207, 4, 235, 5, 234, 27, 206, 26); poli("#ecd3a0", 209, 6, 233, 7, 232, 25, 208, 24); bola("#7fae7a", 216, 15, 5, 5); bola("#7fae7a", 226, 12, 4, 3); for (let i = 0; i < 5; i++) ret("#8a5a34", 217 + i * 2.4, 19 - i * .8, 1, 1); [-1, 0, 1].forEach((i) => { ret("#c8342a", 229 + i, 15 + i, 1, 1); ret("#c8342a", 229 + i, 15 - i, 1, 1); });
  };
}

// Ilha tranquila na primavera: casinhas, barraca, cerejeiras e vizinhos. O personagem corre atrás da borboleta.
function ilha(p) {
  const { g, ret, poli, bola, contorno } = p;
  const nuvem = (x, y, s) => { [[-14, 2, 12, 6], [0, -3, 13, 9], [14, 1, 12, 7]].forEach(([a, b, rx, ry]) => bola("#ffffff", x + a * s, y + b * s, rx * s, ry * s)); bola("#dcf0fa", x, y + 5 * s, 24 * s, 2.4 * s); };
  const arvore = (x, y, [c1, c2, c3], fruta, t) => { const b = Math.sin(t * .9 + x) * .7; bola("#57a04e", x + 2, y, 15, 3); ret("#7d5033", x - 3, y - 13, 7, 14); ret("#a5714a", x - 3, y - 13, 3, 14); bola(c3, x, y - 21, 18, 13); bola(c1, x + b, y - 25, 16, 13); bola(c1, x - 10 + b, y - 20, 8, 8); bola(c1, x + 10 + b, y - 20, 8, 8); bola(c2, x - 5 + b, y - 31, 8, 4); bola(c2, x + 7 + b, y - 26, 4, 3); if (fruta) [[-9, -19], [8, -21], [-1, -15]].forEach(([a, d]) => { bola(fruta, x + a, y + d, 3, 3); ret("#ffffffaa", x + a - 1, y + d - 2, 1, 1); }); };
  const casa = (x, y, w, parede, sombra, telha, telhaLuz, porta, t) => {
    bola("#57a04e", x + w / 2, y, w * .62, 3); ret("#c9b8a4", x + w - 9, y - 38, 5, 12); for (let i = 0; i < 3; i++) { const v = ciclo(t * .35 + i / 3, 1); g.globalAlpha = .7 * (1 - v); bola("#ffffff", x + w - 6 + Math.sin(v * 5) * 3, y - 40 - v * 18, 2 + v * 4, 2 + v * 3); } g.globalAlpha = 1;
    ret(parede, x, y - 19, w, 19); ret(sombra, x, y - 19, w, 3); ret(sombra, x + w - 4, y - 19, 4, 19); poli(telha, x - 5, y - 17, x + 5, y - 34, x + w - 5, y - 34, x + w + 5, y - 17); poli(telhaLuz, x - 2, y - 20, x + 6, y - 33, x + w - 7, y - 33, x + w - 5, y - 30, x + 9, y - 30, x + 4, y - 20); ret("#ffffff55", x - 5, y - 18, w + 10, 1);
    ret("#6b4530", x + w * .5 - 5, y - 13, 10, 13); ret(porta, x + w * .5 - 4, y - 12, 8, 12); ret("#ffe08a", x + w * .5 + 2, y - 6, 1, 1); [[4, 0], [w - 11, 0]].forEach(([a]) => { ret("#fffaf0", x + a - 1, y - 14, 9, 8); ret("#8fd3ee", x + a, y - 13, 7, 6); ret("#fffaf0", x + a + 3, y - 13, 1, 6); ret("#d8f2fb", x + a, y - 13, 3, 2); });
  };
  // Morador de cabeça grande. tipo: "gente", "urso" ou "gato".
  const morador = (x, y, tipo, [pele, detalhe, roupa, faixa], dir, passo, oi) => {
    bola("#57a04e", x, y + 1, 9, 2.4); const a = Math.sin(passo) * 2; ret(detalhe, x - 4, y - 4, 3, 5 - Math.max(0, a)); ret(detalhe, x + 1, y - 4, 3, 5 + Math.min(0, a)); poli(roupa, x - 6, y - 3, x - 4, y - 13, x + 4, y - 13, x + 6, y - 3); ret(faixa, x - 5, y - 8, 10, 2);
    ret(pele, x - 8, y - 11 + a * .5, 3, 4); if (oi) { ret(roupa, x + 5, y - 13 + Math.sin(passo * .5) * 2, 3, 3); ret(pele, x + 6, y - 16 + Math.sin(passo * .5) * 2, 3, 3); } else ret(pele, x + 5, y - 11 - a * .5, 3, 4);
    if (tipo === "urso") [-6, 6].forEach((o) => { bola(pele, x + o, y - 26, 3.4, 3.4); bola(faixa, x + o, y - 26, 1.6, 1.6); }); if (tipo === "gato") [-6, 6].forEach((o) => { poli(pele, x + o - 4, y - 23, x + o, y - 31, x + o + 4, y - 23); poli(faixa, x + o - 2, y - 24, x + o, y - 28, x + o + 2, y - 24); });
    bola(pele, x, y - 19, 9, 8); if (tipo === "gente") { bola(detalhe, x, y - 24, 9, 5); poli(detalhe, x - 9, y - 24, x - 8, y - 17, x - 6, y - 21, x + 5 * dir, y - 21, x + 9, y - 24); } else bola("#fff6e4", x + dir, y - 16, 4.4, 3.2);
    [-3, 3].forEach((o) => { ret("#33251d", x + o + dir - 1, y - 20, 2, 3); ret("#ffffff", x + o + dir - 1, y - 20, 1, 1); }); ret("#ff9d8c", x - 6 + dir, y - 16, 2, 1); ret("#ff9d8c", x + 5 + dir, y - 16, 2, 1); ret("#33251d", x + dir - 1, y - 16, 2, 1);
  };
  const flor = (x, y, c) => { ret("#3f8a3f", x, y, 1, 4); ret(c, x - 1, y - 2, 3, 2); ret("#ffffff88", x - 1, y - 2, 1, 1); };
  const VERDE = ["#5fb950", "#8bd66e", "#3d8f42"], ROSA = ["#ff9fc4", "#ffd0e2", "#dd6f9e"];
  return (t, { controle, personagem, placar }) => {
    faixas(p, ["#69c4f0", "#86d1f3", "#a6def5", "#c6eaf6", "#e4f5f4"], 0, 62); bola("#fff6c8", 30, 16, 12, 12); bola("#ffe883", 30, 16, 8.5, 8.5); nuvem(ciclo(t * 2.2 + 90, 310) - 35, 18, .9); nuvem(ciclo(t * 1.5 + 210, 310) - 35, 30, .7); nuvem(ciclo(t * 3 + 20, 310) - 35, 42, .5);
    // Balão com um presente
    const bx = ciclo(t * 7 + 120, 290) - 25, by = 28 + Math.sin(t * .9) * 4; g.strokeStyle = "#ffffff"; g.lineWidth = 1; g.beginPath(); g.moveTo(bx, by + 8); g.lineTo(bx, by + 20); g.stroke(); bola("#c8342a", bx, by, 7, 8.4); bola("#f0564a", bx - 1, by - 1, 5.6, 6.6); bola("#ffb0a4", bx - 3, by - 4, 1.8, 2.2); ret("#f3c84a", bx - 5, by + 20, 10, 8); ret("#c8342a", bx - 1, by + 20, 2, 8); ret("#c8342a", bx - 5, by + 23, 10, 1);
    // Mar ao fundo, morros e gramado
    ret("#45b6d6", 0, 58, L, 12); for (let i = 0; i < 9; i++) ret("#c9f1f7", ciclo(i * 31 + t * 3, 250) - 8, 60 + (i % 3) * 3, 9, 1); bola("#8fd07a", 40, 78, 66, 17); bola("#7cc56b", 186, 80, 84, 20); bola("#a6de8c", 176, 76, 58, 10); [[64, 64], [76, 66], [226, 66]].forEach(([x, y]) => { ret("#7d5033", x - 1, y, 2, 5); bola("#5fae58", x, y - 3, 6, 5); });
    ret("#7ecb62", 0, 72, L, 63); for (let i = 0; i < 80; i++) { const x = sorte(i) * L, y = 76 + sorte(i + 100) * 38; poli(i % 2 ? "#8fd873" : "#6cba54", x, y, x + 3, y, x + 1.5, y - 3); }
    poli("#e3c48f", 96, 135, 104, 112, 92, 98, 92, 88, 104, 88, 106, 97, 124, 112, 120, 135); poli("#efd6a8", 100, 135, 108, 112, 95, 98, 95, 88, 101, 88, 103, 98, 118, 112, 114, 135); poli("#e3c48f", 104, 107, 150, 101, 190, 103, 190, 98, 150, 95, 104, 99); poli("#efd6a8", 106, 105, 150, 99, 189, 101, 189, 99, 150, 97, 106, 101);
    casa(76, 88, 40, "#fff0d4", "#e6cfa6", "#e0663a", "#f58d5c", "#4fa06a", t); casa(166, 98, 44, "#dff0f2", "#b9d5dc", "#3f7fc0", "#6aa9e2", "#e0883a", t + 1.7);
    // Barraca de acampar
    bola("#57a04e", 141, 97, 18, 3); poli("#3f8f5a", 123, 97, 139, 72, 157, 97); poli("#5fb676", 123, 97, 139, 72, 144, 97); poli("#f6e7b8", 131, 97, 139, 80, 146, 97); poli("#5a4632", 135, 97, 139, 85, 143, 97); ret("#7d5033", 138, 67, 1, 6); poli("#f3c84a", 139, 67, 147, 69, 139, 72);
    arvore(20, 98, ROSA, null, t); arvore(52, 92, VERDE, "#ff9a3a", t); arvore(226, 92, ROSA, null, t + 1); arvore(150, 84, VERDE, null, t + 2);
    // Cerca, poste e flores
    for (let i = 0; i < 6; i++) { ret("#fffaf0", 2 + i * 7, 103, 3, 8); poli("#fffaf0", 2 + i * 7, 103, 3.5 + i * 7, 101, 5 + i * 7, 103); } ret("#fffaf0", 0, 105, 41, 2); ret("#e4d9c2", 0, 107, 41, 1); ret("#4a4f5a", 160, 86, 2, 26); bola("#ffe9a0", 161, 84, 4, 4); ret("#4a4f5a", 157, 79, 8, 2); ret("#4a4f5a", 158, 111, 6, 2);
    ["#f0564a", "#ffd23f", "#ffffff", "#b07ae0", "#ff8fc0"].forEach((c, i) => { flor(48 + i * 7, 106 + (i % 2) * 3, c); flor(196 + i * 8, 111 + (i % 2) * 3, c); flor(130 + i * 6, 119 + (i % 2) * 2, c); }); if (sorte(3)) for (let i = 0; i < 16; i++) ret("#ffc4da", ciclo(sorte(i) * L - t * (5 + i % 4), L), ciclo(sorte(i + 40) * 90 + t * (6 + i % 3 * 2), 96) + 18, 2, 1);
    // Praia
    poli("#efd9a4", 0, 126, 60, 121, 150, 124, 240, 120, 240, 135, 0, 135); const o = Math.sin(t * .9) * 2; poli("#ffffff", 0, 130 + o, 60, 126 + o, 150, 129 + o, 240, 125 + o, 240, 135, 0, 135); poli("#4cc0d8", 0, 132 + o, 60, 128 + o, 150, 131 + o, 240, 127 + o, 240, 135, 0, 135); bola("#ffb3a0", 84, 124, 2, 1.4); poli("#fff6e4", 170, 123, 174, 119, 176, 124);
    if (!personagem) return;
    morador(186, 116, "urso", ["#b98250", "#6b4530", "#3f7fc0", "#f3e2c0"], -1, t * 1.6, true); morador(66, 118, "gato", ["#9aa4b8", "#565e70", "#f3b63f", "#ffd0c4"], 1, t * 1.3 + 2, Math.sin(t * .6) > 0);
    // A borboleta foge e o personagem corre atrás com a rede
    const f = controle ? ciclo(t, 9) / 9 : .3, vai = f < .5, x = vai ? mais(92, 168, suave(f * 2)) : mais(168, 92, suave(f * 2 - 1)), dir = vai ? 1 : -1, corre = controle ? t * 13 : 0, ax = x + dir * (24 + Math.sin(t * 2.3) * 5), ay = 92 + Math.sin(t * 3.4) * 6, b = 2 + Math.abs(Math.sin(t * 14)) * 4;
    poli("#ffffff", ax, ay, ax - b, ay - 5, ax - b - 1, ay + 2); poli("#ffffff", ax, ay, ax + b, ay - 5, ax + b + 1, ay + 2); poli("#f3a03a", ax, ay, ax - b + 1, ay - 3, ax - b, ay + 1); poli("#f3a03a", ax, ay, ax + b - 1, ay - 3, ax + b, ay + 1); ret("#33251d", ax, ay - 2, 1, 4);
    const y = 117 - Math.abs(Math.sin(corre * .5)) * 2; g.strokeStyle = "#a5714a"; g.lineWidth = 2; g.beginPath(); g.moveTo(x + dir * 6, y - 9); g.lineTo(x + dir * 15, y - 25); g.stroke(); g.globalAlpha = .8; poli("#e9f7ff", x + dir * 11, y - 30, x + dir * 21, y - 25, x + dir * 22, y - 15, x + dir * 17, y - 21); g.globalAlpha = 1; g.strokeStyle = "#f0564a"; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x + dir * 16, y - 28, 6, 3.4, dir * .5, 0, 7); g.stroke();
    morador(x, y, "gente", ["#f5cfa4", "#6b4230", "#e0564a", "#fff6e4"], dir, corre, false);
    if (!placar) return;
    bola("#ffffffe6", 27, 119, 24, 11); bola("#ffffffe6", 40, 121, 20, 9); p.escrever("10:24", 9, 113, "#5a4632", 2); p.escrever("SAB 12 JUN", 11, 124, "#a5714a"); bola("#8a5a2a", 198, 13, 7, 6); poli("#8a5a2a", 194, 8, 198, 4, 202, 8); bola("#e8b04a", 198, 13, 5.4, 4.6); ret("#8a5a2a", 195, 7, 7, 1); contorno("12500", 210, 10, "#fff6d8");
  };
}
// Campo dourado embaixo da árvore gigante: o cavaleiro atravessa a relva a caminho do castelo.
function arvoredourada(p) {
  const { g, ret, poli, bola, contorno } = p;
  const galho = (cor, w, x1, y1, x2, y2, x3, y3) => { g.strokeStyle = cor; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(x2, y2, x3, y3); g.stroke(); };
  const folhas = Array.from({ length: 96 }, (_, i) => { const a = sorte(i) * 6.283, r = Math.sqrt(sorte(i + 200)); return [120 + Math.cos(a) * r * 66, 24 + Math.sin(a) * r * 25 + Math.abs(Math.cos(a)) * r * 9, 5 + sorte(i + 400) * 7]; });
  const torre = (x, y, w, h, c1, c2, ponta) => { ret(c1, x, y - h, w, h); ret(c2, x, y - h, Math.max(1, w * .3), h); if (ponta) { poli(c1, x - 1.5, y - h, x + w / 2, y - h - ponta, x + w + 1.5, y - h); poli(c2, x - 1.5, y - h, x + w / 2, y - h - ponta, x + w * .4, y - h); } else for (let i = 0; i < w; i += 3) ret(c1, x + i, y - h - 2, 2, 2); };
  const dragao = (x, y, t) => { const a = Math.sin(t * 3.4) * 6, c = "#3b3320", asa = (d, f) => poli(c, x - 2 + d, y, x - 6 + d, y - 11 - a * f, x - 12 + d, y - 17 - a * f, x - 13 + d, y - 9 - a * f * .8, x - 18 + d, y - 11 - a * f * .8, x - 15 + d, y - 4 - a * f * .5, x - 19 + d, y - 3 - a * f * .4, x - 8 + d, y + 1); asa(9, .8); asa(0, 1); poli(c, x - 12, y + 1, x - 4, y - 3, x + 7, y - 3, x + 14, y - 9, x + 17, y - 12, x + 18, y - 9, x + 25, y - 7, x + 24, y - 5, x + 17, y - 5, x + 9, y + 2, x - 3, y + 3); poli(c, x - 10, y + 1, x - 22, y + 4, x - 30, y, x - 34, y + 1, x - 31, y + 4, x - 22, y + 7, x - 8, y + 3); };
  const perna = (cor, w, x, y, a, b) => { g.strokeStyle = cor; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + a, y + 8); g.lineTo(x + a + b, y + 16); g.stroke(); ret("#1c130d", x + a + b - 2, y + 15, 5, 2); };
  const cavaleiro = (x, y, t, anda) => {
    const v = t * 7, s = (f) => (anda ? Math.sin(v + f) : 0), sobe = anda ? Math.abs(Math.sin(v)) * 1.6 : Math.sin(t * 1.6) * .4; y -= sobe;
    // Cavalo com manta e armadura
    perna("#2c1c13", 4, x - 13, y - 16, s(2.2) * 5 - 1, -s(2.6) * 4 - 1); perna("#2c1c13", 4, x + 13, y - 16, s(.6) * 5 + 1, -s(1) * 4);
    galho("#1c130d", 5, x - 19, y - 24, x - 29, y - 22 + s(0) * 2, x - 29 - s(1) * 2, y - 8); galho("#3a2416", 3, x - 19, y - 24, x - 28, y - 22 + s(0) * 2, x - 28 - s(1) * 2, y - 10);
    poli("#1c130d", x - 21, y - 14, x - 22, y - 26, x - 13, y - 31, x + 11, y - 30, x + 20, y - 38, x + 27, y - 46, x + 36, y - 43, x + 42, y - 34, x + 38, y - 30, x + 30, y - 33, x + 23, y - 22, x + 19, y - 13, x + 4, y - 11, x - 12, y - 11);
    poli("#5e3d27", x - 19, y - 15, x - 20, y - 25, x - 12, y - 29, x + 12, y - 28, x + 21, y - 36, x + 28, y - 44, x + 35, y - 41, x + 40, y - 34, x + 37, y - 32, x + 29, y - 35, x + 21, y - 23, x + 17, y - 15, x + 4, y - 13, x - 12, y - 13); poli("#7d5536", x - 18, y - 24, x - 11, y - 28, x + 12, y - 27, x + 22, y - 36, x + 27, y - 42, x + 24, y - 32, x + 14, y - 23, x - 6, y - 23);
    galho("#1c130d", 4, x + 26, y - 45, x + 16, y - 38, x + 13, y - 28); poli("#c9ced4", x + 29, y - 43, x + 35, y - 41, x + 39, y - 35, x + 35, y - 35, x + 29, y - 39); ret("#141014", x + 31, y - 40, 2, 2); poli("#e8b84a", x + 28, y - 45, x + 30, y - 54, x + 32, y - 44); ret("#e8b84a", x + 22, y - 30, 3, 8);
    perna("#4a2f1e", 4.4, x - 15, y - 16, s(5.2) * 5 - 1, -s(5.6) * 4 - 1); perna("#4a2f1e", 4.4, x + 15, y - 16, s(3.7) * 5 + 1, -s(4.1) * 4);
    poli("#16304f", x - 17, y - 28, x + 8, y - 28, x + 9, y - 13, x - 18, y - 12); poli("#2f629c", x - 16, y - 27, x + 7, y - 27, x + 8, y - 15, x - 17, y - 14); ret("#e8b84a", x - 17, y - 15, 25, 2); bola("#e8b84a", x - 5, y - 21, 2.6, 2.6); bola("#2f629c", x - 5, y - 21, 1.3, 1.3);
    // Cavaleiro: capa, armadura, elmo com pluma e a espada erguida
    const c = Math.sin(t * 2.6) * 2.4; poli("#4f1720", x - 4, y - 47, x - 12, y - 42, x - 24 - (anda ? 9 : 1), y - 27 + c, x - 19 - (anda ? 9 : 1), y - 20 + c, x - 7, y - 25, x + 1, y - 34); poli("#a8323a", x - 4, y - 46, x - 11, y - 41, x - 22 - (anda ? 9 : 1), y - 28 + c, x - 8, y - 28, x, y - 36);
    poli("#23262c", x - 8, y - 27, x - 8, y - 43, x - 3, y - 48, x + 5, y - 47, x + 8, y - 41, x + 6, y - 27); poli("#aeb6c0", x - 6, y - 28, x - 6, y - 42, x - 2, y - 46, x + 4, y - 45, x + 6, y - 40, x + 4, y - 28); poli("#e2e7ec", x + 1, y - 44, x + 4, y - 44, x + 6, y - 40, x + 4, y - 33, x + 1, y - 34); ret("#e8b84a", x - 6, y - 31, 11, 2);
    galho("#23262c", 6.4, x + 1, y - 28, x + 10, y - 26, x + 9, y - 14); galho("#97a0ab", 4.2, x + 1, y - 28, x + 10, y - 26, x + 9, y - 14); ret("#23262c", x + 7, y - 14, 7, 3);
    bola("#23262c", x + 1, y - 52, 6.6, 7.2); bola("#b9c1ca", x + 1, y - 52, 5.2, 5.8); poli("#e2e7ec", x + 2, y - 57, x + 6, y - 53, x + 5, y - 47, x + 2, y - 47); ret("#15151a", x + 1, y - 54, 6, 2); galho("#4f1720", 5, x, y - 58, x - 7, y - 64, x - 14, y - 56 + c * .6); galho("#d8434a", 3, x, y - 58, x - 7, y - 63, x - 13, y - 56 + c * .6);
    const e = anda ? .5 : .16 + Math.sin(t * 1.2) * .05; g.save(); g.translate(x + 5, y - 40); galho("#23262c", 6, 0, 0, 5, 3, 11, -1); galho("#97a0ab", 4, 0, 0, 5, 3, 11, -1); g.translate(11, -1); g.rotate(e); poli("#23262c", -2.6, 2, -2.6, -28, 0, -34, 2.6, -28, 2.6, 2); poli("#f4f0dc", -1.4, 0, -1.4, -27, 0, -31, 0, 0); poli("#c5b98c", 0, 0, 0, -31, 1.4, -27, 1.4, 0); ret("#e8b84a", -5, -1, 10, 2.4); ret("#6b4526", -1.2, 1, 2.4, 6); bola("#e8b84a", 0, 7.6, 1.8, 1.8); g.restore();
  };
  return (t, { controle, personagem, placar }) => {
    faixas(p, ["#23443f", "#33594a", "#4f7052", "#7a8850", "#ab9a4c", "#d3ac4e", "#eec565"], 0, 96);
    [[92, .08], [70, .1], [50, .13], [32, .16]].forEach(([r, a]) => { g.globalAlpha = a + Math.sin(t * .9) * .012; bola("#fff0b0", 120, 34, r * 1.2, r); }); g.globalAlpha = 1;
    for (let i = 0; i < 6; i++) { const x = ciclo(i * 57 + t * 1.6, 330) - 50, y = 12 + (i * 23) % 44; g.globalAlpha = .34; bola("#f7dd94", x, y, 26, 3.4); bola("#f7dd94", x + 12, y - 2.4, 15, 3); g.globalAlpha = 1; } dragao(ciclo(t * 9 + 40, 330) - 40, 34 + Math.sin(t * .8) * 5, t);
    // Árvore: tronco de luz, galhos e a copa em camadas
    poli("#a87423", 109, 96, 114, 78, 115, 40, 125, 40, 127, 78, 134, 96); poli("#ffe9a0", 114, 94, 117.5, 76, 118, 34, 123, 34, 123.5, 76, 128, 94); [[116, 58, 102, 48, 84, 40], [124, 56, 138, 47, 158, 38], [118, 48, 110, 34, 96, 22], [122, 46, 132, 32, 148, 20], [120, 40, 119, 24, 122, 8]].forEach((d) => { galho("#a87423", 5, ...d); galho("#ffe9a0", 2.4, ...d); });
    folhas.forEach(([x, y, r], i) => { if (i < 34) bola("#9c6a1f", x, y + 3, r * 1.15, r * .9); }); folhas.forEach(([x, y, r], i) => { if (i % 2) bola(i % 3 ? "#cf942c" : "#e2ab3c", x, y, r, r * .8); }); folhas.forEach(([x, y, r], i) => { if (i % 3 === 0) bola("#f7cf62", x - 1, y - 2, r * .72, r * .56); }); folhas.forEach(([x, y, r], i) => { if (i % 4 === 1) { bola("#fff0b4", x - 1.5, y - 3, r * .36, r * .28); } if (Math.sin(t * 2 + i * 1.7) > .86) ret("#ffffff", x, y - 3, 1, 1); });
    // Montanhas e o castelo no alto
    poli("#7d8a52", 0, 98, 0, 78, 26, 70, 60, 80, 96, 74, 140, 86, 190, 76, 240, 84, 240, 98); poli("#4a5a3c", 176, 100, 184, 80, 194, 72, 232, 68, 240, 70, 240, 100); poli("#5f6f45", 176, 100, 184, 80, 194, 72, 200, 72, 192, 86, 190, 100);
    [[194, 74, 9, 16, 9], [226, 72, 11, 23, 11], [203, 73, 22, 13, 0], [207, 62, 8, 17, 10], [216, 62, 7, 12, 8]].forEach(([x, y, w, h, q]) => torre(x, y, w, h, "#3a4748", "#6d7a6c", q)); [[197, 64], [210, 52], [218, 56], [230, 58], [231, 65], [212, 67]].forEach(([x, y], i) => ret(Math.sin(t * 1.4 + i * 2) > -.8 ? "#ffd873" : "#c98f2a", x, y, 2, 3)); ret("#22292a", 212, 70, 4, 5);
    // Relva em camadas, com ruínas e brilho no chão
    faixas(p, ["#8f9a45", "#7b8b3f", "#647a38", "#4e6830", "#3a5428"], 92, 44); for (let i = 0; i < 46; i++) ret(i % 3 ? "#a9ad50" : "#c9bd5c", ciclo(sorte(i + 30) * 250 - (controle ? t * 14 : 0), 250) - 5, 95 + sorte(i + 60) * 34, 3 + sorte(i) * 5, 1);
    const anda = controle, r = anda ? t * 14 : 0; [[30, 101, 13], [47, 103, 8], [128, 100, 10], [205, 104, 15]].forEach(([x, y, h], i) => { x = ciclo(x - r * .8, 280) - 20; ret("#56553d", x, y - h, 7, h); ret("#8d8a63", x, y - h, 2, h); poli("#8d8a63", x, y - h, x + 3, y - h - 3 - i % 2 * 2, x + 7, y - h); });
    const gx = ciclo(196 - r, 300) - 30; g.globalAlpha = .3 + Math.sin(t * 2) * .06; bola("#ffe9a0", gx, 116, 17, 5); g.globalAlpha = 1; for (let i = 0; i < 7; i++) { const u = ciclo(t * .5 + i * .37, 1); galho("#ffeeb0", 1.4 - u, gx, 116, gx + Math.sin(i * 2.1 + t) * 8, 110 - u * 8, gx + Math.sin(i * 1.7 + t * .8) * 10, 107 - u * 17); } bola("#ffffff", gx, 115, 2, 1.6);
    if (personagem) { g.globalAlpha = .34; bola("#16210f", 156, 127, 29, 3.6); g.globalAlpha = 1; cavaleiro(152, 127, t, anda); }
    for (let i = 0; i < 40; i++) { const x = ciclo(i * 6.3 - r * 1.5, 252) - 6, h = 5 + sorte(i + 11) * 8, v = Math.sin(t * 1.8 + i * .8) * 2; poli(i % 3 ? "#2c4420" : "#42602a", x - 2, 136, x + v, 135 - h, x + 2.6, 136); }
    for (let i = 0; i < 24; i++) { const x = ciclo(sorte(i + 5) * L - t * (7 + i % 5 * 2) + Math.sin(t + i) * 8, L), y = ciclo(sorte(i + 90) * A + t * (6 + i % 4 * 2), A); ret(i % 3 ? "#ffe28a" : "#fff6d0", x, y, i % 4 ? 1 : 2, i % 4 ? 1 : 2); }
    if (!placar) return;
    [["#c8342a", "#f07a5a", 50, 5], ["#2f6fc0", "#7ab6f0", 32, 11], ["#3f9a4a", "#8fdc84", 38 + (anda ? Math.sin(t * 2) * 5 : 0), 17]].forEach(([a, b, w, y], i) => { ret("#14110acc", 6, y, [54, 36, 48][i], 5); ret(a, 7, y + 1, w, 3); ret(b, 7, y + 1, w, 1); ret("#e8b84a", 6 + [54, 36, 48][i], y, 2, 5); });
    ret("#14110a99", 192, 121, 44, 11); bola("#e8b84a", 198, 126.5, 2.6, 2.6); bola("#fff0b4", 197.4, 126, 1, 1); contorno(numero(12480, 5), 204, 123, "#fff0c8");
  };
}

// Estrada mexicana no pôr do sol: o supercarro corre entre cactos, com o vulcão ao fundo.
function estrada(p) {
  const { g, ret, poli, bola, contorno } = p, H = 62;
  const cacto = (x, y, s) => { const w = 7 * s, h = 40 * s, c = "#1f6a4a", l = "#3f9a62", e = "#134a38", r = (a, b, u, v) => { ret(e, a - s, b - s, u + 2 * s, v + s); ret(c, a, b, u, v); ret(l, a, b, u * .34, v); }; r(x - w / 2, y - h, w, h); r(x - w * 2, y - h * .72, w * .8, h * .32); r(x - w * 2, y - h * .46, w * 1.6, w * .8); r(x + w * 1.2, y - h * .86, w * .8, h * .4); r(x + w * .4, y - h * .52, w * 1.6, w * .8); if (s > .5) { bola("#ff7ab0", x, y - h, 3 * s, 2 * s); bola("#ff7ab0", x + w * 1.6, y - h * .86, 2 * s, 1.6 * s); } };
  const agave = (x, y, s) => { [-1.2, -.7, -.25, .25, .7, 1.2].forEach((a, i) => poli(i % 2 ? "#4f9a86" : "#2f7a6e", x - 3 * s, y, x + Math.sin(a) * 19 * s, y - Math.cos(a) * 18 * s, x + 3 * s, y)); };
  const placa = (x, y, s) => { ret("#5a4436", x - s, y - 26 * s, 2 * s, 26 * s); poli("#2a1a3a", x - 13 * s, y - 38 * s, x + 13 * s, y - 38 * s, x + 13 * s, y - 20 * s, x - 13 * s, y - 20 * s); poli("#ffd23f", x - 12 * s, y - 37 * s, x + 12 * s, y - 37 * s, x + 12 * s, y - 21 * s, x - 12 * s, y - 21 * s); [-6, 2].forEach((d) => poli("#2a1a3a", x + d * s, y - 34 * s, x + (d + 5) * s, y - 29 * s, x + d * s, y - 24 * s, x + (d + 2.6) * s, y - 29 * s)); };
  const balao = (x, y, r, c1, c2) => { bola("#2a1a3a", x, y, r + 1, r * 1.1 + 1); bola(c1, x, y, r, r * 1.1); bola(c2, x, y, r * .62, r * 1.1); bola(c1, x, y, r * .24, r * 1.1); poli(c1, x - r * .6, y + r * .8, x + r * .6, y + r * .8, x + r * .2, y + r * 1.5, x - r * .2, y + r * 1.5); ret("#5a3426", x - r * .22, y + r * 1.75, r * .5, r * .4); };
  const carro = (x, y, t, anda) => {
    const v = anda ? Math.sin(t * 31) * .5 : 0; y += v; g.globalAlpha = .4; bola("#180c1c", x, y + 12, 37, 4); g.globalAlpha = 1;
    [-1, 1].forEach((l) => { ret("#121016", x + l * 25 - 6, y - 4, 12, 16); ret("#35323c", x + l * 25 - 6 + (l < 0 ? 0 : 9), y - 2, 3, 12); });
    poli("#16101e", x - 34, y + 4, x - 33, y - 7, x - 25, y - 11, x - 15, y - 22, x + 15, y - 22, x + 25, y - 11, x + 33, y - 7, x + 34, y + 4, x + 29, y + 9, x - 29, y + 9);
    poli("#0fa3b5", x - 32, y + 3, x - 31, y - 6, x - 24, y - 10, x + 24, y - 10, x + 31, y - 6, x + 32, y + 3); poli("#3fd4e0", x - 31, y - 5, x - 24, y - 10, x + 24, y - 10, x + 31, y - 5, x + 24, y - 7, x - 24, y - 7); poli("#0fa3b5", x - 22, y - 10, x - 14, y - 20, x + 14, y - 20, x + 22, y - 10); poli("#1c2438", x - 17, y - 11, x - 11.5, y - 18.5, x + 11.5, y - 18.5, x + 17, y - 11); poli("#6b88a8", x - 14, y - 12, x - 10, y - 17.5, x - 3, y - 17.5, x - 7, y - 12);
    ret("#ff4f9a", x - 5, y - 22, 3, 12); ret("#ff4f9a", x + 2, y - 22, 3, 12); poli("#ff4f9a", x - 6, y - 10, x - 2, y - 10, x - 2, y - 1, x - 6, y - 1); poli("#ff4f9a", x + 2, y - 10, x + 6, y - 10, x + 6, y - 1, x + 2, y - 1);
    // Asa, lanternas, escapes e a parte de baixo
    [-17, 14].forEach((d) => ret("#16101e", x + d, y - 17, 3, 7)); poli("#16101e", x - 34, y - 21, x + 34, y - 21, x + 35, y - 15, x - 35, y - 15); poli("#0b7f90", x - 33, y - 20, x + 33, y - 20, x + 33, y - 17, x - 33, y - 17); ret("#3fd4e0", x - 33, y - 20, 66, 1);
    ret("#3a0c1c", x - 30, y - 4, 60, 4); ret(anda ? "#ff3a4a" : "#ff8a7a", x - 30, y - 3, 19, 2); ret(anda ? "#ff3a4a" : "#ff8a7a", x + 11, y - 3, 19, 2); ret("#ffd0c8", x - 29, y - 3, 6, 1); ret("#ffd0c8", x + 23, y - 3, 6, 1); poli("#221c2c", x - 30, y + 3, x + 30, y + 3, x + 26, y + 9, x - 26, y + 9); [-19, -11, -3, 5, 13].forEach((d) => ret("#4a4258", x + d + 1, y + 4, 2, 5));
    [-6, 6].forEach((d) => { bola("#8d8aa0", x + d, y + 4, 3.4, 2.8); bola("#120c16", x + d, y + 4, 2.2, 1.8); if (anda && Math.sin(t * 27 + d) > .3) { bola("#ff9a2e", x + d, y + 5, 2.6, 2.2); bola("#6fd8ff", x + d, y + 5, 1.3, 1.1); } });
  };
  return (t, { controle, personagem, placar }) => {
    const anda = controle, v = anda ? 5.2 : 0, pos = t * v, curva = Math.sin(t * .32) * (anda ? 1 : .25), beira = (d) => [120 + curva * 92 * (1 - d) ** 2.2 - curva * 14 * d + 30 * d, 5 + d * 112];
    faixas(p, ["#40297a", "#6a3590", "#9d4494", "#cf5587", "#ee7472", "#fb9a5e", "#ffc064", "#ffdc8c"], 0, H + 2); bola("#ffe9a8", 158 - curva * 16, 46, 21, 21); bola("#fff7da", 158 - curva * 16, 46, 16, 16); [40, 46, 51, 55, 59].forEach((y, i) => ret(["#fb9a5e", "#fb9a5e", "#ffc064", "#ffc064", "#ffdc8c"][i], 130 - curva * 16, y, 56, 1 + i * .5));
    for (let i = 0; i < 6; i++) { const x = ciclo(i * 53 + t * 1.4 - curva * 14, 320) - 40, y = 10 + (i * 19) % 27; bola(i % 2 ? "#ff9a8a" : "#e86a92", x, y, 23, 2.6); bola(i % 2 ? "#ffc09a" : "#ff8fa0", x + 7, y - 2, 13, 2); }
    // Vulcão com fumaça, serra e o povoado
    const f = -curva * 26; for (let i = 0; i < 5; i++) { g.globalAlpha = .7 - i * .12; bola("#8a4f8f", 62 + f + i * 6 + Math.sin(t * .5 + i) * 2, 19 - i * 4.6, 5 + i * 2.6, 3.4 + i * 1.4); } g.globalAlpha = 1;
    poli("#4f2c6a", f - 6, 64, 30 + f, 44, 54 + f, 22, 58 + f, 24, 62 + f, 21, 68 + f, 24, 98 + f, 48, 132 + f, 64); poli("#fff0e6", 54 + f, 22, 58 + f, 24, 62 + f, 21, 68 + f, 24, 79 + f, 33, 73 + f, 34, 70 + f, 31, 65 + f, 37, 60 + f, 32, 54 + f, 36, 50 + f, 31, 44 + f, 33); poli("#6b3f86", 30 + f, 44, 46 + f, 30, 50 + f, 40, 40 + f, 54, 16 + f, 64, -6 + f, 64);
    poli("#7a3f7a", f * 1.3 - 40, 66, f * 1.3 - 10, 54, 28 + f * 1.3, 60, 72 + f * 1.3, 53, 116 + f * 1.3, 60, 160 + f * 1.3, 55, 206 + f * 1.3, 60, 246 + f * 1.3, 53, 290 + f * 1.3, 66);
    const q = 196 + f * 1.5; [[-22, 9, 12, "#e8566a"], [-10, 8, 9, "#3fb8b0"], [22, 10, 11, "#f3b63f"], [33, 9, 9, "#5f7ad8"], [43, 9, 12, "#ef7fa8"]].forEach(([d, w, h, c]) => { ret(c, q + d, 65 - h, w, h); ret("#fff0d8", q + d, 65 - h, w, 1); ret("#3a2048", q + d + w * .4, 61, 2, 4); }); bola("#2f9aa8", q + 10, 49, 5.4, 6.4); bola("#6fd0d0", q + 8.6, 47, 2, 3); ret("#2f9aa8", q + 9.5, 40, 1, 4); ret("#fff0d8", q, 50, 20, 15); [0, 14].forEach((d) => { ret("#fff0d8", q + d, 41, 6, 12); poli("#e8566a", q + d - 1, 41, q + d + 3, 35, q + d + 7, 41); ret("#f3b63f", q + d + 2, 44, 2, 4); }); poli("#6b3426", q + 8, 65, q + 8, 60, q + 10, 58, q + 12, 60, q + 12, 65); ret("#f3c9a8", q, 55, 20, 1); ret("#6b3426", q + 9, 52, 2, 2);
    balao(28 - curva * 10 + Math.sin(t * .3) * 4, 34 + Math.sin(t * .7) * 2, 9, "#ff4f9a", "#ffd23f"); balao(214 - curva * 10 - t * .3 % 9, 22 + Math.sin(t * .6 + 2) * 2, 7, "#2fc4c4", "#fff0d8"); balao(104 - curva * 10, 15 + Math.sin(t * .5 + 4) * 2, 5, "#ff8a3f", "#e8445a");
    // Chão e estrada, linha por linha
    asfalto(p, H, pos, beira, { chao: ["#d98f4e", "#cd8145"], detalhe: "#e8a862", beirada: ["#fff0e0", "#e8445a"], pista: ["#55496a", "#4d4262"], meio: "#ffd23f" });
    const itens = Array.from({ length: 12 }, (_, i) => [ciclo(i * .92 - pos * .385, 11) + .72, i]).sort((a, b) => b[0] - a[0]); itens.forEach(([z, i]) => { const d = 1 / z; if (d > 1.35) return; const [c, w] = beira(d), l = i % 2 ? 1 : -1, x = c + l * (w + (18 + (i * 7) % 5 * 9) * d + 4), y = H + d * (A - H), s = d * 1.5; if (x < -40 || x > 280) return; [cacto, agave, cacto, agave, placa, agave][(i * 5) % 6](x, y, s); });
    const cx = 150 + (anda ? Math.sin(t * .32 + .5) * -9 : 0); if (personagem) carro(cx, 116, t, anda); if (anda) for (let i = 0; i < 9; i++) { const u = ciclo(t * 1.9 + i * .31, 1); g.globalAlpha = (1 - u) * .5; bola("#f3c48a", cx + (i % 2 ? 1 : -1) * (30 + u * 26), 127 - u * 9, 3 + u * 7, 2 + u * 4); } g.globalAlpha = 1;
    if (!placar) return;
    const km = anda ? 246 + Math.floor(Math.sin(t * .9) * 9) : 0; contorno(String(km), 205, 112, "#ffffff", 2); contorno("KM/H", 208, 125, "#ffd98a"); g.lineWidth = 3; g.strokeStyle = "#14101acc"; g.beginPath(); g.arc(216, 116, 19, 2.5, 6.9); g.stroke(); g.strokeStyle = "#ff4f9a"; g.lineWidth = 2; g.beginPath(); g.arc(216, 116, 19, 2.5, 2.5 + 4.4 * km / 300); g.stroke();
    contorno("3/12", 8, 7, "#ffffff", 2); bola("#14101acc", 24, 113, 17, 17); g.strokeStyle = "#ffffffcc"; g.lineWidth = 2; g.beginPath(); g.moveTo(16, 126); g.bezierCurveTo(12, 112, 34, 116, 28, 100); g.stroke(); poli("#ff4f9a", 21, 118, 24, 110, 27, 118, 24, 116);
  };
}

// Corrida de kart em um dia de sol, com arco-íris, roda-gigante e caixas de item.
function kart(p) {
  const { g, ret, poli, bola, contorno } = p, H = 56, IRIS = ["#ff5a5f", "#ff9f43", "#ffe066", "#5fd068", "#4aa8ff", "#7a6cf0"];
  // Kart visto de trás. bicho: [pelo, orelha, forma da orelha]. s: tamanho.
  const correr = (x, y, s, cor, claro, bicho, t, vira = 0, fogo = false) => {
    g.save(); g.translate(x, y); g.scale(s, s); g.rotate(vira * .05); g.globalAlpha = .3; bola("#1b2a3a", 0, 9, 27, 3.6); g.globalAlpha = 1; const [pelo, dentro, tipo] = bicho, b = Math.sin(t * 24 + x) * .4;
    if (fogo) [-9, 9].forEach((d) => { const f = 6 + Math.sin(t * 40 + d) * 2.4; poli("#ff8a2e", d - 4, 3, d + 4, 3, d + 1.6, 3 + f * 1.3, d - 1.6, 3 + f * 1.3); poli("#7ae8ff", d - 2.4, 3, d + 2.4, 3, d, 3 + f); });
    [-1, 1].forEach((l) => { bola("#15161c", l * 21, 1, 7, 9); bola("#3a3d49", l * 21 - l, 1, 4.4, 6); bola("#e9ebf0", l * 21 - l, 1, 2, 2.8); }); g.translate(0, b);
    // Piloto
    if (tipo === "ponta") [-1, 1].forEach((l) => { poli("#1d1420", l * 11, -27, l * 10, -41, l * 2, -31); poli(pelo, l * 10, -28, l * 9.2, -38, l * 3.4, -30.6); poli(dentro, l * 8.8, -29, l * 8.4, -35, l * 5, -30.6); });
    if (tipo === "redonda") [-1, 1].forEach((l) => { bola("#1d1420", l * 9, -33, 5, 5); bola(pelo, l * 9, -33, 4, 4); bola(dentro, l * 9, -33, 2, 2); }); if (tipo === "olho") [-1, 1].forEach((l) => { bola("#1d1420", l * 7, -34, 5, 5); bola(pelo, l * 7, -34, 4, 4); });
    poli("#1d1420", -12, -2, -13, -14, -8, -19, 8, -19, 13, -14, 12, -2); poli(cor, -10.6, -3, -11.4, -13, -7, -17, 7, -17, 11.4, -13, 10.6, -3); bola("#1d1420", 0, -26, 12, 10.6); bola(pelo, 0, -26, 10.8, 9.4); poli("#ffffff", -11, -27, -9.6, -33, -5, -36, 5, -36, 9.6, -33, 11, -27); poli(cor, -2, -36, 2, -36, 2.4, -27, -2.4, -27); ret("#1d1420", -11, -27.4, 22, 1.6); g.strokeStyle = "#1d1420"; g.lineWidth = 5; g.lineCap = "round"; [-1, 1].forEach((l) => { g.beginPath(); g.moveTo(l * 10, -12); g.lineTo(l * 14, -6); g.stroke(); });
    // Carroceria
    poli("#1d1420", -19, 7, -21, -2, -14, -9, 14, -9, 21, -2, 19, 7); poli(cor, -17.4, 5.6, -19, -2, -13, -7.6, 13, -7.6, 19, -2, 17.4, 5.6); poli(claro, -18, -2.4, -13, -7.6, 13, -7.6, 18, -2.4, 13, -4.4, -13, -4.4); ret("#1d1420", -8, -3, 16, 7); ret("#ffffff", -7, -2, 14, 5); [0, 1, 2, 3, 4, 5, 6].forEach((i) => ret("#1d1420", -7 + i * 2, -2 + (i % 2) * 2.5, 2, 2.5)); [-1, 1].forEach((l) => { bola("#1d1420", l * 11.4, 4, 3.4, 3.4); bola("#aeb3c0", l * 11.4, 4, 2.4, 2.4); bola("#1d1420", l * 11.4, 4, 1.2, 1.2); ret("#ff3a3a", l * 15 - 1.4, -3, 3, 2.4); }); g.restore();
  };
  const nuvem = (x, y, s) => { [[0, 0, 15], [-13, 4, 10], [14, 3, 11], [4, -7, 11]].forEach(([a, b, r]) => bola("#cfe9fa", x + a * s, y + (b + 2) * s, r * s, r * .8 * s)); [[0, 0, 15], [-13, 4, 10], [14, 3, 11], [4, -7, 11]].forEach(([a, b, r]) => bola("#ffffff", x + a * s, y + b * s, r * s, r * .76 * s)); };
  const caixaDeItem = (x, y, s, t, i) => { const v = Math.sin(t * 2.4 + i) * .24, w = 9 * s; g.save(); g.translate(x, y - Math.abs(Math.sin(t * 2 + i)) * 3 * s); g.rotate(v); g.globalAlpha = .88; poli("#ffffff", -w, -w, w, -w, w, w, -w, w); IRIS.forEach((c, j) => ret(c, -w + s + j * (2 * w - 2 * s) / 6, -w + s, (2 * w - 2 * s) / 6 + .4, 2 * w - 2 * s)); g.globalAlpha = 1; g.fillStyle = "#ffffff"; g.beginPath(); for (let j = 0; j < 10; j++) { const a = j * Math.PI / 5 - Math.PI / 2, r = (j % 2 ? 3 : 6.6) * s; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); g.restore(); };
  const arvore = (x, y, s) => { ret("#8a5a34", x - 2 * s, y - 9 * s, 4 * s, 9 * s); bola("#2c8a4a", x, y - 19 * s, 12 * s, 12 * s); bola("#4db462", x - 2 * s, y - 21 * s, 9.6 * s, 9 * s); bola("#8fdc7a", x - 4 * s, y - 24 * s, 3.6 * s, 3 * s); };
  const pneus = (x, y, s) => [0, 1, 2].forEach((i) => { ret("#1d1e26", x - 6 * s, y - (i + 1) * 4.6 * s, 12 * s, 4.4 * s); ret(i % 2 ? "#ffffff" : "#ff4a4f", x - 6 * s, y - (i + 1) * 4.6 * s + 1.4 * s, 12 * s, 1.6 * s); });
  const torcida = (x, y, s) => { ret("#e9ecf4", x - 22 * s, y - 20 * s, 44 * s, 20 * s); ret("#4a5bd0", x - 22 * s, y - 21 * s, 44 * s, 3 * s); for (let i = 0; i < 14; i++) bola(["#ff5a5f", "#ffd23f", "#4aa8ff", "#5fd068"][i % 4], x + (-19 + (i % 7) * 6.3) * s, y - (13 - Math.floor(i / 7) * 7) * s, 2.4 * s, 2.4 * s); };
  return (t, { controle, personagem, placar }) => {
    const anda = controle, pos = t * (anda ? 4.6 : 0), curva = Math.sin(t * .36 + 1) * (anda ? 1 : .3), beira = (d) => [120 - curva * 84 * (1 - d) ** 2.2 + curva * 12 * d + 26 * d, 7 + d * 118];
    faixas(p, ["#2f97ea", "#4fadf2", "#74c2f7", "#9bd5fa", "#c2e7fc", "#e4f6fd"], 0, H + 2);
    g.globalAlpha = .8; g.lineWidth = 2.6; IRIS.forEach((c, i) => { g.strokeStyle = c; g.beginPath(); g.arc(66 + curva * 10, 74, 66 - i * 2.6, Math.PI, 0); g.stroke(); }); g.globalAlpha = 1; nuvem(ciclo(30 + t * 2, 300) - 30, 20, .9); nuvem(ciclo(150 + t * 1.4, 300) - 30, 12, .7); nuvem(ciclo(236 + t * 2.4, 300) - 30, 30, .6);
    // Mar, morros listrados e a roda-gigante
    ret("#3f9fe0", 0, 48, L, 10); for (let i = 0; i < 12; i++) ret("#a8e0ff", ciclo(i * 23 + t * 3, 250) - 6, 50 + (i % 3) * 2, 7, 1); const f = curva * 22; [[18, 30, 20], [66, 38, 15], [210, 42, 22], [164, 34, 13]].forEach(([x, w, h], i) => { bola(i % 2 ? "#57b85a" : "#3fa354", x + f, H + 3, w, h); [-.55, -.1, .35].forEach((d) => bola(i % 2 ? "#7fd074" : "#62be66", x + f + d * w, H + 3 - h * .36, w * .1, h * .3)); });
    const rx = 196 + f * 1.2, ry = 34; g.strokeStyle = "#e9ecf4"; g.lineWidth = 2; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx - 11, H + 2); g.moveTo(rx, ry); g.lineTo(rx + 11, H + 2); g.stroke(); g.beginPath(); g.arc(rx, ry, 19, 0, 7); g.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + t * .3, x = rx + Math.cos(a) * 19, y = ry + Math.sin(a) * 19; g.lineWidth = 1; g.beginPath(); g.moveTo(rx, ry); g.lineTo(x, y); g.stroke(); ret(IRIS[i % 6], x - 3, y - 1, 6, 5); ret("#ffffff", x - 2, y, 4, 2); } bola("#ff5a5f", rx, ry, 3, 3);
    asfalto(p, H, pos, beira, { chao: ["#6fcf5f", "#5fbf54"], detalhe: "#9be57f", beirada: ["#ffffff", "#3f6ff0"], pista: ["#9094a8", "#878b9f"], meio: "#ffffff" });
    const coisas = Array.from({ length: 12 }, (_, i) => [ciclo(i * .92 - pos * .385, 11) + .74, i]).sort((a, b) => b[0] - a[0]); coisas.forEach(([z, i]) => { const d = 1 / z; if (d > 1.35) return; const [c, w] = beira(d), l = i % 2 ? 1 : -1, x = c + l * (w + (20 + (i * 7) % 5 * 10) * d + 5), y = H + d * (A - H); if (i === 5) { [-.66, -.22, .22, .66].forEach((q, j) => caixaDeItem(c + q * w, y - 12 * d, d * 1.15, t, j)); return; } if (x < -50 || x > 290) return; [arvore, pneus, arvore, torcida, arvore, arvore][(i * 5) % 6](x, y, d * 1.5); });
    // Largada em arco, que passa por cima da pista
    const za = ciclo(9 - pos * .385, 11) + .8, da = 1 / za; if (da < 1.1) { const [c, w] = beira(da), y = H + da * (A - H), h = 62 * da, e = 5 * da; [-1, 1].forEach((l) => { ret("#d8dbe6", c + l * (w + e) - e, y - h, e * 2, h); ret("#ff5a5f", c + l * (w + e) - e, y - h * .5, e * 2, h * .12); }); ret("#1d1e26", c - w - e * 2, y - h - 11 * da, w * 2 + e * 4, 12 * da); const n = 16, l2 = (w * 2 + e * 4) / n; for (let i = 0; i < n * 2; i++) if ((i + Math.floor(i / n)) % 2) ret("#ffffff", c - w - e * 2 + (i % n) * l2, y - h - 11 * da + Math.floor(i / n) * 6 * da, l2, 6 * da); }
    if (personagem) {
      const rival = (z, q, ...r) => { const d = 1 / z, [c, w] = beira(d); correr(c + q * w, H + d * (A - H) - 7 * d, d * 1.02, ...r, t, 0, false); };
      rival(3.6 + Math.sin(t * .4) * .3, -.4 + Math.sin(t * .5) * .2, "#8a5cf0", "#b79bff", ["#8fd46a", "#c8f0a0", "olho"]); rival(2.5 + Math.sin(t * .6 + 1) * .25, .44 + Math.sin(t * .7) * .16, "#2f8fe8", "#7fc4ff", ["#c98a56", "#f3d3b0", "redonda"]);
      correr(146 + (anda ? Math.sin(t * .36 + 1.6) * 9 : 0), 112 + (anda ? Math.sin(t * 19) * .4 : 0), 1.16, "#e8363f", "#ff8078", ["#f28a3a", "#fff0dc", "ponta"], t, anda ? Math.cos(t * .36 + 1.6) * 1.4 : 0, anda && ciclo(t, 5) < 2.4);
    }
    if (!placar) return;
    ret("#14101a99", 7, 7, 25, 25); ret("#ffffff", 7, 7, 25, 2); ret("#ffffff", 7, 30, 25, 2); ret("#ffffff", 7, 7, 2, 25); ret("#ffffff", 30, 7, 2, 25); g.strokeStyle = "#3a2a10"; g.lineCap = "round"; g.lineWidth = 7; g.beginPath(); g.arc(20, 13, 10, .5, 2.3); g.stroke(); g.strokeStyle = "#ffd93f"; g.lineWidth = 5; g.beginPath(); g.arc(20, 13, 10, .5, 2.3); g.stroke(); ret("#6b4a1a", 27, 16, 3, 3);
    contorno("4/24", 192, 116, "#ffd23f", 2); contorno("VOLTA 2/3", 196, 8, "#ffffff"); bola("#8a5a10", 14, 122, 5, 6); bola("#ffd23f", 13.4, 121.6, 4, 5); ret("#fff3b0", 12, 119, 1.4, 5); contorno("07", 22, 118, "#ffffff", 2);
  };
}

// Batalha de tinta na praça: quem pintar mais chão da cor do seu time ganha.
function tinta({ g, ret, bola, poli, misturar, contorno }) {
  const LARANJA = ["#ff8a1f", "#ffc05a", "#d95f0c"], AZUL = ["#3a55f0", "#8fa4ff", "#2233b0"];
  // Mancha de tinta no chão, com pingos em volta. v: 0 ainda não caiu e 1 inteira.
  const mancha = ([cor, claro, escuro], x, y, r, v, n) => {
    if (v <= 0) return; const e = Math.min(1, v) * (1 + Math.max(0, .25 - Math.abs(v - .8)) * .6), k = r * e;
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + sorte(n) * 3, d = k * (.8 + sorte(n + i) * .55); bola(escuro, x + Math.cos(a) * d, y + Math.sin(a) * d * .42 + 1.5, k * (.2 + sorte(n + i * 3) * .16), k * .13); }
    bola(escuro, x, y + 1.5, k, k * .44); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + sorte(n) * 3, d = k * (.8 + sorte(n + i) * .55); bola(cor, x + Math.cos(a) * d, y + Math.sin(a) * d * .42, k * (.2 + sorte(n + i * 3) * .16), k * .13); } bola(cor, x, y, k, k * .44); bola(claro, x - k * .3, y - k * .16, k * .34, k * .08); bola(claro, x + k * .34, y + k * .06, k * .12, k * .04);
  };
  // Tinta que escorre na parede
  const parede = ([cor, claro], x, y, w, h, n) => { for (let i = 0; i < w / 6; i++) { const d = h * (.35 + sorte(n + i) * .75); ret(cor, x + i * 6, y, 7, d); bola(cor, x + i * 6 + 3, y + d, 3.4, 3); if (i % 2) ret(claro, x + i * 6 + 1, y + 2, 1.5, d * .5); } bola(cor, x + w / 2, y + 2, w * .6, 7); };
  // Jogador de óculos e topete de tinta. l: lado para onde olha. tam: tamanho.
  const crianca = (x, y, e, l, [cor, claro, escuro], t, corre, atira) => {
    const s = corre ? Math.sin(t * 10) : 0, sobe = Math.abs(s) * 1.6, q = (c, u, v, w, h) => { const a = l > 0 ? x + u * e : x - (u + w) * e; ret(c, a, y + (v - (v < -15 ? sobe : 0)) * e, Math.max(1, w * e), Math.max(1, h * e)); }, p = (c, ...n) => poli(c, ...n.map((v, i) => (i % 2 ? y + (v - sobe) * e : x + v * e * l))), b = (c, u, v, a, h) => bola(c, x + u * e * l, y + (v - sobe) * e, a * e, h * e), K = "#1c1a34";
    g.globalAlpha = .28; bola("#20183a", x, y + 1, 12 * e, 3 * e); g.globalAlpha = 1;
    [[-6 + s * 4, -s], [2 - s * 4, s]].forEach(([u, v]) => { const up = Math.max(0, v) * 3; q(K, u - 1, -15, 7, 14 - up); q("#ffd9b0", u, -14, 5, 7 - up); q("#ffffff", u, -8 - up, 5, 3); q(K, u - 1, -6 - up, 9, 6); q(cor, u, -5 - up, 7, 4); q("#ffffff", u, -2 - up, 7, 1); });
    q(K, -8, -31, 16, 17); q("#fdf7ea", -7, -30, 14, 11); q(cor, -7, -25, 14, 3); q(K, -7, -19, 14, 5); q("#33305c", -7, -19, 14, 4);
    // Tanque de tinta nas costas
    q(K, -14, -33, 8, 15); q("#d9eef6", -13, -32, 6, 13); q(cor, -13, -27, 6, 8); q(claro, -12, -26, 1, 6);
    b(K, 0, -40, 12, 11); b("#ffe0ba", 1, -39, 10.5, 9.6); p(K, -13, -39, -11, -50, -2, -56, 9, -53, 13, -44, 11, -43, 4, -47, -5, -45, -9, -34, -18, -22, -21, -26); p(cor, -12, -40, -10, -49, -2, -54.5, 8, -52, 11.5, -45, 4, -49, -6, -47, -10, -36, -17, -24, -19, -27); p(claro, -9, -48, -2, -53, 5, -52, -2, -50.5, -8, -45); p(K, 9, -50, 17, -40, 17, -30, 12, -27, 10, -34, 8, -42); p(cor, 10, -48, 15.5, -39.5, 15.5, -31, 12.6, -29, 11, -36, 9, -43);
    q(K, -3, -44, 14, 8); q("#ffffff", -2, -43, 5, 6); q("#ffffff", 5, -43, 5, 6); q(K, 0, -42, 2.6, 4.4); q(K, 6.6, -42, 2.6, 4.4); q("#ffffff", .4, -41.6, 1, 1.4); q("#ffffff", 7, -41.6, 1, 1.4); q("#c8503c", 3, -34, 5, 1.6); q("#ff9d8a", -3, -35, 3, 1.6);
    // Lançador de tinta
    const c = atira ? Math.sin(t * 30) * .7 : 0; q(K, 4, -29, 12, 6); q("#ffd9b0", 5, -28, 10, 4); q(K, 13 - c, -33, 20, 9); q("#e6ebf2", 14 - c, -32, 13, 7); q(cor, 14 - c, -29, 13, 2); q(K, 17 - c, -40, 9, 8); q(claro, 18 - c, -39, 7, 6); q(cor, 18 - c, -36, 7, 3); q("#5a5f7a", 27 - c, -31, 5, 5); q(K, 17 - c, -25, 5, 6);
  };
  const gota = ([cor, claro], x, y) => { bola("#1c1a34", x, y + 1, 5, 5); poli("#1c1a34", x - 5, y, x, y - 8, x + 5, y); bola(cor, x, y + 1, 3.8, 3.8); poli(cor, x - 3.6, y, x, y - 6, x + 3.6, y); bola(claro, x - 1.4, y, 1.2, 1.6); };
  return (t, { controle, personagem, placar }) => {
    const f = controle ? t % 12 : 4, anda = controle ? t * 10 : 0, H = 66;
    for (let i = 0; i < 11; i++) ret(misturar("#28b4e8", "#d2f4ee", i / 10), 0, i * 6, 240, 6); bola("#fff6c8", 40, 20, 15, 15); bola("#ffffff", 40, 20, 11, 11);
    for (let i = 0; i < 4; i++) { const a = ((i * 78 - anda * .12) % 312 + 312) % 312 - 40, b = 14 + (i % 3) * 9; bola("#ffffff", a, b, 17, 4); bola("#ffffff", a + 5, b - 4, 9, 6); }
    // Prédios da praça, com janelas, toldos e grafites próprios
    [[-6, 40, 44, "#f4b8c6", "#d98aa2"], [36, 26, 38, "#8fd6c9", "#5faea2"], [72, 48, 46, "#f7dc8a", "#d6b255"], [118, 34, 34, "#b9a6ea", "#8d76c9"], [150, 44, 50, "#9fd0f2", "#6ea6d2"], [196, 24, 48, "#f6a98a", "#d57f5e"]].forEach(([x, y, w, cor, somb], n) => { const topo = 62 - y; ret("#2a2450", x - 1, topo - 1, w + 2, y + 6); ret(cor, x, topo, w, y + 5); ret(somb, x + w - 6, topo, 6, y + 5); ret("#ffffff", x, topo, w, 2); for (let j = 0; j < Math.floor(y / 11); j++) for (let i = 0; i < Math.floor((w - 8) / 10); i++) { ret("#2a2450", x + 4 + i * 10, topo + 6 + j * 11, 6, 7); ret(sorte(i + j * 5 + n * 11) > .5 ? "#fff3b0" : "#6fc4e8", x + 5 + i * 10, topo + 7 + j * 11, 4, 5); } });
    ret("#2a2450", 80, 0, 2, 16); ret("#2a2450", 72, 14, 46, 1); ["#ff8a1f", "#3a55f0", "#ffd23f", "#e8467c", "#2fc48a", "#ff8a1f", "#3a55f0"].forEach((c, i) => poli(c, 74 + i * 6.4, 15, 79 + i * 6.4, 15, 76.5 + i * 6.4, 21 + Math.sin(t * 3 + i) * .8));
    // Chão de ladrilhos claros, rampa e muros
    for (let i = 0; i < 12; i++) ret(misturar("#cfd3e2", "#eef0f6", i / 11), 0, H + i * 6, 240, 6); g.strokeStyle = "#b3b8cc"; g.lineWidth = 1; for (let i = -9; i < 10; i++) { g.beginPath(); g.moveTo(120 + i * 9, H); g.lineTo(120 + i * 46, 135); g.stroke(); } [72, 81, 94, 112].forEach((y) => ret("#b3b8cc", 0, y, 240, 1));
    ret("#2a2450", 0, H - 9, 60, 14); ret("#e9ecf4", 0, H - 8, 59, 12); ret("#b9bfd2", 0, H + 1, 59, 3); parede(LARANJA, 6, H - 8, 34, 9, 3); ret("#2a2450", 184, H - 12, 60, 18); ret("#e9ecf4", 185, H - 11, 60, 16); ret("#b9bfd2", 185, H + 2, 60, 3); parede(AZUL, 196, H - 11, 38, 13, 8);
    poli("#2a2450", 92, H + 5, 100, H - 9, 134, H - 9, 142, H + 5); poli("#ffd23f", 94, H + 4, 101, H - 8, 133, H - 8, 140, H + 4); poli("#fff0a8", 101, H - 8, 133, H - 8, 134, H - 6, 100, H - 6);
    [[212, 76, 22, 0], [190, 90, 17, 1], [228, 104, 24, 2], [172, 74, 12, 4]].forEach(([x, y, r, n]) => mancha(AZUL, x, y, r, 1, n + 20)); [[30, 80, 20, 1], [58, 96, 26, 2], [16, 116, 28, 3], [96, 118, 30, 4], [150, 126, 32, 5], [84, 78, 13, 6]].forEach(([x, y, r, n]) => mancha(LARANJA, x, y, r, 1, n));
    // A tinta nova cai aos poucos no chão à frente de quem atira
    [[122, 96, 17], [104, 88, 13], [146, 88, 13], [128, 79, 10], [168, 100, 16]].forEach(([x, y, r], i) => mancha(LARANJA, x, y, r, (f - 1.2 - i * 1.5) * 2.4, i + 40)); mancha(AZUL, 188, 110, 15, (f - 8.6) * 2.4, 61);
    if (!personagem) return;
    const fx = 196 + Math.sin(t * .8) * 9; crianca(fx, 84, .62, -1, AZUL, t + 1, controle, false); for (let i = 0; i < 5; i++) { const v = (t * 1.6 + i / 5) % 1; bola(AZUL[0], fx - 16 - v * 26, 66 - Math.sin(v * 2.6) * 7 + v * 14, 1.8, 1.8); }
    const jato = controle && (f % 1.5) < 1.15, X = 140 + (controle ? Math.sin(t * .6) * 4 : 0), alvo = [[122, 96], [104, 88], [146, 88], [128, 79], [168, 100]][Math.min(4, Math.max(0, Math.floor((f - .9) / 1.5)))], l = alvo[0] > X ? 1 : -1;
    if (jato) for (let i = 0; i < 9; i++) { const v = (t * 2.4 + i / 9) % 1, bx = X + l * 40, by = 82, px = bx + (alvo[0] + l * 6 - bx) * v, py = by + (alvo[1] - by) * v * v - Math.sin(v * 3.1) * 6; bola(LARANJA[2], px, py + .6, 3 - v, 3 - v); bola(LARANJA[0], px, py, 2.6 - v, 2.6 - v); bola(LARANJA[1], px - .6, py - .8, 1, 1); }
    crianca(X, 124, 1.18, l, LARANJA, t, controle && f % 3 > 1.6, jato);
    if (!placar) return;
    [0, 1, 2, 3].forEach((i) => { gota(LARANJA, 58 + i * 13, 12); gota(AZUL, 143 + i * 13, 12); }); poli("#1c1a34", 103, 3, 137, 3, 133, 20, 107, 20); const resta = 92 - Math.floor(t) % 90; contorno(Math.floor(resta / 60) + ":" + String(resta % 60).padStart(2, "0"), 105, 7, "#ffffff", 2); contorno(String(742 + Math.floor(t * 6)) + "P", 208, 8, "#ffc05a", 2);
  };
}

const mais = (a, b, v) => a + (b - a) * v;

export const LARGAS = { trincheira, cidadeverde, boliche, neve, mar, ilha, arvoredourada, estrada, kart, tinta };
