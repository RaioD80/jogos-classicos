// Objetos clássicos de cada jogo, modelados com as mesmas ferramentas dos consoles.
// Cada função monta o objeto no grupo g, com a base em y = 0. k é o kit de peças.
import { T, textura, acaso } from "./base.js";
import { redondo, circulo, comFuros, curvas, Shape } from "../pecas.js";

const TAU = Math.PI * 2;
export const pintura = (map, roughness = .5, extra) => new T.MeshStandardMaterial({ map, roughness, ...extra });
export const cor = (color, roughness = .5, extra) => new T.MeshStandardMaterial({ color, roughness, ...extra });
export const esfera = (r, a = 24) => new T.SphereGeometry(r, a, Math.round(a * .7));
export const grupo = (pai, x = 0, y = 0, z = 0, giro = 0, esc = 1) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = giro; g.scale.setScalar(esc); pai.add(g); return g; };
export const emPe = (m, y = m.position.y, z = m.position.z) => { m.rotation.x = Math.PI / 2; m.position.y = y; m.position.z = z; return m; }; // laje de frente para a câmera
export const torno = (pontos, partes = 40) => new T.LatheGeometry(pontos.map((p) => new T.Vector2(...p)), partes);

// ---------- Mundos de plataforma ----------

export function moeda(k, g, { fresta = true } = {}) {
  const ouro = cor("#ffc21c", .24, { metalness: .55, emissive: "#a85a00", emissiveIntensity: .35 }), escuro = cor("#d98209", .4, { metalness: .4 });
  emPe(k.laje(g, elipse(.86, 1.16), .34, ouro, 0, 1.16, 0, null, .1, 4), 1.16, -.17);
  emPe(k.laje(g, comFuros(elipse(.7, 1), elipse(.58, .88)), .05, escuro, 0, 0, 0, null, .01), 1.16, .15);
  if (fresta) k.caixa(g, .3, 1.02, .06, escuro, 0, .65, .17, null, .02);
}
export function elipse(a, b) { const s = new Shape(); s.absellipse(0, 0, a, b, 0, TAU); return s; }

export function blocoSurpresa(k, g) {
  const lado = textura(256, 256, (c) => {
    c.fillStyle = "#f7a71b"; c.fillRect(0, 0, 256, 256); c.fillStyle = "#ffd257"; c.fillRect(0, 0, 256, 20); c.fillRect(0, 0, 20, 256); c.fillStyle = "#b8620c"; c.fillRect(0, 236, 256, 20); c.fillRect(236, 0, 20, 256);
    [[34, 34], [204, 34], [34, 204], [204, 204]].forEach(([x, y]) => { c.fillStyle = "#8a4206"; c.fillRect(x, y, 20, 20); });
    // Ponto de interrogação em blocos
    const p = ["01110", "11011", "00011", "00110", "00110", "00000", "00110"]; [["#8a4206", 7, 7], ["#fff6dc", 0, 0]].forEach(([f, a, b]) => { c.fillStyle = f; p.forEach((l, y) => [...l].forEach((v, x) => v === "1" && c.fillRect(68 + x * 24 + a, 46 + y * 24 + b, 24, 24))); });
  });
  k.por(g, new T.BoxGeometry(2.7, 2.7, 2.7), pintura(lado, .42), 0, 1.35, 0);
}
export function tijolo(k, g) {
  const lado = textura(256, 256, (c) => {
    c.fillStyle = "#6d2412"; c.fillRect(0, 0, 256, 256);
    for (let l = 0; l < 4; l++) for (let i = -1; i < 3; i++) { const x = i * 128 + (l % 2) * 64, y = l * 64; c.fillStyle = "#c9582c"; c.fillRect(x + 5, y + 5, 118, 54); c.fillStyle = "#f08a56"; c.fillRect(x + 5, y + 5, 118, 9); c.fillStyle = "#9c3d1c"; c.fillRect(x + 5, y + 49, 118, 10); }
  });
  k.por(g, new T.BoxGeometry(2.7, 2.7, 2.7), pintura(lado, .7), 0, 1.35, 0);
}
export function blocoExclama(k, g, c) {
  k.caixa(g, 2.6, 2.6, 2.6, cor(c, .34), 0, 0, 0, null, .5);
  [[0, 1.3, 1.31, 0], [0, 2.61, 0, -Math.PI / 2]].forEach(([x, y, z, rx]) => { const p = grupo(g, x, y, z); p.rotation.x = rx; const b = cor("#fffdf2", .5); emPe(k.laje(p, redondo(.62, 1.05, .26), .06, b, 0, .3, 0, null, .02), .3, -.02); emPe(k.laje(p, circulo(.32), .06, b, 0, -.68, 0, null, .02), -.68, -.02); });
}
export function cano(k, g, alt, c = "#1fa83c") {
  const m = cor(c, .22), dentro = cor("#06280f", .9);
  k.por(g, torno([[1.55, 0], [1.55, alt - 1.9]]), m); k.por(g, torno([[1.55, alt - 1.9], [2, alt - 1.9], [2.06, alt - 1.8], [2.06, alt - .1], [1.98, alt], [1.5, alt], [1.45, alt - .1], [1.45, alt - 1.4]]), m);
  k.tubo(g, 1.45, .1, dentro, 0, alt - .8, 0);
}
export function cogumelo(k, g, c = "#e5352b") {
  k.por(g, torno([[0, 0], [.72, 0], [.82, .3], [.7, 1.1], [.66, 1.3]], 24), cor("#fff1d2", .6));
  const chapeu = textura(512, 256, (t) => { t.fillStyle = c; t.fillRect(0, 0, 512, 256); t.fillStyle = "#fffaf0"; [[64, 105, 44], [192, 118, 40], [320, 100, 44], [448, 115, 42], [128, 215, 30], [384, 212, 32]].forEach(([x, y, r]) => { t.beginPath(); t.ellipse(x, y, r, r * .95, 0, 0, TAU); t.fill(); }); });
  const p = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI / 2; p.push([Math.cos(a) * 1.75, Math.sin(a) * 1.55]); }
  k.por(g, torno([[0, -.02], [1.5, -.1], ...p], 36), pintura(chapeu, .35), 0, 1.25, 0);
}
export function ovo(k, g, pinta = "#2f9e3f") {
  const p = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * Math.PI; p.push([Math.sin(a) * 1.75 * (1 + .13 * Math.cos(a)) + .001, (1 - Math.cos(a)) * 2.25]); }
  const casca = textura(1024, 512, (c) => { c.fillStyle = "#fffaea"; c.fillRect(0, 0, 1024, 512); c.fillStyle = pinta; for (let i = 0; i < 6; i++) [[.12, 170, 1], [.62, 300, .86], [.18, 415, .7]].forEach(([u, v, t]) => { const x = (i + u) * 1024 / 6; [0, 1024].forEach((o) => { c.beginPath(); c.ellipse(x - o + 60, v, 52 * t, 50 * t, 0, 0, TAU); c.fill(); }); }); });
  k.por(g, torno(p, 48), pintura(casca, .28));
}
export function pena(k, g) {
  const s = curvas([0, -2.3], [.5, -1.6, 1.25, -.4, 1.1, .9], [1, 1.9, .3, 2.5, -.2, 2.7], [-.3, 2, -.9, 1.7, -1, .8], [-1.1, -.4, -.6, -1.4, 0, -2.3]);
  k.laje(g, s, .24, cor("#fff6dc", .6), 0, 0, 0, null, .1, 3).rotation.x = Math.PI / 2;
  const v = grupo(g, 0, 0, .1); k.cabo(v, [[0, 3, 0], [.05, 1.4, .05], [.05, 0, .06], [-.1, -2, 0]], .1, cor("#f0a92c", .5));
  [[-.9, .3, .5], [-.95, -.5, .45], [.95, .1, -.5], [.98, -.7, -.45]].forEach(([x, y, a]) => { k.caixa(v, .1, .9, .1, cor("#e9c98a", .6), x * .62, y - .4, .06, null, .03).rotation.z = a; });
}
export function estrela(k, g, c = "#ffcf2e", r = 1.4) {
  const s = new Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + Math.PI / 2, q = i % 2 ? r * .5 : r; i ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  k.laje(g, s, .7, cor(c, .3, { emissive: "#b36a00", emissiveIntensity: .3 }), 0, 0, 0, null, .2, 4).rotation.x = Math.PI / 2;
}
export function nuvem(k, g, c = "#ffffff") {
  const m = cor(c, .9); [[0, 0, 0, 1.5], [1.6, -.3, 0, 1.1], [-1.6, -.35, 0, 1.05], [2.7, -.65, 0, .7], [-2.65, -.7, 0, .65], [.6, .45, .1, 1.1], [-.7, .25, .3, 1]].forEach(([x, y, z, r]) => { const e = k.por(g, esfera(r), m, x, y, z); e.scale.z = .75; });
  k.caixa(g, 5.6, .8, 1.3, m, 0, -1.35, 0, null, .38);
}
export function flor(k, g, c = "#ff5fa2") {
  k.cabo(g, [[0, 0, 0], [.05, .7, 0], [0, 1.4, 0]], .09, cor("#1f7d34", .7)); const h = grupo(g, 0, 1.55, 0); h.rotation.x = -.35;
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, p = k.por(h, esfera(.34, 12), cor(c, .5), Math.cos(a) * .48, Math.sin(a) * .48, 0); p.scale.z = .5; } k.por(h, esfera(.3, 12), cor("#ffd83d", .5), 0, 0, .12);
}

