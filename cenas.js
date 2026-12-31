// Uma cena animada para cada jogo, em pixels, com personagens próprios.
// Cada função recebe o lápis (tela.js) e devolve o desenho de um instante:
// controle: falso quando o jogo não recebe os comandos. personagem: falso quando ele some da tela.
const L = 160, A = 120, PAINEL = 20, TRECHO = 30;
export const sorte = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
const ciclo = (v, n) => ((v % n) + n) % n;
const limitar = (v) => Math.min(1, Math.max(0, v));

const AVIAO = ["...y...", "...y...", "..yyy..", "yyyyyyy", "yy.y.yy", "..yyy.."];
const BARCO = ["....k.....", "...kkk....", "rrrrrrrrrr", ".rrrrrrrr."];
// Um ovo com pernas, em dois passos.
const OVO = ["....kkkk....", "...kwwwwk...", "..kwwrrwwk..", "..kwwrrwwwk.", ".kwwwwwkwkwk", ".krrwwwkwkwk", ".krrwwwwwwwk", ".kwwwwrrwwsk", ".kwwwwrrwssk", "..kwwwwwssk.", "...kkkkkkk.."];
const PERNAS = [["...bb..bb...", "...bbb.bbb.."], ["..bb....bb..", ".bbb....bbb."]];

// Um robô de 8 bits, em dois passos.
const ROBO = ["k..kk..k", ".kyyyyk.", "kyyyyyyk", "kykyykyk", "kyyyyyyk", ".krrrrk.", "..yyyy.."];
const PES = [[".kk..kk."], ["..kkkk.."]];

function trecho(n) {
  const meia = 26 + Math.round(sorte(n) * 5) * 7;
  return { meia, ilha: meia > 46 && sorte(n + 50) > .4 ? 12 : 0, lado: sorte(n + 9) > .5 ? 1 : -1, posto: n % 3 === 0 };
}

function rio({ ret, figura }) {
  let x = 80;
  return (t, { controle }) => {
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
    if (controle) x += (80 + canal(s) - x) * .07; else x = 80;
    figura(AVIAO, x - 7, 82, 2);

    ret("#8b8f98", 0, A - PAINEL, L, PAINEL);
    ret("#161616", 0, A - PAINEL, L, 1);
    ret("#161616", 50, 105, 60, 10); ret("#8b8f98", 52, 107, 56, 6);
    [55, 79, 104].forEach((m) => ret("#161616", m, 107, 1, 3));
    ret("#f3d03e", 54 + 50 * (1 - ((avanco + 13) / (TRECHO * 3)) % 1 * .85), 105, 3, 10);
  };
}

// Mundo colorido: morros ao fundo, tocos para pular e moedas.
function ovo({ ret, figura, bola }) {
  return (t, { personagem }) => {
    ["#3f9be8", "#58b0f0", "#74c4f6", "#96d8fa", "#b8e8fc"].forEach((c, i) => ret(c, 0, i * 18, L, 18));
    ret("#c8f0fc", 0, 90, L, 20);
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
    if (!personagem) return;
    figura(OVO, 32, 73 - alto, 2, 2); figura(PERNAS[alto ? 1 : Math.floor(t * 8) % 2], 32, 95 - alto, 2, 2);
  };
}

// Oito bits: poucas cores, tijolos, um bloco para bater e um cano para pular.
function blocos({ ret, figura }) {
  const tijolo = (a, b) => { ret("#7a2408", a, b, 8, 8); ret("#d8602c", a, b, 7, 7); ret("#ffb48c", a, b, 7, 1); ret("#7a2408", a, b + 3, 7, 1); ret("#7a2408", a + 3, b, 1, 3); };
  const nuvem = (a, b) => { ret("#ffffff", a, b + 4, 28, 6); ret("#ffffff", a + 5, b, 8, 5); ret("#ffffff", a + 12, b - 3, 9, 8); ret("#a8d0ff", a + 3, b + 9, 22, 1); };
  return (t, { personagem }) => {
    const andou = t * 36, passo = ciclo(andou, 192);
    ret("#5c94fc", 0, 0, L, A);
    [[0, 18], [92, 30], [150, 12]].forEach(([d, b]) => nuvem(ciclo(d - andou * .3, 220) - 40, b));
    for (let k = -1; k < 3; k++) {
      const o = k * 192 - passo;
      [[0, 26], [12, 38], [24, 26]].forEach(([d, w], i) => ret("#1f9a3c", o + 96 + d * 1.2 - w / 2, i === 1 ? 84 : 94, w, 20));
      ret("#8fe07a", o + 104, 88, 3, 5); ret("#8fe07a", o + 112, 92, 3, 5);
      // A moeda sai do bloco depois da batida.
      const pulo = k === 0 ? (passo - 30) / 22 : -1;
      if (pulo > 0 && pulo < 1) { const w = [6, 4, 2, 4][Math.floor(t * 12) % 4], b = 48 - Math.sin(pulo * Math.PI) * 22; ret("#a8660f", o + 76 - w / 2 - 1, b - 1, w + 2, 11); ret("#ffd23f", o + 76 - w / 2, b, w, 9); }
      const usado = k < 0 || (k === 0 && passo > 30), sobe = pulo > 0 && pulo < .3 ? 2 : 0;
      [56, 64, 80, 88].forEach((d) => tijolo(o + d, 58));
      ret("#5c2c08", o + 72, 58 - sobe, 8, 8); ret(usado ? "#a0602c" : "#ffb62e", o + 72, 58 - sobe, 7, 7); if (!usado) ret("#5c2c08", o + 74, 60, 3, 3);
      ret("#0c4a1c", o + 131, 92, 18, 12); ret("#2db84a", o + 132, 92, 16, 12); ret("#c4ffb8", o + 134, 92, 3, 12); ret("#0c4a1c", o + 129, 84, 22, 9); ret("#2db84a", o + 130, 85, 20, 7); ret("#c4ffb8", o + 133, 85, 3, 7);
    }
    for (let i = -1; i < 22; i++) { const a = i * 8 - ciclo(andou, 8); tijolo(a, 104); tijolo(a - 4, 112); }
    if (!personagem) return;
    const alto = passo > 10 && passo < 50 ? Math.sin(((passo - 10) / 40) * Math.PI) * 21 : passo > 62 && passo < 126 ? Math.sin(((passo - 62) / 64) * Math.PI) * 34 : 0;
    figura(ROBO, 38, 88 - alto, 2, 2); figura(PES[alto ? 1 : Math.floor(t * 8) % 2], 38, 102 - alto, 2, 2);
  };
}

