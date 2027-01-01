// Come-Come: os pontinhos fogem, e o último corre tanto quanto o bichinho. Cada fase é calculada uma vez, casa por casa.
import { registrar } from "../tela.js";

const L = 160, A = 120, NC = 9, NL = 7, CW = 16, CH = 14, X0 = 8, Y0 = 5, PASSO = .25, MEIO = 31; // MEIO: a casa dos monstros
const RUMOS = [[0, -1, 1], [1, 0, 2], [0, 1, 4], [-1, 0, 8]]; // para cima, direita, baixo e esquerda, com o bit de cada um
const sorteador = (s) => () => (s = (s * 48271) % 2147483647) / 2147483647;

/** Labirinto espelhado e sem beco sem saída. Cada casa guarda por onde dá para passar. */
function labirinto(semente) {
  const r = sorteador(semente), m = Array(NC * NL).fill(0), abre = (i, d) => { const x = i % NC, y = Math.floor(i / NC), [dx, dy, b] = RUMOS[d], j = (y + dy) * NC + x + dx; if (i === MEIO || j === MEIO) return; m[i] |= b; m[j] |= RUMOS[(d + 2) % 4][2]; };
  const par = (i, d) => { const x = i % NC, y = Math.floor(i / NC); abre(i, d); abre(y * NC + NC - 1 - x, d % 2 ? 4 - d : d); }, dentro = (x, y) => x >= 0 && x <= 4 && y >= 0 && y < NL && y * NC + x !== MEIO;
  const visto = new Set([0]), pilha = [0]; while (pilha.length) { const i = pilha.at(-1), x = i % NC, y = Math.floor(i / NC), v = [0, 1, 2, 3].filter((d) => { const a = x + RUMOS[d][0], b = y + RUMOS[d][1]; return dentro(a, b) && !visto.has(b * NC + a); }); if (!v.length) { pilha.pop(); continue; } const d = v[Math.floor(r() * v.length)], j = (y + RUMOS[d][1]) * NC + x + RUMOS[d][0]; par(i, d); visto.add(j); pilha.push(j); }
  for (let y = 0; y < NL; y++) for (let x = 0; x <= 4; x++) { const i = y * NC + x; if (i === MEIO) continue; for (let n = 0; n < 9 && [1, 2, 4, 8].filter((b) => m[i] & b).length < 2; n++) { const d = Math.floor(r() * 4), a = x + RUMOS[d][0], b = y + RUMOS[d][1]; if (dentro(a, b)) par(i, d); } }
  return m;
}
const vizinhos = (m, i) => [0, 1, 2, 3].filter((d) => m[i] & RUMOS[d][2]).map((d) => [d, i + RUMOS[d][0] + RUMOS[d][1] * NC]);
function distancias(m, de, fecha = () => false) { const d = Array(NC * NL).fill(99), fila = [de]; d[de] = 0; while (fila.length) { const i = fila.shift(); vizinhos(m, i).forEach(([, j]) => { if (d[j] > 90 && !fecha(j)) { d[j] = d[i] + 1; fila.push(j); } }); } return d; }

