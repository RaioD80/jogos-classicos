// Móveis e objetos dos cômodos que entraram depois: futebol, pipas, bandeirinhas e outros.
import { SphereGeometry, ShapeGeometry, PlaneGeometry, CylinderGeometry, TorusGeometry, MeshStandardMaterial, Shape, Vector3, IcosahedronGeometry, DoubleSide } from "./lib/three.js";
import { textura, redondo, sorteio } from "./pecas.js";
import { impressao, escrever } from "./moveis.js";
import { modernos } from "./moveis-modernos.js";

export * from "./moveis-modernos.js";

// Gomos da bola: cada ponto do desenho pertence ao gomo do centro mais próximo.
const gomos = (clara, escura) => textura(512, 256, (g, w, h) => {
  const p = new IcosahedronGeometry(1, 0).attributes.position, pontas = [], v = new Vector3(), im = g.createImageData(w, h), rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), a = rgb(clara), b = rgb(escura), l = rgb("#8d8a84");
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); if (!pontas.some((q) => q.distanceTo(v) < .1)) pontas.push(v.clone()); }
  const faces = []; pontas.forEach((q, i) => pontas.forEach((r, j) => pontas.forEach((s, k) => { if (i < j && j < k && q.distanceTo(r) < 1.1 && r.distanceTo(s) < 1.1 && q.distanceTo(s) < 1.1) faces.push(q.clone().add(r).add(s).normalize()); })));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const f = x / w * Math.PI * 2, t = y / h * Math.PI; v.set(-Math.cos(f) * Math.sin(t), Math.cos(t), Math.sin(f) * Math.sin(t));
    const d = pontas.map((q) => q.dot(v)).sort((m, n) => n - m)[0] - .012, e = faces.map((q) => q.dot(v)).sort((m, n) => n - m), escuro = d > .927 && d * 1.0 > e[0] - .015, risco = !escuro && (e[0] - e[1] < .012 || Math.abs(d - .93) < .006), c = escuro ? b : risco ? l : a;
    im.data.set([...c, 255], (y * w + x) * 4);
  }
  g.putImageData(im, 0, 0);
});

