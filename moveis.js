// Móveis, objetos e texturas dos cômodos onde os consoles ficam (pasta comodos), com desenhos próprios.
// Medidas iguais às dos consoles (1 unidade tem uns 2 cm). A mesa fica em y = 0 e o console, no centro.
import { Group, PlaneGeometry, LatheGeometry, SphereGeometry, ShapeGeometry, CylinderGeometry, TorusGeometry, IcosahedronGeometry, mergeGeometries, MeshStandardMaterial, RepeatWrapping, Shape, Vector2, Vector3, DoubleSide } from "./lib/three.js";
import { textura, esfumado, redondo, circulo, comFuros, sorteio } from "./pecas.js";

const FONTE = "Gabarito, system-ui, sans-serif", mais = (a, b, v) => a + (b - a) * v;

// ---------- Texturas ----------

const repetida = (t) => { t.wrapS = t.wrapT = RepeatWrapping; return t; };
// Textura em tamanho real: uma repetição a cada u x v unidades, seja qual for o tamanho da peça.
function medida(g, u, v = u) {
  const p = g.attributes.position, n = g.attributes.normal, t = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z, a, b, c] = [p.getX(i), p.getY(i), p.getZ(i), Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))];
    if (b >= a && b >= c) t.setXY(i, x / u, -z / v); else if (c >= a) t.setXY(i, x / u, y / v); else t.setXY(i, z / u, y / v);
  }
  return g;
}
// Tampo de tábuas: veios compridos, manchas e uma fresta entre as tábuas. Emenda nas bordas ao repetir.
export const tabuas = ({ cores, escuro, claro, n = 4, semente = 3, fresta = .8 }) => repetida(textura(1536, 1536, (g, w, h) => {
  const a = sorteio(semente * 71), alto = h / n;
  for (let i = 0; i < n; i++) {
    const y0 = i * alto;
    g.save(); g.beginPath(); g.rect(0, y0, w, alto); g.clip();
    g.globalAlpha = 1; g.fillStyle = cores[i % cores.length]; g.fillRect(0, y0, w, alto);
    for (let k = 0; k < 14; k++) { g.globalAlpha = .05 + a() * .1; g.fillStyle = a() > .5 ? escuro : claro; const l = w * (.3 + a() * .5); g.beginPath(); g.ellipse(a() * w, y0 + a() * alto, l / 2, 8 + a() * 34, 0, 0, 7); g.fill(); }
    for (let k = 0; k < 120; k++) {
      const y = y0 + a() * alto, f = a() * 7, o = 1.5 + a() * 9, m = 1 + Math.floor(a() * 2), m2 = 3 + Math.floor(a() * 4);
      g.strokeStyle = a() > .36 ? escuro : claro; g.globalAlpha = .04 + a() * .15; g.lineWidth = .8 + a() * 3;
      g.beginPath(); for (let x = 0; x <= w; x += 24) { const v = x / w * Math.PI * 2; g.lineTo(x, y + Math.sin(v * m + f) * o + Math.sin(v * m2 + f * 2) * 2.2); } g.stroke();
    }
    g.fillStyle = escuro; for (let k = 0; k < 420; k++) { g.globalAlpha = .12 + a() * .3; g.fillRect(a() * w, y0 + a() * alto, 5 + a() * 26, 1.2); }
    g.globalAlpha = fresta; g.fillStyle = "#120904"; g.fillRect(0, y0, w, 3); g.globalAlpha = .3 * fresta; g.fillStyle = claro; g.fillRect(0, y0 + 3, w, 2);
    g.restore();
  }
}));
// Parede pintada: cor lisa com as marcas leves do rolo.
export const pintura = (cor, semente = 5) => repetida(textura(512, 512, (g, w) => {
  const a = sorteio(semente * 13); g.fillStyle = cor; g.fillRect(0, 0, w, w);
  for (let i = 0; i < 5200; i++) { g.fillStyle = a() > .5 ? "#ffffff" : "#000000"; g.globalAlpha = .006 + a() * .012; g.fillRect(a() * w, a() * w, 1 + a() * 3, 1 + a() * 3); }
}));
export const impressao = (w, h, desenhar) => textura(w, h, (g) => { g.lineJoin = g.lineCap = "round"; g.textAlign = "center"; g.textBaseline = "middle"; desenhar(g, w, h); });
export const escrever = (g, texto, x, y, largura, corpo, cor, peso = 800) => { do { g.font = `${peso} ${corpo}px ${FONTE}`; corpo -= 2; } while (g.measureText(texto).width > largura); g.fillStyle = cor; g.fillText(texto, x, y); };

// ---------- Móveis e objetos ----------

