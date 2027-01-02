// Peças dos consoles mais antigos: madeira, botões giratórios, chaves de correr, teclados de números, saída de antena e transformador.
import { Group, Shape, Vector3, redondo, circulo, comFuros, textura, sorteio } from "./pecas.js";
import { CatmullRomCurve3, CylinderGeometry, RepeatWrapping, TorusGeometry, TubeGeometry } from "./lib/three.js";

/** Contorno com estrias, para girar sem escorregar. */
export const estriado = (r, n = 34, fundo = .03) => { const s = new Shape(), N = n * 4; for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, q = r - (i % 4 < 2 ? 0 : fundo); s[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return s; };

/** Madeira com os veios na medida do console. Serve para laje, perfil e frontal. */
export const lenha = (k, { cor = "#7b4a26", escuro = "#3c200e", claro = "#b67c48", semente = 5, rough = .4, n = 170, u = 7, v = 3.4 } = {}) => {
  const a = sorteio(semente * 71), map = textura(1024, 512, (g, w, h) => {
    g.fillStyle = cor; g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) {
      const y = a() * h, alto = 2 + a() * 11, fase = a() * 6.28, voltas = 1 + Math.floor(a() * 2); g.strokeStyle = a() < .62 ? escuro : claro; g.globalAlpha = .08 + a() * .3; g.lineWidth = .7 + a() * 3.2;
      [-h, 0, h].forEach((d) => { g.beginPath(); for (let x = 0; x <= w; x += 32) { const q = y + d + Math.sin(x / w * 6.2832 * voltas + fase) * alto + Math.sin(x / w * 12.566 + fase * 2) * alto * .3; g[x ? "lineTo" : "moveTo"](x, q); } g.stroke(); });
    }
    g.globalAlpha = 1;
  });
  map.wrapS = map.wrapT = RepeatWrapping; map.repeat.set(1 / u, 1 / v); return k.estampa(map, rough);
};

/** Aço escovado com a impressão por cima: pintar(g, largura, altura). */
export const escovado = (w, h, pintar, { a = "#c9ccd0", b = "#9da2a8", c = "#b8bcc1" } = {}) => textura(w, h, (g) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, a); f.addColorStop(.55, b); f.addColorStop(1, c); g.fillStyle = f; g.fillRect(0, 0, w, h);
  for (let i = 0; i < h * .9; i++) { g.fillStyle = i % 2 ? "#ffffff18" : "#30343a14"; g.fillRect(0, (i * 53.7) % h, w, 1 + i % 3); } g.textAlign = "center"; g.textBaseline = "middle"; pintar(g, w, h);
});

