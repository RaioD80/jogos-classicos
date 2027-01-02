// Controles dos videogames mais antigos. Mesmo formato do controles.js: o controle fica no centro do grupo, com o fio saindo por trás.
import { Group, Shape, redondo, circulo, comFuros, textura } from "./pecas.js";
import { MeshStandardMaterial, PlaneGeometry, SphereGeometry } from "./lib/three.js";
import { antigas, estriado, lenha } from "./pecas-antigas.js";
import { portateis } from "./pecas-portateis.js";

// Os dois controles do Telejogo II, com o fio até a parte de trás da caixa. Aqui as medidas são as da mesa.
export function telejogo2(k, g) {
  const pau = lenha(k, { cor: "#c08a4e", escuro: "#7a4c22", claro: "#e6bb82", semente: 13 }), preto = k.plastico("#222226", .44), fosco = k.plastico("#141416", .6);
  [[-3.6, 6.4, .3, [[-3.9, .3, 4.4], [-5, .11, 3.6], [-6.5, .11, 2], [-6.7, .11, -1.6], [-5, .11, -4], [-2.4, .4, -3.7], [-1.9, .92, -2.68]]], [4.4, 6.7, -.34, [[4.95, .3, 4.8], [6.2, .11, 3.8], [7, .11, 1], [6.7, .11, -2.6], [4, .11, -4.5], [0, .11, -4.5], [-.6, .5, -3.6], [-.6, .92, -2.68]]]].forEach(([x, z, giro, fio]) => {
    const c = k.grupo(g, x, 0, z, giro); k.laje(c, comFuros(redondo(2.7, 3.7, .12), redondo(2.3, 3.3, .06)), 1, pau, 0, .04, 0, null, .05); k.laje(c, redondo(2.34, 3.34, .06), .9, preto, 0, .06, 0, null, .02);
    k.laje(c, comFuros(circulo(.72, 0, -.45), circulo(.56, 0, -.45)), .06, k.metal("#c9cdd2", .3), 0, .95, 0, null, .015); k.tubo(c, .58, .02, fosco, 0, .95, -.45); k.tubo(c, .13, .9, k.metal("#dfe2e6", .2), 0, .95, -.45); const b = k.por(c, new SphereGeometry(.3, 24, 18), preto, 0, 1.95, -.45); b.castShadow = true;
    k.tubo(c, .3, .18, k.plastico("#d8402e", .36), 0, .95, 1, null, .3, .06); k.letreiro(c, "TELEJOGO II", .2, "#e9e4d6", 0, .965, .42, { espaco: 2 }); k.encostar(g, 2.8, 3.8, x, z, giro); k.cabo(g, fio, .1, fosco);
  });
}

// Controle do Odyssey: caixa preta com a alavanca em um furo de oito pontas e o botão vermelho no canto.
export function odyssey(k, g) {
  const preto = k.plastico("#1f1f23", .44), fosco = k.plastico("#141417", .6), prata = k.metal("#b9bdc2", .32), estrela = (r, q, z) => { const s = new Shape(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + Math.PI / 2, t = i % 2 ? q : r; s[i ? "lineTo" : "moveTo"](Math.cos(a) * t, -z + Math.sin(a) * t); } s.closePath(); return s; };
  k.laje(g, redondo(4.9, 6.8, .34), 1.1, preto, 0, 0, 0, null, .1, 4); k.laje(g, redondo(4.7, 6.6, .3), .8, preto, 0, 1, 0, null, .1, 4); k.laje(g, comFuros(redondo(4.5, 6.4, .24), estrela(1.34, .86, .5)), .1, fosco, 0, 1.76, 0, null, .02); k.laje(g, comFuros(redondo(4.5, 6.4, .24), redondo(4.36, 6.26, .2)), .03, prata, 0, 1.86, 0, null, 0);
  k.tubo(g, 1.3, .02, k.liso("#050506", .9), 0, 1.79, .5); k.tubo(g, .5, .5, fosco, 0, 1.7, .5, null, .72, .08); const m = k.tubo(g, .26, 2.9, preto, 0, 1.9, .5, null, .4, .12); m.rotation.z = -.1; m.rotation.x = -.05;
  k.laje(g, redondo(1.25, 1.25, .14), .3, k.plastico("#cf2c20", .34), -1.42, 1.84, -2.3, null, .07); k.letreiro(g, "ODYSSEY", .42, "#e9ebe6", .62, 1.872, -2.3, { peso: 800, italico: true, espaco: 2 }); k.tubo(g, .2, .6, fosco, 0, .7, -3.3).rotation.x = -Math.PI / 2; k.encostar(g, 5, 6.9, 0, 0);
}

