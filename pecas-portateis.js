// Partes que se repetem nos portáteis: pilhas, bateria, alto-falante, borrachas dos botões e cartuchos pequenos.
import { Group, Shape, circulo, comFuros } from "./pecas.js";
import { modernas, apoiado } from "./pecas-modernas.js";

export * from "./pecas-modernas.js";

/** A imagem toda da tela, sem cortar as sobras. Serve para a tela que tem outra proporção. */
export const inteira = (m) => { const u = m.geometry.attributes.uv, p = m.geometry.attributes.position; m.geometry.computeBoundingBox(); const { min, max } = m.geometry.boundingBox; for (let i = 0; i < u.count; i++) u.setXY(i, (p.getX(i) - min.x) / (max.x - min.x), (p.getY(i) - min.y) / (max.y - min.y)); return m; };
/** Chama desenhar e tira da mira o que ele puser em pai: a peça acende no defeito, mas a seta não aponta para ela. */
export const semMira = (pai, desenhar) => { const n = pai.children.length; desenhar(); pai.children.slice(n).forEach((g) => g.traverse((m) => { m.userData.fio = true; })); };
export const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

/** Portátil que abre como um caderno. Devolve uma função que cria as camadas da tampa, desenhadas a partir da dobradiça: z vai de 0 até o fundo da tampa.
 * y e z: lugar da dobradiça. dobra: quanto a tampa se levanta em relação à base. Antes de as peças se separarem, ela deita inteira. afasta: quanto ela vai para trás nessa hora; negativo traz para cima da base. */
export const dobradica = (camada, { y, z = 0, dobra = .62, afasta = -1.2 }) => (sobe, opcoes) => camada(y, sobe, { ...opcoes, mover: (_, total) => [0, 0, z - afasta * suave(.3, 1, total), dobra * (1 - suave(0, .5, total))] });

/** Retângulo de cantos redondos, de z0 (atrás) até z1 (na frente). r: raio dos cantos de trás. R: dos cantos da frente. b: quanto a beirada da frente é arqueada. */
export const folha = (w, z0, z1, r, R = r, b = 0) => { const s = new Shape(), t = -z0, f = -z1; s.moveTo(-w + r, t); s.lineTo(w - r, t); s.quadraticCurveTo(w, t, w, t - r); s.lineTo(w, f + R + b); s.quadraticCurveTo(w, f + b, w - R, f + b * .5); s.quadraticCurveTo(0, f - b * .5, -w + R, f + b * .5); s.quadraticCurveTo(-w, f + b, -w, f + R + b); s.lineTo(-w, t - r); s.quadraticCurveTo(-w, t, -w + r, t); return s; };

/** As quatro cascas do portátil dobrável. A dobradiça fica em z = 0: a base vem para a frente e a tampa vai para trás.
 * raio: cantos longe da dobradiça. R: grossura da dobradiça. nos: onde ficam os dois anéis da base, em partes da meia largura. */