/** Uma fase inteira. Devolve null se o bichinho for pego. */
export function fase(semente, teto = 190) {
  const m = labirinto(semente), r = sorteador(semente * 7 + 3), eu = { i: 49, d: 1 }, pontos = [[0, 0], [1, 0], [7, 0], [8, 0], [0, 6], [1, 6], [7, 6], [8, 6], [0, 3], [8, 3], [3, 1], [5, 1]].map(([x, y], n) => ({ i: y * NC + x, d: Math.floor(r() * 4), forte: [0, 3, 4, 7].includes(n), some: 999 }));
  const monstros = [22, 30, 32].map((i, n) => ({ i, d: n % 4, some: 0 })), quadros = []; let forca = 0, t = 0, comidos = 0;
  const anda = (o, escolha) => { const v = vizinhos(m, o.i), q = v.filter(([d]) => d !== (o.d + 2) % 4), s = (q.length ? q : v), [d, i] = escolha ? s.reduce((a, b) => (escolha(b[1]) < escolha(a[1]) ? b : a)) : s.find(([d]) => d === o.d && r() > .3) ?? s[Math.floor(r() * s.length)]; o.d = d; o.i = i; };
  for (; t < teto; t++) {
    quadros.push({ eu: { ...eu }, pontos: pontos.map((p) => ({ i: p.i, vivo: p.some > t, forte: p.forte })), monstros: monstros.map((q) => ({ i: q.i, d: q.d, olhos: q.some > t })), forca, comidos });
    const vivos = pontos.filter((p) => p.some > t); if (!vivos.length) return { m, quadros, total: t };
    const perigo = monstros.filter((q) => q.some <= t), perto = (i) => !forca && perigo.some((q) => q.i === i || vizinhos(m, q.i).some(([, j]) => j === i)), antes = eu.i, d = distancias(m, eu.i, perto), alvo = (forca > 3 ? [...perigo, ...vivos] : vivos).reduce((a, b) => (d[b.i] < d[a.i] ? b : a));
    if (d[alvo.i] < 90 && d[alvo.i] > 0) { const volta = distancias(m, alvo.i, perto), [q, i] = vizinhos(m, eu.i).reduce((a, b) => (volta[b[1]] < volta[a[1]] ? b : a)); eu.d = q; eu.i = i; }
    else { const longe = perigo.map((q) => distancias(m, q.i)), nota = (i) => Math.min(...longe.map((q) => q[i])), [q, i] = vizinhos(m, eu.i).reduce((a, b) => (nota(b[1]) > nota(a[1]) ? b : a)); if (nota(i) >= nota(eu.i)) { eu.d = q; eu.i = i; } }
    const ritmo = vivos.length > 7 ? 4 : vivos.length > 3 ? 3 : vivos.length > 1 ? 2 : 1, de = monstros.map((q) => q.i), dp = pontos.map((p) => p.i), passa = (o, era) => o.i === eu.i || (o.i === antes && era === eu.i);
    vivos.forEach((p, n) => { if ((t + n) % ritmo === 0) anda(p); });
    monstros.forEach((q, n) => { if (q.some > t) { q.i = MEIO; return; } if (q.i === MEIO) { q.i = [22, 30, 32][n]; return; } if ((t + n) % (forca ? 2 : 5) === 0 && (forca || (t + n) % 5 === 0)) return; const p = distancias(m, eu.i); anda(q, r() > .45 ? (i) => (forca ? -p[i] : p[i]) : null); });
    pontos.forEach((p, n) => { if (p.some > t && passa(p, dp[n])) { p.some = t + 1; comidos += p.forte ? 3 : 1; if (p.forte) forca = 22; } });
    for (const [n, q] of monstros.entries()) if (q.some <= t && q.i !== MEIO && passa(q, de[n])) { if (!forca) return null; q.some = t + 14; comidos += 5; }
    forca = Math.max(0, forca - 1);
  }
  return null;
}

const FASES = [[6011, "#8a5af0", "#ffd23f"], [7072, "#2fa8c4", "#ff8ad8"]].map(([s, parede, casa]) => ({ ...fase(s), parede, casa })), FIM = 2.2;
const VOLTA = FASES.reduce((s, f) => s + f.total * PASSO + FIM, 0);
const MONSTROS = ["#ff5a48", "#ffb02e", "#4fe07a"];
const lugar = (i) => [X0 + (i % NC) * CW + CW / 2, Y0 + Math.floor(i / NC) * CH + CH / 2];
const entre = (a, b, v) => { const [x, y] = lugar(a), [p, q] = lugar(b); return Math.abs(p - x) + Math.abs(q - y) > CW * 1.2 ? [x, y] : [Math.round(x + (p - x) * v), Math.round(y + (q - y) * v)]; };

