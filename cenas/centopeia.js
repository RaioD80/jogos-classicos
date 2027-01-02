// Centipede: a centopeia desce pelos cogumelos, a aranha atravessa embaixo e o atirador joga sozinho. Cada rodada é calculada uma vez só.
import { registrar } from "../tela.js";

const L = 160, A = 120, C = 26, R = 18, Q = 6, X0 = 2, Y0 = 11, DT = 1 / 30, TIRO = 300, ANDA = 125, CHAO = R * Q + Y0 - 9; // C x R quadrinhos de Q pontos
const sorteador = (s) => () => (s = (s * 48271) % 2147483647) / 2147483647, num = (c, l) => l * C + c, preso = (v, a, b) => Math.max(a, Math.min(b, v));

/** Uma partida inteira. modo: normal, parado (sem controle), desliza (a alavanca não volta ao centro) ou semtiro. */
export function partida(semente, { ondas = 3, dura = 90, modo = "normal" } = {}) {
  const r = sorteador(semente), quadros = [], cog = new Map(), joga = modo === "normal", atira = joga || modo === "desliza"; let fila = [], tiro = null, bichos = [], estouros = [], x = 80, pontos = 0, onda = 0, pausa = .3, relogio = 0, aranhaEm = 4 + r() * 2, pulgaEm = 9 + r() * 4, batidas = 0, mortos = 0, t = 0;
  for (let i = 0; i < 40; i++) cog.set(num(Math.floor(r() * C), 1 + Math.floor(r() * (R - 5))), 4);
  const estoura = (px, py, c, n) => estouros.push({ x: px, y: py, c, n, t: 0 }), passo = () => Math.max(.07, .088 - onda * .008);
  const lugar = (h, i) => { const f = relogio / passo(), [a, b] = h.ant[i], [c, l] = h.cel[i]; return [X0 + (a + (c - a) * f) * Q + Q / 2, Y0 + (b + (l - b) * f) * Q + Q / 2]; };
  while (t < dura) {
    t += DT;
    if (!fila.length) { pausa -= DT; if (pausa <= 0) { if (onda >= ondas) break; const d = r() > .5 ? 1 : -1, cel = Array.from({ length: 11 }, (_, i) => [d > 0 ? -1 - i : C + i, 0]); fila = [{ cel, ant: cel.map((p) => [...p]), d, v: 1 }]; relogio = 0; onda++; } }
    relogio += DT; if (fila.length && relogio >= passo()) {
      relogio -= passo(); fila.forEach((h) => { const [c, l] = h.cel[0]; let nc = c + h.d, nl = l; if (cog.has(num(nc, l)) && nc >= 0 && nc < C || (h.d > 0 ? nc >= C : nc < 0)) { nc = c; nl = l + h.v; h.d *= -1; if (nl >= R) { nl = R - 2; h.v = -1; } else if (h.v < 0 && nl < R - 5) { nl = l + 1; h.v = 1; } cog.delete(num(nc, nl)); } h.ant = h.cel; h.cel = [[nc, nl], ...h.cel.slice(0, -1)]; });
    }
    // Aranha e pulga
    if (t > aranhaEm && fila.length) { const d = r() > .5 ? 1 : -1; bichos.push({ tipo: "aranha", x: d > 0 ? -6 : L + 6, y: Y0 + (R - 6) * Q, vx: d * 34, vy: 46, troca: .5 }); aranhaEm = t + 8 + r() * 4; }
    if (t > pulgaEm && fila.length && onda > 1) { const c = Math.floor(r() * C); bichos.push({ tipo: "pulga", x: X0 + c * Q + 3, y: 4, vx: 0, vy: 76, c, l: 0 }); pulgaEm = t + 9 + r() * 6; }
    bichos = bichos.filter((b) => {
      b.y += b.vy * DT; if (b.tipo === "aranha") { b.troca -= DT; if (b.troca < 0) { b.troca = .35 + r() * .5; b.anda = r() > .35; if (r() > .5) b.vy *= -1; } if (b.anda !== false) b.x += b.vx * DT; if (b.y < Y0 + (R - 9) * Q) b.vy = 46; if (b.y > CHAO - 1) b.vy = -46; cog.delete(num(Math.floor((b.x - X0) / Q), Math.floor((b.y - Y0) / Q))); return b.x > -9 && b.x < L + 9; }
      const l = Math.floor((b.y - Y0) / Q); if (l > b.l && l < R - 2) { b.l = l; if (r() > .6) cog.set(num(b.c, l), 4); } return b.y < A;
    });
    // O atirador escolhe o alvo mais perto do chão que dá para acertar
    const gomos = fila.flatMap((h) => h.cel.map((_, i) => { const [px, py] = lugar(h, i); return { h, i, x: px, y: py, v: (h.cel[i][0] - h.ant[i][0]) * Q / passo() }; }));
    if (modo === "desliza") x = Math.min(L - 8, x + ((t % 2.6) < 2.1 ? 46 : -110) * DT);
    else if (modo !== "parado") {
      const perigo = [...bichos.map((b) => [b.x, b.y, 24]), ...gomos.filter((g) => g.y > CHAO - 15).map((g) => [g.x, g.y, 13])].filter(([a, b, d]) => b > CHAO - 30 && Math.abs(a - x) < d).sort((a, b) => Math.abs(a[0] - x) - Math.abs(b[0] - x))[0]; let ate = x;
      if (perigo) ate = x + (perigo[0] > x ? -40 : 40) * (x < 24 && perigo[0] > x || x > L - 24 && perigo[0] < x ? -1 : 1);
      else {
        const alvos = [...gomos, ...bichos.map((b) => ({ x: b.x, y: b.y, v: b.anda === false ? 0 : b.vx, extra: .5 }))].filter((g) => g.x > 4 && g.x < L - 4 && g.y < CHAO - 6).map((g) => { const px = preso(g.x + g.v * (CHAO - g.y) / TIRO, 5, L - 5), c = Math.floor((px - X0) / Q); let tapa = 0; for (let l = Math.ceil((g.y - Y0) / Q); l < R; l++) tapa += cog.get(num(c, l)) ?? 0; return { px, custo: Math.abs(px - x) / ANDA + tapa * .16 - g.y / 90 - (g.extra ?? 0) }; }).sort((a, b) => a.custo - b.custo);
        if (alvos[0]) ate = alvos[0].px;
      }
      x += preso(ate - x, -ANDA * DT, ANDA * DT); x = preso(x, 7, L - 7); if (atira && !tiro && !perigo && Math.abs(ate - x) < 2.2 && gomos.length) tiro = { x, y: CHAO - 4 };
    }
    if (modo === "desliza" && !tiro) tiro = { x, y: CHAO - 4 };
    // Um tiro de cada vez, como no fliperama
    for (let s = 0; tiro && s < 4; s++) {
      tiro.y -= TIRO * DT / 4; const c = Math.floor((tiro.x - X0) / Q), l = Math.floor((tiro.y - Y0) / Q), k = num(c, l), b = bichos.find((z) => Math.abs(z.x - tiro.x) < 6 && Math.abs(z.y - tiro.y) < 4), g = gomos.find((z) => Math.abs(z.x - tiro.x) < 3.6 && Math.abs(z.y - tiro.y) < 3.6);
      if (b) { bichos.splice(bichos.indexOf(b), 1); const n = b.tipo === "pulga" ? 200 : b.y > CHAO - 22 ? 900 : b.y > CHAO - 40 ? 600 : 300; pontos += n; estoura(b.x, b.y, "#ffffff", n); mortos++; tiro = null; }
      else if (g) { const { h, i } = g, [gc, gl] = h.cel[i], tras = h.cel.slice(i + 1); pontos += i ? 10 : 100; if (gc >= 0 && gc < C && gl < R - 1) cog.set(num(gc, gl), 4); if (tras.length) fila.push({ cel: tras, ant: h.ant.slice(i + 1), d: Math.sign(h.cel[i][0] - tras[0][0]) || h.d, v: h.v }); h.cel = h.cel.slice(0, i); h.ant = h.ant.slice(0, i); fila = fila.filter((z) => z.cel.length); estoura(g.x, g.y, "#fff2a8"); tiro = null; if (!fila.length) pausa = 1.3; }
      else if (l >= 0 && cog.has(k)) { const v = cog.get(k) - 1; if (v) cog.set(k, v); else { cog.delete(k); pontos++; } tiro = null; } else if (tiro.y < Y0 - 4) tiro = null;
    }
    estouros.forEach((e) => { e.t += DT; }); estouros = estouros.filter((e) => e.t < (e.n ? .9 : .28));
    if (joga && [...gomos.map((g) => [g.x, g.y, 6]), ...bichos.map((b) => [b.x, b.y, 8])].some(([a, b, d]) => Math.abs(a - x) < d && Math.abs(b - CHAO) < 7)) batidas++;
    quadros.push({ x, onda, pontos, cog: [...cog], tiro: tiro && [tiro.x, tiro.y], gomos: fila.flatMap((h) => h.cel.map((_, i) => [...lugar(h, i), i === 0])), bichos: bichos.map((b) => [b.tipo, b.x, b.y]), estouros: estouros.map((e) => [e.x, e.y, e.c, e.t, e.n]) });
  }
  return { quadros, pontos, batidas, mortos, ondas: onda, inteira: !fila.length };
}

