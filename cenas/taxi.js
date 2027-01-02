// Crazy Taxi: um táxi conversível amarelo desce a ladeira a mil, com a seta verde mostrando o caminho.
import { registrar } from "../tela.js";

const L = 160, A = 120, H = 48, ciclo = (v, n) => ((v % n) + n) % n;

function cena({ g, ret, poli, bola, palmeira }) {
  const predio = (x, y, e, lado, i) => { const l = 26 * e, h = (46 + (i % 3) * 16) * e, c = ["#f2a65a", "#e8705a", "#fff0d0", "#6fc4c0", "#d98ab8"][i % 5], x0 = lado < 0 ? x - l : x; ret(c, x0, y - h, l, h); poli("#00000030", lado < 0 ? x : x, y - h, lado < 0 ? x : x, y, x - lado * 7 * e, y + 2 * e, x - lado * 7 * e, y - h * .94); for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) ret(b === 3 ? "#5a3a2a" : "#3a5a8a", x0 + (3 + a * 8) * e, y - h + (6 + b * 11) * e, 5 * e, 6 * e); ret(i % 2 ? "#ffd23f" : "#ffffff", x0, y - 15 * e, l, 3 * e); };
  return (t, { controle, personagem }) => {
    const anda = t * 1.25, curva = controle ? Math.sin(t * .5) * 34 : 12, sobe = Math.sin(t * .8) * 4, h = H + sobe;
    ret("#2f9af0", 0, 0, L, h); ret("#8ad4ff", 0, h - 18, L, 18); [[30, 12], [96, 20], [150, 9]].forEach(([x, y]) => { const q = ciclo(x - curva * .4, 190) - 15; bola("#ffffff", q, y, 13, 4); bola("#ffffff", q + 8, y - 3, 8, 4); });
    ret("#1f7ac0", 0, h - 8, L, 8); ret("#bfeaff", 0, h - 6, L, 1); const p = 80 - curva * .5; // ponte e ilha ao fundo
    poli("#5a8a5a", p + 34, h, p + 48, h - 9, p + 66, h - 7, p + 80, h); [-34, 6].forEach((d) => { ret("#d8432e", p + d, h - 25, 3, 25); ret("#d8432e", p + d + 7, h - 25, 3, 25); ret("#d8432e", p + d, h - 20, 10, 2); }); g.strokeStyle = "#d8432e"; g.lineWidth = 1; g.beginPath(); g.moveTo(p - 60, h - 6); g.quadraticCurveTo(p - 44, h - 12, p - 30, h - 24); g.quadraticCurveTo(p - 8, h - 4, p + 11, h - 24); g.quadraticCurveTo(p + 24, h - 10, p + 38, h - 6); g.stroke(); ret("#d8432e", p - 60, h - 7, 100, 2);
    ret("#7ab84a", 0, h, L, A - h);
    const meio = (d) => 80 + curva * (1 - d) * (1 - d) - curva * .12 * d; // d: 0 no horizonte e 1 embaixo
    for (let y = Math.round(h); y < A; y++) { const d = (y - h) / (A - h), z = 1 / (d + .08), f = ciclo(z * 1.7 + anda * 4, 2) < 1, w = 6 + d * 92, m = meio(d); ret(f ? "#c9c4b8" : "#b5b0a4", m - w * 1.5, y, w * 3, 1); ret(f ? "#5b5e68" : "#545761", m - w, y, w * 2, 1); ret("#ffffff", m - w, y, 1 + d * 3, 1); ret("#ffffff", m + w - d * 3, y, 1 + d * 3, 1); if (f) [-.33, .33].forEach((k) => ret("#ffe9a0", m + w * k - d, y, 1 + d * 2, 1)); }
    for (let i = 7; i >= 0; i--) { const z = (i + 1 - (anda * 1.1 % 1)) / 2.4, d = 1 / (1 + z * 3.4), y = h + (A - h) * d * .96 - 2, w = 6 + d * 92, m = meio(d), n = Math.floor(anda * 1.1) + i, e = d * 1.5; if (d > .92) continue; predio(m - w * 1.6, y, e, -1, n); if (n % 2) predio(m + w * 1.6, y, e, 1, n + 2); else if (e > .3) palmeira(m + w * 1.34, y, 40 * e); }
    // Carro da frente
    const u = ciclo(t * .32, 1), d = .1 + u * .5, y = h + (A - h) * d, e = .3 + d * 1.1, x = meio(d) + (6 + d * 92) * (Math.floor(t * .32) % 2 ? .52 : -.52); ret("#1a1a22", x - 11 * e, y - 3 * e, 22 * e, 4 * e); ret("#d8402e", x - 11 * e, y - 10 * e, 22 * e, 8 * e); ret("#7fc4e8", x - 8 * e, y - 16 * e, 16 * e, 6 * e); ret("#fff06a", x - 10 * e, y - 8 * e, 4 * e, 3 * e); ret("#fff06a", x + 6 * e, y - 8 * e, 4 * e, 3 * e);
    if (personagem) {
      const X = 80 + (controle ? Math.sin(t * 1.1) * 17 : 0), Y = 107 + Math.sin(t * 9) * .8, k = controle ? Math.cos(t * 1.1) * 3 : 0;
      bola("#00000050", X, Y + 5, 27, 4); ret("#17171c", X - 24, Y - 5, 9, 10); ret("#17171c", X + 15, Y - 5, 9, 10); poli("#e8a81c", X - 24, Y - 2, X - 22, Y - 13, X + 22, Y - 13, X + 24, Y - 2); poli("#ffd23f", X - 22, Y - 13, X - 18 + k, Y - 19, X + 18 + k, Y - 19, X + 22, Y - 13); for (let i = 0; i < 11; i++) ret(i % 2 ? "#17171c" : "#ffffff", X - 22 + i * 4, Y - 8, 4, 2); ret("#d8261c", X - 23, Y - 12, 6, 3); ret("#d8261c", X + 17, Y - 12, 6, 3); ret("#ffffff", X - 6, Y - 5, 12, 4);
      ret("#3a2a22", X - 15 + k, Y - 21, 30, 3); bola("#f2c49a", X - 8 + k, Y - 25, 4, 4); poli("#3fd05a", X - 13 + k, Y - 26, X - 11 + k, Y - 33, X - 7 + k, Y - 29, X - 4 + k, Y - 34, X - 3 + k, Y - 26); bola("#8a5a3a", X + 8 + k, Y - 24, 4, 4); poli("#2b1a14", X + 4 + k, Y - 25, X + 5 + k, Y - 30, X + 12 + k, Y - 29, X + 12 + k, Y - 24); if (Math.sin(t * 3) > 0) ret("#8a5a3a", X + 13 + k, Y - 33, 2, 9);
      if (Math.abs(k) > 1.6) for (let i = 0; i < 5; i++) bola("#ffffffb0", X - 26 - i * 5 * Math.sign(k), Y + 3 - i, 4 - i * .4, 3);
    }
    // Seta verde no alto
    const s = Math.sin(t * .5) * .5; g.save(); g.translate(80, 19); g.rotate(s); poli("#0f6a24", -5, 11, -5, -1, -12, -1, 0, -13, 12, -1, 5, -1, 5, 11); poli("#3fe05a", -4, 10, -4, -2, -9, -2, 0, -11, 9, -2, 4, -2, 4, 10); poli("#b8ffc0", -9, -2, 0, -11, 1, -7, -4, -2); g.restore();
  };
}

registrar("taxi", { tamanho: [L, A], cena, placar: ({ contorno }, t) => { contorno(`$${(482 + Math.floor(t * 3) * 7) % 9999}`, 6, 6, "#fff06a", 2); contorno(String(60 - Math.floor(t % 60)).padStart(2, "0"), 138, 6, "#ff6a4a", 2); } });
