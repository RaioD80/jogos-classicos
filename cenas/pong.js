// Pong: tênis, futebol e paredão se revezam. A partida é calculada uma vez, e por isso a bola sempre chega onde a raquete está.
import { registrar } from "../tela.js";

const L = 160, A = 120, TOPO = 9, ALTO = 102, TEMPO = 1.15, FORA = 1.2; // TEMPO: quanto a bola leva de um lado ao outro
const acaso = (i) => { const s = Math.sin(i * 127.1 + 31.7) * 43758.5453; return s - Math.floor(s); };
// A bola anda em linha reta e volta quando bate em cima ou embaixo. y vai de 0 a 1.
const dobra = (y) => { const v = ((y % 2) + 2) % 2; return v < 1 ? v : 2 - v; };
const lento = (v) => { const q = Math.min(1, Math.max(0, v)); return q * q * (3 - 2 * q); };

// saques: quantas vezes a bola vai e volta antes de alguém errar. Quem marca o ponto saca, como no aparelho de verdade.
function jogo(semente, saques, { comeca = 0, espera = .8, tempo = TEMPO } = {}) {
  const lances = [], mao = [[[0, .5]], [[0, .5]]], p = [0, 0]; let t = 0, n = semente * 50, lado = comeca, y = .5;
  saques.forEach((trocas) => {
    mao[lado].push([t + espera, .5]); y = .5; t += espera;
    for (let i = 0; i <= trocas; i++) {
      const alvo = .1 + acaso(n++) * .8, rumo = [alvo, -alvo, 2 - alvo, alvo][Math.floor(acaso(n++) * 4)], ultima = i === trocas, dura = tempo * (ultima ? FORA : 1);
      lances.push({ t, ate: t + dura, lado, y, rumo: ultima ? y + (rumo - y) * FORA : rumo, fora: ultima, p: [...p] }); mao[1 - lado].push([t + tempo, ultima ? dobra(alvo + (alvo > .5 ? -.34 : .34)) : alvo]); t += dura; if (ultima) p[lado]++; else { y = alvo; lado = 1 - lado; }
    }
    lances.at(-1).depois = [...p];
  });
  return { lances, mao, total: t + 1.1, fim: [...p] };
}
const partida = (j, t) => {
  const l = j.lances.findLast((q) => q.t <= t), vai = l ? (t - l.t) / (l.ate - l.t) : 0, mao = j.mao.map((m) => { const i = m.findLastIndex((q) => q[0] <= t), a = m[i], b = m[i + 1] ?? a; return b === a ? a[1] : a[1] + (b[1] - a[1]) * lento((t - a[0]) / (b[0] - a[0]) * 1.25 - .15); });
  return { bola: l && vai <= 1 ? { lado: l.lado, v: vai * (l.fora ? FORA : 1), y: dobra(l.y + (l.rumo - l.y) * vai) } : null, mao, p: !l ? [0, 0] : vai > 1 ? l.depois ?? l.p : l.p };
};
const TENIS = jogo(3, [5, 3, 6]), FUTEBOL = jogo(8, [4, 6, 3]), PAREDAO = jogo(14, [5, 4], { tempo: TEMPO * 1.45 }), SOZINHO = jogo(5, [0, 0, 0, 0, 0], { comeca: 1 });
const ORDEM = [TENIS, FUTEBOL, PAREDAO], VOLTA = ORDEM.reduce((s, j) => s + j.total, 0);

// campos: a cor de cada jogo, [fundo, linha, esquerda, direita, bola]
const cena = (campos) => ({ ret, escrever }) => (t, { controle, personagem, placar, defeito }) => {
  let q = t % VOLTA, qual = 0; while (q >= ORDEM[qual].total) { q -= ORDEM[qual].total; qual++; } if (!controle) { qual = 0; q = t % SOZINHO.total; }
  const [fundo, linha, esq, dir, cor] = campos[qual], { bola, mao, p } = partida(controle ? ORDEM[qual] : SOZINHO, q), Y = (v, h = 0) => Math.round(TOPO + 2 + v * (ALTO - 4) - h / 2);
  if (!controle) mao[0] = .24; if (defeito === "raquete") { const s = Math.floor(t * 11); mao[0] = Math.min(.95, Math.max(.05, mao[0] + (acaso(s) - .5) * (acaso(Math.floor(t * 1.7)) > .3 ? .5 : .12))); }
  ret(fundo, 0, 0, L, A); ret(linha, 0, TOPO - 3, L, 3); ret(linha, 0, TOPO + ALTO, L, 3);
  const pula = defeito === "nivel" && Math.sin(t * 2.1) + Math.sin(t * 5.3) * .6 > 0, raquete = (x, v, c, h0 = 20) => { const h = pula ? h0 / 2 : h0; if (personagem) ret(c, x, Math.max(TOPO, Math.min(TOPO + ALTO - h, Y(v, h))), 4, h); };
  if (qual === 2) {
    ret(linha, 4, TOPO - 3, 5, ALTO + 6); raquete(138, mao[0], esq, 18); raquete(148, mao[1], dir, 18);
    if (bola && personagem) { const x = bola.lado ? 144 : 134, v = bola.v, vai = v < .5 ? v * 2 : 2 - v * 2; ret(cor, Math.round(x + (11 - x) * vai), Y(bola.y, 4), 4, 4); }
  } else {
    for (let y = TOPO + 3; y < TOPO + ALTO; y += 8) ret(linha, L / 2 - 1, y, 2, 4);
    if (qual === 1) [0, L - 4].forEach((x) => { ret(linha, x, TOPO - 3, 4, 32); ret(linha, x, TOPO + ALTO - 29, 4, 32); });
    raquete(12, mao[0], esq, qual ? 16 : 20); raquete(L - 16, mao[1], dir, qual ? 16 : 20); if (qual === 1) { raquete(112, mao[0], esq, 16); raquete(44, mao[1], dir, 16); }
    if (bola && personagem) { const de = bola.lado ? L - 20 : 16, ate = bola.lado ? 16 : L - 20; ret(cor, Math.round(de + (ate - de) * bola.v), Y(bola.y, 4), 4, 4); }
  }
  if (placar) { escrever(String(p[0]), (qual === 2 ? 46 : 52) - 12, 17, qual === 2 ? esq : linha, 4); escrever(String(p[1]), qual === 2 ? 82 : 96, 17, qual === 2 ? dir : linha, 4); }
};
const CORES = {
  pong: Array(3).fill(["#14161a", "#dfe3dc", "#f4f6f0", "#f4f6f0", "#ffffff"]), // televisão em preto e branco
  pong2: [["#1c6b3c", "#d9f0c8", "#ffe14a", "#ff8a4a", "#ffffff"], ["#1f4fa8", "#cfe0ff", "#ffe14a", "#ff6a5a", "#ffffff"], ["#7a2f5a", "#ffd0e6", "#8af0ff", "#ffe14a", "#ffffff"]],
  pong6: [["#2a7a3a", "#f2f0e0", "#f2f0e0", "#f2f0e0", "#ffffff"], ["#245fa6", "#f2f0e0", "#ffd23f", "#ff7a4a", "#ffffff"], ["#8a3a24", "#f2f0e0", "#ffd23f", "#8ae0ff", "#ffffff"]],
};
Object.entries(CORES).forEach(([nome, campos]) => registrar(nome, { tamanho: [L, A], cena: cena(campos) }));
