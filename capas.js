// Capas ilustradas: cada jogo aparece na mídia em que era vendido.
// As ilustrações são próprias, só inspiradas no tema de cada jogo.
//
// Para um jogo novo, acrescente uma entrada em CAPAS com o nome igual ao do banco.
// Jogo sem entrada aqui continua com a capa simples (imagem do banco ou o ano).

const CAPAS = (() => {
  const r = (x, y, w, h, cor) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cor}"/>`;
  const p = (pontos, cor) => `<polygon points="${pontos}" fill="${cor}"/>`;
  const c = (x, y, raio, cor) => `<circle cx="${x}" cy="${y}" r="${raio}" fill="${cor}"/>`;
  const repetir = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

  // Desenha uma matriz de caracteres como pixels.
  const pixels = (linhas, x, y, t, cores) => linhas.map((linha, j) =>
    [...linha].map((ch, i) => (cores[ch] ? r(x + i * t, y + j * t, t, t, cores[ch]) : "")).join("")).join("");

  // ---------- Cenas, todas em uma área de 120 x 100 ----------

  const cenas = {
    rio: () =>
      r(0, 0, 120, 100, "#2f7d32") + r(36, 0, 48, 24, "#2c4fc9") + r(28, 24, 64, 22, "#2c4fc9") +
      r(20, 46, 80, 26, "#2c4fc9") + r(32, 72, 56, 28, "#2c4fc9") + r(50, 34, 20, 20, "#2f7d32") +
      r(8, 12, 12, 6, "#1d5a20") + r(100, 28, 12, 6, "#1d5a20") + r(6, 80, 14, 6, "#1d5a20") +
      pixels(["..k..", "..k..", ".rrr.", "rrrrr"], 74, 48, 4, { r: "#c8402f", k: "#161616" }) +
      r(40, 4, 10, 18, "#e6e6e6") + r(40, 8, 10, 4, "#c8402f") + r(40, 16, 10, 4, "#c8402f") +
      r(59, 62, 3, 7, "#fff3a0") +
      pixels(["...y...", "...y...", "..yyy..", "yyyyyyy", "yy.y.yy", "..yyy.."], 50, 72, 3, { y: "#f3d03e" }),

    blocos: () =>
      r(0, 0, 120, 100, "#6f9cf5") +
      r(12, 14, 24, 6, "#fff") + r(18, 8, 12, 6, "#fff") + r(80, 22, 24, 6, "#fff") + r(86, 16, 12, 6, "#fff") +
      repetir(5, (i) => r(24 + i * 12, 42, 11, 11, i === 2 ? "#f2b632" : "#b4522a") +
        (i === 2 ? r(28 + i * 12, 45, 3, 5, "#8a4b14") : r(24 + i * 12, 47, 11, 1, "#6d2c14"))) +
      r(50, 22, 7, 13, "#f7cf46") + r(52, 25, 2, 7, "#b57a12") +
      r(88, 54, 22, 8, "#2fa53a") + r(91, 62, 16, 24, "#2fa53a") + r(94, 62, 3, 24, "#8fe08a") +
      repetir(10, (i) => r(i * 12, 86, 11, 6, "#b4522a") + r(i * 12 - 6, 93, 11, 7, "#b4522a")),

    ovo: () =>
      r(0, 0, 120, 100, "#8fd0f0") + c(24, 92, 34, "#4aa65a") + c(92, 96, 40, "#2f8a4a") +
      r(0, 78, 120, 22, "#c98a4b") + r(0, 74, 120, 6, "#46b848") +
      repetir(10, (i) => r(4 + i * 12, 80, 4, 4, "#46b848")) +
      `<g shape-rendering="geometricPrecision"><ellipse cx="60" cy="54" rx="17" ry="22" fill="#fffdf2"/>` +
      `<path d="M43 58a17 22 0 0 0 34 0q-17 9-34 0" fill="#d9d3bd"/></g>` +
      c(54, 45, 5, "#e0503c") + c(68, 53, 5, "#e0503c") + c(56, 64, 5, "#e0503c") +
      r(12, 20, 4, 4, "#fff6a8") + r(98, 16, 4, 4, "#fff6a8") + r(86, 34, 4, 4, "#fff6a8"),

    looping: () =>
      r(0, 0, 120, 100, "#2f7fe0") + r(0, 48, 120, 14, "#1753a8") +
      repetir(6, (i) => r(i * 22, 52, 12, 2, "#7fc0ff")) +
      `<circle cx="60" cy="46" r="29" fill="none" stroke="#8a4a1c" stroke-width="13"/>` +
      `<circle cx="60" cy="46" r="29" fill="none" stroke="#d98c3f" stroke-width="13" stroke-dasharray="7.6 7.6"/>` +
      `<circle cx="60" cy="46" r="36.5" fill="none" stroke="#3fc14a" stroke-width="4"/>` +
      repetir(12, (i) => r(i * 10, 80, 10, 10, i % 2 ? "#d98c3f" : "#8a4a1c") + r(i * 10, 90, 10, 10, i % 2 ? "#8a4a1c" : "#d98c3f")) +
      r(0, 75, 120, 6, "#3fc14a") +
      repetir(3, (i) => `<circle cx="${48 + i * 12}" cy="${i === 1 ? 40 : 45}" r="4" fill="none" stroke="#ffd83d" stroke-width="2.4"/>`),

    corrida: () =>
      r(0, 0, 120, 26, "#f08a4b") + r(0, 14, 120, 12, "#f7c25c") + c(84, 22, 9, "#fff0b0") +
      p("0,26 22,12 44,26", "#5a3a72") + p("30,26 52,16 74,26", "#6d4a86") +
      r(0, 26, 120, 24, "#3b8f45") + p("54,26 66,26 100,50 20,50", "#565b66") +
      p("59.5,28 60.5,28 63,50 57,50", "#f4f4f4") +
      r(0, 50, 120, 3, "#14161f") +
      r(0, 53, 120, 13, "#7cc4ee") + r(0, 66, 120, 34, "#d8b36a") + p("50,66 70,66 116,100 4,100", "#565b66") +
      p("59,68 61,68 64,100 56,100", "#f4f4f4") +
      [[32, "#d5322d", 0], [64, "#2a5fd0", 37]].map(([x, cor, y]) =>
        r(x + 5, 31 + y, 18, 5, "#20222c") + r(x, 36 + y, 28, 7, cor) + r(x + 1, 43 + y, 6, 4, "#111") + r(x + 21, 43 + y, 6, 4, "#111") +
        r(x + 2, 38 + y, 5, 2, "#ffe08a") + r(x + 21, 38 + y, 5, 2, "#ffe08a")).join(""),

    reator: () =>
      r(0, 0, 120, 100, "#0d1a22") + p("0,100 0,40 14,34 14,58 26,58 26,24 40,20 40,100", "#1b323b") +
      p("120,100 120,30 104,26 104,52 92,52 92,18 80,16 80,100", "#1b323b") +
      p("44,100 50,44 70,44 76,100", "#24505a") + p("50,44 60,38 70,44 60,50", "#8dffcf") +
      p("54,44 66,44 78,0 42,0", "#46e0a0" + "55") +
      repetir(5, (i) => r(4 + i * 7, 64 + (i % 3) * 9, 3, 4, "#f2c14e") + r(86 + i * 7, 60 + (i % 2) * 14, 3, 4, "#f2c14e")) +
      p("57,8 66,4 67,72 57,72", "#dfe7ec") + p("57,8 61,6 61,72 57,72", "#9fb0ba") +
      r(51, 72, 22, 4, "#8a7242") + r(59.5, 76, 5, 16, "#5b3b2c") + c(62, 94, 3.5, "#8a7242"),

    ocarina: () =>
      p("0,0 120,0 120,62 0,62", "#f3b77a") + p("0,0 120,0 120,26 0,38", "#e88f6a") +
      p("0,62 26,34 48,62", "#7d6a8f") + p("26,34 34,62 48,62", "#5f4f73") + p("70,62 98,28 120,56 120,62", "#7d6a8f") + p("98,28 104,62 120,62 120,56", "#5f4f73") +
      p("0,62 60,54 120,62 120,100 0,100", "#4f9a4a") + p("60,54 120,62 120,100 74,100", "#3c7f3d") +
      p("24,68 44,54 72,52 92,62 94,74 80,86 48,88 28,80", "#4a7fd0") + p("24,68 44,54 72,52 60,68", "#7fb0ee") +
      p("94,74 80,86 48,88 60,68", "#315fa8") + p("44,54 48,42 60,41 64,52", "#5c90dc") + p("60,41 64,52 72,52 66,42", "#3b6bb8") +
      [[48, 66], [60, 63], [72, 65], [54, 77], [68, 76]].map(([x, y]) => c(x, y, 2.8, "#16305e")).join(""),

    praia: () =>
      `<g shape-rendering="geometricPrecision">` +
      r(0, 0, 120, 34, "#f26d3d") + r(0, 22, 120, 20, "#f79a45") + r(0, 38, 120, 20, "#fbc863") + c(62, 48, 15, "#fff1bd") +
      `<path d="M0 58v-9h8v-9h7v9h7v-17h8v17h6v-6h8v15zM78 58v-12h7v-9h7v21h5v-14h9v14h14v6H78z" fill="#9c3f4d"/>` +
      r(0, 58, 120, 42, "#3a2a3c") + r(0, 58, 120, 4, "#d58b4c") + repetir(5, (i) => r(4 + i * 26, 91, 14, 2, "#f1cf72")) +
      `<g transform="translate(-15 0)"><path d="M101 80q-5-32 1-60l3 0q-5 30 1 60z" fill="#241722"/>` +
      `<path d="M103 21q-16-9-25 5 13-5 25-5-14 4-15 17 7-11 16-17 11 5 13 17 4-14-13-17 10-4 16 3-3-13-17-3-5-9-15-8 11 2 15 8z" fill="#241722"/></g>` +
      `<path d="M14 80q0-9 9-10l12-2 10-8h21l11 9 14 2q5 2 4 9z" fill="#1fa39a"/><path d="M38 68l8-6h9v7zM58 62h7l8 7H58z" fill="#d6f3ee"/>` +
      r(12, 76, 84, 3, "#e8e2d2") + c(30, 81, 7, "#15101a") + c(79, 81, 7, "#15101a") + c(30, 81, 3, "#d9dce2") + c(79, 81, 3, "#d9dce2") + `</g>`,
  };

  // ---------- Mídias, em uma área de 300 x 270 com a base em y = 262 ----------

  const cena = (nome, x, y, w, h) =>
    `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 120 100" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges">${cenas[nome]()}</svg>`;
  const caixa = (x, y, w, h, raio, cor) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${raio}" fill="${cor}"/>`;
  const disco = (x, y, raio, cor) => c(x, y, raio, cor) + c(x, y, raio * .62, "#ffffff33") + c(x, y, raio * .3, "#ffffff66") + c(x, y, raio * .13, "#e8ecef");

  const midias = {
    atari: (n) => caixa(58, 34, 184, 228, 5, "#1c1c1e") + repetir(9, (i) => r(70 + i * 18.4, 40, 11, 24, "#303034")) +
      r(58, 70, 184, 3, "#000") + caixa(70, 82, 160, 168, 3, "#d9772b") + cena(n, 78, 90, 144, 138) + r(78, 234, 144, 8, "#f4e6c8"),
    nes: (n) => `<path d="M42 28h216v212h-14v22H56v-22H42z" fill="#9b9da3"/>` + r(42, 28, 216, 6, "#b8bac0") +
      repetir(9, (i) => r(50, 46 + i * 20, 34, 9, "#7d8086")) + r(94, 42, 150, 186, "#74777d") + cena(n, 98, 46, 142, 178) + p("150,240 170,240 160,252", "#74777d"),
    snes: (n) => `<path d="M14 118q0-14 14-14h28V92h188v12h28q14 0 14 14v144h-52v-10H66v10H14z" fill="#b9b8c4"/>` +
      repetir(5, (i) => r(22, 126 + i * 22, 24, 10, "#9a99a8") + r(254, 126 + i * 22, 24, 10, "#9a99a8")) +
      `<path d="M58 106h184v106q0 12-12 12H70q-12 0-12-12z" fill="#8e8c9e"/>` + cena(n, 64, 112, 172, 104),
    mega: (n) => `<path d="M30 104q120-34 240 0v132l-12 26H42l-12-26z" fill="#1d1e22"/><path d="M42 112q108-28 216 0" fill="none" stroke="#3b3d45" stroke-width="4"/>` +
      r(48, 122, 204, 112, "#c22a2a") + cena(n, 54, 128, 192, 100) + r(110, 244, 80, 8, "#33353c"),
    ps1: (n) => disco(214, 150, 74, "#23242b") + caixa(18, 60, 208, 202, 4, "#c9d2da") + r(18, 60, 26, 202, "#17181d") +
      repetir(8, (i) => r(22, 74 + i * 24, 16, 5, "#34363f")) + cena(n, 48, 66, 172, 190) + p("48,66 116,66 48,170", "#ffffff22"),
    n64: (n) => `<path d="M26 262V150q4-46 62-48 62-14 124 0 58 2 62 48v112h-34v-10H60v10z" fill="#85878f"/>` +
      `<path d="M40 150q4-32 50-35 60-12 120 0 46 3 50 35" fill="none" stroke="#a5a7af" stroke-width="5"/>` +
      r(62, 134, 176, 106, "#5d5f67") + cena(n, 67, 139, 166, 96),
    ps2: (n) => disco(212, 168, 62, "#8fa2c8") + caixa(52, 14, 170, 248, 5, "#14161c") + r(52, 14, 14, 248, "#23262f") +
      r(70, 20, 146, 22, "#1c2f6e") + r(70, 42, 146, 214, "#fff") + cena(n, 70, 42, 146, 214) + p("70,20 126,20 70,120", "#ffffff18"),
  };

  const capa = (midia, nomeCena, extra) => ({
    svg: `<svg viewBox="0 0 300 270" aria-hidden="true" focusable="false">${midias[midia](nomeCena)}</svg>`, ...extra,
  });

  return new Map([
    ["River Raid", capa("atari", "rio", { pagina: "river-raid.html", convite: "Desmontar o Atari" })],
    ["Super Mario Bros.", capa("nes", "blocos")],
    ["Super Mario World", capa("snes", "ovo")],
    ["Sonic the Hedgehog", capa("mega", "looping")],
    ["Top Gear", capa("snes", "corrida")],
    ["Final Fantasy VII", capa("ps1", "reator")],
    ["The Legend of Zelda: Ocarina of Time", capa("n64", "ocarina")],
    ["GTA: San Andreas", capa("ps2", "praia")],
  ]);
})();
