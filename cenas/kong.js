// Donkey Kong: a subida da obra é jogada de verdade, uma vez, quando a página abre. O pedreiro espera a hora de subir, pula os barris e usa a marreta.
import { registrar } from "../tela.js";

const L = 160, A = 120, DT = .05, VB = 38, VH = 25, SOBE = 17, PULO = .62, TOPO = 5;
const sorteador = (s) => () => (s = (s * 48271) % 2147483647) / 2147483647;
const BASE = [110, 92, 74, 56, 38, 20], ALVO = [128, 34, 126, 70, 112]; // altura de cada andar e onde fica a escada que o pedreiro usa
const ENFEITE = [[0, 62, 1], [1, 94, 0], [2, 54, 1], [3, 134, 0]], MARRETAS = [[1, 86], [3, 104]]; // [andar, x, quebrada]
const rumo = (i) => (i % 2 || !i ? -1 : 1), pisa = (i, x) => (i === TOPO || !i ? BASE[i] : BASE[i] + (i % 2 ? 1 - x / L : x / L) * 4 - 2);

/** Uma subida inteira. Sem controle, o pedreiro fica parado no começo e leva todos os barris. */
export function subida(semente, controle = true) {
  const r = sorteador(semente), quadros = [], marretas = MARRETAS.map((m) => [...m, true]), h = { i: 0, x: 26, modo: "anda", y: 0, pulo: 0, dir: 1, marreta: 0, caido: 0 }; let barris = [], textos = [], pontos = 0, proximo = .6, joga = 0, n = 0, fim = 0, pulos = 0, marteladas = 0, morto = false;
  const chega = (b, i, x) => { let t = 0, k = b.i, bx = b.x; while (k > i) { const f = rumo(k) > 0 ? 148 : 12; t += Math.abs(f - bx) / VB + .3; bx = f; k--; } const d = (x - bx) * rumo(k); return k === i && d > -5 ? t + d / VB : 99; };
  for (let q = 0; q < (controle ? 1300 : 420) && !morto; q++) {
    const t = q * DT; if (t > proximo && !fim) { joga = .55; proximo = t + 1.9 + r() * 1.1; } if (joga > 0) { joga -= DT; if (joga <= .2 && joga + DT > .2) barris.push({ id: ++n, i: 4, x: 38, y: pisa(4, 38) - 3.5, modo: "rola", vy: 0, giro: 0 }); }
    barris = barris.filter((b) => {
      if (b.modo === "rola") { const antes = b.x; b.x += rumo(b.i) * VB * DT; b.giro += rumo(b.i) * .5; b.y = pisa(b.i, b.x) - 3.5; const [a, z] = rumo(b.i) > 0 ? [0, 147] : [b.i ? 13 : 8, 160]; if (!b.i && b.x < a) return false; if (b.x < a || b.x > z) { b.modo = "cai"; b.i--; b.vy = 12; }
        const e = b.i > 0 && b.modo === "rola" && [ALVO[b.i - 1], ...ENFEITE.filter(([i, , q]) => i === b.i - 1 && !q).map(([, x]) => x)].find((x) => (antes - x) * (b.x - x) <= 0); if (e && r() < .2 && !(h.i === b.i - 1 && Math.abs(h.x - e) < 26)) { b.modo = "desce"; b.x = e; b.i--; } }
      else { b.vy += b.modo === "cai" ? 300 * DT : 0; b.y += (b.modo === "cai" ? b.vy : 30) * DT; if (b.modo === "cai") b.x += rumo(b.i) * -6 * DT; const c = pisa(b.i, b.x) - 3.5; if (b.y >= c) { b.y = c; b.modo = "rola"; } } return true;
    });
    if (h.caido > 0) h.caido -= DT; if (h.marreta > 0) h.marreta -= DT;
    if (controle && h.i < TOPO) {
      const alvo = ALVO[h.i], chegou = Math.abs(alvo - h.x) < 1.2; if (h.modo === "sobe") { h.y += SOBE * DT; if (h.y >= pisa(h.i, h.x) - pisa(h.i + 1, h.x)) { h.i++; h.y = 0; h.modo = "anda"; } } else {
        const perto = barris.filter((b) => b.i === h.i && b.modo !== "cai" && Math.abs(b.y - pisa(h.i, h.x)) < 14).map((b) => { const d = (h.x - b.x) * rumo(b.i), contra = rumo(b.i) * h.dir < 0 && !chegou; return { b, d, t: d / (VB + (contra ? VH : 0)), contra }; }).filter((o) => o.d > -4 && o.t < .33); let anda = !chegou;
        if (perto.length && !h.marreta && h.pulo <= 0) { h.pulo = PULO; h.parado = !perto[0].contra; pulos++; pontos += 100; textos.push({ x: h.x, y: pisa(h.i, h.x) - 20, s: "100", t: .9 }); } if (h.pulo > 0) { h.pulo -= DT; if (h.parado) anda = false; }
        if (chegou && h.pulo <= 0 && !(h.marreta > 0)) { const livre = barris.every((b) => { const a = chega(b, h.i + 1, alvo), c = chega(b, h.i, alvo); return !(a > .3 && a < 1.75) && c > .6; }); if (livre || h.i === 4) { h.modo = "sobe"; h.y = 0; h.x = alvo; } }
        else if (anda) { h.dir = Math.sign(alvo - h.x); h.x += h.dir * Math.min(Math.abs(alvo - h.x), VH * DT); } marretas.forEach((m) => { if (m[2] && m[0] === h.i && Math.abs(m[1] - h.x) < 4) { m[2] = false; h.marreta = 5.2; } });
      }
    } else if (controle && !fim) { fim = t; pontos += 1000; }
    const u = 1 - h.pulo / PULO, alto = h.pulo > 0 ? 56 * u * (1 - u) : 0, chao = pisa(h.i, h.x) - h.y - alto; h.alto = alto;
    barris = barris.filter((b) => { if (h.marreta > 0 && Math.abs(b.x - h.x) < 11 && Math.abs(b.y - chao + 4) < 9) { marteladas++; pontos += 300; textos.push({ x: b.x, y: b.y - 10, s: "300", t: .9 }); return false; } if (!h.caido && Math.abs(b.x - h.x) < 5.4 && Math.abs(b.y - chao + 4.5) < 6.6) { if (controle) morto = true; else if (h.caido <= 0) { h.caido = 1.6; return false; } } return true; }); if (h.caido < 0) h.caido = 0; if (h.marreta < 0) h.marreta = 0;
    textos.forEach((x) => { x.t -= DT; x.y -= 8 * DT; }); textos = textos.filter((x) => x.t > 0);
    quadros.push({ x: h.x, y: chao, modo: h.caido ? "caido" : h.modo, dir: h.dir, alto, marreta: h.marreta > 0, fim: fim ? t - fim : 0, joga, pontos, barris: barris.map((b) => [b.x, b.y, b.giro, b.modo === "desce"]), marretas: marretas.filter((m) => m[2]).map(([i, x]) => [x, pisa(i, x) - 13]), textos: textos.map((x) => [x.x, x.y, x.s]) }); if (fim && t - fim > 3.4) break;
  }
  return { quadros, morto: morto || (controle && !fim), pulos, marteladas, dura: quadros.length * DT };
}

