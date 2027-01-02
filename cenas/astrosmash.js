// Astrosmash: a chuva de pedras é calculada uma vez, vinte passos por segundo, como no Intellivision. O canhão mira, anda e atira sozinho.
import { registrar } from "../tela.js";

const L = 160, A = 120, CHAO = 100, DT = .05, TIRO = 190, ANDA = 84;
const sorteador = (s) => () => (s = (s * 48271) % 2147483647) / 2147483647;
const CORES = ["#ffd23f", "#ff6a3c", "#5fd35a", "#e8b878", "#6ab8ff", "#ff8ad0", "#f2f2ea"];
const TAMANHO = { grande: [7, 6], pequena: [4, 3.5], giro: [5, 5] }; // metade da largura e da altura

/** Uma rodada inteira. Sem controle, o canhão fica parado e não atira. */
export function rodada(semente, dura, controle = true) {
  const r = sorteador(semente), quadros = [], N = Math.round(dura / DT); let pedras = [], tiros = [], estouros = [], x = 80, pontos = 0, espera = 0, proxima = .4, n = 0, perdidas = 0, batidas = 0;
  const estoura = (p, c = p.c) => estouros.push({ x: p.x, y: p.y, c, t: 0, r: TAMANHO[p.tipo][0] });
  for (let i = 0; i < N; i++) {
    const t = i * DT, nivel = Math.min(2, Math.floor(t / (dura / 3)));
    if (t > proxima && t < dura - 6) { n++; const giro = controle && n % 11 === 7; let px = 14 + r() * (L - 28); if (!controle && Math.abs(px - x) < 18) px += px < x ? -22 : 22; pedras.push({ id: n, tipo: giro ? "giro" : r() > .42 ? "grande" : "pequena", x: px, y: -7, vx: (r() - .5) * (controle ? 15 : 5), vy: 17 + nivel * 3 + r() * 11, c: giro ? "#ffffff" : CORES[Math.floor(r() * CORES.length)], f: Math.floor(r() * 3), mira: 0 }); proxima = t + (controle ? .46 - nivel * .05 : .9) + r() * .3; }
    // Mira: a pedra mais baixa que nenhum tiro vai acertar
    if (controle) {
      const livres = pedras.filter((p) => p.mira < t && p.y > 4).map((p) => { const falta = Math.max(0, (CHAO - 10 - p.y) / (TIRO + p.vy)), anda = Math.abs(p.x + p.vx * falta - x) / ANDA; return { p, ate: p.x + p.vx * (falta + anda * .6), urgente: (CHAO - p.y) / p.vy - (p.tipo === "giro" ? 1.4 : 0) + anda * .5 }; }).sort((a, b) => a.urgente - b.urgente), a = livres[0];
      if (a) { const d = a.ate - x; x += Math.max(-ANDA * DT, Math.min(ANDA * DT, d)); if (Math.abs(a.ate - x) < 1.6 && espera <= 0) { tiros.push({ x, y: CHAO - 10 }); a.p.mira = t + (CHAO - a.p.y) / TIRO + .1; espera = .3; } } espera -= DT; x = Math.max(9, Math.min(L - 9, x));
    }
    tiros.forEach((q) => { q.y -= TIRO * DT; }); tiros = tiros.filter((q) => q.y > -6 && !q.fim); estouros.forEach((e) => { e.t += DT; }); estouros = estouros.filter((e) => e.t < .5);
    const novas = []; pedras = pedras.filter((p) => {
      p.x += p.vx * DT; p.y += p.vy * DT; if (p.x < 7 || p.x > L - 7) p.vx *= -1; const [lx, ly] = TAMANHO[p.tipo], q = tiros.find((z) => !z.fim && Math.abs(z.x - p.x) < lx + 1 && z.y < p.y + ly && z.y > p.y - ly - TIRO * DT);
      if (q) { q.fim = true; estoura(p); pontos += { grande: 10, pequena: 20, giro: 40 }[p.tipo] * (nivel + 1); if (p.tipo === "grande" && r() > .6) [-1, 1].forEach((l) => novas.push({ id: ++n, tipo: "pequena", x: p.x + l * 4, y: p.y, vx: l * (9 + r() * 7), vy: p.vy * .9, c: p.c, f: Math.floor(r() * 3), mira: 0 })); return false; }
      if (p.y > CHAO - ly) { estoura(p, "#e8b878"); perdidas += p.tipo === "giro" ? 100 : 1; if (Math.abs(p.x - x) < lx + 8) batidas++; pontos = Math.max(0, pontos - 5 * (nivel + 1)); return false; } return true;
    }); pedras.push(...novas);
    quadros.push({ x, nivel, pontos, pedras: pedras.map((p) => [p.tipo, p.x, p.y, p.c, p.f]), tiros: tiros.map((q) => [q.x, q.y]), estouros: estouros.map((e) => [e.x, e.y, e.c, e.t, e.r]) });
  }
  return { quadros, pontos, perdidas, batidas };
}

