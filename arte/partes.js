// Partes comuns das imagens dos cartões: console e controle em 3D, caixa do jogo, títulos e recortes.
import { T, maquete, pixelar, tela, textura } from "./base.js";
import { criarKit } from "../pecas.js";
import { instanteDa, pintarCena, tamanhoDa } from "../tela.js";
import * as O from "./objetos.js";
import * as ANTIGOS from "../controles.js";
import * as MODERNOS from "../controles-modernos.js";
import * as NOVOS from "../controles-novos.js";
import * as PRIMEIROS from "../controles-antigos.js";
import * as RAROS from "../controles-raros.js";
import * as SNK from "../controles-snk.js";
import * as CDI from "../controles-cdi.js";
import * as TRESDO from "../controles-3do.js";

const CONTROLES = { ...ANTIGOS, ...MODERNOS, ...NOVOS, ...PRIMEIROS, ...RAROS, ...SNK, ...CDI, ...TRESDO };

/** Tela dos portáteis: um instante parado do jogo. Na página, quem anima essa imagem é o modelo3d.js. */
export const telaParada = (cena) => () => { const [w, h] = tamanhoDa(cena); return new T.MeshStandardMaterial({ color: "#000000", emissive: "#ffffff", emissiveMap: textura(w * 4, h * 4, (g, L, A) => pintarCena(g, L, A, cena, instanteDa(cena), h > w)), emissiveIntensity: 1 }); };

// comoNaMesa: na mesma posição do modelo 3D da página. Sem isso, o PlayStation 2 fica em pé.
export async function console3d(g, nome, etiqueta, comoNaMesa = false) {
  const { default: { montar, cena } } = await import(`../oficinas/${nome}.js`), kit = criarKit(g), medidas = montar(kit, etiqueta, telaParada(cena)), { pose, escala } = medidas;
  kit.camadas.forEach(({ g: c, mover }) => { const [x, y, z, gx = 0] = mover?.(0, 0) ?? [0, 0, 0]; c.position.add(new T.Vector3(x, y, z)); c.rotation.x = gx; }); // cada parte no lugar em que fica montada
  medidas.escondidas?.forEach((p) => g.traverse((m) => { if (m.userData.peca === p) m.visible = false; }));
  // Casca transparente: na figura ela fica cheia, porque o contorno não enxerga vidro.
  if (medidas.cascaFechada) kit.camadas.filter((c) => !c.solta).forEach((c) => c.g.traverse((m) => { if (!m.material?.transparent || m.material.map) return; m.material = m.material.clone(); Object.assign(m.material, { transparent: false, opacity: 1, depthWrite: true }); }));
  const dele = kit.camadas.filter((c) => c.nome !== "Fonte de fora" || void c.g.removeFromParent()); // a fonte que fica na mesa não aparece
  if (pose || escala) {
    // Consoles de 2001 em diante: do tamanho certo e, os que ficam em pé, no suporte.
    const todo = new T.Group(), corpo = new T.Group(), p = pose?.(1) ?? {}; dele.forEach((c) => (c.solta ? todo : corpo).add(c.g)); todo.add(corpo); g.add(todo);
    todo.scale.setScalar(escala ?? 1); corpo.rotation.order = "YXZ"; corpo.rotation.set(p.rx ?? 0, 0, p.rz ?? 0); corpo.position.set(p.x ?? 0, p.y ?? 0, p.z ?? 0); return medidas;
  }
  if (!medidas.cascaFechada) dele.filter((c) => (medidas.inteiro ? c.solta : c.y === 0) && c !== dele[0]).forEach((c) => c.g.removeFromParent()); // o que fica solto na mesa
  if (nome !== "ps2" || comoNaMesa) return medidas;
  // O PlayStation 2 fica em pé, com o nome lido na horizontal.
  const deitado = new T.Group(); deitado.add(...g.children); g.add(deitado); deitado.rotation.z = Math.PI / 2; deitado.position.set(1, 7.3, 0);
  deitado.traverse((m) => { if (m.geometry?.type === "PlaneGeometry" && m.geometry.parameters.height > 1) m.visible = false; });
  kit.caixa(g, 4.4, .55, 7, O.cor("#2b48b0", .35), 0, 0, 0, null, .12);
  g.updateMatrixWorld(true); const face = new T.Box3().setFromObject(deitado).min.x, nomePs2 = kit.letreiro(g, "PS2", 1.9, "#6f9cff", face - .03, 9.6, 0, { de: "frente", peso: 800, espaco: 8 }); nomePs2.rotation.y = -Math.PI / 2;
  return medidas;
}
// O que os controles usam da pasta do site e que aqui não vem no kit de peças
const daMesa = (k) => ({
  encostar() {}, grupo: O.grupo, mapa: (map, roughness = .6, extra) => new T.MeshStandardMaterial({ map, roughness, ...extra }),
  acesa: (map, forca = 1) => new T.MeshStandardMaterial({ color: "#000000", roughness: .5, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: forca }),
  chapa(pai, w, h, m, x, y, z, { rx = 0, ry = 0, rz = 0, sombra = false } = {}) { const c = k.por(pai, new T.PlaneGeometry(w, h), m, x, y, z); c.rotation.set(rx, ry, rz); c.castShadow = sombra; return c; },
});
export function controle(k, g, nome, opcoes) { CONTROLES[nome]({ ...k, ...daMesa(k) }, g, opcoes); }