// Controle do Intellivision, em três partes, para poder abrir: o corpo, a folha de contatos e a tampa com os números e o disco.
export const MATTEL = { corpo: "#35231b", escuro: "#1d120d", tecla: "#dcc08a", brilho: "#ffffff", letra: "#2b1a10", disco: "#dcc28e" };
const MEDIDA = [2, 4.7]; // largura e comprimento
export function corpoMattel(k, g, { corpo, escuro } = MATTEL, peca = null) {
  k.laje(g, redondo(...MEDIDA, .16), .5, k.plastico(corpo, .46), 0, 0, 0, peca, .06, 3); k.laje(g, redondo(MEDIDA[0] - .24, MEDIDA[1] - .24, .1), .03, k.plastico(escuro, .6), 0, .49, 0, peca, .005);
  k.repetir(g, k.gCaixa(.1, .24, .72, .03), k.plastico(escuro, .5), [-1, 1].flatMap((l) => [-1.5, -.62].map((z) => [l * 1.03, .14, z])), peca);
}
/** Folha transparente com as trilhas de prata: doze contatos dos números e a roda do disco. */
export function folhaMattel(k, g, peca = null) {
  k.laje(g, redondo(1.72, 4.4, .1), .03, k.plastico("#e0bd72", .3, .02), 0, 0, 0, peca, .005); const t = textura(430, 1100, (c, w, h) => {
    c.fillStyle = "#e0bd72"; c.fillRect(0, 0, w, h); c.strokeStyle = "#f4f6f8"; c.lineWidth = 9; c.lineCap = "round"; for (let i = 0; i < 12; i++) { const x = 90 + (i % 3) * 125, y = 120 + Math.floor(i / 3) * 112; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 46, y + 40); c.lineTo(x + 46 + (i % 3) * 3, 620); c.stroke(); c.fillStyle = "#f4f6f8"; c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill(); c.fillStyle = "#4a4f57"; c.beginPath(); c.arc(x, y, 15, 0, 7); c.fill(); }
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; c.beginPath(); c.arc(w / 2, 830, 132, a + .05, a + .34); c.lineWidth = 34; c.lineCap = "butt"; c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * 110, 830 + Math.sin(a) * 110); c.lineTo(w / 2 + Math.cos(a) * 62, 830 + Math.sin(a) * 62); c.stroke(); } c.beginPath(); c.arc(w / 2, 830, 60, 0, 7); c.stroke(); for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(120 + i * 24, 620); c.lineTo(120 + i * 24, 690); c.stroke(); }
  });
  const m = k.por(g, new PlaneGeometry(1.72, 4.4), k.estampa(t, .32), 0, .034, 0, peca); m.rotation.x = -Math.PI / 2; m.castShadow = false;
}
export function tampaMattel(k, g, { corpo, escuro, tecla, brilho, letra, disco } = MATTEL, peca = null) {
  const m = k.plastico(corpo, .46), preto = k.plastico(escuro, .55), prata = k.metal(disco, .24), dela = (q) => { q.userData.peca = peca; return q; }; k.laje(g, comFuros(redondo(MEDIDA[0] - .03, MEDIDA[1] - .03, .15), redondo(1.52, 1.98, .1, 0, -1.02)), .16, m, 0, 0, 0, peca, .04, 3); k.caixa(g, 1.6, .03, 2.06, preto, 0, .02, -1.02, peca, .005);
  const t = textura(456, 594, (c, w, h) => {
    c.fillStyle = escuro; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; [..."123456789", "C", "0", "E"].forEach((n, i) => {
      const x = 18 + (i % 3) * 142, y = 16 + Math.floor(i / 3) * 142, f = c.createLinearGradient(x, y, x + 60, y + 128); f.addColorStop(0, brilho); f.addColorStop(.25, tecla); f.addColorStop(1, tecla); c.fillStyle = f; c.beginPath(); c.roundRect(x, y, 128, 126, 22); c.fill(); c.strokeStyle = letra; c.lineWidth = 4; c.beginPath(); c.roundRect(x + 13, y + 13, 102, 100, 14); c.stroke(); c.fillStyle = letra; c.font = `800 ${i > 8 && n !== "0" ? 34 : 62}px Gabarito, sans-serif`; c.fillText({ C: "CLR", E: "ENT" }[n] ?? n, x + 64, y + 67, 92);
    });
  });
  const q = k.por(g, new PlaneGeometry(1.5, 1.95), k.estampa(t, .34), 0, .056, -1.02, peca); q.rotation.x = -Math.PI / 2; q.castShadow = false; k.tubo(g, .8, .03, preto, 0, .15, 1.18, peca, .8, .01); k.tubo(g, .7, .12, prata, 0, .16, 1.18, peca, .7, .04); [[.56, .53], [.36, .33]].forEach(([a, b]) => k.laje(g, comFuros(circulo(a, 0, 1.18), circulo(b, 0, 1.18)), .008, k.metal(disco, .5), 0, .278, 0, peca, 0)); dela(k.tubo(g, .07, .01, preto, 0, .278, 1.18));
}
export function intellivision(k, g, outras) { const cores = { ...MATTEL, ...outras }; corpoMattel(k, g, cores); const t = k.grupo(g, 0, .5, 0); tampaMattel(k, t, cores); k.tubo(g, .2, .4, k.plastico(cores.escuro, .5), 0, .26, -2.3).rotation.x = -Math.PI / 2; k.encostar(g, 2.1, 4.8, 0, 0); }

