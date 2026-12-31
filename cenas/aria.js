// Castlevania: Aria of Sorrow: o herói de casaco claro corre pela galeria do castelo, vence o monstro e fica com a alma dele.
import { registrar } from "../tela.js";

const L = 240, A = 160, CHAO = 130, HX = 82, PASSO = 4.3, CORRE = 2.5, VEL = 70, MODULO = 96;

function cena({ g, ret, poli, bola, escrever, contorno }) {
  const membro = (cor, x0, y0, x1, y1, w) => { const d = Math.hypot(x1 - x0, y1 - y0) || 1, a = -(y1 - y0) / d * w / 2, b = (x1 - x0) / d * w / 2; poli(cor, x0 + a, y0 + b, x1 + a, y1 + b, x1 - a, y1 - b, x0 - a, y0 - b); };
  const torre = (x, w, y, luz) => { ret("#1d1540", x, y, w, 130 - y); poli("#1d1540", x - 3, y, x + w / 2, y - w * 1.25, x + w + 3, y); for (let i = 0; i < w; i += 5) ret("#1d1540", x + i, y - 3, 3, 3); if (luz) [[.3, 12], [.62, 26]].forEach(([a, b]) => ret("#f0a84a", x + w * a, y + b, 3, 6)); };
  const chama = (x, y, t, i) => { const f = Math.sin(t * 9 + i * 2) * 1.2; bola("#ff8a2a55", x, y - 3, 9, 9); poli("#ff8a2a", x - 3, y, x + f, y - 11, x + 3, y); poli("#ffe89a", x - 1.6, y, x + f * .5, y - 6, x + 1.6, y); };
  const galeria = (s, t) => {
    for (let i = Math.floor(s / MODULO) - 1; i < s / MODULO + 4; i++) {
      const x = i * MODULO - s, n = ((i % 3) + 3) % 3;
      // o arco: parede com a abertura redonda, desenhada em volta do céu
      g.fillStyle = "#4b4470"; g.beginPath(); g.moveTo(x, 14); g.lineTo(x + MODULO, 14); g.lineTo(x + MODULO, CHAO); g.lineTo(x + MODULO - 12, CHAO); g.lineTo(x + MODULO - 12, 74); g.bezierCurveTo(x + MODULO - 12, 46, x + 66, 34, x + 48, 27); g.bezierCurveTo(x + 30, 34, x + 12, 46, x + 12, 74); g.lineTo(x + 12, CHAO); g.lineTo(x, CHAO); g.fill();
      g.strokeStyle = "#7d75a8"; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 13, CHAO); g.lineTo(x + 13, 74); g.bezierCurveTo(x + 13, 47, x + 31, 35, x + 48, 28); g.bezierCurveTo(x + 65, 35, x + MODULO - 13, 47, x + MODULO - 13, 74); g.lineTo(x + MODULO - 13, CHAO); g.stroke();
      ret("#322c52", x + 3, 34, 9, 1); for (let y = 40; y < CHAO; y += 11) { ret("#3a345c", x - 11, y, 22, 1); ret("#3a345c", x - 11 + (y % 2) * 9 + 4, y, 1, 11); } ret("#645c90", x - 12, 72, 24, 3); ret("#322c52", x - 12, 75, 24, 1); ret("#645c90", x - 13, CHAO - 7, 26, 7); ret("#8c84b8", x - 13, CHAO - 7, 26, 1);
      if (n === 1) { ret("#7a1626", x + 36, 30, 24, 46); poli("#7a1626", x + 36, 76, x + 48, 88, x + 60, 76); ret("#a8283a", x + 38, 30, 4, 46); ret("#e0b04a", x + 36, 74, 24, 1); poli("#e0b04a", x + 48, 46, x + 54, 55, x + 48, 64, x + 42, 55); ret("#d9a440", x + 33, 29, 30, 2); }
      ret("#c9973a", x - 1, 88, 2, 14); ret("#c9973a", x - 6, 94, 12, 2); [-6, 0, 6].forEach((d, k) => { ret("#f4ead0", x + d - 1, 88, 3, 6); chama(x + d, 88, t, i * 3 + k); });
    }
    ret("#2a2448", 0, 0, L, 12); for (let x = -(s % 16); x < L; x += 16) { ret("#4b4470", x, 1, 14, 5); ret("#3a345c", x + 8, 7, 14, 4); } ret("#8c84b8", 0, 12, L, 1); ret("#645c90", 0, 13, L, 2);
    ret("#8c84b8", 0, CHAO, L, 1); ret("#5a527f", 0, CHAO + 1, L, 3); ret("#7a1626", 0, CHAO + 4, L, 9); ret("#e0b04a", 0, CHAO + 4, L, 1); ret("#e0b04a", 0, CHAO + 12, L, 1); for (let x = -(s % 24); x < L; x += 24) poli("#a8283a", x + 12, CHAO + 6, x + 17, CHAO + 8.5, x + 12, CHAO + 11, x + 7, CHAO + 8.5);
    ret("#332d54", 0, CHAO + 13, L, 17); for (let x = -(s % 32); x < L; x += 32) { ret("#4b4470", x, CHAO + 15, 30, 6); ret("#3f3862", x + 16, CHAO + 23, 30, 6); }
  };
  const heroi = (x, y, t, correndo, golpe) => {
    const f = t * 11, p = correndo ? Math.sin(f) : 0, q = correndo ? Math.cos(f) : 0, h = correndo ? Math.abs(Math.sin(f)) * 1.5 : Math.sin(t * 2.5) * .4, cy = y - h, vento = correndo ? 7 + Math.sin(f * .8) * 2 : 2 + Math.sin(t * 3), PRETO = "#1c1a2c";
    membro(PRETO, x - 1, cy - 17, x - 1 - p * 8, y - 8 - Math.max(0, q) * 3, 4.4); membro(PRETO, x - 1 - p * 8, y - 8 - Math.max(0, q) * 3, x - 3 - p * 11, y - 1 - Math.max(0, q) * 4, 3.8); ret("#4a2a22", x - 5 - p * 11, y - 3 - Math.max(0, q) * 4, 7, 3);
    poli("#a7a2b8", x - 5, cy - 32, x + 2, cy - 32, x + 2, cy - 14, x - 6 - vento, cy - 5, x - 9 - vento * 1.5, cy - 9 + Math.sin(f * .8 + 1) * 2); 
    membro("#29263e", x + 1, cy - 17, x + 1 + p * 8, y - 8 - Math.max(0, -q) * 3, 4.6); membro("#29263e", x + 1 + p * 8, y - 8 - Math.max(0, -q) * 3, x - 1 + p * 11, y - 1 - Math.max(0, -q) * 4, 4); ret("#6a3c2c", x - 3 + p * 11, y - 3 - Math.max(0, -q) * 4, 8, 3);
    poli("#ece7dc", x - 5, cy - 33, x + 5, cy - 33, x + 6, cy - 16, x + 4 + (correndo ? 2 : 0), cy - 8, x - 7 - vento * .6, cy - 8, x - 6, cy - 18); ret(PRETO, x + 1, cy - 31, 3, 14); ret("#c9c3d2", x - 3, cy - 30, 1, 20); ret("#c9973a", x - 5, cy - 18, 11, 1);
    ret("#fffdf4", x - 6, cy - 35, 12, 4); ret("#d9d5e4", x - 6, cy - 32, 12, 1); ret("#f2c49a", x - 2, cy - 44, 7, 9); ret("#c98e6a", x - 2, cy - 36, 6, 1); ret("#2a2a48", x + 3, cy - 41, 1, 2); ret("#e9edf8", x - 5, cy - 47, 9, 4); ret("#e9edf8", x - 6, cy - 45, 4, 11); ret("#aeb6d8", x - 6, cy - 37, 3, 4); ret("#e9edf8", x + 3, cy - 45, 2, 3); ret("#ffffff", x - 3, cy - 47, 4, 1); if (correndo) ret("#e9edf8", x - 9, cy - 43 + q, 4, 5);
    if (golpe > 0) {
      const a = -1.5 + Math.min(1, golpe * 2.6) * 2.4, bx = x + 3 + Math.cos(a * .5) * 9, by = cy - 26 + Math.sin(a) * 7, ex = bx + Math.cos(a) * 25, ey = by + Math.sin(a) * 25; g.globalAlpha = .75 * (1 - golpe); g.fillStyle = "#bfe6ff"; g.beginPath(); g.arc(x + 8, cy - 25, 34, -1.6, a); g.arc(x + 4, cy - 25, 22, a, -1.6, true); g.fill(); g.globalAlpha = 1;
      membro("#ece7dc", x + 2, cy - 28, bx, by, 4.4); ret("#f2c49a", bx - 2, by - 2, 4, 4); membro("#8a93b8", bx, by, ex, ey, 3.4); membro("#f4fbff", bx, by, ex, ey, 1.6); membro("#c9973a", bx + Math.cos(a + 1.57) * 4, by + Math.sin(a + 1.57) * 4, bx - Math.cos(a + 1.57) * 4, by - Math.sin(a + 1.57) * 4, 2);
    } else { membro("#ece7dc", x + 1, cy - 29, x + 3 + p * 5, cy - 20, 4.4); membro("#dcd6cc", x + 3 + p * 5, cy - 20, x + 6 + p * 6, cy - 16 - Math.abs(p) * 2, 3.8); ret("#f2c49a", x + 4 + p * 6, cy - 18 - Math.abs(p) * 2, 4, 4); }
  };
  const esqueleto = (x, y, t, k = 0) => { // k: de 0 (inteiro) a 1 (desmontado)
    const O = "#f2ecd8", S = "#a59c8c", b = Math.sin(t * 6), v = (dx, dy) => [dx * k * 26, dy * k * 20 + k * k * 22], [ax, ay] = v(-.5, -1.5), [bx, by] = v(.9, -.8), [cx, cy] = v(-.9, -.4), w = Math.sin(t * 6) * 3 * (1 - k); g.globalAlpha = 1 - k * k;
    bola(O, x + ax, y - 34 + ay + b * .5, 6, 6); ret(O, x - 4 + ax, y - 30 + ay, 7, 4); ret("#2a1c30", x - 5 + ax, y - 35 + ay, 3, 3); ret("#2a1c30", x + ax, y - 35 + ay, 3, 3); ret("#2a1c30", x - 3 + ax, y - 28 + ay, 5, 1); ret("#ff4a3a", x - 4 + ax, y - 34 + ay, 1, 1); ret(S, x + 3 + ax, y - 31 + ay, 2, 3);
    ret(O, x - 1, y - 26 + by * .4, 2, 13); [0, 3, 6].forEach((d) => { ret(O, x - 5, y - 25 + d + by * .3, 10, 1.6); ret(S, x - 5, y - 24 + d + by * .3, 10, .8); }); ret(O, x - 4, y - 14 + by * .2, 8, 3);
    membro(O, x - 4, y - 25, x - 11 + cx, y - 20 + b + cy, 2.2); membro(O, x - 11 + cx, y - 20 + b + cy, x - 16 + cx, y - 27 + b + cy, 2); membro(O, x + 4, y - 25, x + 8 + bx, y - 17 - b + by, 2.2); membro(O, x - 2, y - 12, x - 4 + w + cx, y - 6 + cy * .4, 2.4); membro(O, x - 4 + w + cx, y - 6 + cy * .4, x - 5 + w * 1.6 + cx, y + cy * .3, 2.2); membro(O, x + 2, y - 12, x + 4 - w + bx, y - 6 + by * .4, 2.4); membro(O, x + 4 - w + bx, y - 6 + by * .4, x + 3 - w * 1.6 + bx, y + by * .3, 2.2); membro("#c9a25a", x - 17 + cx, y - 32 + b + cy, x - 15 + cx, y - 22 + b + cy, 3); g.globalAlpha = 1;
  };
  const armadura = (x, y, t, k = 0) => {
    const M = "#8f97b8", C = "#cdd4ea", E = "#4c5274", b = Math.sin(t * 3) * .6, d = k * 24; g.globalAlpha = 1 - k * k; membro(E, x - 3, y - 16, x - 5 - d * .4, y - 1 + d * .3, 6); membro(M, x + 4, y - 16, x + 6 + d * .5, y - 1 + d * .2, 6); ret(E, x - 9 - d * .4, y - 3 + d * .3, 9, 3); ret(M, x + 2 + d * .5, y - 3 + d * .2, 9, 3);
    ret(M, x - 8, y - 33 + b - d * .3, 16, 18); ret(C, x - 8, y - 33 + b - d * .3, 4, 14); ret(E, x + 4, y - 31 + b - d * .3, 4, 15); ret("#c9973a", x - 8, y - 18 + b - d * .3, 16, 2); bola(M, x - 9 - d * .6, y - 32 + b, 5, 5); bola(C, x - 10 - d * .6, y - 33 + b, 2.5, 2.5); bola(E, x + 9 + d * .7, y - 32 + b, 5, 5);
    ret(M, x - 5, y - 44 + b - d, 10, 11); ret(C, x - 5, y - 44 + b - d, 3, 10); ret("#1a1430", x - 6, y - 40 + b - d, 7, 3); ret("#ff4a3a", x - 4, y - 39 + b - d, 2, 1); poli("#b8283a", x, y - 44 + b - d, x + 8, y - 52 + b - d, x + 11, y - 42 + b - d, x + 4, y - 42 + b - d); membro("#7a4a22", x - 14 - d, y - 48 + b, x - 11 - d, y - 6 + b, 2.4); poli(C, x - 14 - d, y - 50 + b, x - 25 - d, y - 46 + b, x - 22 - d, y - 34 + b, x - 13 - d, y - 40 + b); membro(M, x - 8, y - 29 + b, x - 13 - d, y - 24 + b, 5); g.globalAlpha = 1;
  };
  const morcego = (x, y, t) => { const a = Math.sin(t * 13) * 7; poli("#2a1838", x, y, x - 6, y - 3 - a * .4, x - 14, y - a, x - 10, y + 3, x - 5, y + 2); poli("#2a1838", x, y, x + 6, y - 3 - a * .4, x + 14, y - a, x + 10, y + 3, x + 5, y + 2); bola("#43264f", x, y, 3.4, 4); ret("#ff4a3a", x - 2, y - 1, 1, 1); ret("#ff4a3a", x + 1, y - 1, 1, 1); };
  const ALMAS = [["#ff4438", "#ffd0b8"], ["#3a8cff", "#cfe6ff"], ["#ffc92a", "#fff6c8"]];
  return (t, { controle, personagem, placar }) => {
    const ciclo = Math.floor(t / PASSO), f = controle ? t % PASSO : 0, anda = controle ? Math.min(f, CORRE) : 0, s = (controle ? ciclo * CORRE * VEL : 0) + anda * VEL, golpe = f > 2.62 && f < 3.02 ? (f - 2.62) / .4 : 0, morre = Math.min(1, Math.max(0, (f - 2.78) / .55)), EX = HX + 42 + (CORRE - anda) * VEL - (f < CORRE && f > 1.4 ? 0 : 0), tipo = ciclo % 2, [a1, a2] = ALMAS[ciclo % 3];
    ["#0f0b28", "#19123e", "#281b58", "#432b72", "#6b4383", "#96608c"].forEach((c, i) => ret(c, 0, 12 + i * 20, L, 20)); [[20, 30], [52, 22], [96, 40], [130, 20], [214, 28], [228, 52], [70, 58]].forEach(([x, y]) => ret("#e8dcff", x, y, 1, 1)); [["#3b2a6c", 34], ["#54407f", 28], ["#f7edcb", 22]].forEach(([c, r]) => bola(c, 176, 50, r, r)); [[168, 44, 5], [184, 56, 6], [172, 62, 3]].forEach(([x, y, r]) => bola("#e2d3a6", x, y, r, r));
    const longe = -(s * .18) % 300; [0, 300].forEach((d) => { [[10, 22, 74, 1], [40, 40, 96, 0], [96, 18, 58, 1], [118, 30, 88, 1], [190, 24, 70, 0], [222, 44, 92, 1]].forEach(([x, w, y, l]) => torre(x + longe + d, w, y, l)); }); ret("#1d1540", 0, 118, L, 14);
    galeria(s, t); morcego(210 - ((t * 38) % 280), 48 + Math.sin(t * 2.2) * 10, t); if (tipo) morcego(250 - ((t * 52 + 90) % 300), 70 + Math.sin(t * 2.9 + 1) * 8, t + 1);
    if (morre < 1) (tipo ? armadura : esqueleto)(controle ? EX : 190, CHAO, t, morre); if (f > 2.78 && f < 3.4) { const c = f - 2.78; for (let i = 0; i < 7; i++) chama(EX - 12 + i * 4, CHAO - 2 - (i % 3) * 9 - c * 16, t, i); contorno(tipo ? "48" : "27", EX - 7, 78 - c * 14, "#ffe27a", 2); }
    if (f > 3.05 && f < 3.95) { const u = (f - 3.05) / .9, em = (v) => [EX + (HX - EX) * v * v, CHAO - 22 - Math.sin(v * Math.PI) * 34 + v * 2]; for (let i = 7; i >= 0; i--) { const [x, y] = em(Math.max(0, u - i * .035)); g.globalAlpha = .75 - i * .09; bola(i ? a1 : a2, x, y, 6 - i * .5, 6 - i * .5); } g.globalAlpha = 1; const [x, y] = em(u); bola("#ffffff", x, y, 2.6, 2.6); }
    if (personagem) heroi(HX, CHAO, t, controle && f < CORRE, golpe); if (f > 3.9) { const u = (f - 3.9) / .4; g.globalAlpha = 1 - u; g.strokeStyle = a1; g.lineWidth = 3; g.beginPath(); g.ellipse(HX, CHAO - 22, 8 + u * 26, 14 + u * 26, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
    if (placar) {
      ret("#120e26", 5, 17, 84, 21); ret("#c9973a", 5, 17, 84, 1); ret("#c9973a", 5, 37, 84, 1); ret("#c9973a", 5, 17, 1, 21); ret("#c9973a", 88, 17, 1, 21); escrever("HP", 9, 20, "#ffffff"); ret("#4a1420", 19, 20, 48, 5); ret("#e0303a", 19, 20, 40, 5); ret("#ff8a80", 19, 20, 40, 1); escrever("MP", 9, 29, "#ffffff"); ret("#141c4a", 19, 29, 48, 5); ret("#3a7cf0", 19, 29, 30 + (t * 3) % 17, 5); escrever("184", 71, 20, "#ffffff"); escrever("76", 71, 29, "#ffffff");
      ret("#120e26", 200, 17, 35, 21); ret("#c9973a", 200, 17, 35, 1); ret("#c9973a", 200, 37, 35, 1); [[0, 1], [1, 1], [2, 1], [2, 0], [3, 1], [4, 1], [4, 2], [5, 1]].forEach(([x, y]) => { ret("#e8dcff", 203 + x * 5, 20 + y * 5, 5, 5); ret("#3a56d0", 204 + x * 5, 21 + y * 5, 4, 4); }); if (t % 1 < .6) ret("#ffe27a", 204 + 15, 26, 4, 4);
      if (f > 3.95 || (ciclo && f < .9)) { ret("#120e26", 62, 142, 116, 14); ret("#c9973a", 62, 142, 116, 1); ret("#c9973a", 62, 155, 116, 1); escrever("ALMA CAPTURADA", 65, 144, a2, 2); }
    }
  };
}

registrar("aria", { tamanho: [L, A], cena });
