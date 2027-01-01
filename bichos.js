// Bichos macios, feitos de tubos que engordam e afinam. Servem de brinquedo nos quartos e de personagem nos cartões.
import { CatmullRomCurve3, CylinderGeometry, SphereGeometry, TubeGeometry, Vector3 } from "./lib/three.js";

/** Corpo macio ao longo de um caminho. pontos: [x, y, z, raio]. largo: quanto ele alarga (ou aperta) para os lados. */
export function lombo(pontos, { n = 44, lados = 18, largo = 1 } = {}) {
  const eixo = new CatmullRomCurve3(pontos.map(([x, y, z]) => new Vector3(x, y, z)), false, "centripetal"), grosso = new CatmullRomCurve3(pontos.map((p, i) => new Vector3(i, p[3], 0)), false, "centripetal"), geo = new TubeGeometry(eixo, n, 1, lados), p = geo.attributes.position, c = new Vector3(), v = new Vector3();
  for (let i = 0; i <= n; i++) {
    const u = i / n, r = Math.max(.004, grosso.getPoint(eixo.getUtoTmapping(u), v).y); eixo.getPointAt(u, c);
    for (let j = 0; j <= lados; j++) { const q = i * (lados + 1) + j; p.setXYZ(q, c.x + (p.getX(q) - c.x) * r, c.y + (p.getY(q) - c.y) * r, c.z + (p.getZ(q) - c.z) * r * largo); }
  }
  geo.computeVertexNormals(); const m = geo.attributes.normal; // a emenda do tubo some quando os dois lados dela têm a mesma luz
  for (let i = 0; i <= n; i++) { const a = i * (lados + 1), b = a + lados; v.set(m.getX(a) + m.getX(b), m.getY(a) + m.getY(b), m.getZ(a) + m.getZ(b)).normalize(); m.setXYZ(a, v.x, v.y, v.z); m.setXYZ(b, v.x, v.y, v.z); }
  return geo;
}
const FINO = { n: 16, lados: 12 }, cone = (r, h) => new CylinderGeometry(.006, r, h, 12), bola = (r) => new SphereGeometry(r, 18, 13), PAR = [-1, 1];
/** Risco da pele por cima das costas. a: para onde as costas apontam (0 = para cima). */
const risco = (x, y, r, a, g = .11) => lombo([-1.15, -.6, 0, .6, 1.15].map((f, i) => [x - Math.sin(a) * Math.cos(f) * r, y + Math.cos(a) * Math.cos(f) * r, Math.sin(f) * r * .87, [.02, g, g * 1.3, g, .02][i]]), { n: 14, lados: 8 });
const olho = (k, g, x, y, z, r, l, peca) => { k.por(g, bola(r), k.liso("#fffdf4", .2), x, y, z * l, peca); k.por(g, bola(r * .62), k.liso("#17120f", .12), x + r * .34, y + r * .06, z * l + r * .58 * l, peca); k.por(g, bola(r * .2), k.liso("#ffffff", .1), x + r * .62, y + r * .44, z * l + r * .98 * l, peca); };

