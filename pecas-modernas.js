// Partes dos consoles de 2001 em diante: chips com o núcleo à mostra, dissipadores, ventoinhas, leitores fechados e as tomadas de trás.
import { PlaneGeometry, CylinderGeometry, MeshStandardMaterial, Group } from "./lib/three.js";
import { redondo, circulo, comFuros, textura } from "./pecas.js";

const FONTE = "Gabarito, system-ui, sans-serif";

// Retângulo visto de frente, com o centro em x e y. Serve de forma e de furo nas peças de frente.
export const abertura = (w, h, x = 0, y = 0, r = .05) => redondo(w, h, r, x, -y);

// Etiqueta técnica: fundo claro com linhas de texto, código de barras e uma faixa de cor. linhas: a primeira é o título.
export const etiquetaTecnica = (w, h, linhas, { fundo = "#eceae4", tinta = "#23252b", faixa = null, barras = true } = {}) => textura(w, h, (g) => {
  g.fillStyle = fundo; g.fillRect(0, 0, w, h); if (faixa) { g.fillStyle = faixa; g.fillRect(0, 0, w, h * .2); }
  g.textBaseline = "middle"; g.fillStyle = tinta; let y = h * (faixa ? .34 : .18);
  linhas.forEach((l, i) => { let t = i ? h * .1 : h * .2; do { g.font = `${i ? 500 : 800} ${t}px ${FONTE}`; t -= 1; } while (g.measureText(l).width > w * .88); g.globalAlpha = i ? .75 : 1; g.fillText(l, w * .06, y); y += i ? h * .13 : h * .2; });
  g.globalAlpha = .9; if (barras) for (let x = w * .06, i = 0; x < w * .6; i++) { const l = 2 + (i * 7 % 5); if (i % 2) g.fillRect(x, h * .84, l, h * .11); x += l + 1; }
});

/** Pose do console que fica em pé fechado e deita para abrir. alto: comprimento. lado: grossura. chao: altura do suporte. */
export const deitarParaAbrir = (alto, lado, chao = 0, pulo = 1.8) => (v) => { const t = v * Math.PI / 2, s = Math.sin(t), noAr = Math.sin(v * Math.PI) * pulo; return { rz: -t, x: -lado / 2 * s, y: (alto / 2 + chao) * s + noAr, noAr }; };

const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

/**
 * Portátil: fechado, fica inclinado em um suporte de acrílico. Para abrir, o suporte sai de baixo e ele deita na mesa.
 * larg, prof e alto: tamanho dele deitado. Devolve pose e pisoEmPe, que entram nas medidas do console.
 */
export function apoiado({ camada, perfil, laje, translucido }, larg, prof, alto, { angulo = 1.02, w = Math.min(larg * .56, 5.4), para = [0, -1], frente = prof / 2, aba = .4 } = {}) {
  const c = Math.cos(angulo), s = Math.sin(angulo), pe = .42, e = .13, m = translucido("#dcebf2", .34, .08), z0 = frente * c; // pe: altura da ponta de baixo. frente: distância da origem até a beirada da frente
  const em = (sobe, sai) => [z0 - c * sobe + s * sai, pe + s * sobe + c * sai]; // ponto a partir da ponta de baixo: subindo pelas costas e saindo para a frente
  const apoio = camada(0, 0, { solta: true, mover: (v, total) => { const a = suave(.02, .42, total); return [para[0] * (larg * .5 + 3) * a, 0, para[1] * (prof * .5 + 4) * a]; } });
  perfil(apoio, [em(-e, -e), em(-e, alto + .16), em(aba, alto + .16), em(aba, alto + .04), em(0, alto + .04), em(0, 0), em(prof * .74, 0), em(prof * .74, -e)], w, m, 0, 0, 0, null, .03);
  const fim = z0 - prof * c - .7; perfil(apoio, [[z0 + s * (alto + .1), 0], [z0 + s * (alto + .1), e], em(prof * .3, -e), em(prof * .3 + .2, -e), [fim + .3, e], [fim, e], [fim, 0]], w * .9, m, 0, 0, 0, null, .03);
  const pose = (v) => { const u = 1 - v, volta = 1 - suave(.3, 1, u), noAr = 2.6 * suave(0, .42, u) * (1 - suave(.52, 1, u)), t = angulo * volta; return { rx: t, y: frente * Math.sin(t) + pe * volta + noAr, noAr }; };
  return { pose, pisoEmPe: [w, prof * c + 1] };
}