const cena = (semCor) => ({ g, ret, bola, escrever }) => (t, { controle, personagem, placar }) => {
  let q = t % VOLTA, f = FASES[0]; for (f of FASES) { const d = f.total * PASSO + FIM; if (q < d) break; q -= d; }
  const n = Math.min(f.total, Math.floor(q / PASSO)), v = n === f.total ? 0 : q / PASSO - n, a = f.quadros[n], b = f.quadros[n + 1] ?? a, fim = n === f.total, parede = fim && Math.floor(q * 4) % 2 ? "#f4f6ff" : f.parede;
  ret("#08080c", 0, 0, L, A);
  // Paredes: uma linha onde não dá para passar
  for (let i = 0; i < NC * NL; i++) { const x = X0 + (i % NC) * CW, y = Y0 + Math.floor(i / NC) * CH, c = i === MEIO ? f.casa : parede; if (i === MEIO) continue; if (!(f.m[i] & 1)) ret(c, x - 1, y - 1, CW + 2, 2); if (!(f.m[i] & 8)) ret(c, x - 1, y - 1, 2, CH + 2); if (!(f.m[i] & 2)) ret(c, x + CW - 1, y - 1, 2, CH + 2); if (!(f.m[i] & 4)) ret(c, x - 1, y + CH - 1, CW + 2, 2); }
  { const [x, y] = [X0 + 4 * CW, Y0 + 3 * CH], vao = Math.floor(t / 1.6) % 4; [[x - 1, y - 1, CW + 2, 2], [x + CW - 1, y - 1, 2, CH + 2], [x - 1, y + CH - 1, CW + 2, 2], [x - 1, y - 1, 2, CH + 2]].forEach(([p, r, w, h], i) => ret(i === vao ? "#08080c" : f.casa, p, r, w, h)); }
  if (!personagem) return;
  a.pontos.forEach((p, i) => { if (!p.vivo || (b !== a && !b.pontos[i].vivo && v > .7)) return; const [x, y] = entre(p.i, b.pontos[i].i, v); if (p.forte) ret(Math.floor(t * 3) % 2 ? "#ffe14a" : "#ff6ad8", x - 2, y - 2, 4, 4); else ret("#f4f6ff", x - 2, y - 1, 4, 2); });
  a.monstros.forEach((m, i) => {
    const [x, y] = m.olhos || b.monstros[i].olhos ? lugar(m.i) : entre(m.i, b.monstros[i].i, v), c = a.forca ? (a.forca < 7 && Math.floor(t * 4) % 2 ? "#f4f6ff" : "#c05af0") : MONSTROS[i]; if (m.olhos && m.i !== MEIO) return;
    if (!m.olhos) { const s = Math.floor(t * 5) % 2; bola(c, x, y - .5, 4, 3.6); [[-5, 1], [4, -1]].forEach(([p, l]) => { ret(c, x + p, y - 6, 2, 2); ret(c, x + p + l, y - 4, 2, 2); }); [[-6 + s, 3], [-3, 4 - s], [1, 3 + s], [5 - s, 3]].forEach(([p, r]) => { ret(c, x + p, y + r, 2, 3); ret(c, x + Math.round(p * .6), y + 2, 2, 2); }); } [-2, 2].forEach((p) => { ret("#ffffff", x + p - 1, y - 2, 2, 3); ret("#1a1a2a", x + p - 1 + (m.d === 1 ? 1 : 0), y - 1, 1, 1); });
  });
  // O bichinho azul, com duas antenas. Sem controle, ele fica subindo contra a parede.
  const [x, y] = controle ? entre(a.eu.i, b.eu.i, v) : [lugar(1)[0], lugar(1)[1]], d = controle ? b.eu.d : 0, [dx, dy] = RUMOS[d], boca = Math.abs(Math.sin(t * 9)) * 3.4, azul = "#3f9cff";
  [-3, 3].forEach((p) => { ret(azul, x + p - (dy ? 0 : dx), y - 7, 1, 3); ret("#9fd0ff", x + p - (dy ? 0 : dx), y - 7, 1, 1); }); bola(azul, x, y, 5.4, 5); if (dx) { ret("#08080c", dx > 0 ? x + 1 : x - 6, y + .6 - boca / 2, 6, boca); ret("#ffffff", x + dx * 1 - 1, y - 3, 2, 2); ret("#10142a", x + dx * 1 - (dx > 0 ? 0 : 1), y - 3, 1, 2); }
  else { ret("#08080c", x - boca / 1.4, dy > 0 ? y + 1 : y - 6, boca * 1.4, 5); [-3, 2].forEach((p) => { ret("#ffffff", x + p - 0, y - (dy > 0 ? 2 : -1), 2, 2); ret("#10142a", x + p, y - (dy > 0 ? 1 : -1), 1, 1); }); }
  if (placar) { escrever(String(a.comidos).padStart(4, "0"), 12, 108, "#8ef07a", 2); escrever("0061 ANA", 88, 108, "#ffb02e", 2); }
  if (semCor) { g.globalCompositeOperation = "saturation"; ret("#808080", 0, 0, L, A); g.globalCompositeOperation = "source-over"; }
};
registrar("comecome", { tamanho: [L, A], cena: cena(false) });
registrar("comecomepb", { tamanho: [L, A], cena: cena(true) }); // para a tela em preto e branco do G7200