/** Foto de um objeto sozinho, com o fundo transparente, para usar na capa da caixa. */
export function retrato(w, h, larg, montar, { olho = [6, 9, 30], alvo = [0, 0, 0] } = {}) {
  const { cena, objeto, k } = maquete({ sol: ["#fff3dc", 3, [-9, 14, 16]], ceu: ["#ffffff", "#b59a8a", 1.3], contra: ["#ffffff", 1.6, [8, 6, -12]] });
  montar(k, objeto(), objeto);
  const alt = larg * h / w, c = new T.OrthographicCamera(-larg / 2, larg / 2, alt / 2, -alt / 2, .1, 200); c.position.set(...olho); c.lookAt(...alvo);
  return pixelar(cena, c, w, h, { amostras: 2, contorno: null });
}
/** Cola um recorte na capa, com um contorno escuro em volta. */
export function colar(c, foto, x, y, w, h = w * foto.height / foto.width, { traco = 9, cor = "#14113d", giro = 0 } = {}) {
  const vulto = tela(foto.width, foto.height, (g) => { g.drawImage(foto, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = cor; g.fillRect(0, 0, foto.width, foto.height); });
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(giro);
  if (traco) for (let a = 0; a < 16; a++) c.drawImage(vulto, -w / 2 + Math.cos(a / 8 * Math.PI) * traco, -h / 2 + Math.sin(a / 8 * Math.PI) * traco, w, h);
  c.drawImage(foto, -w / 2, -h / 2, w, h); c.restore();
}

/** Caixa do jogo: capa e lombada pintadas em canvas. */
export function caixaDoJogo(k, g, { cor, pintar, lombada }) {
  const w = 10.2, h = 14, d = 2.3, liso = O.cor(cor, .38);
  k.caixa(g, w, h, d, liso, 0, 0, 0, null, .12);
  const folha = (a, b, desenhar) => O.pintura(textura(a, b, desenhar), .4);
  k.por(g, new T.PlaneGeometry(w - .2, h - .2), folha(1000, 1380, pintar), 0, h / 2, d / 2 + .02);
  const l = k.por(g, new T.PlaneGeometry(d - .24, h - .2), folha(206, 1380, lombada), -w / 2 - .02, h / 2, 0); l.rotation.y = -Math.PI / 2; const r = k.por(g, new T.PlaneGeometry(d - .24, h - .2), l.material, w / 2 + .02, h / 2, 0); r.rotation.y = Math.PI / 2;
}
/** Título em linhas, cada uma ocupando a largura. Cada letra pode ter a sua cor. */
export function titulo(c, linhas, { x, y, larg, fonte, tintas, contorno = "#14113d", traco = .2, folga = .9, torto = 0, sombra = 0 }) {
  c.textBaseline = "alphabetic"; c.lineJoin = "round"; let topo = y, n = 0;
  linhas.forEach(([texto, escala = 1]) => {
    c.font = fonte.replace("{}", 100); const corpo = 100 * larg * escala / c.measureText(texto).width; c.font = fonte.replace("{}", corpo);
    const inicio = x + larg * (1 - escala) / 2, base = topo + corpo * .76; let px = inicio; const letras = [...texto].map((t) => { const l = [t, px, c.measureText(t).width]; px += l[2]; return l; });
    [0, 1].forEach((passo) => letras.forEach(([t, lx, lw], i) => { c.save(); c.translate(lx + lw / 2, base + (torto ? (i % 2 ? 1 : -1) * corpo * .03 * torto : 0)); c.rotate(torto * (i % 2 ? .05 : -.05)); c.textAlign = "center";
      if (!passo) { c.strokeStyle = contorno; c.lineWidth = corpo * traco; if (sombra) { c.strokeText(t, 0, corpo * sombra); } c.strokeText(t, 0, 0); } else { c.fillStyle = tintas[(n + i) % tintas.length]; c.fillText(t, 0, 0); } c.restore(); }));
    n += texto.length; topo += corpo * folga;
  });
  return topo;
}
/** Título na lombada, escrito de cima para baixo. */
export const lombada = (cor, texto, tinta, fonte, corpo = 96) => (c, w, h) => { c.fillStyle = cor; c.fillRect(0, 0, w, h); c.fillStyle = "#00000022"; c.fillRect(w - 26, 0, 26, h); c.save(); c.translate(w * .47, h * .06); c.rotate(Math.PI / 2); c.textBaseline = "middle"; c.font = fonte.replace("{}", corpo); c.fillStyle = tinta; c.fillText(texto, 0, 0, h * .86); c.restore(); };

export const DIA = { sol: ["#fff2d8", 3.2, [-15, 24, 16]], ceu: ["#ffffff", "#9aa58a", .85], contra: ["#ffffff", 1.2, [14, 12, -18]] };
export const radial = (c, w, h, x, y, r, dentro) => { const g = c.createRadialGradient(x, y, 20, x, y, r); g.addColorStop(0, dentro); g.addColorStop(1, dentro.slice(0, 7) + "00"); c.fillStyle = g; c.fillRect(0, 0, w, h); };
export const liso2 = (c, x, y, w, h, cor) => { c.fillStyle = cor; c.fillRect(x, y, w, h); };

export const campina = (k, objeto, solo, x0 = -20, x1 = 20) => O.terreno(k, objeto((x0 + x1) / 2, 0, 0, { traco: 0 }), { larg: x1 - x0, ...O.PISOS.grama(solo) });
/** Asfalto com faixa, linha de largada quadriculada e zebra na borda da frente. */
export const pista = (k, objeto, x0 = -20, x1 = 20) => {
  const g = objeto(0, 0, 0, { traco: 0 }), larg = x1 - x0, m = (x0 + x1) / 2;
  O.terreno(k, g, { larg, ...O.PISOS.asfalto() }); g.position.x = m;
  const e = objeto(m, 0, 0, { traco: 0 }), claro = O.cor("#fff6e4", .6), vermelho = O.cor("#e0392e", .5); for (let i = 0; i < larg / 2; i++) k.caixa(e, 2, .4, 1.1, i % 2 ? claro : vermelho, -larg / 2 + 1 + i * 2, -.12, 10.6, null, .08);
  for (let i = 0; i < larg / 4.4; i++) k.caixa(e, 2.5, .03, .4, O.cor("#ffe28a", .6), -larg / 2 + 2 + i * 4.4, 0, 4.9, null, .005); return g;
};

// ---------- Faixas da página do jogo ----------

export const L = 560, A = 96, PX = 10; // tamanho em pixels e pixels por unidade da maquete
export const CHAO = 74; // altura do horizonte na faixa
/** Terreno raso, para a vista de lado. */
export const piso = (k, objeto, medidas, y = 0) => O.terreno(k, objeto(0, y, 0, { traco: 0 }), { ...medidas, larg: 62, z0: -4.4, z1: 2.4 });
export const espalhar = (lista, montar) => lista.forEach(([x, z = -2, esc = 1, ...resto], i) => montar(x, z, esc, i, ...resto));
/** Repete a paisagem de 280 em 280 pixels, com o segundo trecho espelhado para não haver emenda. */
export const espelhar = (g, pintar) => { [0, 1].forEach((i) => { g.save(); if (i) { g.translate(L, 0); g.scale(-1, 1); } g.beginPath(); g.rect(0, 0, L / 2, A); g.clip(); pintar(g, i); g.restore(); }); };