/** Muda a altura dos pontos de uma peça: f recebe y e z e devolve o y novo. d: quanto a superfície desce para a frente. */
export const inclina = (m, f, d = .125) => { const p = m.geometry.attributes.position, n = m.geometry.attributes.normal; for (let i = 0; i < p.count; i++) { p.setY(i, f(p.getY(i), p.getZ(i))); const x = n.getX(i), y = n.getY(i), z = n.getZ(i) + y * d, l = Math.hypot(x, y, z) || 1; n.setXYZ(i, x / l, y / l, z / l); } return m; };
export function antigas(k) {
  const { repetir, caixa, tubo, laje, cabo, por, letreiro, plastico, liso, metal, gCaixa, gTubo } = k;
  const dela = (m, peca) => { if (peca) m.userData.peca = peca; return m; };

  // Botão giratório: saia, corpo com estrias, tampa de metal e o risco que mostra a posição
  const giratorio = (pai, x, y, z, r, { peca = null, cor = "#1c1c1f", topo = "#d4d7db", risco = "#f4f1e8", alto = .6, giro = .5, saia = 1.14 } = {}) => {
    const g = new Group(); g.position.set(x, y, z); g.rotation.y = giro; pai.add(g); tubo(g, r * saia, .1, plastico(cor, .42), 0, 0, 0, peca, r * saia, .03); laje(g, estriado(r, Math.round(r * 42)), alto, plastico(cor, .46), 0, .06, 0, peca, .035, 2);
    if (topo) tubo(g, r * .8, .05, metal(topo, .26), 0, alto + .03, 0, peca, r * .8, .015); caixa(g, .07, .03, r * .62, liso(risco, .5), 0, alto + (topo ? .065 : .045), r * .5, peca, .008); return g;
  };
  // Peça que vai embaixo do botão: gira e muda a passagem da energia
  const potenciometro = (pai, x, y, z, { peca = "pot", r = .42, haste = .7 } = {}) => {
    tubo(pai, r, .32, metal("#c3c7cc", .3), x, y - .32, z, peca, r, .05); tubo(pai, r * 1.02, .06, plastico("#8a5a2b", .7), x, y - .06, z, peca); tubo(pai, .17, .12, metal("#d9dce0", .25), x, y, z, peca); tubo(pai, .1, haste, metal("#e6e8eb", .16), x, y, z, peca);
    repetir(pai, gCaixa(.09, .03, .34, .008), metal("#d6a94c", .3), [-.22, 0, .22].map((d) => [x + d, y - .05, z + r + .12]), peca);
  };
  // Chave de correr vista de cima: o rasgo escuro e o botão com riscos. lado: -1, 0 ou 1
  const corredica = (pai, x, y, z, { peca = null, cor = "#1c1c1f", vao = "#08080a", w = .66, d = .3, lado = 1, alto = .16, emPe = false } = {}) => {
    const g = new Group(); g.position.set(x, y, z); if (emPe) g.rotation.y = Math.PI / 2; pai.add(g); caixa(g, w, .02, d, liso(vao, .9), 0, -.008, 0, peca, .005); const b = w * .46, q = lado * (w - b - .06) / 2; caixa(g, b, alto, d * .78, plastico(cor, .42), q, 0, 0, peca, .03);
    repetir(g, gCaixa(.025, .02, d * .6, .004), liso("#0c0c0e", .7), [-.08, 0, .08].map((a) => [q + a, alto, 0]), peca); return g;
  };
  // A mesma chave vista por dentro: caixinha de metal soldada na placa, com a haste para cima
  const chaveNaPlaca = (pai, p, x, z, { peca = "chaves", w = .8, d = .5, h = .36, haste = .5, cor = "#1c1c1f", lado = 1 } = {}) => {
    caixa(pai, w, h, d, metal("#c2c6cb", .32), x, p.T, z, peca, .04); caixa(pai, w * .7, .03, d * .5, liso("#0a0a0c", .9), x, p.T + h - .01, z, peca, .005); caixa(pai, w * .3, haste, d * .36, plastico(cor, .44), x + lado * w * .17, p.T + h - .02, z, peca, .03); p.usar(x, z, w + .2, d + .25);
  };
  // Saída de antena: a caixinha de metal que transforma o jogo em um canal de TV. lado: para onde sai o plugue, -1 atrás
  const modulador = (pai, x, y, z, { w = 1.4, d = .95, h = .52, peca = "antena", lado = -1, px = 0, nome = "RF" } = {}) => {
    const m = metal("#c9cdd2", .3); caixa(pai, w, h, d, m, x, y, z, peca, .035); caixa(pai, w - .16, .025, d - .16, metal("#b3b8be", .36), x, y + h - .005, z, peca, .02); [[-.3, .2], [.28, -.16]].forEach(([a, b]) => { tubo(pai, .09, .01, liso("#2a2d32", .8), x + a * w, y + h + .018, z + b * d, peca); });
    if (nome) dela(letreiro(pai, nome, .2, "#3a3f47", x - .05 * w, y + h + .022, z, { peso: 800, espaco: 3 }), peca);
    const c = new Group(); c.position.set(x + px, y + h * .5, z + lado * d / 2); c.rotation.x = lado * Math.PI / 2; pai.add(c); tubo(c, .2, .1, metal("#e0e3e7", .2), 0, 0, 0, peca); tubo(c, .15, .26, metal("#e0e3e7", .2), 0, .05, 0, peca); tubo(c, .07, .01, liso("#1a1a1d", .8), 0, .31, 0, peca);
  };
  // Transformador: chapas de ferro, bobina enrolada em papel e as orelhas parafusadas
  const trafo = (pai, x, y, z, { w = 1.9, h = 1.5, d = 1.3, peca = "trafo", fita = "#e2b23a", giro = 0 } = {}) => {
    const g = new Group(); g.position.set(x, y, z); g.rotation.y = giro; pai.add(g); const ferro = metal("#6d7076", .5); caixa(g, w, h, d * .56, ferro, 0, 0, 0, peca, .03); repetir(g, gCaixa(w + .01, .012, d * .565, .002), liso("#2e3035", .7), Array.from({ length: 14 }, (_, i) => [0, .08 + i * (h - .16) / 13, 0]), peca);
    caixa(g, w * .62, h * .66, d, plastico(fita, .5, .05), 0, h * .17, 0, peca, .12); caixa(g, w * .64, h * .2, d * 1.02, liso("#f3ead2", .6), 0, h * .4, 0, peca, .04); [-1, 1].forEach((l) => { caixa(g, .34, .05, d * .5, ferro, l * (w / 2 + .14), 0, 0, peca, .015); });
    repetir(g, gTubo(.1, .06, .1, .03), metal("#d9dce0", .3), [[-w / 2 - .17, .05, 0], [w / 2 + .17, .05, 0]], peca); return g;
  };
  // Teclado de números. nomes: linhas com o texto de cada tecla
  const numeros = (pai, x, y, z, nomes, { passo = [.5, .44], tecla = [.4, .32], alto = .1, r = .05, cor = "#1c1c1f", letra = "#f4f1e8", corpo = .17, peca = null, brilho = .4 } = {}) => {
    const lista = nomes.flatMap((l, j) => l.map((n, i) => [x + (i - (l.length - 1) / 2) * passo[0], z + (j - (nomes.length - 1) / 2) * passo[1], n])); repetir(pai, gCaixa(tecla[0], alto, tecla[1], r), typeof cor === "string" ? plastico(cor, brilho) : cor, lista.map(([a, b]) => [a, y, b]), peca);
    if (letra) lista.forEach(([a, b, n]) => n && dela(letreiro(pai, n, n.length > 2 ? corpo * .62 : corpo, letra, a, y + alto, b, { peso: 800 }), peca)); return lista;
  };
  // Fio enrolado de telefone ao longo de um caminho
  const enrolado = (pai, pontos, { R = .17, r = .05, voltas = 24, m = plastico("#1a1a1d", .5), peca = null } = {}) => {
    const eixo = new CatmullRomCurve3(pontos.map((p) => new Vector3(...p))), N = voltas * 9, cima = new Vector3(0, 1, 0), lista = [];
    for (let i = 0; i <= N; i++) { const t = i / N, p = eixo.getPointAt(t), d = eixo.getTangentAt(t), n = new Vector3().crossVectors(cima, d).normalize(), b = new Vector3().crossVectors(d, n), a = t * voltas * Math.PI * 2, q = R * Math.min(1, t * 9, (1 - t) * 9); lista.push(p.addScaledVector(n, Math.cos(a) * q).addScaledVector(b, Math.sin(a) * q)); }
    return por(pai, new TubeGeometry(new CatmullRomCurve3(lista), N, r, 6), m, 0, 0, 0, peca);
  };
  // Chapa dobrada que tira o calor, com o regulador parafusado nela
  const dissipador = (pai, p, x, z, { w = 1.7, h = .95, d = .8, peca = "regulador" } = {}) => {
    const al = metal("#c8ccd1", .34); caixa(pai, w, .06, d, al, x, p.T, z, peca, .015); caixa(pai, w, h, .07, al, x, p.T, z - d / 2 + .035, peca, .015); repetir(pai, gCaixa(.05, h * .84, .2, .012), al, Array.from({ length: 7 }, (_, i) => [x + (i - 3) * (w - .2) / 6, p.T + .05, z - d / 2 - .08]), peca);
    caixa(pai, .5, .46, .2, plastico("#1c1d20", .6, .1), x, p.T + .22, z - d / 2 + .18, peca, .03); tubo(pai, .08, .05, metal("#e4e6e9", .25), x, p.T + .8, z - d / 2 + .05, peca).rotation.x = Math.PI / 2; p.usar(x, z, w + .2, d + .4);
  };
  // Tubo de TV, deitado: o vidro da frente, o funil, o pescoço e a bobina de cobre. zf: onde fica a frente do vidro
  const cinescopio = (pai, w, h, x, y, zf, { peca = "tubo", fundo = h * .5 } = {}) => {
    const vidro = liso("#3a3f4a", .12), lado = 3.4 * Math.SQRT2, zn = zf - .7 - fundo, atras = new Group(); pai.add(atras); k.frontal(pai, redondo(w, h, h * .13, x, -y), .7, vidro, 0, 0, zf - .7, peca, .14, 4);
    por(atras, new CylinderGeometry(.62, 3.4, fundo, 4, 1).rotateY(Math.PI / 4).rotateX(-Math.PI / 2).scale(w * .94 / lado, h * .94 / lado, 1), plastico("#4a4d57", .4), x, y, zf - .7 - fundo / 2, peca).castShadow = true; const n = tubo(atras, .4, 1.7, vidro, x, y, zn - 1.6, peca, .4, .1); n.rotation.x = Math.PI / 2;
    [[1.15, .3, -.32], [.98, .28, .04], [.8, .24, .34]].forEach(([r, g, d]) => por(atras, new TorusGeometry(r, g, 12, 36), metal("#c47a3e", .32), x, y, zn - d, peca)); caixa(atras, 1.3, 1.3, .12, plastico("#a07a42", .6), x, y - .65, zn - 1.7, peca, .03); atras.traverse((m) => { m.userData.fio = true; }); // a seta mira no vidro
  };
  /** Fonte de dentro: o transformador, o regulador no dissipador e os capacitores, em uma placa só dela. d: o comprimento. */
  const fonteDeDentro = (pai, x, z, d = 6.8) => {
    const q = k.placa(pai, 3.1, d, x, z, { semente: 33, verde: "#a07a42", claro: "#b48f55" }), t = z - d / 2 + 1.2; trafo(pai, x, q.T, t, { w: 1.9, h: 1.2, d: 1.5 }); q.usar(x, t, 3, 2); dissipador(pai, q, x, z + .4, { w: 1.9, h: .74 });
    [[-.8, 1.5, .34, .58], [.1, 1.55, .26, .54], [.85, 1.5, .22, .5], [-.5, 2.4, .2, .4]].forEach(([a, c, r, h]) => q.capacitor(x + a, z + c, r, h)); [0, 1, 2, 3].forEach((i) => caixa(pai, .3, .09, .11, liso("#1b1c1f", .5), x + .3 + i % 2 * .5, q.T, z + 2.3 + (i > 1 ? .4 : 0), null, .02)); q.espalhar(8); return q;
  };
  return { giratorio, potenciometro, corredica, chaveNaPlaca, modulador, trafo, numeros, enrolado, dissipador, fonteDeDentro, cinescopio, dela };
}