// ---------- Chãos ----------

/** Fatia de terreno que atravessa a imagem: tampo, frente e uma franja por cima da borda. */
export function terreno(k, g, { tampo, frente, larg = 40, z0 = -10, z1 = 11, alto = 5, franja }) {
  const prof = z1 - z0, mapa = (t, w, h) => { if (!t) return null; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(larg / w, h); return t; };
  const cima = k.por(g, new T.PlaneGeometry(larg, prof), tampo.isMaterial ? tampo : pintura(mapa(tampo.map, tampo.w, prof / tampo.h), tampo.brilho ?? .85), 0, 0, (z0 + z1) / 2); cima.rotation.x = -Math.PI / 2;
  k.por(g, new T.PlaneGeometry(larg, alto), pintura(mapa(frente.map, frente.w, alto / frente.h), .9), 0, -alto / 2, z1);
  if (!franja) return;
  const m = cor(franja, .7), n = Math.round(larg / 1.1); k.caixa(g, larg, .5, .5, m, 0, -.46, z1 - .1, null, .2);
  k.repetir(g, esfera(.62, 16), m, Array.from({ length: n }, (_, i) => [(i - n / 2) * 1.1, -.45 - acaso(i) * .28, z1 - .12]));
}
export const grama = (base, claro, escuro, semente = 1) => textura(512, 512, (c) => {
  c.fillStyle = base; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 190; i++) { const x = acaso(i + semente) * 512, y = acaso(i * 3 + semente) * 512, t = 7 + acaso(i * 7) * 9; c.strokeStyle = acaso(i * 5) > .45 ? claro : escuro; c.lineWidth = 5; c.beginPath(); c.moveTo(x - t, y - t); c.lineTo(x, y); c.lineTo(x + t, y - t); c.stroke(); }
});
export const terra = (base, claro, escuro, semente = 4) => textura(512, 256, (c) => {
  c.fillStyle = base; c.fillRect(0, 0, 512, 256); c.fillStyle = escuro; c.fillRect(0, 0, 512, 34);
  for (let i = 0; i < 34; i++) { const x = acaso(i + semente) * 512, y = 40 + acaso(i * 3 + semente) * 216, r = 7 + acaso(i * 9) * 15; [0, 512].forEach((o) => { c.fillStyle = escuro; c.beginPath(); c.ellipse(x - o, y + 4, r, r * .75, 0, 0, TAU); c.fill(); c.fillStyle = claro; c.beginPath(); c.ellipse(x - o, y, r, r * .72, 0, 0, TAU); c.fill(); }); }
});
export function chave(k, g) {
  const m = cor("#ffc72e", .22, { metalness: .5, emissive: "#a85a00", emissiveIntensity: .3 }), aro = elipse(1.35, 1.35); aro.holes.push(elipse(.62, .62));
  emPe(k.laje(g, aro, .6, m, 0, 3.9, 0, null, .16, 4), 3.9, -.3); k.caixa(g, .56, 3.1, .56, m, 0, -.1, 0, null, .14);
  k.caixa(g, 1.1, .5, .5, m, .7, 0, 0, null, .1); k.caixa(g, .8, .5, .5, m, .6, .85, 0, null, .1);
}
/** Portal do fim da fase: dois postes listrados e a fita entre eles. */
export function portal(k, g, alt = 11) {
  const listra = textura(64, 256, (c) => { c.fillStyle = "#fff6dc"; c.fillRect(0, 0, 64, 256); c.fillStyle = "#e8862a"; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, i * 64 + 32); c.lineTo(64, i * 64); c.lineTo(64, i * 64 + 32); c.lineTo(0, i * 64 + 64); c.fill(); } }); listra.wrapT = T.RepeatWrapping; listra.repeat.set(1, alt / 5);
  [-2.1, 2.1].forEach((x) => { k.por(g, new T.CylinderGeometry(.42, .42, alt, 24), pintura(listra, .4), x, alt / 2, 0); k.por(g, esfera(.72), cor("#ffc72e", .25, { metalness: .4 }), x, alt + .3, 0); k.tubo(g, .72, .5, cor("#8a4c1c", .6), x, 0, 0); });
  k.caixa(g, 3.6, .34, .34, cor("#fff6dc", .5), 0, alt * .7, 0, null, .1); estrela(k, grupo(g, 0, alt * .7 + .2, .2), "#ffd83d", .8);
}
export function moita(k, g, c = "#3fae4a", luz = "#8fe07a") { [[-1.7, .7, 1.1], [0, 1.15, 1.45], [1.7, .7, 1.1], [.85, .6, 1.15], [-.85, .6, 1.15]].forEach(([x, y, r], i) => k.por(g, esfera(r), cor(i === 1 ? luz : c, .8), x, y, i > 2 ? .5 : 0)); }