export function conchas(kit, k, { LARG, PROF, BASE, TAMPA, raio = .36, junto = .12, R = .27, nos = [.36, .66], angulo = .5, dobra = .62, afasta = -1.2, arco = 0, aba }) {
  const { camada, laje, rolo, metal } = k, W = LARG / 2, Z0 = R * .7, ZF = Z0 + PROF, EY = BASE - .07;
  const { pose, pisoEmPe } = apoiado(kit, LARG, PROF, BASE, { angulo, frente: ZF, w: Math.min(LARG * .62, 4.4), para: [.6, -.6], aba });
  const chao = (f = 0) => folha(W - f, Z0 + f, ZF - f, Math.max(.04, junto - f), Math.max(.05, raio - f), arco), ceu = (f = 0) => folha(W - f, -ZF + f, -Z0 - f, Math.max(.05, raio - f), Math.max(.04, junto - f)), tampa = dobradica(camada, { y: EY, dobra, afasta }), [n0, n1] = nos.map((n) => n * W);
  /** Metade de baixo: o fundo, com os furos pedidos, e a parede em volta. */
  const fundo = (pai, m, furos = [], alto = BASE * .5) => { laje(pai, furos.length ? comFuros(chao(0), ...furos) : chao(0), .08, m, 0, 0, 0, null, .04, 3); laje(pai, comFuros(chao(0), chao(.1)), alto, m, 0, .04, 0, null, .03, 3); };
  /** Metade de cima da base, com os dois anéis da dobradiça. y: de onde ela começa. */
  const painel = (pai, m, y, furos, peca, quina = .09) => { laje(pai, furos.length ? comFuros(chao(0), ...furos) : chao(0), BASE - y, m, 0, 0, 0, peca, quina, 5); [-1, 1].forEach((l) => rolo(pai, R, n1 - n0, m, l * (n0 + n1) / 2, EY - y, 0, false, peca)); };
  /** Costas da tampa e o miolo da dobradiça. */
  const capa = (pai, m, peca, { face = .07, quina = .09 } = {}) => { laje(pai, ceu(0), .1, m, 0, face - TAMPA, 0, peca, quina * .5, 4); laje(pai, comFuros(ceu(0), ceu(.09)), TAMPA * .6, m, 0, face - TAMPA + .03, 0, peca, .03, 3); };
  const miolo = (pai, m, peca) => { rolo(pai, R * .97, n0 * 2 - .05, m, 0, 0, 0, false, peca); [-1, 1].forEach((l) => rolo(pai, R * .42, .3, metal("#c9cdd3", .28), l * (n0 + .1), 0, 0, false, peca)); };
  /** Face de dentro da tampa. */
  const moldura = (pai, m, furos, peca, { face = .07, alto = TAMPA * .4, quina = .07 } = {}) => laje(pai, furos.length ? comFuros(ceu(0), ...furos) : ceu(0), alto, m, 0, face - alto, 0, peca, quina, 5);
  return { W, Z0, ZF, EY, pose, pisoEmPe, piso: [LARG, PROF * 2], chao, ceu, tampa, fundo, painel, capa, miolo, moldura };
}

/** Lê a cor de uma peça escrita assim: "metal:#c9cdd3", "brilho:#101014", "plastico:#fff", "fosco:#222" ou "claro:#dfe8ee" (transparente). */
export const tintas = ({ prateado, liso, plastico, translucido }) => (s) => { const i = s.indexOf(":"), c = s.slice(i + 1); return { metal: () => prateado(c, .32), brilho: () => liso(c, .13), plastico: () => plastico(c, .38, .04), fosco: () => plastico(c, .62, .08), claro: () => translucido(c, .56, .1) }[s.slice(0, i)](); };

