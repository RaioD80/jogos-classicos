// Carros esportivos com desenho próprio. Servem no salão, em cima da mesa, no cartão e na faixa.
// A carroceria é uma folha só, moldada em volta do carro. Vidros, vincos e frestas são pintados nela.
import { BoxGeometry, CylinderGeometry, ExtrudeGeometry, Group, MeshStandardMaterial, PlaneGeometry, Shape, SphereGeometry, TorusGeometry } from "./lib/three.js";
import { textura } from "./pecas.js";

const TAU = Math.PI * 2, PAR = [-1, 1];
/** Valor em x de uma lista [x, valor] em ordem decrescente, com as quinas um pouco arredondadas. */
const linha = (p, x) => { const em = (q) => { const i = p.findIndex(([a]) => a < q); if (i < 0) return p.at(-1)[1]; if (!i) return p[0][1]; const [a, v] = p[i - 1], [b, w] = p[i]; return v + (w - v) * (a - q) / (a - b); }; return [-.09, -.045, 0, .045, .09].reduce((s, d) => s + em(x + d), 0) / 5; };
// Medidas em metros, do bico (2,2) até a traseira (-2,2)
const TOPO = [[2.2, .47], [1.95, .55], [1.5, .66], [1.05, .76], [.86, .81], [.08, 1.1], [-.3, 1.135], [-.72, 1.1], [-1.15, .99], [-1.7, .9], [-2.2, .87]];
const BEIRA = [[2.2, .44], [1.95, .54], [1.5, .68], [1.05, .76], [.86, .8], [.08, 1.06], [-.3, 1.09], [-.72, 1.06], [-1.15, .97], [-1.7, .9], [-2.2, .86]];
const MEIO = [[2.2, .58], [1.5, .66], [1.05, .71], [.86, .71], [.08, .55], [-.3, .55], [-.72, .54], [-1.15, .58], [-1.7, .7], [-2.2, .76]];
const CINTA = [[2.2, .42], [1.95, .55], [1.36, .745], [1, .76], [.86, .765], [0, .79], [-.7, .84], [-1.34, .915], [-1.8, .9], [-2.2, .84]];
const LARGO = [[2.2, .74], [2, .84], [1.4, .935], [.8, .9], [0, .885], [-.5, .9], [-.85, .96], [-1.4, 1], [-1.9, .975], [-2.2, .9]];
const VINCO = [[2.2, .36], [1.4, .5], [.5, .48], [-.6, .5], [-1.4, .58], [-2.2, .56]];
const EIXOS = [[1.36, .315, .365], [-1.34, .335, .385]]; // x, raio da roda, raio do arco
const SECAO = [4, 5, 7, 8], N = 24;

/** A folha da carroceria. Linhas da textura: de uma soleira até a outra, passando pelo teto. */
function carroceria() {
  const xs = []; for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; xs.push([2.08 + .12 * Math.sin(a) ** .4, Math.cos(a) ** .4, .32]); } xs.reverse(); for (let x = 2.04; x > -2.04; x -= .04) xs.push([x, 1]); for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; xs.push([-2.06 - .14 * Math.sin(a) ** .4, Math.cos(a) ** .4, .58]); }
  const geo = new PlaneGeometry(1, 1, xs.length - 1, N * 2), p = geo.attributes.position, uv = geo.attributes.uv, C = xs.length;
  xs.forEach(([x, s, yc], i) => {
    const w = linha(LARGO, x), b = linha(CINTA, x), g = linha(MEIO, x); let y0 = .17 + .03 * (x < -1.8), lado = w - .03; EIXOS.forEach(([a, r, R]) => { const d = Math.abs(x - a); if (d < R) { y0 = Math.max(y0, r + Math.sqrt(R * R - d * d)); lado = w + .012; } });
    const quinas = [[y0, lado], [Math.max(linha(VINCO, x), y0 + (b - y0) * .4), w], [b, w - .045], [linha(BEIRA, x), g], [linha(TOPO, x), 0]], meia = []; SECAO.forEach((n, k) => { for (let j = 0; j < n; j++) { const u = j / n, [A, B] = [quinas[k], quinas[k + 1]]; meia.push([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]); } }); meia.push(quinas[4]);
    const liso = meia.map((q, j) => (j < 1 || j >= N ? q : [0, 1].map((e) => (meia[Math.max(0, j - 1)][e] + 2 * q[e] + meia[Math.min(N, j + 1)][e]) / 4)));
    for (let j = 0; j <= N * 2; j++) { const q = liso[j <= N ? j : N * 2 - j], k = j * C + i; p.setXYZ(k, x, yc === undefined ? q[0] : yc + (q[0] - yc) * s, (j <= N ? 1 : -1) * q[1] * s); uv.setXY(k, (2.2 - x) / 4.4, 1 - j / (N * 2)); }
  });
  geo.computeVertexNormals(); return geo;
}

