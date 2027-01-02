// Mine Storm, o jogo que vem dentro do Vectrex. A tela dele não tem quadradinhos: um raio desenha linhas de luz, como uma caneta.
// A partida é calculada uma vez, quando o arquivo abre. As minas andam sempre em linha reta, e só a nave precisa de um ponto por quadro.
import { registrar } from "../tela.js";

const L = 240, A = 320, M = 14, CX = L / 2, CY = A / 2, FPS = 30, TAU = Math.PI * 2, RAIO = [0, 9, 14, 21], TIRO = 190;
const acaso = (i) => { const s = Math.sin(i * 91.7 + 3.3) * 43758.5453; return s - Math.floor(s); };
const volta = (v, a, b) => a + (((v - a) % (b - a)) + b - a) % (b - a), emX = (v) => volta(v, M, L - M), emY = (v) => volta(v, 64, A - 48); // em cima fica o placar e embaixo, as naves
const onde = (q, t) => [emX(q.x + q.vx * (t - q.t)), emY(q.y + q.vy * (t - q.t))];

// modo: "normal", "parada" (o controle não responde), "semtiro" (o botão 4 falhou) ou "gira" (a alavanca roda a nave sozinha)
function simula(modo, semente, dura) {
  let n = semente * 50, x = CX, y = CY, vx = 0, vy = 0, a = -1.57, espera = 0, morta = 0, soma = 0, vidas = 3; const r = () => acaso(n++), nave = [], minas = [], tiros = [], estouros = [], pontos = [[0, 0]], naves = [[0, 3]], ovos = Array.from({ length: 22 }, () => [M + 8 + r() * (L - M * 2 - 16), 70 + r() * (A - 126)]);
  const nasce = (t, g, tipo) => { let o = ovos[0], v = -1; ovos.forEach((q) => { const d = Math.hypot(q[0] - x, q[1] - y) + r() * 60; if (d > v) { v = d; o = q; } }); ovos.splice(ovos.indexOf(o), 1); const b = r() * TAU, k = 13 + (3 - g) * 8 + r() * 6; minas.push({ x: o[0], y: o[1], vx: Math.cos(b) * k, vy: Math.sin(b) * k, t, fim: Infinity, g, tipo }); };
  for (let i = 0; i < 4; i++) nasce(2 + i * .25, 3, i % 3);
  for (let i = 0; i < dura * FPS; i++) {
    const t = i / FPS, d = 1 / FPS, vivas = minas.filter((q) => q.t <= t && q.fim > t); if (t > 3.5 && !minas.some((q) => q.fim > t)) break;
    if (morta > 0) { morta -= d; if (morta <= 0) { x = CX; y = CY; vx = vy = 0; a = -1.57; } nave.push(-99, -99, 0, 0); continue; }
    const perto = vivas.map((q) => { const [mx, my] = onde(q, t), dist = Math.hypot(mx - x, my - y); return { q, mx, my, dist }; }).sort((p, q) => p.dist - q.dist)[0]; let fogo = 0;
    if (modo === "gira") a += 4.2 * d;
    else if (modo !== "parada" && perto) {
      const k = perto.dist / TIRO, alvo = Math.atan2(perto.my + perto.q.vy * k - y, perto.mx + perto.q.vx * k - x), falta = Math.atan2(Math.sin(alvo - a), Math.cos(alvo - a)); a += Math.max(-4.4 * d, Math.min(4.4 * d, falta));
      if (perto.dist < 52 && modo === "normal") { vx -= Math.cos(alvo) * 90 * d; vy -= Math.sin(alvo) * 90 * d; fogo = 1; } if (modo === "semtiro") { vx += Math.cos(a) * 22 * d; vy += Math.sin(a) * 22 * d; fogo = 1; }
      if (modo === "normal" && Math.abs(falta) < .07 && espera <= 0 && perto.dist < 150) { tiros.push({ x: x + Math.cos(a) * 9, y: y + Math.sin(a) * 9, vx: Math.cos(a) * TIRO, vy: Math.sin(a) * TIRO, t, fim: t + .85 }); espera = .34; }
    }
    if (modo === "gira" && espera <= 0 && t > 2.5) { tiros.push({ x, y, vx: Math.cos(a) * TIRO, vy: Math.sin(a) * TIRO, t, fim: t + .7 }); espera = .5; }
    espera -= d; vx *= .985; vy *= .985; vx += (CX - x) * .12 * d; vy += (CY - y) * .12 * d; x = emX(x + vx * d); y = emY(y + vy * d);
    tiros.filter((q) => q.fim > t && t > q.t).forEach((q) => { const [tx, ty] = [q.x + q.vx * (t - q.t), q.y + q.vy * (t - q.t)]; if (tx < M || tx > L - M || ty < 50 || ty > A - 36) { q.fim = t; return; }
      vivas.forEach((m) => { const [mx, my] = onde(m, t); if (m.fim > t && q.fim > t && Math.hypot(tx - mx, ty - my) < RAIO[m.g] * .8 + 3) { m.fim = q.fim = t; estouros.push([t, mx, my, RAIO[m.g]]); soma += [0, 200, 135, 100][m.g] + m.tipo * 125; pontos.push([t, soma]); if (m.g > 1 && ovos.length > 1) { nasce(t + .2, m.g - 1, m.tipo); nasce(t + .35, m.g - 1, m.tipo); } } }); });
    if (perto && perto.dist < RAIO[perto.q.g] * .7 + 5 && t > 3) { estouros.push([t, x, y, 16]); morta = 1.6; vidas = vidas > 1 ? vidas - 1 : 3; naves.push([t, vidas]); nave.push(-99, -99, 0, 0); continue; }
    nave.push(x, y, a, fogo);
  }
  return { nave: Float32Array.from(nave), minas, tiros, estouros, pontos, naves, ovos, total: nave.length / 4 / FPS + 1.2 };
}
const JOGOS = { normal: simula("normal", 5, 60), parada: simula("parada", 3, 24), semtiro: simula("semtiro", 4, 24), gira: simula("gira", 8, 30) };

