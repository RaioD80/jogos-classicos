// Pincéis que as cenas de jogo dividem: retângulo, bola e traço em pixels, e desenhos guardados já com o contorno escuro.
export const preso01 = (v) => Math.min(1, Math.max(0, v)), sorte = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };

/** r: retângulo. o: bola cheia. t: traço grosso por vários pontos. P troca as cores, se precisar. */
export const tinta = (d, P = (c) => c) => {
  const r = (c, x, y, w, h) => { d.fillStyle = P(c); d.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const o = (c, x, y, a, b = a) => { d.fillStyle = P(c); const n = Math.round(b); for (let j = -n; j <= n; j++) { const w = Math.round(a * Math.sqrt(Math.max(0, 1 - (j / (b + .4)) ** 2))); if (w) d.fillRect(Math.round(x) - w, Math.round(y) + j, w * 2, 1); } };
  const t = (c, e, ...pts) => { d.fillStyle = P(c); for (let i = 0; i + 3 < pts.length; i += 2) { const [x0, y0, x1, y1] = pts.slice(i, i + 4), n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let j = 0; j <= n; j++) d.fillRect(Math.round(x0 + (x1 - x0) * j / n - e / 2), Math.round(y0 + (y1 - y0) * j / n - e / 2), e, e); } };
  return { r, o, t };
};

/** Cada desenho é feito uma vez e fica guardado. K é a cor do contorno. */
export const estudio = (g, { K = "#1d1322", P = (c) => c } = {}) => {
  const memo = new Map(), novo = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
  const fundo = (nome, w, h, fn) => { if (!memo.has(nome)) { const c = novo(w, h); fn(tinta(c.getContext("2d"), P), c.getContext("2d")); memo.set(nome, c); } return memo.get(nome); };
  const peca = (nome, w, h, fn) => { if (!memo.has(nome)) { const a = novo(w, h), b = novo(w, h), d = b.getContext("2d"); fn(tinta(a.getContext("2d"), P)); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([x, y]) => d.drawImage(a, x, y)); d.globalCompositeOperation = "source-in"; d.fillStyle = P(K); d.fillRect(0, 0, w, h); d.globalCompositeOperation = "source-over"; d.drawImage(a, 0, 0); memo.set(nome, b); } return memo.get(nome); };
  /** Põe o desenho na tela. espelho vira para a esquerda, gira é em radianos, amassa é a altura de 0 a 1, com o pé no lugar. */
  const poe = (im, x, y, { espelho, gira = 0, amassa = 1 } = {}) => { if (!espelho && !gira && amassa === 1) { g.drawImage(im, Math.round(x), Math.round(y)); return; } g.save(); g.translate(Math.round(x) + im.width / 2, Math.round(y) + im.height * (amassa === 1 ? .5 : 1)); g.rotate(gira); g.scale(espelho ? -1 : 1, amassa); g.drawImage(im, -im.width / 2, amassa === 1 ? -im.height / 2 : -im.height); g.restore(); };
  const ret = (c, x, y, w, h) => { g.fillStyle = P(c); g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  return { fundo, peca, poe, ret };
};