/** A pintura: cada lado é desenhado uma vez, espelhado. Aqui x é em metros e a altura é em linhas da folha. */
const pintura = (cor, escura, faixa, pontas) => textura(2048, 1152, (g, W, H) => {
  const X = (x) => (2.2 - x) / 4.4 * W, Y = (j) => j / (N * 2) * H, poli = (c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, j], i) => g[i ? "lineTo" : "moveTo"](X(x), Y(j))); g.closePath(); g.fill(); }, traco = (c, e, pts) => { g.strokeStyle = c; g.lineWidth = e; g.lineJoin = g.lineCap = "round"; g.beginPath(); pts.forEach(([x, j], i) => g[i ? "lineTo" : "moveTo"](X(x), Y(j))); g.stroke(); };
  g.fillStyle = cor; g.fillRect(0, 0, W, H); const vidro = "#0b1119", risco = "rgba(12,4,6,.72)", brilho = "rgba(255,255,255,.26)";
  [0, 1].forEach((v) => {
    g.save(); if (v) { g.translate(0, H); g.scale(1, -1); }
    if (pontas) { poli(pontas, [[2.2, 0], [.84, 0], [.84, 24], [2.2, 24]]); poli(pontas, [[-1, 0], [-2.2, 0], [-2.2, 24], [-1.12, 24]]); poli("#e8b83a", Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? .42 : 1, a = i * Math.PI / 5; return [.3 + Math.sin(a) * r * .2, 3.2 + Math.cos(a) * r * 1.5]; })); }
    // Soleira preta, vinco e a entrada de ar atrás da porta
    poli("#15151a", [[2.2, 0], [-2.2, 0], [-2.2, .9], [2.2, .9]]); traco("rgba(0,0,0,.3)", 7, [[2.1, 4.35], [-2.1, 4.35]]); traco(brilho, 4, [[2.1, 4.75], [-2.1, 4.75]]);
    poli(escura, [[-.34, 4.9], [-.42, 8.5], [-.9, 8.1], [-.94, 5.6]]); poli("#08080b", [[-.44, 5.3], [-.5, 8.1], [-.88, 7.7], [-.92, 5.9]]); poli(cor, [[-.34, 6.5], [-.35, 7], [-.9, 7.05], [-.9, 6.7]]); poli("#08080b", [[-.5, 1.3], [-.62, 3.2], [-.94, 3.4], [-.94, 1.3]]);
    // Porta e maçaneta
    traco(risco, 5, [[.8, 9], [.84, 5], [.72, 1.2], [-.2, 1.2], [-.1, 6], [-.34, 9]]); poli("#101014", [[-.02, 6.9], [-.2, 6.9], [-.2, 7.5], [-.02, 7.5]]); poli("#ff9a2e", [[1.86, 5.2], [1.68, 5.2], [1.68, 5.9], [1.86, 5.9]]);
    // Vidro do lado, com a coluna no meio
    poli(vidro, [[.74, 9.6], [.12, 15.2], [-.66, 15.2], [-.98, 9.9]]); poli("rgba(150,190,220,.2)", [[.5, 9.9], [.06, 14.6], [-.12, 14.6], [.3, 9.9]]); poli(cor, [[-.34, 9], [-.44, 16], [-.52, 16], [-.46, 9]]); traco("#08080b", 7, [[.74, 9.6], [.12, 15.2], [-.66, 15.2], [-.98, 9.9], [.74, 9.6]]);
    // Capô: farol escamoteável, saída de ar e a fresta da tampa
    traco(risco, 5, [[1.92, 11], [1.56, 11], [1.56, 16.6], [1.9, 16.6], [1.92, 11]]); traco(risco, 5, [[1.94, 18], [1.5, 17.4], [.92, 17]]); poli("#0c0c10", [[1.36, 18.6], [1.06, 18.4], [1.06, 22], [1.34, 22]]); for (let i = 0; i < 3; i++) traco(escura, 7, [[1.28 - i * .08, 18.6], [1.28 - i * .08, 21.9]]);
    // Para-brisa, teto e as lâminas do vidro de trás
    poli(vidro, [[.82, 16.6], [.82, 24], [.1, 24], [.12, 16.9]]); poli("rgba(150,190,220,.2)", [[.72, 19], [.72, 21.6], [.14, 23.4], [.14, 20.6]]); traco("#08080b", 7, [[.82, 24], [.82, 16.6], [.12, 16.9], [.1, 24]]); traco(risco, 4, [[.06, 17.4], [-.6, 17.4]]); poli("#0c0c10", [[-.66, 17.2], [-.66, 24], [-1.5, 24], [-1.5, 17.8]]); for (let i = 0; i < 6; i++) poli(i % 2 ? escura : cor, [[-.74 - i * .13, 17.5], [-.74 - i * .13, 24], [-.8 - i * .13, 24], [-.8 - i * .13, 17.5]]);
    traco(risco, 5, [[-1.58, 24], [-1.58, 17.4], [-2.1, 17]]); if (faixa) { poli(faixa, [[2.2, 21.4], [.86, 21.4], [.86, 23.3], [2.2, 23.3]]); poli(faixa, [[.06, 21.4], [-.64, 21.4], [-.64, 23.3], [.06, 23.3]]); }
    g.restore();
  });
});

