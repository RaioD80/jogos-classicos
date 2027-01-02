// Controles que ficam na mesa, ao lado do console. Cada função monta o controle no centro do grupo, com o fio saindo por trás.
import { Shape, redondo, circulo, comFuros, curvas } from "./pecas.js";

export const cruz = (k, g, m, x, y, z, t, alto = .22) => { [[t, t * .34], [t * .34, t]].forEach(([w, d]) => k.caixa(g, w, alto, d, m, x, y, z, null, .06)); k.tubo(g, t * .13, .015, k.plastico("#17171a", .6), x, y + alto - .004, z); };
export const poco = (k, g, r, x, y, z, m, borda = .06) => k.laje(g, comFuros(circulo(r, x, z), circulo(r - borda, x, z)), .012, m, 0, y, 0, null, 0);

export function atari(k, g) {
  const preto = k.plastico("#26252a", .46), borracha = k.borracha("#19191c");
  k.laje(g, redondo(4.2, 4.2, .5), 1.5, preto, 0, 0, 0, null, .2, 5); k.laje(g, comFuros(redondo(3.9, 3.9, .4), redondo(3.8, 3.8, .36)), .012, k.liso("#d9772b", .5), 0, 1.5, 0, null, 0);
  // Fole de borracha e manche
  [[1.35, .5, 1.5], [1.12, .45, 1.95], [.9, .45, 2.35], [.68, .45, 2.75]].forEach(([r, h, y]) => k.tubo(g, r, h, borracha, 0, y, 0, null, r + .08, .16));
  const m = k.tubo(g, .44, 4.2, borracha, 0, 3, 0, null, .36, .2); m.rotation.z = -.07; const b = k.tubo(g, .52, .5, borracha, .3, 6.9, 0, null, .5, .2); b.rotation.z = -.07;
  k.tubo(g, .62, .1, k.plastico("#17171a", .5), -1.38, 1.5, -1.3); k.tubo(g, .5, .3, k.plastico("#d8331f", .3, .03), -1.38, 1.55, -1.3, null, .5, .1); k.letreiro(g, "TOP", .24, "#d8d4cc", 1.35, 1.505, -1.62, { espaco: 3 });
  k.encostar(g, 4.3, 4.3, 0, 0);
}

export function nes(k, g) {
  const cinza = k.plastico("#b4b1b1", .46), preto = k.plastico("#1b1b1e", .42), medio = k.plastico("#77747a", .46);
  k.laje(g, redondo(7.2, 3.1, .14), .92, cinza, 0, 0, 0, null, .07, 3); k.laje(g, redondo(6.7, 2.3, .1), .03, preto, 0, .92, .14, null, .008);
  k.laje(g, comFuros(redondo(1.9, .52, .1, -.2, .52), redondo(.62, .22, .1, -.62, .52), redondo(.62, .22, .1, .22, .52)), .03, cinza, 0, .945, 0, null, .008); [-.62, .22].forEach((x) => k.caixa(g, .56, .1, .18, k.borracha("#26262a"), x, .93, .52, null, .05));
  [-.62, -.2, .92].forEach((z) => k.caixa(g, 1.9, .03, .22, medio, -.2, .945, z, null, .01)); k.letreiro(g, "SELECT  START", .19, "#d8362c", -.2, .978, .12, { peso: 800, espaco: 1 });
  k.laje(g, comFuros(redondo(1.7, 1.7, .3, -2.3, .2), redondo(1.6, 1.6, .28, -2.3, .2)), .012, medio, 0, .95, 0, null, 0); cruz(k, g, k.plastico("#2c2c31", .45), -2.3, .93, .2, 1.4);
  [[1.55, "B"], [2.7, "A"]].forEach(([x, l]) => { k.caixa(g, 1, .04, 1, cinza, x, .94, .42, null, .06); k.tubo(g, .38, .2, k.plastico("#c22a20", .26, .03), x, .96, .42, null, .38, .07); k.letreiro(g, l, .22, "#d8362c", x + .3, .98, 1.1, { peso: 800 }); });
  k.letreiro(g, "Nintendo", .42, "#d8362c", 2.05, .955, -.5, { peso: 800, italico: true }); k.tubo(g, .2, .5, preto, -.6, .46, -1.5).rotation.x = -Math.PI / 2; k.encostar(g, 7.2, 3.2, 0, 0);
}