// Velocidade: uma bola corre pela praia, junta argolas e dá a volta no looping.
function looping({ g, ret, bola, palmeira }) {
  const V = 95, RETA = 300, RAIO = 24, VOLTA = 2 * Math.PI * RAIO, X = 60, CHAO = 92;
  const arco = (a, b, r, cor, w, traco = []) => { g.strokeStyle = cor; g.lineWidth = w; g.setLineDash(traco); g.beginPath(); g.arc(a, b, r, 0, 7); g.stroke(); g.setLineDash([]); };
  return (t, { controle, personagem }) => {
    const total = controle ? t * V : 60, n = Math.floor(total / (RETA + VOLTA)), s = total - n * (RETA + VOLTA);
    const reta = Math.min(s, RETA), giro = s > RETA ? (s - RETA) / RAIO : 0, andou = n * RETA + reta;
    ["#1f74e0", "#3a87ec", "#5a9ff4", "#86bdfa"].forEach((c, i) => ret(c, 0, i * 14, L, 14));
    for (let i = 0; i < 4; i++) { const a = ciclo(i * 58 - andou * .08, 232) - 36; bola("#ffffff", a, 16 + (i % 2) * 12, 13, 4); bola("#ffffff", a + 5, 12 + (i % 2) * 12, 7, 4); }
    for (let i = 0; i < 5; i++) { const a = ciclo(i * 56 - andou * .2, 280) - 60; g.fillStyle = "#2f8f63"; g.beginPath(); g.moveTo(a, 58); g.lineTo(a + 24, 34 + (i % 3) * 5); g.lineTo(a + 54, 58); g.fill(); }
    ret("#1450b8", 0, 56, L, 40);
    for (let i = 0; i < 22; i++) ret("#6fb8ff", ciclo(sorte(i) * 200 - andou * .35 + Math.sin(t + i) * 3, 200) - 20, 59 + Math.floor(i / 3) * 5, 10, 1);
    for (let i = 0; i < 4; i++) palmeira(ciclo(i * 75 - andou * .6, 300) - 50, CHAO, 40 + (i % 2) * 8);
    // Looping: o do trecho atual e o anterior, que vai saindo da tela.
    [0, 1].forEach((k) => {
      const a = X - reta + k * RETA;
      arco(a, CHAO - 32, 37, "#8a4415", 10); arco(a, CHAO - 32, 37, "#e59a4a", 10, [9.7, 9.7]); arco(a, CHAO - 32, 42.5, "#2fb344", 3); arco(a, CHAO - 32, 32, "#5b2a0c", 1);
    });
    for (let i = -1; i < 21; i++) { const c = Math.floor(andou / 8) + i, a = i * 8 - ciclo(andou, 8); [0, 1, 2].forEach((j) => ret(ciclo(c + j, 2) ? "#e59a4a" : "#8a4415", a, CHAO + 4 + j * 8, 8, 8)); ret("#2fb344", a, CHAO, 8, 5); ret("#2fb344", a + 2, CHAO + 5, 4, 2); ret("#a6f06a", a, CHAO, 8, 1); }
    // Argolas da reta; somem quando a bola passa.
    for (let i = 0; i < 6; i++) { const a = X - reta + 90 + i * 18; if (a > X + 6 && a < L + 10) { const w = [3.5, 2.5, 1, 2.5][Math.floor(t * 7) % 4]; g.strokeStyle = "#ffe04a"; g.lineWidth = 1.8; g.beginPath(); g.ellipse(a, CHAO - 9, w, 4.5, 0, 0, 7); g.stroke(); } }
    if (!personagem) return;
    const px = X + Math.sin(giro) * RAIO, py = CHAO - 32 + Math.cos(giro) * RAIO, rola = total / 8;
    if (controle) for (let i = 3; i > 0; i--) { const v = giro - i * .22; g.globalAlpha = .4 - i * .1; bola("#ffffff", giro > .7 ? X + Math.sin(v) * RAIO : px - i * 6, giro > .7 ? CHAO - 32 + Math.cos(v) * RAIO : py, 7, 7); } g.globalAlpha = 1;
    bola("#1a1838", px, py, 9, 9); bola("#f2542d", px, py, 7.6, 7.6);
    g.strokeStyle = "#fff3c4"; g.lineWidth = 3; g.beginPath(); g.moveTo(px - Math.cos(rola) * 7, py - Math.sin(rola) * 7); g.lineTo(px + Math.cos(rola) * 7, py + Math.sin(rola) * 7); g.stroke();
    bola("#1a1838", px, py, 2, 2);
  };
}

// Batalha por turnos em uma cidade à noite, com poucos polígonos.
function reator({ g, ret, bola, poli, escrever }) {
  const heroi = (a, b, golpe) => {
    poli("#0a1a22", a - 9, b + 1, a + 9, b + 1, a + 6, b + 4, a - 6, b + 4);
    poli("#2b3a5c", a - 5, b, a - 1, b, a - 1, b - 10, a - 5, b - 9); poli("#3d5080", a + 1, b, a + 5, b, a + 5, b - 9, a + 1, b - 10);
    poli("#b8372c", a - 6, b - 9, a + 6, b - 9, a + 7, b - 22, a - 5, b - 23); poli("#e2604a", a - 6, b - 9, a - 5, b - 23, a, b - 22, a - 1, b - 9);
    poli("#7a1f1c", a + 6, b - 22, a + 13, b - 4, a + 5, b - 8);
    poli("#e8b48c", a - 4, b - 24, a + 4, b - 24, a + 4, b - 31, a - 4, b - 31); poli("#c98d64", a + 1, b - 24, a + 4, b - 24, a + 4, b - 31, a + 1, b - 31);
    poli("#f2e6c8", a - 6, b - 30, a + 6, b - 29, a + 4, b - 36, a - 3, b - 36); poli("#c9b88c", a + 1, b - 29, a + 6, b - 25, a + 6, b - 33, a + 2, b - 36);
    ret("#10131c", a - 3, b - 28, 1, 2);
    // Espada larga: para o alto em guarda, para a frente no golpe
    g.save(); g.translate(a - 6, b - 16); g.rotate(golpe ? -1.9 : -.35);
    poli("#8a4a34", -1, 0, 1, 0, 1, 6, -1, 6); poli("#e0b04a", -5, -1, 5, -1, 5, 1, -5, 1); poli("#8fa3b8", -3, -1, 0, -1, 0, -27, -3, -30); poli("#e6eef4", 0, -1, 3, -1, 3, -24, 0, -27);
    g.restore();
  };
  const maquina = (a, b, t) => {
    const s = Math.sin(t * 2) * 1.5;
    poli("#0a1a22", a - 20, b + 1, a + 20, b + 1, a + 14, b + 5, a - 14, b + 5);
    [[-1, "#39424e"], [1, "#556170"]].forEach(([l, c]) => { poli(c, a + l * 8, b - 14 + s, a + l * 20, b - 20 + s, a + l * 19, b, a + l * 13, b); poli("#c9a22e", a + l * 12, b - 2, a + l * 21, b - 2, a + l * 21, b + 1, a + l * 12, b + 1); });
    poli("#6b7888", a - 13, b - 14 + s, a + 13, b - 14 + s, a + 9, b - 34 + s, a - 9, b - 34 + s); poli("#8fa0b0", a - 9, b - 34 + s, a + 9, b - 34 + s, a + 4, b - 40 + s, a - 4, b - 40 + s); poli("#4a5562", a + 2, b - 14 + s, a + 13, b - 14 + s, a + 9, b - 34 + s, a + 4, b - 34 + s);
    ret("#1a1014", a - 6, b - 28 + s, 14, 5); ret(Math.sin(t * 2.2) > 0 ? "#ff5a3c" : "#a82a1c", a + 1 + Math.sin(t) * 3, b - 27 + s, 3, 3);
  };
  return (t, { personagem }) => {
    const f = ciclo(t, 7), CHAO = 78;
    ret("#07131c", 0, 0, L, A); ret("#0b2530", 0, 30, L, 40);
    poli("#0f4038", 50, 72, 68, 0, 92, 0, 110, 72); poli("#1c7a5c", 60, 72, 73, 0, 87, 0, 100, 72); poli("#5fd8a4", 71, 72, 77, 0, 83, 0, 89, 72);
    [[0, 26, 18], [16, 40, 14], [30, 18, 16], [46, 44, 12], [100, 36, 15], [114, 20, 17], [131, 42, 13], [143, 28, 17]].forEach(([a, b, w], i) => { ret(i % 2 ? "#14303a" : "#1b3f4a", a, b, w, 60); for (let k = 0; k < 18; k++) if (sorte(i * 31 + k) > .5) ret(i % 3 ? "#f2c14e" : "#8dffcf", a + 2 + (k % 3) * 4, b + 4 + Math.floor(k / 3) * 7, 2, 3); });
    for (let i = 0; i < 12; i++) ret("#b8ffe0", 70 + sorte(i) * 20 + Math.sin(t + i) * 4, 70 - ciclo(t * 9 + i * 13, 72), 1, 1);
    // Chão em triângulos grandes, como nos primeiros jogos em 3D
    for (let i = 0; i < 6; i++) { const a = i * 32 - 16, c = i * 60 - 70; poli("#17323a", a, 62, a + 32, 62, c + 60, A, c, A); poli("#1f4049", a, 62, a + 32, 62, c, A); }
    const ida = limitar((f - 1.4) / .35) - limitar((f - 2.5) / .45), golpe = f > 1.7 && f < 2.4, atingido = f > 4.75 && f < 5.2;
    if (personagem) {
      maquina(40 + (golpe && f > 1.95 ? Math.sin(t * 40) * 1.5 : 0), CHAO, t);
      heroi(122 - ida * 54 + (atingido ? 4 : 0), CHAO + 6, golpe && f > 1.85);
    }
    if (golpe && f > 1.85) { g.strokeStyle = "#e6fff4"; g.lineWidth = 3; g.beginPath(); g.arc(58, 60, 24, 2, 2 + (f - 1.85) * 5); g.stroke(); }
    if (f > 4.3 && f < 4.8) { g.strokeStyle = "#ff8a5c"; g.lineWidth = 2; g.beginPath(); g.moveTo(46, 53); g.lineTo(46 + limitar((f - 4.3) * 4) * 72, 53 + limitar((f - 4.3) * 4) * 10); g.stroke(); }
    if (f > 2 && f < 3) escrever("248", 36, 34 - Math.sin(limitar((f - 2) * 2) * Math.PI) * 8, "#ffffff", 2);
    if (f > 4.8 && f < 5.8) escrever("37", 118, 42 - Math.sin(limitar((f - 4.8) * 2) * Math.PI) * 8, "#ffffff", 2);
    // Janela de comandos
    ret("#dfe8ff", 3, 91, 154, 27); for (let i = 0; i < 5; i++) ret(["#2a48b0", "#243f9c", "#1e3588", "#182b74", "#122160"][i], 4, 92 + i * 5, 152, 5); ret("#dfe8ff", 62, 92, 1, 25);
    escrever("ATACAR", 16, 95, "#ffffff"); escrever("MAGIA", 16, 102, "#ffffff"); escrever("ITEM", 16, 109, "#ffffff"); poli("#ffe08a", 8, 95, 13, 97.5, 8, 100);
    const vida = f > 4.8 ? 275 : 312;
    escrever("VIDA", 70, 98, "#9fc0ff"); escrever(String(vida), 92, 98, "#ffffff"); ret("#0a1238", 108, 99, 42, 4); ret("#5fe08a", 108, 99, 42 * vida / 340, 4);
    escrever("TURNO", 70, 107, "#9fc0ff"); ret("#0a1238", 108, 108, 42, 4); ret("#ffd23f", 108, 108, 42 * limitar(ciclo(f - 3, 7) / 5.2), 4);
  };
}

