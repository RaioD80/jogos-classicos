// Tetris: as peças caem, encaixam e a linha cheia some. A partida é uma só, e cada Game Boy mostra com as cores da tela dele.
import { registrar } from "../tela.js";

const L = 160, A = 144, COL = 10, LIN = 18, P = 8, X0 = 16, CAI = 1.15, SOME = .75;
// As casas de cada peça, [coluna, linha], contando de baixo para cima
const PECAS = [[[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [0, 1]], [[0, 0], [1, 0], [2, 0], [2, 1]]];
const GIROS = PECAS.map((peca) => { const lista = []; let c = peca; for (let i = 0; i < 4; i++) { const mx = Math.min(...c.map((p) => p[0])), my = Math.min(...c.map((p) => p[1])), n = c.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (!lista.some((q) => String(q) === String(n))) lista.push(n); c = c.map(([x, y]) => [y, -x]); } return lista; });
const pousa = (tab, forma, c) => { let y = LIN; while (forma.every(([x, l]) => y + l - 1 >= 0 && !(tab[y + l - 1]?.[c + x] >= 0))) y--; return y; };
const por = (tab, forma, c, y, n) => { const t = tab.map((l) => [...l]); forma.forEach(([x, l]) => { t[y + l][c + x] = n; }); return t; };

// Uma partida de verdade, calculada uma vez. A última coluna fica livre à espera da peça comprida, que some com quatro linhas.
let guardada = null;
function partida() {
  if (guardada) return guardada;
  let semente = 83; const sorte = (n) => { semente = (semente * 16807) % 2147483647; return semente % n; };
  let tab = Array.from({ length: LIN + 4 }, (_, l) => Array.from({ length: COL }, (_, c) => (c < 9 && (l < 4 || (l === 4 && c !== 3 && c !== 4 && c !== 7)) ? sorte(7) : -1))), inicio = 0, pontos = 48200, linhas = 86;
  const fila = [2, 5, 3, 0, 6, 1, 4, 2, 0, 5, 3, 1, 6, 4, 0, 2, 5, 1], passos = [];
  fila.forEach((n, i) => {
    let melhor = null; GIROS[n].forEach((forma, g) => { for (let c = 0; c + Math.max(...forma.map((p) => p[0])) < COL; c++) {
      const y = pousa(tab, forma, c), t = por(tab, forma, c, y, n), cheias = t.filter((l) => l.every((q) => q >= 0)).length, poco = forma.some(([x]) => c + x === 9), altos = Array.from({ length: 9 }, (_, a) => { let h = LIN; while (h && !(t[h - 1][a] >= 0)) h--; return h; });
      const vaos = altos.reduce((s, h, a) => s + t.slice(0, h).filter((l) => l[a] < 0).length, 0), degraus = altos.slice(1).reduce((s, h, a) => s + Math.abs(h - altos[a]), 0), nota = -altos.reduce((s, h) => s + h, 0) * .5 - vaos * 6 - degraus * .3 - (poco && cheias < 3 ? 40 : 0) + cheias * 12; if (!melhor || nota > melhor.nota) melhor = { nota, c, y, g };
    } });
    const antes = tab; tab = por(tab, GIROS[n][melhor.g], melhor.c, melhor.y, n); const cheias = tab.map((l, k) => (l.every((q) => q >= 0) ? k : -1)).filter((k) => k >= 0), junto = tab;
    passos.push({ ...melhor, n, antes, junto, cheias, inicio, pontos, linhas, proxima: fila[(i + 1) % fila.length] }); if (cheias.length) { tab = tab.filter((_, k) => !cheias.includes(k)); while (tab.length < LIN + 4) tab.push(Array(COL).fill(-1)); pontos += [0, 400, 1000, 3000, 12000][cheias.length]; linhas += cheias.length; }
    inicio += CAI + (cheias.length ? SOME : .08);
  });
  return (guardada = { passos, total: inicio });
}

// v: tom mais claro da tela; c: claro; m: escuro; e: o mais escuro. pecas: [cor, brilho, sombra] de cada uma, só na tela colorida.
const cena = ({ v, c, m, e, fundo = v, muro = m, reboco = c, painel = c, pecas }) => ({ ret, escrever }) => {
  const { passos, total } = partida();
  const casa = (n, x, y) => {
    if (pecas) { const [a, b, s] = pecas[n]; ret(s, x, y, 8, 8); ret(b, x, y, 7, 7); ret(a, x + 1, y + 1, 6, 6); ret(b, x + 2, y + 2, 2, 1); return; }
    ret(e, x, y, 8, 8); const [a, b] = [[m, v], [v, e], [c, e], [m, c], [c, v], [v, m], [m, e]][n]; ret(a, x + 1, y + 1, 6, 6);
    if (n === 0) { ret(b, x + 2, y + 2, 1, 1); ret(b, x + 5, y + 4, 1, 1); ret(b, x + 3, y + 5, 1, 1); } else if (n === 1) ret(b, x + 3, y + 3, 2, 2); else if (n === 2) { ret(v, x + 1, y + 1, 6, 1); ret(v, x + 1, y + 1, 1, 6); ret(b, x + 3, y + 3, 2, 2); } else if (n === 3) { ret(b, x + 1, y + 1, 3, 3); ret(b, x + 4, y + 4, 3, 3); } else if (n === 4) ret(b, x + 2, y + 2, 4, 4); else { ret(b, x + 2, y + 2, 4, 4); ret(n === 5 ? v : m, x + 3, y + 3, 2, 2); }
  };
  const tijolos = (x) => { ret(reboco, x, 0, 8, A); for (let y = 0; y < A; y += 8) { ret(muro, x, y, 7, 3); ret(muro, x, y + 4, 3, 3); ret(muro, x + 4, y + 4, 4, 3); } ret(e, x < X0 ? x + 7 : x, 0, 1, A); };
  const caixa = (x, y, w, h) => { ret(e, x, y, w, h); ret(v, x + 1, y + 1, w - 2, h - 2); ret(pecas ? c : m, x + 2, y + 2, w - 4, h - 4); ret(v, x + 3, y + 3, w - 6, h - 6); };
  const letra = pecas ? "#12183c" : e;
  return (t, { controle, personagem, placar }) => {
    const agora = controle ? t % total : t % CAI, p = passos.findLast((q) => q.inicio <= agora) ?? passos[0], f = agora - p.inicio;
    ret(painel, 0, 0, L, A); ret(fundo, X0, 0, COL * P, A); if (pecas) for (let x = 0; x < COL; x++) for (let y = 0; y < LIN; y++) if ((x + y) % 2) ret("#161c44", X0 + x * P, y * P, P, P); tijolos(8); tijolos(96); ret(pecas ? "#0d1230" : m, 0, 0, 8, A);
    const linha = (tab) => tab.forEach((l, y) => y < LIN && l.forEach((q, x) => q >= 0 && casa(q, X0 + x * P, A - (y + 1) * P)));
    if (f < CAI) {
      linha(p.antes); const g = controle && f > .2 ? p.g : 0, forma = GIROS[p.n][g], anda = controle ? Math.min(1, Math.max(0, (f - .15) / .45)) : 0, col = Math.round(3 + (p.c - 3) * anda), larg = Math.max(...forma.map((q) => q[0])), x = Math.max(0, Math.min(COL - 1 - larg, col)), chao = pousa(p.antes, forma, x), y = Math.max(chao, Math.round(LIN - 1 - (LIN - 1 - (controle ? p.y : chao)) * Math.min(1, f / (CAI - .12)) ** 1.4));
      if (personagem) forma.forEach(([a, b]) => { if (y + b < LIN) casa(p.n, X0 + (x + a) * P, A - (y + b + 1) * P); });
    } else { linha(p.junto); const v2 = (f - CAI) / SOME; p.cheias.forEach((k) => { if (Math.floor(v2 * 5) % 2 === 0) ret(pecas ? "#fffbe6" : m, X0, A - (k + 1) * P, COL * P, P); }); }
    caixa(107, 6, 50, 28); caixa(107, 38, 50, 23); caixa(107, 65, 50, 23); caixa(113, 94, 40, 42);
    if (placar) {
      const total2 = f > CAI && p.cheias.length ? p.pontos + [0, 400, 1000, 3000, 12000][p.cheias.length] : p.pontos, direita = (s, y) => escrever(s, 152 - s.length * 8, y, letra, 2);
      escrever("PONTOS", 120, 12, letra); direita(String(total2), 20); escrever("NÍVEL", 122, 44, letra); direita("9", 50); escrever("LINHAS", 120, 70, letra); direita(String(p.linhas + (f > CAI ? p.cheias.length : 0)), 76);
    }
    const prox = GIROS[p.proxima][0], pw = Math.max(...prox.map((q) => q[0])) + 1, ph = Math.max(...prox.map((q) => q[1])) + 1; prox.forEach(([a, b]) => casa(p.proxima, 133 - pw * 4 + a * P, 115 + ph * 4 - (b + 1) * P));
  };
};

const CORES = {
  tetris: { v: "#c3cc55", c: "#94a63a", m: "#4f6d2c", e: "#1d3a1e" }, // o verde do primeiro Game Boy
  tetrispb: { v: "#d9ddd2", c: "#a5aba0", m: "#5d635d", e: "#1d211c" }, // o cinza do Pocket
  tetrisluz: { v: "#8df2dc", c: "#4fc0ae", m: "#1f7a74", e: "#083a40" }, // o Light, com a luz acesa
  tetriscor: { v: "#fff8e0", c: "#7fa2ff", m: "#3a56c8", e: "#0b0f2a", fundo: "#10153a", muro: "#d8603a", reboco: "#7a2a1e", painel: "#2c46b8", pecas: [["#28c4ee", "#b8f4ff", "#0b6a94"], ["#ffcf26", "#fff4b0", "#a86f06"], ["#b45cf0", "#ecc8ff", "#5c1c98"], ["#3ed05a", "#c4ffc8", "#137a30"], ["#ff4b46", "#ffc4b4", "#961424"], ["#4a78ff", "#c0d4ff", "#1c34a4"], ["#ff962a", "#ffdca8", "#a44a08"]] },
};
Object.entries(CORES).forEach(([nome, cores]) => registrar(nome, { tamanho: [L, A], cena: cena(cores), vazia: cores.v, cheia: cores.e }));