const PALETAS = [{ f: "#3fc45a", o: "#ff5a48", b: "#46d35f", h: "#c8ffb8", l: "#ff5a48", e: "#ffffff" }, { f: "#ff7ac8", o: "#ffe14a", b: "#ffb03a", h: "#fff0a8", l: "#ff7ac8", e: "#2a1040" }, { f: "#4aa8ff", o: "#f2f6ff", b: "#ff6a8a", h: "#ffd0dc", l: "#4aa8ff", e: "#ffffff" }];
const COGUMELO = [".oooo.", "offffo", "ofhffo", "oooooo", "..ff..", "..ff.."], GOMO = [".bbbb.", "bhhbbb", "bhbbbb", "bbbbbb", ".bbbb."], CABECA = [".bbbb.", "bebbeb", "bebbeb", "bbbbbb", ".bllb."];
const ATIRADOR = ["....w....", "....w....", "...www...", "...wrw...", "..wwrww..", ".wwwwwww.", ".wawwwaw.", "..aa.aa.."], ARANHA = ["x.x.....x.x", ".x.xoooox..", "...ooooo...", "xxxoeoeoxxx", "...ooooo...", ".xx.ooo.xx.", "x..x...x..x"], PULGA = ["..pp..", ".pppp.", "peppep", "pppppp", ".p.p.p", "p.p.p."];

