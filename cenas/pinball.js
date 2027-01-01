// Pinball Challenge: apesar do nome, é um jogo de quebrar tijolos. O aparelho pinta cada faixa da tela com um fundo claro
// e só usa vermelho, verde e azul por cima. A partida é calculada uma vez, quando o arquivo abre.
import { registrar } from "../tela.js";

const L = 160, A = 120, COL = 8, LIN = 4, X0 = 16, Y0 = 36, LW = 16, LH = 8, CHAO = 104, RAQ = 24, FPS = 60;
const COR = { cinza: "#dfe2da", azul: "#cfd2ff", verde: "#a9f2b8", r: "#f02f50", g: "#06a84e", b: "#4a3ff0" }, FILAS = ["r", "b", "g", "r"];
const acaso = (i) => { const s = Math.sin(i * 73.3 + 5.1) * 43758.5453; return s - Math.floor(s); };
// Onde a bola vai cair, contando as batidas nas laterais
const dobra = (x) => { const w = L - X0 * 2 - 4, v = (((x - X0) % (2 * w)) + 2 * w) % (2 * w); return X0 + (v < w ? v : 2 * w - v); };

// modo: "normal", "parada" (o controle não responde) ou "sozinha" (a raquete escorrega para o lado)
function simula(modo, semente, dura) {
  const passos = [], quebra = Array(COL * LIN).fill(Infinity), pontos = [[0, 0]], bolas = [[0, 3]]; let n = semente * 30, x = 70, y = 76, vx = 44, vy = 74, m = modo === "parada" ? 50 : 80, mira = .5, espera = 0, soma = 0, faltam = COL * LIN, vidas = 3;
  for (let i = 0; i < dura * FPS && faltam > 3; i++) {
    const t = i / FPS, d = 1 / FPS;
    if (modo !== "parada") { const cai = dobra(x + vx * Math.max(0, (CHAO - 4 - y) / vy)) + 2 + mira * 9, solta = modo === "sozinha" && t % 3.4 > 1.1, alvo = solta ? 200 : vy > 0 ? cai : 80 + (x - 80) * .45; m += Math.max(-150 * d, Math.min((solta ? 62 : 150) * d, alvo - m)); m = Math.max(X0 + RAQ / 2, Math.min(L - X0 - RAQ / 2, m)); }
    if (espera > 0) { espera -= d; if (espera <= 0) { x = 50 + acaso(n++) * 60; y = 76; vx = (acaso(n++) > .5 ? 1 : -1) * 44; vy = 74; } passos.push(-9, -9, m); continue; }
    x += vx * d; y += vy * d; if (x < X0) { x = X0; vx = Math.abs(vx); } if (x > L - X0 - 4) { x = L - X0 - 4; vx = -Math.abs(vx); } if (y < 24) { y = 24; vy = Math.abs(vy); }
    const c = Math.floor((x + 2 - X0) / LW), l = Math.floor((y + 2 - Y0) / LH), q = l * COL + c; if (l >= 0 && l < LIN && quebra[q] === Infinity) { quebra[q] = t; vy = -vy; soma += (LIN - l) * 2 - 1; faltam--; pontos.push([t, soma]); }
    if (vy > 0 && y > CHAO - 4 && y < CHAO + 2 && Math.abs(x + 2 - m) < RAQ / 2 + 2) { y = CHAO - 4; vy = -Math.min(98, Math.abs(vy) + 1.2); vx = (x + 2 - m) / (RAQ / 2) * 62 + vx * .35; mira = (acaso(n++) - .5) * 2; }
    if (y > A) { espera = .9; vidas = vidas > 1 ? vidas - 1 : 3; bolas.push([t, vidas]); } passos.push(x, y, m);
  }
  return { passos: Float32Array.from(passos), quebra, pontos, bolas, total: passos.length / 3 / FPS + 1.4 };
}
const JOGOS = { normal: simula("normal", 2, 60), parada: simula("parada", 6, 24), sozinha: simula("sozinha", 4, 30) };

registrar("pinball", { tamanho: [L, A], vazia: COR.verde, cheia: COR.b, cena: ({ ret, escrever }) => (t, { controle, personagem, placar, defeito }) => {
  if (defeito === "verde") { ret("#57d884", 0, 0, L, A); return; }
  // Ao ligar, ele mostra só "G?": está perguntando qual é o jogo
  if (defeito === "escolha") { ret(COR.cinza, 0, 0, L, A); if (t % 1.1 < .8) { escrever("G", 20, 84, COR.b, 4); [[38, 84, 12, 4], [46, 88, 4, 4], [42, 92, 8, 4], [42, 100, 4, 4]].forEach((q) => ret(COR.b, ...q)); } return; }
  const j = JOGOS[!controle ? "parada" : defeito === "sozinha" ? "sozinha" : "normal"], q = t % j.total, i = Math.min(j.passos.length / 3 - 1, Math.floor(q * FPS)) * 3, [x, y, m] = j.passos.subarray(i, i + 3), par = (v) => Math.round(v / 2) * 2, valor = (l) => l.findLast((p) => p[0] <= q)[1];
  ret(COR.cinza, 0, 0, L, 28); ret(COR.azul, 0, 28, L, 46); ret(COR.verde, 0, 74, L, A - 74);
  ret(COR.b, X0 - 4, 20, L - X0 * 2 + 8, 4); ret(COR.b, X0 - 4, 20, 4, A - 20); ret(COR.b, L - X0, 20, 4, A - 20);
  for (let l = 0; l < LIN; l++) for (let c = 0; c < COL; c++) if (j.quebra[l * COL + c] > q) ret(COR[FILAS[l]], X0 + c * LW + 1, Y0 + l * LH, LW - 2, LH - 2);
  if (personagem) { ret(COR.r, par(m - RAQ / 2), CHAO, RAQ, 4); if (q < j.total - 1.4) ret(COR.b, par(x), par(y), 4, 4); }
  if (placar) { escrever(String(valor(j.pontos)).padStart(3, "0"), X0 - 2, 6, COR.g, 2); escrever(String(valor(j.bolas)), L - X0 - 4, 6, COR.r, 2); }
} });
