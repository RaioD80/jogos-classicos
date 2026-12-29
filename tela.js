// Cenas animadas da TV, inspiradas em cada jogo, e a aparência de cada defeito.
const L = 160, A = 120, PAINEL = 20, TRECHO = 30;
const sorte = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };

const AVIAO = ["...y...", "...y...", "..yyy..", "yyyyyyy", "yy.y.yy", "..yyy.."];
const BARCO = ["....k.....", "...kkk....", "rrrrrrrrrr", ".rrrrrrrr."];
const CORES = { y: "#f3d03e", k: "#161616", r: "#c8402f", w: "#fffdf0", s: "#dcd4bd", b: "#7a4a1c" };

// Um ovo com pernas, em dois passos.
const OVO = ["....kkkk....", "...kwwwwk...", "..kwwrrwwk..", "..kwwrrwwwk.", ".kwwwwwkwkwk", ".krrwwwkwkwk", ".krrwwwwwwwk", ".kwwwwrrwwsk", ".kwwwwrrwssk", "..kwwwwwssk.", "...kkkkkkk.."];
const PERNAS = [["...bb..bb...", "...bbb.bbb.."], ["..bb....bb..", ".bbb....bbb."]];

function trecho(n) {
  const meia = 26 + Math.round(sorte(n) * 5) * 7;
  return { meia, ilha: meia > 46 && sorte(n + 50) > .4 ? 12 : 0, lado: sorte(n + 9) > .5 ? 1 : -1, posto: n % 3 === 0 };
}

export function criarTela(canvas, cena = "rio") {
  const g = canvas.getContext("2d");
  let x = 80;

  const ret = (cor, a, b, w, h) => { g.fillStyle = cor; g.fillRect(Math.round(a), Math.round(b), w, h); };
  const figura = (linhas, a, b, w, h = 2) => linhas.forEach((l, j) => [...l].forEach((ch, i) => {
    if (CORES[ch]) ret(CORES[ch], a + i * w, b + j * h, w, h);
  }));

  // Mundo colorido: morros ao fundo, tocos para pular e moedas.
  function ovo(t, _, semPersonagem) {
    ["#3f9be8", "#58b0f0", "#74c4f6", "#96d8fa", "#b8e8fc"].forEach((c, i) => ret(c, 0, i * 18, L, 18));
    ret("#c8f0fc", 0, 90, L, 20);
    const bola = (c, a, b, rx, ry) => { g.fillStyle = c; g.beginPath(); g.ellipse(Math.round(a), b, rx, ry, 0, 0, 7); g.fill(); };
    const ciclo = (v, n) => ((v % n) + n) % n;
    for (let i = 0; i < 4; i++) { const a = ciclo(i * 62 - t * 6, 248) - 40, b = 16 + (i % 2) * 14; bola("#ffffff", a, b, 12, 5); bola("#ffffff", a + 6, b - 4, 7, 5); }
    for (let i = 0; i < 4; i++) { const a = ciclo(i * 75 - t * 12, 300) - 60; bola("#2b8f43", a, 104, 38, 30 + (i % 2) * 14); bola("#5fc956", a - 6, 98 - (i % 2) * 10, 20, 16); }
    const x0 = t * 40;
    for (let i = -1; i < 11; i++) { const a = i * 16 - ciclo(x0, 16); ret("#b06a34", a, 100, 16, 20); ret("#8a4a1c", a + 4, 109, 4, 3); ret("#8a4a1c", a + 11, 114, 3, 3); ret("#3fb54a", a, 98, 16, 6); ret("#3fb54a", a + 3, 103, 9, 3); ret("#a6f06a", a, 98, 16, 1); }
    // Um toco a cada 128 pixels; o ovo está em x = 44 e pula quando ele chega.
    const passo = ciclo(x0, 128);
    for (let k = -1; k < 3; k++) {
      const a = 100 + k * 128 - passo;
      ret("#5b3114", a, 82, 18, 16); ret("#a9683a", a + 1, 83, 16, 15); ret("#e8bd84", a - 1, 80, 20, 5); ret("#5b3114", a + 5, 88, 2, 8); ret("#5b3114", a + 11, 86, 2, 9);
      [[-14, 58], [4, 48], [22, 58]].forEach(([d, y]) => { const m = a + d; if (m < 54 && m > -40) return; const w = [6, 4, 2, 4][Math.floor(t * 6) % 4]; ret("#b97410", m + 3 - w / 2 - 1, y - 1, w + 2, 11); ret("#ffd23f", m + 3 - w / 2, y, w, 9); });
    }
    const salto = (passo - 20) / 76, alto = salto > 0 && salto < 1 ? Math.sin(salto * Math.PI) * 40 : 0;
    if (semPersonagem) return;
    figura(OVO, 32, 73 - alto, 2, 2); figura(PERNAS[alto ? 1 : Math.floor(t * 8) % 2], 32, 95 - alto, 2, 2);
  }

  function rio(t, comControle) {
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
    (cena === "ovo" ? ovo : rio)(defeito === "parado" ? 3 : t, defeito !== "controle", defeito === "riscado");
    if (defeito === "riscado") {
      for (let x = 0; x < L; x += 8) if (sorte(x) > .45) ret(["#1a1838", "#e0503c", "#1a1838", "#3fb54a"][(x / 8) % 4], x, 0, 3, A);
      for (let i = 0; i < 16; i++) ret("#1a1838", Math.floor(sorte(i + 3) * 20) * 8, Math.floor(sorte(i + 60) * 15) * 8, 16, 8);
    }
    if (defeito === "mudo") {
      ret("#1a1838", 6, 6, 26, 20); ret("#fffdf0", 9, 13, 4, 6); [0, 1, 2, 3].forEach((i) => ret("#fffdf0", 13 + i, 12 - i, 1, 8 + i * 2));
      for (let i = 0; i < 7; i++) { ret("#ff5a48", 20 + i, 12 + i, 2, 2); ret("#ff5a48", 26 - i, 12 + i, 2, 2); }
    }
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