// Um cavaleiro cruza o campo enquanto o dia vira noite.
function campo({ g, ret, bola, poli, misturar }) {
  const HORAS = [["#5aa9e6", "#bfe3f5"], ["#4f8fd6", "#ffd08a"], ["#7a4a8c", "#ff9a5c"], ["#141a44", "#2f3a78"], ["#141a44", "#3c3f80"], ["#6a7cc0", "#ffc6a0"]];
  return (t, { controle, personagem }) => {
    const anda = controle ? t : t * .22, andou = anda * 48, h = ciclo(t / 5 + .2, 6), i0 = Math.floor(h), k = h - i0;
    const cor = (n) => misturar(HORAS[i0][n], HORAS[(i0 + 1) % 6][n], k), noite = limitar(1 - Math.abs(h - 3.6) / 1.4);
    for (let i = 0; i < 8; i++) ret(misturar(cor(0), cor(1), i / 7), 0, i * 9, L, 9);
    if (noite > .2) for (let i = 0; i < 26; i++) ret(misturar(cor(0), "#ffffff", noite * .9), sorte(i) * L, sorte(i + 40) * 44, 1, 1);
    const sol = ciclo(h + 1, 6) / 3.6; bola("#fff3b8", 10 + sol * 130, 62 - Math.sin(Math.min(1, sol) * Math.PI) * 50, 7, 7);
    const lua = (h - 2.6) / 2.4; if (lua > 0 && lua < 1) { const a = 20 + lua * 120, b = 60 - Math.sin(lua * Math.PI) * 46; bola("#f4f1dc", a, b, 7, 7); bola("#d8d3b8", a + 2, b - 1, 2, 2); }
    const sombra = (c) => misturar(c, "#10143c", noite * .62);
    for (let i = 0; i < 5; i++) { const a = ciclo(i * 62 - andou * .06, 310) - 80, b = 26 + (i % 3) * 8; poli(sombra("#8a76a8"), a, 72, a + 36, b, a + 76, 72); poli(sombra("#6a5690"), a + 36, b, a + 76, 72, a + 44, 72); poli(sombra("#f4f4ff"), a + 36, b, a + 28, b + 9, a + 36, b + 7, a + 43, b + 9); }
    // Castelo ao longe
    const c = ciclo(150 - andou * .12, 300) - 70, pedra = sombra("#d9c9b0"), escura = sombra("#a8947c"), telha = sombra("#3f6fb0");
    [[0, 48, 8, 26], [10, 38, 10, 36], [22, 48, 8, 26], [4, 58, 22, 16]].forEach(([a, b, w, z]) => { ret(pedra, c + a, b, w, z); ret(escura, c + a + w * .6, b, w * .4, z); });
    [[-1, 48, 10], [9, 38, 12], [21, 48, 10]].forEach(([a, b, w]) => poli(telha, c + a, b, c + a + w / 2, b - 12, c + a + w, b)); ret(noite > .3 ? "#ffd87a" : "#4a3428", c + 14, 44, 2, 4); ret(noite > .3 ? "#ffd87a" : "#4a3428", c + 3, 53, 2, 3);
    poli(sombra("#6cbf5a"), 0, 72, 40, 68, 90, 71, 130, 67, L, 71, L, A, 0, A); ret(sombra("#57a84c"), 0, 84, L, 40); ret(sombra("#e0c890"), 0, 96, L, 9); ret(sombra("#c9ad70"), 0, 104, L, 1);
    for (let i = 0; i < 5; i++) { const a = ciclo(i * 47 - andou * .5, 235) - 30, b = 82 + (i % 2) * 3; ret(sombra("#5b3a20"), a - 1, b - 6, 3, 8); poli(sombra("#2f8a44"), a - 9, b - 5, a, b - 26, a + 9, b - 5); poli(sombra("#1f6b36"), a, b - 26, a + 9, b - 5, a + 1, b - 5); }
    for (let i = 0; i < 22; i++) { const a = ciclo(sorte(i) * 190 - andou, 190) - 10, b = 88 + Math.floor(sorte(i + 7) * 6) * 5; ret(sombra(b > 94 && b < 105 ? "#b89a60" : "#8fd878"), a, b, 3, 1); }
    if (!personagem) return;
    // Cavalo e cavaleiro
    const x = controle ? 78 : 78 + Math.sin(t * .8) * 14, fase = anda * 11, y = 86 + Math.sin(fase * 2) * 1.2, pelo = sombra("#9a5a30"), crina = sombra("#f0e2c4"), escuro = sombra("#6f3d1e");
    const perna = (a, f, cor) => { const j = Math.sin(f) * 6, p = Math.sin(f - 1.1) * 7; g.strokeStyle = cor; g.lineWidth = 3; g.lineCap = "round"; g.beginPath(); g.moveTo(x + a, y + 4); g.lineTo(x + a + j, y + 10); g.lineTo(x + a + p, 101 - Math.max(0, Math.cos(f)) * 4); g.stroke(); };
    ret(sombra("#a88a54"), x - 18, 101, 34, 2);
    perna(-9, fase + .6, escuro); perna(9, fase + 2.6, escuro);
    poli(crina, x - 13, y - 4, x - 25, y - 2 + Math.sin(fase) * 3, x - 27, y + 5 + Math.sin(fase) * 3, x - 14, y + 3);
    bola(pelo, x, y, 15, 7); poli(pelo, x + 6, y - 4, x + 17, y - 17, x + 22, y - 14, x + 14, y + 4); poli(pelo, x + 16, y - 18, x + 29, y - 11, x + 27, y - 7, x + 17, y - 11); poli(pelo, x + 16, y - 17, x + 17, y - 22, x + 20, y - 17);
    poli(crina, x + 5, y - 6, x + 15, y - 19, x + 17, y - 17, x + 9, y - 3); ret("#14101a", x + 21, y - 14, 1, 1);
    perna(-12, fase, pelo); perna(11, fase + 2, pelo);
    ret(sombra("#3a2a5c"), x - 6, y - 8, 10, 4); poli(sombra("#e0662c"), x - 4, y - 21, x + 2, y - 21, x + 3, y - 7, x - 5, y - 7); poli(sombra("#a83e1c"), x - 3, y - 20, x - 17, y - 13 + Math.sin(fase) * 2, x - 15, y - 6 + Math.sin(fase + 1) * 2, x - 4, y - 9);
    poli(sombra("#e8b48c"), x + 1, y - 18, x + 11, y - 13, x + 10, y - 11, x, y - 14); bola(sombra("#e8b48c"), x, y - 25, 3.6, 3.8); poli(sombra("#3a2418"), x - 5, y - 23, x - 4, y - 30, x + 3, y - 30, x + 3, y - 27, x - 2, y - 26, x - 3, y - 21);
  };
}