export function mega(k, g) {
  const preto = k.plastico("#2a2a2f", .44), fosco = k.plastico("#19191c", .5), cinza = k.plastico("#5a5a63", .4);
  const s = curvas([-2.3, 1.55], [-.9, 1.2, .9, 1.2, 2.3, 1.55], [4, 1.8, 4.4, -.3, 3.8, -1.6], [3.3, -2.6, 2.1, -1.95, 1.4, -1.05], [.6, -.65, -.6, -.65, -1.4, -1.05], [-2.1, -1.95, -3.3, -2.6, -3.8, -1.6], [-4.4, -.3, -4, 1.8, -2.3, 1.55]);
  k.laje(g, s, 1, preto, 0, .04, 0, null, .32, 7);
  k.tubo(g, 1.2, .05, fosco, -2.45, 1.02, -.05, null, 1.2, .02); poco(k, g, 1.26, -2.45, 1.035, -.05, cinza); k.tubo(g, .82, .12, k.plastico("#3a3a42", .42), -2.45, 1.05, -.05, null, .82, .05); cruz(k, g, k.plastico("#3a3a42", .42), -2.45, 1.05, -.05, 1.5);
  [[1.25, .5, "A"], [2.2, .1, "B"], [3.15, -.32, "C"]].forEach(([x, z, l]) => { k.tubo(g, .4, .24, cinza, x, 1, z, null, .4, .1); k.letreiro(g, l, .24, "#e6e6ea", x - .1, 1.045, z - .62); });
  k.caixa(g, .82, .15, .28, cinza, .35, 1, -.62, null, .08); k.letreiro(g, "START", .19, "#e6e6ea", .35, 1.045, -.98, { espaco: 2 }); k.letreiro(g, "MEGA DRIVE", .24, "#c9c9d2", -.35, 1.045, .35, { peso: 800, espaco: 2 });
  k.tubo(g, .22, .6, fosco, 0, .5, -1.25).rotation.x = -Math.PI / 2; k.encostar(g, 8, 4, 0, .1);
}

// coloridos: os quatro botões do Super Famicom, no lugar dos roxos.
export function snes(k, g, { coloridos = false } = {}) {
  const { plastico } = k, corpo = plastico("#a9a8b0", .48), escuro = plastico("#3c3a44", .5), t = .62, r = 1.72, s = new Shape();
  s.absarc(-2.62, 0, r, t, 2 * Math.PI - t); s.absarc(2.62, 0, r, Math.PI + t, 3 * Math.PI - t);
  k.laje(g, s, .92, corpo, 0, .06, 0, null, .3, 7);
  [-1, 1].forEach((l) => k.caixa(g, 2, .5, .5, plastico("#8d8b95", .5), l * 2.5, .3, -1.42, null, .16));
  poco(k, g, 1.14, -2.62, .978, 0, plastico("#8d8b95", .5)); cruz(k, g, escuro, -2.62, .96, 0, 1.44);
  k.laje(g, circulo(1.32, 2.62), .02, plastico("#8d8b95", .5), 0, .972, 0, null, .005); // fundo dos quatro botões
  const [x, y, a, b] = coloridos ? ["#2f5fc4", "#2f9a4a", "#d3392b", "#e8b21c"] : ["#8f84c9", "#8f84c9", "#55409c", "#55409c"];
  [[0, -.7, x, "X"], [-.72, 0, y, "Y"], [.72, 0, a, "A"], [0, .7, b, "B"]].forEach(([x, z, cor, letra]) => { k.tubo(g, .36, .24, plastico(cor, .3, .03), 2.62 + x, .97, z, null, .36, .1); k.letreiro(g, letra, .22, "#4a4752", 2.62 + x * 1.58, .99, z * 1.58 + (x ? .36 : 0)); });
  [-.42, .42].forEach((x) => { const b = k.caixa(g, .78, .13, .26, escuro, x, .97, .28, null, .06); b.rotation.y = .52; });
  k.letreiro(g, "SELECT  START", .17, "#55525e", 0, .982, .74, { espaco: 2 }); k.letreiro(g, coloridos ? "SUPER FAMICOM" : "SUPER NINTENDO", .24, "#55525e", 0, .982, -.62, { peso: 800, espaco: 1 });
  k.tubo(g, .2, .6, plastico("#8d8b95", .5), 0, .5, -1.5).rotation.x = -Math.PI / 2; k.encostar(g, 8, 3.2, 0, 0);
}