registrar("centopeia", { tamanho: [L, A], cena: (lapis) => {
  const { g, ret, escrever } = lapis, prontos = new Map(), rodadas = new Map(), MODOS = { normal: [369, {}], parado: [77, { dura: 15, modo: "parado" }], desliza: [99, { dura: 13, modo: "desliza" }], semtiro: [130, { dura: 15, modo: "semtiro" }] };
  const rodada = (m) => { if (!rodadas.has(m)) rodadas.set(m, partida(...MODOS[m]).quadros); return rodadas.get(m); };
  // Cada desenho vira uma imagem pequena na primeira vez
  const desenho = (nome, mapa, cores) => { if (!prontos.has(nome)) { const q = Object.assign(document.createElement("canvas"), { width: mapa[0].length, height: mapa.length }), d = q.getContext("2d"); mapa.forEach((l, j) => [...l].forEach((ch, i) => { if (cores[ch]) { d.fillStyle = cores[ch]; d.fillRect(i, j, 1, 1); } })); prontos.set(nome, q); } return prontos.get(nome); };
  const por = (q, x, y) => g.drawImage(q, Math.round(x - q.width / 2), Math.round(y - q.height / 2));
  return (t, { controle, personagem, placar, defeito }) => {
    const quadros = rodada(!controle ? "parado" : defeito === "desliza" || defeito === "semtiro" ? defeito : "normal"), q = quadros[Math.floor(t / DT) % quadros.length], n = (Math.max(1, q.onda) - 1) % 3, p = PALETAS[n], pe = Math.floor(t * 9) % 2;
    ret("#000000", 0, 0, L, A); q.cog.forEach(([k, v]) => por(desenho("c" + n + v, COGUMELO.slice(0, [0, 2, 4, 5, 6][v]), p), X0 + (k % C) * Q + 3, Y0 + Math.floor(k / C) * Q + [0, 1, 2, 2.5, 3][v]));
    q.gomos.forEach(([x, y, cabeca], i) => { const a = Math.round(x), b = Math.round(y); por(desenho((cabeca ? "h" : "g") + n, cabeca ? CABECA : GOMO, p), a, b - .5); const d = (i + pe) % 2 ? 3 : 2; ret(p.l, a - d, b + 2, 1, 1); ret(p.l, a + d - 1, b + 2, 1, 1); });
    q.bichos.forEach(([tipo, x, y]) => por(tipo === "aranha" ? desenho("a" + pe, pe ? ARANHA : [...ARANHA].reverse(), { x: "#ff9a3a", o: "#c86aff", e: "#ffffff" }) : desenho("p", PULGA, { p: "#ffd23f", e: "#d0281e" }), x, y));
    if (q.tiro) { ret("#ffffff", q.tiro[0] - .5, q.tiro[1] - 2, 1, 2); ret("#ff5a48", q.tiro[0] - .5, q.tiro[1], 1, 4); }
    q.estouros.forEach(([x, y, c, v, pts]) => { if (pts && v > .2) { escrever(String(pts), preso(x - 6, 1, L - 12), y - 2, "#8ef0ff"); return; } for (let i = 0; i < 8; i++) { const a = i * .785, d = 2 + v * 24; ret(i % 2 ? c : "#ff9a3a", x + Math.cos(a) * d, y + Math.sin(a) * d, v < .14 ? 2 : 1, v < .14 ? 2 : 1); } });
    if (personagem) por(desenho("j", ATIRADOR, { w: "#f4f7ff", r: "#ff3b30", a: "#7fc8ff" }), q.x + (defeito === "treme" ? Math.round(Math.sin(t * 47) * 2.6 + Math.sin(t * 29) * 2) : 0), CHAO + 2);
    if (placar) { escrever(String(q.pontos).padStart(5, "0"), 4, 1, "#ff6a58", 2); [0, 1].forEach((i) => { ret("#f4f7ff", 53 + i * 9, 3, 1, 2); ret("#f4f7ff", 51 + i * 9, 5, 5, 4); }); escrever("16384", 116, 1, "#8ef0ff", 2); }
  };
} });