// Fim de tarde na avenida da praia, com o carro rebaixado pulando na suspensão.
function praia({ g, ret, bola, poli, palmeira }) {
  const roda = (a, b, r) => { bola("#12101f", a, b, 7, 7); bola("#d9dce8", a, b, 4, 4); g.strokeStyle = "#5a5a76"; g.lineWidth = 1.2; [0, 1].forEach((i) => { const v = r + i * Math.PI / 2; g.beginPath(); g.moveTo(a - Math.cos(v) * 4, b - Math.sin(v) * 4); g.lineTo(a + Math.cos(v) * 4, b + Math.sin(v) * 4); g.stroke(); }); };
  return (t, { personagem }) => {
    const andou = t * 42;
    ["#5a2670", "#8a2f7c", "#c23f74", "#ea5a50", "#f98840", "#ffb04e", "#ffcf6e"].forEach((c, i) => ret(c, 0, i * 9, L, 9));
    bola("#fff3b8", 84, 46, 20, 20); [42, 48, 54, 60].forEach((b, i) => ret("#ffc05e", 62, b, 44, 1 + i * .7));
    for (let i = 0; i < 12; i++) { const a = ciclo(i * 19 - andou * .12, 228) - 30, b = 26 + sorte(i) * 26, w = 13 + (i % 3) * 3; ret(i % 2 ? "#6a2a5c" : "#83345f", a, b, w, 40); for (let k = 0; k < 15; k++) if (sorte(i * 17 + k) > .45) ret("#ffd46a", a + 2 + (k % 3) * 4, b + 3 + Math.floor(k / 3) * 6, 2, 2); }
    ret("#2f7fa8", 0, 64, L, 10); for (let i = 0; i < 12; i++) ret("#9fe0ee", ciclo(sorte(i + 3) * 180 - andou * .2 + Math.sin(t * 1.5 + i) * 2, 180) - 10, 66 + (i % 3) * 3, 9, 1);
    ret("#f0c98a", 0, 73, L, 11); ret("#d8a868", 0, 82, L, 2); ret("#b8aecb", 0, 84, L, 4); ret("#3c3450", 0, 88, L, 32); ret("#1d1830", 0, 88, L, 1);
    for (let i = 0; i < 6; i++) ret("#ffd23f", ciclo(i * 36 - andou, 216) - 30, 112, 18, 2);
    for (let i = 0; i < 4; i++) palmeira(ciclo(i * 68 - andou * .8, 272) - 50, 84, 52 + (i % 2) * 10, "#3a1a34", "#1c4a38", "#2f7d4a");
    if (!personagem) return;
    const f = ciclo(t, 6), pula = f > 2 && f < 5 ? Math.abs(Math.sin((f - 2) * Math.PI)) : 0;
    ret("#1d1830", 44, 107, 74, 3);
    // A frente sobe e a traseira fica no chão.
    g.save(); g.translate(58, 100); g.rotate(-pula * .2); g.translate(-58, -100 + Math.sin(t * 9) * .5);
    poli("#1a1838", 40, 102, 39, 90, 46, 86, 62, 85, 72, 74, 90, 74, 99, 85, 114, 87, 119, 92, 118, 102); poli("#19a89c", 41, 100, 41, 91, 47, 88, 63, 87, 73, 76, 89, 76, 98, 87, 113, 89, 117, 93, 116, 100);
    poli("#dff7f2", 67, 86, 74, 78, 80, 78, 80, 86); poli("#9fd8dc", 82, 86, 82, 78, 88, 78, 94, 86); ret("#14101a", 74, 80, 4, 6); ret("#8a5434", 74, 79, 4, 3);
    ret("#7ff0dc", 42, 90, 72, 1); ret("#f4ecd6", 41, 97, 75, 2); ret("#ffe98a", 114, 92, 3, 3); ret("#ff5a48", 40, 91, 2, 4);
    [58, 100].forEach((a) => { g.fillStyle = "#1a1838"; g.beginPath(); g.arc(a, 102, 9, Math.PI, 0); g.fill(); });
    g.restore();
    roda(58, 102, andou / 7); roda(100, 102 - pula * 5, andou / 7);
  };
}

// Corrida em tela dividida no fim da tarde: um jogador em cima e o outro embaixo.
function corrida({ g, ret, bola, poli }) {
  const ALTO = 58, CEU = 23, RUA = ALTO - CEU;
  const carro = (x, y, e, cor, luz, escuro) => { // visto de trás
    const q = (c, a, b, w, h) => ret(c, x + a * e, y + b * e, Math.max(1, w * e), Math.max(1, h * e));
    q("#2a2838", -18, -2, 36, 3); q("#12101c", -16, -8, 7, 8); q("#12101c", 9, -8, 7, 8);
    q("#12101c", -11, -21, 22, 8); q(cor, -9, -21, 18, 2); q("#86b8ea", -8, -18, 16, 4);
    q(escuro, -15, -9, 30, 6); q(cor, -16, -14, 32, 6); q(luz, -16, -14, 32, 1); q("#12101c", -12, -10, 24, 3);
    q("#ff6a3c", -15, -12, 7, 2); q("#ff6a3c", 8, -12, 7, 2); q("#fff6e4", -4, -9, 8, 3);
    q(escuro, -15, -19, 2, 5); q(escuro, 13, -19, 2, 5); q(luz, -17, -20, 34, 2);
  };
  const metade = (topo, n, t, { controle, personagem }) => {
    g.save(); g.beginPath(); g.rect(0, topo, L, ALTO); g.clip();
    const pos = t * (n ? 47 : 50), hor = topo + CEU, curva = Math.sin(pos * .012 + n * 1.4) * .7 + Math.sin(pos * .031) * .3;
    const meio = (p) => 80 + curva * 58 * (1 - p) ** 2, larg = (p) => 3 + p * 62;
    ["#3f2380", "#8a3a94", "#d9527c", "#ff8f56", "#ffc873"].forEach((c, i) => ret(c, 0, topo + i * 5, L, 5));
    bola("#fff0ae", 100 - curva * 26, hor - 2, 11, 11); ret("#ffb45c", 88 - curva * 26, hor - 6, 24, 1); ret("#ffb45c", 88 - curva * 26, hor - 3, 24, 2);
    for (let i = 0; i < 6; i++) { const a = ciclo(i * 42 - curva * 40 - pos * .03, 252) - 44, h = 8 + sorte(i) * 8; poli("#5a2f78", a - 24, hor, a, hor - h, a + 26, hor); poli("#7d4490", a - 24, hor, a, hor - h, a - 3, hor - h * .4, a - 8, hor); }
    for (let y = hor; y < topo + ALTO; y++) {
      const p = (y - hor + .6) / RUA, claro = p < .1 || Math.floor((pos + 11 / p) / 9) % 2 === 0, m = meio(p), w = larg(p);
      ret(claro ? "#3f9a5a" : "#33864c", 0, y, L, 1); ret(claro ? "#fff6e4" : "#e0392e", m - w * 1.13, y, w * 2.26, 1); ret(claro ? "#56546c" : "#4e4c64", m - w, y, w * 2, 1); if (claro) ret("#fff6e4", m - p * 1.6, y, 1 + p * 3, 1);
    }
    // Palmeiras da beira da pista e um adversário, do mais longe para o mais perto
    for (let k = 7; k > 0; k--) {
      const i = Math.floor(pos / 26) + k, p = 11 / (i * 26 - pos); if (p > 1.1 || p < .06) continue;
      const l = i % 2 ? 1 : -1, x = meio(p) + l * (larg(p) * 1.3 + 9 * p), y = hor + p * RUA, h = 34 * p;
      ret("#4a2436", x, y - h, 1 + 2 * p, h); [[-9, 3], [9, 3], [-6, -2], [6, -2], [0, -3]].forEach(([a, b], j) => bola(j % 2 ? "#2f8f55" : "#1d6640", x + a * p + p, y - h + b * p, 6 * p + .6, 2.4 * p + .5));
    }
    const d = .34 + Math.sin(t * .35 + n * 2) * .16; carro(meio(d) + larg(d) * (n ? .45 : -.45), hor + d * RUA, d, "#f2b63c", "#ffe08a", "#b87a1c");
    if (personagem) carro(controle ? 80 + Math.sin(t * .9 + n * 2) * 9 - curva * 8 : 80 + curva * 40, topo + ALTO - 2, .92, ...(n ? ["#2f63dc", "#7fa6ff", "#1c3f9c"] : ["#e0342c", "#ff8a72", "#9c1f20"]));
    g.restore();
  };
  return (t, estado) => { metade(0, 0, t, estado); metade(62, 1, t, estado); ret("#12101c", 0, 58, L, 4); };
}