// Cada forma é uma lista de riscos: [x, y, x, y…], com o meio em 0
const estrela = (n, dentro, g = 0) => Array.from({ length: n * 2 + 1 }, (_, i) => { const r = i % 2 ? dentro : 1, b = i / n / 2 * TAU + g; return [Math.cos(b) * r, Math.sin(b) * r]; }).flat();
const MINAS = [[estrela(4, .4)], [estrela(4, .42, .785), [-.3, 0, .3, 0], [0, -.3, 0, .3]], [estrela(4, .52), estrela(2, .3, .785)]];
const NAVE = [[9, 0, -7, 6, -3, 0, -7, -6, 9, 0]], CHAMA = [[-5, 2.6, -11, 0, -5, -2.6]];
const LETRAS = { M: [[0, 4, 0, 0, 1, 2, 2, 0, 2, 4]], I: [[1, 0, 1, 4]], N: [[0, 4, 0, 0, 2, 4, 2, 0]], E: [[2, 0, 0, 0, 0, 4, 2, 4], [0, 2, 1.5, 2]], F: [[2, 0, 0, 0, 0, 4], [0, 2, 1.5, 2]], L: [[0, 0, 0, 4, 2, 4]], D: [[0, 0, 0, 4, 1.2, 4, 2, 3, 2, 1, 1.2, 0, 0, 0]], 0: [[0, 0, 2, 0, 2, 4, 0, 4, 0, 0]], 1: [[1, 0, 1, 4]], 2: [[0, 0, 2, 0, 2, 2, 0, 2, 0, 4, 2, 4]], 3: [[0, 0, 2, 0, 2, 4, 0, 4], [.4, 2, 2, 2]], 4: [[0, 0, 0, 2, 2, 2], [2, 0, 2, 4]], 5: [[2, 0, 0, 0, 0, 2, 2, 2, 2, 4, 0, 4]], 6: [[2, 0, 0, 0, 0, 4, 2, 4, 2, 2, 0, 2]], 7: [[0, 0, 2, 0, 2, 4]], 8: [[0, 0, 2, 0, 2, 4, 0, 4, 0, 0], [0, 2, 2, 2]], 9: [[2, 2, 0, 2, 0, 0, 2, 0, 2, 4, 0, 4]] };