/** Estrela de n pontas. */
export const estrela = (r, r2 = r * .45, n = 5) => { const s = new Shape(); for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI + Math.PI / 2, q = i % 2 ? r2 : r; s[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return s; };

/** Os móveis de sempre, os modernos e estes, em volta do kit de peças. */
export function novos(kit) {
  const k = modernos(kit), { por, caixa, tubo, laje, cabo, plastico, liso, metal, grupo, chapa, mapa, encostar } = k;

  const futebol = (pai, x, z, r = 2.6, { y = 0, clara = "#f3efe4", escura = "#1b1b1f", giro = .4 } = {}) => { const m = por(pai, new SphereGeometry(r, 40, 28), mapa(gomos(clara, escura), .42), x, y + r, z); m.rotation.set(.5, giro, .3); if (!y) encostar(pai, r * 1.5, r * 1.5, x, z); return m; };
  // Bandeirinhas em um barbante frouxo, de um ponto da parede até o outro
  const bandeirinhas = (pai, x0, x1, y, z, cores, { barriga = 2, n = 14, t = 1.5, y1 = y } = {}) => {
    const em = (v) => [x0 + (x1 - x0) * v, y + (y1 - y) * v - barriga * 4 * v * (1 - v), z]; cabo(pai, Array.from({ length: 9 }, (_, i) => em(i / 8)), .05, liso("#e9e2cf", .8));
    const s = new Shape(); [[-t / 2, 0], [t / 2, 0], [t / 2, -t * 1.35], [0, -t * .9], [-t / 2, -t * 1.35]].forEach((p) => s.lineTo(...p)); s.closePath(); const g = new ShapeGeometry(s);
    for (let i = 0; i < n; i++) { const v = (i + .5) / n, [x, a, b] = em(v), m = por(pai, g, new MeshStandardMaterial({ color: cores[i % cores.length], roughness: .8, side: DoubleSide }), x, a, b + .06); m.rotation.set(0, Math.sin(i * 2.3) * .2, (y1 - y - barriga * 4 * (1 - 2 * v)) / (x1 - x0)); m.castShadow = false; }
  };
  // Pipa na parede, com a rabiola
  const pipa = (pai, x, y, z, cores, { t = 5, giro = .3 } = {}) => {
    const g = grupo(pai, x, y, z); g.rotation.z = giro; const m = chapa(g, t, t * 1.2, mapa(impressao(400, 480, (c, w, h) => { const q = [[w / 2, 6], [w - 6, h * .38], [w / 2, h - 6], [6, h * .38]]; c.beginPath(); q.forEach((p) => c.lineTo(...p)); c.closePath(); c.clip(); c.fillStyle = cores[0]; c.fillRect(0, 0, w, h); c.fillStyle = cores[1]; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w, h * .38); c.lineTo(w / 2, h); c.fill(); c.fillStyle = cores[2]; c.beginPath(); c.arc(w / 2, h * .4, 62, 0, 7); c.fill(); c.strokeStyle = "#b98a4a"; c.lineWidth = 7; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.moveTo(0, h * .38); c.lineTo(w, h * .38); c.stroke(); }), .7, { transparent: true }), 0, 0, .12); m.castShadow = false;
    const fim = -t * .6, curva = Array.from({ length: 8 }, (_, i) => [Math.sin(i * 1.1) * .9, fim - i * 1.15, .12]); cabo(g, curva, .04, liso("#f0ead8", .8)); curva.slice(1).forEach(([a, b, c], i) => { const f = chapa(g, 1.3, .5, liso(cores[i % 3], .8), a, b, c + .05, { rz: Math.sin(i * 2) * .5 }); f.castShadow = false; });
  };
  // Time de futebol de botão
  const botoes = (pai, lista) => lista.forEach(([x, z, cor, n, y = 0]) => { const g = grupo(pai, x, y, z, Math.sin(x * 3) * .6), m = plastico(cor, .22, .02); tubo(g, .95, .16, m, 0, 0, 0, null, .95, .07); tubo(g, .72, .16, m, 0, .13, 0, null, .82, .08); tubo(g, .5, .02, liso("#fff8e6", .4), 0, .285, 0); k.letreiro(g, String(n), .52, "#1b1b1f", 0, .31, 0, { peso: 800 }); });
  // Trave do futebol de botão, com a rede
  const trave = (pai, x, z, giro, w = 5) => { const g = grupo(pai, x, 0, z, giro), m = plastico("#f6f3ea", .35, .02), h = w * .42; [-1, 1].forEach((l) => caixa(g, .16, h, .16, m, l * w / 2, 0, 0)); caixa(g, w + .16, .16, .16, m, 0, h, 0); [-1, 1].forEach((l) => k.perfil(g, [[0, h + .1], [-1.7, .08], [0, .08], [0, 0], [-1.9, 0], [-.16, h + .1]], .1, m, l * w / 2, 0, 0)); const rede = mapa(impressao(256, 128, (c, a, b) => { c.strokeStyle = "#ffffff"; c.lineWidth = 3; for (let i = 0; i <= 16; i++) { c.beginPath(); c.moveTo(i * 16, 0); c.lineTo(i * 16, b); c.stroke(); if (i < 9) { c.beginPath(); c.moveTo(0, i * 16); c.lineTo(a, i * 16); c.stroke(); } } }), .8, { transparent: true, side: DoubleSide }), r = chapa(g, w, Math.hypot(h, 1.7), rede, 0, h / 2, -.9, { rx: Math.atan2(1.6, h) }); r.castShadow = false; };
  // Álbum de figurinhas aberto e um punhado de figurinhas soltas
  const album = (pai, x, z, giro, cor, titulo) => { const g = grupo(pai, x, 0, z, giro); caixa(g, 6.4, .3, 8.4, liso("#f3ecd8", .7), 0, 0, 0, null, .05); const c = chapa(g, 6.4, 8.4, mapa(impressao(640, 840, (q, w, h) => { q.fillStyle = cor; q.fillRect(0, 0, w, h); q.fillStyle = "#ffd23f"; q.beginPath(); q.moveTo(w / 2, 190); q.lineTo(w - 50, 430); q.lineTo(w / 2, 670); q.lineTo(50, 430); q.fill(); q.fillStyle = "#2b5fc9"; q.beginPath(); q.arc(w / 2, 430, 130, 0, 7); q.fill(); q.fillStyle = "#ffffff"; for (let i = 0; i < 6; i++) { q.save(); q.translate(w / 2 + Math.cos(i * 1.7) * 70, 430 + Math.sin(i * 2.1) * 70); q.beginPath(); for (let j = 0; j < 10; j++) q.lineTo(Math.cos(j * .628 - 1.57) * (j % 2 ? 8 : 20), Math.sin(j * .628 - 1.57) * (j % 2 ? 8 : 20)); q.fill(); q.restore(); } escrever(q, titulo, w / 2, 100, w - 90, 96, "#ffffff"); escrever(q, "ÁLBUM DE FIGURINHAS", w / 2, 760, w - 90, 50, "#ffffff"); }), .4), 0, .305, 0, { rx: -Math.PI / 2 }); c.castShadow = false; encostar(pai, 6.6, 8.6, x, z, giro); };
  const figurinhas = (pai, lista) => { const a = sorteio(41); lista.forEach(([x, z, giro, y = .03]) => { const cor = ["#2b8a4a", "#d8402e", "#2b5fc9", "#f2a51f"][Math.floor(a() * 4)], pele = ["#8a5a3a", "#d9a074", "#5a3a26"][Math.floor(a() * 3)], m = chapa(pai, 1.7, 2.3, mapa(impressao(170, 230, (q, w, h) => { q.fillStyle = "#fffaf0"; q.fillRect(0, 0, w, h); q.fillStyle = cor; q.fillRect(10, 10, w - 20, h - 54); q.fillStyle = "#ffffff30"; q.fillRect(10, 10, w - 20, 60); q.fillStyle = "#1b1b1f"; q.beginPath(); q.arc(w / 2, 78, 36, 0, 7); q.fill(); q.fillStyle = pele; q.beginPath(); q.arc(w / 2, 88, 32, 0, 7); q.fill(); q.fillStyle = "#ffd23f"; q.beginPath(); q.ellipse(w / 2, 176, 58, 52, 0, Math.PI, 0); q.fill(); q.fillStyle = "#1b1b1f"; q.fillRect(30, h - 34, w - 60, 10); }), .35), x, y, z, { rx: -Math.PI / 2, rz: giro }); m.castShadow = false; }); };
  // Filtro de barro, de cozinha brasileira
  const filtro = (pai, x, z, t = 1) => { const g = grupo(pai, x, 0, z, 0, t), barro = plastico("#b5623a", .75, .3), claro = plastico("#c9774a", .75, .3); k.torno(g, [[0, 0], [3, 0], [3.15, .3], [3.2, 5.2], [3.05, 5.5], [0, 5.5]], barro); k.torno(g, [[0, 5.5], [3.2, 5.5], [3.35, 5.9], [3.35, 10.6], [3.2, 11], [0, 11]], claro); k.torno(g, [[0, 11], [3.4, 11], [3.3, 11.5], [1.2, 12.1], [.5, 12.4], [.5, 12.8], [0, 13]], barro); const b = tubo(g, .28, .9, liso("#f2efe6", .35), 0, 1.3, 3.2); b.rotation.x = Math.PI / 2; caixa(g, .3, .8, .3, liso("#2b5fc9", .35), 0, 1.3, 3.95, null, .08); encostar(pai, 6.6 * t, 6.6 * t, x, z); };

  // Peça de chapa em pé: a forma é desenhada de frente
  const dePe = (pai, forma, esp, m, x, y, z, quina = .08) => { const c = laje(pai, forma, esp, m, 0, 0, 0, null, quina, 3); c.position.set(x, y, z); c.rotation.x = Math.PI / 2; return c; };
  // Árvore de Natal de mesa: saias de ramos, bolas brilhantes, luzinhas e a estrela no alto
  const arvoreDeNatal = (pai, x, z, t = 1, { cores = ["#d8302a", "#ffd23f", "#2f7de0", "#f07ac0"] } = {}) => {
    const g = grupo(pai, x, 0, z, 0, t), verdes = ["#1f5f3c", "#2a7549", "#1a5234"].map((c) => Object.assign(plastico(c, .8, .3), {})); k.torno(g, [[0, 0], [1.5, 0], [1.6, .15], [1.9, 1.9], [1.75, 1.95], [0, 1.8]], plastico("#c23a2a", .35)); tubo(g, .34, 1.4, plastico("#6b4428", .8), 0, 1.7, 0);
    const niveis = [[3.6, 3.2, 2.5], [3.15, 3, 4.1], [2.6, 2.8, 5.7], [2, 2.5, 7.2], [1.35, 2.2, 8.7]];
    niveis.forEach(([r, h, y], i) => [0, 1, 2].forEach((j) => { const n = Math.round(r * 5) + 4, geo = new CylinderGeometry(.03, r * (1 - j * .13), h, n * 2, 1, true), p = geo.attributes.position; for (let v = 0; v < p.count; v++) if (p.getY(v) < 0) { const a = Math.atan2(p.getZ(v), p.getX(v)), fora = Math.round((a / Math.PI + 1) * n) % 2, q = fora ? 1 : .72; p.setXYZ(v, p.getX(v) * q, p.getY(v) + (fora ? -.18 : .32), p.getZ(v) * q); } geo.computeVertexNormals(); por(g, geo, verdes[(i + j) % 3], 0, y + h / 2 + j * .28, 0).rotation.y = i * .7 + j * .4; }));
    const bola = new SphereGeometry(.34, 20, 14), acesas = new SphereGeometry(.12, 10, 8); cores.forEach((cor, c) => { const l = [], u = []; niveis.forEach(([r, , y], i) => { const n = Math.round(r * 2.6) + 2; for (let j = 0; j < n; j++) { const a = j / n * 6.283 + i * .9; if ((j + i) % 4 === c) l.push([Math.cos(a) * r * .9, y - .16, Math.sin(a) * r * .9]); if ((j + i + 2) % 4 === c) u.push([Math.cos(a + .3) * r * .8, y + .62, Math.sin(a + .3) * r * .8]); } }); k.repetir(g, bola, liso(cor, .12), l); k.repetir(g, acesas, k.luz(cor === "#d8302a" ? "#ff5a4a" : cor, 2.4), u).castShadow = false; });
    dePe(g, estrela(1, .42), .3, k.luz("#ffd76a", 1.3), 0, 11.3, -.15, .1); encostar(pai, 5.6 * t, 5.6 * t, x, z); return g;
  };
  // Caixa de presente com fita e laço
  const presente = (pai, x, z, giro, [w, h, d], papel, fita, { y = 0 } = {}) => {
    const g = grupo(pai, x, y, z, giro), f = liso(fita, .3); caixa(g, w, h, d, papel, 0, 0, 0, null, .07); caixa(g, .6, h + .04, d + .04, f, 0, 0, 0, null, .04); caixa(g, w + .04, h + .04, .6, f, 0, 0, 0, null, .04);
    [-1, 1].forEach((l) => { const o = por(g, new TorusGeometry(.62, .17, 10, 28), f, l * .6, h + .42, 0); o.scale.set(1.15, .72, 1.6); o.rotation.set(0, l * .3, l * .35); const r = caixa(g, .4, .07, 1.7, f, l * .5, h + .05, .7, null, .02); r.rotation.y = l * .5; }); tubo(g, .26, .4, f, 0, h + .1, 0, null, .26, .1); encostar(pai, w, d, x, z, giro, y + .01); return g;
  };
  // Gorro de Papai Noel, para pendurar no canto da TV
  const gorro = (pai, x, y, z, giro = 0, t = 1) => { const g = grupo(pai, x, y, z, giro, t), v = plastico("#c9242a", .85, .3), b = plastico("#fbf6ea", .95, .3); const aro = por(g, new TorusGeometry(1.75, .5, 14, 40), b, 0, .4, 0); aro.rotation.x = Math.PI / 2; aro.scale.z = 1.2; [[0, .4, 0, 1.75], [.2, 1.5, 0, 1.45], [.7, 2.5, .05, 1.1], [1.5, 3.1, .15, .78], [2.4, 3, .3, .5], [2.95, 2.3, .4, .3]].reduce((a, c) => { const de = new Vector3(a[0], a[1], a[2]), ate = new Vector3(c[0], c[1], c[2]), d = ate.clone().sub(de), m = por(g, new CylinderGeometry(c[3], a[3], d.length() * 1.16, 28), v, (a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()); por(g, new SphereGeometry(c[3] * 1.02, 20, 14), v, ...c.slice(0, 3)); return c; }); por(g, new SphereGeometry(.62, 20, 14), b, 3.15, 1.8, .45); return g; };
  // Panetone no prato, com uma fatia a menos
  const panetone = (pai, x, z, giro = 0, t = 1) => { const g = grupo(pai, x, 0, z, giro, t), massa = plastico("#b8702e", .75, .3); k.torno(g, [[0, 0], [2.2, 0], [3.3, .35], [3.35, .45], [2.2, .2], [0, .2]], plastico("#f3ecda", .18)); k.torno(g, [[0, .22], [2.1, .22], [2.2, 2.7], [2.12, 2.75], [0, 2.75]], mapa(impressao(512, 128, (c, w, h) => { c.fillStyle = "#7a4a22"; c.fillRect(0, 0, w, h); c.fillStyle = "#d9a441"; for (let i = 0; i < 16; i++) { c.beginPath(); c.arc(i * 32 + 16, h / 2, 9, 0, 7); c.fill(); } c.fillRect(0, 12, w, 6); c.fillRect(0, h - 18, w, 6); }), .7)); const topo = por(g, new SphereGeometry(2.42, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), massa, 0, 2.7, 0); topo.scale.y = .62; const a = sorteio(8); k.repetir(g, new SphereGeometry(.2, 10, 8), plastico("#3a1d10", .5), Array.from({ length: 12 }, () => { const v = a() * 6.28, r = Math.sqrt(a()) * 1.9; return [Math.cos(v) * r, 2.7 + Math.sqrt(Math.max(0, 5.85 - r * r)) * .62, Math.sin(v) * r]; })); k.repetir(g, new SphereGeometry(.17, 10, 8), plastico("#d8402e", .4), Array.from({ length: 8 }, () => { const v = a() * 6.28, r = Math.sqrt(a()) * 1.9; return [Math.cos(v) * r, 2.72 + Math.sqrt(Math.max(0, 5.85 - r * r)) * .62, Math.sin(v) * r]; })); encostar(pai, 5.6 * t, 5.6 * t, x, z); return g; };
  // Prancha de surfe encostada na parede. map: desenho em 300 x 1200
  const prancha = (pai, x, z, giro, map, { h = 25, w = 6.2 } = {}) => { const g = grupo(pai, x, 0, z); g.rotation.set(-.09, 0, giro); const s = new Shape(); s.moveTo(0, 0); s.bezierCurveTo(w * .3, .1, w * .44, h * .14, w * .5, h * .42); s.bezierCurveTo(w * .52, h * .74, w * .24, h * .95, 0, h); s.bezierCurveTo(-w * .24, h * .95, -w * .52, h * .74, -w * .5, h * .42); s.bezierCurveTo(-w * .44, h * .14, -w * .3, .1, 0, 0); dePe(g, s, .55, plastico("#f6efdf", .2), 0, 0, 0, .24); const f = por(g, new ShapeGeometry(s, 24), mapa(map, .18), 0, 0, .56), p = f.geometry.attributes.position, uv = f.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h); f.scale.set(.94, .975, 1); f.position.y = h * .012; f.castShadow = false; return g; };
  // Coco verde aberto, com canudo
  const coco = (pai, x, z, { canudo = "#e0452e", t = 1 } = {}) => { const g = grupo(pai, x, 0, z, 0, t); k.torno(g, [[0, 0], [1.3, .05], [2.05, .7], [2.35, 1.9], [2.2, 3.1], [1.6, 3.9], [1, 4.15]], plastico("#5aa03c", .45, .2)); k.torno(g, [[1, 4.13], [.92, 3.9], [0, 3.85]], plastico("#f6f0dc", .6, .1)); tubo(g, .55, .03, liso("#cfd9cc", .06), 0, 3.88, 0); const c = tubo(g, .13, 4, liso(canudo, .3), .1, 3.2, 0); c.rotation.set(.1, 0, -.24); encostar(pai, 4 * t, 4 * t, x, z); return g; };
  // Óculos escuros dobrados na mesa
  const oculos = (pai, x, z, giro, cor = "#e0452e", lente = "#1b1b24") => { const g = grupo(pai, x, 0, z, giro), m = liso(cor, .16); [-1, 1].forEach((l) => { const f = new Shape(); f.moveTo(-1.35, .78); f.bezierCurveTo(-.4, 1, .6, 1, 1.4, .72); f.bezierCurveTo(1.55, -.2, 1.1, -.95, .1, -.98); f.bezierCurveTo(-.9, -.95, -1.4, -.3, -1.35, .78); const o = grupo(g, l * 1.5, 1.02, 0); o.scale.x = l; dePe(o, f, .24, m, 0, 0, 0, .1); const v = por(o, new ShapeGeometry(f, 16), liso(lente, .04), 0, 0, .33); v.scale.set(.82, .8, 1); v.castShadow = false; k.cabo(o, [[1.36, .6, .1], [1.42, .56, -.6], [1.2, .3, -1.5], [-1.6, -.1, -1.7 - (l > 0 ? .3 : 0)]], .11, m); }); caixa(g, .7, .26, .24, m, 0, 1.36, .12, null, .1); encostar(pai, 6, 2.4, x, z - .5, giro); return g; };
  // Táxi conversível de brinquedo
  const taxi = (pai, x, z, giro, t = 1) => { const g = grupo(pai, x, 0, z, giro, t), a = liso("#ffc91f", .2), preto = plastico("#17171b", .5), cromo = metal("#d9dde2", .16); [[-2.3, 1.62], [2.2, 1.62], [-2.3, -1.62], [2.2, -1.62]].forEach(([u, v]) => { const r = tubo(g, .78, .55, preto, u, .78, v - .27, null, .78, .14); r.rotation.x = Math.PI / 2; const c = tubo(g, .42, .06, cromo, u, .78, v + (v > 0 ? .28 : -.34), null, .42, .02); c.rotation.x = Math.PI / 2; });
    k.perfil(g, [[-3.9, .7], [3.9, .7], [4, 1.3], [3.7, 1.75], [1.4, 1.95], [-1.9, 1.95], [-3.8, 1.85], [-4.05, 1.3]], 3.2, a, 0, 0, 0, null, .16).rotation.y = Math.PI / 2; caixa(g, 3.2, .16, 2.4, preto, -.4, 1.9, 0, null, .05); [-1.1, .3].forEach((u) => { caixa(g, .5, .9, 2.3, liso("#c23a2a", .5), u - .5, 1.7, 0, null, .14); }); const v = caixa(g, .1, .9, 2.7, new MeshStandardMaterial({ color: "#bfe4f2", transparent: true, opacity: .5, roughness: .05 }), 1.35, 1.9, 0, null, .04); v.rotation.z = .5; [-1, 1].forEach((l) => k.repetir(g, k.gCaixa(.3, .26, .04, .01), liso("#141416", .4), Array.from({ length: 11 }, (_, i) => [-3 + i * .6, 1.28 + (i % 2) * .13 + .06, l * 1.64]))); [-1, 1].forEach((l) => { const f = tubo(g, .3, .1, k.luz("#fff3c4", .7), 3.95, 1.3, l * 1.15); f.rotation.z = -Math.PI / 2; caixa(g, .08, .3, .6, liso("#d8261c", .2), -4.06, 1.36, l * 1.1, null, .03); caixa(g, .16, .26, 3.3, cromo, l * 4.02, .72, 0, null, .06); }); encostar(pai, 8.4 * t, 3.8 * t, x, z, giro); return g; };

  // Almofada fofa: uma bola achatada com jeito de quadrado
  const almofada = (pai, x, y, z, w, h, d, m, { rx = 0, giro = 0, rz = 0, n = 3.4 } = {}) => {
    const geo = new SphereGeometry(1, 48, 32), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), c = p.getZ(i), v = Math.atan2(b, a), e = Math.hypot(a, b), r = 1 / (Math.abs(Math.cos(v)) ** n + Math.abs(Math.sin(v)) ** n) ** (1 / n); p.setXYZ(i, Math.cos(v) * r * e * w / 2, Math.sin(v) * r * e * h / 2, c * d / 2 * (.55 + .45 * (1 - e ** 6))); }
    geo.computeVertexNormals(); const g = grupo(pai, x, y, z, giro); g.rotation.x = rx; g.rotation.z = rz; por(g, geo, m); return g;
  };
  // Mapa de papel dobrado em sanfona
  const mapaDobrado = (pai, x, z, giro, map, { n = 6, w = 2.1, h = 8, alto = .5 } = {}) => {
    const g = grupo(pai, x, 0, z, giro), geo = new PlaneGeometry(n * w, h, n, 1), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, i % (n + 1) % 2 ? alto : 0); const folha = geo.toNonIndexed(); folha.computeVertexNormals(); const m = por(g, folha, mapa(map, .8, { side: DoubleSide }), 0, .07, 0); m.rotation.x = -Math.PI / 2; return g;
  };
  // Saco de salgadinho em pé, com as pontas serrilhadas
  const salgadinho = (pai, x, z, giro, map, { w = 5, h = 7.4, t = 1 } = {}) => {
    const g = grupo(pai, x, 0, z, giro, t), geo = new CylinderGeometry(1, 1, h, 40, 20, true), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const v = Math.atan2(p.getX(i), p.getZ(i)), y = p.getY(i) / h + .5, cheio = Math.sin(Math.min(1, Math.max(0, (y - .04) / .92)) * Math.PI) ** .55; p.setXYZ(i, Math.sin(v) * w / 2 * (1 - .06 * cheio), p.getY(i) + h / 2, Math.cos(v) * (.05 + 1.35 * cheio)); }
    geo.computeVertexNormals(); const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * 2 + (uv.getX(i) < .5 ? .5 : -1.5)); encostar(pai, w, 2.6, x, z, giro); const m = por(g, geo, mapa(map, .3, { side: DoubleSide, metalness: .25 })); m.rotation.x = -.1; return g;
  };
  // Cachorrinho que balança a cabeça, daqueles que iam atrás no carro
  const cachorrinho = (pai, x, y, z, giro, t = 1) => {
    const g = grupo(pai, x, y, z, giro, t), pelo = plastico("#a8652c", .8, .2), escuro = plastico("#5a2f14", .8, .2), claro = plastico("#e6c295", .8, .2), preto = liso("#17120f", .2), bola = (m, r, a, b, c, sx = 1, sy = 1, sz = 1) => { const e = por(g, new SphereGeometry(r, 28, 20), m, a, b, c); e.scale.set(sx, sy, sz); return e; };
    bola(pelo, 1.1, 0, .95, -.5, .9, .8, 1.5); bola(claro, .7, 0, .9, .5, .9, .9, .8); [[-.6, .8], [.6, .8]].forEach(([a, c]) => { tubo(g, .26, .7, pelo, a, 0, c, null, .24); bola(claro, .32, a, .16, c + .1, 1, .6, 1.2); }); bola(pelo, .3, .3, 1.3, -1.9, .7, 2, .7);
    tubo(g, .4, .24, plastico("#d3262e", .5), 0, 1.7, .5); bola(pelo, .86, 0, 2.5, .75, 1, .95, 1); bola(claro, .5, 0, 2.2, 1.45, .95, .75, .9); bola(preto, .17, 0, 2.42, 1.86); [-1, 1].forEach((l) => { bola(preto, .13, l * .36, 2.72, 1.44); const o = bola(escuro, .42, l * .86, 2.3, .62, .42, 1.5, .8); o.rotation.z = l * .22; });
    return g;
  };
  // Filhote de verdade, sentado e de língua para fora. Olha para a frente do grupo.
  const filhote = (pai, x, z, giro, t = 1) => {
    const g = grupo(pai, x, 0, z, giro, t), pelo = plastico("#b06a2a", .9, .35), escuro = plastico("#6d3b16", .9, .35), claro = plastico("#fbf0dc", .92, .3), preto = liso("#17120f", .14), bola = (m, r, a, b, c, sx = 1, sy = 1, sz = 1, gz = 0) => { const e = por(g, new SphereGeometry(r, 32, 24), m, a, b, c); e.scale.set(sx, sy, sz); e.rotation.z = gz; return e; };
    encostar(pai, 6.4 * t, 6 * t, x, z, giro); bola(pelo, 2.1, 0, 2.9, -.4, 1, 1.36, 1.05); bola(claro, 1.5, 0, 3.1, .72, .92, 1.4, .74); cabo(g, [[0, 1, -2.2], [.7, 1.4, -3.3], [1.5, 2.6, -3.7], [1.9, 3.9, -3.4]], .36, pelo); bola(claro, .42, 1.95, 4.1, -3.3);
    [-1, 1].forEach((l) => { bola(pelo, 1.36, l * 1.6, 1.3, -.2, .86, 1, 1.3); bola(claro, .64, l * 1.86, .42, 1.5, 1, .66, 1.6); tubo(g, .6, 3.3, claro, l * .78, 0, 1.24, null, .74, .1); bola(claro, .74, l * .8, .46, 1.8, 1, .66, 1.36); [-.24, 0, .24].forEach((d) => caixa(g, .04, .3, .05, plastico("#c9ae88", .9), l * .8 + d, .14, 2.74, null, .01)); });
    tubo(g, 1.3, .5, plastico("#d8302e", .5), 0, 4.86, .15, null, 1.24, .12); const m = tubo(g, .4, .1, metal("#f0c03c", .25), 0, 4.5, 1.5); m.rotation.x = Math.PI / 2 - .2; const topo = grupo(g, 0, 0, 0); bola(pelo, 2, 0, 7.05, .5, 1.08, .96, 1); bola(claro, 1.08, 0, 6.42, 2.1, 1.08, .8, .98); bola(claro, .9, 0, 7.5, 1.72, .46, 1.66, .8); bola(preto, .37, 0, 6.86, 3.02, 1.25, .85, .8);
    bola(plastico("#8a2f2c", .6), .56, 0, 5.86, 2.36, 1, .5, .9); bola(plastico("#ff8a94", .5), .44, 0, 5.62, 2.74, .86, .3, 1.2); [-1, 1].forEach((l) => { bola(preto, .36, l * .84, 7.4, 2.12); bola(liso("#ffffff", .1), .1, l * .84 - .1, 7.56, 2.44); bola(escuro, 1, l * 2.06, 6.5, .3, .36, 1.66, .98, l * .2); }); return topo && g;
  };
  // Cinto de segurança: a fita com o fecho cinza de botão vermelho
  const cinto = (pai, x, z, giro, comp = 14, cor = "#23242a") => {
    const g = grupo(pai, x, 0, z, giro), fita = plastico(cor, .8, .3), cinza = plastico("#5b5d66", .5); encostar(pai, comp, 1.8, x, z, giro); caixa(g, comp, .1, 1.6, fita, -comp / 2, .04, 0, null, .04); [-.52, .52].forEach((d) => caixa(g, comp, .02, .05, plastico("#4a4c56", .8), -comp / 2, .13, d));
    caixa(g, 1.5, .08, 1.5, metal("#c9ccd2", .3), .5, .1, 0, null, .03); caixa(g, 2.9, .72, 1.76, cinza, 2.2, .02, 0, null, .24); caixa(g, .9, .2, 1.2, plastico("#e0301e", .4), 3.1, .62, 0, null, .08); k.letreiro(g, "PRESS", .24, "#ffffff", 3.1, .83, 0, { peso: 800 }).rotation.z = Math.PI / 2; caixa(g, 3.4, .1, 1.2, fita, 5, .05, 0, null, .04); return g;
  };
  // Lanterna deitada e acesa. O facho aponta para a direita do grupo.
  const lanterna = (pai, x, z, giro, cor = "#d8302a") => {
    const g = grupo(pai, x, 0, z, giro), m = plastico(cor, .32, .03), preto = plastico("#1b1b20", .6, .2), eixo = grupo(g, 0, 1.02, 0); eixo.rotation.z = -Math.PI / 2 - .05; encostar(pai, 8.6, 2, x, z, giro);
    k.torno(eixo, [[0, -4], [.62, -4], [.74, -3.8], [.74, 1.2], [.84, 1.5], [1.3, 2.5], [1.36, 2.7], [1.36, 3.5], [1.24, 3.6], [1.16, 3.5], [1.1, 3.1], [0, 2.9]], m); [-3.2, -2.9, -2.6, .3, .6].forEach((y) => tubo(eixo, .79, .13, preto, 0, y, 0, null, .79, .04)); k.torno(eixo, [[1.38, 2.75], [1.44, 2.8], [1.44, 3.3], [1.38, 3.4]], metal("#c9ccd2", .25)); tubo(eixo, 1.12, .04, k.luz("#fff3cf", 2.6), 0, 3.42, 0); caixa(eixo, .34, .9, .5, preto, -.72, -1.4, 0, null, .12); return g;
  };
  // Revista aberta: as duas folhas sobem perto da dobra e descem até a beirada
  const revista = (pai, x, z, giro, map, { w = 11, h = 7.6 } = {}) => {
    const g = grupo(pai, x, 0, z, giro), geo = new PlaneGeometry(w, h, 48, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), u = Math.abs(a) / (w / 2); p.setXYZ(i, a, .1 + .5 * Math.sin(Math.min(1, u * 4) * Math.PI / 2) * (1 - u * u * .8), -p.getY(i)); }
    geo.computeVertexNormals(); por(g, geo, mapa(map, .55)); caixa(g, w + .1, .1, h + .06, liso("#efe6d2", .8), 0, .01, 0, null, .02); encostar(pai, w, h, x, z, giro); return g;
  };
  return { ...k, filhote, lanterna, revista, almofada, mapaDobrado, salgadinho, cachorrinho, cinto, dePe, arvoreDeNatal, presente, gorro, panetone, prancha, coco, oculos, taxi, futebol, bandeirinhas, pipa, botoes, trave, album, figurinhas, filtro, estrela, PlaneGeometry, SphereGeometry, laje, metal };
}
