// NiGHTS into Dreams: um bobo da corte voa de noite por dentro de argolas, por cima de um vale de sonho.
import { registrar } from "../tela.js";

const L = 160, A = 120, ciclo = (v, n) => ((v % n) + n) % n;
const lugar = (t) => [64 + Math.sin(t * .9) * 16 + Math.sin(t * 2.1) * 8, 54 + Math.sin(t * 1.3) * 22 + Math.cos(t * 2.6) * 6];

function cena({ g, ret, poli, bola }) {
  const estrela = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 10; i++) g.lineTo(x + Math.cos(i * .628 - 1.57) * (i % 2 ? r * .42 : r), y + Math.sin(i * .628 - 1.57) * (i % 2 ? r * .42 : r)); g.fill(); };
  const argola = (x, y, passou, atras) => { g.lineWidth = 3; g.strokeStyle = passou ? "#fff7c0" : "#f3b62e"; g.beginPath(); g.ellipse(x, y, 6, 13, 0, atras ? Math.PI / 2 : -Math.PI / 2, atras ? Math.PI * 1.5 : Math.PI / 2); g.stroke(); g.lineWidth = 1; g.strokeStyle = "#ffffff"; g.beginPath(); g.ellipse(x - .6, y, 5, 12, 0, atras ? Math.PI / 2 : -Math.PI / 2, atras ? Math.PI * 1.5 : Math.PI / 2); g.stroke(); };
  return (t, { controle, personagem }) => {
    const v = controle ? t : 1, c = g.createLinearGradient(0, 0, 0, 92); [[0, "#1c1450"], [.45, "#4a2f96"], [.8, "#d06ab8"], [1, "#ffc48a"]].forEach(([p, q]) => c.addColorStop(p, q)); g.fillStyle = c; g.fillRect(0, 0, L, 94);
    for (let i = 0; i < 26; i++) { const b = Math.sin(t * 2 + i * 1.7); if (b > -.4) ret(b > .5 ? "#ffffff" : "#c8b8ff", (i * 53) % 158, (i * 29) % 56, i % 5 ? 1 : 2, i % 5 ? 1 : 2); }
    bola("#fff2c4", 126, 26, 17, 17); bola("#ffe08a", 126, 26, 14.6, 14.6); bola("#f6c75e", 121, 22, 3.4, 3); bola("#f6c75e", 131, 31, 4, 3); bola("#f6c75e", 129, 19, 2, 2);
    const mv = (x, k, n) => ciclo(x - v * k + 40, n) - 40;
    [[0, 34, 26], [60, 40, 34], [130, 30, 24], [190, 44, 36]].forEach(([x, l, h]) => { const q = mv(x, 9, 240); g.fillStyle = "#6a3f9e"; g.beginPath(); g.ellipse(q, 96, l, h, 0, Math.PI, 0); g.fill(); g.fillStyle = "#8a58be"; g.beginPath(); g.ellipse(q - 6, 96, l * .6, h * .84, 0, Math.PI, 0); g.fill(); });
    // Torre do relógio torta, como nos sonhos
    const q = mv(150, 16, 260); poli("#3a2470", q - 9, 96, q - 5, 52, q + 7, 50, q + 9, 96); poli("#e0588e", q - 8, 53, q + 3, 32, q + 10, 50); bola("#fff2c4", q + 1, 62, 5, 5); ret("#3a2470", q + 1, 58, 1, 5); ret("#3a2470", q + 1, 62, 4, 1); ret("#ffd98a", q - 2, 76, 3, 5); ret("#ffd98a", q + 3, 84, 3, 5);
    ret("#2f9a6a", 0, 92, L, A - 92); ret("#6ed08a", 0, 92, L, 2); for (let i = 0; i < 14; i++) { const x = mv(i * 17, 44, 238), y = 97 + (i * 7) % 18; ret("#1f7a56", x, y, 10, 2); ret(["#ff8fc4", "#fff06a", "#ffffff"][i % 3], x + 3, y - 3, 2, 2); }
    [[20, 9], [100, 12], [180, 8]].forEach(([x, r]) => { const p = mv(x, 44, 250); ret("#5a3a2a", p, 92, 3, 12); bola("#c86ad8", p + 1, 90, r, r * .8); bola("#e89af0", p - 2, 87, r * .5, r * .36); });
    const aros = [0, 1, 2, 3].map((i) => { const x = mv(i * 64 + 30, 46, 256); return [x, 54 + Math.sin(i * 2.4 + Math.floor((v * 46 + i * 64) / 256)) * 20]; }); aros.forEach(([x, y]) => argola(x, y, x < 66, true));
    if (personagem) {
      for (let i = 16; i > 0; i--) { const [x, y] = lugar(v - i * .055); estrela(x - i * 3.4, y + Math.sin(i * 3) * 2, Math.max(1, 4.2 - i * .2), ["#fff7c0", "#ff9ad8", "#9ad8ff"][i % 3]); }
      const [x, y] = lugar(v), [x2, y2] = lugar(v + .05); g.save(); g.translate(x, y); g.rotate(Math.max(-.7, Math.min(.7, Math.atan2(y2 - y, x2 - x + 3))));
      const b = Math.sin(t * 8) * 2; poli("#5a1f9e", -14, -1 + b, -4, -4, -3, 3, -15, 4 + b); poli("#7a35c8", -5, -5, 6, -4, 7, 3, -4, 4); ret("#fff0c0", 3, -4, 2, 8); poli("#ffffff", 5, 1, 15, 3, 15, 5, 5, 4); bola("#f6cda4", 9, -5, 4.4, 4.2); poli("#7a35c8", 5, -7, 13, -8, 6, -16 + b, -4, -18 + b, 3, -10); poli("#b05af0", 6, -7, 13, -8, 14, -15, 20, -19 - b, 16, -8); bola("#ffd23f", -4, -18 + b, 1.6, 1.6); bola("#ffd23f", 20, -19 - b, 1.6, 1.6); ret("#2a5ac8", 10, -6, 2, 2);
      g.restore();
    }
    aros.forEach(([x, y]) => argola(x, y, x < 66, false));
  };
}

registrar("sonho", { tamanho: [L, A], cena, placar: ({ contorno }, t) => { contorno(String(118 - Math.floor(t % 118)), 73, 5, "#ffffff", 2); contorno(`LINK ${1 + Math.floor(t / 1.4) % 24}`, 6, 108, "#fff06a", 2); } });