// Controle do ColecoVision, em duas partes: o corpo com a plaquinha de contatos e a tampa com a alavanca e os números.
export const COLECO = { corpo: "#1b1b1e", escuro: "#0d0d0f", tecla: "#e4e6e8", letra: "#17171a", aro: "#c3c7cc", lado: "#c3c7cc" };
export function corpoColeco(k, g, { corpo, lado } = COLECO, peca = null, pecaContatos = null) {
  k.laje(g, redondo(2.3, 5.3, .34), .66, k.plastico(corpo, .5), 0, 0, 0, peca, .1, 4); k.repetir(g, k.gCaixa(.2, .36, 1, .07), k.prateado(lado, .3), [-1, 1].map((l) => [l * 1.13, .24, -.62]), peca);
  const t = textura(400, 1000, (c, w, h) => { c.fillStyle = "#1f6a3c"; c.fillRect(0, 0, w, h); c.strokeStyle = "#4fa068"; c.lineWidth = 7; for (let i = 0; i < 12; i++) { const x = 86 + (i % 3) * 114, y = 470 + Math.floor(i / 3) * 128; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 40, y - 46); c.lineTo(x + 40, 380); c.stroke(); } [[200, 74], [200, 314], [80, 194], [320, 194]].forEach(([x, y]) => { c.beginPath(); c.moveTo(x, y); c.lineTo(200, 194); c.stroke(); }); const ouro = (x, y, r) => { c.fillStyle = "#e6c25a"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = "#8a6a1e"; c.fillRect(x - r, y - 3, r * 2, 6); }; for (let i = 0; i < 12; i++) ouro(86 + (i % 3) * 114, 470 + Math.floor(i / 3) * 128, 34); [[200, 74], [200, 314], [80, 194], [320, 194]].forEach(([x, y]) => ouro(x, y, 40)); });
  k.laje(g, redondo(1.96, 4.9, .2), .04, k.plastico("#1f6a3c", .5, .02), 0, .64, 0, pecaContatos ?? peca, .005); const m = k.por(g, new PlaneGeometry(1.9, 4.75), k.estampa(t, .4), 0, .686, 0, pecaContatos ?? peca); m.rotation.x = -Math.PI / 2; m.castShadow = false;
}
export function tampaColeco(k, g, { corpo, escuro, tecla, letra, aro } = COLECO, peca = null, pecaAlavanca = null) {
  const preto = k.plastico(corpo, .5), fosco = k.plastico(escuro, .5), prata = k.metal(aro, .3), casas = Array.from({ length: 12 }, (_, i) => [(i % 3 - 1) * .64, .16 + Math.floor(i / 3) * .64]);
  k.laje(g, redondo(2.3, 5.3, .34), .3, preto, 0, 0, 0, peca, .1, 4); k.laje(g, comFuros(redondo(2.04, 2.66, .12, 0, 1.12), ...casas.map(([x, z]) => redondo(.52, .5, .07, x, z))), .08, fosco, 0, .29, 0, peca, .012);
  // Doze teclas claras, cada uma na sua moldura
  const t = textura(408, 532, (c, w, h) => { const f = c.createLinearGradient(0, 0, w, h); f.addColorStop(0, "#ffffff"); f.addColorStop(.5, tecla); f.addColorStop(1, aro); c.fillStyle = f; c.fillRect(0, 0, w, h); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = letra; c.font = "800 62px Gabarito, sans-serif"; [..."123456789*0#"].forEach((n, i) => c.fillText(n, w / 2 + casas[i][0] * 200, h / 2 + (casas[i][1] - 1.12) * 200 + (n === "*" ? 16 : 4))); });
  const q = k.por(g, new PlaneGeometry(2.04, 2.66), k.estampa(t, .34), 0, .318, 1.12, peca); q.rotation.x = -Math.PI / 2; q.castShadow = false;
  // Alavanca curta, com a ponta em forma de cogumelo e a tampinha de metal
  const a = pecaAlavanca ?? peca; k.tubo(g, .9, .07, fosco, 0, .28, -1.5, a, .94, .02); k.repetir(g, k.gTubo(.07, .03), k.plastico("#050506", .9), Array.from({ length: 12 }, (_, i) => [Math.cos(i * .5236) * .76, .345, -1.5 + Math.sin(i * .5236) * .76]), a); const b = k.por(g, new SphereGeometry(.58, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), fosco, 0, .34, -1.5, a); b.scale.y = .6;
  k.tubo(g, .22, .6, fosco, 0, .5, -1.5, a, .27, .02); const s = k.por(g, new SphereGeometry(.74, 32, 24), k.plastico(corpo, .2, .02), 0, 1.24, -1.5, a); s.scale.y = .5; k.tubo(g, .5, .08, prata, 0, 1.56, -1.5, a, .56, .025);
}
export function coleco(k, g, outras) { const cores = { ...COLECO, ...outras }; corpoColeco(k, g, cores); tampaColeco(k, k.grupo(g, 0, .7, 0), cores); k.tubo(g, .2, .4, k.plastico(cores.escuro, .5), 0, .34, -2.56).rotation.x = -Math.PI / 2; k.encostar(g, 2.5, 5.5, 0, 0); }