const PEDRAS = [
  ["...#####....", ".#########..", "###########.", "############", "############", "############", ".###########", "..#########.", "...######..."],
  ["..######....", ".########...", "##########..", "###########.", "############", "############", "###########.", ".#########..", "...#####...."],
  ["....#####...", "..########..", ".##########.", "############", "############", ".###########", ".##########.", "..########..", "....####...."],
], MIUDAS = [["..####.", ".######", "#######", "#######", ".#####.", "..###.."], [".####..", "######.", "#######", "#######", ".######", "...###."], ["..###..", ".#####.", "#######", "#######", "######.", ".####.."]];
const CEUS = [["#06060c", "#2f5a3a", "#1c3a26"], ["#1c2f9a", "#2f7a4a", "#1f5434"], ["#5a2a8a", "#8a4a2a", "#5f2f1c"]]; // o céu muda quando a pontuação sobe

const cena = ({ ret, escrever }) => {
  const normal = rodada(571, 48), solta = rodada(5, 16, false), estrelas = Array.from({ length: 34 }, (_, i) => [(i * 47) % 160, (i * 29) % 78, i % 5 ? "#8a90b0" : "#ffffff"]), escura = new Map();
  const sombra = (c) => { if (!escura.has(c)) escura.set(c, "#" + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * .6).toString(16).padStart(2, "0")).join("")); return escura.get(c); };
  const pedra = (mapa, x, y, c) => { const X = Math.round(x - mapa[0].length / 2), Y = Math.round(y - mapa.length / 2); mapa.forEach((l, j) => { const a = l.indexOf("#"), b = l.lastIndexOf("#"); ret(c, X + a, Y + j, b - a + 1, 1); ret(sombra(c), X + b - 1 - (j > mapa.length / 2 ? 2 : 0), Y + j, j > mapa.length / 2 ? 4 : 2, 1); }); ret(sombra(c), X + 3, Y + 2, 2, 2); };
  return (t, { controle, personagem, placar }) => {
    const { quadros } = controle ? normal : solta, q = quadros[Math.floor(t / DT) % quadros.length], [ceu, serra, frente] = CEUS[q.nivel];
    ret(ceu, 0, 0, L, A); estrelas.forEach(([x, y, c], i) => { if ((i + Math.floor(t * 1.4)) % 9) ret(c, x, y, 1, 1); });
    for (let x = 0; x < L; x += 2) { const a = 11 + Math.abs(Math.sin(x * .047 + 1)) * 15 + Math.abs(Math.sin(x * .13)) * 5, b = 4 + Math.abs(Math.sin(x * .061 + 2.2)) * 11; ret(serra, x, CHAO - a, 2, a); ret(frente, x, CHAO - b, 2, b); }
    ret("#c98a4a", 0, CHAO, L, 3); ret("#8a5426", 0, CHAO + 3, L, A - CHAO - 3);
    q.tiros.forEach(([x, y]) => { ret("#ffffff", x - 1, y, 2, 5); ret("#ffd23f", x - 1, y + 5, 2, 2); });
    q.pedras.forEach(([tipo, x, y, c, f]) => {
      if (tipo === "giro") { const v = Math.floor(t * 9) % 2; ret("#ff3b3b", x - 2, y - 2, 4, 4); (v ? [[-5, -1, 10, 2], [-1, -5, 2, 10]] : [[-4, -4, 3, 3], [1, 1, 3, 3], [1, -4, 3, 3], [-4, 1, 3, 3]]).forEach(([a, b, w, h]) => ret("#ffffff", x + a, y + b, w, h)); return; }
      pedra((tipo === "grande" ? PEDRAS : MIUDAS)[f], x, y, c);
    });
    q.estouros.forEach(([x, y, c, v, r]) => { for (let i = 0; i < 8; i++) { const a = i * .785 + r, d = 2 + v * (r * 3.4); ret(i % 2 ? c : "#fff6c8", x + Math.cos(a) * d - 1, y + Math.sin(a) * d * .8 - 1, v < .25 ? 3 : 2, v < .25 ? 3 : 2); } });
    if (personagem) { const x = Math.round(q.x); ret("#9fd0ff", x - 1, CHAO - 10, 2, 4); ret("#5f9fe8", x - 3, CHAO - 7, 6, 3); ret("#d9ecff", x - 7, CHAO - 4, 14, 2); ret("#3a6ac0", x - 8, CHAO - 2, 16, 2); [-7, -3, 1, 5].forEach((d) => ret("#14203a", x + d, CHAO - 1, 2, 1)); }
    if (placar) { escrever(String(q.pontos).padStart(5, "0"), 6, 107, "#ffe9a8", 2); escrever("X" + (q.nivel + 1), 76, 107, "#8ef07a", 2); [0, 1, 2].forEach((i) => { ret("#9fd0ff", 118 + i * 13, 108, 2, 3); ret("#d9ecff", 114 + i * 13, 111, 10, 4); }); }
  };
};
registrar("astrosmash", { tamanho: [L, A], cena });