// ---------- Corrida pelas ilhas ----------

export const xadrez = (a, b, casas = 2, lado = 256) => { const t = textura(lado, lado, (c) => { const q = lado / casas; for (let i = 0; i < casas; i++) for (let j = 0; j < casas; j++) { c.fillStyle = (i + j) % 2 ? a : b; c.fillRect(i * q, j * q, q, q); } }); t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
export function argola(k, g, r = 1.15) { k.por(g, new T.TorusGeometry(r, r * .27, 16, 40), cor("#ffc61c", .16, { metalness: .6, emissive: "#b36200", emissiveIntensity: .4 }), 0, r * 1.27, 0); }
export function looping(k, g, r = 5) {
  const barro = xadrez("#e39a4c", "#97501d"); barro.repeat.set(1 / 2.6, 1 / 2.6);
  const anel = (a, b, h, m, z) => { const s = circulo(a); s.holes.push(circulo(b)); emPe(k.laje(g, s, h, m, 0, 0, 0, null, .06), r + .9, z); };
  anel(r + 1.1, r - .35, 3, pintura(barro, .6), -1.5); anel(r - .3, r - .62, 3.3, cor("#4fd05a", .5), -1.65); anel(r + 1.42, r + 1.05, 3.3, cor("#35b84a", .6), -1.65);
}
export function palmeira(k, g, alt = 9, tronco = ["#b5702f", "#8a4c1c"], folha = ["#35b84a", "#6fdc52"]) {
  const n = Math.round(alt / .9), x = (t) => Math.sin(t * 1.5) * alt * .12;
  for (let i = 0; i < n; i++) k.tubo(g, .46 - i / n * .14, .95, cor(tronco[i % 2], .8), x(i / n), i * alt / n, 0, null, .36, .1);
  const topo = grupo(g, x(1), alt, 0);
  for (let i = 0; i < 9; i++) {
    const f = grupo(topo, 0, 0, 0, i / 9 * TAU + .3); let y = 0, z = 0, a = -.5;
    for (let j = 0; j < 6; j++) { const p = k.caixa(f, 1.15 - j * .15, .13, 1.05, cor(folha[(i + (j > 2 ? 1 : 0)) % 2], .6), 0, y, z + .5, null, .05); p.rotation.x = a; y -= Math.sin(a) * .85; z += Math.cos(a) * .85; a += .3; }
  }
  [[.4, .2], [-.3, .4], [0, -.4]].forEach(([a, b]) => k.por(topo, esfera(.4, 14), cor("#6d3a16", .7), a, -.4, b));
}
export function trampolim(k, g) {
  k.caixa(g, 3.2, .7, 2.2, cor("#c22a24", .35), 0, 0, 0, null, .18); k.mola(g, .75, 1.2, 4, 0, .7, 0);
  k.caixa(g, 3.4, .6, 2.4, cor("#ffcf2e", .3), 0, 1.8, 0, null, .2); k.caixa(g, 2.4, .12, 1.4, cor("#e5352b", .3), 0, 2.36, 0, null, .05);
}
export function gema(k, g, c, r = 1) {
  const m = cor(c, .08, { metalness: .1, emissive: c, emissiveIntensity: .28, flatShading: true });
  k.por(g, new T.CylinderGeometry(r * .62, r, r * .5, 8), m, 0, r * 1.45, 0); k.por(g, new T.CylinderGeometry(r, .02, r * 1.2, 8), m, 0, r * .6, 0);
}
export function girassol(k, g, alt = 3.4) {
  k.cabo(g, [[0, 0, 0], [.08, alt * .5, 0], [0, alt, 0]], .14, cor("#1f8a34", .7)); [-1, 1].forEach((l) => { const f = k.por(g, esfera(.6, 12), cor("#35b84a", .6), l * .62, alt * .42, 0); f.scale.set(1, .4, .5); f.rotation.z = l * .5; });
  const h = grupo(g, 0, alt + .2, .1); h.rotation.x = -.25; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, p = k.por(h, esfera(.42, 12), cor(i % 2 ? "#ffcf2e" : "#ffb01c", .5), Math.cos(a) * 1.02, Math.sin(a) * 1.02, 0); p.scale.set(1.1, .7, .4); p.rotation.z = a; } emPe(k.tubo(h, .74, .34, cor("#8a4c1c", .7), 0, 0, 0, null, .74, .12), 0, 0);
}

// ---------- Rio e avião ----------

