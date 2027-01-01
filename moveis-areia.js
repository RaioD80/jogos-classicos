// Coisas de um tanque de areia: soldadinhos de plástico, castelo, balde, pneus pintados e chinelos. areia(k) junta estas às do moveis-novos.js.
import { lombo } from "./bichos.js";
import { redondo, curvas } from "./pecas.js";
import { BoxGeometry, CylinderGeometry, Object3D, SphereGeometry, TorusGeometry, Vector3, mergeGeometries } from "./lib/three.js";

const eixo = new Object3D(), TAU = Math.PI * 2;
/** Leva a geometria para o lugar: posição, giro e tamanho. */
const leva = (geo, x, y, z, giro = [0, 0, 0], t = [1, 1, 1]) => { eixo.position.set(x, y, z); eixo.rotation.set(...giro); eixo.scale.set(...t); eixo.updateMatrix(); return geo.applyMatrix4(eixo.matrix); };
/** Um osso de a até b, com as pontas redondas. */
const osso = (a, b, r, r2 = r) => { const p = new Vector3(...a), q = new Vector3(...b), g = new CylinderGeometry(r2, r, p.distanceTo(q), 10).rotateX(Math.PI / 2); eixo.scale.set(1, 1, 1); eixo.position.copy(p).add(q).multiplyScalar(.5); eixo.lookAt(q); eixo.updateMatrix(); return [g.applyMatrix4(eixo.matrix), leva(new SphereGeometry(r, 10, 8), ...a), leva(new SphereGeometry(r2, 10, 8), ...b)]; };

