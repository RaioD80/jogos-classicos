// Cena animada da TV, inspirada em River Raid, e a aparência de cada defeito.
const L = 160, A = 120, PAINEL = 20, TRECHO = 30;
const sorte = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };

const AVIAO = ["...y...", "...y...", "..yyy..", "yyyyyyy", "yy.y.yy", "..yyy.."];
const BARCO = ["....k.....", "...kkk....", "rrrrrrrrrr", ".rrrrrrrr."];
const CORES = { y: "#f3d03e", k: "#161616", r: "#c8402f" };

function trecho(n) {
  const meia = 26 + Math.round(sorte(n) * 5) * 7;
  return { meia, ilha: meia > 46 && sorte(n + 50) > .4 ? 12 : 0, lado: sorte(n + 9) > .5 ? 1 : -1, posto: n % 3 === 0 };
}

export function criarTela(canvas) {
  const g = canvas.getContext("2d");
  let x = 80;

  const ret = (cor, a, b, w, h) => { g.fillStyle = cor; g.fillRect(Math.round(a), Math.round(b), w, h); };
  const figura = (linhas, a, b, w) => linhas.forEach((l, j) => [...l].forEach((ch, i) => {
    if (CORES[ch]) ret(CORES[ch], a + i * w, b + j * 2, w, 2);
  }));

  function jogo(t, comControle) {
    const avanco = t * 26;
    for (let y = 0; y < A - PAINEL; y += 2) {
      const s = trecho(Math.floor((avanco + A - y) / TRECHO));
      ret("#2f7d32", 0, y, L, 2);
      ret("#2c4fc9", 80 - s.meia, y, s.meia * 2, 2);
      if (s.ilha) ret("#2f7d32", 80 - s.ilha, y, s.ilha * 2, 2);
    }
    const canal = (s) => (s.ilha ? s.lado * (s.meia + s.ilha) / 2 : 0);
    const base = Math.floor(avanco / TRECHO);
    for (let n = base; n < base + 6; n++) {
      const s = trecho(n), y = avanco + A - (n + .5) * TRECHO - 6;
      if (y > A - PAINEL) continue;
      if (s.posto) {
        const px = 80 + canal(s) - 5;
        [0, 1, 2, 3].forEach((i) => ret(i % 2 ? "#e6e6e6" : "#c8402f", px, y - 4 + i * 5, 10, 5));
      } else {
        const px = s.ilha ? 80 - canal(s) - 10 : 80 + s.lado * (s.meia - 13) - 10;
        figura(BARCO, px, y, 2);
      }
    }
    const s = trecho(Math.floor((avanco + 40) / TRECHO));
    if (comControle) x += (80 + canal(s) - x) * .07; else x = 80;
    figura(AVIAO, x - 7, 82, 2);

    ret("#8b8f98", 0, A - PAINEL, L, PAINEL);
    ret("#161616", 0, A - PAINEL, L, 1);
    ret("#161616", 50, 105, 60, 10); ret("#8b8f98", 52, 107, 56, 6);
    [55, 79, 104].forEach((m) => ret("#161616", m, 107, 1, 3));
    ret("#f3d03e", 54 + 50 * (1 - ((avanco + 13) / (TRECHO * 3)) % 1 * .85), 105, 3, 10);
  }

  // Os efeitos mudam devagar de propósito, para não piscar.
  return function desenhar(t, defeito) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.filter = "none";
    if (defeito === "apagado") { ret("#08090c", 0, 0, L, A); return; }
    if (defeito === "blocos") {
      const passo = Math.floor(t / 1.5);
      ret("#111318", 0, 0, L, A);
      for (let i = 0; i < 150; i++) {
        const v = sorte(i + passo * 3);
        if (v > .45) ret(["#c8402f", "#2c4fc9", "#8b8f98", "#f3d03e", "#2f7d32"][i % 5], (i % 10) * 16, Math.floor(i / 10) * 8, v > .75 ? 16 : 8, v > .6 ? 8 : 4);
      }
      return;
    }
    jogo(defeito === "parado" ? 3 : t, defeito !== "controle");
    if (defeito === "cores") {
      g.globalCompositeOperation = "saturation"; ret("#808080", 0, 0, L, A);
      g.globalCompositeOperation = "source-over";
    }
    if (defeito === "tremendo") {
      for (let y = 0; y < A; y += 4) g.drawImage(canvas, 0, y, L, 4, Math.round(Math.sin(y * .13 + t * 3) * 7), y, L, 4);
      const barra = (t * 22) % (A + 30) - 30;
      g.globalAlpha = .45; ret("#000", 0, barra, L, 26); g.globalAlpha = 1;
      for (let i = 0; i < 90; i++) ret("#ffffff66", sorte(i + Math.floor(t * 6)) * L, sorte(i * 7 + Math.floor(t * 6)) * A, 2, 1);
    }
  };
}