export function jato(k, g) { // aponta para trás (-z)
  const corpo = cor("#fdf3d6", .28), cinza = cor("#aab4c8", .4), vermelho = cor("#e0392e", .35), ouro = cor("#ffb521", .35);
  const p = [[.02, 5.6], [.3, 4.8], [.56, 3.4], [.74, 1.4], [.8, -1], [.74, -3], [.55, -3.7], [.5, -3.7]]; const c = k.por(g, torno(p.reverse(), 24), corpo); c.rotation.x = -Math.PI / 2; c.scale.x = 1.15;
  const asa = (pts, h, m, y, z) => [-1, 1].forEach((l) => { const s = new Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a * l, b) : s.moveTo(a * l, b))); k.laje(g, s, h, m, 0, y, z, null, .05); });
  asa([[.3, 1.7], [4.7, -1.5], [4.7, -2.5], [.3, -1.9]], .22, corpo, -.12, 0); asa([[3.7, -.86], [4.75, -1.62], [4.75, -2.6], [3.7, -2.4]], .28, vermelho, -.15, 0); asa([[.3, -2.6], [2.2, -3.8], [2.2, -4.4], [.3, -3.9]], .2, corpo, 0, 0);
  [-1, 1].forEach((l) => { const d = k.perfil(g, [[1.9, 0], [3.7, 1.7], [4.1, 1.7], [3.6, 0]], .16, vermelho, l * .5, .45, 0, null, .04); d.rotation.z = -l * .22; const t = k.tubo(g, .4, 2.4, cinza, l * .74, .05, 3.8, null, .46); t.rotation.x = -Math.PI / 2; const f = k.por(g, new T.ConeGeometry(.34, 2, 16), cor("#ff8a1c", .5, { emissive: "#ff7a10", emissiveIntensity: 1.6 }), l * .74, .05, 4.7); f.rotation.x = Math.PI / 2; k.caixa(g, .16, .18, 1.5, ouro, l * 3, -.3, .2, null, .05); });
  const v = k.por(g, esfera(.56), cor("#2a5fd0", .08), 0, .62, -1.7); v.scale.set(.8, .7, 2.1);
}
/** Tanque de combustível, com uma letra em cada faixa. */
export function tanque(k, g) {
  const m = textura(256, 512, (c, w, h) => { [..."FUEL"].forEach((l, i) => { c.fillStyle = i % 2 ? "#fff6e4" : "#e0392e"; c.fillRect(0, i * h / 4, w, h / 4); c.fillStyle = i % 2 ? "#e0392e" : "#fff6e4"; c.font = "900 118px Gabarito"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(l, w / 2, i * h / 4 + h / 8 + 6); }); });
  k.caixa(g, 2.5, 5.7, 1.7, cor("#e0392e", .4), 0, 0, 0, null, .5); k.por(g, new T.PlaneGeometry(2.1, 5.1), pintura(m, .4), 0, 2.85, .87);
}
export function helicoptero(k, g, c = "#2c6fd6", detalhe = "#fff6e4") {
  const m = cor(c, .32), d = cor(detalhe, .4), aco = cor("#3a4152", .5); const b = k.por(g, esfera(1.45, 32), m, 0, 1.9, 0); b.scale.set(1.5, 1, 1);
  const v = k.por(g, esfera(1.25, 32), cor("#9fd8f5", .08), -1.05, 2.05, 0); v.scale.set(1.1, .92, .94);
  const t = k.tubo(g, .22, 4.4, m, 1.4, 2.2, 0, null, .5); t.rotation.z = -Math.PI / 2; k.caixa(g, .8, 1.5, .18, d, 5.6, 1.9, 0, null, .06).rotation.z = -.3; k.caixa(g, 1.7, .34, 2.95, d, .5, 1.5, 0, null, .1);
  k.tubo(g, .16, 1, aco, 0, 3.1, 0); [0, Math.PI / 2].forEach((a) => { const h = k.caixa(g, 8.4, .1, .5, aco, 0, 4.05, 0, null, .04); h.rotation.y = a + .35; }); const r = k.caixa(g, 1.9, .2, .08, aco, 5.75, 2.5, .24, null, .02); r.rotation.z = .8;
  [-1, 1].forEach((l) => { k.cabo(g, [[-1.9, .55, l * 1], [-1.5, .2, l * 1.05], [1.6, .2, l * 1.05]], .1, aco); [-.8, .9].forEach((x) => k.cabo(g, [[x, .2, l * 1.05], [x * .8, 1.1, l * .7]], .08, aco)); });
}
export function navio(k, g) {
  const s = new Shape(); s.moveTo(-3, -.95); s.lineTo(1.9, -.95); s.quadraticCurveTo(3.1, -.7, 3.7, 0); s.quadraticCurveTo(3.1, .7, 1.9, .95); s.lineTo(-3, .95);
  k.laje(g, s, .5, cor("#a82a24", .5), 0, 0, 0, null, .06); k.laje(g, s, .8, cor("#5a6479", .5), 0, .46, 0, null, .08); k.caixa(g, 2.4, .9, 1.2, cor("#fff6e4", .5), -.9, 1.2, 0, null, .1); k.caixa(g, 1.3, .7, 1, cor("#dfe5ee", .5), -1.1, 2.05, 0, null, .08); k.caixa(g, 1.32, .26, 1.02, cor("#23304a", .2), -1.08, 2.3, 0, null, .02); k.tubo(g, .3, 1.2, cor("#e0392e", .5), -1.9, 2, 0); const c = k.tubo(g, .12, 1.6, cor("#3a4152", .5), 1, 1.5, 0); c.rotation.z = -1.2; k.tubo(g, .42, .4, cor("#3a4152", .5), .9, 1.2, 0);
}
export function ponte(k, g, larg = 7) {
  const m = cor("#c98b3f", .7), e = cor("#7a4a1c", .7); k.caixa(g, larg, .45, 3.4, cor("#6b7080", .8), 0, 1.6, 0, null, .06); [-1, 1].forEach((l) => { k.caixa(g, larg, .34, .3, m, 0, 2.6, l * 1.6, null, .08); for (let i = 0; i <= 5; i++) k.caixa(g, .3, 1.1, .3, e, (i / 5 - .5) * (larg - .4), 1.9, l * 1.6, null, .05); }); for (let i = 0; i < 4; i++) k.caixa(g, .9, .02, .2, cor("#ffe28a", .6), (i - 1.5) * larg / 4, 2.05, 0, null, .005); [-1, 1].forEach((l) => k.caixa(g, .8, 1.7, 2.6, e, l * larg * .36, 0, 0, null, .1));
}
export function arvore(k, g, c = "#2f8f3f", luz = "#58bf4c") { k.tubo(g, .3, 1.2, cor("#7a4a1c", .8), 0, 0, 0); [[0, 1.9, 0, 1.25], [.8, 1.6, .2, .85], [-.75, 1.7, .2, .9], [.1, 2.7, .1, .85]].forEach(([x, y, z, r], i) => k.por(g, esfera(r, 16), cor(i === 3 ? luz : c, .85), x, y, z)); }
export function pinheiro(k, g, c = "#2a7a45") { k.tubo(g, .3, .9, cor("#6d3a16", .8), 0, 0, 0); [[1.5, 1.9, .7], [1.2, 1.7, 1.8], [.85, 1.5, 2.8]].forEach(([r, h, y]) => k.por(g, new T.ConeGeometry(r, h, 14), cor(c, .85), 0, y + h / 2, 0)); }

// ---------- Corrida ----------

