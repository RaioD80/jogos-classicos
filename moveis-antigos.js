// Móveis e enfeites dos quartos dos consoles mais antigos. Junta com os do moveis-novos.js: const k = antigos(kit).
import { impressao, novos } from "./moveis-novos.js";
import { Shape, comFuros, redondo, sorteio, textura } from "./pecas.js";
import { CylinderGeometry, SphereGeometry, TorusGeometry } from "./lib/three.js";

export function antigos(kit) {
  const k = novos(kit), { grupo, caixa, tubo, laje, por, repetir, cabo, torno, chapa, encostar, mapa, plastico, liso, metal, luz, gCaixa, gTubo } = k;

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
      const m = plastico(cor, .5, .05), f = liso(tinta, .4), b = grupo(g, a + w / 2, 0, 0); caixa(b, w - .05, h, d, m, 0, 0, 0, null, .16); caixa(b, w - .3, .06, d - .3, liso("#eadfc8", .9), 0, h - .03, -.12, null, .01); [.1, .15, .78, .83].forEach((v) => caixa(b, w - .14, .09, .03, f, 0, h * v, d / 2, null, .005)); k.letreiro(b, texto, w * .62, tinta, 0, h * .48, d / 2 + .02, { de: "frente", peso: 800 }); a += w;
    }); return g;
  };

  /** Globo terrestre pequeno, no suporte de latão. */
  const globo = (pai, x, y, z, { r = 1.7, giro = 0 } = {}) => {
    const g = grupo(pai, x, y, z, giro), latao = metal("#d3a13c", .24), mar = textura(1024, 512, (c, w, h) => { c.fillStyle = "#3f8fb8"; c.fillRect(0, 0, w, h); c.strokeStyle = "#ffffff30"; c.lineWidth = 3; for (let i = 1; i < 12; i++) { c.beginPath(); c.moveTo(i * w / 12, 0); c.lineTo(i * w / 12, h); c.stroke(); } for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(0, i * h / 6); c.lineTo(w, i * h / 6); c.stroke(); }
      const terra = (cor, ...p) => { c.fillStyle = cor; c.beginPath(); p.forEach(([a, b], i) => { const [q, s] = p[(i + 1) % p.length]; c[i ? "quadraticCurveTo" : "moveTo"](a, b, (a + q) / 2, (b + s) / 2); }); c.closePath(); c.fill(); }; terra("#e0b04a", [120, 90], [250, 70], [330, 110], [300, 180], [240, 220], [200, 190], [150, 160]); terra("#4fa85a", [270, 250], [350, 262], [392, 310], [360, 370], [316, 450], [290, 400], [270, 320]); terra("#d8713a", [500, 190], [590, 180], [640, 240], [610, 330], [560, 400], [530, 300], [490, 250]); terra("#8fb84a", [500, 90], [640, 70], [820, 80], [900, 140], [820, 220], [740, 250], [680, 200], [580, 170]); terra("#c85a5a", [800, 330], [890, 320], [910, 380], [840, 410]); });
    torno(g, [[0, 0], [r * .7, 0], [r * .7, .2], [.3, .45], [.16, .9], [0, .9]], latao); const e = grupo(g, 0, r + 1, 0); e.rotation.z = -.4; const b = por(e, new SphereGeometry(r, 48, 32), k.estampa(mar, .42), 0, 0, 0); b.rotation.y = 2.4; const a = por(e, new TorusGeometry(r + .16, .08, 8, 44, Math.PI), latao, 0, 0, 0); a.rotation.z = Math.PI / 2; [-1, 1].forEach((l) => tubo(e, .07, .3, latao, 0, l * (r + .02) - .15, 0)); return g;
  };
  return { ...k, maquinaDeEscrever, lampadaDeBanqueiro, aquario, lombadas, globo };
}