/** Uma roda de cinco raios, deitada no eixo z, com a face para fora. */
function roda(k, g, x, r, z, l, aro) {
  const q = new Group(); q.position.set(x, r, z * l); if (l < 0) q.rotation.y = Math.PI; g.add(q); const por = (geo, m, ...p) => k.por(q, geo, m, ...p), gira = (geo) => geo.rotateX(Math.PI / 2), pneu = k.plastico("#131316", .72, .1), escuro = k.plastico("#1d1e24", .5, .05);
  por(new TorusGeometry(r - .075, .075, 14, 44), pneu, 0, 0, -.045); por(new TorusGeometry(r - .075, .075, 14, 44), pneu, 0, 0, -.185); por(gira(new CylinderGeometry(r - .002, r - .002, .15, 44, 1, true)), pneu, 0, 0, -.115); por(gira(new CylinderGeometry(r * .72, r * .72, .1, 40)), escuro, 0, 0, -.1); por(gira(new CylinderGeometry(r * .5, r * .5, .02, 36)), k.metal("#8d9098", .3), 0, 0, -.045); por(new TorusGeometry(r * .71, .018, 10, 44), aro, 0, 0, .012);
  const s = new Shape(), n = 5, R = r * .71, f = r * .2; for (let i = 0; i < n; i++) { const a = i / n * TAU, v = a + TAU / n / 2, t = (u, d) => [Math.cos(u) * d, Math.sin(u) * d]; s[i ? "lineTo" : "moveTo"](...t(a - .17, R)); s.lineTo(...t(a + .17, R)); s.lineTo(...t(a + .42, f * 1.25)); s.lineTo(...t(v, f)); s.lineTo(...t(v + TAU / n / 2 - .42, f * 1.25)); } s.closePath(); por(new ExtrudeGeometry(s, { depth: .03, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 2, curveSegments: 8 }), aro, 0, 0, -.02);
  por(gira(new CylinderGeometry(r * .1, r * .12, .03, 20)), escuro, 0, 0, .02); k.repetir(q, gira(new CylinderGeometry(.011, .011, .02, 8)), k.metal("#c9cdd3", .25), Array.from({ length: 5 }, (_, i) => [Math.cos(i / 5 * TAU) * r * .19, Math.sin(i / 5 * TAU) * r * .19, .016]));
}