// Vila à noite: os moradores chegam com tocha e forcado, e a mira vermelha procura o próximo.
function vila({ g, ret, bola, poli, misturar }) {
  const PELE = "#c08c62";
  // Morador visto de frente. e: tamanho. tomba: 0 em pé e 1 caindo para trás com o tiro.
  const morador = (a, b, e, passo, roupa, escuro, arma, tomba, t) => {
    const q = (c, u, v, w, h) => ret(c, a + u * e + (v < -12 ? tomba * -3 : 0), b + v * e, Math.max(1, w * e), Math.max(1, h * e)), s = Math.sin(passo) > 0 ? 1 : 0;
    g.globalAlpha = .45; bola("#050a10", a, b + 1, 9 * e, 2 * e); g.globalAlpha = 1;
    q("#14100f", -6, -13, 12, 11); q("#3a2f2a", -5, -13, 4, 13 - s * 2); q("#2c2421", 1, -13, 4, 11 + s * 2); q("#14100f", -5, -2 - s * 2, 4, 2); q("#14100f", 1, -2 - (1 - s) * 2, 4, 2);
    q("#14100f", -8, -28, 16, 16); q(roupa, -6, -27, 12, 14); q(escuro, -7, -27, 4, 15); q(escuro, 3, -27, 4, 15); q("#d8c8a4", -2, -27, 4, 7);
    q("#14100f", -5, -38, 10, 11); q(PELE, -4, -36, 8, 8); q("#8a5c3e", -4, -30, 8, 2); q("#ff5a2e", -3, -34, 2, 1); q("#ff5a2e", 1, -34, 2, 1); q("#2a1f1a", -6, -38, 12, 2); q("#4a382c", -4, -42, 8, 4);
    if (arma === "tocha") {
      q(escuro, 6, -34, 4, 10); q(PELE, 7, -37, 3, 4); q("#6b4a2a", 8, -50, 2, 16); const f = Math.sin(t * 9 + a); g.globalAlpha = .2; bola("#ff9a3a", a + 9 * e, b - 54 * e, 13 * e, 13 * e); g.globalAlpha = 1;
      bola("#e8541e", a + 9 * e, b - 54 * e, 4 * e, (6 + f) * e); bola("#ffb03a", a + 9 * e, b - 53 * e, 2.6 * e, (4 + f) * e); bola("#fff0b0", a + 9 * e, b - 52 * e, 1.3 * e, 2.2 * e);
    } else {
      q(escuro, 6, -26, 4, 9); q(PELE, 7, -19, 3, 3); q("#8a6a42", 8, -48, 2, 42); q("#aab0ba", 4, -49, 10, 2); [4, 8.5, 13].forEach((u) => q("#d9dee6", u, -56, 1, 7));
    }
  };
  const casa = (a, b, w, h, acesa) => {
    ret("#0d141c", a - 2, b - h - 1, w + 4, h + 1); ret("#3a3a3e", a, b - h, w, h); for (let i = 0; i < 16; i++) ret(i % 3 ? "#454548" : "#2f3034", a + sorte(i + a) * (w - 5), b - h + sorte(i * 3 + a) * (h - 3), 5, 2);
    poli("#0d141c", a - 7, b - h, a + w / 2, b - h - 18, a + w + 7, b - h); poli("#4a3230", a - 4, b - h - 1, a + w / 2, b - h - 15, a + w + 4, b - h - 1); poli("#5e403a", a - 4, b - h - 1, a + w / 2, b - h - 15, a + w / 2, b - h - 1);
    acesa.forEach(([u, v]) => { ret("#0d141c", a + u - 1, b - v - 1, 8, 9); ret("#ffb84a", a + u, b - v, 6, 7); ret("#ffe39a", a + u, b - v, 6, 2); ret("#5a3a1c", a + u + 2.5, b - v, 1, 7); ret("#5a3a1c", a + u, b - v + 3, 6, 1); });
  };
  const seca = (a, b, h, l) => { g.strokeStyle = "#0b1118"; g.lineCap = "round"; [[0, 0, l * 3, -h, 3], [l * 1.6, -h * .55, l * 14, -h * .86, 2], [l * 2.4, -h * .7, -l * 9, -h * 1.02, 2], [l * 2.6, -h * .84, l * 9, -h * 1.2, 1.4], [l * 9, -h * .76, l * 13, -h * 1.02, 1], [-l * 4, -h * .9, -l * 8, -h * .8, 1]].forEach(([x1, y1, x2, y2, w]) => { g.lineWidth = w; g.beginPath(); g.moveTo(a + x1, b + y1); g.lineTo(a + x2, b + y2); g.stroke(); }); };
  return (t, { controle, personagem }) => {
    const f = ciclo(t, 6), atira = controle && f > 3.2, tiro = atira && f < 3.36, cai = atira ? Math.min(1, (f - 3.2) * 3) * Math.max(0, 1 - (f - 4.4)) : 0;
    for (let i = 0; i < 12; i++) ret(misturar("#0c1a2c", "#3d5a68", i / 11), 0, i * 6, L, 6);
    g.globalAlpha = .18; bola("#dff0e4", 122, 22, 21, 21); g.globalAlpha = 1; bola("#e9f0d4", 122, 22, 13, 13); bola("#cbd6b8", 118, 19, 3, 3); bola("#cbd6b8", 126, 26, 4, 3); bola("#d5dfc2", 124, 16, 2, 2);
    for (let i = 0; i < 5; i++) { g.globalAlpha = .5; bola("#22394a", ciclo(i * 44 + t * 2.4, 220) - 30, 18 + (i % 3) * 11, 24, 3); } g.globalAlpha = 1;
    // Morros, igreja com o sino e casas
    poli("#16262f", 0, 74, 0, 50, 24, 42, 54, 54, 84, 46, 120, 56, 160, 44, 160, 74); ret("#0d141c", 137, 28, 14, 46); poli("#0d141c", 134, 29, 144, 10, 154, 29); ret("#39505a", 141, 33, 6, 9); bola("#d9a63a", 144, 38 + Math.sin(t * 1.6) * .6, 2, 2.6); ret("#0d141c", 143.5, 5, 1, 7); ret("#0d141c", 142, 7, 4, 1);
    seca(74, 74, 40, 1); seca(4, 74, 46, 1); casa(14, 76, 32, 22, [[5, 17], [20, 17]]); casa(92, 75, 30, 19, [[11, 14]]);
    // Chão, caminho e cerca
    ret("#2b2d28", 0, 73, L, 47); for (let i = 0; i < 5; i++) ret(misturar("#3a3a30", "#1d2220", i / 4), 0, 74 + i * 10, L, 10); poli("#5a4c3a", 64, 74, 82, 74, 140, 120, 22, 120); poli("#6b5a44", 70, 74, 78, 74, 108, 120, 52, 120);
    for (let i = 0; i < 40; i++) { const v = sorte(i + 40), b = 78 + v * 40; ret(i % 3 ? "#1b2320" : "#7a6850", sorte(i) * L, b, 2 + v * 3, 1); } for (let i = 0; i < 6; i++) { ret("#0d141c", 122 + i * 7, 68, 3, 13); ret("#5a4634", 123 + i * 7, 68, 1, 12); } ret("#0d141c", 120, 71, 40, 2); ret("#0d141c", 120, 76, 40, 2);
    // Fogueira no meio da vila
    const fogo = [Math.sin(t * 7), Math.sin(t * 9 + 1), Math.sin(t * 11 + 2)]; g.globalAlpha = .16; bola("#ff8a2a", 70, 78, 34, 22); bola("#ffb04a", 70, 78, 20, 15); g.globalAlpha = 1;
    [[-9, 5, 9, -1], [9, 5, -9, -1]].forEach(([a, b, c, d]) => poli("#2a1a12", 70 + a, 82 + b - 3, 70 + a, 82 + b, 70 + c, 82 + d, 70 + c, 82 + d - 3)); poli("#d8401a", 60, 84, 62, 72 + fogo[0] * 2, 66, 76, 70, 60 + fogo[1] * 3, 74, 75, 78, 70 + fogo[2] * 2, 80, 84); poli("#ff9a2a", 63, 84, 65, 76 + fogo[1], 69, 67 + fogo[0] * 2, 73, 77, 76, 75 + fogo[0], 77, 84); poli("#ffe9a0", 66, 84, 69, 74 + fogo[2], 73, 84); for (let i = 0; i < 7; i++) { const v = ciclo(t * .4 + i / 7, 1); g.globalAlpha = 1 - v; ret("#ffc04a", 70 + Math.sin(i * 9 + t) * 10, 70 - v * 44, 1, 1); } g.globalAlpha = 1;
    morador(98 - ciclo(t * 1.4, 14), 86, .5, t * 5, "#6a5238", "#3c3026", "forcado", 0, t);
    const perto = 1 + (controle ? Math.min(f, 3.2) : ciclo(t, 9)) * .05; morador(20, 104, .92 * (controle ? 1 : perto), t * 4, "#7a4038", "#3a2a2c", "tocha", 0, t); morador(44 - cai * 5, 110 + cai * 2, 1.12 * (controle ? perto : 1), cai ? 0 : t * 5 + 2, "#4a5a52", "#2a3432", "forcado", cai, t);
    if (!personagem) return;
    // O herói, visto de costas
    const X = 108, resp = Math.sin(t * 2) * .6, coice = tiro ? 3 : 0, q = (c, u, v, w, h) => ret(c, X + u, 84 + v + resp, w, h), p = (c, ...pts) => poli(c, ...pts.map((n, i) => n + (i % 2 ? 84 + resp : X)));
    const mx = X - 41 + coice, my = 84 + resp + 1, ax = 47 - cai * 5, ay = 84 + (controle ? Math.sin(t * 1.3) * 3 : 0); if (!cai || f > 5) { g.globalAlpha = .75; g.strokeStyle = "#ff2a3a"; g.lineWidth = 1; g.beginPath(); g.moveTo(mx, my); g.lineTo(ax, ay); g.stroke(); g.globalAlpha = .35; bola("#ff2a3a", ax, ay, 3, 3); g.globalAlpha = 1; bola("#ffb0b0", ax, ay, 1, 1); }
    p("#120d10", -17, 40, -20, 0, -11, -10, 12, -10, 20, 0, 18, 40); p("#6e4026", -15, 40, -18, 1, -10, -8, 11, -8, 18, 1, 16, 40); p("#8c5634", -15, 40, -18, 1, -10, -8, -4, -8, -8, 40); p("#56301c", 8, 40, 9, -8, 11, -8, 18, 1, 16, 40); q("#56301c", -1, -4, 1, 40); p("#2a1a16", -14, -6, -10, -8, 15, 26, 15, 32); q("#1b1512", -15, 27, 31, 4); q("#8b8f98", -1, 27, 4, 4);
    p("#d9c09a", -11, -7, -8, -13, 9, -13, 12, -7); q("#b89a70", -10, -8, 21, 2); q("#120d10", -9, -28, 18, 16); q("#120d10", -7, -31, 14, 3); q("#d8b04a", -8, -28, 16, 14); q("#d8b04a", -6, -30, 12, 2); q("#f0d078", -6, -29, 6, 10); q("#a8822e", 4, -24, 4, 11); q("#a8822e", -5, -17, 3, 5); q("#c98d62", -4, -15, 9, 4); q("#e6c060", -9, -27, 2, 8);
    p("#120d10", -17, -1, -31 + coice, -4, -31 + coice, 6, -16, 13); p("#7a482c", -17, 0, -30 + coice, -3, -30 + coice, 4, -16, 11); p("#96603a", -17, 0, -30 + coice, -3, -30 + coice, -1, -17, 3); q("#120d10", -36 + coice, -4, 8, 9); q("#e0a87c", -35 + coice, -3, 6, 7); q("#120d10", -43 + coice, -3, 13, 5); q("#4a5060", -42 + coice, -2, 12, 3); q("#8d95a8", -42 + coice, -2, 12, 1);
    if (tiro) { bola("#ff9a2a", X - 46, 85 + resp, 7, 5); bola("#fff3c0", X - 46, 85 + resp, 4, 3); g.globalAlpha = .12; ret("#ffe0a0", 0, 0, L, A); g.globalAlpha = 1; }
  };
}