// Cada pose: quadril, peito, cabeça, [joelho, pé] das pernas, [cotovelo, mão] dos braços e a arma. Todos olham para +x.
const POSES = {
  mira: { q: [-.05, 1.12, 0], p: [.02, 1.7, 0], c: [.12, 2.1, 0], pernas: [[[.26, .7, .18], [.38, .2, .22]], [[-.2, .66, -.18], [-.5, .2, -.2]]], bracos: [[[.36, 1.48, .28], [.74, 1.76, .04]], [[-.06, 1.44, -.4], [.3, 1.7, -.08]]], arma: [[-.14, 1.7, -.05], [1.4, 1.86, 0]] },
  joelho: { q: [-.1, .74, 0], p: [.04, 1.32, 0], c: [.14, 1.72, 0], pernas: [[[.44, .78, .16], [.42, .2, .18]], [[-.02, .24, -.18], [-.62, .22, -.18]]], bracos: [[[.44, 1.06, .22], [.78, 1.4, .04]], [[-.06, 1.06, -.38], [.32, 1.33, -.08]]], arma: [[-.12, 1.32, -.05], [1.42, 1.5, 0]] },
  granada: { q: [0, 1.12, 0], p: [-.12, 1.7, 0], c: [-.06, 2.1, 0], pernas: [[[.34, .74, .16], [.56, .2, .2]], [[-.28, .66, -.16], [-.56, .2, -.2]]], bracos: [[[.28, 1.74, .32], [.72, 1.94, .28]], [[-.54, 1.86, -.36], [-.66, 2.36, -.32]]], bomba: [-.68, 2.52, -.32], arma: [[-.46, 1, .06], [-.36, 2.12, .2]] },
  chefe: { q: [0, 1.14, 0], p: [0, 1.74, 0], c: [.06, 2.14, 0], pernas: [[[.06, .68, .18], [.08, .2, .24]], [[.02, .68, -.18], [-.04, .2, -.24]]], bracos: [[[.38, 1.66, .28], [.94, 1.9, .24]], [[.14, 1.6, -.42], [.3, 2.04, -.14]]], lunetas: [.36, 2.12, 0] },
  deitado: { q: [-.5, .34, 0], p: [.1, .46, 0], c: [.4, .76, 0], pernas: [[[-1, .26, .22], [-1.5, .2, .34]], [[-1, .26, -.22], [-1.5, .2, -.34]]], bracos: [[[.46, .28, .3], [.8, .56, .04]], [[.3, .26, -.36], [.48, .5, -.08]]], arma: [[.12, .56, -.05], [1.56, .68, 0]], base: [1.66, .6, -.1] },
  rendido: { q: [0, 1.08, 0], p: [-.04, 1.66, 0], c: [-.02, 2.06, 0], pernas: [[[.16, .64, .08], [.02, .2, .24]], [[.16, .64, -.08], [.02, .2, -.24]]], bracos: [[[.02, 1.94, .46], [.02, 2.44, .42]], [[.02, 1.94, -.46], [.02, 2.44, -.42]]] },
  corre: { q: [0, 1.16, 0], p: [.22, 1.72, 0], c: [.38, 2.1, 0], pernas: [[[.44, .86, .14], [.34, .2, .16]], [[-.26, .76, -.14], [-.74, .6, -.16]]], bracos: [[[.5, 1.34, .28], [.84, 1.5, .06]], [[-.04, 1.4, -.42], [.36, 1.36, -.14]]], arma: [[0, 1.3, -.1], [1.36, 1.64, .1]] },
};
const feitos = {};
/** A forma inteira do soldadinho numa peça só, como sai do molde. */
export const soldadinho = (pose) => feitos[pose] ??= (() => {
  const { q, p, c, pernas, bracos, arma, bomba, lunetas, base = [.86, .58, 0] } = POSES[pose], g = [leva(new CylinderGeometry(.95, 1.03, .11, 30), base[2], .055, 0, [0, 0, 0], [base[0], 1, base[1]])], deita = pose === "deitado";
  pernas.forEach(([j, f], i) => { const l = i ? -1 : 1, h = [q[0], q[1], q[2] + .13 * l]; g.push(...osso(h, j, .17, .145), ...osso(j, f, .145, .11), leva(new SphereGeometry(.13, 12, 8), f[0] + (deita ? -.06 : .07), f[1] - .02, f[2], [0, 0, 0], [1.5, .8, 1])); });
  g.push(...osso(q, p, .26, .29), ...osso(p, c, .12), leva(new SphereGeometry(.2, 14, 12), ...c), leva(new SphereGeometry(.29, 18, 9, 0, TAU, 0, Math.PI * .5), c[0] - .01, c[1] + .05, 0, [0, 0, -.06], [1.08, .92, 1]), leva(new CylinderGeometry(.33, .36, .06, 20), c[0] + .01, c[1] + .06, 0, [0, 0, -.06], [1.08, 1, 1]));
  const a = Math.atan2(p[1] - q[1], p[0] - q[0]) - Math.PI / 2, [mx, my] = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; g.push(leva(new CylinderGeometry(.285, .285, .09, 16), q[0], q[1] + (deita ? .02 : .06), 0, [0, 0, a]), leva(new BoxGeometry(.26, .46, .42), mx - Math.cos(a) * .32, my - Math.sin(a) * .32 + .08, 0, [0, 0, a]), leva(new CylinderGeometry(.1, .1, .5, 10), mx - Math.cos(a) * .34 - Math.sin(a) * .3, my - Math.sin(a) * .34 + Math.cos(a) * .3 + .1, 0, [Math.PI / 2, 0, 0]));
  bracos.forEach(([j, m], i) => { const l = i ? -1 : 1; g.push(...osso([p[0], p[1] + .04, .26 * l], j, .125, .105), ...osso(j, m, .105, .08), leva(new SphereGeometry(.1, 10, 8), ...m)); });
  if (arma) { const [u, v] = arma, d = (f, y = 0) => u.map((n, i) => n + (v[i] - n) * f + (i === 1 ? y : 0)); g.push(...osso(d(.3), v, .035), ...osso(d(0, -.05), d(.24), .07, .05), ...osso(d(.22), d(.62), .062), ...osso(d(.42), d(.44, -.24), .04)); } if (bomba) g.push(leva(new SphereGeometry(.13, 12, 10), ...bomba, [0, 0, 0], [1, 1.25, 1])); if (lunetas) [-.075, .075].forEach((z) => g.push(...osso([lunetas[0] - .1, lunetas[1], z], [lunetas[0] + .14, lunetas[1], z], .06, .08)));
  return mergeGeometries(g);
})();