registrar("minestorm", { tamanho: [L, A], fina: true, vazia: "#050a18", cheia: "#dff0ff", cena: ({ g }) => (t, { controle, personagem, placar, defeito }) => {
  g.fillStyle = "#050a18"; g.fillRect(0, 0, L, A); g.lineCap = g.lineJoin = "round"; const solta = defeito === "solta"; let conta = 0;
  // Um risco de luz: largo e fraco por baixo, fino e forte por cima. Nas pontas o raio para um instante, e o brilho é maior
  const luz = (pontos, forca = 1) => { g.globalAlpha = .26 * forca; g.strokeStyle = "#5aa8ff"; g.lineWidth = 5; const traco = () => { g.beginPath(); for (let i = 0; i < pontos.length; i += 2) g.lineTo(pontos[i], pontos[i + 1]); g.stroke(); }; traco(); g.globalAlpha = forca; g.strokeStyle = "#dff0ff"; g.lineWidth = 1.7; traco(); g.fillStyle = "#ffffff"; for (let i = 0; i < pontos.length; i += 2) { g.beginPath(); g.arc(pontos[i], pontos[i + 1], 1.5, 0, 7); g.fill(); } g.globalAlpha = 1; };
  const risca = (pontos, forca) => { if (!solta) return luz(pontos, forca); for (let i = 0; i < pontos.length - 2; i += 2) { const q = conta++, d = (k) => (acaso(q * 3 + k) - .5) * 9 + Math.sin(t * 4 + q + k) * 1.2, a = d(0), b = d(1); luz([pontos[i] + a, pontos[i + 1] + b, pontos[i + 2] + a * .2, pontos[i + 3] + b * .4], forca); } };
  const forma = (riscos, x, y, e, a = 0, forca = 1) => { const c = Math.cos(a) * e, s = Math.sin(a) * e; riscos.forEach((r) => { const p = []; for (let i = 0; i < r.length; i += 2) p.push(x + r[i] * c - r[i + 1] * s, y + r[i] * s + r[i + 1] * c); risca(p, forca); }); };
  const escreve = (texto, x, y, e) => [...texto].forEach((l, i) => LETRAS[l] && forma(LETRAS[l], x + i * e * 3.2, y, e)), meio = (texto, y, e) => escreve(texto, CX - (texto.length * 3.2 - 1.2) * e / 2, y, e), ponto = (x, y, r) => { [[r * 3, .16], [r * 1.8, .4], [r, 1]].forEach(([q, f]) => { g.globalAlpha = f; g.fillStyle = f < 1 ? "#7ab8ff" : "#ffffff"; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); }); g.globalAlpha = 1; };
  // Tela escura com o som tocando: só um alto-falante apagadinho. Depois, o raio que só anda para cima e para baixo
  if (defeito === "sosom") { luz([88, 148, 100, 148, 116, 132, 116, 188, 100, 172, 88, 172, 88, 148], .3); [20, 34, 48].forEach((r, i) => luz(Array.from({ length: 9 }, (_, v) => { const b = -.8 + v * .2; return [118 + Math.cos(b) * r, 160 + Math.sin(b) * r]; }).flat(), .08 + .24 * (.5 + .5 * Math.sin(t * 2.4 - i * .9)))); return; }
  if (defeito === "empe") { const x = CX + Math.sin(t * 1.1) * 1.2; luz([x, 26, x, A - 26]); luz([x, 70, x, 214]); return; }
  if (defeito === "rabiscos") { const q = Math.floor(t / 1.6) * 40; for (let i = 0; i < 15; i++) { const p = (k) => 16 + acaso(q + i * 4 + k) * (k % 2 ? A - 32 : L - 32); luz([p(0), p(1), p(2), p(3)], .5 + acaso(i) * .5); } return; }
  const j = JOGOS[!controle ? "parada" : defeito === "semtiro" ? "semtiro" : defeito === "girando" ? "gira" : "normal"], q = t % j.total, valor = (l) => l.reduce((v, [h, n]) => (h <= q ? n : v), 0), i = Math.min(j.nave.length / 4 - 1, Math.floor(q * FPS)) * 4, [x, y, a, fogo] = j.nave.subarray(i, i + 4);
  if (placar) { escreve(String(valor(j.pontos)).padStart(6, "0"), CX - 46, 20, 5); for (let v = 0; v < valor(j.naves); v++) forma(NAVE, CX - 20 + v * 20, A - 22, .8, -1.57); if (q < 1.9) { meio("MINE FIELD", CY - 62, 6); meio(String(defeito === "parado" ? 13 : 1), CY + 34, 7); } }
  // Os ovos das minas são pontinhos. Quando uma mina explode, outras duas menores nascem deles
  [...j.ovos, ...j.minas.filter((m) => m.t > q).map((m) => [m.x, m.y])].forEach(([ox, oy]) => ponto(ox, oy, 1.3));
  j.minas.forEach((m) => { if (m.t > q || m.fim <= q) return; const [mx, my] = onde(m, q); forma(MINAS[m.tipo], mx, my, RAIO[m.g] * Math.min(1, (q - m.t) / .4 + .1)); });
  j.tiros.forEach((s) => { if (s.t <= q && s.fim > q) ponto(s.x + s.vx * (q - s.t), s.y + s.vy * (q - s.t), 1.9); });
  j.estouros.forEach(([h, ex, ey, r]) => { const v = (q - h) / .7; if (v < 0 || v > 1) return; for (let k = 0; k < 9; k++) { const b = k / 9 * TAU + h, c = r * (.3 + v * 1.9); luz([ex + Math.cos(b) * c, ey + Math.sin(b) * c, ex + Math.cos(b + .22) * (c + r * .5), ey + Math.sin(b + .22) * (c + r * .5)], 1 - v); } });
  if (personagem && x > 0) { forma(NAVE, x, y, 1.15, a); if (fogo) forma(CHAMA, x, y, 1.15, a, .8); }
} });