/** Junta as funções de móveis em volta do kit de peças. */
export function mobilia(k) {
  const { por, repetir, caixa, tubo, laje, plastico, liso, metal, luz, gCaixa, gTubo } = k;
  const mapa = (map, roughness = .6, extra) => new MeshStandardMaterial({ map, roughness, ...extra });
  const acesa = (map, forca = 1) => new MeshStandardMaterial({ color: "#000000", roughness: .5, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: forca });
  const deitado = (m) => { m.rotation.x = Math.PI / 2; return m; };
  const grupo = (pai, x = 0, y = 0, z = 0, giro = 0, t = 1) => { const g = new Group(); g.position.set(x, y, z); g.rotation.y = giro; g.scale.setScalar(t); pai.add(g); return g; };
  const chapa = (pai, w, h, m, x, y, z, { rx = 0, ry = 0, rz = 0, sombra = false } = {}) => { const c = por(pai, new PlaneGeometry(w, h), m, x, y, z); c.rotation.set(rx, ry, rz); c.castShadow = sombra; return c; };
  const bloco = (pai, w, h, d, m, x, y, z, u = 24, r = .12) => por(pai, medida(gCaixa(w, h, d, r), u), m, x, y, z);
  // Mancha de sombra onde o objeto encosta.
  const mancha = mapa(esfumado(128, 24, 11, "#0b0503"), 1, { transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });
  const encostar = (pai, w, d, x, z, giro = 0, y = .01) => chapa(pai, w * 1.55, d * 1.55, mancha, x, y, z, { rx: -Math.PI / 2, rz: giro });

  const parede = (pai, map, { z = -23, u = 24, v = u, rough = .92 } = {}) => { const m = por(pai, medida(new PlaneGeometry(150, 70), u, v), mapa(map, rough), 0, 28, z); m.castShadow = false; return m; };
  // Mesa encostada na parede, com a borda e as gavetas na frente.
  const mesa = (pai, map, { frente = 12.5, fundo = -23, borda = map, baixo = "#3a2115", rough = .42, u = 24, puxador = "#c9a24a", gavetas = [-13, 13] } = {}) => {
    const d = frente - fundo, meio = (frente + fundo) / 2;
    bloco(pai, 120, 1.15, d, mapa(map, rough), 0, -1.15, meio, u, .22);
    const corpo = plastico(baixo, .6, .05); caixa(pai, 116, 14, d - 2, corpo, 0, -15.2, meio, null, .05);
    gavetas.forEach((x) => { caixa(pai, 24, 5.4, .3, corpo, x, -7.4, frente - 1, null, .12); tubo(pai, .5, .7, metal(puxador, .3), x, -4.6, frente - .8).rotation.x = Math.PI / 2; });
    return borda;
  };
  const quadro = (pai, w, h, map, x, y, z, { moldura = null, giro = 0, rough = .7 } = {}) => {
    const g = grupo(pai, x, y, z); g.rotation.z = giro;
    if (moldura) { const m = laje(g, comFuros(redondo(w + 1, h + 1, .12), redondo(w - .1, h - .1, .05)), .5, moldura, 0, 0, 0, null, .1); m.rotation.x = Math.PI / 2; }
    chapa(g, w, h, mapa(map, rough), 0, 0, .12);
    return g;
  };
  const janela = (pai, w, h, x, y, z, vista, { cor = "#f1ece0", forca = 1, travessa = .5, peitoril = true } = {}) => {
    const g = grupo(pai, x, y, z), m = plastico(cor, .5, .04);
    chapa(g, w, h, acesa(vista, forca), 0, h / 2, .1);
    [-w / 2, 0, w / 2].forEach((a, i) => caixa(g, i === 1 ? .5 : .8, h + .8, .7, m, a, -.4, .3, null, .08));
    [0, h * travessa, h].forEach((b, i) => caixa(g, w + .8, i === 1 ? .45 : .8, .72, m, 0, b - .4, .3, null, .08));
    if (peitoril) caixa(g, w + 2.4, .5, 2, m, 0, -.9, .9, null, .12);
    return g;
  };
  // Cortina de pano: uma chapa ondulada.
  const cortina = (pai, w, h, x, y, z, m, { pregas = 6, fundo = .8 } = {}) => {
    const geo = new PlaneGeometry(w, h, pregas * 12, 6), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const a = p.getX(i) / w * Math.PI * 2 * pregas, b = .5 - p.getY(i) / h; p.setZ(i, (Math.sin(a) + Math.sin(a * .5 + 1) * .35) * fundo * (.55 + b * .45)); }
    geo.computeVertexNormals();
    const c = por(pai, medida(geo, 10), m, x, y + h / 2, z); return c;
  };

  // Vidro abaulado da TV.
  const vidro = (w, h, abaulado) => {
    const g = new PlaneGeometry(w, h, 22, 16), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const a = p.getX(i) / w * 2, b = p.getY(i) / h * 2; p.setZ(i, abaulado * (1 - (a * a + b * b) / 2)); }
    g.computeVertexNormals(); return g;
  };
  /** TV de tubo. tela: [largura, altura, x, y do centro]. A frente fica em z = 0 e o tubo vai para trás. */
  const televisor = (pai, telaAcesa, { x, y = 0, z, giro = 0, w, h, d, tela: [tw, th, tx, ty], corpo, aro = plastico("#1b1b1f", .5), miolo = plastico("#101013", .45), canto = 1, abaulado = .55, grossura = 1.5, quina = .3, tubo: rabo = [.76, .72] }) => {
    const g = grupo(pai, x, y, z, giro);
    const veio = (peca) => { if (corpo.map) medida(peca.geometry, 16); return peca; }; // caixa de madeira
    const emPe = (forma, prof, m, zz, q, voltas) => { const f = laje(g, forma, prof, m, 0, h / 2, zz, null, q, voltas); f.rotation.x = Math.PI / 2; return m === corpo ? veio(f) : f; };
    const furo = (sobra, r) => redondo(tw + sobra, th + sobra, r, tx, h / 2 - ty);
    emPe(comFuros(redondo(w, h, canto), furo(1.1, 1.15)), grossura, corpo, -grossura, quina, 6);
    emPe(comFuros(furo(1.3, 1.2), furo(.1, .95)), .7, aro, -1.05, .16, 4);
    emPe(comFuros(furo(.8, 1.1), furo(-.35, .85)), .3, miolo, -1.15, .1, 3);
    const v = por(g, vidro(tw + .3, th + .3, abaulado), telaAcesa, tx, ty, -1.35); v.castShadow = false;
    veio(caixa(g, w - .25, h - .25, d * .42, corpo, 0, .12, -Math.max(grossura, 1.5) - d * .21 + .04, null, .5));
    caixa(g, w * rabo[0], h * rabo[1], d * .58, corpo, 0, h * .1, -grossura - d * .62, null, .7);
    encostar(pai, w * .96, d * .8, x + Math.sin(giro) * -d * .4, z - Math.cos(giro) * d * .4, giro, y + .012);
    return g;
  };
  const grade = (pai, n, x, y, z, { passo = .24, w = .11, h = 1, m = liso("#0c0c0f", .9), emLinha = true, x0 = x } = {}) => repetir(pai, gCaixa(w, h, .05, .01), m, Array.from({ length: n }, (_, i) => (emLinha ? [x + i * passo, y, z] : [x0, y + i * passo, z])));
  // Tomadas de áudio e vídeo com os plugues coloridos encaixados.
  // Cada plugue tem um fio fino; eles se juntam em um cabo só. lado: para onde o cabo cai. Devolve os últimos pontos do cabo, no mundo.
  const mundo = (g, ...p) => { g.updateWorldMatrix(true, false); return g.localToWorld(new Vector3(...p)).toArray(); };
  // Ficam em uma camada só deles, que some com o cabo quando o modelo tem tela própria. As tomadas continuam na TV.
  const plugues = (pai, x, y, z, cores, lado = 1) => {
    const pinos = grupo(k.pluguesDaTv ??= k.camada(0, 0), 0, 0, 0); pai.updateWorldMatrix(true, false); pinos.applyMatrix4(pai.matrixWorld);
    const meio = x + (cores.length - 1) * .31, junta = [meio + lado * 1.1, y - 1.05, z + 2.5], preto = plastico("#1b1a1e", .5);
    cores.forEach((c, i) => {
      const px = x + i * .62; deitado(tubo(pai, .26, .06, liso("#0b0b0d", .6), px, y, z)); deitado(tubo(pinos, .2, .8, plastico(c, .4, .03), px, y, z + .03, null, .2, .05)); deitado(tubo(pinos, .1, .4, preto, px, y, z + .8));
      k.cabo(pinos, [[px, y, z + 1.1], [px, y - .05, z + 1.5], [mais(px, junta[0], .55), y - .5, z + 2.1], [junta[0] + (i - 1) * .1, junta[1] + .1, junta[2] - .1]], .08, preto);
    });
    caixa(pinos, .42, .3, .5, preto, junta[0], junta[1] - .15, junta[2], null, .1);
    return [[junta[0] + lado * .9, Math.max(junta[1] - .55, .2), junta[2] + .8], junta].map((p) => mundo(pai, ...p));
  };
  // Controle na mesa. sai: [altura, distância] de onde o fio sai por trás. Devolve os últimos pontos do fio.
  // Fica em uma camada só dele, para outro modelo de console poder trocar pelo seu.
  const controle = (pai, montar, x, z, giro, t, [y, d], opcoes) => { const c = k.camada(0, 0); k.controleDaMesa = { camada: c, lugar: [x, z, giro, t] }; const g = grupo(c, x, 0, z, giro, t); montar({ ...k, grupo, encostar, chapa, acesa, mapa }, g, opcoes); return [[0, y * .8, -d - 1.6], [0, y, -d - .5], [0, y, -d + .1]].map((p) => mundo(g, ...p)); };

  // Luminária de mesa articulada, com a cúpula acesa por dentro.
  const luminaria = (pai, x, z, { cor = "#6b4a96", giro = 0, luzCor = "#ffd58a" } = {}) => {
    const g = grupo(pai, x, 0, z, giro), m = plastico(cor, .32, .03), aco = metal("#c9b6a0", .3);
    tubo(g, 2.1, .55, m, 0, 0, 0, null, 2.2, .25); tubo(g, .4, .5, m, 0, .5, 0); encostar(pai, 4.2, 4.2, x, z);
    const haste = (x1, y1, x2, y2, zz) => { const l = Math.hypot(x2 - x1, y2 - y1), t = tubo(g, .13, l, aco, x1, y1, zz); t.rotation.z = -Math.atan2(x2 - x1, y2 - y1); };
    [-.22, .22].forEach((zz) => { haste(0, .8, -1.5, 7, zz); haste(-1.5, 7, 3, 12, zz); });
    [[0, .9], [-1.5, 7], [3, 12]].forEach(([a, b]) => { const j = tubo(g, .36, .8, m, a, b, -.4); j.rotation.x = Math.PI / 2; });
    const c = grupo(g, 3.2, 11.8, 0); c.rotation.z = .42;
    const casca = (pontos, mat) => { const s = por(c, new LatheGeometry(pontos.map((p) => new Vector2(...p)), 48), mat, 0, 0, 0); return s; };
    casca([[2.76, -2.74], [2.3, -2.25], [1.85, -1.62], [1.25, -.55], [.9, .1], [.5, .3]], m);
    casca([[.3, 0], [1.1, -.6], [1.7, -1.6], [2.68, -2.72]], luz(luzCor, 1.3)).castShadow = false;
    const beira = por(c, new TorusGeometry(2.73, .06, 10, 60), m, 0, -2.74, 0); beira.rotation.x = Math.PI / 2;
    tubo(c, .6, .8, m, 0, .2, 0); const l = por(c, new SphereGeometry(.95, 24, 16), luz(luzCor, 2.4), 0, -1.6, 0); l.castShadow = false;
    return g;
  };
  const livros = (pai, x, z, giro, lista) => {
    const g = grupo(pai, x, 0, z, giro); let y = 0;
    lista.forEach(([cor, w, h, titulo, torto = 0, tinta = "#ffe6b0"]) => {
      const b = grupo(g, 0, y, 0, torto), c = plastico(cor, .55, .05);
      caixa(b, w, .14, 5.6, c, 0, 0, 0, null, .05); caixa(b, w, .14, 5.6, c, 0, h - .14, 0, null, .05); caixa(b, w, h, .3, c, 0, 0, 2.7, null, .1);
      caixa(b, w - .5, h - .3, 5.2, liso("#eadfc8", .9), 0, .15, -.1, null, .02);
      k.letreiro(b, titulo, h * .52, tinta, 0, h / 2, 2.858, { de: "frente", espaco: 3 }); [-1, 1].forEach((l) => caixa(b, .16, h + .01, .02, liso(tinta, .5), l * (w / 2 - .45), 0, 2.85, null, .005));
      y += h;
    });
    encostar(pai, 6.6, 5.8, x, z, giro); return g;
  };
  // Pote com lápis de cor.
  const lapis = (pai, x, z, cor, cores) => {
    const g = grupo(pai, x, 0, z), m = plastico(cor, .5, .05);
    por(g, new LatheGeometry([[0, 0], [1.05, 0], [1.1, .1], [1.1, 2.9], [1, 2.95], [.95, 2.8], [.95, .3], [0, .3]].map((p) => new Vector2(...p)), 32), m, 0, 0, 0);
    cores.forEach((c, i) => { const a = i / cores.length * 6.28, l = grupo(g, Math.cos(a) * .3, .4, Math.sin(a) * .3); l.rotation.set(Math.sin(a) * .2, 0, -Math.cos(a) * .2); tubo(l, .16, 3.6 + (i % 3) * .35, plastico(c, .4, .02), 0, 0, 0, null, .16, .01); const p = por(l, new CylinderGeometry(.03, .16, .5, 14), liso("#e8c79a", .7), 0, 3.85 + (i % 3) * .35, 0); p.castShadow = false; });
    encostar(pai, 2.3, 2.3, x, z); return g;
  };
  // Folhas presas em ramos que caem da prateleira ou do vaso. ramos: [x, y, z, desce, folhas].
  const folhagem = (pai, ramos, cores, { tam = 1, semente = 9, abre = 1 } = {}) => {
    const s = new Shape(); s.moveTo(0, 0); s.bezierCurveTo(.75, .1, .85, -.95, 0, -1.7); s.bezierCurveTo(-.85, -.95, -.75, .1, 0, 0);
    const geo = new ShapeGeometry(s, 8), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -Math.abs(p.getX(i)) * .35 - p.getY(i) * p.getY(i) * .12); geo.computeVertexNormals();
    const a = sorteio(semente * 37), listas = cores.map(() => []);
    ramos.forEach(([x, y, z, desce, n], r) => { for (let i = 0; i < n; i++) { const t = i / n, l = i % 2 ? 1 : -1; listas[Math.floor(a() * cores.length)].push([x + Math.sin(t * 5 + r) * .8 * abre + l * .45, y - t * desce, z + (a() - .3) * 1.4, (a() - .5) * 1.3 + l * .3, (a() - .5) * .8 - .15, l * (.5 + a() * .7), tam * (.7 + a() * .55)]); } });
    listas.forEach((l, i) => { if (l.length) repetir(pai, geo, new MeshStandardMaterial({ color: cores[i], roughness: .5, side: DoubleSide }), l); });
  };
  const vaso = (pai, x, y, z, m, t = 1) => { const v = por(pai, new LatheGeometry([[0, 0], [1.1, 0], [1.5, 1.6], [1.8, 2.3], [1.85, 2.6], [1.65, 2.6], [1.5, 2.2], [0, 2.1]].map((q) => new Vector2(...q)), 40), m, x, y, z); v.scale.setScalar(t); return v; };
  // Rádio-relógio com os números acesos.
  const relogio = (pai, x, z, giro, hora, { cor = "#2a2629", luzCor = "#ff3b26", y = 0 } = {}) => {
    const g = grupo(pai, x, y, z, giro), DIG = { 0: "1110111", 1: "0010010", 2: "1011101", 3: "1011011", 4: "0111010", 5: "1101011", 6: "1101111", 7: "1010010", 8: "1111111", 9: "1111011" };
    k.perfil(g, [[1.5, 0], [1.15, 2], [.9, 2.2], [-1.5, 2.2], [-1.6, 0]], 5, plastico(cor, .4, .04), 0, 0, 0, null, .14);
    const t = textura(420, 150, (c, w, h) => {
      c.fillStyle = "#120304"; c.fillRect(0, 0, w, h); c.fillStyle = "#ffffff"; let px = 40;
      [...hora].forEach((d) => { if (d === ":") { c.fillRect(px, 52, 10, 12); c.fillRect(px, 90, 10, 12); px += 32; return; } const s = DIG[d]; [[8, 24, 44, 9], [0, 32, 9, 40], [51, 32, 9, 40], [8, 70, 44, 9], [0, 80, 9, 40], [51, 80, 9, 40], [8, 116, 44, 9]].forEach(([a, b, l, z2], i) => { if (s[i] === "1") c.fillRect(px + a, b, l, z2); }); px += 78; });
    });
    const m = new MeshStandardMaterial({ color: "#0a0506", roughness: .2, emissive: luzCor, emissiveMap: t, emissiveIntensity: 1.6 });
    chapa(g, 3.9, 1.35, m, 0, 1.02, 1.44, { rx: -.172 });
    repetir(g, gCaixa(.62, .12, .4, .04), plastico("#8d8a90", .4), [-1.6, -.8, 0, .8, 1.6].map((a) => [a, 2.18, .1])); encostar(pai, 5, 3.2, x, z, giro, y + .012); return g;
  };
  // ---------- Objetos de época ----------
  const torno = (pai, pontos, m, x = 0, y = 0, z = 0, voltas = 40) => por(pai, new LatheGeometry(pontos.map((p) => new Vector2(...p)), voltas), m, x, y, z);
  // Abajur de cerâmica com cúpula de pano, clara por dentro.
  const abajur = (pai, x, z, { base = "#8a4a22", pano = "#ffb45e", forca = 1.1, t = 1, y = 0 } = {}) => {
    const g = grupo(pai, x, y, z, 0, t), m = plastico(base, .25, .02);
    torno(g, [[0, 0], [1.9, 0], [2, .3], [1.2, .7], [1.5, 1.6], [1.9, 2.8], [1.5, 4.3], [.7, 5.2], [.45, 5.6], [.4, 6.6], [0, 6.6]], m);
    const luzPano = textura(64, 256, (c, w, h) => { const d = c.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#5a2c10"); d.addColorStop(.35, "#c98444"); d.addColorStop(.75, "#fff0c8"); d.addColorStop(1, "#d99c58"); c.fillStyle = d; c.fillRect(0, 0, w, h); });
    const cupula = por(g, new CylinderGeometry(2.3, 3.9, 4.6, 48, 1, true), new MeshStandardMaterial({ color: pano, roughness: .9, emissive: pano, emissiveMap: luzPano, emissiveIntensity: forca, side: DoubleSide }), 0, 8.2, 0); cupula.castShadow = false;
    [[2.3, 10.5], [3.9, 5.9]].forEach(([r, h]) => { por(g, new TorusGeometry(r, .09, 8, 60), plastico("#6b3a1c", .6), 0, h, 0).rotation.x = Math.PI / 2; });
    encostar(pai, 4 * t, 4 * t, x, z, 0, y + .012); return g;
  };
  // Antena em V, com um chumaço de palha de aço em cada ponta para "melhorar" o sinal.
  const antena = (pai, x, y, z, { t = 1, palha = false, base = "#1c1b1f" } = {}) => {
    const g = grupo(pai, x, y, z, 0, t); torno(g, [[0, 0], [1.4, 0], [1.4, .3], [.8, .9], [0, 1]], plastico(base, .4));
    [-1, 1].forEach((l) => { const h = grupo(g, l * .25, .7, 0); h.rotation.z = -l * .5; [[.09, 4.2, 0], [.06, 4, 4], [.035, 2.6, 7.8]].forEach(([r, c, b]) => tubo(h, r, c, metal("#dfe3e8", .18), 0, b, 0));
      if (palha) { const geo = new IcosahedronGeometry(.62, 4), p = geo.attributes.position, a = sorteio(7 + l); for (let i = 0; i < p.count; i++) { const s = .72 + a() * .5; p.setXYZ(i, p.getX(i) * s, p.getY(i) * s, p.getZ(i) * s); } geo.computeVertexNormals(); por(h, geo, metal("#8f949b", .55), 0, 10.4, 0); } });
    return g;
  };
  // Toalhinha de crochê.
  const croche = (pai, r, x, y, z) => {
    const map = textura(512, 512, (g, w) => { g.translate(w / 2, w / 2); g.strokeStyle = g.fillStyle = "#fff8ea"; const n = 24;
      for (let i = 0; i < n; i++) { g.save(); g.rotate(i / n * 6.283); g.lineWidth = 5; g.beginPath(); g.arc(0, -212, 27, Math.PI * .95, Math.PI * 2.05); g.stroke(); g.beginPath(); g.arc(0, -176, 21, 0, 7); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(0, -150); g.lineTo(-13, -110); g.moveTo(0, -150); g.lineTo(13, -110); g.stroke(); g.beginPath(); g.ellipse(0, -88, 7, 17, 0, 0, 7); g.fill(); g.restore(); }
      [152, 108, 66].forEach((c) => { g.lineWidth = 8; g.beginPath(); g.arc(0, 0, c, 0, 7); g.stroke(); }); g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.beginPath(); g.arc(Math.cos(a) * 34, Math.sin(a) * 34, 6, 0, 7); g.fill(); } });
    // A parte que passa da borda da TV cai para a frente.
    const geo = new PlaneGeometry(r * 2, r * 2, 2, 60).rotateX(-Math.PI / 2), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const passa = p.getZ(i) + z + .25; if (passa > 0) { const a = Math.min(passa / .3, Math.PI / 2), resto = Math.max(0, passa - .3 * Math.PI / 2); p.setZ(i, -z - .25 + Math.sin(a) * .3); p.setY(i, -(1 - Math.cos(a)) * .3 - resto); } }
    geo.computeVertexNormals(); return por(pai, geo, mapa(map, .95, { alphaTest: .35, side: DoubleSide }), x, y, z);
  };
  // Telefone de disco.
  const telefone = (pai, x, z, giro, cor) => {
    const g = grupo(pai, x, 0, z, giro), m = plastico(cor, .22, .02), escuro = liso("#17171a", .4);
    k.perfil(g, [[3.2, 0], [3.1, .7], [1, 2.6], [-1.6, 3], [-2.6, 2.6], [-3, 0]], 7, m, 0, 0, 0, null, .35);
    const d = grupo(g, 0, 1.72, 2.02); d.rotation.x = .74; tubo(d, 2.05, .12, liso("#f3efe4", .4), 0, 0, 0); laje(d, comFuros(circulo(1.95), ...Array.from({ length: 10 }, (_, i) => { const a = .5 + i * .52; return circulo(.3, Math.cos(a) * 1.4, -Math.sin(a) * 1.4); })), .14, m, 0, .14, 0, null, .03); tubo(d, .72, .06, liso("#f3efe4", .4), 0, .28, 0);
    [-1, 1].forEach((l) => { caixa(g, .5, .9, 1.6, m, l * 2.1, 2.7, -1.4, null, .15); const c = grupo(g, l * 3.5, 3.5, -1.4); torno(c, [[0, -.5], [1.1, -.5], [1.25, -.1], [.9, .7], [0, .9]], m); });
    k.perfil(g, [[.55, 0], [.5, .8], [-.5, .8], [-.55, 0]], 6.4, m, 0, 3.7, -1.4, null, .22);
    k.cabo(g, Array.from({ length: 90 }, (_, i) => { const t = i / 89, a = i * 1.1; return [-3.6 - Math.sin(t * 3.1) * 1.6 + Math.cos(a) * .24, 3 - t * 2.8 + Math.sin(t * 3.14) * -.4 + .25, -1.2 + t * 2.6 + Math.sin(a) * .24]; }), .08, escuro);
    encostar(pai, 7.4, 6.6, x, z, giro); return g;
  };
  // Cartuchos soltos na mesa. lista: [x, z, giro, y].
  const cartuchos = (pai, w, h, d, cor, map, lista) => lista.forEach(([x, z, giro, y = 0]) => { const g = grupo(pai, x, y, z, giro); caixa(g, w, h, d, plastico(cor, .45), 0, 0, 0, null, .1); chapa(g, w * .8, d * .66, map[lista.findIndex((l) => l[0] === x && l[1] === z) % map.length], 0, h + .006, d * .08, { rx: -Math.PI / 2 }); if (!y) encostar(pai, w, d, x, z, giro); });
  const selo = (titulo, fundo, cor, enfeite) => mapa(impressao(360, 300, (g, w, h) => { g.fillStyle = fundo; g.fillRect(0, 0, w, h); enfeite(g, w, h); g.fillStyle = "#000000a0"; g.fillRect(0, 0, w, 74); escrever(g, titulo, w / 2, 40, w * .86, 52, cor); }), .4);

  // Blocos de montar. lista: [x, y, z, pinos na largura, pinos no fundo, cor].
  const blocos = (pai, x, z, giro, lista) => { const g = grupo(pai, x, 0, z, giro), P = .95; lista.forEach(([bx, by, bz, nx, nz, cor]) => { const m = plastico(cor, .22, .02); caixa(g, nx * P - .04, 1.1, nz * P - .04, m, bx * P + nx * P / 2, by * 1.1, bz * P + nz * P / 2, null, .05); repetir(g, gTubo(.3, .22, .3, .05), m, Array.from({ length: nx * nz }, (_, i) => [(bx + .5 + i % nx) * P, by * 1.1 + 1.09, (bz + .5 + Math.floor(i / nx)) * P])); }); encostar(pai, 4.4, 3.4, x + 1.6, z + 1, giro); };
  // Robô de lata, de dar corda.
  const robo = (pai, x, z, giro, { cor = "#c9382e", clara = "#d9dde2" } = {}) => {
    const g = grupo(pai, x, 0, z, giro), m = plastico(cor, .28, .02), n = metal(clara, .25), y = luz("#ffd23f", .9);
    [-.75, .75].forEach((l) => { caixa(g, 1.2, .6, 1.9, m, l, 0, .15, null, .12); caixa(g, .8, 1.5, .9, n, l, .55, 0, null, .08); tubo(g, .3, .5, n, l * 2.55, 4.4, 0).rotation.z = Math.PI / 2 * -Math.sign(l); caixa(g, .6, 2.3, .7, m, l * 2.75, 2.4, 0, null, .15); laje(g, comFuros(circulo(.5), circulo(.24)), .4, n, l * 2.75, 1.9, 0, null, .05); });
    caixa(g, 3, 3, 1.9, m, 0, 2, 0, null, .16); caixa(g, 2.2, 1.4, .14, liso("#f3efe4", .4), 0, 2.9, .95, null, .05); [[-.6, "#2f7de0"], [0, "#ffd23f"], [.6, "#35b25a"]].forEach(([a, c]) => { deitado(tubo(g, .22, .16, liso(c, .2), a, 3.6, 1.02)); }); deitado(tubo(g, .16, .1, liso("#e23b2e", .3), -.5, 3.12, 1.02)); caixa(g, .8, .08, .1, liso("#1b1b1f"), .4, 3.1, 1.02, null, .02);
    tubo(g, .5, .4, n, 0, 5, 0); caixa(g, 2.2, 1.7, 1.7, n, 0, 5.35, 0, null, .2); [-.5, .5].forEach((a) => { deitado(tubo(g, .34, .16, liso("#1b1b1f"), a, 6.35, .82)); deitado(tubo(g, .2, .1, y, a, 6.35, .94)); }); repetir(g, gCaixa(.1, .36, .06, .01), liso("#1b1b1f"), [-.4, -.2, 0, .2, .4].map((a) => [a, 5.62, .86]));
    tubo(g, .07, 1, n, 0, 7, 0); por(g, new SphereGeometry(.2, 16, 12), luz("#ff3b26", .9), 0, 8.1, 0); encostar(pai, 4.6, 3, x, z, giro); return g;
  };
  // Bolinhas de gude. lista: [x, z, raio, cor].
  const gudes = (pai, lista) => lista.forEach(([x, z, r, cor]) => { por(pai, new SphereGeometry(r, 28, 20), new MeshStandardMaterial({ roughness: .06, map: textura(128, 64, (g, w, h) => { g.fillStyle = "#e9f4ee"; g.fillRect(0, 0, w, h); g.strokeStyle = cor; g.lineWidth = 15; [10, 52, 96].forEach((a) => { g.beginPath(); g.moveTo(a, -4); g.bezierCurveTo(a + 34, h * .3, a - 24, h * .6, a + 22, h + 4); g.stroke(); }); }) }), x, r, z).rotation.set(x, z, x * z); encostar(pai, r * 2, r * 2, x, z); });
  const caderno = (pai, x, z, giro, map, { w = 8.6, d = 11, espiral = "#b9bec6" } = {}) => { const g = grupo(pai, x, 0, z, giro); caixa(g, w, .34, d, liso("#f6f1e4", .8), 0, 0, 0, null, .02); chapa(g, w, d, mapa(map, .7), 0, .345, 0, { rx: -Math.PI / 2 }); if (espiral) for (let i = 0; i < 17; i++) por(g, new TorusGeometry(.26, .035, 6, 20), metal(espiral, .3), -w / 2 + .05, .22, -d / 2 + .7 + i * (d - 1.4) / 16); encostar(pai, w, d, x, z, giro); return g; };

  // Rádio-gravador de duas caixas.
  const radio = (pai, x, z, giro, { cor = "#22222a", detalhe = "#e2457a" } = {}) => {
    const g = grupo(pai, x, 0, z, giro), m = plastico(cor, .42), n = metal("#c9ced6", .3), W = 15, H = 7.6;
    caixa(g, W, H, 3.4, m, 0, 0, -1.7, null, .45); encostar(pai, W, 3.8, x, z - 1.6, giro);
    [-5, 5].forEach((a) => { deitado(laje(g, comFuros(circulo(2.15), circulo(1.95)), .16, n, a, 3.1, 0, null, .04)); deitado(tubo(g, 1.95, .1, liso("#101014", .9), a, 3.1, -.02, null, 1.95, .02)); const c = torno(g, [[0, -.3], [.6, -.25], [1.8, .1]], plastico("#2c2c34", .6), a, 3.1, .12); deitado(c); deitado(tubo(g, .5, .12, n, a, 3.1, .02, null, .5, .05)); [...Array(5)].forEach((_, i) => deitado(por(g, new TorusGeometry(.6 + i * .32, .022, 6, 44), n, a, 3.1, .2)).rotation.set(0, 0, 0)); });
    caixa(g, 4.5, 3.1, .24, plastico("#34343e", .35), 0, 1, -.02, null, .12); caixa(g, 3.5, 1.7, .06, liso("#0e0e12", .12), 0, 1.8, .2, null, .03); [-.8, .8].forEach((a) => { deitado(tubo(g, .42, .05, liso("#e8e4da", .4), a, 2.6, .24)); });
    repetir(g, gCaixa(.6, .3, .5, .06), n, [-1.75, -1.05, -.35, .35, 1.05, 1.75].map((a) => [a, H - .04, -1])); caixa(g, 7.4, 1.05, .06, liso("#14141a", .3), 0, 5.6, 0, null, .02); chapa(g, 7, .8, acesa(impressao(560, 64, (c, w, h) => { c.fillStyle = "#1d2b2a"; c.fillRect(0, 0, w, h); c.fillStyle = "#c9f5e4"; c.font = `600 22px ${FONTE}`; ["88", "92", "96", "100", "104", "108"].forEach((t, i) => c.fillText(t, 50 + i * 92, 24)); for (let i = 0; i < 56; i++) c.fillRect(10 + i * 9.8, i % 5 ? 46 : 40, 2, i % 5 ? 8 : 14); c.fillStyle = "#ff5a3c"; c.fillRect(338, 6, 4, 52); }), .9), 0, 6.12, .075);
    [-6.2, -5, 5, 6.2].forEach((a) => { deitado(tubo(g, .4, .4, n, a, 6.15, -.02)); }); caixa(g, W - .8, .1, .04, liso(detalhe, .4), 0, 5.28, .01, null, .01); k.letreiro(g, "STEREO", .4, "#d9dde4", 0, 4.6, .012, { de: "frente", espaco: 8 });
    [-1, 1].forEach((l) => caixa(g, .5, 1.7, .6, m, l * 6.4, H - .2, -1.7, null, .15)); deitado(tubo(g, .3, 0.1, m, 0, 0, 0)); const alca = tubo(g, .34, 12.8, m, 6.4, H + 1.35, -1.7); alca.rotation.z = Math.PI / 2; const ant = tubo(g, .06, 9, metal("#e4e7ea", .15), 6.6, H - .1, -2.9); ant.rotation.z = .5; return g;
  };
  // Fitas cassete. lista: [x, z, giro, y, cor da etiqueta, título].
  const fitas = (pai, lista) => lista.forEach(([x, z, giro, y, cor, titulo]) => { const g = grupo(pai, x, y, z, giro); caixa(g, 4.4, .5, 2.8, plastico("#26262c", .35), 0, 0, 0, null, .06);
    chapa(g, 4, 1.95, mapa(impressao(400, 195, (c, w, h) => { c.fillStyle = "#f4efe2"; c.fillRect(0, 0, w, h); c.fillStyle = cor; c.fillRect(0, 62, w, 88); c.fillStyle = "#f4efe2"; c.beginPath(); c.roundRect(98, 74, 204, 62, 28); c.fill(); c.fillStyle = "#1d1d22"; c.fillRect(168, 82, 64, 46); [132, 268].forEach((a) => { c.beginPath(); c.arc(a, 105, 23, 0, 7); c.fill(); }); c.fillStyle = "#f4efe2"; [132, 268].forEach((a) => { c.beginPath(); c.arc(a, 105, 12, 0, 7); c.fill(); }); escrever(c, titulo, w / 2, 33, w * .9, 40, "#2b3a8a", 700); }), .5), 0, .506, -.2, { rx: -Math.PI / 2 }); if (y < .1) encostar(pai, 4.4, 2.8, x, z, giro); });
  // Cubo colorido de girar.
  const cubo = (pai, x, z, giro, t = 2.5) => { const g = grupo(pai, x, 0, z, giro), a = sorteio(23), cores = ["#d8302a", "#f3f0e8", "#1f5fd0", "#1f9a4a", "#f7c51e", "#f07a1c"], u = t / 3, listas = cores.map(() => []); caixa(g, t, t, t, plastico("#121214", .35), 0, 0, 0, null, .1);
    for (let i = 0; i < 9; i++) { const p = (i % 3 - 1) * u, q = (Math.floor(i / 3) - 1) * u; listas[Math.floor(a() * 6)].push([p, t - .01, q, 0]); listas[Math.floor(a() * 6)].push([p, t / 2 + q - .0, t / 2 - .01, 0, Math.PI / 2]); [-1, 1].forEach((l) => listas[Math.floor(a() * 6)].push([l * (t / 2 - .01), t / 2 + q, p, 0, 0, -l * Math.PI / 2])); }
    listas.forEach((l, i) => { if (l.length) repetir(g, gCaixa(u * .86, .04, u * .86, .013), liso(cores[i], .25), l); }); encostar(pai, t, t, x, z, giro); };
  // Prancha de skate encostada na parede.
  const skate = (pai, x, z, giro, map) => { const g = grupo(pai, x, 0, z, giro); g.rotation.x = -.2; const q = laje(g, redondo(4.3, 19, 2.1), .3, plastico("#c99a62", .6), 0, 10, 0, null, .06); q.rotation.x = Math.PI / 2; const d = laje(g, redondo(4.25, 18.9, 2.08), .02, mapa(map, .4), 0, 10, .3, null, 0); map.wrapS = map.wrapT = RepeatWrapping; map.repeat.set(1 / 4.3, 1 / 19); map.offset.set(.5, .5); d.rotation.x = Math.PI / 2;
    [4.4, 15.6].forEach((y) => { caixa(g, 2.6, .5, .8, metal("#b9bec6", .3), 0, y, .7, null, .08); [-1, 1].forEach((l) => { const r = tubo(g, .72, .8, plastico("#f2e9d2", .4), l * 1.5 + .4, y + .25, 1.1, null, .72, .14); r.rotation.z = Math.PI / 2; }); }); };
  // Videocassete com o relógio piscando sem hora certa, e as fitas de vídeo.
  const videocassete = (pai, x, y, z, w, giro = 0) => {
    const g = grupo(pai, x, y, z, giro), m = plastico("#1d1d21", .42), P = 11; caixa(g, w, 2.7, P, m, 0, .2, -P / 2, null, .14); [-1, 1].forEach((a) => [-1, 1].forEach((b) => tubo(g, .5, .22, borrachaPreta(), a * (w / 2 - 1.4), 0, -P / 2 + b * 4)));
    caixa(g, 7.6, 1, .1, liso("#0a0a0c", .15), -w / 2 + 5, 1.45, 0, null, .04); caixa(g, 7.2, .8, .06, plastico("#2b2b31", .4), -w / 2 + 5, 1.54, .06, null, .03); k.letreiro(g, "VHS", .5, "#c9ccd4", -w / 2 + 2.6, 1.95, .13, { de: "frente", espaco: 4, peso: 800 });
    chapa(g, 4.4, 1, acesa(impressao(440, 100, (c, W, H) => { c.fillStyle = "#04120f"; c.fillRect(0, 0, W, H); c.fillStyle = "#7dfbe0"; c.font = `800 74px ${FONTE}`; c.fillText("0:00", 300, 54); c.font = `700 30px ${FONTE}`; c.fillText("AM", 60, 34); c.fillText("SP", 60, 70); }), 1.3), 1.6, 1.95, .02); repetir(g, gCaixa(.9, .34, .16, .05), plastico("#3b3b43", .4), Array.from({ length: 5 }, (_, i) => [w / 2 - 5.6 + i * 1.1, .7, .02])); deitado(tubo(g, .55, .3, metal("#b9bec6", .3), w / 2 - 1.4, 2.1, 0)); caixa(g, w - .6, .05, .03, metal("#8a8f98", .3), 0, 1.22, 0, null, .01);
    encostar(pai, w, P, x, z - P / 2, giro, y + .012); return g;
  };
  const borrachaPreta = () => k.borracha("#141416");
  const vhs = (pai, x, z, giro, lista) => { const g = grupo(pai, x, 0, z, giro); let y = 0; lista.forEach(([titulo, faixa, torto]) => { const f = grupo(g, 0, y, 0, torto); caixa(f, 7.9, 1.05, 4.4, plastico("#1b1b1e", .45), 0, 0, 0, null, .06); chapa(f, 6.2, .74, mapa(impressao(620, 74, (c, w, h) => { c.fillStyle = "#f6f1e2"; c.fillRect(0, 0, w, h); c.fillStyle = faixa; c.fillRect(0, 0, 40, h); c.fillRect(w - 14, 0, 14, h); escrever(c, titulo, w / 2 + 10, h / 2 + 3, w * .8, 50, "#24346e", 700); }), .8), 0, .52, 2.21); y += 1.05; }); encostar(pai, 7.9, 4.6, x, z, giro); return y; };
  const torreCds = (pai, x, z, giro, cores) => { const g = grupo(pai, x, 0, z, giro), m = plastico("#17171a", .4), h = cores.length * .62 + 1; caixa(g, 6.6, .5, 6, m, 0, 0, 0, null, .12); [-1, 1].forEach((l) => caixa(g, .35, h, 5.4, m, l * 3.05, .4, 0, null, .08)); caixa(g, 6.4, .4, 5.4, m, 0, h + .2, 0, null, .1);
    cores.forEach(([cor, titulo], i) => { caixa(g, 5.6, .46, 5.2, liso("#2b2d33", .15), 0, .75 + i * .62, .1, null, .03); caixa(g, 5.3, .38, .03, liso(cor, .3), 0, .79 + i * .62, 2.71, null, .01); if (titulo) k.letreiro(g, titulo, .32, "#ffffff", 0, .98 + i * .62, 2.732, { de: "frente", espaco: 2 }); }); encostar(pai, 6.6, 6, x, z, giro); };
  const caneca = (pai, x, z, giro, cor, dentro = "#2b1608") => { const g = grupo(pai, x, 0, z, giro), m = plastico(cor, .2, .01); torno(g, [[0, 0], [1.15, 0], [1.3, .15], [1.3, 2.9], [1.24, 2.98], [1.14, 2.9], [1.12, 2.3]], m).material.side = DoubleSide; tubo(g, 1.14, .05, liso(dentro, .08), 0, 2.3, 0); const a = por(g, new TorusGeometry(.78, .17, 12, 30, Math.PI * 1.1), m, 1.22, 1.5, 0); a.rotation.z = -Math.PI * .55; encostar(pai, 2.7, 2.7, x, z); };
  // Tigela de pipoca. Cada grão estourado junta algumas bolinhas.
  const pipoca = (pai, x, z, cor = "#d8302a") => {
    const g = grupo(pai, x, 0, z), m = plastico(cor, .3, .02), a = sorteio(41); torno(g, [[0, 0], [1.9, 0], [2, .3], [3.6, 3.1], [3.75, 3.2], [3.6, 3.3], [3.3, 3]], m).material.side = DoubleSide;
    const geo = mergeGeometries([[0, 0, 0, .34], [.3, .12, .05, .27], [-.26, .16, .12, .28], [.04, .3, -.18, .26], [-.02, .06, .32, .25], [.12, -.2, -.2, .22]].map(([u, v, q, r]) => new SphereGeometry(r, 10, 8).translate(u, v, q)));
    const grao = () => { const r = Math.sqrt(a()) * 3, t = a() * 6.283; return [Math.cos(t) * r, 2.9 + (1 - r / 3) * 1.1 + a() * .3, Math.sin(t) * r, a() * 6, a() * 6, a() * 6, .85 + a() * .5]; };
    repetir(g, geo, plastico("#fff6dc", .85), Array.from({ length: 74 }, grao)); repetir(g, geo, plastico("#f3cf74", .7), Array.from({ length: 26 }, grao)); repetir(pai, geo, plastico("#fff6dc", .85), [[x + 4.8, .4, z + 1.2, 1, 2], [x + 4.2, .4, z + 2.9, 3, 1], [x - 1.6, .4, z + 4.6, 2, 4]]); encostar(pai, 6.6, 6.6, x, z);
  };
  const copo = (pai, x, z, cor = "#3a1206", canudo = "#e23b2e") => { const g = grupo(pai, x, 0, z), v = torno(g, [[0, .15], [1.05, .15], [1.35, 4.6]], new MeshStandardMaterial({ color: "#dfeaf0", transparent: true, opacity: .26, roughness: .05, side: DoubleSide, depthWrite: false })); v.castShadow = false; torno(g, [[0, .25], [1, .25], [1.24, 3.6], [0, 3.6]], new MeshStandardMaterial({ color: cor, emissive: cor, emissiveIntensity: .12, roughness: .05, transparent: true, opacity: .84 })); repetir(g, gCaixa(.62, .62, .62, .1), liso("#e8f3f7", .08), [[.3, 3.2, .3, .4, .3], [-.45, 3.25, -.1, 1, .2, .3], [.15, 3.3, -.55, 2, .1, .4]]); const c = tubo(g, .11, 6, liso(canudo, .4), .3, .4, 0); c.rotation.z = -.14; encostar(pai, 2.6, 2.6, x, z); };
  const garrafa = (pai, x, z, map, { cor = "#1f6b2e", tampa = "#e0342a", giro = 0 } = {}) => { const g = grupo(pai, x, 0, z, giro); torno(g, [[0, 0], [1.9, 0], [2.1, .3], [2.1, 7.4], [1.9, 8.6], [.75, 11], [.6, 11.4], [.6, 12]], new MeshStandardMaterial({ color: cor, roughness: .08, transparent: true, opacity: .9 })); const r = por(g, new CylinderGeometry(2.13, 2.13, 3.7, 40, 1, true, -1.2, Math.PI * 2), mapa(map, .4), 0, 4.6, 0); r.castShadow = false; tubo(g, .72, .8, plastico(tampa, .35), 0, 11.8, 0); encostar(pai, 4.2, 4.2, x, z); };
  const celular = (pai, x, z, giro) => { const g = grupo(pai, x, 0, z, giro), m = plastico("#2f4a7c", .35, .03); laje(g, redondo(2.1, 5, .7), .85, m, 0, 0, 0, null, .26, 6); chapa(g, 1.45, 1.2, acesa(impressao(145, 120, (c, w, h) => { c.fillStyle = "#a8d64a"; c.fillRect(0, 0, w, h); c.fillStyle = "#1d2b10"; c.font = `700 30px ${FONTE}`; c.fillText("22:41", w / 2, 34); for (let i = 0; i < 9; i++) c.fillRect(24 + i * 10, 80, 9, 9); c.fillRect(104, 70, 9, 9); c.fillRect(60, 60, 8, 8); }), .8), 0, .858, -1.1, { rx: -Math.PI / 2 }); repetir(g, gCaixa(.46, .1, .3, .05), plastico("#d5d9e2", .4), Array.from({ length: 12 }, (_, i) => [(i % 3 - 1) * .58, .82, .55 + Math.floor(i / 3) * .46])); caixa(g, .8, .1, .3, plastico("#d5d9e2", .4), 0, .82, .05, null, .08); tubo(g, .2, .8, m, .72, .4, -2.4).rotation.x = -Math.PI / 2; encostar(pai, 2.2, 5, x, z, giro); };
  // Caixas de DVD em pé, com o título na lombada.
  const dvds = (pai, x, z, giro, lista) => { const g = grupo(pai, x, 0, z, giro); let px = 0; lista.forEach(([cor, titulo, torto = 0]) => { const c = grupo(g, px, 0, 0); c.rotation.z = torto; caixa(c, .66, 7.9, 5.6, liso("#141417", .3), 0, 0, 0, null, .05); chapa(c, .5, 7.5, mapa(impressao(50, 750, (q, w, h) => { q.fillStyle = cor; q.fillRect(0, 0, w, h); q.fillStyle = "#ffffff22"; q.fillRect(0, 0, w, 60); q.translate(w / 2, h * .54); q.rotate(Math.PI / 2); escrever(q, titulo, 0, 2, h * .74, 34, "#ffffff"); }), .3), 0, 3.95, 2.81); px += .7 + Math.abs(torto) * 7; }); encostar(pai, px + .4, 5.8, x + Math.cos(giro) * px / 2, z - Math.sin(giro) * px / 2, giro); };
  const pinoCds = (pai, x, z) => { const g = grupo(pai, x, 0, z); tubo(g, 3, .5, plastico("#17171a", .4), 0, 0, 0, null, 3, .1); repetir(g, new CylinderGeometry(2.6, 2.6, .07, 60), metal("#cfd8e6", .16), Array.from({ length: 22 }, (_, i) => [0, .56 + i * .115, 0])); tubo(g, .36, 4.6, plastico("#17171a", .4), 0, .4, 0); const v = por(g, new CylinderGeometry(2.8, 2.8, 5.4, 50, 1, true), new MeshStandardMaterial({ color: "#dfeaf0", transparent: true, opacity: .13, roughness: .05, side: DoubleSide, depthWrite: false }), 0, 3.2, 0); v.castShadow = false; encostar(pai, 6, 6, x, z); };
  // Botão de girar com os números dos canais em volta.
  const seletor = (pai, x, y, r, canais, { cor = "#1d1a18" } = {}) => {
    const g = grupo(pai, x, y, .12), n = canais.length;
    chapa(g, r * 2.5, r * 2.5, mapa(impressao(320, 320, (c, w) => { c.fillStyle = "#efe4cc"; c.font = `700 34px ${FONTE}`; canais.forEach((t, i) => { const a = -Math.PI * .85 + i / (n - 1) * Math.PI * 1.7 - Math.PI / 2; c.fillText(t, w / 2 + Math.cos(a) * 128, w / 2 + Math.sin(a) * 128); }); }), .6, { transparent: true, depthWrite: false }), 0, 0, .012);
    deitado(tubo(g, r * .72, .3, metal("#d9d2c2", .24), 0, 0, 0, null, r * .74, .1)); deitado(tubo(g, r * .56, .75, plastico(cor, .35, .03), 0, 0, 0, null, r * .6, .12)); const p = grupo(g, 0, 0, .74); p.rotation.z = .7; caixa(p, r * .1, r * .5, .05, liso("#f3ead6", .4), 0, .02, 0, null, .01);
  };
  // Flores de plástico em um vaso.
  const flores = (pai, x, y, z, cores) => { const a = sorteio(17), petala = new SphereGeometry(.4, 12, 8).scale(1, .3, .62).translate(.5, 0, 0), folha = plastico("#3f7d3a", .5);
    cores.forEach((cor, i) => { const ang = i / cores.length * 6.28, d = .5 + a() * .9, h = 1.7 + a() * 1.7, fx = x + Math.cos(ang) * d, fz = z + Math.sin(ang) * d, g = grupo(pai, fx, y + h, fz); g.rotation.set(Math.sin(ang) * .6 + .5, 0, -Math.cos(ang) * .5);
      repetir(g, petala, plastico(cor, .55, .02), Array.from({ length: 7 }, (_, j) => [0, 0, 0, j / 7 * 6.28, 0, .25])); por(g, new SphereGeometry(.26, 14, 10), plastico("#ffd23f", .6), 0, .1, 0); k.cabo(pai, [[x, y - .4, z], [x + Math.cos(ang) * d * .5, y + h * .55, z + Math.sin(ang) * d * .5], [fx, y + h, fz]], .06, folha); }); };
  // Controle remoto da TV.
  const remoto = (pai, x, z, giro) => { const g = grupo(pai, x, 0, z, giro); caixa(g, 2.3, .85, 8.2, plastico("#1f1f23", .45), 0, 0, 0, null, .22); repetir(g, gCaixa(.46, .14, .32, .06), plastico("#8a8d96", .4), Array.from({ length: 21 }, (_, i) => [(i % 3 - 1) * .66, .82, -1.9 + Math.floor(i / 3) * .62])); caixa(g, .56, .16, .36, plastico("#d8302a", .3), -.66, .82, -3.2, null, .07); caixa(g, .56, .16, 1, plastico("#4f7fc9", .3), .66, .82, 3, null, .1); caixa(g, .56, .16, 1, plastico("#4f7fc9", .3), -.66, .82, 3, null, .1); encostar(pai, 2.4, 8.2, x, z, giro); };
  return { ...k, mapa, acesa, grupo, seletor, flores, remoto, chapa, bloco, encostar, parede, mesa, quadro, janela, cortina, televisor, grade, plugues, luminaria, livros, lapis, folhagem, vaso, relogio, torno, deitado, abajur, antena, croche, telefone, cartuchos, selo, blocos, robo, gudes, caderno, radio, fitas, cubo, skate, videocassete, vhs, torreCds, caneca, pipoca, copo, garrafa, celular, dvds, pinoCds, mundo, controle };
}