export function areia(k) {
  const { grupo, tubo, laje, por, torno, repetir, caixa, cabo, plastico, liso } = k;
  /** Tropa: [pose, x, y, z, giro, tamanho]. Cada pose vira um desenho só, repetido. */
  const tropa = (pai, cor, lista) => [...new Set(lista.map((s) => s[0]))].forEach((p) => repetir(pai, soldadinho(p), plastico(cor, .4, .04), lista.filter((s) => s[0] === p).map(([, x, y, z, a = 0, t = 1]) => [x, y, z, a, 0, 0, t])));
  /** Bandeirinha de papel num palito. */
  const bandeira = (pai, x, y, z, giro, cor, { h = 2.6, w = 1.25, a = .82 } = {}) => { const g = grupo(pai, x, y, z, giro); tubo(g, .045, h, plastico("#e9cf9c", .7), 0, 0, 0); k.chapa(g, w, a, liso(cor, .8), w / 2 + .03, h - a / 2 - .06, 0, { ry: .12, sombra: true }); k.chapa(g, w, a, liso(cor, .8), w / 2 + .03, h - a / 2 - .06, -.01, { ry: Math.PI + .12 }); return g; };
  /** Castelo de areia feito com o balde: quatro torres, o muro e a torre do meio. m: a areia molhada. */
  const castelo = (pai, x, y, z, giro, m, { t = 1, cor = "#e0352b" } = {}) => {
    const g = grupo(pai, x, y, z, giro, t), R = 2.7, torre = (r, h, a) => { const c = new CylinderGeometry(r * .8, r, h, 30).translate(0, h / 2, 0), d = [c]; for (let i = 0; i < 7; i++) d.push(leva(new BoxGeometry(r * .34, r * .34, r * .3), Math.cos(i / 7 * TAU) * r * .66, h + r * .15, Math.sin(i / 7 * TAU) * r * .66, [0, -i / 7 * TAU + Math.PI / 2, 0])); return d.map((q) => q.translate(...a)); };
    const muro = [0, 1, 2, 3].flatMap((i) => { const a = i * Math.PI / 2, p = [Math.cos(a) * R, 0, Math.sin(a) * R], b = [leva(new BoxGeometry(R * 2, 1.35, .74), Math.cos(a) * R, .67, Math.sin(a) * R, [0, -a + Math.PI / 2, 0])]; for (let j = -2; j <= 2; j++) b.push(leva(new BoxGeometry(.42, .36, .7), p[0] - Math.sin(a) * j * .86, 1.5, p[2] + Math.cos(a) * j * .86, [0, -a + Math.PI / 2, 0])); return b; });
    por(g, mergeGeometries([...[[-1, -1], [1, -1], [1, 1], [-1, 1]].flatMap(([a, b]) => torre(1.16, 2.3, [a * R, 0, b * R])), ...torre(1.56, 3.5, [0, 0, 0]), ...muro]), m); tubo(g, .62, .05, liso("#6b4a28", .95), 0, .1, R + .36).rotation.x = Math.PI / 2; caixa(g, 1.24, .62, .05, liso("#6b4a28", .95), 0, -.1, R + .385);
    repetir(g, new SphereGeometry(.2, 12, 8).scale(1, .9, .45), plastico("#fff0dc", .5), [[-.95, .95], [.95, .95], [-.5, 1.18], [.5, 1.18], [0, 1.28]].map(([a, b]) => [a, b - .1, R + .4])); bandeira(g, 0, 3.4, 0, .3, cor, { h: 2.3 }); return g;
  };
  /** Pneu pintado, enterrado até a metade. */
  const pneu = (pai, x, y, z, R, r, cor, giro = 0) => { const g = grupo(pai, x, y, z, giro), m = plastico(cor, .74, .12); por(g, new TorusGeometry(R, r, 18, 64), m).scale.z = 1.25; repetir(g, k.gCaixa(.5, .26, r * .66, .05), m, Array.from({ length: 84 }, (_, i) => { const a = Math.floor(i / 2) / 42 * TAU, l = i % 2 ? 1 : -1; return [Math.cos(a) * (R + r * .9), Math.sin(a) * (R + r * .9), l * r * .42, 0, 0, a + Math.PI / 2]; })); [-1, 1].forEach((l) => por(g, new TorusGeometry(R - r * .1, .07, 8, 60), plastico("#ffffff", .8), 0, 0, l * r * 1.2)); return g; };
  /** Baldinho de praia deitado ou em pé, com a alça. */
  const balde = (pai, x, y, z, [rx, ry, rz], cor, alca, t = 1) => { const g = grupo(pai, x, y, z, 0, t); g.rotation.set(rx, ry, rz); torno(g, [[0, .1], [1.3, .1], [1.3, 0], [1.42, 0], [1.9, 3.1], [2.12, 3.14], [2.12, 3.36], [1.76, 3.36], [1.3, .3], [0, .3]], plastico(cor, .34, .03), 0, 0, 0, 48); cabo(g, Array.from({ length: 13 }, (_, i) => { const a = i / 12 * Math.PI; return [Math.cos(a) * 2.1, 3.2 + Math.sin(a) * .9, Math.sin(a) * 1.9]; }), .12, plastico(alca, .36)); [-1, 1].forEach((l) => por(g, new SphereGeometry(.24, 14, 10), plastico(alca, .36), l * 2.1, 3.2, 0)); return g; };
  /** Pá de praia. A concha fica para +x. */
  const pa = (pai, x, y, z, giro, cor, rx = 0) => { const g = grupo(pai, x, y, z, giro), m = plastico(cor, .34, .03); g.rotation.z = rx; por(g, lombo([[-3.1, 0, 0, .2], [-1.4, .04, 0, .19], [0, .02, 0, .22], [.5, -.02, 0, .62], [1.5, -.1, 0, .98], [2.5, -.08, 0, .8], [3, 0, 0, .1]], { n: 50, lados: 20 }), m).scale.y = .5; por(g, new TorusGeometry(.46, .16, 12, 26), m, -3.5, 0, 0).rotation.x = Math.PI / 2; por(g, lombo([[.8, .24, 0, .1], [1.6, .3, 0, .5], [2.5, .26, 0, .1]], { n: 20, lados: 16 }), plastico(cor, .6)).scale.y = .3; return g; };
  /** Um chinelo de dedo. lado: 1 é o pé direito. */
  const chinelo = (pai, x, y, z, giro, lado, { cima = "#f4f1e6", cor = "#2468bd", t = 1, rx = 0, rz = 0 } = {}) => { const g = grupo(pai, x, y, z, 0, t); g.rotation.set(rx, giro, rz, "YXZ"); const s = (v) => v * lado, f = curvas([s(-1.1), -3.4], [s(-1.15), -4.35, s(1.1), -4.35, s(1.1), -3.4], [s(1.1), -1.6, s(1.55), .4, s(1.6), 2], [s(1.6), 3.7, s(.3), 4.3, s(-.7), 4.05], [s(-1.75), 3.8, s(-1.75), 2.4, s(-1.55), 1], [s(-1.35), -.6, s(-1.05), -1.8, s(-1.1), -3.4]); laje(g, f, .34, plastico(cor, .7, .1), 0, 0, 0, null, .06, 3); laje(g, f, .2, plastico(cima, .8, .2), 0, .32, 0, null, .06, 3); const q = [s(-.35), .5, -2.6]; [[s(-1.25), .5, .5], [s(1.3), .5, .9]].forEach((e) => por(g, lombo([[q[0], .5, q[2], .14], [q[0], .86, q[2] + .2, .17], [(q[0] + e[0]) / 2 * 1.16, 1.12, (q[2] + e[2]) / 2 - .1, .24], [e[0], .84, e[2] - .5, .26], [e[0], .46, e[2], .24]], { n: 26, lados: 10 }), plastico(cor, .5, .06))); return g; };
  /** Picolé mordido, com o palito. O picolé fica para +x. */
  const picole = (pai, x, y, z, giro, cor, claro, t = 1) => { const g = grupo(pai, x, y, z, giro, t), m = k.translucido ? plastico(cor, .22, .03) : plastico(cor, .22); laje(g, redondo(3.1, 1.7, .72, .6, 0), .78, m, 0, 0, 0, null, .2, 5); [-.38, .38].forEach((d) => laje(g, redondo(2.1, .22, .1, .5, d), .06, plastico(claro, .3), 0, .76, 0, null, .02)); laje(g, redondo(2.2, .42, .2, -1.7, 0), .12, plastico("#ecd3a0", .7), 0, .32, 0, null, .03); return g; };
  return { ...k, tropa, bandeira, castelo, pneu, balde, pa, chinelo, picole };
}