// Controle do Odyssey de 1972: uma caixa com o botão RESET em cima e três botões de girar dos lados.
export function magnavox(k, g) {
  const v = antigas(k), claro = k.plastico("#ece6d6", .46), preto = k.plastico("#1c1b1e", .46), pau = lenha(k, { cor: "#7a4524", escuro: "#3a1c0a", claro: "#b0703a", semente: 72, u: 5, v: 2.4 }); k.laje(g, redondo(3.5, 4.5, .5), .86, claro, 0, 0, 0, null, .16, 4); k.laje(g, redondo(3.3, 4.3, .42), .72, preto, 0, .8, 0, null, .12, 4);
  k.laje(g, redondo(2.8, 2, .2, 0, -.9), .05, pau, 0, 1.5, 0, null, .015); k.letreiro(g, "ODYSSEY", .3, "#ece6d6", 0, 1.53, .5, { peso: 800, espaco: 4 }); k.laje(g, redondo(1.3, .8, .2, 0, 1.32), .05, k.plastico("#0e0d0f", .6), 0, 1.5, 0, null, .01); k.tubo(g, .28, .2, k.plastico("#d9d2c0", .36), 0, 1.52, 1.32, null, .3, .05); k.letreiro(g, "RESET", .15, "#ece6d6", 0, 1.53, 1.92, { peso: 700, espaco: 2 });
  const lado = (l, r, x, alto) => { const q = k.grupo(g, l * x, .98, 0); q.rotation.z = -l * Math.PI / 2; v.giratorio(q, 0, 0, 0, r, { cor: "#242226", topo: "#cfd2d6", alto, giro: l > 0 ? 1.2 : -.6 }); }; lado(1, .74, 1.66, .5); lado(-1, .78, 1.66, .34); lado(-1, .44, 2, .46);
  k.tubo(g, .16, .3, k.plastico("#0e0d0f", .5), 0, .5, -2.16).rotation.x = -Math.PI / 2; k.encostar(g, 3.7, 4.7, 0, 0);
}