const TINTAS = { y: "#ffd23a", a: "#fff0a0", s: "#ffc89a", k: "#20140e", o: "#ff7a2a", b: "#3a62d8", h: "#6a3a1a", m: "#8a4a1c" };
const ANDA = [["..yyyy...", ".yyyyyaa.", "..hsks...", "..ssss...", ".oooo....", "sooooos..", ".oooo....", ".bbbb....", ".bb.bb...", ".b...b...", "kk...kk.."], ["..yyyy...", ".yyyyyaa.", "..hsks...", "..ssss...", "..ooo....", ".osos....", "..ooo....", "..bbb....", "..bbb....", "..bb.....", "..kkk...."]];
const SALTA = ["..yyyy...", ".yyyyyaa.", "..hsks...", "s.ssss.s.", ".oooooo..", "..oooo...", "..oooo...", ".bbbbbb..", ".bb..bbk.", "kb....k..", "k........"], COSTAS = ["..yyyyy..", ".yyyyyyy.", "..hhhhh.s", "..hhhhh.o", "s.ooooooo", "ooooooo..", "..ooooo..", "..bbbbb..", "..bb.bb..", "..bb.kk..", "..kk....."];
const FESTA = ["s.yyyy.s.", "oyyyyyyo.", "o.skks.o.", ".osssso..", "..oooo...", "..oooo...", "..oooo...", "..bbbb...", "..b..b...", "..b..b...", ".kk..kk.."];