/** Carro esportivo olhando para +x, com 10 de comprimento, 4,5 de largura e 3 de altura. escama: faróis levantados. */
export function esporte(k, pai, { cor = "#c81f26", escura = "#7a0f18", faixa = null, rodas = "#d6d9de", asa = true, farois = 0, brilho = .2, placa = "VELOZ", pontas = null } = {}) {
  const g = new Group(); g.scale.setScalar(10 / 4.4); pai.add(g); const por = (geo, m, x = 0, y = 0, z = 0) => k.por(g, geo, m, x, y, z), caixa = (w, h, d, m, x, y, z) => por(new BoxGeometry(w, h, d), m, x, y, z), tinta = k.plastico(cor, brilho, .01), preto = k.plastico("#15151a", .5, .05), vao = k.plastico("#08080b", .9), aro = k.metal(rodas, .22), luz = (c, e) => new MeshStandardMaterial({ color: c, roughness: .25, emissive: c, emissiveIntensity: e });
  por(carroceria(), k.estampa(pintura(cor, escura, faixa, pontas), brilho)); caixa(4.1, .1, 1.62, vao, 0, .18, 0); EIXOS.forEach(([x, , R], i) => caixa(R * 2.1, i ? .56 : .4, 1.24, vao, x, i ? .44 : .36, 0));
  EIXOS.forEach(([x, r], i) => PAR.forEach((l) => roda(k, g, x, r, i ? .968 : .9, l, aro)));
  // Frente: lâmina, grade, faróis de neblina e placa
  const lamina = caixa(.3, .035, 1.6, preto, 2.06, .15, 0); lamina.rotation.z = -.04; caixa(.05, .12, .94, vao, 2.19, .27, 0); PAR.forEach((l) => { caixa(.05, .085, .2, luz("#fff0c8", farois ? 1.2 : .5), 2.175, .27, l * .58); caixa(.05, .05, .2, luz("#ff8a1e", .5), 2.18, .37, l * .6); });
  if (farois) PAR.forEach((l) => { const f = new Group(); f.position.set(1.74, .69, l * .66); f.rotation.z = -.05; g.add(f); k.por(f, new BoxGeometry(.3, .15, .3), tinta, 0, .02, 0); k.por(f, new BoxGeometry(.03, .11, .25), luz("#fff6d8", farois), .15, .02, 0); });
  // Traseira: faixa escura com quatro lanternas redondas, placa, escapes e difusor
  caixa(.05, .22, 1.5, vao, -2.185, .68, 0); PAR.forEach((l) => [.36, .58].forEach((z) => { const q = por(new CylinderGeometry(.078, .078, .05, 26), luz("#e01c24", .75), -2.21, .68, l * z); q.rotation.z = Math.PI / 2; const m = por(new TorusGeometry(.08, .01, 8, 26), aro, -2.235, .68, l * z); m.rotation.y = Math.PI / 2; })); caixa(.05, .2, 1.3, preto, -2.17, .36, 0); PAR.forEach((l) => [.16, .3].forEach((z) => { const q = por(new CylinderGeometry(.045, .045, .2, 20, 1, true), k.metal("#aeb3bb", .25), -2.24, .32, l * z); q.rotation.z = Math.PI / 2; const d = por(new CylinderGeometry(.037, .037, .15, 18), vao, -2.24, .32, l * z); d.rotation.z = Math.PI / 2; })); for (let i = -3; i <= 3; i++) caixa(.2, .1, .015, preto, -2.1, .2, i * .2);
  [[2.215, .47, 0], [-2.215, .52, 0]].forEach(([x, , z], i) => { const m = k.plastico("#f4f1e6", .5), q = caixa(.012, .1, .42, m, x, i ? .53 : .2, z); void q; if (k.letreiro && placa) { const n = k.letreiro(g, placa, .07, "#1d2440", x + (i ? -.01 : .01), i ? .53 : .2, z, { de: "frente", peso: 900, espaco: 1 }); n.rotation.y = i ? -Math.PI / 2 : Math.PI / 2; n.castShadow = false; } });
  // Espelhos e aerofólio
  PAR.forEach((l) => { const e = por(new SphereGeometry(.085, 18, 12), tinta, .58, .89, l * .94); e.scale.set(.75, .72, 1.15); const h = caixa(.05, .03, .16, preto, .6, .85, l * .84); h.rotation.x = l * .3; const v = caixa(.01, .07, .13, k.metal("#cfd6de", .08), .517, .893, l * .945); v.rotation.y = l * .1; });
  if (asa) { const a = new Shape(); a.moveTo(0, 0); a.bezierCurveTo(-.1, -.004, -.2, .004, -.34, .012); a.bezierCurveTo(-.12, .05, -.02, .05, 0, 0); const q = por(new ExtrudeGeometry(a, { depth: 1.78, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 2, curveSegments: 10 }), tinta, -1.86, 1.13, -.89); q.rotation.z = -.09; PAR.forEach((l) => { const p = caixa(.24, .27, .045, tinta, -1.98, 1, l * .6); p.rotation.z = .22; const t = caixa(.38, .16, .028, tinta, -2.02, 1.13, l * .9); t.rotation.z = -.07; }); }
  k.encostar?.(pai, 10.4, 4.9, 0, 0); return g;
}