// Controle do Channel F: um punho sem base, com um botão de três pontas que anda, gira, sobe e desce. Abre em duas metades.
export const PUNHO = { corpo: "#19191c", riscos: "#0e0e10", ponto: "#c98a4a" };
const pedaco = (d, r) => { const s = new Shape(); [90, 210, 330].forEach((a, i) => { const q = a * Math.PI / 180; s.absarc(Math.cos(q) * d, Math.sin(q) * d, r, q - Math.PI / 3, q + Math.PI / 3, false); }); s.closePath(); return s; };
export function corpoPunho(k, g, { corpo } = PUNHO, peca = null, pecaMolas = null, pecaFio = null) {
  const m = k.plastico(corpo, .36, .06), fora = () => redondo(1.5, 4.3, .34, 0, -.25); k.laje(g, fora(), .12, m, 0, 0, 0, peca, .05); k.laje(g, comFuros(fora(), redondo(1.22, 4, .24, 0, -.25)), .5, m, 0, .08, 0, peca, .03); k.tubo(g, .17, .4, k.plastico("#0c0c0e", .5), 0, .5, -2.3, pecaFio).rotation.x = -Math.PI / 2;
  k.tubo(g, .56, .07, k.plastico("#2a6a44", .5), 0, .13, 1.1, peca); k.repetir(g, k.gCaixa(.1, .03, .22, .01), k.metal("#dcae4c", .28), Array.from({ length: 8 }, (_, i) => [Math.sin(i * .7854) * .38, .2, 1.1 + Math.cos(i * .7854) * .38, i * .7854]), peca);
  k.repetir(g, k.gCaixa(.3, .5, .035, .01), k.metal("#d9dde2", .18), Array.from({ length: 4 }, (_, i) => [Math.sin(i * 1.5708 + .785) * .5, .2, 1.1 + Math.cos(i * 1.5708 + .785) * .5, i * 1.5708 + .785]), pecaMolas);
  ["#d8352a", "#f0ead8", "#2f6ad0", "#e6b52c", "#2fa05a"].forEach((c, i) => k.cabo(g, [[(i - 2) * .2, .24, .56], [(i - 2) * .2, .2, -.3], [(i - 2) * .12, .24, -1.3], [0, .46, -2.3]], .045, k.plastico(c, .5), pecaFio));
}
export function tampaPunho(k, g, { corpo, riscos, ponto } = PUNHO, peca = null, pecaHaste = null) {
  const m = k.plastico(corpo, .36, .06); k.laje(g, redondo(1.5, 4.3, .34, 0, -.25), .54, m, 0, 0, 0, peca, .2, 5); k.repetir(g, k.gCaixa(1.1, .04, .05, .012), k.plastico(riscos, .5), Array.from({ length: 27 }, (_, i) => [0, .525, -2.1 + i * .135]), peca);
  const e = new Group(); e.position.z = 1.88; g.add(e); const tubo = (r, h, c, z, r2) => { const t = k.tubo(e, r, h, c, 0, 0, z, pecaHaste, r2, .03); t.rotation.x = Math.PI / 2; }; tubo(.5, .2, k.plastico(riscos, .5), 0, .5); tubo(.17, .5, k.metal("#c9ccd1", .24), .16); k.laje(e, pedaco(.4, .36), .34, k.plastico(corpo, .22, .02), 0, 0, .5, pecaHaste, .13, 5).rotation.x = Math.PI / 2; tubo(.11, .03, k.metal(ponto, .3), .84);
}
export function channelf(k, g, outras) { const cores = { ...PUNHO, ...outras }; corpoPunho(k, g, cores); tampaPunho(k, k.grupo(g, 0, .58, 0), cores); k.encostar(g, 1.7, 5.2, 0, .2); }