/** Junta as partes modernas em volta do kit de peças. */
export function modernas(k) {
  const { por, repetir, caixa, tubo, laje, cabo, plastico, liso, metal, ouro, borracha, estampa, gCaixa, gTubo } = k;
  const deitar = (m) => { m.rotation.x = Math.PI / 2; return m; };
  // Peças de frente: a forma é vista de frente, em x e y, e ganha espessura de z até z + esp.
  const frontal = (pai, forma, esp, m, x, y, z, peca, quina, voltas) => deitar(laje(pai, forma, esp, m, x, y, z, peca, quina, voltas));
  const botao = (pai, r, esp, m, x, y, z, peca, quina = .03) => deitar(tubo(pai, r, esp, m, x, y, z, peca, r, quina));
  const plano = (pai, w, d, map, x, y, z, peca, extra) => { const m = por(pai, new PlaneGeometry(w, d), new MeshStandardMaterial({ map, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2, ...extra }), x, y, z, peca); m.rotation.x = -Math.PI / 2; m.castShadow = false; return m; };
  // Tela do próprio console com a imagem do jogo. Se a proporção for outra, corta as sobras em vez de esticar.
  // parte: pedaço da imagem que aparece, [x, y, largura, altura] de 0 a 1 a partir do canto de cima. Serve para o portátil de duas telas.
  const visor = (pai, w, d, material, x, y, z, peca, [px, py, pw, ph] = [0, 0, 1, 1]) => {
    const g = new PlaneGeometry(w, d), { width, height } = material.emissiveMap.image, sobra = (w / d) / (width * pw / (height * ph)), uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, px + pw * (.5 + (uv.getX(i) - .5) * Math.min(1, sobra)), 1 - py - ph + ph * (.5 + (uv.getY(i) - .5) / Math.max(1, sobra)));
    const m = por(pai, g, material, x, y, z, peca); m.rotation.x = -Math.PI / 2; m.castShadow = false; return m;
  };
  const gravado = (nome, codigo, cor = "#ffffff") => textura(256, 256, (g, w) => {
    g.fillStyle = cor; g.textAlign = "center"; g.textBaseline = "middle"; let t = 58; do { g.font = `700 ${t}px ${FONTE}`; t -= 2; } while (g.measureText(nome).width > w * .82);
    g.fillText(nome, w / 2, codigo ? w * .42 : w / 2); if (codigo) { g.globalAlpha = .65; g.font = `500 ${Math.min(26, t * .6)}px ${FONTE}`; g.fillText(codigo, w / 2, w * .62); } g.globalAlpha = .5; g.beginPath(); g.arc(26, w - 26, 8, 0, 7); g.fill();
  });

  // Chip grande: base verde com o núcleo de silício espelhado. tampa: coberto por uma chapa de metal.
  const nucleo = (pai, p, nome, codigo, t, x, z, peca = null, { tampa = false, parte = .52, base = "#2c5f3c", outros = [] } = {}) => {
    const y = p.T; caixa(pai, t, .07, t, plastico(base, .42, .04), x, y + .02, z, peca, .02);
    const n = t * (tampa ? .84 : parte), nz = tampa ? n : n * .9;
    if (!tampa) repetir(pai, gCaixa(.1, .05, .06, .008), liso("#b9a27c", .5), Array.from({ length: 20 }, (_, i) => { const l = i % 4, v = (Math.floor(i / 4) - 2) * t * .15, r = t * .41; return l < 2 ? [x + v, y + .09, z + (l ? r : -r)] : [x + (l === 2 ? r : -r), y + .09, z + v, Math.PI / 2]; }), peca);
    caixa(pai, n, tampa ? .14 : .06, nz, tampa ? metal("#c9ccd1", .32) : metal("#5d626d", .12), x, y + .09, z, peca, tampa ? .05 : .012);
    outros.forEach(([ox, oz, ow, od]) => caixa(pai, ow, .06, od, metal("#5d626d", .12), x + ox, y + .09, z + oz, peca, .012));
    plano(pai, n * .9, nz * .9, gravado(nome, codigo), x, y + (tampa ? .234 : .154), z, peca, { color: tampa ? "#3a3d44" : "#c4cbd6", transparent: true, depthWrite: false });
    p.usar(x, z, t + .3, t + .3);
  };
  // Pastilhas de memória, todas iguais. lista: [x, z, giro].
  const memoria = (pai, p, lista, { w = .62, d = .86, nome = "RAM", codigo = "", peca = null } = {}) => {
    repetir(pai, gCaixa(w, .1, d, .014), plastico("#1a1b1e", .55, .08), lista.map(([x, z, r = 0]) => [x, p.T + .015, z, r]), peca);
    const m = repetir(pai, new PlaneGeometry(w * .9, w * .9).rotateX(-Math.PI / 2), new MeshStandardMaterial({ map: gravado(nome, codigo), color: "#c9cdd4", transparent: true, depthWrite: false, roughness: .7, polygonOffset: true, polygonOffsetFactor: -2 }), lista.map(([x, z, r = 0]) => [x, p.T + .119, z, r]), peca);
    m.castShadow = false; lista.forEach(([x, z, r = 0]) => { const v = Math.abs(Math.sin(r)) > .5; p.usar(x, z, (v ? d : w) + .1, (v ? w : d) + .1); });
  };
  // Peças de montagem em superfície nos lugares livres: resistores, cerâmicos, chips pequenos e bobinas.
  const miudezas = (pai, p, n) => {
    const res = [], pontas = [], cer = [], chips = [], bob = [], a = p.sorte;
    for (let i = 0; i < n * 14 && res.length + cer.length + chips.length + bob.length < n; i++) {
      const cx = p.x + (a() - .5) * (p.w - .4), cz = p.z + (a() - .5) * (p.d - .4), t = a(), r = t < .8 ? .1 : t < .94 ? .2 : .3; if (!p.livre(cx, cz, r)) continue;
      const giro = a() > .5 ? Math.PI / 2 : 0; p.usar(cx, cz, r * 2, r * 2);
      if (t < .4) { res.push([cx, p.T, cz, giro]); [-1, 1].forEach((o) => pontas.push([cx + Math.cos(giro) * o * .055, p.T, cz - Math.sin(giro) * o * .055, giro])); } else if (t < .8) cer.push([cx, p.T, cz, giro]); else if (t < .94) chips.push([cx, p.T + .01, cz, giro]); else bob.push([cx, p.T, cz, giro]);
    }
    if (res.length) { repetir(pai, gCaixa(.1, .045, .06, .006), liso("#1c1d20", .5), res); repetir(pai, gCaixa(.034, .049, .064, .006), metal("#dfe2e6", .3), pontas); }
    if (cer.length) repetir(pai, gCaixa(.12, .07, .07, .01), liso("#b59d74", .5), cer);
    if (chips.length) repetir(pai, gCaixa(.3, .07, .24, .012), plastico("#1a1b1e", .55, .06), chips);
    if (bob.length) repetir(pai, gCaixa(.44, .22, .44, .04), plastico("#55585f", .55, .05), bob);
  };
  // Fila de bobinas e capacitores sólidos ao lado do processador. lista: [x, z].
  const regulagem = (pai, p, lista, peca = null) => {
    repetir(pai, gCaixa(.46, .3, .46, .05), plastico("#4a4d55", .5, .05), lista.map(([x, z]) => [x, p.T, z]), peca);
    repetir(pai, gTubo(.17, .34, .17, .03), metal("#d3d7dc", .22), lista.map(([x, z]) => [x, p.T, z + .52]), peca); lista.forEach(([x, z]) => p.usar(x, z + .25, .55, 1.05));
  };

  // Dissipador: base e aletas finas. fila: "x" quando as aletas ficam lado a lado da esquerda para a direita.
  const aletas = (pai, w, h, d, x, y, z, n, m, peca = null, { fila = "x", base = .12, grosso = .05 } = {}) => {
    if (base) caixa(pai, w, base, d, m, x, y, z, peca, .02);
    const emX = fila === "x", l = (emX ? w : d) - grosso;
    repetir(pai, gCaixa(emX ? grosso : w, h - base, emX ? d : grosso, .008), m, Array.from({ length: n }, (_, i) => { const o = -l / 2 + i * l / (n - 1); return [x + (emX ? o : 0), y + base, z + (emX ? 0 : o)]; }), peca);
  };
  // Chapa curva com a borda arredondada. forma: contorno visto de cima. altura(x, z): quanto cada ponto sobe.
  const casca = (pai, forma, altura, esp, m, x, y, z, peca = null, { n = 120, inverte = false, centro = [0, 0] } = {}) => {
    const [cx, cz] = centro, borda = forma.getSpacedPoints(n).map((p) => [p.x - cx, -p.y - cz]), r = esp / 2, meias = Array.from({ length: 20 }, (_, i) => i / 20.6), voltas = 6;
    const aneis = [...meias.map((s) => [s, -1]), ...Array.from({ length: voltas + 1 }, (_, i) => [null, -Math.PI / 2 + i * Math.PI / voltas]), ...[...meias].reverse().map((s) => [s, 1])];
    const geo = new PlaneGeometry(1, 1, n, aneis.length - 1), p = geo.attributes.position, q = geo.attributes.normal;
    aneis.forEach(([s, a], k) => { for (let i = 0; i <= n; i++) { const [bx, bz] = borda[inverte ? n - i : i], l = Math.hypot(bx, bz), e = s === null ? 1 - r * (1 - Math.cos(a)) / l : s * (1 - r / l), px = cx + bx * e, pz = cz + bz * e; p.setXYZ(k * (n + 1) + i, px, altura(px, pz) + (s === null ? r * Math.sin(a) : r * a), pz); } });
    geo.computeVertexNormals();
    if (q.getY((aneis.length - 4) * (n + 1) + 2) < 0) return casca(pai, forma, altura, esp, m, x, y, z, peca, { n, inverte: true, centro });
    for (let k = 0; k < aneis.length; k++) { const a = k * (n + 1), b = a + n, v = [q.getX(a) + q.getX(b), q.getY(a) + q.getY(b), q.getZ(a) + q.getZ(b)], l = Math.hypot(...v) || 1; [a, b].forEach((i) => q.setXYZ(i, ...v.map((c) => c / l))); }
    return por(pai, geo, m, x, y, z, peca);
  };
  const cobre = () => metal("#c47a4a", .24);
  const tuboDeCalor = (pai, pontos, r = .16, peca = null) => cabo(pai, pontos, r, cobre(), peca);

  /** Ventoinha. eixo: para onde ela sopra ("y", "z" ou "x"). radial: roda de pás finas em volta, que sopra pelos lados. O centro da base fica em x, y, z. */
  const ventoinha = (pai, R, h, x, y, z, { peca = "ventoinha", pas = 9, quadro = true, eixo = "y", cor = "#2c2e35", corPas = cor, radial = false, marca = null } = {}) => {
    const g = new Group(); g.position.set(x, y, z); if (eixo === "z") g.rotation.x = Math.PI / 2; if (eixo === "x") g.rotation.z = -Math.PI / 2; pai.add(g);
    const m = plastico(cor, .5, .06), mp = plastico(corPas, .42, .04), L = R * 2 + .3;
    if (quadro) {
      laje(g, comFuros(redondo(L, L, .22), circulo(R + .06)), h, m, 0, 0, 0, peca, .03); caixa(g, L - .1, .07, .24, m, 0, 0, 0, peca, .02); caixa(g, .24, .07, L - .1, m, 0, 0, 0, peca, .02);
      repetir(g, gTubo(.11, .02, .11, .004), liso("#0b0b0d", .9), [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (L / 2 - .2), h - .008, b * (L / 2 - .2)]), peca);
    }
    if (radial) {
      const n = Math.round(R * 22); laje(g, comFuros(circulo(R), circulo(R - .1)), .07, mp, 0, h - .1, 0, peca, .01); laje(g, circulo(R), .06, mp, 0, .06, 0, peca, .01);
      repetir(g, gCaixa(R * .26, h - .16, .035, .006), mp, Array.from({ length: n }, (_, i) => { const a = i / n * 6.283; return [Math.cos(a) * R * .85, .1, Math.sin(a) * R * .85, -a + .55]; }), peca);
      tubo(g, R * .5, h * .78, mp, 0, .06, 0, peca, R * .42, .06);
    } else {
      tubo(g, R * .34, h * .84, mp, 0, .08, 0, peca, R * .34, .05);
      repetir(g, gCaixa(R * .66, .045, R * .52, .012), mp, Array.from({ length: pas }, (_, i) => { const a = i / pas * 6.283; return [Math.cos(a) * R * .64, h * .5, Math.sin(a) * R * .64, -a, .52]; }), peca);
    }
    if (marca) plano(g, R * .56, R * .56, textura(200, 200, (c, w) => { c.fillStyle = "#e7e4dc"; c.beginPath(); c.arc(w / 2, w / 2, w * .48, 0, 7); c.fill(); c.fillStyle = "#23252b"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `800 44px ${FONTE}`; c.fillText(marca, w / 2, w * .42); c.font = `600 24px ${FONTE}`; c.fillText("DC 12V", w / 2, w * .64); }), 0, (radial ? h * .78 + .06 : h * .84 + .08) + .004, 0, peca, { transparent: true, depthWrite: false });
    return g;
  };

  // Disco rígido de notebook, com a etiqueta e o furinho de ar.
  const hd = (pai, x, y, z, { giro = 0, peca = "hd", nome = "DISCO RÍGIDO", tamanho = "60 GB", w = 3.77, d = 2.64, h = .36 } = {}) => {
    const g = new Group(); g.position.set(x, y, z); g.rotation.y = giro; pai.add(g);
    caixa(g, w, h, d, metal("#a9adb4", .38), 0, 0, 0, peca, .06); caixa(g, w - .3, .02, d - .3, metal("#c6cad0", .3), 0, h, 0, peca, .008);
    plano(g, w * .7, d * .7, etiquetaTecnica(520, 360, [nome, tamanho, "SATA  5400 RPM  5V 0.7A"], { faixa: "#2a7a5a" }), -w * .06, h + .022, 0, peca);
    k.parafusos(g, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (w / 2 - .2), b * (d / 2 - .2)]), h + .01, peca); tubo(g, .06, .01, liso("#17181b"), w / 2 - .5, h + .02, .3, peca); caixa(g, .3, .16, d * .6, plastico("#17181b", .5), w / 2 - .02, .05, 0, peca, .02);
    return g;
  };
  // Leitor de disco fechado: caixa de chapa com o círculo estampado e a etiqueta.
  const leitorFechado = (pai, w, h, d, x, y, z, { peca = "leitor", linhas = ["LEITOR DE DVD", "CLASS 1 LASER PRODUCT"], cor = "#b9bdc3", r = Math.min(w, d) * .36, zc = 0 } = {}) => {
    caixa(pai, w, h, d, metal(cor, .36), x, y, z, peca, .06); laje(pai, comFuros(circulo(r), circulo(r - .1)), .03, metal(cor, .3), x, y + h - .004, z + zc, peca, .012); laje(pai, circulo(r * .34), .035, metal(cor, .28), x, y + h - .004, z + zc, peca, .012);
    plano(pai, w * .42, w * .26, etiquetaTecnica(420, 260, linhas), x + w * .22, y + h + .035, z + zc + d * .3, peca); k.parafusos(pai, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [x + a * (w / 2 - .24), z + b * (d / 2 - .24)]), y + h - .01, peca);
  };
  // Fonte fechada em uma caixa de plástico, com etiqueta e respiros.
  const fonte = (pai, w, h, d, x, y, z, { peca = "fonte", linhas = ["FONTE", "100-240V  50/60Hz", "12V  17A"], cor = "#1b1c20", lados = true } = {}) => {
    caixa(pai, w, h, d, plastico(cor, .5, .08), x, y, z, peca, .08); plano(pai, Math.min(w * .7, 3), Math.min(d * .5, 1.8), etiquetaTecnica(480, 300, linhas, { faixa: "#d9a21c" }), x, y + h + .004, z, peca);
    if (lados) [-1, 1].forEach((l) => repetir(pai, gCaixa(.02, h * .6, .09, .005), liso("#08080a", .9), Array.from({ length: Math.floor(d / .24) - 2 }, (_, i) => [x + l * (w / 2), y + h * .2, z - d / 2 + .4 + i * .24]), peca));
  };
  // Fonte que fica fora do console, na mesa. cabo: pontos do fio dela até a tomada do console. parede: pontos do fio que vai para a parede.
  const fonteDeFora = (pai, x, z, giro, { w = 2, h = 1.2, d = 4.3, cor = "#1b1c20", etiqueta = "#e9e6de", peca = "fonte", linhas = ["FONTE", "100-240V  50/60Hz", "8,5V  5,6A"], cabo: fio = null, parede = null, raio = .1, acesa = "#5ae06a" } = {}) => {
    const g = new Group(), m = plastico(cor, .5, .12); g.position.set(x, 0, z); g.rotation.y = giro; pai.add(g);
    caixa(g, w, h, d, m, 0, 0, 0, peca, .2); laje(g, comFuros(redondo(w - .06, d - .06, .2), redondo(w - .16, d - .16, .16)), .03, plastico("#0c0c0e", .6), 0, h * .5, 0, peca, .005);
    plano(g, w * .74, d * .5, etiquetaTecnica(300, 330, linhas, { fundo: etiqueta }), 0, h + .004, .15, peca); if (acesa) caixa(g, .16, .04, .1, k.luz(acesa, 1.4), 0, h - .015, -d * .38, peca, .01);
    [-1, 1].forEach((l) => deitar(tubo(g, .2, .5, borracha("#141417"), 0, h * .5, l * d / 2 - (l < 0 ? .5 : 0), peca, .16, .04)));
    [fio, parede].forEach((caminho) => { if (caminho) cabo(pai, caminho, raio, borracha("#17171a"), peca).userData.fio = true; });
    return g;
  };

  // ---------- Tomadas ---------- A abertura olha para trás; com lado = 1, olha para a frente.
  const vao = () => liso("#060607", .95);
  const hdmi = (pai, x, y, z, { peca = null, lado = -1 } = {}) => { caixa(pai, .56, .24, .26, metal("#cfd3d9", .28), x, y, z, peca, .03); caixa(pai, .46, .15, .06, vao(), x, y + .045, z + lado * .12, peca, .02); caixa(pai, .34, .04, .07, plastico("#1a1b1f", .5), x, y + .1, z + lado * .125, peca, .008); };
  const usb = (pai, x, y, z, { peca = null, lado = 1, emPe = false, cor = "#e9e6dd", w = .5 } = {}) => { const h = .22, [a, b] = emPe ? [h, w] : [w, h]; caixa(pai, a, b, .1, metal("#cfd3d9", .28), x, y, z, peca, .02); caixa(pai, a - .06, b - .06, .05, vao(), x, y + .03, z + lado * .035, peca, .01); caixa(pai, emPe ? .06 : a - .14, emPe ? b - .14 : .06, .06, plastico(cor, .4), x + (emPe ? .03 : 0), y + (emPe ? .07 : .1), z + lado * .034, peca, .008); };
  const rede = (pai, x, y, z, { peca = null, lado = -1 } = {}) => { caixa(pai, .6, .52, .2, plastico("#2a2c31", .5), x, y, z, peca, .03); caixa(pai, .44, .3, .05, vao(), x, y + .08, z + lado * .09, peca, .01); caixa(pai, .16, .08, .05, vao(), x, y + .36, z + lado * .09, peca, .01); [[-.18, "#ffb52e"], [.18, "#35d06a"]].forEach(([a, c]) => caixa(pai, .09, .06, .04, k.luz(c, .5), x + a, y + .42, z + lado * .09, peca, .01)); };
  const forca = (pai, x, y, z, { peca = null, lado = -1, tres = false } = {}) => { caixa(pai, tres ? .92 : .72, tres ? .62 : .4, .2, plastico("#131316", .5), x, y, z, peca, .08); caixa(pai, tres ? .78 : .58, tres ? .46 : .26, .05, vao(), x, y + .07, z + lado * .09, peca, .06); (tres ? [[-.2, .2], [.2, .2], [0, .36]] : [[-.13, .16], [.13, .16]]).forEach(([a, b]) => { const p = por(pai, new CylinderGeometry(.045, .045, .12, 12), metal("#e4e7ea", .2), x + a, y + b + .02, z + lado * .1, peca); deitar(p); }); };
  // Saída de som e imagem antiga, larga e chata.
  const avMultipla = (pai, x, y, z, { peca = null, lado = -1, w = 1.1 } = {}) => { caixa(pai, w, .34, .2, plastico("#1c1d21", .5), x, y, z, peca, .04); caixa(pai, w - .16, .2, .05, vao(), x, y + .07, z + lado * .09, peca, .03); caixa(pai, w - .34, .05, .06, plastico("#3a3c43", .5), x, y + .14, z + lado * .09, peca, .01); };
  // Grade de respiro: furos redondos em linhas alternadas. de: "cima", "tras", "frente" ou "lado".
  const respiro = (pai, nx, ny, passo, x, y, z, { de = "tras", r = passo * .36, peca = null } = {}) => { const geo = new CylinderGeometry(r, r, .02, 6); repetir(pai, geo, vao(), Array.from({ length: nx * ny }, (_, i) => { const l = Math.floor(i / nx), a = (i % nx - (nx - 1) / 2 + (l % 2) * .5 - .25) * passo, b = (l - (ny - 1) / 2) * passo * .87; return de === "cima" ? [x + a, y, z + b] : de === "lado" ? [x, y + b, z + a, 0, 0, Math.PI / 2] : [x + a, y + b, z, 0, Math.PI / 2]; }), peca).castShadow = false; };

  return { ...k, casca, frontal, botao, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, hd, leitorFechado, fonte, fonteDeFora, hdmi, usb, rede, forca, avMultipla, respiro, plano, visor, gravado, deitar, borracha, ouro, estampa };
}