export const roda = (k, g, x, y, z, r = .82, larg = .7) => { const p = grupo(g, x, y, z); const pneu = k.tubo(p, r, larg, cor("#17171c", .8), -larg / 2, 0, 0, null, r, .12); pneu.rotation.z = -Math.PI / 2; [-1, 1].forEach((l) => { const a = k.tubo(p, r * .62, .06, cor("#d6dbe4", .2, { metalness: .8 }), l * (larg / 2 + .01) - (l < 0 ? .06 : 0), 0, 0); a.rotation.z = -Math.PI / 2; const c = k.tubo(p, r * .24, .08, cor("#8a93a5", .3, { metalness: .8 }), l * (larg / 2 + .02) - (l < 0 ? .08 : 0), 0, 0); c.rotation.z = -Math.PI / 2; }); };
/** Carro esportivo. A frente aponta para +z. */
export function esportivo(k, g, c = "#e02d2a", faixa = null) {
  const m = cor(c, .16, { metalness: .1 }), preto = cor("#15151b", .45), vidro = cor("#1d2b45", .06), L = 4.1;
  k.perfil(g, [[-L, .55], [L - .1, .5], [L, .85], [L - .6, 1.12], [1.5, 1.5], [-2.7, 1.72], [-L, 1.66]], 3.9, m, 0, 0, 0, null, .16); k.caixa(g, 3.7, .35, L * 2 - .5, preto, 0, .36, 0, null, .1);
  k.perfil(g, [[1.5, 1.42], [-.05, 2.42], [-1.6, 2.44], [-3.1, 1.7]], 3, m, 0, 0, 0, null, .14); k.perfil(g, [[1.42, 1.48], [.06, 2.32], [-.1, 2.3], [1, 1.46]], 2.7, vidro, 0, .03, .1, null, .02);
  [-1, 1].forEach((l) => { k.perfil(g, [[.95, 1.6], [-.1, 2.28], [-1.3, 2.3], [-1.9, 1.75]], .04, vidro, l * 1.5, 0, 0, null, .005); for (let i = 0; i < 4; i++) k.caixa(g, .05, .07, 1.7, preto, l * 1.96, .86 + i * .17, -1, null, .01); k.caixa(g, .8, .2, .1, cor("#fff3b8", .1, { emissive: "#ffe28a", emissiveIntensity: .7 }), l * 1.3, .84, L - .06, null, .03); k.caixa(g, 1.1, .3, .12, cor("#ff4a30", .2, { emissive: "#ff2a10", emissiveIntensity: .8 }), l * 1.15, 1.16, -L - .02, null, .03); [-2.5, 2.45].forEach((z) => roda(k, g, l * 1.72, .82, z)); k.caixa(g, .16, .75, .3, preto, l * 1.5, 1.7, -L + .55, null, .04); });
  k.caixa(g, 3.7, .16, .8, m, 0, 2.42, -L + .4, null, .06); k.caixa(g, 1.2, .3, .08, cor("#fff6dc", .5), 0, .78, -L - .04, null, .02); if (faixa) [-.45, .45].forEach((x) => { const f = k.caixa(g, .4, .03, 2.6, cor(faixa, .3), x, 1.32, 2.6, null, .005); f.rotation.x = .135; });
}
export function bandeirada(k, g, alt = 9, lado = 1) {
  k.tubo(g, .16, alt, cor("#e9edf5", .3), 0, 0, 0); k.por(g, esfera(.32, 14), cor("#ffc72e", .25), 0, alt + .1, 0);
  const pano = new T.PlaneGeometry(5.4, 3.6, 24, 1), p = pano.attributes.position; for (let i = 0; i < p.count; i++) { const t = (p.getX(i) + 2.7) / 5.4; p.setZ(i, Math.sin(t * 6.5) * .42 * t); p.setY(i, p.getY(i) - t * .5); } pano.computeVertexNormals(); const x = xadrez("#16161e", "#fbf7ea", 2); x.repeat.set(3, 2);
  const m = k.por(g, pano, pintura(x, .7, { side: T.DoubleSide }), lado * 2.75, alt - 1.9, 0); if (lado < 0) m.rotation.y = Math.PI;
}
export function semaforo(k, g, alt = 8) {
  const m = cor("#2a2c38", .5); k.tubo(g, .22, alt, cor("#8a93a5", .4), 0, 0, 0); k.tubo(g, .8, .3, m, 0, 0, 0); k.caixa(g, 1.7, 4.2, 1.1, m, 0, alt - .4, 0, null, .22);
  [["#ff4a38", 3], ["#ffc72e", 1.75], ["#4fe06a", .5]].forEach(([c, y], i) => { emPe(k.tubo(g, .5, .2, cor(c, .2, { emissive: c, emissiveIntensity: i === 2 ? 1.3 : .25 }), 0, 0, 0), alt - .05 + y, .5); });
}

// ---------- Cidade do reator ----------

export function espadao(k, g) { // ponta para baixo, em y = 0
  const lamina = new Shape(); [[-1.25, 10.6], [-1.25, 1.1], [1.25, 0], [1.25, 10.6]].forEach(([x, y], i) => (i ? lamina.lineTo(x, y) : lamina.moveTo(x, y))); lamina.holes.push(circulo(.26, -.1, -9.7), circulo(.26, -.1, -8.8));
  const aco = cor("#c9d8e8", .22, { metalness: .75 }), fio = cor("#f7fcff", .12, { metalness: .7 }), ouro = cor("#e0a83a", .3, { metalness: .6 });
  emPe(k.laje(g, lamina, .5, aco, 0, 0, 0, null, .08), 0, -.25); const f = new Shape(); [[.72, 10.5], [.72, .3], [1.24, .06], [1.24, 10.5]].forEach(([x, y], i) => (i ? f.lineTo(x, y) : f.moveTo(x, y))); emPe(k.laje(g, f, .56, fio, 0, 0, 0, null, .04), 0, -.28);
  k.caixa(g, 3.1, .55, 1, ouro, 0, 10.55, 0, null, .12); for (let i = 0; i < 9; i++) k.tubo(g, .3, .36, cor(i % 2 ? "#6b3326" : "#a3553c", .8), 0, 11.1 + i * .34, 0, null, .3, .08); k.tubo(g, .42, .5, ouro, 0, 14.15, 0, null, .42, .16);
}
/** Esfera de energia: cristal colorido com luz por dentro. */
export function orbe(k, g, c, r = .95) { k.por(g, esfera(r, 32), cor(c, .06, { emissive: c, emissiveIntensity: .85 }), 0, r, 0); const b = k.por(g, esfera(r * .26, 12), cor("#ffffff", .3, { emissive: "#ffffff", emissiveIntensity: 2 }), -r * .34, r * 1.42, r * .72); b.castShadow = false; }
export function reator(k, g, alt = 13) {
  const m = cor("#3a5a66", .4, { metalness: .4 }), e = cor("#22393f", .6), luz = cor("#5dffb8", .3, { emissive: "#38f0a0", emissiveIntensity: 1.7 });
  k.por(g, torno([[0, 0], [3.6, 0], [3.4, 1.2], [2.6, 3], [2.3, alt * .6], [2.7, alt * .8], [2.7, alt * .86], [2.2, alt * .9]], 40), m); k.tubo(g, 2.25, .3, luz, 0, alt * .88, 0); [[2.52, .3, 3.3], [2.42, .3, alt * .56]].forEach(([r, h, y]) => k.tubo(g, r, h, luz, 0, y, 0));
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, c = k.caixa(g, .34, alt * .5, .34, e, Math.cos(a) * 2.5, 2.6, Math.sin(a) * 2.5, null, .06); c.rotation.y = -a; } [.7, 2.2].forEach((a) => k.cabo(g, [[Math.cos(a) * 2.6, alt * .5, Math.sin(a) * 2.6], [Math.cos(a) * 3.8, alt * .46, Math.sin(a) * 3.8], [Math.cos(a) * 4, alt * .2, Math.sin(a) * 4], [Math.cos(a) * 4, 0, Math.sin(a) * 4]], .42, cor("#8a5a3a", .4, { metalness: .5 })));
}
export function barril(k, g, c = "#c2552c") { const m = cor(c, .45, { metalness: .3 }); k.tubo(g, 1.05, 2.7, m, 0, 0, 0, null, 1.05, .12); [.7, 1.75].forEach((y) => k.tubo(g, 1.13, .2, m, 0, y, 0)); k.tubo(g, .26, .1, cor("#2a2c38", .4), .45, 2.7, .2); }

// ---------- Aventura ----------