// Primeiro PlayStation (cinza, sem alavancas) e PlayStation 2 (preto, com duas alavancas).
// semFio: PlayStation 3, com o botão redondo no meio e quatro luzinhas atrás.
export function ps(k, g, { cor = "#b3b1b0", escuro = "#4d4c52", alavancas = false, semFio = false } = {}) {
  const corpo = k.plastico(cor, .46), tecla = k.plastico(escuro, .42), rebaixo = k.plastico(alavancas ? "#1a1a1e" : "#9b999a", .5);
  const s = curvas([-2.4, 1.5], [-1, 1.25, 1, 1.25, 2.4, 1.5], [4.1, 1.7, 4.5, .2, 4.25, -1.9], [4.1, -3.8, 2.75, -3.5, 2.3, -1.8], [1.8, -1.05, -1.8, -1.05, -2.3, -1.8], [-2.75, -3.5, -4.1, -3.8, -4.25, -1.9], [-4.5, .2, -4.1, 1.7, -2.4, 1.5]);
  k.laje(g, s, 1.02, corpo, 0, .04, 0, null, .36, 7);
  [-2.5, 2.5].forEach((x) => { k.tubo(g, 1.36, .16, corpo, x, .95, -.12, null, 1.42, .08); poco(k, g, 1.12, x, 1.105, -.12, rebaixo, .05); [-.32, .32].forEach((y) => k.caixa(g, 1.5, .3, .4, tecla, x, .52 + y, -1.55, null, .1)); });
  [[0, -.55, 0], [.55, 0, Math.PI / 2], [0, .55, 0], [-.55, 0, Math.PI / 2]].forEach(([x, z, r]) => { const b = k.caixa(g, .44, .2, .62, tecla, -2.5 + x, 1.08, -.12 + z, null, .08); b.rotation.y = r; });
  const tinta = { t: "#2fb58a", o: "#d8453f", x: "#5f7fe0", q: "#d779b0" }, y = 1.312;
  [[0, -.62, "t"], [.62, 0, "o"], [0, .62, "x"], [-.62, 0, "q"]].forEach(([x, z, f]) => {
    k.tubo(g, .34, .2, tecla, 2.5 + x, 1.1, -.12 + z, null, .34, .07); const m = k.liso(tinta[f], .4), a = 2.5 + x, b = -.12 + z;
    if (f === "o") k.laje(g, comFuros(circulo(.17), circulo(.125)), .012, m, a, y - .012, b, null, 0);
    if (f === "q") k.laje(g, comFuros(redondo(.29, .29, .02), redondo(.21, .21, .01)), .012, m, a, y - .012, b, null, 0);
    if (f === "x") [-1, 1].forEach((l) => { k.caixa(g, .38, .012, .045, m, a, y - .012, b, null, .002).rotation.y = l * Math.PI / 4; });
    if (f === "t") { const p = new Shape(), q = new Shape(); [[0, .2], [.19, -.13], [-.19, -.13]].forEach(([u, v], i) => (i ? p.lineTo(u, v) : p.moveTo(u, v))); [[0, .11], [.11, -.085], [-.11, -.085]].forEach(([u, v], i) => (i ? q.lineTo(u, v) : q.moveTo(u, v))); k.laje(g, comFuros(p, q), .012, m, a, y - .012, b, null, 0); }
  });
  [[-.48, "SELECT"], [.48, "START"]].forEach(([x, l]) => { k.caixa(g, .56, .12, .24, tecla, x, 1.02, .02, null, .06); k.letreiro(g, l, .14, alavancas ? "#b9bcc6" : "#55535a", x, 1.066, -.28, { espaco: 1 }); });
  k.letreiro(g, "PlayStation", .26, alavancas ? "#b9bcc6" : "#55535a", 0, 1.066, -.68, { peso: 800 });
  if (alavancas) { [-1.18, 1.18].forEach((x) => { k.tubo(g, .82, .14, corpo, x, .95, 1.02, null, .9, .07); k.tubo(g, .66, .02, k.liso("#070708", .9), x, 1.085, 1.02); k.tubo(g, .2, .4, tecla, x, 1.05, 1.02); k.tubo(g, .54, .2, k.borracha("#2b2b31"), x, 1.38, 1.02, null, .48, .09); k.laje(g, comFuros(circulo(.4), circulo(.34)), .02, k.borracha("#1a1a1e"), x, 1.57, 1.02, null, 0); }); if (!semFio) k.caixa(g, .34, .06, .16, k.luz("#ff3b26", .6), 0, 1.02, .5, null, .02); }
  if (semFio) { k.tubo(g, .27, .1, k.plastico("#3a3a42", .3), 0, 1.02, .5, null, .27, .04); k.letreiro(g, "PS", .22, "#c9ccd6", 0, 1.122, .5, { peso: 800 }); [-.36, -.12, .12, .36].forEach((x, i) => k.caixa(g, .12, .1, .1, k.luz("#ff3b26", i ? .12 : 1.6), x, .7, -1.36, null, .02)); }
  else k.tubo(g, .2, .6, tecla, 0, .5, -1.35).rotation.x = -Math.PI / 2;
  k.encostar(g, 8.4, 4.4, 0, .5);
}

