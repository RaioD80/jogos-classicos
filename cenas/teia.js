// Tempest 2000, do Jaguar: a garra amarela corre na beirada de uma teia de luz e atira no que sobe lá do fundo.
// Três teias inteiras são jogadas de uma vez, quando o arquivo abre. Depois a tela só mostra os quadros guardados.
import { registrar } from "../tela.js";

const L = 320, A = 240, FPS = 30, TAU = Math.PI * 2, JOGA = 8.2, MERGULHO = 1.5;
const mais = (a, b, v) => a + (b - a) * v, suave = (v) => v * v * (3 - 2 * v), acaso = (n) => { const v = Math.sin(n * 127.1 + 1.7) * 43758.5453; return v - Math.floor(v); }, mod = (a, b) => ((a % b) + b) % b;
// p: a beirada da teia, ponto por ponto. v: o fundo. Na teia aberta as pontas não se encontram
const roda = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * TAU, i));
const TEIAS = [
  { p: roda(16, (a) => [160 + Math.cos(a) * 122, 122 + Math.sin(a) * 96]), v: [160, 116], cor: 218 },
  { p: [[-36, -94], [0, -94], [36, -94], [36, -36], [120, -36], [120, 0], [120, 36], [36, 36], [36, 94], [0, 94], [-36, 94], [-36, 36], [-120, 36], [-120, 0], [-120, -36], [-36, -36]].map(([x, y]) => [x + 160, y + 122]), v: [160, 122], cor: 288 },
  { p: Array.from({ length: 15 }, (_, i) => { const u = i / 7 - 1; return [160 + u * 142, 200 - Math.abs(Math.sin(u * 4.5)) * 44 - (1 - Math.abs(u)) * 12]; }), v: [160, 62], cor: 168, aberta: true },
];
const casas = (q) => q.p.length - (q.aberta ? 1 : 0), perto = (d) => 1 / (1 + d * 4.8);
/** Ponto da teia: u anda pela beirada, d vai da beirada (0) até o fundo (1). */
const ponto = (q, u, d) => { const n = q.p.length, i = Math.floor(u), f = u - i, a = q.p[mod(i, n)], b = q.p[mod(i + 1, n)], s = perto(d); return [q.v[0] + (mais(a[0], b[0], f) - q.v[0]) * s, q.v[1] + (mais(a[1], b[1], f) - q.v[1]) * s]; };

// para: o controle não responde, e os inimigos chegam na beirada
function joga(para) {
  const quadros = []; let n = para ? 900 : 11, soma = 0, longe = 0, vidas = 3; const r = () => acaso(n++);
  (para ? [0] : [0, 1, 2]).forEach((fase) => {
    const q = TEIAS[fase], C = casas(q), falta = (a, b) => { const d = b - a; return q.aberta ? d : mod(d + C / 2, C) - C / 2; }; let g = Math.floor(C / 2), espera = 0, proximo = .5, zap = 0, maus = [], tiros = [], estouros = []; const estoura = (m, pts) => { estouros.push({ u: m.u + .5, d: m.d, v: 0, pts, tipo: m.tipo, s: n++ }); soma += pts; };
    for (let i = 0; i < JOGA * FPS; i++) {
      const t = i / FPS, dt = 1 / FPS; longe += dt * .32; if (t > proximo && t < JOGA - 1.7) { maus.push({ u: Math.floor(r() * C), d: 1, tipo: r() < .62 ? 0 : r() < .6 ? 1 : 2, vira: .5 + r() * .7, de: 0, para: 0, p: 1 }); proximo = t + .24 + r() * .2; }
      maus.forEach((m) => { m.d = Math.max(0, m.d - dt * (para ? .34 : .2 + (1 - m.d) * .1)); if (m.tipo) return; if (m.p < 1) { m.p = Math.min(1, m.p + dt / .2); m.u = m.de + (m.para - m.de) * m.p; if (m.p === 1) m.u = q.aberta ? m.u : mod(m.u, C); } else if ((m.vira -= dt) < 0) { const l = m.d < .05 ? Math.sign(falta(m.u, g)) || 1 : r() < .5 ? -1 : 1, alvo = m.u + l; if (!q.aberta || (alvo >= 0 && alvo < C)) { m.de = m.u; m.para = alvo; m.p = 0; } m.vira = .36 + r() * .6; } });
      if (!para) {
        const alvo = maus.filter((m) => m.d < .66).sort((a, b) => a.d * 9 + Math.abs(falta(g, a.u)) * .35 - b.d * 9 - Math.abs(falta(g, b.u)) * .35)[0], f = alvo ? falta(g, alvo.p < 1 ? alvo.para : alvo.u) : 0; g += Math.max(-13 * dt, Math.min(13 * dt, f)); if (!q.aberta) g = mod(g, C); espera -= dt;
        if (alvo && Math.abs(f) < .4 && espera <= 0) { tiros.push({ u: mod(Math.round(g), C), d: 0 }); espera = .1; } tiros.forEach((s) => { s.d += dt * 1.9; }); for (const s of tiros) for (const m of maus) if (!m.fim && s.d < 9 && Math.abs(falta(s.u, m.u)) < .7 && Math.abs(s.d - m.d) < .06) { s.d = 9; m.fim = true; estoura(m, [150, 100, 50][m.tipo]); if (m.tipo === 1) [-1, 1].forEach((l) => { const u = q.aberta ? Math.max(0, Math.min(C - 1, m.u + l)) : mod(m.u + l, C); maus.push({ u, d: m.d, tipo: 0, vira: .5 + r() * .5, p: 1 }); }); } tiros = tiros.filter((s) => s.d < 1);
        if (!zap && maus.some((m) => !m.fim && m.d < .06)) { zap = t; maus.forEach((m) => { if (!m.fim) { m.fim = true; estoura(m, 150); } }); } maus = maus.filter((m) => !m.fim);
      }
      estouros.forEach((e) => { e.v += dt; }); estouros = estouros.filter((e) => e.v < .8); const pega = para && maus.some((m) => m.d < .02 && Math.abs(falta(m.u, g)) < .6);
      quadros.push({ fase, t, g, maus: maus.map((m) => [m.tipo, m.u, m.d, m.p]), tiros: tiros.map((s) => [s.u, s.d]), estouros: estouros.map((e) => ({ ...e })), soma, longe, zap: zap ? t - zap : 9, mergulho: 0, vidas }); if (pega) break;
    }
    const ultimo = quadros.at(-1); for (let i = 0; i < (para ? 1 : MERGULHO) * FPS; i++) { const p = i / FPS / MERGULHO; longe += p * .09; quadros.push({ ...ultimo, maus: para ? ultimo.maus : [], tiros: [], estouros: [], zap: 9, longe, mergulho: para ? 0 : p, fim: para ? p : 0, t: ultimo.t + i / FPS }); }
  });
  return quadros;
}
const JOGO = joga(false), PARADO = joga(true);

