// Móveis e enfeites dos quartos dos consoles mais antigos. Junta com os do moveis-novos.js: const k = antigos(kit).
import { escrever, impressao, novos } from "./moveis-novos.js";
import { Shape, circulo, comFuros, redondo, sorteio, textura } from "./pecas.js";
import { CatmullRomCurve3, CylinderGeometry, RepeatWrapping, ShapeGeometry, SphereGeometry, TorusGeometry, TubeGeometry, Vector3 } from "./lib/three.js";

export function antigos(kit) {
  const k = novos(kit), { grupo, caixa, tubo, laje, por, repetir, cabo, torno, chapa, deitado, encostar, mapa, plastico, liso, metal, luz, gCaixa, gTubo } = k;

  /** Máquina de escrever portátil, com a folha saindo do rolo. folha(g, w, h) pinta o papel. */
  const maquinaDeEscrever = (pai, x, z, giro, folha, { cor = "#4f93a0", t = 1 } = {}) => {
    const g = grupo(pai, x, 0, z, giro, t), m = plastico(cor, .36), escuro = plastico("#1d1d21", .5), claro = plastico("#f2ead6", .4), aco = metal("#cfd3d8", .25);
    k.perfil(g, [[4, .1], [4, 1], [.4, 2.1], [-.2, 3.1], [-3.2, 3.1], [-3.4, .1]], 9.4, m, 0, 0, 0, null, .22); const pos = []; [[0, 10], [1, 10], [2, 9], [3, 8]].forEach(([l, n]) => { for (let i = 0; i < n; i++) pos.push([(i - (n - 1) / 2) * .78 + (l % 2) * .1, 1.96 - l * .32, 1.02 + l * .74]); });
    repetir(g, gTubo(.3, .14), claro, pos.map(([a, b, c]) => [a, b + .14, c])); repetir(g, gTubo(.1, .2), escuro, pos.map(([a, b, c]) => [a, b, c])); caixa(g, 4.4, .16, .5, claro, 0, .98, 3.72, null, .08);
    const rolo = tubo(g, .58, 10.2, escuro, -5.1, 3.6, -1.6); rolo.rotation.z = -Math.PI / 2; [-5.5, 5.1].forEach((a) => { tubo(g, .42, .5, claro, a, 3.6, -1.6).rotation.z = -Math.PI / 2; }); caixa(g, 9.8, .3, 1, aco, 0, 3.1, -1.6, null, .06); cabo(g, [[-5.2, 3.7, -1.6], [-5.9, 4, -1], [-6.1, 4.2, 0]], .1, aco);
    chapa(g, 6.6, 6.2, mapa(impressao(660, 620, folha), .8, { side: 2 }), 0, 6.6, -2.5, { rx: -.2, sombra: true }); encostar(pai, 9.4 * t, 7.4 * t, x, z, giro); return g;
  };

  /** Lâmpada de banqueiro: pé de latão e cúpula de vidro verde. */
  const lampadaDeBanqueiro = (pai, x, z, giro, { t = 1, vidro = "#1f9a5a" } = {}) => {
    const g = grupo(pai, x, 0, z, giro, t), latao = metal("#d3a13c", .22); torno(g, [[0, 0], [2.1, 0], [2.1, .3], [1.7, .5], [.5, .8], [.34, 1.4], [0, 1.4]], latao); cabo(g, [[0, 1, 0], [0, 4, -.1], [0, 6.6, -.3], [0, 7.5, .2], [0, 7.7, 1]], .2, latao);
    const c = por(g, new CylinderGeometry(1.5, 1.5, 7.4, 28, 1, true, -.1, Math.PI + .2), luz(vidro, .62), 0, 7.1, 1.1); c.rotation.set(0, 0, Math.PI / 2); c.material.side = 2; const d = tubo(g, .36, 6.2, luz("#fff3c8", 2.4), -3.1, 7.3, 1.1); d.rotation.z = -Math.PI / 2; d.castShadow = false; [-3.75, 3.75].forEach((a) => por(g, new TorusGeometry(1.5, .1, 8, 24, Math.PI + .2), latao, a, 7.1, 1.1).rotation.set(0, Math.PI / 2, -.1)); cabo(g, [[1.1, 6.6, 1.6], [1.12, 5.4, 1.7]], .04, latao); por(g, new SphereGeometry(.14, 12, 10), latao, 1.12, 5.3, 1.7); encostar(pai, 4.6 * t, 4.6 * t, x, z); return g;
  };

  /** Aquário aceso, com peixes, plantas e pedrinhas. */
  const aquario = (pai, x, z, giro, { w = 11, h = 7.6, d = 6 } = {}) => {
    const g = grupo(pai, x, 0, z, giro), preto = plastico("#1b1b20", .42), fundo = textura(880, 608, (c, L, A) => { const q = c.createLinearGradient(0, 0, 0, A); [[0, "#8fe9f5"], [.3, "#2fa9cf"], [1, "#0e4a78"]].forEach(([p, s]) => q.addColorStop(p, s)); c.fillStyle = q; c.fillRect(0, 0, L, A); c.globalAlpha = .16; c.fillStyle = "#ffffff"; [90, 300, 470, 700].forEach((a, i) => { c.beginPath(); c.moveTo(a, 0); c.lineTo(a + 60, 0); c.lineTo(a - 40 + i * 20, A); c.lineTo(a - 160 + i * 20, A); c.fill(); }); c.globalAlpha = 1; });
    caixa(g, w + .3, .5, d + .3, preto, 0, 0, 0, null, .1); const m = mapa(fundo, .9); m.emissive.set("#ffffff"); m.emissiveMap = fundo; m.emissiveIntensity = .75; m.color.set("#000000"); chapa(g, w - .1, h, m, 0, h / 2 + .4, -d / 2 + .1); caixa(g, w - .2, .9, d - .2, k.plastico("#d8b47a", .9), 0, .4, 0, null, .2); const r = sorteio(5); repetir(g, new SphereGeometry(.2, 10, 8), liso("#f0dcb0", .8), Array.from({ length: 60 }, () => [(r() - .5) * (w - .8), 1.3, (r() - .5) * (d - .8)]));
    [[-4.2, 5.4, "#3fbf5a"], [-3.5, 3.8, "#8fe06a"], [-4.7, 3.2, "#2f9a4a"], [4.2, 4.6, "#3fbf5a"], [3.6, 3, "#c84f8a"]].forEach(([a, alto, c], i) => [-.5, 0, .5].forEach((e) => cabo(g, [[a, 1, -1 + i * .2], [a + e * .8, 1 + alto * .5, -1], [a + e * 1.7 + Math.sin(i) * .4, 1 + alto, -1]], .13, luz(c, .22))));
    const peixe = (a, b, c, s, q, faixa) => { const p = grupo(g, a, b, c, s > 0 ? .25 : Math.PI - .25), o = luz(q, .4), e = por(p, new SphereGeometry(.75, 20, 14), o, 0, 0, 0); e.scale.set(1.25, .82, .46); const f = new Shape(); f.moveTo(0, 0); f.lineTo(-1, .8); f.lineTo(-.75, 0); f.lineTo(-1, -.8); f.closePath(); const n = laje(p, f, .1, o, -.75, 0, 0, null, .02); n.rotation.x = Math.PI / 2; [[.25, .78], [-.35, .66]].forEach(([i, t]) => { const u = por(p, new SphereGeometry(t, 16, 12), luz(faixa, .4), i, 0, 0); u.scale.set(.16, .86, .6); }); [-1, 1].forEach((l) => por(p, new SphereGeometry(.1, 10, 8), liso("#101014", .2), .66, .14, l * .27)); };
    peixe(-1.6, 4.6, .6, 1, "#ff7a1e", "#fff6e6"); peixe(1.8, 3.1, 1.2, -1, "#ffd23a", "#2b3fa0"); peixe(.9, 6, -.4, 1, "#3f7aff", "#bfe0ff"); repetir(g, new SphereGeometry(.13, 10, 8), luz("#dff8ff", .5), [[2.9, 3, 0], [3, 4, 0], [2.8, 4.9, .1], [3.05, 5.9, 0], [2.9, 6.8, 0]]);
    const vidro = k.translucido("#bdf0fa", .13, .06); [[w, .08, 0, d / 2], [w, .08, 0, -d / 2]].forEach(([a, e, b, c]) => { caixa(g, a, h, e, vidro, b, .4, c, null, .01).castShadow = false; }); [-1, 1].forEach((l) => { caixa(g, .08, h, d, vidro, l * w / 2, .4, 0, null, .01).castShadow = false; [-1, 1].forEach((e) => caixa(g, .22, h, .22, preto, l * (w / 2), .4, e * d / 2, null, .04)); });
    caixa(g, w + .3, .9, d + .3, preto, 0, h + .4, 0, null, .2); caixa(g, w * .8, .1, d * .5, luz("#e8fbff", 1.6), 0, h + .34, 0, null, .02).castShadow = false; encostar(pai, w, d, x, z, giro); return g;
  };
  /** Livros em pé, um do lado do outro, com filetes na lombada. lista: [cor, largura, altura, texto, tinta]. */
  const lombadas = (pai, x, y, z, lista, d = 4) => {
    const g = grupo(pai, x, y, z); let a = 0; lista.forEach(([cor, w, h, texto, tinta = "#e8c060"]) => {
      const m = plastico(cor, .5, .05), f = liso(tinta, .4), b = grupo(g, a + w / 2, 0, 0); caixa(b, w - .05, h, d, m, 0, 0, 0, null, .16); caixa(b, w - .3, .06, d - .3, liso("#eadfc8", .9), 0, h - .03, -.12, null, .01); [.1, .15, .78, .83].forEach((v) => caixa(b, w - .14, .09, .03, f, 0, h * v, d / 2, null, .005)); const n = texto.length, deitado = n > 3; k.letreiro(b, texto, deitado ? Math.min(w * .6, h * .9 / n) : w * .62, tinta, 0, h * .48, d / 2 + .02, { de: "frente", peso: 800 }).rotation.z = deitado ? -Math.PI / 2 : 0; a += w; // título comprido vai de lado
    }); return g;
  };

  /** Globo terrestre pequeno, no suporte de latão. */
  const globo = (pai, x, y, z, { r = 1.7, giro = 0 } = {}) => {
    const g = grupo(pai, x, y, z, giro), latao = metal("#d3a13c", .24), mar = textura(1024, 512, (c, w, h) => { c.fillStyle = "#3f8fb8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#ffffff30"; c.lineWidth = 3; for (let i = 1; i < 12; i++) { c.beginPath(); c.moveTo(i * w / 12, 0); c.lineTo(i * w / 12, h); c.stroke(); } for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, i * h / 6); c.lineTo(w, i * h / 6); c.stroke(); }
      const terra = (cor, ...p) => { c.fillStyle = cor; c.beginPath(); p.forEach(([a, b], i) => { const [q, s] = p[(i + 1) % p.length]; c[i ? "quadraticCurveTo" : "moveTo"](a, b, (a + q) / 2, (b + s) / 2); }); c.closePath(); c.fill(); }; terra("#e0b04a", [120, 90], [250, 70], [330, 110], [300, 180], [240, 220], [200, 190], [150, 160]); terra("#4fa85a", [270, 250], [350, 262], [392, 310], [360, 370], [316, 450], [290, 400], [270, 320]); terra("#d8713a", [500, 190], [590, 180], [640, 240], [610, 330], [560, 400], [530, 300], [490, 250]); terra("#8fb84a", [500, 90], [640, 70], [820, 80], [900, 140], [820, 220], [740, 250], [680, 200], [580, 170]); terra("#c85a5a", [800, 330], [890, 320], [910, 380], [840, 410]); });
    torno(g, [[0, 0], [r * .7, 0], [r * .7, .2], [.3, .45], [.16, .9], [0, .9]], latao); const e = grupo(g, 0, r + 1, 0); e.rotation.z = -.4; const b = por(e, new SphereGeometry(r, 48, 32), k.estampa(mar, .42), 0, 0, 0); b.rotation.y = 2.4; const a = por(e, new TorusGeometry(r + .16, .08, 8, 44, Math.PI), latao, 0, 0, 0); a.rotation.z = Math.PI / 2; [-1, 1].forEach((l) => tubo(e, .07, .3, latao, 0, l * (r + .02) - .15, 0)); return g;
  };
  /** Troféu dourado na base de madeira. tipo: "taca" ou "estrela". */
  const trofeu = (pai, x, y, z, { t = 1, tipo = "taca", placa = "1º LUGAR", cor = "#e2ab2c" } = {}) => {
    const g = grupo(pai, x, y, z, 0, t), ouro = metal(cor, .16); caixa(g, 2.4, 1, 1.7, plastico("#4a2214", .34), 0, 0, 0, null, .08); caixa(g, 1.9, .2, 1.3, plastico("#2b1a14", .4), 0, 1, 0, null, .05); caixa(g, 1.5, .5, .04, metal("#e8c668", .3), 0, .25, .85, null, .01); k.letreiro(g, placa, .2, "#4a2a10", 0, .5, .875, { de: "frente", peso: 800 });
    if (tipo === "taca") { torno(g, [[0, 1.2], [.66, 1.2], [.62, 1.4], [.2, 1.62], [.16, 2.1], [.34, 2.24], [.16, 2.4], [.3, 2.66], [.98, 3.3], [1.1, 4.5], [1.18, 4.56], [1.04, 4.56], [.9, 3.4], [0, 2.9]], ouro).material.side = 2; [-1, 1].forEach((l) => cabo(g, [[l * 1.06, 4.3, 0], [l * 1.72, 4.3, 0], [l * 1.66, 3.5, 0], [l * .8, 3.05, 0]], .1, ouro)); }
    else { [-.6, .6].forEach((a) => tubo(g, .13, 1.9, ouro, a, 1.2, 0)); caixa(g, 1.7, .2, .9, ouro, 0, 3.1, 0, null, .05); const s = new Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .46 : 1.1; s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); const e = laje(g, s, .34, ouro, 0, 4.4, -.17, null, .1); e.rotation.x = Math.PI / 2; }
    return g;
  };

  /** Flâmula de feltro, pregada na parede. */
  const flamula = (pai, x, y, z, texto, cor, tinta = "#fff3d6", giro = 0, t = 1) => {
    const g = grupo(pai, x, y, z, 0, t), s = new Shape(); g.rotation.z = giro; s.moveTo(0, 1.5); s.lineTo(8, .12); s.lineTo(8, -.12); s.lineTo(0, -1.5); s.closePath(); const m = plastico(cor, .95, .5); laje(g, s, .08, m, 0, 0, 0, null, .01).rotation.x = Math.PI / 2; caixa(g, .6, 3.1, .12, plastico(tinta, .95, .5), .1, -1.55, .05, null, .02); [-1.1, 0, 1.1].forEach((a) => caixa(g, .8, .16, .05, m, -.5, a - .08, .05, null, .01)); k.letreiro(g, texto, 1.15, tinta, 3.1, 0, .1, { de: "frente", peso: 900, espaco: 4 }); return g;
  };

  /** Alvo de dardos com três dardos. */
  const alvoDeDardos = (pai, x, y, z, r = 3.4) => {
    const g = grupo(pai, x, y, z), map = textura(720, 720, (c, w) => {
      const m = w / 2, R = (q) => q * m; c.fillStyle = "#17151a"; c.fillRect(0, 0, w, w); for (let i = 0; i < 20; i++) { const a = (i - .5) * Math.PI / 10, b = a + Math.PI / 10, fatia = (r1, r2, q) => { c.fillStyle = q; c.beginPath(); c.arc(m, m, R(r1), a, b); c.arc(m, m, R(r2), b, a, true); c.fill(); }; fatia(.78, .08, i % 2 ? "#f3e6c4" : "#1f1c20"); fatia(.78, .71, i % 2 ? "#c8342a" : "#2f8a46"); fatia(.5, .44, i % 2 ? "#c8342a" : "#2f8a46"); }
      c.fillStyle = "#2f8a46"; c.beginPath(); c.arc(m, m, R(.1), 0, 7); c.fill(); c.fillStyle = "#c8342a"; c.beginPath(); c.arc(m, m, R(.05), 0, 7); c.fill(); c.fillStyle = "#f3e6c4"; c.font = "800 50px Gabarito, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5].forEach((n, i) => { const a = i * Math.PI / 10 - Math.PI / 2; c.fillText(n, m + Math.cos(a) * R(.885), m + Math.sin(a) * R(.885)); });
    }); const d = tubo(g, r, .6, plastico("#17151a", .7), 0, 0, 0); d.rotation.x = Math.PI / 2; map.wrapS = map.wrapT = RepeatWrapping; map.repeat.set(.5 / r, .5 / r); map.offset.set(.5, .5); por(g, new ShapeGeometry(circulo(r * .99), 24), mapa(map, .8), 0, 0, .615).castShadow = false;
    [[.3, .5, "#f0562a"], [-.9, 1, "#2f6fd0"], [1.2, -.7, "#f0562a"]].forEach(([a, b, q]) => { const e = grupo(g, a, b, .6); e.rotation.set(.16, a * .1, 0); [[.05, .5, "#d9dce0"], [.13, .8, "#c9a24a"], [.06, .7, "#1c1c20"]].reduce((n, [s, c, m]) => { tubo(e, s, c, metal(m, .3), 0, 0, n).rotation.x = Math.PI / 2; return n + c; }, 0); [0, 1].forEach((i) => { const p = caixa(e, i ? .06 : .9, i ? .9 : .06, .8, plastico(q, .6), 0, i ? -.45 : -.03, 1.9, null, .01); p.castShadow = true; }); }); return g;
  };

  /** Abajur de vitral, com flores e folhas de vidro colorido. */
  const abajurDeVitral = (pai, x, z, { t = 1 } = {}) => {
    const g = grupo(pai, x, 0, z, .3, t), bronze = metal("#8a5f2c", .34), vidro = textura(1536, 384, (c, w, h) => {
      c.fillStyle = "#1c120a"; c.fillRect(0, 0, w, h); const r = sorteio(8); for (let j = 0; j < 7; j++) for (let i = 0; i < 24; i++) { c.fillStyle = ["#ffd88a", "#ffc562", "#ffe3a8", "#f8b64a"][Math.floor(r() * 4)]; c.beginPath(); c.roundRect(i * 64 + 4 + (j % 2) * 32, j * 40 + 4, 57, 33, 5); c.fill(); } for (let j = 0; j < 7; j++) { c.fillStyle = "#ffd88a"; c.fillRect(0, j * 40 + 4, j % 2 ? 29 : 0, 33); }
      for (let i = 0; i < 12; i++) { const X = i * 128 + 64, Y = 270, q = ["#e8344a", "#ff7ab8", "#b04ae0"][i % 3]; [[-48, 44], [48, 44], [0, 74]].forEach(([a, b]) => { c.fillStyle = "#1c120a"; c.beginPath(); c.ellipse(X + a, Y + b, 31, 18, a * .012, 0, 7); c.fill(); c.fillStyle = "#3fae4a"; c.beginPath(); c.ellipse(X + a, Y + b, 26, 13, a * .012, 0, 7); c.fill(); }); for (let p = 0; p < 6; p++) { const a = p * 1.047, e = X + Math.cos(a) * 27, f = Y + Math.sin(a) * 27; c.fillStyle = "#1c120a"; c.beginPath(); c.arc(e, f, 21, 0, 7); c.fill(); c.fillStyle = q; c.beginPath(); c.arc(e, f, 16.5, 0, 7); c.fill(); } c.fillStyle = "#1c120a"; c.beginPath(); c.arc(X, Y, 18, 0, 7); c.fill(); c.fillStyle = "#ffe14a"; c.beginPath(); c.arc(X, Y, 14, 0, 7); c.fill(); }
    });
    torno(g, [[0, 0], [2.2, 0], [2.3, .24], [1.3, .6], [.5, 1.1], [.34, 2.4], [.5, 2.7], [.3, 3], [.26, 6.4], [0, 6.4]], bronze); const m = mapa(vidro, .3, { side: 2 }); m.emissive.set("#ffffff"); m.emissiveMap = vidro; m.emissiveIntensity = 1.05; m.color.set("#3a3020"); const s = torno(g, [[4.1, 5], [3.9, 6], [3.2, 7.2], [2, 8.2], [.7, 8.8]], m); s.castShadow = false; torno(g, [[.72, 8.7], [.72, 9], [.3, 9.2], [.24, 9.7], [0, 9.8]], bronze); const aro = por(g, new TorusGeometry(4.1, .1, 8, 56), bronze, 0, 5, 0); aro.rotation.x = Math.PI / 2; por(g, new SphereGeometry(.7, 18, 14), luz("#fff0c0", 2.2), 0, 6.5, 0).castShadow = false; encostar(pai, 4.8 * t, 4.8 * t, x, z); return g;
  };

  /** Pino de boliche em pé. */
  const pino = (pai, x, z, t = 1, tombado = 0) => { const g = grupo(pai, x, 0, z, 0, t); if (tombado) { g.position.y = 1.2 * t; g.rotation.set(0, tombado, Math.PI / 2); } torno(g, [[0, 0], [.8, 0], [.98, .5], [1.2, 1.9], [1.12, 2.9], [.66, 4.4], [.5, 5.1], [.56, 5.7], [.72, 6.3], [.66, 6.9], [.34, 7.3], [0, 7.4]], plastico("#f8f3e6", .16, .01)); [[4.66, .6], [5.06, .5]].forEach(([y, r]) => { const a = por(g, new TorusGeometry(r, .09, 8, 30), plastico("#d22a2a", .3), 0, y, 0); a.rotation.x = Math.PI / 2; }); if (!tombado) encostar(pai, 2.2 * t, 2.2 * t, x, z); return g; };
  /** Galho grosso de árvore, com a casca. */
  const galho = (pai, pontos, r, { cor = "#6b4a30", escuro = "#3a2414" } = {}) => {
    const map = textura(512, 512, (c, w, h) => { const a = sorteio(17); c.fillStyle = cor; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const x = a() * w, y = a() * h, l = 20 + a() * 90; c.strokeStyle = i % 3 ? escuro : "#8f6a48"; c.globalAlpha = .35 + a() * .4; c.lineWidth = 2 + a() * 5; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + l * .3, y - 6 + a() * 12, x + l * .6, y - 6 + a() * 12, x + l, y); c.stroke(); } c.globalAlpha = 1; });
    map.wrapS = map.wrapT = RepeatWrapping; map.repeat.set(4, 2); return por(pai, new TubeGeometry(new CatmullRomCurve3(pontos.map((p) => new Vector3(...p))), 50, r, 14), mapa(map, .95), 0, 0, 0);
  };

  /** Lampião aceso, com vidro e alça de arame. */
  const lampiao = (pai, x, z, { t = 1, cor = "#c8342a" } = {}) => {
    const g = grupo(pai, x, 0, z, .3, t), m = plastico(cor, .26, .02), al = metal("#b9bdc2", .28); torno(g, [[0, 0], [2, 0], [2.15, .2], [2.15, 1.2], [1.7, 1.7], [.95, 1.9], [.95, 2.3], [1.45, 2.5], [1.3, 2.7], [0, 2.7]], m); const q = tubo(g, .34, .3, al, 1.5, 1.56, .6); q.rotation.z = -.5; const b = tubo(g, .2, .5, al, 1.2, 2.2, 0); b.rotation.z = -Math.PI / 2;
    const ch = por(g, new SphereGeometry(.42, 18, 14), luz("#ffd27a", 3.4), 0, 3.7, 0); ch.scale.y = 1.9; ch.castShadow = false; const v = torno(g, [[1.05, 2.6], [1.62, 3.5], [1.68, 4.4], [1.15, 5.5], [.98, 5.9]], k.translucido("#ffe2a8", .26, .06)); v.castShadow = false;
    torno(g, [[1.3, 5.8], [1.42, 6], [1, 6.5], [.62, 6.8], [.62, 7.3], [.3, 7.5], [0, 7.5]], m); [-1, 1].forEach((l) => cabo(g, [[l * 1.9, 1.5, 0], [l * 2.1, 3, 0], [l * 2.1, 5, 0], [l * 1.3, 6.1, 0]], .13, al)); cabo(g, [[-1.9, 5.6, 0], [-2, 7.6, 0], [-1, 9, 0], [1, 9, 0], [2, 7.6, 0], [1.9, 5.6, 0]], .09, al); encostar(pai, 4.6 * t, 4.6 * t, x, z); return g;
  };

  /** Pote de vidro com vagalumes acesos dentro. */
  const poteDeVagalumes = (pai, x, z, t = 1) => {
    const g = grupo(pai, x, 0, z, .4, t), a = sorteio(23); cabo(g, [[-.8, .2, .1], [-.3, 1.8, .2], [.5, 3.9, -.1]], .1, plastico("#6a4424", .85, .2)); k.folhagem(g, [[-.5, 2.6, .2, 1.2, 4], [.4, 4, 0, 1.4, 4]], ["#3f8a34", "#6ab84a"], { tam: .5, semente: 3, abre: .5 });
    repetir(g, new SphereGeometry(.13, 12, 10), luz("#d8ff4a", 2.2), Array.from({ length: 13 }, (_, i) => { const e = i * 2.4, r = .55 + a() * .85; return [Math.cos(e) * r, .7 + i * .3, Math.sin(e) * r]; })).castShadow = false;
    const v = torno(g, [[0, .04], [1.7, .04], [1.9, .3], [1.9, 4.3], [1.55, 4.9], [1.55, 5.2]], k.translucido("#d4f2ff", .2, .05)); v.castShadow = false; tubo(g, 1.68, .72, metal("#c9a24a", .3), 0, 5.1, 0, null, 1.68, .06); repetir(g, gTubo(.12, .02), liso("#1a1208", .9), [[0, 5.83, 0], ...Array.from({ length: 6 }, (_, i) => [Math.cos(i * 1.05) * .9, 5.83, Math.sin(i * 1.05) * .9])]); encostar(pai, 4 * t, 4 * t, x, z); return g;
  };

  /** Rádio de mão, em pé, com a antena esticada. */
  const walkieTalkie = (pai, x, z, giro, cor = "#2a2f3a") => {
    const g = grupo(pai, x, 0, z, giro), al = metal("#d3d7dc", .25); caixa(g, 2.4, 5, 1.3, plastico(cor, .44), 0, 0, 0, null, .2); caixa(g, 2, 2.1, .06, plastico("#14161b", .6), 0, 2.5, .64, null, .03); repetir(g, gCaixa(1.6, .09, .05, .02), liso("#4a5060", .7), Array.from({ length: 8 }, (_, i) => [0, 2.74 + i * .22, .69])); caixa(g, 1.9, .56, .05, al, 0, 1.6, .65, null, .02); k.letreiro(g, "ESCOTEIRO", .22, "#1b1d24", 0, 1.88, .682, { de: "frente", peso: 800 });
    caixa(g, .2, 1.2, .7, plastico("#e0492a", .4), -1.26, 2.6, 0, null, .06); tubo(g, .3, .4, plastico("#14161b", .5), .7, 5, 0); tubo(g, .14, .5, plastico("#14161b", .5), -.7, 4.95, 0); tubo(g, .08, 3.4, al, -.7, 5.3, 0); tubo(g, .055, 2.8, al, -.7, 8.6, 0); por(g, new SphereGeometry(.13, 12, 10), al, -.7, 11.4, 0); const p = caixa(g, .5, .5, .06, luz("#ff4a2a", 1.4), .5, .66, .64, null, .1); p.castShadow = false; encostar(pai, 2.8, 1.7, x, z, giro); return g;
  };

  /** Estilingue de galho, deitado. */
  const estilingue = (pai, x, z, giro) => { const g = grupo(pai, x, 0, z, giro), pau = plastico("#9a6a3c", .8, .3), elas = plastico("#c8402a", .5); cabo(g, [[0, .36, 3], [.05, .38, 1.4], [0, .38, 0]], .36, pau); [-1, 1].forEach((l) => { cabo(g, [[0, .38, .4], [l * .8, .38, -.5], [l * 1.35, .36, -1.4], [l * 1.4, .36, -2.6]], .27, pau); cabo(g, [[l * 1.4, .6, -2.3], [l * 1.9, .2, -.6], [l * 1.2, .12, 1], [l * .5 + .6, .14, 2]], .08, elas); [0, .14].forEach((a) => { const o = por(g, new TorusGeometry(.3, .05, 8, 20), elas, l * 1.4, .36, -2.3 + a); o.castShadow = true; }); }); laje(g, redondo(1.3, .8, .3, .6, 2.1), .1, plastico("#5a3018", .85, .3), 0, .1, 0, null, .02); return g; };
  /** Relógio de parede em forma de sol, com raios de metal e de madeira. */
  const relogioSol = (pai, x, y, z, r, { cor = "#d3a13c", face = "#f6ecd2" } = {}) => {
    const g = grupo(pai, x, y, z), ouro = metal(cor, .26), pau = plastico("#7a4422", .5, .12); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, l = i % 2 ? r * .5 : r * .72, b = tubo(g, .05, l, i % 2 ? pau : ouro, Math.sin(a) * r * .28, Math.cos(a) * r * .28, .2, null, .15); b.rotation.z = -a; if (!(i % 2)) por(g, new SphereGeometry(.2, 14, 10), ouro, Math.sin(a) * r, Math.cos(a) * r, .2); }
    deitado(tubo(g, r * .36, .4, ouro, 0, 0, 0, null, r * .36, .08)); deitado(tubo(g, r * .31, .04, liso(face, .5), 0, 0, .4)); repetir(g, gCaixa(.07, .24, .02, .005), liso("#3a2414", .6), Array.from({ length: 12 }, (_, i) => [Math.sin(i * .5236) * r * .25, Math.cos(i * .5236) * r * .25, .45, 0, 0, -i * .5236])); [[.9, .17, .1], [-1.9, .23, .07]].forEach(([a, l, w]) => { const p = caixa(g, w, r * l, .03, liso("#2a1a10", .5), 0, 0, .46, null, .01); p.rotation.z = a; }); return g;
  };

  /** Lâmpada de lava, com as bolhas subindo no líquido. */
  const lampadaDeLava = (pai, x, z, { t = 1, cor = "#ff6a1e", vidro = "#ff9a3a", corpo = "#d7dade" } = {}) => {
    const g = grupo(pai, x, 0, z, 0, t), m = metal(corpo, .22), q = luz(cor, 2.3); torno(g, [[0, 0], [1.7, 0], [1.72, .2], [1.05, 2.1], [1.3, 3.3], [1.24, 3.4], [0, 3.4]], m); torno(g, [[.72, 8.9], [.78, 9], [.4, 10.4], [0, 10.5]], m); const v = torno(g, [[1.22, 3.3], [1.5, 4.6], [1.3, 6.6], [.84, 8.4], [.72, 8.95]], k.translucido(vidro, .34, .05)); v.castShadow = false;
    [[0, 3.75, .95, .5], [-.3, 5, .52, 1.25], [.36, 6.1, .44, 1], [-.1, 7.3, .36, 1.2], [.1, 8.2, .22, 1]].forEach(([a, y, r, s]) => { const b = por(g, new SphereGeometry(r, 22, 16), q, a, y, 0); b.scale.y = s; b.castShadow = false; }); encostar(pai, 3.8 * t, 3.8 * t, x, z); return g;
  };

  /** Dado de seis lados. */
  const dado = (pai, x, z, giro, t = 1, cor = "#f6f1e4") => { const g = grupo(pai, x, 0, z, giro, t), p = liso("#1c1a1e", .5), d = .26; caixa(g, 1, 1, 1, plastico(cor, .24, .02), 0, 0, 0, null, .15); repetir(g, gTubo(.1, .02), p, [[-d, .992, -d], [d, .992, d], [0, .992, 0], [-d, .992, d], [d, .992, -d]]); [[[-d, .5 - d], [d, .5 + d]], [[-d, .5 + d], [0, .5], [d, .5 - d]]].forEach((l, i) => l.forEach(([a, y]) => { const b = tubo(g, .1, .02, p, i ? .492 : a, y, i ? a : .492); if (i) b.rotation.z = -Math.PI / 2; else b.rotation.x = Math.PI / 2; })); encostar(pai, 1.3 * t, 1.3 * t, x, z, giro); return g; };

  /** Um lápis largado na mesa. */
  const lapisSolto = (pai, x, z, giro, cor = "#e3a62e") => { const g = grupo(pai, x, .15, z, giro), d = (r, c, m, y, r2) => { const t = tubo(g, r, c, m, -y, 0, 0, null, r2); t.rotation.z = Math.PI / 2; }; d(.14, 3.2, plastico(cor, .4), 0); d(.03, .5, plastico("#e8c79a", .7), 3.2, .14); d(.14, .24, metal("#d9dce0", .3), -.24); d(.14, .26, plastico("#e07a7a", .7), -.5); return g; };

  /** Dinheiro de brinquedo em leque e fichas empilhadas. */
  const dinheirinho = (pai, x, z, giro, valores = [["100", "#8fc98a"], ["50", "#f2b04a"], ["20", "#f08a8a"], ["10", "#8ab8e8"]]) => valores.forEach(([n, c], i) => { const g = grupo(pai, x + i * .5, 0, z - i * .36, giro + i * .2), m = chapa(g, 4.6, 2.2, mapa(impressao(460, 220, (q, w, h) => { q.fillStyle = c; q.fillRect(0, 0, w, h); q.strokeStyle = "#1c2a20"; q.lineWidth = 6; q.strokeRect(14, 14, w - 28, h - 28); q.beginPath(); q.ellipse(w / 2, h / 2, 86, 74, 0, 0, 7); q.stroke(); escrever(q, n, w / 2, h / 2 + 4, 130, 92, "#1c2a20", 900); escrever(q, n, 56, 52, 60, 36, "#1c2a20", 900); escrever(q, n, w - 56, h - 48, 60, 36, "#1c2a20", 900); }), .7), 0, .03 + (valores.length - i) * .025, 0, { rx: -Math.PI / 2 }); m.castShadow = true; });
  const fichas = (pai, x, z, n, cor) => { repetir(pai, gTubo(.7, .17, .7, .04), plastico(cor, .4), Array.from({ length: n }, (_, i) => [x + Math.sin(i * 2.3) * .05, i * .175, z + Math.cos(i * 1.7) * .05])); const m = chapa(pai, .9, .9, mapa(impressao(90, 90, (q) => { q.fillStyle = cor; q.fillRect(0, 0, 90, 90); q.strokeStyle = "#fffaf0"; q.lineWidth = 7; q.beginPath(); q.arc(45, 45, 34, 0, 7); q.stroke(); }), .5), x, n * .175 + .004, z, { rx: -Math.PI / 2 }); m.castShadow = false; encostar(pai, 1.7, 1.7, x, z); };

  /** Garrafa térmica com estampa xadrez e a tampa que vira copo. */
  const garrafaTermica = (pai, x, z, map, { t = 1, cor = "#c8342a" } = {}) => {
    const g = grupo(pai, x, 0, z, .5, t), al = metal("#d3d7dc", .24), m = plastico(cor, .34); torno(g, [[0, 0], [1.5, 0], [1.62, .12], [1.62, .6], [0, .6]], al); tubo(g, 1.56, 6.2, mapa(map, .42), 0, .5, 0); torno(g, [[1.62, 6.6], [1.62, 7.1], [1.2, 7.7], [.9, 7.9], [0, 7.9]], al); torno(g, [[1.24, 7.6], [1.18, 9.6], [1, 9.8], [0, 9.8]], m); k.cabo(g, [[1.1, 8.1, 0], [1.9, 8.2, 0], [1.9, 9.3, 0], [1.1, 9.3, 0]], .15, m); cabo(g, [[1.5, 1.6, 0], [2.3, 2, 0], [2.3, 5, 0], [1.5, 5.4, 0]], .17, plastico("#1b1b1e", .5)); encostar(pai, 3.6 * t, 3.6 * t, x, z); return g;
  };
  /** Caneca de ferro esmaltado, com pintinhas e a borda azul. */
  const canecaEsmaltada = (pai, x, z, giro, { cor = "#f4f1e6", borda = "#2b4f9a", pinta = "#3a4a6a", dentro = "#3a1e10" } = {}) => {
    const g = grupo(pai, x, 0, z, giro), t = textura(512, 256, (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); const a = sorteio(6); for (let i = 0; i < 90; i++) { c.fillStyle = pinta; c.globalAlpha = .5 + a() * .5; c.beginPath(); c.ellipse(a() * w, a() * h, 1 + a() * 3, 1 + a() * 4, a() * 3, 0, 7); c.fill(); } }), m = k.estampa(t, .2); m.side = 2;
    torno(g, [[0, 0], [1.28, 0], [1.38, .1], [1.38, 2.6]], m); const a = por(g, new TorusGeometry(1.38, .09, 10, 40), plastico(borda, .25), 0, 2.6, 0); a.rotation.x = Math.PI / 2; tubo(g, 1.34, .04, liso(dentro, .08), 0, 2.05, 0); const e = por(g, new TorusGeometry(.72, .12, 10, 26, Math.PI * 1.1), plastico(borda, .25), 1.34, 1.4, 0); e.rotation.z = -Math.PI / 2 - .15; encostar(pai, 3, 3, x, z); return g;
  };
  /** Binóculo deitado na mesa. */
  const binoculo = (pai, x, z, giro, { t = 1, cor = "#1d1c20" } = {}) => {
    const g = grupo(pai, x, 0, z, giro, t), m = plastico(cor, .7, .5), al = metal("#c9a24a", .26), liga = plastico("#26252a", .4), lente = k.metal("#3d3f86", .08), eixo = (q, r, d, a, c, e, r2) => { const o = tubo(q, r, d, a, c, 1.3, e, null, r2, .05); o.rotation.x = Math.PI / 2; return o; };
    [-1, 1].forEach((l) => { const q = grupo(g, l * 1.5, 0, 0); eixo(q, 1.28, 1.7, m, 0, 1.5); eixo(q, 1.34, .24, al, 0, 3.1); eixo(q, 1.1, .05, lente, 0, 3.32); eixo(q, .86, 2.6, m, 0, -1, 1.1); caixa(q, 1.9, 1.9, 1.5, m, -l * .2, .36, -1.5, null, .3); eixo(q, .62, 1.3, liga, 0, -3.1, .74); eixo(q, .74, .5, plastico("#101013", .5), 0, -3.5); });
    caixa(g, 1.6, .34, .7, liga, 0, 1.5, .5, null, .08); caixa(g, 1.6, .34, .6, liga, 0, 1.5, -1.9, null, .08); [0, 1, 2].forEach((i) => { const o = tubo(g, .4, .5, plastico(i % 2 ? "#3a393f" : "#141417", .5), 0, 1.66, -1.3 + i * .5); o.rotation.x = Math.PI / 2; }); cabo(g, [[-2.7, .7, -1], [-4.2, .12, 0], [-4, .1, 2.6], [-1, .1, 4.3], [2.6, .1, 3.9], [3.9, .1, 1.4], [2.8, .7, -1]], .11, plastico("#5a3a22", .7)); encostar(pai, 6.4 * t, 7 * t, x, z, giro); return g;
  };
  /** Telescópio de mesa, em um tripé de madeira, apontado para trás e para cima. */
  const telescopio = (pai, x, z, giro, { t = 1, cor = "#f6f2e6", sobe = .52 } = {}) => {
    const g = grupo(pai, x, 0, z, giro, t), m = plastico(cor, .24, .02), ouro = metal("#d8a63e", .22), preto = plastico("#1c1b20", .4), pau = plastico("#9a5f2e", .46, .14); [[-3.2, 2.4], [3.2, 2.4], [0, -3.6]].forEach(([a, b]) => { cabo(g, [[a, .1, b], [a * .54, 4, b * .54], [a * .1, 7.8, b * .1]], .32, pau); tubo(g, .44, .24, preto, a, 0, b, null, .5, .05); encostar(pai, 1.3, 1.3, x + (a * Math.cos(giro) + b * Math.sin(giro)) * t, z + (b * Math.cos(giro) - a * Math.sin(giro)) * t); });
    tubo(g, .95, .5, ouro, 0, 7.5, 0, null, 1.1, .1); tubo(g, .42, 1.1, preto, 0, 7.9, 0); const e = grupo(g, 0, 9.9, 0); e.rotation.x = sobe; const eixo = (r, d, a, c, r2 = r, y = 0) => { const o = tubo(e, r, d, c, 0, y, a, null, r2, .05); o.rotation.x = Math.PI / 2; };
    eixo(1.08, 9, -5.4, m); eixo(1.34, 2.8, -7.8, m); eixo(1.24, .05, -7.84, k.metal("#5a78c8", .06)); [[1.42, -7.9], [1.42, -5.2], [1.2, -1.4], [1.2, 1.2], [1.18, 3.3]].forEach(([r, a]) => eixo(r, .3, a, ouro)); eixo(.62, 1.9, 3.5, preto, .9); eixo(.44, 1, 5.3, ouro); eixo(.52, .5, 6.2, preto); eixo(.34, 3.4, -1.2, preto, .42, 1.62); eixo(.4, .2, 2.1, ouro, .4, 1.62); [-.4, 1.4].forEach((a) => caixa(e, .2, .6, .2, ouro, 0, 1, a)); [-1, 1].forEach((l) => { const o = tubo(e, .36, .3, preto, l * .7, -.1, 4.2); o.rotation.z = -l * Math.PI / 2; }); return g;
  };
  /** Sistema solar de latão: o Sol no meio e cada planeta no seu braço. planetas: [distância, raio, cor, ângulo, anel]. */
  const sistemaSolar = (pai, x, z, { t = 1, planetas = [[1.9, .22, "#b9a48c", .6], [2.7, .32, "#e8b85a", 2.6], [3.6, .36, "#3f8fe0", 4.3], [4.5, .28, "#d8502a", 5.6], [5.9, .74, "#d9a06a", 3.5], [7, .6, "#ead08a", .15, 1]] } = {}) => {
    const g = grupo(pai, x, 0, z, 0, t), ouro = metal("#d8a63e", .22), pau = plastico("#6a3c1c", .4, .12), esfera = (q, r, m, a, b, c) => por(q, new SphereGeometry(r, 28, 20), m, a, b, c); torno(g, [[0, 0], [2.7, 0], [2.8, .2], [2.6, .6], [1.5, .9], [0, .9]], pau); torno(g, [[0, .9], [.9, .9], [.5, 1.5], [.24, 2], [.24, 6.4], [.44, 6.6], [0, 6.7]], ouro); esfera(g, 1.05, luz("#ffc53a", 1.1), 0, 7.5, 0);
    planetas.forEach(([d, r, cor, a, anel], i) => { const y = 3.4 + i * .5, px = Math.cos(a) * d, pz = Math.sin(a) * d; cabo(g, [[0, y, 0], [px * .5, y, pz * .5], [px * .96, y + .06, pz * .96], [px, y + .5, pz], [px, 7.5 - r * .8, pz]], .07, ouro); esfera(g, r, liso(cor, .3), px, 7.5, pz); if (anel) { const o = por(g, new TorusGeometry(r * 1.7, r * .16, 6, 40), liso("#c9a25a", .4), px, 7.5, pz); o.rotation.set(Math.PI / 2 - .4, .2, 0); o.scale.z = .3; } }); encostar(pai, 5.6 * t, 5.6 * t, x, z); return g;
  };
  /** Lua cheia que é abajur, em um pé de madeira. */
  const abajurDeLua = (pai, x, y, z, r, { forca = .9 } = {}) => {
    const g = grupo(pai, x, y, z, -.4), a = sorteio(12), map = textura(1024, 512, (c, w, h) => { c.fillStyle = "#fff0c4"; c.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { c.fillStyle = "#d9c690"; c.globalAlpha = .5; c.beginPath(); c.ellipse(a() * w, h * (.2 + a() * .6), 40 + a() * 80, 26 + a() * 44, a() * 3, 0, 7); c.fill(); } for (let i = 0; i < 70; i++) { const q = 5 + a() * 20, px = a() * w, py = h * (.1 + a() * .8); c.globalAlpha = .6; c.fillStyle = "#c2ab72"; c.beginPath(); c.arc(px, py, q, 0, 7); c.fill(); c.fillStyle = "#fff6da"; c.beginPath(); c.arc(px + q * .2, py + q * .2, q * .76, 0, 7); c.fill(); } c.globalAlpha = 1; });
    torno(g, [[0, 0], [r * .8, 0], [r * .84, .2], [r * .5, .5], [r * .34, .8], [0, .8]], plastico("#7a4826", .44, .12)); por(g, new SphereGeometry(r, 48, 32), k.acesa(map, forca), 0, r + .6, 0); encostar(pai, r * 1.8, r * 1.8, x, z, 0, y + .01); return g;
  };
  /** Foguete de brinquedo, em pé nas três asas. */
  const foguete = (pai, x, y, z, { t = 1, cor = "#e0402e", corpo = "#f6f2e6", giro = .5 } = {}) => {
    const g = grupo(pai, x, y, z, giro, t), m = plastico(corpo, .24, .02), c = plastico(cor, .26, .02); torno(g, [[0, 1.2], [1, 1.2], [1.5, 2.8], [1.62, 4.6], [1.4, 6.6], [1.16, 7.6]], m); torno(g, [[1.18, 7.5], [.8, 8.7], [.3, 9.9], [0, 10.3]], c); torno(g, [[0, .7], [.9, .7], [.78, 1.3], [0, 1.3]], metal("#9aa0a8", .3)); [0, 1, 2].forEach((i) => { const q = grupo(g, 0, 0, 0, i * 2.094 + .52), s = new Shape(); [[1.2, 3.6], [1.2, 1.6], [2.3, 0], [2.7, 0], [2.6, 1.8]].forEach(([a, b], j) => s[j ? "lineTo" : "moveTo"](a, b)); s.closePath(); laje(q, s, .22, c, 0, 0, .11, null, .06).rotation.x = -Math.PI / 2; });
    [[5.9, .5], [4, .5]].forEach(([b, r]) => { const o = tubo(g, r, .2, metal("#d8a63e", .24), 0, b, 1.42, null, r, .05); o.rotation.x = Math.PI / 2; const v = tubo(g, r * .7, .06, liso("#7fc4ea", .1), 0, b, 1.6); v.rotation.x = Math.PI / 2; }); encostar(pai, 4.4 * t, 4.4 * t, x, z, 0, y + .01); return g;
  };
  return { ...k, telescopio, sistemaSolar, abajurDeLua, foguete, garrafaTermica, canecaEsmaltada, binoculo, relogioSol, lampadaDeLava, dado, lapisSolto, dinheirinho, fichas, maquinaDeEscrever, lampadaDeBanqueiro, aquario, lombadas, globo, trofeu, flamula, alvoDeDardos, abajurDeVitral, pino, galho, lampiao, poteDeVagalumes, walkieTalkie, estilingue };
}