/** Tiranossauro de pé, olhando para +x. Uns 6 de altura. */
export function tiranossauro(k, g, { pele = "#58b04a", escuro = "#2c7a3a", barriga = "#f2e4a4", lingua = "#d8455a", brilho = .42 } = {}) {
  const m = k.plastico(pele, brilho, .05), e = k.plastico(escuro, brilho, .05), b = k.plastico(barriga, brilho + .06, .05), marfim = k.plastico("#fff6dc", .36), por = (geo, mat) => k.por(g, geo, mat, 0, 0, 0);
  por(lombo([[-4.4, 2.75, 0, .03], [-3.3, 2.3, 0, .26], [-2.1, 2.25, 0, .54], [-.9, 2.5, 0, .9], [.2, 3, 0, 1.1], [1, 3.75, 0, .92], [1.45, 4.55, 0, .68], [1.75, 5.15, 0, .6], [1.95, 5.5, 0, .3]], { n: 60, lados: 24, largo: .88 }), m);
  por(lombo([[-1.2, 2, 0, .1], [-.2, 2.2, 0, .74], [.72, 2.85, 0, .96], [1.42, 3.7, 0, .78], [1.78, 4.5, 0, .52], [1.95, 4.95, 0, .2]], { largo: .8 }), b);
  por(lombo([[1.3, 5.4, 0, .1], [1.75, 5.6, 0, .66], [2.5, 5.68, 0, .7], [3.3, 5.46, 0, .52], [3.95, 5.3, 0, .4], [4.28, 5.2, 0, .05]], { lados: 22, largo: .92 }), m); por(lombo([[1.5, 5.1, 0, .2], [2.1, 4.8, 0, .44], [2.9, 4.55, 0, .35], [3.5, 4.44, 0, .27], [3.78, 4.45, 0, .04]], { ...FINO, largo: 1.16 }), m); por(lombo([[2, 5, 0, .1], [2.7, 4.86, 0, .25], [3.3, 4.74, 0, .2], [3.55, 4.74, 0, .03]], { ...FINO, largo: 1.25 }), k.liso(lingua, .3));
  k.repetir(g, cone(.085, .26), marfim, PAR.flatMap((l) => [0, 1, 2, 3, 4].map((i) => [2.55 + i * .33, 5.06 - i * .035, l * (.52 - i * .065), 0, Math.PI]))); k.repetir(g, cone(.075, .2), marfim, PAR.flatMap((l) => [0, 1, 2, 3].map((i) => [2.45 + i * .33, 4.96 - i * .07, l * (.42 - i * .055)])));
  PAR.forEach((l) => {
    olho(k, g, 2.28, 6.06, .46, .25, l); por(lombo([[1.9, 6.3, .5 * l, .03], [2.25, 6.4, .52 * l, .13], [2.66, 6.22, .5 * l, .03]], FINO), e); k.por(g, bola(.06), k.liso("#1d2a18", .5), 4.05, 5.52, .2 * l);
    por(lombo([[.05, 3, .55 * l, .5], [.32, 2.25, .84 * l, .74], [.3, 1.4, .92 * l, .44], [-.22, .88, .94 * l, .27], [-.05, .36, .94 * l, .25], [.1, .12, .94 * l, .12]], { ...FINO, n: 22 }), m); por(lombo([[-.3, .18, .94 * l, .1], [.2, .24, .94 * l, .27], [.78, .17, .94 * l, .18], [.98, .13, .94 * l, .04]], { ...FINO, largo: 1.5 }), m); k.repetir(g, cone(.08, .3), marfim, [-.22, 0, .22].map((d) => [1.02, .11, .94 * l + d, 0, 0, -Math.PI / 2 - .2]));
    por(lombo([[1.3, 3.75, .58 * l, .2], [1.72, 3.42, .84 * l, .18], [2.05, 3.3, .86 * l, .12], [2.24, 3.46, .8 * l, .03]], FINO), m);
  });
  [[-3.2, 2.32, .28, 0, .07], [-2.6, 2.27, .42, .02, .09], [-2, 2.3, .58, .1], [-1.35, 2.42, .76, .2], [-.7, 2.6, .94, .34], [-.02, 2.95, 1.07, .55], [.55, 3.4, 1.04, .78], [.98, 3.95, .86, .98], [1.28, 4.5, .68, 1.1, .09]].forEach((q) => por(risco(...q), e)); k.encostar?.(g, 4.4, 2.6, .2, 0);
}
/** Triceratope, olhando para +x. Uns 3,6 de altura. */
export function triceratope(k, g, { pele = "#4a90d0", escuro = "#2a5f9a", barriga = "#cfe4f2", gola = "#f2b43a", brilho = .42 } = {}) {
  const m = k.plastico(pele, brilho, .05), e = k.plastico(escuro, brilho, .05), a = k.plastico(gola, brilho, .05), marfim = k.plastico("#fff6dc", .36), por = (geo, mat, ...p) => k.por(g, geo, mat, ...(p.length ? p : [0, 0, 0]));
  por(lombo([[-3.7, 1.05, 0, .03], [-2.7, 1.4, 0, .36], [-1.5, 1.95, 0, .94], [-.1, 2.1, 0, 1.24], [1.1, 1.95, 0, 1], [1.9, 1.9, 0, .6]], { n: 50, lados: 24, largo: .96 }), m); por(lombo([[-2, 1.35, 0, .1], [-1, 1.42, 0, .8], [.1, 1.42, 0, 1], [1.1, 1.5, 0, .76], [1.6, 1.6, 0, .1]], { largo: .92 }), k.plastico(barriga, brilho + .06, .05));
  const folho = k.por(g, new CylinderGeometry(1.62, 1.5, .2, 40), a, 1.62, 2.55, 0); folho.rotation.z = -1.15; folho.scale.set(1, 1, 1.06); const dentro = k.por(g, new CylinderGeometry(1.26, 1.26, .22, 36), m, 1.66, 2.57, 0); dentro.rotation.z = -1.15; for (let i = 0; i < 11; i++) { const u = -1.9 + i * .38; por(bola(.2), a, 1.62 - Math.cos(u) * 1.62 * Math.cos(1.15), 2.55 + Math.cos(u) * 1.62 * Math.sin(1.15), Math.sin(u) * 1.7); }
  por(lombo([[1.3, 2.1, 0, .3], [1.95, 2, 0, .8], [2.7, 1.65, 0, .72], [3.35, 1.3, 0, .42], [3.62, 1.16, 0, .2]], { lados: 20, largo: .94 }), m); por(lombo([[3.2, 1.34, 0, .32], [3.6, 1.16, 0, .25], [3.88, .9, 0, .03]], FINO), marfim);
  PAR.forEach((l) => { por(lombo([[2.2, 2.45, .42 * l, .2], [2.75, 3, .5 * l, .15], [3.5, 3.45, .5 * l, .02]], FINO), marfim); olho(k, g, 2.72, 1.98, .56, .18, l); [[-1.35, .46, .68], [1, .42, .66]].forEach(([x, r, z]) => { por(lombo([[x, 1.7, z * l, r], [x + .04, .9, z * l * 1.12, r * .84], [x + .06, .25, z * l * 1.14, r * .86], [x + .06, .02, z * l * 1.14, r * .5]], FINO), m); k.repetir(g, bola(.11), marfim, [-.24, 0, .24].map((d) => [x + .06 + r * .8, .1, z * l * 1.14 + d * .8])); }); });
  por(lombo([[3.05, 1.72, 0, .17], [3.25, 2.15, 0, .02]], FINO), marfim); [[-2.5, 1.5, .48, .3, .08], [-1.9, 1.76, .76, .3], [-1.2, 2, 1.04, .18], [-.4, 2.1, 1.22, .04], [.4, 2.08, 1.2, -.08]].forEach((q) => por(risco(...q), e)); k.encostar?.(g, 5, 2.8, 0, 0);
}
/** Pescoçudo, olhando para +x. Uns 7 de altura. */
export function pescocudo(k, g, { pele = "#e88a3a", escuro = "#b85a1e", barriga = "#f8dca8", brilho = .42 } = {}) {
  const m = k.plastico(pele, brilho, .05), e = k.plastico(escuro, brilho, .05), por = (geo, mat) => k.por(g, geo, mat, 0, 0, 0);
  por(lombo([[-5, .7, 0, .03], [-3.7, .8, 0, .26], [-2.3, 1.5, 0, .66], [-.9, 2.15, 0, 1.18], [.4, 2.35, 0, 1.2], [1.5, 2.9, 0, .74], [2.1, 4, 0, .46], [2.35, 5.2, 0, .37], [2.6, 6.2, 0, .36], [2.9, 6.6, 0, .2]], { n: 76, lados: 24, largo: .95 }), m); por(lombo([[-1.8, 1.25, 0, .08], [-.7, 1.55, 0, .88], [.5, 1.75, 0, .98], [1.5, 2.35, 0, .66], [1.9, 2.9, 0, .1]], { largo: .9 }), k.plastico(barriga, brilho + .06, .05));
  por(lombo([[2.3, 6.5, 0, .1], [2.7, 6.68, 0, .46], [3.2, 6.58, 0, .42], [3.75, 6.36, 0, .33], [4.02, 6.26, 0, .05]], { lados: 20 }), m); por(lombo([[3.2, 6.22, .3, .02], [3.66, 6.14, .2, .035], [3.96, 6.17, 0, .035], [3.66, 6.14, -.2, .035], [3.2, 6.22, -.3, .02]], { n: 24, lados: 8 }), e);
  PAR.forEach((l) => { olho(k, g, 2.95, 6.9, .33, .17, l); [[-.95, .48, .66], [.85, .44, .62]].forEach(([x, r, z]) => { por(lombo([[x, 1.9, z * l, r], [x + .04, 1, z * l * 1.14, r * .84], [x + .05, .25, z * l * 1.16, r * .88], [x + .05, .02, z * l * 1.16, r * .5]], FINO), m); k.repetir(g, bola(.12), k.plastico("#fff6dc", .36), [-.24, 0, .24].map((d) => [x + .05 + r * .82, .11, z * l * 1.16 + d * .84])); }); });
  [[-3.1, 1.08, .42, .44, .08], [-2.2, 1.55, .7, .4], [-1.4, 1.95, 1, .28], [-.5, 2.2, 1.19, .1], [.4, 2.35, 1.19, -.14], [1.2, 2.72, .88, -.5 + .1], [1.86, 3.5, .56, .95 - .1, .08], [2.2, 4.5, .41, 1.28, .07], [2.42, 5.5, .36, 1.3, .06]].forEach((q) => por(risco(...q), e)); k.encostar?.(g, 5.4, 2.8, 0, 0);
}