// Três pontas. peca: nome da alavanca quando ela é um dos defeitos do console.
export function n64(k, g, { cor = "#9a989f", escuro = "#6c6a72", peca = null } = {}) {
  const corpo = k.plastico(cor, .45), medio = k.plastico(escuro, .45), vao = k.liso("#070708", .95), manche = k.plastico("#8b8991", .4);
  const s = curvas([-3.2, 1.4], [-1.5, 2.1, 1.5, 2.1, 3.2, 1.4], [4.6, .9, 4.6, -.6, 4.2, -1.7], [4, -3.4, 2.7, -3.4, 2.5, -1.8], [2.3, -.9, 1.2, -.8, 1, -1.5], [.9, -4, -.9, -4, -1, -1.5], [-1.2, -.8, -2.3, -.9, -2.5, -1.8], [-2.7, -3.4, -4, -3.4, -4.2, -1.7], [-4.6, -.6, -4.6, .9, -3.2, 1.4]);
  k.laje(g, s, 1.05, corpo, 0, 0, 0, null, .34, 7);
  // No plástico transparente aparece a placa por dentro
  if (k.transparente) { const verde = k.plastico("#1f6a3c", .45); k.laje(g, redondo(6.6, 1.7, .5, 0, .1), .08, verde, 0, .5, 0); k.laje(g, redondo(.9, 2, .3, 0, 1.6), .08, verde, 0, .5, 0); k.caixa(g, 1.3, .3, 1.3, k.plastico("#d9d7d2", .45), 0, .55, .55, null, .08); k.caixa(g, .8, .14, .5, k.plastico("#1c1d20", .5), 1.5, .57, .9, null, .02); }
  [[1.36, .46], [.46, 1.36]].forEach(([w, d]) => k.caixa(g, w, .26, d, medio, -2.9, .96, .1, null, .09));
  k.laje(g, comFuros(redondo(1.9, 1.9, .55), redondo(1.3, 1.3, .62)), .1, medio, 0, 1.02, .55, null, .03); k.tubo(g, .64, .03, vao, 0, 1.03, .55);
  k.tubo(g, .15, .5, manche, 0, 1.03, .55, peca, .3); k.tubo(g, .5, .16, manche, 0, 1.5, .55, peca, .44, .07); k.tubo(g, .3, .02, k.plastico("#75737b", .5), 0, 1.655, .55, peca);
  const botao = (x, z, r, c, letra, tam) => { k.tubo(g, r, .2, k.plastico(c, .28, .03), x, 1, z, null, r, .08); if (letra) k.letreiro(g, letra, tam, "#ffffff", x, 1.205, z, { peso: 800 }); };
  botao(0, -.72, .3, "#b3261d"); botao(1.55, .05, .4, "#1f7a3c", "B", .42); botao(2.2, .85, .4, "#1f49b8", "A", .42);
  [[0, -.52, "▴"], [.52, 0, "▸"], [0, .52, "▾"], [-.52, 0, "◂"]].forEach(([x, dz, seta]) => botao(3.15 + x, dz - .45, .25, "#d9a012", seta, .3));
  k.letreiro(g, "START", .17, "#4c4a52", 0, 1.056, -1.2, { espaco: 2 });
}

