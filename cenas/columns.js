// Columns: trios de pedras preciosas caem entre colunas gregas. Três iguais em linha somem.
import { registrar } from "../tela.js";

const L = 160, A = 144, COL = 6, LIN = 13, P = 10, X0 = 50, FUNDO = 138, CAI = 1.6, SOME = .75;
const CORES = [["#ff3b4e", "#ffc4bc", "#7a0a26"], ["#2fd45a", "#d0ffd4", "#085a2c"], ["#3b7bff", "#cde2ff", "#10278a"], ["#ffd23a", "#fffbe0", "#96600a"], ["#c04bff", "#f6d8ff", "#4d0e80"]];
const FORMAS = [[3, 0, 7, 0, 10, 5, 7, 10, 3, 10, 0, 5], [1, 0, 9, 0, 10, 1, 10, 9, 9, 10, 1, 10, 0, 9, 0, 1], [5, 0, 10, 5, 5, 10, 0, 5], [2, 1, 8, 1, 10, 4, 5, 10, 0, 4], [3, 0, 7, 0, 10, 3, 10, 7, 7, 10, 3, 10, 0, 7, 0, 3]];

// Uma partida de verdade, calculada uma vez: cada trio vai para a coluna onde some mais pedra.
function partida() {
  let semente = 29; const sorte = (n) => { semente = (semente * 16807) % 2147483647; return semente % n; };
  const some = (t) => { const fora = new Set(); t.forEach((col, c) => col.forEach((q, l) => [[1, 0], [0, 1], [1, 1], [1, -1]].forEach(([a, b]) => { const fila = []; for (let i = 0; t[c + a * i]?.[l + b * i] === q; i++) fila.push(`${c + a * i},${l + b * i}`); if (fila.length > 2) fila.forEach((x) => fora.add(x)); }))); return fora; };
  const sem = (t, fora) => t.map((col, c) => col.filter((_, l) => !fora.has(`${c},${l}`))), por = (t, c, trio) => t.map((col, i) => (i === c ? [...col, ...trio] : [...col]));
  let t = Array.from({ length: COL }, () => []), pontos = 0, inicio = 0; for (let l = 0; l < 4; l++) for (let c = 0; c < COL; c++) for (let i = 0; i < 9; i++) { const n = por(t, c, [sorte(5)]); if (!some(n).size) { t = n; break; } }
  const passos = [], trios = Array.from({ length: 19 }, () => [sorte(5), sorte(5), sorte(5)]);
  for (let n = 0; n < 18; n++) {
    let melhor = null; for (let c = 0; c < COL; c++) for (let r = 0; r < 3; r++) { if (t[c].length + 3 > LIN - 3) continue; const trio = [0, 1, 2].map((i) => trios[n][(i + r) % 3]), nota = some(por(t, c, trio)).size * 10 - t[c].length; if (!melhor || nota > melhor.nota) melhor = { nota, c, r, trio }; }
    if (!melhor) break;
    const passo = { ...melhor, antes: t, inicio, sumiram: [], chega: t[melhor.c].length, proximo: trios[n + 1], pontos }; t = por(t, melhor.c, melhor.trio);
    for (let fora = some(t); fora.size; fora = some(t)) { passo.sumiram.push([t, fora]); t = sem(t, fora); pontos += fora.size * 30 * passo.sumiram.length; }
    passo.depois = t; inicio += CAI + passo.sumiram.length * SOME + .15; passos.push(passo);
  }
  return { passos, total: inicio };
}