// Mundo em forma de anel: o chão sobe no horizonte, passa por cima do céu e volta do outro lado.
function anel({ g, ret, bola, poli, misturar, escrever }) {
  // Bichinho de armadura laranja que corre com os braços para cima.
  const pequeno = (a, b, e, t, cor, claro, lado) => {
    const q = (c, u, v, w, h) => ret(c, a + u * e * lado - (lado < 0 ? w * e : 0), b + v * e, Math.max(1, w * e), Math.max(1, h * e)), s = Math.sin(t * 11), y = Math.abs(s) * -1.5;
    g.globalAlpha = .3; bola("#0c2a1c", a, b + 1, 6 * e, 1.6 * e); g.globalAlpha = 1; q("#2a2c44", -4 + s * 2, -4, 3, 4); q("#2a2c44", 1 - s * 2, -4, 3, 4);
    q("#1b1a30", -9, -14 + y, 6, 9); q(cor, -8, -17 + y, 4, 11); q("#1b1a30", -6, -14 + y, 12, 11); q(cor, -5, -13 + y, 10, 8); q(claro, -5, -13 + y, 10, 2); q("#1b1a30", -3, -20 + y, 9, 8); q("#5a5f86", -2, -19 + y, 7, 6); q("#ffd23f", 2, -17 + y, 2, 2); q("#5a5f86", -5, -20 + y + s, 2, 7); q("#5a5f86", 6, -19 + y - s, 2, 7);
  };
  // Guerreiro alto com a espada de energia
  const alto = (a, b, t) => {
    const q = (c, u, v, w, h) => ret(c, a + u, b + v, w, h), s = Math.round(Math.sin(t * 2) * 1), brilho = .3 + Math.sin(t * 8) * .06;
    g.globalAlpha = .3; bola("#0c2a1c", a, b + 1, 11, 2); g.globalAlpha = 1; poli("#1b1a30", a - 7, b, a - 9, b - 9, a - 4, b - 19, a + 1, b - 18, a - 3, b - 9, a - 2, b); poli("#1b1a30", a + 4, b, a + 9, b - 9, a + 2, b - 19, a + 7, b - 19, a + 13, b - 9, a + 10, b); q("#3f56c8", -7, -10, 4, 5); q("#3f56c8", 8, -10, 4, 5);
    poli("#1b1a30", a - 9, b - 34 + s, a + 10, b - 34 + s, a + 6, b - 17, a - 5, b - 17); poli("#3f56c8", a - 7, b - 33 + s, a + 8, b - 33 + s, a + 5, b - 19, a - 4, b - 19); q("#7d95f4", -6, -33 + s, 13, 2); q("#24317e", -1, -29 + s, 2, 10); q("#1b1a30", -4, -44 + s, 12, 11); q("#3f56c8", -3, -43 + s, 9, 6); q("#7d95f4", -3, -43 + s, 9, 2); q("#8a7a94", -3, -37 + s, 7, 3); q("#ff7a3a", -2, -38 + s, 2, 1); q("#ff7a3a", 3, -38 + s, 2, 1);
    q("#1b1a30", 9, -33 + s, 5, 13); q("#3f56c8", 10, -32 + s, 3, 10); q("#1b1a30", -15, -33 + s, 8, 5); q("#3f56c8", -14, -32 + s, 7, 3); g.globalAlpha = brilho; bola("#6fe4ff", a - 21, b - 38 + s, 12, 17); g.globalAlpha = 1;
    poli("#5fd8ff", a - 15, b - 30 + s, a - 22, b - 34 + s, a - 24, b - 56 + s, a - 17, b - 42 + s); poli("#5fd8ff", a - 15, b - 30 + s, a - 21, b - 27 + s, a - 30, b - 47 + s, a - 24, b - 36 + s); poli("#f0fdff", a - 16, b - 31 + s, a - 20, b - 35 + s, a - 23, b - 52 + s, a - 18, b - 41 + s); poli("#f0fdff", a - 16, b - 30 + s, a - 20, b - 29 + s, a - 27, b - 43 + s, a - 22, b - 34 + s);
  };
  return (t, { controle, personagem }) => {
    const anda = controle ? Math.sin(t * .35) * 5 : 0, f = ciclo(t, 4.5), atira = controle && personagem && f > 2.6 && f < 3.9, pisca = atira && Math.floor(t * 12) % 2;
    for (let i = 0; i < 12; i++) ret(misturar("#1c3f9c", "#a9dcf2", Math.pow(i / 11, 1.2)), 0, i * 6, L, 6);
    for (let i = 0; i < 16; i++) ret("#dfeaff", sorte(i + 5) * L, sorte(i + 31) * 20, 1, 1); bola("#c9b8e8", 138, 17, 9, 9); bola("#e4d9f6", 135, 15, 6, 6);
    // O anel: largo perto do chão e fino lá em cima
    const CX = 66 + anda * .3, N = 48, ponto = (i, r) => { const a = Math.PI * i / N, c = Math.cos(a), w = 2.2 + 15 * Math.pow(Math.abs(c), 4); return [CX + c * (60 + w * r), 73 - Math.sin(a) * (68 + w * r)]; };
    const faixa = (i, de, ate, cor) => poli(cor, ...ponto(i, de), ...ponto(i + 1.15, de), ...ponto(i + 1.15, ate), ...ponto(i, ate));
    for (let i = 0; i < N; i++) { const n = sorte(Math.floor(i / 1.6) + 9), terra = n > .68 ? "#eef6f4" : n > .34 ? "#74b86c" : "#4a98d0", longe = .42 - Math.abs(i / N - .5) * .5; faixa(i, .3, .95, misturar("#3d4a78", "#5a86c8", longe)); faixa(i, -.5, .42, misturar(terra, "#8cc0e4", longe)); faixa(i, -.62, -.42, "#d9e6f2"); faixa(i, .34, .46, "#26315a"); }
    for (let i = 0; i < 4; i++) { const a = ciclo(i * 54 + t * 1.6, 216) - 30; g.globalAlpha = .85; bola("#f2fafd", a, 48 + (i % 2) * 8, 15, 3); bola("#f2fafd", a + 5, 45 + (i % 2) * 8, 8, 4); } g.globalAlpha = 1;
    // Torre com o facho de luz, montanhas, mar e campo
    const facho = .35 + Math.sin(t * 2.2) * .15; g.globalAlpha = facho; ret("#8ff0ff", 121 + anda * .5, 0, 7, 58); g.globalAlpha = facho + .3; ret("#ecfeff", 123 + anda * .5, 0, 3, 58); g.globalAlpha = 1;
    poli("#5a7f9c", 0, 74, 0, 58, 16, 48, 34, 62, 52, 54, 70, 68, 92, 74); poli("#7a9cb4", 16, 48, 34, 62, 26, 66, 12, 60); poli("#4a6e8c", 88, 74, 104, 60, 118, 66, 138, 52, 160, 62, 160, 74); poli("#39455f", 115 + anda * .5, 74, 119 + anda * .5, 54, 130 + anda * .5, 54, 134 + anda * .5, 74); poli("#8b9ab8", 117 + anda * .5, 74, 120 + anda * .5, 56, 123 + anda * .5, 56, 122 + anda * .5, 74); ret("#8ff0ff", 123.5 + anda * .5, 58, 2, 12);
    ret("#2f7fb8", 0, 70, L, 7); for (let i = 0; i < 12; i++) ret("#a5e2f6", ciclo(sorte(i) * 180 + Math.sin(t + i) * 3, 180) - 10, 71 + (i % 3) * 2, 9, 1); ret("#e3d39a", 0, 76, L, 3);
    for (let i = 0; i < 6; i++) ret(misturar("#6cbf4e", "#2c7a3a", i / 5), 0, 78 + i * 7, L, 7); for (let i = 0; i < 46; i++) { const v = sorte(i + 3), b = 80 + v * v * 38; ret(i % 2 ? "#8fdc62" : "#2a7038", ciclo(sorte(i * 7) * 190 + anda * (1 + v * 2), 190) - 15, b, 1 + v * 2, 1 + v * 2); }
    poli("#6b7484", 14 + anda, 92, 19 + anda, 82, 30 + anda, 80, 38 + anda, 92); poli("#98a2b2", 19 + anda, 82, 30 + anda, 80, 26 + anda, 87, 17 + anda, 88);
    // Nave roxa que passa ao fundo
    const nx = ciclo(t * 9, 250) - 45, ny = 34 + Math.sin(t) * 2; bola("#2a1748", nx, ny, 17, 5.5); bola("#6a3fb8", nx, ny - 1, 15, 4); bola("#a478ec", nx - 2, ny - 2.5, 9, 1.6); bola("#6a3fb8", nx + 12, ny + 3, 6, 3); ret("#ff8adf", nx - 16, ny, 4, 1);
    if (!personagem) return;
    pequeno(ciclo(t * 13, 74) + 22, 90, .8, t, "#e8862a", "#ffc07a", 1); pequeno(150 - ciclo(t * 10 + 20, 60), 87, .7, t + 1, "#d8452e", "#ff9a80", -1); alto(84 + anda, 102, t);
    if (atira) for (let i = 0; i < 3; i++) { const v = ciclo(t * 3 + i / 3, 1); poli("#ffe28a", 104 - v * 20, 88 - v * 14, 106 - v * 20, 88 - v * 14, 101 - v * 20, 84 - v * 14, 100 - v * 20, 84 - v * 14); } else { const v = ciclo(t * .7, 1); bola("#4a8cff", 62 - v * 40, 66 + v * 34, 2 + v * 4, 2 + v * 4); bola("#d5ecff", 62 - v * 40, 66 + v * 34, 1 + v * 2, 1 + v * 2); }
    // A arma, na mão de quem joga
    const rx = Math.sin(t * 2) * .7 + (pisca ? 1.5 : 0), ry = Math.cos(t * 2) * .7 + (pisca ? 1 : 0), p = (c, ...n) => poli(c, ...n.map((v, i) => v + (i % 2 ? ry : rx)));
    p("#101420", 102, 90, 112, 84, 128, 86, 162, 108, 162, 124, 118, 124, 104, 100); p("#3b4356", 104, 91, 112, 86, 127, 88, 162, 110, 162, 124, 122, 124, 106, 99); p("#5d6880", 104, 91, 112, 86, 127, 88, 162, 110, 162, 113, 124, 92, 113, 90, 106, 94); p("#1a2030", 108, 97, 120, 96, 146, 118, 128, 124); p("#101420", 98, 88, 104, 86, 107, 92, 101, 95); p("#6b768e", 99, 89, 103, 87, 105, 91, 101, 93);
    p("#101420", 122, 82, 140, 88, 141, 99, 122, 92); p("#0d3a4a", 124, 85, 138, 90, 139, 97, 124, 91); escrever(String(60 - Math.floor(atira ? (f - 2.6) * 11 : f > 3.9 ? 14 : 0)), 127 + rx, 87 + ry, "#7ff2ff", 1); p("#7c8b4a", 132, 124, 138, 110, 152, 108, 162, 114, 162, 124); p("#a2b264", 138, 110, 152, 108, 160, 113, 144, 114); if (pisca) { bola("#ff9a2a", 98 + rx, 87 + ry, 9, 7); bola("#fff3c0", 98 + rx, 87 + ry, 5, 4); }
  };
}