// Controle do Vectrex: uma caixa baixa, com uma alavanca pequena em um anel prateado e quatro botões em fila. Abre em duas metades.
export const VECTREX = { corpo: "#18181b", azul: "#7fa8ea", vermelho: "#e0483a", nome: "VECTREX" };
const QUATRO = [-.5, .54, 1.58, 2.62];
export function corpoVectrex(k, g, { corpo } = VECTREX, pecaAlavanca = null, pecaBotoes = null) {
  const q = portateis(k), m = k.plastico(corpo, .42, .05), fora = () => redondo(6.4, 2.5, .26), metal = k.metal("#c6cad0", .3); k.laje(g, fora(), .1, m, 0, 0, 0, null, .04); k.laje(g, comFuros(fora(), redondo(6.1, 2.2, .18)), .42, m, 0, .06, 0, null, .03); k.laje(g, redondo(5.9, 2, .1), .07, k.plastico("#3f7a4c", .5), 0, .1, 0, null, .01);
  q.trilhas(g, QUATRO.map((x) => [x, .2, .3]), .18); q.borrachas(g, redondo(4, .96, .2, 1.06, -.2), QUATRO.map((x) => [x, .2, .32]), pecaBotoes, "#d8d2c4", .2);
  k.caixa(g, 1.05, .4, 1.05, k.plastico("#26262a", .5), -2.05, .16, .1, pecaAlavanca, .05); k.tubo(g, .34, .2, k.plastico("#3a3a40", .5), -2.05, .54, .1, pecaAlavanca, .42, .06); k.tubo(g, .1, .5, metal, -2.05, .6, .1, pecaAlavanca);
  [[-2.05, -.62, 0], [-1.28, .1, 1]].forEach(([x, z, l]) => { const t = k.tubo(g, .34, .24, metal, x, .4, z, pecaAlavanca, .34, .04); t.rotation[l ? "z" : "x"] = Math.PI / 2; }); k.caixa(g, .7, .2, .34, k.liso("#efe9da", .5), .3, .17, -.72, null, .03);
}
export function tampaVectrex(k, g, { corpo, azul, vermelho, nome } = VECTREX, pecaAlavanca = null) {
  const m = k.plastico(corpo, .4, .05), prata = k.metal("#c9cdd3", .24), preto = k.plastico("#0d0d0f", .3, .02), aro = (x, r, e) => k.laje(g, comFuros(circulo(r, x, .2), circulo(r - e, x, .2)), .07, prata, 0, .4, 0, null, e * .25, 3); k.laje(g, redondo(6.4, 2.5, .26), .42, m, 0, 0, 0, null, .1, 4); k.laje(g, redondo(6, 2.1, .16), .03, k.plastico("#101012", .34, .03), 0, .41, 0, null, .01);
  aro(-2.05, .66, .1); aro(-2.05, .42, .05); k.caixa(g, 4, .03, .05, prata, .5, .43, .2, null, .01); k.tubo(g, .36, .1, preto, -2.05, .42, .2, pecaAlavanca, .36, .03); k.tubo(g, .11, .6, preto, -2.05, .44, .2, pecaAlavanca, .15, .04); k.tubo(g, .17, .1, prata, -2.05, 1.02, .2, pecaAlavanca, .15, .04);
  QUATRO.forEach((x, i) => { aro(x, .42, .08); k.tubo(g, .33, .15, preto, x, .41, .2, null, .33, .05); k.letreiro(g, String(i + 1), .2, vermelho, x, .445, .84, { peso: 800 }); }); k.letreiro(g, nome, .24, azul, 1.06, .445, -.62, { peso: 800, espaco: nome.length > 8 ? 3 : 8, italico: true });
}