function cena({ ret, poli, bola, escrever }) {
  const { passos, total } = partida(), pedra = (q, x, y, t = 1) => { const [c, l, s] = CORES[q], f = (k, dx = 0, dy = 0) => FORMAS[q].map((v, i) => (i % 2 ? y + 5 + dy + (v - 5) * k * t : x + 5 + dx + (v - 5) * k * t)); poli(s, ...f(1)); poli(c, ...f(.78)); poli(l, ...f(.36, -1.2 * t, -1.4 * t)); };
  const coluna = (x) => {
    ret("#8d7c58", x - 17, 56, 34, 5); ret("#f7eed6", x - 17, 56, 34, 3); ret("#b9a67c", x - 14, 61, 28, 5); ret("#ece0c0", x - 14, 61, 28, 2); [-13, 13].forEach((d) => { bola("#f7eed6", x + d, 65, 5, 5); bola("#8d7c58", x + d, 65, 3, 3); bola("#f7eed6", x + d, 65, 1.4, 1.4); });
    ret("#d8c9a2", x - 11, 66, 22, 62); for (let i = 0; i < 5; i++) { ret("#fbf4e0", x - 10 + i * 4.4, 66, 2, 62); ret("#a08e64", x - 7 + i * 4.4, 66, 1, 62); } ret("#8d7c58", x - 11, 66, 22, 1);
    ret("#ece0c0", x - 14, 128, 28, 4); ret("#b9a67c", x - 14, 131, 28, 2); ret("#f7eed6", x - 17, 133, 34, 4); ret("#8d7c58", x - 17, 137, 34, 1);
  };
  return (t, { controle, personagem, placar }) => {
    const agora = controle ? t % total : 0, p = passos.findLast((q) => q.inicio <= agora) ?? passos[0], f = agora - p.inicio;
    ["#241a5c", "#34237a", "#4b2f94", "#6b43a8", "#9560b4", "#c98ab4", "#f0bca0"].forEach((c, i) => ret(c, 0, i * 21, L, 21)); [[12, 9], [40, 20], [118, 6], [150, 26], [30, 40], [128, 44]].forEach(([x, y]) => ret("#e9dcff", x, y, 1, 1));
    ret("#3b6a50", 0, 126, L, 18); poli("#2f5a48", 0, 128, 26, 112, 60, 126, 110, 110, 160, 126, 160, 132, 0, 132); ret("#27483a", 0, 138, L, 6);
    coluna(24); coluna(136);
    ret("#6a4a12", X0 - 4, 4, 68, 138); ret("#f0c95a", X0 - 3, 5, 66, 136); ret("#8a6218", X0 - 2, 6, 64, 134); ret("#0b0a1e", X0 - 1, 7, 62, 132); for (let c = 1; c < COL; c++) ret("#17153a", X0 + c * P, 8, 1, 130);
    const lugar = (c, l) => [X0 + c * P, FUNDO - (l + 1) * P], desenha = (tab, fora, forca) => tab.forEach((col, c) => col.forEach((q, l) => { const [x, y] = lugar(c, l); if (fora?.has(`${c},${l}`)) { if (forca > .45) pedra(q, x, y, Math.max(.1, 2 - forca * 2)); else { ret("#fffbe0", x, y, 10, 10); pedra(q, x, y, .8); } } else pedra(q, x, y); }));
    if (f < CAI) {
      desenha(p.antes); const anda = Math.min(1, Math.max(0, (f - .2) / .5)), c = controle ? Math.round(2 + (p.c - 2) * anda) : 2, chega = controle ? p.chega : p.antes[2].length, queda = controle ? Math.min(1, f / (CAI - .1)) : (t * .3) % 1, topo = FUNDO - (chega + 3) * P, y = Math.min(topo, 8 + Math.round((topo - 8) * queda ** 1.5 / 5) * 5), vira = controle && f < .75 ? Math.floor(f / .25) : 3;
      if (personagem) [2, 1, 0].forEach((i, k) => pedra(p.trio[(i + vira) % 3], X0 + c * P, y + k * P));
    } else { const n = Math.floor((f - CAI) / SOME), s = p.sumiram[n]; if (s) desenha(s[0], s[1], (f - CAI) / SOME - n); else desenha(p.depois); }
    ret("#6a4a12", 15, 14, 18, 38); ret("#f0c95a", 16, 15, 16, 36); ret("#0b0a1e", 18, 17, 12, 32); [2, 1, 0].forEach((i, k) => pedra(p.proximo[i], 19, 18 + k * P)); 
    if (placar) { escrever("VEM", 18, 7, "#fff3c8"); escrever("PONTOS", 125, 12, "#fff3c8"); const n = String(f > CAI ? p.pontos + p.sumiram.length * 90 : p.pontos); escrever(n, 137 - n.length * 4, 20, "#ffffff", 2); escrever("FASE", 129, 36, "#fff3c8"); escrever("3", 133, 43, "#ffffff", 2); }
  };
}

registrar("columns", { tamanho: [L, A], cena });
