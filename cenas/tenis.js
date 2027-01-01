// Tênis do Odyssey de 1972: o aparelho só desenha quadrados e uma linha. A quadra é uma folha de plástico grudada na TV.
import { registrar } from "../tela.js";

const L = 160, A = 120, X = [22, 138], TEMPO = 1.35;
const acaso = (i) => { const s = Math.sin(i * 91.7 + 12.3) * 43758.5453; return s - Math.floor(s); }, lento = (v) => { const q = Math.min(1, Math.max(0, v)); return q * q * (3 - 2 * q); };

/** A folha de plástico, em qualquer tamanho. */
export function quadra(g, w, h) {
  const e = w / L, r = (c, x, y, a, b) => { g.fillStyle = c; g.fillRect(x * e, y * e, a * e, b * e); }; g.save(); g.scale(1, h / (A * e)); for (let i = 0; i < 10; i++) r(i % 2 ? "#1f7a44" : "#27894e", i * 16, 0, 16, A);
  r("#15382c", 0, 0, L, 13); ["#f2c9a0", "#e8a46a", "#b8764a", "#f6dcc0"].forEach((c, i) => { for (let j = 0; j < 14; j++) { const x = 2 + j * 11.6 + i * 2.9, y = 3 + (j + i) % 3 * 2.6; r(c, x, y, 2.2, 2.4); r(["#ffd23f", "#ff6a4a", "#6ab8ff", "#ffffff"][(i + j) % 4], x - .4, y + 2.4, 3, 2.6); } }); r("#f4efe0", 0, 13, L, 1);
  r("#c8643a", 10, 19, 140, 94); r("#d2703f", 10, 19, 140, 30); const b = "#fff8e8"; [[16, 25, 128, 1.4], [16, 105.6, 128, 1.4], [16, 35, 128, 1], [16, 96, 128, 1], [48, 65.5, 64, 1]].forEach((q) => r(b, ...q)); [[16, 25, 1.4, 82], [142.6, 25, 1.4, 82], [48, 35, 1, 62], [111, 35, 1, 62]].forEach((q) => r(b, ...q));
  r("#2a1a12", 78, 20, 4, 3); r("#2a1a12", 78, 109, 4, 3); r("#f4efe0", 74.5, 14.5, 11, 4); r("#3a62d8", 78, 13.4, 4, 3); g.restore();
}

// Uma partida: cada lance sai de um jogador e chega ao outro fazendo curva, que é o efeito do botão "English"
function partida(semente, ralis, parado) {
  const lances = [], mao = [[[0, .5]], [[0, .5]]], pontos = [0, 0]; let t = 0, n = semente * 40, lado = parado ? 1 : 0;
  ralis.forEach((trocas) => {
    let y = .5; mao[lado].push([t + .9, .5]); t += .9; for (let i = 0; i <= trocas; i++) { const fim = i === trocas, para = .14 + acaso(n++) * .72, curva = (acaso(n++) - .5) * .5; lances.push({ t, lado, y, para, curva, fim, p: [...pontos] }); mao[1 - lado].push([t + TEMPO, fim ? para + (para > .5 ? -.36 : .36) : para]); t += TEMPO * (fim ? 1.25 : 1); if (fim) pontos[lado]++; else { y = para; lado = 1 - lado; } } lances.at(-1).depois = [...pontos];
  });
  if (parado) mao[0] = [[0, .22]]; return { lances, mao, total: t + 1 };
}
const JOGO = partida(4, [5, 3, 6, 4]), SOZINHO = partida(9, [0, 0, 0, 0], true);
const agora = (j, t) => {
  const l = j.lances.findLast((q) => q.t <= t), v = l ? (t - l.t) / TEMPO : 0, mao = j.mao.map((m) => { const i = m.findLastIndex((q) => q[0] <= t), a = m[i], b = m[i + 1] ?? a; return b === a ? a[1] : a[1] + (b[1] - a[1]) * lento((t - a[0]) / (b[0] - a[0]) * 1.2 - .1); });
  return { mao, p: !l ? [0, 0] : v > 1.02 ? l.depois ?? l.p : l.p, bola: l && v <= (l.fim ? 1.25 : 1) ? [X[l.lado] + (X[1 - l.lado] - X[l.lado]) * v, l.y + (l.para - l.y) * v + l.curva * Math.sin(Math.min(1, v) * Math.PI)] : null };
};

const quadro = (folha) => { const q = document.createElement("canvas"); q.width = L; q.height = A; const g = q.getContext("2d"); if (folha) quadra(g, L, A); return [q, g]; };
const cena = (folha, marcas) => ({ g, ret }) => {
  const [q] = quadro(folha), [b, gb] = quadro(), Y = (v) => 22 + v * 84, treme = (t) => (acaso(Math.floor(t * 11)) - .5) * .4;
  return (t, { controle, personagem, placar, defeito }) => {
    const j = controle ? JOGO : SOZINHO; let { mao, p, bola } = agora(j, t % j.total), some = (c) => defeito === c; if (some("raquete")) mao[0] += treme(t);
    if (some("deriva")) bola = [80 + Math.sin(t * .37) * 46 + Math.sin(t * 1.9) * 7, .5 + Math.sin(t * .29 + 1) * .4]; // a bola escorrega devagar, longe dos jogadores
    // A folha é de plástico: com a imagem estragada, ela continua inteira e só a luz de trás muda
    if (some("sochuvisco")) { const d = g.createImageData(L, A); for (let i = 0; i < d.data.length; i += 4) { const v = 50 + Math.random() * 205; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); g.globalCompositeOperation = "multiply"; g.drawImage(q, 0, 0); g.globalCompositeOperation = "source-over"; return; }
    ret("#0a0c10", 0, 0, L, A); if (folha) g.drawImage(q, 0, 0); const rasga = some("rasgado"), c = rasga ? gb : g; if (rasga) gb.clearRect(0, 0, L, A);
    const luz = (x, y, w, h) => { c.fillStyle = "#ffffff"; c.globalAlpha = .28; c.fillRect(x - 1, y - 1, w + 2, h + 2); c.globalAlpha = 1; c.fillRect(x, y, w, h); }, [w, h] = folha ? [8, 8] : [5, 14]; if (!some("semlinha")) luz(L / 2 - 1, folha ? 24 : 0, 2, folha ? 84 : A); if (some("solinha")) return;
    if (personagem) luz(X[0] - w, Math.round(Y(mao[0]) - h / 2), w, h); luz(X[1], Math.round(Y(mao[1]) - h / 2), w, h); if (bola && !some("sembola")) luz(Math.round(bola[0]) - 2, Math.round(Y(bola[1])) - 2, 4, 4);
    if (rasga) for (let y = 0; y < A; y += 2) { const d = Math.round((((y * (1.5 + Math.sin(t * .7) * .5) + t * 38) % L) + L) % L); [d, d - L].forEach((x) => g.drawImage(b, 0, y, L, 2, x, y, L, 2)); g.globalAlpha = .5; ret("#050508", d - 5, y, 11, 2); g.globalAlpha = 1; }
    // No Odyssey 200 o placar é uma marquinha de cada lado, que anda a cada ponto
    if (marcas && placar && !some("semplacar")) [0, 1].forEach((i) => luz((i ? 90 : 10) + p[i] * 14, 6, 3, 9));
  };
};
registrar("tenis", { tamanho: [L, A], cena: cena(true) }); registrar("tenis100", { tamanho: [L, A], cena: cena(false) }); registrar("tenis200", { tamanho: [L, A], cena: cena(false, true) });