export function espadaNaPedra(k, g, base = true) {
  const pedra = cor("#b3b0a4", .9), escura = cor("#8b887c", .9); if (base) { k.tubo(g, 3, .7, escura, 0, 0, 0, null, 3.1, .12); k.tubo(g, 2.2, .7, pedra, 0, .7, 0, null, 2.3, .12); k.caixa(g, 1.9, 1.5, 1.3, pedra, 0, 1.3, 0, null, .2); }
  const s = new Shape(); [[0, -1.2], [.42, -.3], [.42, 6], [-.42, 6], [-.42, -.3]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); emPe(k.laje(g, s, .28, cor("#dbe8f4", .16, { metalness: .7 }), 0, 0, 0, null, .06), 2.6, -.14); k.caixa(g, .12, 5.8, .34, cor("#a9bccf", .3, { metalness: .6 }), 0, 2.7, 0, null, .02);
  const azul = cor("#2f55c9", .3), ouro = cor("#ffc72e", .25, { metalness: .4 }); [-1, 1].forEach((l) => k.cabo(g, [[0, 8.6, 0], [l * .9, 8.7, 0], [l * 1.7, 9.3, 0]], .3, azul)); k.por(g, esfera(.42, 16), ouro, 0, 8.6, .22); for (let i = 0; i < 5; i++) k.tubo(g, .26, .36, cor(i % 2 ? "#1f3a94" : "#3f6be0", .6), 0, 9 + i * .34, 0, null, .26, .07); k.por(g, esfera(.42, 16), ouro, 0, 10.9, 0);
}
export function escudo(k, g) { // de pé, base em y = 0
  const f = (e) => { const s = new Shape(); s.moveTo(0, -3.1 * e); s.bezierCurveTo(-1.5 * e, -2.3 * e, -2.35 * e, -.8 * e, -2.35 * e, 1.7 * e); s.quadraticCurveTo(-1.2 * e, 1.75 * e, 0, 2.5 * e); s.quadraticCurveTo(1.2 * e, 1.75 * e, 2.35 * e, 1.7 * e); s.bezierCurveTo(2.35 * e, -.8 * e, 1.5 * e, -2.3 * e, 0, -3.1 * e); return s; };
  emPe(k.laje(g, f(1), .5, cor("#cfd8e4", .2, { metalness: .7 }), 0, 0, 0, null, .14, 4), 3.1, -.3); emPe(k.laje(g, f(.82), .2, cor("#2446b8", .3), 0, 0, 0, null, .06), 3.15, .1);
  const ouro = cor("#ffc72e", .25, { metalness: .4 }), v = cor("#e0392e", .35); emPe(k.tubo(g, .62, .2, ouro, 0, 0, 0), 3.7, .25); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = k.caixa(g, .22, .5, .12, ouro, Math.cos(a) * 1.05, 3.7 + Math.sin(a) * 1.05 - .25, .34, null, .03); r.rotation.z = a - Math.PI / 2; } const ponta = (pts, m) => { const s = new Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); emPe(k.laje(g, s, .16, m, 0, 0, 0, null, .03), 1.5, .26); };
  ponta([[0, .85], [.52, 0], [0, -.95], [-.52, 0]], v); [-1, 1].forEach((l) => ponta([[l * .72, .95], [l * 1.36, .95], [l * .82, -.1]], ouro));
}
export function ocarina(k, g) { // deitada, bocal para cima
  const b = cor("#3f7fe6", .14), e = cor("#122a5e", .8), corpo = k.por(g, esfera(1.4, 36), b, 0, 1.25, 0); corpo.scale.set(1.75, .84, 1);
  const t = k.tubo(g, .52, 1.5, b, .35, 2, .1, null, .72, .12); t.rotation.z = -.32; const a = k.tubo(g, .68, .24, cor("#f4f7ff", .2, { metalness: .5 }), .5, 2.36, .1); a.rotation.z = -.32;
  [[-1.3, 1.75, .85], [-.55, 1.98, .85], [-1.05, 1.15, 1.18], [-.2, 1.3, 1.36], [1.15, 1.6, .98], [1.35, .95, 1.1]].forEach(([x, y, z]) => { const f = k.por(g, esfera(.19, 12), e, x, y, z); f.scale.z = .5; });
}
export function bau(k, g) {
  const tabuas = textura(256, 128, (c) => { c.fillStyle = "#9a5a28"; c.fillRect(0, 0, 256, 128); for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? "#b06c34" : "#a4622d"; c.fillRect(0, i * 32, 256, 29); c.fillStyle = "#6d3a16"; c.fillRect(0, i * 32 + 29, 256, 3); } }), m = pintura(tabuas, .7), ouro = cor("#ffc72e", .28, { metalness: .5 });
  k.por(g, new T.BoxGeometry(4.6, 2.2, 3), m, 0, 1.1, 0); k.caixa(g, 4.2, .1, 2.6, cor("#ffe98a", .3, { emissive: "#ffd23f", emissiveIntensity: 1.6 }), 0, 2.16, 0, null, .02); [-1.9, 0, 1.9].forEach((x) => k.caixa(g, x ? .5 : .9, 2.3, 3.16, ouro, x, 0, 0, null, .05)); k.caixa(g, .5, .5, .3, cor("#6d3a16", .5), 0, 1.3, 1.6, null, .06);
  const t = grupo(g, 0, 2.2, -1.5); t.rotation.x = -1.05; const meia = new T.CylinderGeometry(1.5, 1.5, 4.6, 24, 1, false, 0, Math.PI); meia.rotateZ(Math.PI / 2); k.por(t, meia, m, 0, 0, 1.5); [-1.9, 0, 1.9].forEach((x) => { const a = new T.CylinderGeometry(1.58, 1.58, x ? .5 : .9, 24, 1, false, 0, Math.PI); a.rotateZ(Math.PI / 2); k.por(t, a, ouro, x, 0, 1.5); });
}
export function coracao(k, g, c = "#f0342c", r = 1) { const s = curvas([0, -1.35 * r], [-.5 * r, -.9 * r, -1.45 * r, -.25 * r, -1.45 * r, .5 * r], [-1.45 * r, 1.4 * r, -.3 * r, 1.5 * r, 0, .72 * r], [.3 * r, 1.5 * r, 1.45 * r, 1.4 * r, 1.45 * r, .5 * r], [1.45 * r, -.25 * r, .5 * r, -.9 * r, 0, -1.35 * r]); emPe(k.laje(g, s, .7 * r, cor(c, .14, { emissive: c, emissiveIntensity: .25 }), 0, 0, 0, null, .22 * r, 5), 1.35 * r, -.35 * r); }
export function pedraVerde(k, g, c = "#28c76a") { const s = new Shape(); [[0, 1.9], [.95, 1.05], [.95, -1.05], [0, -1.9], [-.95, -1.05], [-.95, 1.05]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); emPe(k.laje(g, s, .8, cor(c, .1, { emissive: c, emissiveIntensity: .35, flatShading: true }), 0, 0, 0, null, .3, 1), 1.9, -.4); }
export function fada(k, g) { const l = cor("#fff8d8", .3, { emissive: "#ffe9a0", emissiveIntensity: 1.5 }); k.por(g, esfera(.62, 20), l, 0, 1.4, 0); [[-1, .55, 1.2], [1, .55, 1.2], [-1, -.45, .8], [1, -.45, .8]].forEach(([x, y, t]) => { const a = k.por(g, esfera(.8, 16), cor("#d8f4ff", .2, { emissive: "#9fdcff", emissiveIntensity: .5 }), x * t * .95, 1.4 + y * 1.3, -.2); a.scale.set(t * 1.05, t * .62, .14); a.rotation.z = x * y * .95; }); }
export function placaMadeira(k, g) { const m = cor("#b8773a", .8), e = cor("#7a4a1c", .8); k.caixa(g, .5, 3.6, .4, e, 0, 0, -.1, null, .08); const p = k.caixa(g, 3.6, 1.9, .4, m, 0, 1.7, .15, null, .1); p.rotation.z = .04; [2.2, 2.85].forEach((y, i) => k.caixa(g, i ? 2.6 : 2, .16, .05, e, -.1, y, .38, null, .02)); }