const cena = ({ g, ret, bola, escrever }) => {
  const normal = subida(5537), solta = subida(7, false), obra = document.createElement("canvas"); obra.width = L; obra.height = A; const o = obra.getContext("2d"), tijolo = (c, x, y, w, h) => { o.fillStyle = c; o.fillRect(Math.round(x), Math.round(y), w, h); };
  tijolo("#05050c", 0, 0, L, A); const escada = (x, y0, y1, quebrada) => { for (let y = Math.round(y0); y < y1; y++) { const v = (y - y0) / (y1 - y0); if (quebrada && v > .36 && v < .66) continue; tijolo("#4fd8ee", x - 4, y, 1, 1); tijolo("#4fd8ee", x + 3, y, 1, 1); if ((y - Math.round(y0)) % 4 === 2) tijolo("#a8f0fa", x - 3, y, 6, 1); } };
  ALVO.forEach((x, i) => escada(x, pisa(i + 1, x), pisa(i, x), 0)); ENFEITE.forEach(([i, x, q]) => escada(x, pisa(i + 1, x), pisa(i, x), q)); [96, 126].forEach((x) => tijolo("#4fd8ee", x === 96 ? 97 : 126, 22, 1, 14));
  for (let i = 0; i <= TOPO; i++) { const [a, b] = i === TOPO ? [92, 132] : i === 0 ? [0, 160] : i % 2 ? [16, 160] : [0, 144]; for (let x = a; x < b; x += 4) { const y = Math.round(pisa(i, x)); tijolo("#ff7a9a", x, y, 4, 1); tijolo("#e0305e", x, y + 1, 4, 5); tijolo("#6a0f2e", x + (x / 4 % 2 ? 0 : 2), y + 2, 2, 1); tijolo("#6a0f2e", x + 1, y + 3, 2, 1); tijolo("#e0305e", x, y + 5, 4, 1); } }
  tijolo("#3a6ae0", 1, 99, 9, 11); tijolo("#8ab0ff", 1, 101, 9, 1); tijolo("#8ab0ff", 1, 106, 9, 1); tijolo("#1a3a9a", 8, 99, 2, 11);
  const barril = (x, y, a, deitado) => { if (deitado) { ret("#8a4a18", x - 5, y - 3, 10, 7); ret("#d88a3a", x - 4, y - 3, 8, 5); ret("#4fa0e8", x - 3, y - 3, 1, 7); ret("#4fa0e8", x + 2, y - 3, 1, 7); return; } bola("#8a4a18", x, y, 4, 4); bola("#d88a3a", x, y, 3, 3); [0, 2].forEach((d) => ret("#ffe0a8", x - .5 + Math.cos(a + d * 1.57) * 1.6, y - .5 + Math.sin(a + d * 1.57) * 1.6, 1, 1)); ret("#5a2c0c", x - .5, y - .5, 1, 1); };
  const boneco = (mapa, x, y, dir) => mapa.forEach((l, j) => [...l].forEach((c, i) => { if (TINTAS[c]) ret(TINTAS[c], x + (dir > 0 ? i - 4 : 4 - i), y - 11 + j, 1, 1); }));
  const marreta = (x, y, dir, baixa) => { if (baixa) { ret("#a8662a", x + (dir > 0 ? 4 : -8), y - 5, 5, 1); ret("#ffd23a", x + (dir > 0 ? 8 : -12), y - 8, 4, 7); ret("#fff0a0", x + (dir > 0 ? 8 : -12), y - 8, 4, 1); } else { ret("#a8662a", x, y - 15, 1, 5); ret("#ffd23a", x - 3, y - 19, 7, 4); ret("#fff0a0", x - 3, y - 19, 7, 1); } };
  // Gorila cinza da obra: bate no peito ou rola um barril
  const gorila = (t, joga, caiu) => {
    const c = "#6f7a9c", esc = "#4a5376", luz = "#aab4d0", Y = caiu ? 38 + Math.min(70, caiu * caiu * 30) : 37, e = Math.sin(t * 9) > 0; if (caiu > 2.2) return; bola(esc, 17, Y - 2, 5, 2.6); bola(esc, 29, Y - 2, 5, 2.6); bola(c, 23, Y - 9, 9, 7.4); bola(luz, 23, Y - 8, 5, 5); bola(c, 23, Y - 15, 10, 5); bola(c, 23, Y - 19, 5.4, 4.6); ret(luz, 19, Y - 20, 8, 5); ret("#20243a", 20, Y - 19, 2, 2); ret("#20243a", 24, Y - 19, 2, 2); ret("#20243a", 20, Y - 16, 6, joga > 0 || caiu ? 2 : 1); ret("#ffffff", 21, Y - 16, 1, 1); ret("#ffffff", 24, Y - 16, 1, 1);
    if (joga > 0 && !caiu) { [[31, Y - 12], [33, Y - 8], [35, Y - 5]].forEach(([x, y]) => bola(c, x, y, 3, 3)); [[14, Y - 12], [13, Y - 7]].forEach(([x, y]) => bola(c, x, y, 3, 3)); if (joga > .2) barril(38, pisa(4, 38) - 4, t * 4); } else [[-1, e], [1, !e]].forEach(([l, sobe]) => (sobe ? [[11, -17], [12, -21]] : [[10, -12], [6, -8]]).forEach(([x, y]) => bola(c, 23 + x * l, Y + y, 3, 3)));
  };
  return (t, { controle, personagem, placar }) => {
    const { quadros } = controle ? normal : solta, q = quadros[Math.floor(t / DT) % quadros.length]; g.drawImage(obra, 0, 0); [[5, 33], [5, 26], [11, 33.5]].slice(0, 2).forEach(([x, y]) => { ret("#8a4a18", x - 4, y - 3, 7, 7); ret("#d88a3a", x - 3, y - 3, 5, 7); ret("#4fa0e8", x - 4, y - 2, 7, 1); ret("#4fa0e8", x - 4, y + 2, 7, 1); });
    for (let i = 0; i < 4; i++) { const v = (t * 2 + i * .25) % 1; ret(["#ff5a2a", "#ffb02a", "#fff08a"][i % 3], 2 + i * 2 + Math.sin(t * 9 + i * 2), 98 - v * 9, v > .6 ? 1 : 2, v > .6 ? 1 : 3); }
    q.marretas.forEach(([x, y]) => { ret("#a8662a", x, y + 2, 1, 7); ret("#ffd23a", x - 3, y, 7, 4); ret("#fff0a0", x - 3, y, 7, 1); }); gorila(t, q.joga, q.fim > .5 ? q.fim - .5 : 0);
    // A gaiola do papagaio, no alto da obra
    const voa = q.fim > .4, px = voa ? 118 + Math.sin(q.fim * 2.4) * 15 : 119, py = voa ? 13 - Math.abs(Math.sin(q.fim * 2)) * 6 : 14, bate = Math.floor(t * (voa ? 11 : 3)) % 2; ret("#35c04a", px - 2, py - 3, 5, 5); ret("#ff4a3a", px - 2, py - 5, 4, 2); ret("#ffffff", px - 1, py - 4, 1, 1); ret("#ffd23a", px - 4, py - 4, 2, 2); ret("#2a62e0", px + 2, py + 1, 3, 1); ret("#1f8a34", px + 1, bate ? py - 5 : py - 1, 2, 3); if (!voa) for (let i = 0; i < 5; i++) ret("#ffe08a", 114 + i * 3, 7, 1, 13); ret("#ffe08a", voa ? 128 : 114, 6, voa ? 1 : 13, voa ? 14 : 1); if (voa) { ret("#ff5a7a", q.x - 2, 1 + Math.sin(t * 6), 2, 2); ret("#ff5a7a", q.x + 1, 1 + Math.sin(t * 6), 2, 2); ret("#ff5a7a", q.x - 2, 3 + Math.sin(t * 6), 5, 1); ret("#ff5a7a", q.x - 1, 4 + Math.sin(t * 6), 3, 1); }
    q.barris.forEach(([x, y, a, d]) => barril(x, y, a, d));
    if (personagem) { const { x, y, modo, dir } = q, passo = Math.floor(x / 4) % 2; if (modo === "caido") { g.save(); g.translate(Math.round(x), y - 4); g.rotate(-1.57); boneco(ANDA[1], 0, 5, 1); g.restore(); [0, 1, 2].forEach((i) => ret("#ffe14a", x + Math.cos(t * 5 + i * 2.1) * 8, y - 12 + Math.sin(t * 5 + i * 2.1) * 2, 2, 2)); } else { boneco(q.fim ? FESTA : modo === "sobe" ? COSTAS : q.alto > 1 ? SALTA : ANDA[passo], x, y, modo === "sobe" ? (Math.floor(y / 4) % 2 ? 1 : -1) : dir); if (q.marreta) marreta(Math.round(x), Math.round(y), dir, Math.floor(t * 7) % 2); } }
    q.textos.forEach(([x, y, s]) => escrever(s, Math.round(x) - 6, Math.round(y), "#ffffff", 1));
    if (placar) { escrever(String(q.pontos).padStart(5, "0"), 44, 3, "#ffffff", 2); escrever(String(Math.max(0, 5000 - Math.floor((t % (quadros.length * DT)) / 1.6) * 100)), 136, 24, "#8ef07a", 1); escrever("BÔNUS", 138, 17, "#ffd23a", 1); }
  };
};
registrar("kong", { tamanho: [L, A], cena });