// Controle do Atari 5200: alto e fino, com a alavanca em uma sanfona de borracha, dois botões de cada lado e doze teclas. Abre em duas partes.
export const CINCO = { corpo: "#1d1d20", vermelho: "#d0281e", digito: "#ffd23f" };
export function corpo5200(k, g, { corpo, vermelho } = CINCO, pecaPots = null, pecaFolha = null) {
  const m = k.plastico(corpo, .46, .1), azul = k.plastico("#2f62b0", .46), al = k.metal("#c9cdd3", .28), ambar = k.plastico("#d9882c", .4, .02), fora = () => redondo(1.84, 4.8, .22); k.laje(g, fora(), .1, m, 0, 0, 0, null, .04); k.laje(g, comFuros(fora(), redondo(1.6, 4.56, .14)), .74, m, 0, .06, 0, null, .03);
  k.repetir(g, k.gCaixa(.16, .36, .56, .07), k.plastico(vermelho, .34, .02), [[-1, -1.62], [-1, -.86], [1, -1.62], [1, -.86]].map(([l, z]) => [l * .93, .32, z]));
  // Dois medidores embaixo da alavanca: um para cada direção
  k.caixa(g, .94, .4, 1.5, k.plastico("#e6e1d4", .5), 0, .1, -1.24, null, .06); k.tubo(g, .13, .5, al, 0, .5, -1.24); [[0, -2.02, 0], [-.66, -1.24, 1]].forEach(([x, z, l]) => { [k.tubo(g, .31, .26, azul, x, .56, z, pecaPots, .31, .04), k.tubo(g, .09, .66, al, x, .56, z, pecaPots)].forEach((o) => { o.rotation[l ? "z" : "x"] = (l ? -1 : 1) * Math.PI / 2; }); });
  // Folha de contatos: trilhas de cobre em plástico mole, com as pontas que sobem até os botões dos lados
  const t = textura(330, 560, (c, w, h) => { c.fillStyle = "#d9882c"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8a3f14"; c.lineWidth = 6; for (let i = 0; i < 12; i++) { const x = 66 + (i % 3) * 99, y = 110 + Math.floor(i / 3) * 118; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 46, y - 30); c.lineTo(x + 46, 0); c.stroke(); } for (let i = 0; i < 12; i++) { const x = 66 + (i % 3) * 99, y = 110 + Math.floor(i / 3) * 118; c.fillStyle = "#8a3f14"; c.beginPath(); c.arc(x, y, 34, 0, 7); c.fill(); c.fillStyle = "#1d1512"; c.beginPath(); c.arc(x, y, 23, 0, 7); c.fill(); } });
  k.laje(g, redondo(1.5, 2.56, .08, 0, 1.02), .04, ambar, 0, .6, 0, pecaFolha, .01); const f = k.por(g, new PlaneGeometry(1.48, 2.54), k.estampa(t, .36), 0, .646, 1.02, pecaFolha); f.rotation.x = -Math.PI / 2; f.castShadow = false; [-1, 1].forEach((l) => k.caixa(g, .2, .04, 1.9, ambar, l * .64, .6, -1.1, pecaFolha, .01));
}
export function tampa5200(k, g, { corpo, digito } = CINCO, pecaBota = null) {
  const m = k.plastico(corpo, .42, .08), preto = k.plastico("#0e0e10", .4, .02), borracha = k.plastico("#151517", .72, .3), casas = Array.from({ length: 12 }, (_, i) => [(i % 3 - 1) * .5, .36 + Math.floor(i / 3) * .52]); k.laje(g, redondo(1.84, 4.8, .22), .34, m, 0, 0, 0, null, .08, 4);
  [["#3f9a5a", -.52], ["#e0b23a", 0], ["#d8402e", .52]].forEach(([c, x]) => { k.caixa(g, .44, .08, .26, preto, x, .33, -2.1, null, .03); k.caixa(g, .28, .01, .08, k.liso(c, .5), x, .408, -2.1, null, .002); });
  [[.72, .8, .08, .32], [.56, .64, .1, .38], [.4, .48, .12, .46]].forEach(([r, b, h, y]) => k.tubo(g, r, h, borracha, 0, y, -1.24, pecaBota, b, .03)); k.laje(g, estriado(.23, 14, .04), .92, borracha, 0, .56, -1.24, pecaBota, .04, 2); k.tubo(g, .2, .05, preto, 0, 1.47, -1.24, pecaBota, .22, .02);
  k.caixa(g, 1.86, .03, .34, k.metal("#d3d6da", .26), 0, .33, -.2, null, .01); k.letreiro(g, "ATARI 5200", .13, "#26282c", 0, .366, -.25, { peso: 800, espaco: 4 }); ["#d8402e", "#e88a2a", "#e8c83a", "#4aa85a", "#3a7ad0"].forEach((c, i) => k.caixa(g, .22, .008, .05, k.liso(c, .5), -.44 + i * .22, .36, -.1, null, 0));
  // Doze teclas pretas com os números amarelos
  k.repetir(g, k.gCaixa(.37, .1, .34, .05), preto, casas.map(([x, z]) => [x, .33, z])); const t = textura(330, 440, (c, w, h) => { c.fillStyle = digito; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "800 50px Gabarito, sans-serif"; [..."123456789*0#"].forEach((n, i) => c.fillText(n, w / 2 + casas[i][0] * 200, h / 2 + (casas[i][1] - 1.14) * 200 + (n === "*" ? 14 : 4))); });
  const p = k.por(g, new PlaneGeometry(1.65, 2.2), new MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: .4 }), 0, .436, 1.14); p.rotation.x = -Math.PI / 2; p.castShadow = false;
}
export function atari5200(k, g, outras) { const cores = { ...CINCO, ...outras }; corpo5200(k, g, cores); tampa5200(k, k.grupo(g, 0, .78, 0), cores); k.tubo(g, .15, .36, k.plastico("#111113", .5), 0, .44, -2.32).rotation.x = -Math.PI / 2; k.encostar(g, 2.1, 5, 0, 0); }