// Formas desenhadas na casa da teia: [para o lado, para o fundo]
const MAUS = [["#ff3b4e", "#ffb0a8", [[-1, 0], [-.3, .5], [-1, 1], [0, .66], [1, 1], [.3, .5], [1, 0], [0, .34]]], ["#b04aff", "#f0c8ff", [[-.9, .5], [-.3, .78], [0, 1.15], [.3, .78], [.9, .5], [.3, .22], [0, -.15], [-.3, .22]]], ["#3ae86a", "#d8ffd0", [[-.8, .1], [-.16, .34], [0, 1], [.16, .34], [.8, .1], [.2, 0], [0, -.3], [-.2, 0]]]];
const GARRA = [[-1, 0], [-.94, -.46], [-.46, -.84], [.46, -.84], [.94, -.46], [1, 0], [.6, .6], [.72, -.04], [.32, -.46], [-.32, -.46], [-.72, -.04], [-.6, .6]];

registrar("teia", { tamanho: [L, A], fina: true, vazia: "#3a1a8a", cheia: "#ffe24a", cena: ({ g, ret, escrever }) => {
  const caminho = (l) => { g.beginPath(); l.forEach((q) => g.lineTo(q[0], q[1])); g.closePath(); }, meio = (texto, y, cor, n) => { const x = 160 - texto.length * n * 2 + n / 2; escrever(texto, x + n * .6, y + n * .6, "#14062e", n); escrever(texto, x, y, cor, n); };
  /** Desenha uma forma na casa u, na altura d. giro: o quanto ela está virando para a casa do lado. */
  const naCasa = (q, u, d, forma, cor, claro, { giro = 0, t = 1 } = {}) => {
    const a = ponto(q, u, d), b = ponto(q, u + 1, d), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], lx = (b[0] - a[0]) / 2, ly = (b[1] - a[1]) / 2, w = Math.hypot(lx, ly) || 1, para = Math.sign((q.v[0] - m[0]) * -ly + (q.v[1] - m[1]) * lx) || 1, s = Math.sin(giro), c = Math.cos(giro), pulo = Math.sin(giro) * w * .7, pts = forma.map(([x, y]) => { const X = x * c - (y - .5) * s, Y = x * s + (y - .5) * c + .5; return [m[0] + (X * lx - Y * ly * para) * t - ly / w * para * pulo, m[1] + (X * ly + Y * lx * para) * t + lx / w * para * pulo]; });
    caminho(pts); g.fillStyle = cor; g.fill(); g.strokeStyle = claro; g.lineWidth = Math.max(.6, w * .07); g.lineJoin = "round"; g.stroke(); return [m, w];
  };
  const teia = (q, f, t) => {
    const C = casas(q), w = f.mergulho * 1.16, abre = f.t < .55 && !f.mergulho ? suave(f.t / .55) : 1, D = [0, .07, .17, .32, .56, 1], fundo = (d) => d * mais(3, 1, abre) - w + (1 - abre) * 1.4, quer = Math.round(f.g), luz = f.zap < .35 ? 1 - f.zap / .35 : 0;
    for (let i = 0; i < C; i++) for (let j = D.length - 2; j >= 0; j--) { const d0 = Math.max(-.19, fundo(D[j])), d1 = fundo(D[j + 1]); if (d1 <= -.185) continue; const h = q.cor + Math.sin(i * .9 + t * 2.2) * 26 + f.mergulho * 220 + j * 7, claro = mais(34, 9, D[j + 1] ** .5) + Math.sin(t * 5 - j * 1.2 + i * .4) * 3 + luz * 46; caminho([ponto(q, i, d0), ponto(q, i + 1, d0), ponto(q, i + 1, d1), ponto(q, i, d1)]); g.fillStyle = `hsl(${h} 92% ${claro}%)`; g.fill(); }
    const risca = (pts, cor, larg) => { g.strokeStyle = cor; g.lineWidth = larg; g.lineJoin = g.lineCap = "round"; g.beginPath(); pts.forEach((p) => g.lineTo(p[0], p[1])); g.stroke(); }, d0 = Math.max(-.19, fundo(0)), d1 = Math.max(-.185, fundo(1)), h = q.cor + f.mergulho * 220;
    for (let i = 0; i <= C; i++) { const na = !f.mergulho && (i === quer || i === quer + 1 || (!q.aberta && i === mod(quer + 1, C))); risca([ponto(q, i, d0), ponto(q, i, d1)], na ? "#fff27a" : `hsl(${h} 100% ${62 + luz * 30}%)`, na ? 1.8 : 1); } const beira = (d) => Array.from({ length: C + 1 }, (_, i) => ponto(q, i, d)); if (w < .8) { g.globalAlpha = .32; risca(beira(d0), `hsl(${h} 100% 70%)`, 6); g.globalAlpha = 1; risca(beira(d0), `hsl(${h} 100% 86%)`, 2); } risca(beira(d1), `hsl(${h + 40} 100% 72%)`, 1.2);
  };
  const estrelas = (longe) => { for (let i = 0; i < 90; i++) { const a = acaso(i) * TAU, v = mod(acaso(i + 200) + longe * (.5 + acaso(i + 400)), 1), r = v * v * 210, cor = ["#ffffff", "#9fc8ff", "#ffb0f0", "#fff0a0"][i % 4], t = v > .7 ? 2 : 1; g.globalAlpha = Math.min(1, v * 2.4); ret(cor, 160 + Math.cos(a) * r, 118 + Math.sin(a) * r, t, t); } g.globalAlpha = 1; };
  // As luzes que o leitor de CD mostra quando toca um disco de música
  const luzes = (t) => { ret("#04020c", 0, 0, L, A); g.save(); g.translate(160, 120); g.globalCompositeOperation = "lighter"; const pulso = .5 + .5 * Math.sin(t * 7.4) ** 8; for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * (j % 2 ? .5 : -.36) + Math.sin(t * .9 + j) * .6, r = 12 + j * 17 + Math.sin(t * 2.1 + j * 1.1) * 11, s = (5 + j * 2.2) * (.6 + pulso * .6); g.fillStyle = `hsl(${mod(t * 46 + j * 42 + i * 8, 360)} 95% 46% / .62)`; g.beginPath(); for (let k = 0; k < 4; k++) { const b = a + k * TAU / 4 + t * 1.3; g.lineTo(Math.cos(a) * r * 1.32 + Math.cos(b) * s, Math.sin(a) * r + Math.sin(b) * s); } g.fill(); } g.lineWidth = 2; for (let j = 0; j < 5; j++) { g.strokeStyle = `hsl(${mod(t * 70 + j * 60, 360)} 100% 62% / .5)`; g.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * TAU, r = 26 + j * 24 + Math.sin(a * 6 + t * (2 + j * .4)) * (8 + pulso * 15); g.lineTo(Math.cos(a) * r * 1.34, Math.sin(a) * r); } g.stroke(); } g.restore(); };
  return (t, { controle, personagem, placar, defeito }) => {
    if (defeito === "vermelha") { const c = g.createRadialGradient(160, 116, 10, 160, 120, 210); c.addColorStop(0, "#d8141c"); c.addColorStop(1, "#8c060c"); g.fillStyle = c; g.fillRect(0, 0, L, A); return; } if (defeito === "luzes") return luzes(t);
    const lista = controle === false ? PARADO : JOGO, f = lista[Math.floor(t * FPS) % lista.length], q = TEIAS[f.fase]; ret("#05020f", 0, 0, L, A); estrelas(f.longe); teia(q, f, t);
    f.maus.slice().sort((a, b) => b[2] - a[2]).forEach(([tipo, u, d, p]) => { const [cor, claro, forma] = MAUS[tipo]; naCasa(q, u, d, forma, cor, claro, { giro: p < 1 ? p * Math.PI : 0, t: tipo === 2 ? 1 + Math.sin(t * 14) * .14 : 1.16 }); if (tipo === 2) { const a = ponto(q, u + .5, d), b = ponto(q, u + .5, 1); g.strokeStyle = "#3ae86a"; g.lineWidth = 1.4; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } });
    f.tiros.forEach(([u, d]) => { const s = perto(d) * 4.4; [-.14, .14].forEach((l) => { const [x, y] = ponto(q, u + .5 + l, d); g.fillStyle = "#ffe24a"; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(x, y, s * .5, 0, 7); g.fill(); }); });
    f.estouros.forEach((e) => { const [x, y] = ponto(q, e.u, e.d), s = .5 + perto(e.d) * .8, v = e.v / .8; for (let i = 0; i < 20; i++) { const a = acaso(e.s + i) * TAU, r = (14 + acaso(e.s + i * 3) * 46) * s * (1 - (1 - v) ** 3), k = (1 - v) * 4.6 * s + .6; ret([MAUS[e.tipo][0], "#ffffff", "#ffe24a", "#4ad8ff"][i % 4], x + Math.cos(a) * r - k / 2, y + Math.sin(a) * r - k / 2, k, k); } if (v < .7) escrever(String(e.pts), x - 7, y - 10 - v * 18, "#ffffff", 1); });
    if (personagem !== false && !f.mergulho && f.t > .5) { if (f.zap < .3) f.estouros.forEach((e) => { const a = ponto(q, f.g + .5, 0), b = ponto(q, e.u, e.d); g.strokeStyle = "#ffffff"; g.lineWidth = 1.6; g.beginPath(); g.moveTo(...a); for (let i = 1; i < 6; i++) g.lineTo(mais(a[0], b[0], i / 6) + (acaso(i + e.s + Math.floor(t * 30)) - .5) * 14, mais(a[1], b[1], i / 6) + (acaso(i * 7 + e.s + Math.floor(t * 30)) - .5) * 14); g.lineTo(...b); g.stroke(); }); naCasa(q, f.g, 0, GARRA, "#ffe24a", "#fffbd0", { t: 1.04 }); }
    if (f.fim) { const a = ponto(q, f.g + .5, 0); for (let i = 0; i < 26; i++) { const b = acaso(i) * TAU, r = f.fim * (20 + acaso(i + 60) * 70); ret(["#ffe24a", "#ffffff", "#ff3b4e"][i % 3], a[0] + Math.cos(b) * r, a[1] + Math.sin(b) * r, 3, 3); } }
    if (placar !== false) { escrever(String(f.soma).padStart(6, "0"), 20, 14, "#ffe24a", 2); escrever(`NÍVEL ${f.fase + 1}`, 246, 14, "#9fe8ff", 2); for (let i = 0; i < f.vidas; i++) { g.save(); g.translate(28 + i * 20, 36); g.scale(7, 7); g.fillStyle = "#ffe24a"; g.beginPath(); GARRA.forEach(([x, y]) => g.lineTo(x, y)); g.fill(); g.restore(); } }
    if (f.zap < 1) meio("SUPER ZAP", 108 - f.zap * 16, ["#ffffff", "#ffe24a", "#4ad8ff"][Math.floor(t * 14) % 3], 4); else if (f.mergulho > .05 && f.mergulho < .72) meio(["EXCELENTE", "BOA VIAGEM", "SEM LIMITE"][f.fase], 104, `hsl(${t * 300 % 360} 100% 72%)`, 4); else if (f.t < 1.1 && !f.mergulho) meio(`TEIA ${f.fase + 1}`, 108, "#ffffff", 4); if (f.mergulho > .82) { g.globalAlpha = (f.mergulho - .82) / .18; ret("#ffffff", 0, 0, L, A); g.globalAlpha = 1; } else if (f.t < .2 && !f.mergulho && controle !== false) { g.globalAlpha = 1 - f.t / .2; ret("#ffffff", 0, 0, L, A); g.globalAlpha = 1; }
  };
} });
