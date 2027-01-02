// Alex Kidd in Miracle World: um menino de punho grande quebra blocos e junta sacos de dinheiro.
import { registrar } from "../tela.js";

const L = 160, A = 120, CHAO = 98, VOLTA = 288, BLOCOS = [52, 92, 104, 150, 196, 208, 256];
const ciclo = (v, n) => ((v % n) + n) % n;

function cena({ ret, poli, bola, contorno }) {
  const morro = (x, y, l, h, c, luz) => { poli(c, x - l, y, x - l * .55, y - h * .8, x - l * .1, y - h, x + l * .3, y - h * .9, x + l * .7, y - h * .45, x + l, y); poli(luz, x - l * .55, y - h * .8, x - l * .1, y - h, x + l * .1, y - h * .95, x - l * .3, y - h * .5); };
  const bloco = (x, y) => { ret("#5a2a0c", x, y, 12, 12); ret("#d9842e", x + 1, y + 1, 10, 10); ret("#f6b85a", x + 1, y + 1, 10, 2); poli("#fff3b0", x + 6, y + 2, x + 7.6, y + 5, x + 10, y + 5.4, x + 8, y + 7.4, x + 8.6, y + 10, x + 6, y + 8.6, x + 3.4, y + 10, x + 4, y + 7.4, x + 2, y + 5.4, x + 4.4, y + 5); };
  const saco = (x, y) => { bola("#5a3a10", x, y - 4, 5.4, 5); bola("#f3d03e", x, y - 4, 4.4, 4); ret("#5a3a10", x - 3, y - 10, 6, 2); ret("#f3d03e", x - 2, y - 11, 4, 2); ret("#8a5a14", x - 1, y - 6, 2, 4); };
  const menino = (x, y, passo, soco) => {
    const p = passo ? 2 : 0; ret("#8a3a1c", x + 2 - p, y - 3, 4, 3); ret("#8a3a1c", x + 7 + p, y - 3, 4, 3); ret("#fffdf0", x + 2, y - 6, 9, 3);
    ret("#d8331f", x + 1, y - 12, 11, 6); ret("#f3d03e", x + 5, y - 12, 3, 6); bola("#f6c49a", x + 6.5, y - 18, 6.5, 6); bola("#f6c49a", x, y - 18, 2.4, 3.4); bola("#d98a5a", x, y - 18, 1.2, 2); poli("#2b1a14", x, y - 20, x + 1, y - 26, x + 5, y - 24, x + 8, y - 27, x + 10, y - 23, x + 13, y - 22, x + 11, y - 20);
    ret("#17131a", x + 8, y - 19, 2, 3); ret("#17131a", x + 11, y - 19, 1, 3); if (soco) { bola("#3a1a0c", x + 19, y - 10, 6, 5.4); bola("#f6c49a", x + 19, y - 10, 5, 4.4); ret("#d98a5a", x + 17, y - 11, 5, 1); ret("#f6c49a", x + 11, y - 12, 5, 4); } else bola("#f6c49a", x + 12, y - 9, 2.6, 2.4);
  };
  return (t, { controle, personagem }) => {
    const anda = controle ? t * 21 : 30, x0 = ciclo(anda, VOLTA), eu = x0 + 38;
    ret("#6cc6f7", 0, 0, L, CHAO); ret("#a6e2ff", 0, 52, L, 26); [[20, 14], [90, 24], [140, 10], [220, 20]].forEach(([x, y]) => { const q = ciclo(x - anda * .16 + 40, 260) - 40; bola("#ffffff", q, y, 12, 5); bola("#ffffff", q + 9, y + 2, 10, 4); bola("#d9f2ff", q + 2, y + 4, 12, 2.4); });
    [[0, 34, 30], [70, 44, 40], [150, 36, 32], [215, 46, 42]].forEach(([x, l, h]) => morro(ciclo(x - anda * .34 + 60, 280) - 60, CHAO, l, h, "#3f9a7c", "#7fcfa8"));
    [[24, 26, 16], [110, 30, 20], [180, 26, 15]].forEach(([x, l, h]) => morro(ciclo(x - anda * .6 + 50, 250) - 50, CHAO, l, h, "#2f8a3a", "#74cc4e"));
    ret("#7a4a1c", 0, CHAO, L, A - CHAO); ret("#58c83c", 0, CHAO, L, 5); ret("#b0f07a", 0, CHAO, L, 1); for (let i = 0; i < 12; i++) { const x = ciclo(i * 17 - anda, 204) - 20; ret("#a06a2e", x, CHAO + 9 + (i % 2) * 7, 9, 4); ret("#5a3412", x, CHAO + 13 + (i % 2) * 7, 9, 1); ret("#2f8a2a", x + 6, CHAO + 5, 3, 2); }
    let bate = false;
    BLOCOS.forEach((bx, i) => {
      const d = ciclo(bx - x0, VOLTA), x = d > 230 ? d - VOLTA : d, falta = x + 0 - 38 - 15, quebrou = controle && falta < 0; if (controle && falta < 9 && falta > -7) bate = true;
      if (!quebrou) { bloco(x, CHAO - 12); if (i % 2) bloco(x, CHAO - 24); return; }
      const f = Math.min(1, -falta / 14); if (f < 1) [[-8, -20], [6, -26], [12, -12], [-3, -9]].forEach(([a, b]) => ret("#d9842e", x + 5 + a * f, CHAO - 8 + b * f * (1.8 - f), 4, 4));
      if (i % 2 && f < .95) saco(x + 6, CHAO - 8 * Math.sin(f * 3.1) - 1);
    });
    if (personagem) menino(38, CHAO, controle && Math.floor(t * 7) % 2, bate);
    const vx = ciclo(170 - t * 30, 230) - 30, vy = 48 + Math.sin(t * 3) * 7; bola("#8a2a8a", vx, vy, 6, 4); poli("#c86ad0", vx - 2, vy - 2, vx + 2, vy - (Math.floor(t * 6) % 2 ? 10 : -7), vx + 6, vy - 1); poli("#f3d03e", vx - 6, vy - 1, vx - 11, vy + 1, vx - 6, vy + 2); ret("#ffffff", vx - 4, vy - 2, 2, 2);
  };
}

registrar("kidd", { tamanho: [L, A], cena, placar: ({ contorno }, t) => { contorno(`$ ${String(340 + Math.floor(t / 2.6) * 20)}`, 6, 6, "#fff3b0", 2); contorno("3", 144, 6, "#ffffff", 2); } });