// ---------- Desenhos ----------

// Cidade vista da janela. ceu: faixas de cor de cima para baixo.
export const cidade = ({ ceu, predios, janelas, estrelas = 0, semente = 4 }) => textura(900, 720, (g, w, h) => {
  const a = sorteio(semente * 101), c = g.createLinearGradient(0, 0, 0, h * .86);
  ceu.forEach((x, i) => c.addColorStop(i / (ceu.length - 1), x)); g.fillStyle = c; g.fillRect(0, 0, w, h);
  for (let i = 0; i < estrelas; i++) { g.globalAlpha = .4 + a() * .6; g.fillStyle = "#fff4d8"; const t = a() > .8 ? 5 : 3; g.fillRect(a() * w, a() * h * .42, t, t); }
  g.globalAlpha = 1;
  predios.forEach((cor, n) => { for (let x = -30; x < w;) {
    const l = 60 + a() * 70, y = h * (.56 + n * .1 - a() * .2); g.fillStyle = cor; g.fillRect(x, y, l, h);
    if (a() > .6) g.fillRect(x + l * .45, y - 34 - a() * 20, 5, 60);
    if (n) for (let i = 0; i < 8; i++) for (let j = 0; j * 20 < l - 20; j++) if (a() > .52) { g.globalAlpha = .55 + a() * .45; g.fillStyle = janelas; g.fillRect(x + 10 + j * 20, y + 14 + i * 24, 8, 11); g.globalAlpha = 1; }
    x += l * (.85 + a() * .4);
  } });
});
const ROBO = ["....#....", "...###...", ".#######.", ".#.###.#.", ".#######.", "...###...", "#########", "#.#####.#", "#.#####.#", "..#...#..", ".##...##."];
export const cartazRobo = (fundo, dentro, tinta) => impressao(420, 540, (g, w, h) => { g.fillStyle = fundo; g.fillRect(0, 0, w, h); g.fillStyle = dentro; g.fillRect(22, 22, w - 44, h - 44); g.fillStyle = tinta; ROBO.forEach((l, y) => [...l].forEach((c, x) => c === "#" && g.fillRect(75 + x * 30, 70 + y * 30, 30, 30))); escrever(g, "JOGAR DE NOVO?", w / 2, 460, w * .72, 60, tinta); });
export const liso2 = (w, h, desenhar) => repetida(impressao(w, h, desenhar));
export const listras = (cores) => liso2(512, 64, (g, w, h) => { const l = w / cores.length; cores.forEach((c, i) => { g.fillStyle = c; g.fillRect(i * l, 0, l + 1, h); }); });
export const cartaz = (fundo, desenhar, titulo, tinta) => impressao(420, 560, (g, w, h) => { g.fillStyle = fundo; g.fillRect(0, 0, w, h); desenhar(g, w, h); if (titulo) escrever(g, titulo, w / 2, h - 56, w * .84, 70, tinta); });