/** As partes modernas e as dos portáteis, em volta do kit de peças. */
export function portateis(kit) {
  const k = modernas(kit), { caixa, tubo, laje, repetir, plano, plastico, liso, metal, gTubo, gCaixa } = k;
  // Tubo deitado, com o meio no ponto pedido: ao longo da profundidade (emZ) ou da largura
  const rolo = (pai, r, c, m, x, y, z, emZ, peca) => { const t = tubo(pai, r, c, m, emZ ? x : x + c / 2, y, emZ ? z - c / 2 : z, peca); t.rotation[emZ ? "x" : "z"] = Math.PI / 2; return t; };
  const grupo = (pai, x = 0, y = 0, z = 0, giro = 0) => { const g = new Group(); g.position.set(x, y, z); g.rotation.y = giro; pai.add(g); return g; };

  /** Pilha deitada. lado: para onde aponta o polo positivo (1 ou -1). */
  const pilha = (pai, x, y, z, r, c, { emZ = true, lado = 1, peca = "pilhas", cor = "#23252b", faixa = "#d98b2b" } = {}) => [[0, c, plastico(cor, .4), r], [lado * c * .33, c * .345, plastico(faixa, .36), r * 1.012], [lado * (c / 2 + .04), .1, metal("#d9dde2", .25), r * .33]].forEach(([d, comp, m, raio]) => rolo(pai, raio, comp, m, emZ ? x : x + d, y, emZ ? z + d : z, emZ, peca));
  /** Contato de metal com a molinha. lado: para onde a mola aponta. */
  const contato = (pai, x, y, z, r, { emZ = true, lado = 1, peca } = {}) => { const m = metal("#d3d7dc", .24); caixa(pai, emZ ? r * 1.5 : .03, r * 1.5, emZ ? .03 : r * 1.5, m, x, y - r * .75, z, peca, .01); [.03, .08, .13].forEach((d) => rolo(pai, r * (.62 - d * 1.6), .025, metal("#e2e5e9", .2), emZ ? x : x + lado * d, y, emZ ? z + lado * d : z, emZ, peca)); };
  /** Bateria de lítio, com o aviso impresso. */
  const bateria = (pai, w, h, d, x, y, z, peca, map, { cor = "#2c2d33", r = .05 } = {}) => { caixa(pai, w, h, d, plastico(cor, .45), x, y, z, peca, r); if (map) plano(pai, w * .86, d * .8, map, x, y + h + .004, z, peca); };
  /** Alto-falante redondo, com o cone para cima. */
  const falante = (pai, x, y, z, r, peca) => { tubo(pai, r, .14, metal("#aeb3bb", .35), x, y, z, peca, r, .03); laje(pai, comFuros(circulo(r * .95, x, z), circulo(r * .76, x, z)), .03, plastico("#2b2b30", .6), 0, y + .135, 0, peca, .01); tubo(pai, r * .78, .02, plastico("#151518", .85), x, y + .13, z, peca); tubo(pai, r * .4, .06, plastico("#232328", .55), x, y + .14, z, peca, r * .26, .03); };
  /** Trilhas douradas que o botão encosta. lista: [x, z, raio]. */
  const trilhas = (pai, lista, y = .072, peca = null) => lista.forEach(([x, z, r]) => { tubo(pai, r, .012, metal("#e2b85a", .3), x, y, z, peca); [-.4, 0, .4].forEach((d) => caixa(pai, .028, .016, r * 1.7 * Math.sqrt(1 - d * d), plastico("#1b4a33", .6), x + d * r, y, z, null, 0)); });
  /** Borracha dos botões: a base fina e um calombo para cada botão. */
  const borrachas = (pai, forma, domos, peca, cor = "#cfcabd", y = 0) => { const m = plastico(cor, .8, .04); laje(pai, forma, .06, m, 0, y, 0, peca, .02); domos.forEach(([x, z, r]) => { tubo(pai, r, .1, m, x, y + .05, z, peca, r * .82, .03); tubo(pai, r * .5, .02, plastico("#26262a", .8), x, y + .14, z, peca); }); };
  /** Cartucho de Game Boy, com o rótulo para cima. O lado de cima dele fica para trás. */
  const cartucho = (pai, z, map, { x = 0, w = 2.6, h = 2.95, e = .36, cor = "#8d8b94", dente = .2, lugar = [.8, .62, -.12] } = {}) => {
    const m = plastico(cor, .46), s = new Shape(), a = w / 2, b = h / 2, [lw, lh, lz] = lugar; [[-a, -b], [a, -b], [a, b - dente * 1.6], [a - dente, b - dente * 1.6], [a - dente, b], [-a, b]].forEach(([p, q], i) => s[i ? "lineTo" : "moveTo"](x + p, q - z)); s.closePath(); laje(pai, s, e, m, 0, 0, 0, null, .05, 3);
    repetir(pai, gCaixa(w * .16, .03, .035, .01), plastico(cor, .6), [-1, 1].flatMap((l) => [0, 1, 2, 3].map((i) => [x + l * w * .36 - (l > 0 ? dente * .4 : 0), e - .005, z - b + .2 + i * .09]))); laje(pai, comFuros(formaRet(w * .46, h * .12, x - dente * .3, z - b + .32), formaRet(w * .43, h * .1, x - dente * .3, z - b + .32)), .012, plastico("#6f6d77", .6), 0, e, 0, null, 0);
    plano(pai, w * lw, h * lh, map, x, e + .006, z - h * lz);
  };
  const formaRet = (w, d, x, z) => { const s = new Shape(); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b], i) => s[i ? "lineTo" : "moveTo"](x + a * w / 2, b * d / 2 - z)); s.closePath(); return s; };
  return { ...k, rolo, grupo, pilha, contato, bateria, falante, trilhas, borrachas, cartucho };
}