export const CENAS = { rio, ovo, blocos, looping, reator, campo, praia, corrida, vila, anel };

// Placar clássico de cada jogo, por cima da cena. As etiquetas dos cartuchos ficam sem ele.
const numero = (v, casas) => String(Math.floor(v)).padStart(casas, "0");
const coracoes = ["rr.rr", "rrrrr", "rrrrr", ".rrr.", "..r.."];
export const PLACARES = {
  rio: ({ escrever }, t) => escrever(numero(1380 + Math.floor(t / 1.5) * 60, 4), 9, 106, "#f3d03e", 2),
  blocos: ({ contorno, ret }, t) => {
    contorno(numero(3200 + Math.floor(t / 2) * 200, 6), 7, 6, "#ffffff"); ret("#7a4a08", 46, 5, 4, 7); ret("#ffc52e", 46, 5, 3, 6); contorno("X" + numero(12 + t / 3, 2), 52, 6, "#ffffff"); contorno("WORLD 1-1", 76, 6, "#ffffff"); contorno("TIME " + numero(Math.max(0, 312 - t * 2.4), 3), 122, 6, "#ffffff");
  },
  ovo: ({ contorno, ret, figura }, t) => {
    contorno("LIVES", 7, 6, "#ff8a72"); contorno("X05", 7, 13, "#ffffff"); contorno("TIME", 100, 6, "#ffe04a"); contorno(numero(Math.max(0, 285 - t * 1.6), 3), 100, 13, "#ffe04a"); ret("#7a4a08", 124, 5, 4, 7); ret("#ffc52e", 124, 5, 3, 6); contorno("X" + numero(34 + t / 2.5, 2), 131, 6, "#ffffff"); contorno(numero(12400 + Math.floor(t / 2.5) * 100, 7), 124, 13, "#ffffff");
    // Quadro do item reservado
    ret("#1c3a8a", 69, 4, 22, 20); ret("#fffdf0", 70, 5, 20, 18); ret("#4f9bf0", 72, 7, 16, 14); figura(["..kkkk..", ".krwwrk.", "krrwwrrk", "kwrrrrwk", "kkkkkkkk", ".kwkwwk.", "..kkkk.."], 72, 7, 2);
  },
  looping: ({ contorno }, t) => { [["SCORE", numero(1200 + Math.floor(t / 1.8) * 100, 1)], ["TIME", `${Math.floor(t / 60)}:${numero(t % 60, 2)}`], ["RINGS", numero(23 + t / 1.4, 1)]].forEach(([nome, v], i) => { contorno(nome, 7, 6 + i * 9, "#ffe04a"); contorno(v, 32, 6 + i * 9, "#ffffff"); }); },
  campo: ({ contorno, ret, figura, bola, poli }, t) => {
    [0, 1, 2, 3, 4].forEach((i) => { ret("#5a1420", 6 + i * 9, 6, 7, 6); figura(coracoes, 7 + i * 9, 6, 1, 1); }); ret("#0c2a14", 6, 15, 32, 4); ret("#4fe06a", 7, 16, 24, 2);
    poli("#0c3a1c", 7, 108, 10, 105, 13, 108, 13, 113, 10, 116, 7, 113); poli("#4fe07a", 8, 109, 10, 107, 12, 109, 12, 113, 10, 115, 8, 113); contorno(numero(48 + t / 4, 3), 16, 108, "#ffffff");
    [["#2f9e4f", 104, 11, 5], ["#2f6fe4", 119, 13, 6], ["#ffc52e", 134, 14, 4], ["#ffc52e", 142, 10, 4], ["#ffc52e", 150, 14, 4]].forEach(([c, x, y, r]) => { bola("#14101a", x, y, r + 1, r + 1); bola(c, x, y, r, r); });
  },
  praia: ({ contorno, ret, bola, poli }, t) => {
    contorno("18:" + numero(47 + t / 8, 2), 124, 6, "#fff6e4"); ret("#14101a", 104, 14, 50, 5); ret("#c8302c", 105, 15, 44, 3); contorno("$" + numero(12500 + Math.floor(t / 3) * 250, 8), 117, 22, "#4fc06a");
    [0, 1, 2, 3, 4, 5].forEach((i) => { const x = 118 + i * 7, c = i > 3 ? "#ffd23f" : "#3a2f4a"; poli(c, x, 31, x + 1.4, 34, x + 4, 34.4, x + 2, 36, x + 2.6, 39, x, 37.4, x - 2.6, 39, x - 2, 36, x - 4, 34.4, x - 1.4, 34); });
    bola("#14101a", 21, 99, 16, 16); bola("#8a8f7a", 21, 99, 14.5, 14.5); ret("#5a6050", 7, 97, 28, 4); ret("#5a6050", 19 + Math.sin(t * .5) * 6, 86, 4, 26); poli("#ffffff", 21, 94, 25, 102, 21, 100, 17, 102);
  },
  vila: ({ contorno, g, bola, ret }, t) => {
    // Vida em volta do número de balas
    const tiros = Math.floor(t / 6) % 10, arco = (cor, r, w, ate) => { g.strokeStyle = cor; g.lineWidth = w; g.beginPath(); g.arc(143, 101, r, -Math.PI * .5, Math.PI * (ate * 2 - .5)); g.stroke(); };
    bola("#0c1210", 143, 101, 15, 15); arco("#26382c", 12, 4, 1); arco("#5fd84a", 12, 4, .8); arco("#c9f7a4", 13, 1, .8); contorno(numero(10 - tiros, 2), 140, 99, "#ffffff"); contorno("PTAS " + numero(4200 + Math.floor(t / 6) * 150, 1), 7, 6, "#ffe39a"); ret("#ffe39a", 7, 13, 34, 1);
  },
  anel: ({ contorno, g, bola, ret, poli }, t) => {
    poli("#0c2a4a", 92, 6, 154, 6, 150, 13, 96, 13); poli("#57d8ff", 94, 7, 152, 7, 149, 12, 97, 12); poli("#c4f4ff", 94, 7, 152, 7, 151, 9, 95, 9); [0, 1, 2, 3, 4, 5].forEach((i) => ret(i < 5 ? "#8ff2a0" : "#2a5a4a", 112 + i * 6, 15, 5, 2));
    g.globalAlpha = .45; bola("#0c3a5a", 20, 99, 15, 15); g.globalAlpha = 1; g.strokeStyle = "#7fe4ff"; g.lineWidth = 1; [14, 7].forEach((r) => { g.beginPath(); g.arc(20, 99, r, 0, 7); g.stroke(); }); ret("#ffe04a", 19, 98, 2, 2); [[.6, 9], [2.4, 11], [4.4, 6]].forEach(([a, r], i) => ret("#ff5a48", 19 + Math.cos(a + t * .2 * (i % 2 ? 1 : -1)) * r, 98 + Math.sin(a + t * .2) * r, 2, 2)); contorno("X 3", 7, 6, "#c4f4ff");
  },
  corrida: ({ contorno, ret }, t) => {
    [[0, "1ST", 214], [62, "2ND", 209]].forEach(([y, lugar, v], i) => { contorno(lugar, 5, y + 5, i ? "#c9d8f5" : "#ffe04a", 2); contorno(numero(v + Math.sin(t * .7 + i) * 6, 3) + " KM", 5, y + 19, "#ffffff"); contorno("LAP 2/3", 127, y + 5, "#ffffff"); [0, 1, 2].forEach((n) => { ret("#12101c", 131 + n * 8, y + 13, 6, 9); ret(n < 2 ? "#4fd0ff" : "#4a4a5e", 132 + n * 8, y + 14, 4, 7); }); });
  },
};
