// Móveis e objetos de 2005 em diante: TV de tela fina, luz atrás da TV, barra de som, caixas de jogos, plantas e latas.
import { PlaneGeometry, LatheGeometry, SphereGeometry, CylinderGeometry, TorusGeometry, ShapeGeometry, MeshStandardMaterial, Shape, Vector2, DoubleSide } from "./lib/three.js";
import { textura, redondo, comFuros, sorteio } from "./pecas.js";
import { mobilia, impressao, escrever } from "./moveis.js";

export { tabuas, pintura, cidade, impressao, escrever, liso2, listras, cartaz } from "./moveis.js";

const FONTE = "Gabarito, system-ui, sans-serif";

/** Os móveis de sempre e mais os modernos, em volta do kit de peças. */
export function modernos(kit) {
  const k = mobilia(kit), { por, repetir, caixa, tubo, laje, plastico, liso, metal, luz, grupo, chapa, mapa, acesa, encostar, deitado, gCaixa } = k;

  /** TV de tela fina. w: largura da imagem. A tela fica em z = 0 e a borda de baixo começa em y. pe: "centro", "pes" ou "arco". Devolve o grupo e a altura do meio da tela. */
  const tvFina = (pai, tela, { x, z, giro = 0, w = 24, borda = .8, queixo = borda, d = 1.5, cor = "#0c0c0f", aspero = .14, corpo = "#17171b", y = 1.5, pe = "centro", corPe = "#1a1a1e", canto = .35 }) => {
    const g = grupo(pai, x, 0, z, giro), h = w * 9 / 16, W = w + borda * 2, H = h + borda + queixo, m = liso(cor, aspero), mp = plastico(corPe, .35, .04), meio = y + queixo + h / 2;
    const f = laje(g, comFuros(redondo(W, H, canto), redondo(w, h, .06, 0, (borda - queixo) / 2)), .42, m, 0, y + H / 2, -.42, null, .07, 4); f.rotation.x = Math.PI / 2;
    caixa(g, W - .16, H - .16, .4, plastico(corpo, .5, .06), 0, y + .08, -.6, null, .12); caixa(g, W * .72, H * .62, d, plastico(corpo, .5, .06), 0, y + H * .12, -.6 - d / 2, null, .3);
    const s = chapa(g, w + .06, h + .06, tela, 0, meio, -.12); s.receiveShadow = false;
    if (pe === "centro") { caixa(g, 3.2, y + 1, .7, mp, 0, .2, -1, null, .15); laje(g, redondo(W * .42, 6.4, 2.6), .28, liso(cor, aspero), 0, 0, -.6, null, .1, 4); encostar(pai, W * .42, 6, x - Math.sin(giro) * .6, z - Math.cos(giro) * .6, giro, .012); }
    if (pe === "pes") [-1, 1].forEach((l) => { const px = l * W * .36; k.perfil(g, [[2.7, 0], [2.7, .16], [.35, .5], [.2, y + .4], [-.2, y + .4], [-.4, .5], [-2.9, .16], [-2.9, 0]], .34, mp, px, 0, -.5, null, .05); encostar(pai, 1.2, 5.6, x + Math.cos(giro) * px - Math.sin(giro) * .5, z - Math.sin(giro) * px - Math.cos(giro) * .5, giro, .012); });
    if (pe === "arco") { const a = por(g, new TorusGeometry(W * .22, .16, 10, 60, Math.PI), metal("#c9cdd4", .2), 0, .16, -.5); a.scale.set(1, (y + .5) / (W * .22), 1); caixa(g, W * .44 + .3, .16, 5, metal("#c9cdd4", .2), 0, 0, -.6, null, .06); encostar(pai, W * .44, 5, x, z - .6, giro, .012); }
    return { g, meio, W, H, base: y };
  };
  // Clarão colorido na parede: fita de luz atrás da TV, letreiro ou janela fora da cena.
  const clarao = (pai, w, h, x, y, z, cor, forca = 1) => {
    const map = textura(256, 256, (g, l) => { const d = g.createRadialGradient(l / 2, l / 2, 0, l / 2, l / 2, l / 2); [[0, 1], [.35, .72], [.6, .34], [.82, .08], [1, 0]].forEach(([p, a]) => d.addColorStop(p, `rgba(255,255,255,${a})`)); g.fillStyle = d; g.fillRect(0, 0, l, l); });
    const c = chapa(pai, w, h, new MeshStandardMaterial({ color: "#000000", map, emissive: cor, emissiveIntensity: forca, transparent: true, depthWrite: false, roughness: 1 }), x, y, z); c.receiveShadow = false; return c;
  };
  const barraDeSom = (pai, x, z, w, { giro = 0, cor = "#1b1b1f", h = 1.3 } = {}) => { const g = grupo(pai, x, 0, z, giro); caixa(g, w, h, 2, plastico(cor, .7, .3), 0, .12, 0, null, .3); [-1, 1].forEach((l) => caixa(g, .5, h + .04, 2.04, plastico("#2a2a30", .35), l * (w / 2 - .3), .1, 0, null, .2)); repetir(g, gCaixa(.12, .12, .04, .02), luz("#e8f2ff", .8), [0, 1, 2].map((i) => [w * .3 + i * .4, h * .5, 1.01])); encostar(pai, w, 2.2, x, z, giro, .012); return g; };
  // Caixas de jogos em pé, com o título na lombada. lista: [cor da lombada, título, inclinação]. caixinha: cor do plástico.
  const capas = (pai, x, z, giro, lista, { cor = "#1d6b34", alto = 6.9, fundo = 5.4, tarja = null, y = 0 } = {}) => {
    const g = grupo(pai, x, y, z, giro); let px = 0;
    lista.forEach(([c, titulo, torto = 0]) => {
      const b = grupo(g, px, 0, 0); b.rotation.z = torto; caixa(b, .62, alto, fundo, new MeshStandardMaterial({ color: cor, roughness: .16 }), 0, 0, 0, null, .06);
      chapa(b, .5, alto - .3, mapa(impressao(56, 760, (q, w, h) => { q.fillStyle = c; q.fillRect(0, 0, w, h); if (tarja) { q.fillStyle = tarja; q.fillRect(0, 0, w, 88); } q.save(); q.translate(w / 2, h / 2 + 30); q.rotate(Math.PI / 2); escrever(q, titulo, 0, 2, 560, 36, "#ffffff", 700); q.restore(); }), .3), 0, alto / 2, fundo / 2 + .006);
      px += .66 + Math.abs(torto) * 3.4;
    });
    encostar(pai, px + .4, fundo, x + Math.cos(giro) * (px - .66) / 2, z - Math.sin(giro) * (px - .66) / 2, giro); return g;
  };
  // Lata de bebida com o rótulo em volta.
  const lata = (pai, x, z, cor, faixa, nome, { h = 4.6, r = 1.05, giro = 0, y = 0 } = {}) => {
    const g = grupo(pai, x, y, z, giro), al = metal("#d9dde2", .2), map = impressao(660, 460, (c, w, a) => { c.fillStyle = cor; c.fillRect(0, 0, w, a); c.fillStyle = faixa; [0, 330].forEach((o) => { c.beginPath(); c.moveTo(o + 40, a); c.lineTo(o + 190, 0); c.lineTo(o + 270, 0); c.lineTo(o + 120, a); c.fill(); escrever(c, nome, o + 165, a * .5, 280, 88, "#ffffff"); }); });
    por(g, new CylinderGeometry(r, r, h - .7, 48, 1, true), new MeshStandardMaterial({ map, roughness: .24, metalness: .35 }), 0, h / 2, 0);
    por(g, new LatheGeometry([[0, .12], [r * .74, .06], [r * .8, 0], [r, .35]].map((p) => new Vector2(...p)), 48), al, 0, 0, 0); por(g, new LatheGeometry([[r, h - .35], [r * .84, h - .04], [r * .8, h], [r * .74, h - .1], [0, h - .12]].map((p) => new Vector2(...p)), 48), al, 0, 0, 0);
    caixa(g, .34, .05, .62, al, 0, h - .1, .12, null, .02); encostar(pai, r * 2.1, r * 2.1, x, z, 0, y + .012); return g;
  };
  // Folhas compridas e em pé, no vaso.
  const espada = (pai, x, z, corVaso, { y = 0, t = 1, n = 11, cores = ["#2f6a3f", "#4a8a4a", "#26553a"], alto = 7, semente = 5 } = {}) => {
    const g = grupo(pai, x, y, z, 0, t), a = sorteio(semente * 31); por(g, new LatheGeometry([[0, 0], [1.5, 0], [1.75, .3], [1.95, 2.6], [1.8, 2.7], [1.7, 2.3], [0, 2.2]].map((p) => new Vector2(...p)), 44), plastico(corVaso, .55, .08), 0, 0, 0);
    const s = new Shape(); s.moveTo(-.36, 0); s.bezierCurveTo(-.6, .4, -.42, .8, 0, 1); s.bezierCurveTo(.42, .8, .6, .4, .36, 0); const geo = new ShapeGeometry(s, 10), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.abs(p.getX(i)) * .5 + p.getY(i) ** 2 * .12); geo.scale(1, 1, 1); geo.computeVertexNormals();
    for (let i = 0; i < n; i++) { const v = i / n * 6.28 + a(), r = a() * .9, f = por(g, geo, new MeshStandardMaterial({ color: cores[i % cores.length], roughness: .5, side: DoubleSide }), Math.cos(v) * r, 2.1, Math.sin(v) * r); f.rotation.set((a() - .5) * .3 + Math.sin(v) * r * .22, -v + 1.57, -Math.cos(v) * r * .22, "YXZ"); f.scale.set(1.05, alto * (.6 + a() * .45), 1.05); }
    encostar(pai, 3.8 * t, 3.8 * t, x, z, 0, y + .012); return g;
  };
  // Folhas largas com cortes, em hastes que se abrem para os lados.
  const costela = (pai, x, z, corVaso, { y = 0, t = 1, n = 9, cores = ["#2f7d46", "#3f9a55", "#256b3c"], semente = 3 } = {}) => {
    const g = grupo(pai, x, y, z, 0, t), a = sorteio(semente * 53), haste = plastico("#4a7a3a", .6); por(g, new LatheGeometry([[0, 0], [1.6, 0], [2, .3], [2.2, 3], [2, 3.1], [1.9, 2.7], [0, 2.6]].map((p) => new Vector2(...p)), 44), plastico(corVaso, .6, .1), 0, 0, 0);
    const s = new Shape(); s.moveTo(0, 0); [[.9, .1, 1.5, .7], [1, .95, 1.45, 1.25], [.95, 1.5, 1.25, 1.85], [.6, 1.95, .7, 2.35], [.2, 2.3, 0, 2.9]].forEach(([x1, y1, x2, y2]) => { s.quadraticCurveTo(x2, y1, x2, y2); s.lineTo(x1 * .62, y2 - .12); }); s.lineTo(0, 2.9); [[-.7, 2.35, -.6, 1.95], [-1.25, 1.85, -.95, 1.5], [-1.45, 1.25, -1, .95], [-1.5, .7, -.9, .1]].forEach(([x1, y1, x2, y2]) => { s.lineTo(x1 * .5, y1 - .05); s.lineTo(x1, y1); s.quadraticCurveTo(x1, y2, x2, y2); }); s.lineTo(0, 0);
    const geo = new ShapeGeometry(s, 6), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -Math.abs(p.getX(i)) * .22 - p.getY(i) ** 2 * .1); geo.computeVertexNormals();
    for (let i = 0; i < n; i++) { const v = i / n * 6.28 + a() * .6, r = 1.6 + a() * 2.2, h = 5 + a() * 4, fx = Math.cos(v) * r, fz = Math.sin(v) * r; k.cabo(g, [[0, 2.6, 0], [fx * .35, 2.6 + h * .5, fz * .35], [fx, 2.6 + h * .82, fz]], .07, haste); const f = por(g, geo, new MeshStandardMaterial({ color: cores[i % cores.length], roughness: .46, side: DoubleSide }), fx, 2.6 + h * .82, fz); f.rotation.set(-1.1 + a() * .3, Math.atan2(fx, fz) + Math.PI, 0, "YXZ"); f.scale.setScalar(.85 + a() * .4); }
    encostar(pai, 4.4 * t, 4.4 * t, x, z, 0, y + .012); return g;
  };
  // Cordão de lâmpadas. pontos: por onde o fio passa. cores: das lâmpadas, em sequência.
  const lampadas = (pai, pontos, n, cores, { r = .3, forca = 1.6, fio = "#1a1a1e" } = {}) => {
    k.cabo(pai, pontos, .05, plastico(fio, .6)); const m = pontos.map((p) => ({ x: p[0], y: p[1], z: p[2] })), em = (t) => { const v = t * (m.length - 1), i = Math.min(m.length - 2, Math.floor(v)), f = v - i, a = m[Math.max(0, i - 1)], b = m[i], c = m[i + 1], d = m[Math.min(m.length - 1, i + 2)], q = (e) => .5 * (2 * b[e] + (c[e] - a[e]) * f + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * f * f + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * f ** 3); return [q("x"), q("y"), q("z")]; };
    const geo = new SphereGeometry(r, 14, 10).scale(1, 1.25, 1); cores.forEach((cor, c) => { const l = Array.from({ length: n }, (_, i) => i).filter((i) => i % cores.length === c).map((i) => { const [x, y, z] = em((i + .5) / n); return [x, y - r * 1.3, z]; }); if (l.length) repetir(pai, geo, luz(cor, forca), l).castShadow = false; });
    repetir(pai, gCaixa(.18, .28, .18, .04), plastico("#2a2a2e", .5), Array.from({ length: n }, (_, i) => { const [x, y, z] = em((i + .5) / n); return [x, y - .2, z]; }));
  };
  // Celular de tela grande, deitado. tela: desenho em 150 x 310.
  const celularNovo = (pai, x, z, giro, tela, { cor = "#17171b", t = 1 } = {}) => { const g = grupo(pai, x, 0, z, giro, t); laje(g, redondo(2.7, 5.6, .42), .3, liso(cor, .2), 0, 0, 0, null, .1, 4); chapa(g, 2.5, 5.36, acesa(impressao(300, 640, tela), .95), 0, .305, 0, { rx: -Math.PI / 2 }); encostar(pai, 2.8, 5.8, x, z, giro); return g; };
  const prateleira = (pai, w, x, y, z, map, { d = 4.6, h = .7 } = {}) => { k.bloco(pai, w, h, d, mapa(map, .5), x, y, z + d / 2, 18, .08); return y + h; };
  // Fone com microfone, deitado na mesa.
  const fone = (pai, x, z, giro, { cor = "#1b1c20", detalhe = "#5ad13a", micro = true, t = 1 } = {}) => {
    const g = grupo(pai, x, 0, z, giro, t), m = plastico(cor, .4, .05), e = plastico("#101013", .8), d = plastico(detalhe, .4);
    const arco = por(g, new TorusGeometry(2.7, .28, 14, 60, Math.PI), m, 0, .9, 0); arco.rotation.x = -Math.PI / 2 + .12; arco.scale.set(1, 1.12, 1); const faixa = por(g, new TorusGeometry(2.5, .22, 12, 50, Math.PI * .6), e, 0, .92, -.1); faixa.rotation.set(-Math.PI / 2 + .12, 0, Math.PI * .2); faixa.scale.set(1, 1.12, 1);
    [-1, 1].forEach((l) => { const c = grupo(g, l * 2.55, 1.1, .5); c.rotation.z = l * .22; c.rotation.y = l * -.1; const a = tubo(c, 1.35, .7, m, l * .35, 0, 0, null, 1.35, .25); a.rotation.z = -l * Math.PI / 2; const b = tubo(c, 1.3, .55, e, 0, 0, 0, null, 1.3, .24); b.rotation.z = l * Math.PI / 2; const f = tubo(c, .8, .06, d, l * 1.02, 0, 0); f.rotation.z = -l * Math.PI / 2; });
    if (micro) { k.cabo(g, [[-3.1, .8, .8], [-3.4, .6, 2.2], [-2.6, .5, 3.6], [-1.5, .5, 4.2]], .1, m); tubo(g, .22, .6, e, -1.6, .5, 4.1, null, .22, .08).rotation.set(0, 0, -1.1); } encostar(pai, 6, 5, x, z, giro); return g;
  };
  const vela = (pai, x, z, h, { cor = "#efe3c8", r = .7, y = 0 } = {}) => { const g = grupo(pai, x, y, z); tubo(g, r, h, new MeshStandardMaterial({ color: cor, roughness: .6, emissive: "#ff9a3c", emissiveIntensity: .22 }), 0, 0, 0, null, r * .98, .1); tubo(g, .04, .3, liso("#2a1a10"), 0, h, 0); const f = por(g, new SphereGeometry(.17, 12, 10).scale(1, 2.1, 1), luz("#ffc05a", 3), 0, h + .5, 0); f.castShadow = false; encostar(pai, r * 2.2, r * 2.2, x, z, 0, y + .012); return g; };
  // Desenho colado em pé em uma base, como as fotos de porta-retrato.
  const retrato = (pai, x, z, giro, map, { w = 4.2, h = 5.4, moldura = "#e9e2d2", y = 0 } = {}) => { const g = grupo(pai, x, y, z, giro); g.rotation.x = -.16; caixa(g, w, h, .26, plastico(moldura, .5), 0, 0, 0, null, .08); chapa(g, w - .6, h - .6, mapa(map, .4), 0, h / 2, .136); encostar(pai, w, 1.4, x, z - .3, giro, y + .012); return g; };
  // Fim do cabo que some atrás da TV fina. x e z: onde ela está.
  const atras = (x, z) => [[x, .19, z + 1.6], [x + .3, .19, z - 1], [x + .5, 1.6, z - 2.4], [x + .5, 4.4, z - 2.6]];
  return { ...k, tvFina, clarao, barraDeSom, capas, lata, espada, costela, lampadas, celularNovo, prateleira, fone, vela, retrato, atras, DoubleSide, FONTE };
}
