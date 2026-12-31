// Nintendogs, nas duas telas do DS: em cima, a ficha do filhote; embaixo, ele na sala, pronto para o carinho e para a bolinha.
import { registrar } from "../tela.js";

const L = 160, M = 120, VOLTA = 17;

function cena({ g, ret, poli, bola, escrever }) {
  const caixa = (cor, x, y, w, h, r = 4) => { g.fillStyle = cor; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const curva = (cor, w, x0, y0, cx, cy, x1, y1) => { g.strokeStyle = cor; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke(); };
  const torta = (cor, x, y, rx, ry, a) => { g.fillStyle = cor; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill(); };
  const PELO = "#b8722e", ESCURO = "#7a4418", CLARO = "#fff6e6", SOMBRA = "#e4cfae", OLHO = "#2a1710";
  const coracao = (x, y, t, cor = "#ff5f8a") => { bola(cor, x - t * .5, y, t * .6, t * .6); bola(cor, x + t * .5, y, t * .6, t * .6); poli(cor, x - t * 1.05, y + t * .2, x + t * 1.05, y + t * .2, x, y + t * 1.4); };
  const patinha = (x, y, t, cor) => { bola(cor, x, y + t * .4, t, t * .8); [[-1.1, -.5], [-.4, -1.1], [.4, -1.1], [1.1, -.5]].forEach(([a, b]) => bola(cor, x + a * t, y + b * t, t * .42, t * .5)); };
  // Cabeça de frente. feliz: olhos fechados. boca: quanto abre.
  const cabeca = (x, y, { feliz = false, boca = 0, giro = 0, pisca = false } = {}) => {
    g.save(); g.translate(x, y); g.rotate(giro); [-1, 1].forEach((l) => { torta(ESCURO, l * 18, 3, 6.4, 14, l * -.22); }); bola(PELO, 0, 0, 19.5, 16.5); bola(CLARO, 0, -3, 5.6, 14); bola(CLARO, 0, 7, 11, 8); bola(SOMBRA, 0, 12.6, 7, 2.2); [-1, 1].forEach((l) => bola("#ffb0a033", l * 13, 5, 4.4, 3));
    if (boca > 0) { bola("#6a1f1c", 0, 11.6, 4.6, 2 + boca * 2.6); bola("#ff8a94", 0, 13 + boca, 3, 1.4 + boca * 1.8); } curva(OLHO, 1.1, 0, 6.6, 0, 11, -5, 10.4); curva(OLHO, 1.1, 0, 6.6, 0, 11, 5, 10.4); bola(OLHO, 0, 4.4, 3.8, 2.7); bola("#ffffff", -1.2, 3.6, 1.1, .7);
    [-1, 1].forEach((l) => { if (feliz || pisca) curva(OLHO, 1.7, l * 8 - 3.6, -2, l * 8, feliz ? -6 : 0, l * 8 + 3.6, -2); else { bola(OLHO, l * 8, -2.6, 3, 3.9); bola("#ffffff", l * 8 - .9, -4, 1.2, 1.4); } }); g.restore();
  };
  const sentado = (x, y, t, op) => {
    const r = Math.sin(t * 11) * 8; g.fillStyle = "#0000002a"; g.beginPath(); g.ellipse(x, y, 27, 5, 0, 0, 7); g.fill(); curva(PELO, 6, x + 13, y - 9, x + 25, y - 10, x + 27 + r, y - 31); bola(CLARO, x + 27 + r, y - 32, 3.4, 3.4);
    [-1, 1].forEach((l) => { bola(PELO, x + l * 14, y - 8, 10, 9); bola(CLARO, x + l * 17, y - 2.5, 7, 3.4); }); bola(PELO, x, y - 20, 17, 20); bola(CLARO, x, y - 18, 10.5, 16); [-1, 1].forEach((l) => { caixa(CLARO, x + l * 5.4 - 3.6, y - 20, 7.2, 20, 3.4); bola(CLARO, x + l * 5.6, y - 2, 5, 3); ret(SOMBRA, x + l * 5.6 - 1.6, y - 3, 1, 3); ret(SOMBRA, x + l * 5.6 + 1, y - 3, 1, 3); }); ret(SOMBRA, x - .5, y - 16, 1, 14);
    bola("#d8302e", x, y - 35, 12, 4.6); bola("#ffd23f", x, y - 30.4, 3, 3); cabeca(x + (op.giro ?? 0) * 12, y - 50, op);
  };
  // De lado, correndo. lado: 1 para a direita, -1 para a esquerda.
  const correndo = (x, y, t, lado, comBola) => {
    g.save(); g.translate(x, y - Math.abs(Math.sin(t * 9)) * 6); g.scale(lado, 1); const a = Math.sin(t * 18) * 9; bola("#00000024", 0, 1, 25, 4); [[-14, a, SOMBRA], [12, -a, SOMBRA], [-10, -a, CLARO], [16, a, CLARO]].forEach(([px, d, c]) => { curva(c, 6, px, -14, px + d * .4, -7, px + d, -1); }); curva(PELO, 5.4, -20, -22, -30, -28, -33, -38 + Math.sin(t * 14) * 4); bola(PELO, 0, -20, 23, 11); bola(CLARO, 2, -14, 17, 6); bola(PELO, 17, -26, 10, 10); bola("#d8302e", 21, -29, 6, 7);
    bola(PELO, 27, -37, 13, 12); bola(CLARO, 37, -33, 8, 6); bola(OLHO, 44, -35, 3, 2.4); bola(OLHO, 31, -39, 2.4, 3.2); bola("#ffffff", 31.6, -40, .9, 1); torta(ESCURO, 20 - Math.abs(a) * .5, -36, 5.4, 12, .5 + a * .03); if (comBola) { bola("#d6ea3a", 43, -28, 6, 6); curva("#ffffff", 1.2, 38, -30, 43, -26, 48, -30); } else bola("#ff8a94", 38, -27, 3, 3.4); g.restore();
  };
  const sala = () => {
    ret("#ffe6b8", 0, 0, L, 74); for (let x = 0; x < L; x += 16) ret("#ffdca4", x, 0, 8, 74); ret("#c98a4a", 0, 70, L, 5); ret("#e8b070", 0, 70, L, 1.4);
    caixa("#fffaf0", 12, 8, 52, 46, 2); caixa("#8fd4f6", 15, 11, 46, 40, 1); g.save(); g.beginPath(); g.rect(15, 11, 46, 40); g.clip(); bola("#ffffff", 28, 24, 9, 4); bola("#ffffff", 34, 21, 6, 4); bola("#6cc25a", 24, 52, 20, 10); bola("#58ad4c", 50, 54, 18, 12); g.restore(); ret("#fffaf0", 37, 11, 2, 40); ret("#fffaf0", 15, 30, 46, 2); caixa("#fffaf0", 10, 52, 56, 5, 1); poli("#e8604c", 8, 5, 20, 5, 14, 40, 8, 46); poli("#e8604c", 56, 5, 68, 5, 68, 46, 62, 40);
    caixa("#a8652c", 104, 12, 44, 34, 2); caixa("#fff3d8", 107, 15, 38, 28, 1); patinha(126, 31, 7, "#f0a03c");
    ret("#d89a56", 0, 75, L, 45); for (let y = 0; y < 4; y++) { ret("#c0803e", 0, 75 + y * y * 3 + y * 4, L, 1); for (let x = 0; x < 5; x++) ret("#c0803e", (x * 37 + y * 19) % L, 75 + y * y * 3 + y * 4, 1, 7 + y * 4); } bola("#3f7fc0", 80, 104, 66, 15); bola("#5c9ad8", 80, 103, 60, 12.6); bola("#3f7fc0", 80, 103, 52, 10.4);
  };
  const ficha = (t, carinho) => {
    ret("#8fd0ee", 0, 0, L, M); for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) patinha(i * 38 + (j % 2) * 19 - (t * 3) % 38 + 8, j * 34 + 14, 5, "#a6dcf4"); caixa("#2f6f9c", 6, 7, 148, 22, 8); caixa("#ffffff", 6, 5, 148, 22, 8); patinha(18, 17, 4.6, "#f0a03c"); escrever("BOLINHA", 30, 12, "#2a4a68", 2); escrever("16:20", 108, 12, "#e8604c", 2);
    caixa("#2f6f9c", 7, 34, 64, 62, 7); caixa("#ffe08a", 9, 34, 60, 58, 6); g.save(); g.beginPath(); g.roundRect(9, 34, 60, 58, 6); g.clip(); bola("#ffd05a", 39, 96, 40, 30); bola(PELO, 39, 100, 17, 20); bola("#d8302e", 39, 84, 13, 5); cabeca(39, 66 + Math.sin(t * 2.4), { giro: Math.sin(t * 1.3) * .12, boca: .5, pisca: t % 4 > 3.8, feliz: carinho }); g.restore();
    caixa("#2f6f9c", 77, 34, 77, 62, 7); caixa("#ffffff", 77, 32, 77, 61, 7); [["FOME", .8, "#f0a03c"], ["SEDE", .65, "#3f9fe0"], ["PELO", .92, "#58ad4c"]].forEach(([n, v, c], i) => { const y = 38 + i * 18; escrever(n, 83, y, "#2a4a68", 1); caixa("#dfe8f0", 83, y + 7, 64, 7, 3.5); caixa(c, 83, y + 7, 64 * v, 7, 3.5); ret("#ffffff70", 86, y + 8, 64 * v - 6, 1.6); });
    caixa("#2f6f9c", 6, 101, 148, 15, 7); caixa("#e8604c", 6, 99, 148, 15, 7); escrever("HORA DE BRINCAR", 22, 104, "#ffffff", 1); [0, 1, 2].forEach((i) => coracao(112 + i * 14, 105, 4 + (carinho ? Math.sin(t * 6 + i) * .8 : 0), i < (carinho ? 3 : 2) ? "#ffd8e4" : "#b03a30")); ret("#17171b", 0, M - 1, L, 1);
  };
  return (t, { controle = true, personagem = true, placar = true } = {}) => {
    const v = controle ? t % VOLTA : (t % 3), carinho = v > 3 && v < 6.8, chao = 108; if (placar) ficha(t, carinho); g.save(); g.beginPath(); g.rect(0, placar ? M : 0, L, placar ? M : M * 2); g.clip();
    // Na etiqueta do cartão só entra a tela de baixo, no meio da figura
    g.translate(0, placar ? M : M / 2); if (!placar) { ret("#ffe6b8", 0, -60, L, 60); ret("#d89a56", 0, M, L, 60); } sala(); if (personagem) {
      if (v < 3) sentado(80, chao, t, { giro: v > 1.4 && v < 2.6 ? .22 : 0, boca: .6 + Math.sin(t * 5) * .3, pisca: v % 2.2 > 2.05 });
      else if (carinho) { const w = v - 3, mx = 80 + Math.sin(w * 3.4) * 13; sentado(80, chao, t * 1.4, { giro: Math.sin(w * 3.4) * .1, feliz: true, boca: .5 }); for (let i = 0; i < 3; i++) { const h = (w * .5 + i / 3) % 1; g.globalAlpha = 1 - h; coracao(52 + i * 30 + Math.sin(h * 6 + i) * 4, 52 - h * 40, 4.6); g.globalAlpha = 1; } curva("#2a2a34", 5, mx + 3, 41, mx + 20, 20, mx + 34, 0); curva("#e9edf4", 3, mx + 3, 41, mx + 20, 20, mx + 34, 0); bola("#ffffff88", mx, 43, 6 + Math.sin(w * 8), 6 + Math.sin(w * 8)); }
      else if (v < 12) {
        const w = v - 6.8, bx = 170 - w * 128, by = chao - 6 - Math.abs(Math.sin(w * 5)) * 40 * Math.max(0, 1 - w * .5); if (w < 2.5) { bola("#d6ea3a", bx, by, 6, 6); curva("#ffffff", 1.2, bx - 5, by - 2, bx, by + 2, bx + 5, by - 2); }
        if (w < .8) sentado(80, chao, t * 1.4, { giro: w < .4 ? .16 : -.1, boca: .8 }); else if (w < 2.6) correndo(80 - (w - .8) * 74, chao, t, -1, false); else if (w < 4.6) correndo(-40 + (w - 2.6) * 60, chao, t, 1, true); else { sentado(80, chao, t * 1.4, { boca: .3 }); bola("#d6ea3a", 98, chao - 4, 6, 6); }
      } else { const w = v - 12, late = w % 1 < .4 && w < 3; sentado(80, chao - (late ? 2 : 0), t * 1.4, { boca: late ? 1.2 : .3, giro: late ? -.06 : 0, pisca: w > 3.6 && w < 3.8 }); bola("#d6ea3a", 98, chao - 4, 6, 6); if (late) { caixa("#ffffff", 104, 30, 44, 22, 9); poli("#ffffff", 108, 46, 118, 50, 104, 58); escrever("AU AU", 116, 38, "#2a4a68", 1); [[122, 60], [126, 68]].forEach(([x, y]) => ret("#ffffff", x, y, 6, 1.6)); } }
    } g.restore();
  };
}

registrar("nintendogs", { tamanho: [160, 240], cena });