// GameCube: o botão A grande no meio dos outros, a alavanca de ponta amarela e os botões curvos em volta.
export function gc(k, g, { cor = "#574c9e" } = {}) {
  const corpo = k.plastico(cor, .46), cinza = k.plastico("#a9a8b4", .4), claro = k.plastico("#c9c8d2", .4), vao = k.liso("#0c0b14", .9);
  const s = curvas([-2.2, 1.6], [-1, 1.45, 1, 1.45, 2.2, 1.6], [3.9, 1.9, 4.6, .7, 4.4, -1.1], [4.35, -3.4, 3.2, -4, 2.6, -2.5], [2.2, -1.7, 1.9, -2.1, 1.2, -1.95], [.6, -1.5, -.6, -1.5, -1.2, -1.95], [-1.9, -2.1, -2.2, -1.7, -2.6, -2.5], [-3.2, -4, -4.35, -3.4, -4.4, -1.1], [-4.6, .7, -3.9, 1.9, -2.2, 1.6]);
  k.laje(g, s, 1.15, corpo, 0, .02, 0, null, .42, 8);
  // Gatilhos e o botão Z
  [-1, 1].forEach((l) => { const t = k.caixa(g, 1.9, .62, .8, cinza, l * 2.7, .42, -1.72, null, .24); t.rotation.y = -l * .12; }); k.caixa(g, 1.5, .24, .34, k.plastico("#3b3f8c", .4), 2.65, 1, -1.5, null, .1);
  // Alavanca com a moldura de oito lados e a menor, amarela
  const oito = (r) => { const f = new Shape(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8; i ? f.lineTo(Math.cos(a) * r, Math.sin(a) * r) : f.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return f; };
  const vara = (x, z, r, m, topo) => { k.tubo(g, r + .52, .12, corpo, x, 1.1, z, null, r + .6, .06); k.laje(g, comFuros(circulo(r + .42), oito(r + .1)), .07, corpo, x, 1.2, z, null, .02); k.tubo(g, r + .1, .015, vao, x, 1.215, z); k.tubo(g, .19, .5, m, x, 1.2, z); k.tubo(g, r, .2, m, x, 1.6, z, null, r - .08, .09); [.78, .5].forEach((e) => k.laje(g, comFuros(circulo(r * e), circulo(r * e - .07)), .03, topo, x, 1.79, z, null, .01)); };
  vara(-2.45, -.4, .62, claro, cinza); vara(1.35, 1.1, .46, k.plastico("#e8b81f", .35, .03), k.plastico("#c99a12", .4)); k.letreiro(g, "C", .26, "#6b4d08", 1.35, 1.81, 1.1, { peso: 800 });
  k.tubo(g, .74, .1, corpo, -1.35, 1.1, 1.1, null, .8, .05); cruz(k, g, claro, -1.35, 1.16, 1.1, .96, .17);
  // A verde no meio, B vermelho e os dois curvos
  k.tubo(g, .58, .26, k.plastico("#1fa58a", .26, .03), 2.45, 1.12, -.35, null, .58, .1); k.letreiro(g, "A", .5, "#d6fff3", 2.45, 1.385, -.35, { peso: 800 }); k.tubo(g, .31, .22, k.plastico("#d3303a", .26, .03), 1.62, 1.12, .12, null, .31, .09); k.letreiro(g, "B", .3, "#ffe1e1", 1.62, 1.345, .12, { peso: 800 });
  const curvo = (de, ate) => { const f = new Shape(); f.absarc(0, 0, 1.08, de, ate, false); f.absarc(0, 0, .74, ate, de, true); return f; }; [[-.42, .62, "X", .1], [.95, 1.98, "Y", 1.46]].forEach(([a, b, l, m]) => { k.laje(g, curvo(a, b), .24, cinza, 2.45, 1.12, -.35, null, .08, 4); k.letreiro(g, l, .26, "#4a4956", 2.45 + Math.cos(m) * .91, 1.365, -.35 - Math.sin(m) * .91, { peso: 800 }); });
  k.tubo(g, .17, .1, claro, 0, 1.15, -.25, null, .17, .04); k.letreiro(g, "START", .15, "#d9d5f2", 0, 1.178, -.62, { espaco: 2 }); k.letreiro(g, "GAMECUBE", .22, "#d9d5f2", 0, 1.178, .28, { peso: 800, espaco: 1 }); k.tubo(g, .2, .6, k.plastico("#3a3470", .5), 0, .5, -1.4).rotation.x = -Math.PI / 2; k.encostar(g, 8.6, 5, 0, .4);
}

// Primeiro Xbox: enorme, com a joia verde no meio.
export function xbox(k, g) {
  const corpo = k.plastico("#242529", .46), fosco = k.plastico("#17181b", .5), cinza = k.plastico("#3a3c43", .42), vao = k.liso("#070708", .9);
  const s = curvas([-2.4, 1.8], [-1.2, 2.3, 1.2, 2.3, 2.4, 1.8], [4.2, 2, 5, .8, 4.85, -1], [4.75, -3.4, 3.4, -4.3, 2.7, -3], [2.2, -2.3, 1.6, -2.6, 0, -2.6], [-1.6, -2.6, -2.2, -2.3, -2.7, -3], [-3.4, -4.3, -4.75, -3.4, -4.85, -1], [-5, .8, -4.2, 2, -2.4, 1.8]);
  k.laje(g, s, 1.4, corpo, 0, .02, 0, null, .5, 8); [-1, 1].forEach((l) => { const t = k.caixa(g, 1.9, .7, .8, fosco, l * 2.9, .46, -1.86, null, .26); t.rotation.y = -l * .14; });
  k.tubo(g, 1.42, .1, corpo, 0, 1.36, -.1, null, 1.5, .06); k.laje(g, comFuros(circulo(1.24, 0, .1), circulo(1.02, 0, .1)), .1, k.liso("#0f1013", .2), 0, 1.44, 0, null, .04); k.tubo(g, 1.03, .16, k.liso("#4fa61f", .12), 0, 1.4, -.1, null, 1.03, .14); [1, -1].forEach((l) => { const b = k.caixa(g, 1.5, .02, .18, k.liso("#b9f08a", .25), 0, 1.555, -.1, null, .008); b.rotation.y = l * Math.PI / 4; });
  const vara = (x, z) => { k.tubo(g, .98, .1, corpo, x, 1.34, z, null, 1.04, .05); k.tubo(g, .72, .02, vao, x, 1.432, z); k.tubo(g, .2, .5, cinza, x, 1.4, z); k.tubo(g, .6, .2, k.borracha("#2b2c31"), x, 1.8, z, null, .54, .09); k.laje(g, comFuros(circulo(.46), circulo(.38)), .03, k.borracha("#17181b"), x, 1.99, z, null, .01); }; vara(-3, -.7); vara(1.95, 1.35);
  k.tubo(g, .86, .08, fosco, -1.95, 1.36, 1.35, null, .9, .04); cruz(k, g, cinza, -1.95, 1.4, 1.35, 1.24, .2);
  [[2.35, -.25, .3, "#2f62c4", "X"], [2.95, -.95, .3, "#e8b21c", "Y"], [3.55, -.35, .3, "#d3392b", "B"], [2.98, .32, .3, "#3f9a3a", "A"], [3.95, -1.1, .2, "#e9e9ec", ""], [3.55, -1.55, .2, "#101114", ""]].forEach(([x, z, r, cor, l]) => { k.tubo(g, r, .24, k.plastico(cor, .22, .02), x, 1.34, z, null, r, .1); if (l) k.letreiro(g, l, .3, "#ffffff", x, 1.585, z, { peso: 800 }); }); [-3.35, -2.75].forEach((x, i) => { k.caixa(g, .42, .1, .2, cinza, x, 1.36, .72 + i * .2, null, .05); });
  k.tubo(g, .22, .6, fosco, 0, .6, -1.9).rotation.x = -Math.PI / 2; k.encostar(g, 9.6, 5.4, 0, .4);
}