// ---------- Cidade grande ----------

/** Conversível antigo, baixo e comprido. A frente aponta para +z. */
export function conversivel(k, g, c = "#17a398") {
  const m = cor(c, .14, { metalness: .15 }), cromo = cor("#e9eef6", .12, { metalness: .9 }), couro = cor("#fff1dc", .7), preto = cor("#15151b", .5), L = 5.3;
  k.perfil(g, [[-L, .75], [L - .2, .7], [L, 1.1], [L - .15, 1.62], [1.7, 1.78], [-2.3, 1.78], [-L + .2, 1.86], [-L - .1, 1.5]], 4, m, 0, 0, 0, null, .2); k.caixa(g, 3.8, .3, L * 2 - .6, preto, 0, .45, 0, null, .1);
  k.caixa(g, 3.1, .5, 3.7, couro, 0, 1.42, -.45, null, .1); [.35, -1.65].forEach((z) => { const b = k.caixa(g, 2.9, 1.05, .5, couro, 0, 1.6, z - .55, null, .2); b.rotation.x = -.16; }); const v = k.caixa(g, 3.3, 1.05, .12, cor("#bfe6f7", .05), 0, 1.72, 1.55, null, .04); v.rotation.x = -.42; k.caixa(g, 3.5, .12, .16, cromo, 0, 2.66, 1.14, null, .04); const vol = k.por(g, new T.TorusGeometry(.42, .08, 8, 20), preto, -.75, 2.1, .72); vol.rotation.x = -.5;
  [-1, 1].forEach((l) => { k.caixa(g, .06, .12, L * 2 - 1.2, cromo, l * 2.02, 1.18, 0, null, .02); [-3.1, 3.2].forEach((z) => roda(k, g, l * 1.72, .8, z, .8, .72)); [.95, 1.62].forEach((x) => emPe(k.tubo(g, .28, .12, cor("#fff6cf", .1, { emissive: "#ffe28a", emissiveIntensity: .8 }), l * x, 0, 0), 1.3, L - .02)); k.caixa(g, .8, .26, .1, cor("#ff4a30", .2, { emissive: "#ff2a10", emissiveIntensity: .8 }), l * 1.4, 1.4, -L - .08, null, .04); }); k.caixa(g, 4.1, .34, .3, cromo, 0, .72, L + .02, null, .1); k.caixa(g, 1.5, .5, .08, cromo, 0, 1.08, L - .02, null, .03); k.caixa(g, 4.1, .34, .3, cromo, 0, .78, -L - .08, null, .1);
}
export function dinheiro(k, g, n = 3) {
  const face = textura(256, 116, (c, w, h) => { c.fillStyle = "#8fce8a"; c.fillRect(0, 0, w, h); c.strokeStyle = "#2f7d46"; c.lineWidth = 8; c.strokeRect(9, 9, w - 18, h - 18); c.fillStyle = "#2f7d46"; c.beginPath(); c.ellipse(w / 2, h / 2, 32, 38, 0, 0, 7); c.fill(); c.fillStyle = "#d9f5c8"; c.font = "900 56px Gabarito"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", w / 2, h / 2 + 3); });
  for (let i = 0; i < n; i++) { const p = grupo(g, (i % 2) * .3, i * .72, (i % 2) * -.2, (i % 2 ? .22 : -.1)); k.caixa(p, 3.2, .7, 1.5, cor("#cfe8c0", .8), 0, 0, 0, null, .03); const t = k.por(p, new T.PlaneGeometry(3.14, 1.44), pintura(face, .7), 0, .706, 0); t.rotation.x = -Math.PI / 2; k.caixa(p, .7, .74, 1.56, cor("#fff1c2", .6), 0, -.01, 0, null, .02); }
}
export function spray(k, g, c = "#ff4fa0") { const aco = cor("#dfe5ee", .16, { metalness: .8 }); k.tubo(g, .82, 3, cor(c, .25), 0, .1, 0, null, .82, .08); k.tubo(g, .86, .16, aco, 0, 0, 0); k.tubo(g, .84, .16, aco, 0, 3, 0); k.tubo(g, .5, .4, aco, 0, 3.1, 0, null, .8, .16); k.tubo(g, .3, .5, cor("#fff6e4", .4), 0, 3.5, 0, null, .3, .1); k.tubo(g, .83, .9, cor("#fff6e4", .4), 0, 1.1, 0); }
export function radio(k, g) {
  const m = cor("#2b2c38", .4), prata = cor("#c9d0dc", .22, { metalness: .6 }), e = cor("#121218", .7); k.caixa(g, 7, 3.7, 1.7, m, 0, 0, 0, null, .22); k.caixa(g, 6.6, .9, .1, prata, 0, 2.6, .86, null, .04);
  [-2.2, 2.2].forEach((x) => { [[1.12, .14, prata, .84], [.95, .16, e, .86], [.4, .22, prata, .86]].forEach(([r, h, c, z]) => emPe(k.tubo(g, r, h, c, x, 0, 0), 1.35, z)); }); k.caixa(g, 1.9, 1.3, .12, prata, 0, .55, .86, null, .05); k.caixa(g, 1.4, .7, .1, cor("#ff8a3c", .4), 0, .9, .92, null, .02); [-.36, .36].forEach((x) => emPe(k.tubo(g, .16, .06, e, x, 0, 0), 1.25, .97)); [-1.2, -.6, 0, .6, 1.2].forEach((x) => k.caixa(g, .42, .26, .4, prata, x, 3.7, .2, null, .05)); [["#ff4a38", -2.6], ["#ffc72e", -2.1], ["#4fe06a", 2.4]].forEach(([c, x]) => k.caixa(g, .3, .3, .1, cor(c, .3, { emissive: c, emissiveIntensity: .8 }), x, 2.9, .92, null, .03));
  k.cabo(g, [[-3.1, 3.5, 0], [-3.1, 4.7, 0], [-2.6, 5, 0], [2.6, 5, 0], [3.1, 4.7, 0], [3.1, 3.5, 0]], .2, prata); const a = k.tubo(g, .06, 4.4, prata, 2.9, 3.6, -.6); a.rotation.z = -.5;
}
export function hidrante(k, g, c = "#e0392e") { const m = cor(c, .35); k.tubo(g, 1, .4, m, 0, 0, 0); k.tubo(g, .72, 2.2, m, 0, .3, 0, null, .74); k.tubo(g, .95, .3, m, 0, 2.4, 0); k.por(g, esfera(.74, 20), m, 0, 2.6, 0); k.tubo(g, .22, .4, m, 0, 3.2, 0); [-1, 1].forEach((l) => { const t = k.tubo(g, .36, .5, cor("#ffc72e", .4), l * .7, 1.75, 0); t.rotation.z = -l * Math.PI / 2; }); emPe(k.tubo(g, .44, .5, cor("#ffc72e", .4), 0, 0, 0), 1.6, .6); }
export function placaDeRua(k, g, texto, alt = 9) { k.tubo(g, .16, alt, cor("#aab4c4", .3, { metalness: .6 }), 0, 0, 0); const p = grupo(g, 0, alt - .9, 0); k.caixa(p, 5.6, 1.4, .22, cor("#1f8a4c", .4), 0, 0, 0, null, .1); k.letreiro(p, texto, .95, "#ffffff", 0, .7, .13, { de: "frente", peso: 800, espaco: 2 }); const q = grupo(p, 0, 1.5, 0, 1.2); k.caixa(q, 4.6, 1.2, .22, cor("#1f8a4c", .4), 0, 0, 0, null, .1); }
export function taca(k, g) {
  const ouro = cor("#ffc72e", .18, { metalness: .65, emissive: "#a85a00", emissiveIntensity: .25 }); k.tubo(g, 1.5, .9, cor("#5a2f1c", .5), 0, 0, 0, null, 1.6, .12); k.caixa(g, 1.7, .5, .1, ouro, 0, .2, 1.52, null, .03);
  k.por(g, torno([[0, 0], [1, 0], [.9, .3], [.32, .7], [.3, 1.5], [.9, 2.1], [1.55, 3], [1.8, 4.2], [1.86, 4.9], [1.7, 4.9], [1.6, 4.3], [0, 2.6]], 36), ouro, 0, .9, 0); [-1, 1].forEach((l) => k.cabo(g, [[l * 1.75, 5.3, 0], [l * 2.7, 5.3, 0], [l * 2.7, 4, 0], [l * 1.4, 3.5, 0]], .2, ouro)); estrela(k, grupo(g, 0, 4.5, 1.7), "#fff6dc", .7);
}

// ---------- Pisos dos mundos ----------

export const liso = (c, w, h, cor) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); };
export const pedrinhas = (fundo, claro, escuro) => textura(512, 512, (c) => { liso(c, 512, 512, fundo); for (let i = 0; i < 900; i++) { c.fillStyle = i % 2 ? claro : escuro; c.fillRect((i * 149) % 512, (i * 211) % 512, 7, 5); } });
/** Medidas e texturas para a função terreno. */
export const PISOS = {
  agua: () => ({
    tampo: { map: textura(512, 512, (c) => { liso(c, 512, 512, "#2a6fe0"); for (let i = 0; i < 60; i++) { c.fillStyle = i % 3 ? "#5b9cf5" : "#b4dcff"; c.fillRect((i * 197) % 512, (i * 83) % 512, 40 + (i * 37) % 60, 7); } }), w: 13, h: 13, brilho: .25 },
    frente: { map: textura(256, 256, (c) => { liso(c, 256, 256, "#1d55bd"); for (let i = 0; i < 26; i++) { c.fillStyle = i % 2 ? "#4d8df0" : "#7fb6ff"; c.fillRect((i * 71) % 256, 0, 8 + i % 3 * 6, 60 + (i * 53) % 196); } }), w: 8, h: 5 },
  }),
  blocos: () => { const map = textura(256, 256, (c) => { liso(c, 256, 256, "#7a3214"); c.fillStyle = "#d8733a"; c.fillRect(8, 8, 240, 240); c.fillStyle = "#ffb887"; c.fillRect(8, 8, 240, 16); c.fillRect(8, 8, 16, 240); c.fillStyle = "#a84f22"; c.fillRect(8, 232, 240, 16); c.fillRect(232, 8, 16, 240); c.fillStyle = "#8f3f1a"; [[60, 90, 60, 10], [110, 90, 10, 60], [110, 150, 70, 10], [170, 150, 10, 44], [150, 50, 10, 42]].forEach((q) => c.fillRect(...q)); }); return { tampo: { map, w: 3.4, h: 3.4, brilho: .8 }, frente: { map, w: 3.4, h: 3.4 } }; },
  xadrez: () => ({ tampo: { map: xadrez("#38923c", "#49a744"), w: 5.2, h: 5.2 }, frente: { map: xadrez("#e39a4c", "#97501d"), w: 3.9, h: 3.9 } }),
  metal: () => ({
    tampo: { map: textura(256, 256, (c) => { liso(c, 256, 256, "#2b474e"); c.fillStyle = "#4b6d74"; c.fillRect(5, 5, 246, 246); c.fillStyle = "#6a8f94"; c.fillRect(5, 5, 246, 7); c.fillStyle = "#38575e"; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { c.save(); c.translate(38 + i * 45, 40 + j * 45); c.rotate((i + j) % 2 ? .78 : -.78); c.fillRect(-13, -3, 26, 6); c.restore(); } c.fillStyle = "#a8c4c4"; [[18, 20], [238, 20], [18, 238], [238, 238]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); }); }), w: 5, h: 5, brilho: .45 },
    frente: { map: textura(512, 256, (c) => { liso(c, 512, 256, "#1d343b"); c.fillStyle = "#38575e"; c.fillRect(0, 0, 512, 44); c.fillStyle = "#5dffb8"; c.fillRect(0, 60, 512, 16); c.fillStyle = "#c9fff0"; c.fillRect(0, 64, 512, 5); for (let i = 0; i < 8; i++) { c.fillStyle = "#10242a"; c.fillRect(i * 64, 92, 40, 164); c.fillStyle = "#4b6d74"; c.fillRect(i * 64 + 44, 92, 14, 164); } }), w: 10, h: 5.4 },
  }),
  grama: (seca) => ({ tampo: { map: grama("#4fa045", "#76c457", "#3c8a3a"), w: 9, h: 9 }, frente: { map: seca ? terra("#8f7a55", "#b8a37a", "#5f4e34") : terra("#b8702f", "#d9954a", "#8a4c1c"), w: 11, h: 5.4 }, franja: "#4ba341" }),
  asfalto: () => ({ tampo: { map: pedrinhas("#4b4a5e", "#57566c", "#403f52"), w: 10, h: 10, brilho: .7 }, frente: { map: terra("#6a4a5e", "#8a6478", "#4a3044"), w: 11, h: 5.4 } }),
  rua: () => ({ tampo: { map: pedrinhas("#57506a", "#645c78", "#4a4460"), w: 10, h: 10, brilho: .65 }, frente: { map: terra("#5a4258", "#7a5c72", "#3f2c40"), w: 11, h: 5.4 } }),
};
