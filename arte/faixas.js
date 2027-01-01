// Cenário e figuras dos cartões de texto da página do jogo.
// faixa(jogo): o mundo do jogo visto de lado, com a paisagem livre à esquerda e os objetos clássicos à direita.
// figura(nome): um objeto sozinho, com fundo transparente: o console, a placa dele ou as ferramentas.
// miniaturas(nome): o console e as versões dele, todos na mesma escala, para os botões de modelo.
import { T, maquete, pixelar, reduzir, tela } from "./base.js";
import { redondo, comFuros, circulo, Shape } from "../pecas.js";
import { CARTOES } from "./cartoes.js";
import { A, CHAO, DIA, L, PX, console3d, espalhar, espelhar, piso, telaParada } from "./partes.js";
import { MODERNAS } from "./faixas-modernas.js";
import { NOVAS } from "./faixas-novas.js";
import { FAIXAS_PORTATEIS } from "./faixas-portateis.js";
import { FAIXAS_ANTIGAS } from "./faixas-antigas.js";
import { FAIXAS_RARAS } from "./faixas-raras.js";
import * as O from "./objetos.js";
import * as F from "./fundos.js";

// fundo: paisagem pintada. montar: chão, enfeites pequenos ao longo da faixa e, à direita (x de 14 a 27), os objetos do jogo.
const FAIXAS = {
  "river-raid": {
    fundo(g) {
      ["#17827c", "#239688", "#36aa92", "#52bd9b", "#74cfa5", "#99dfb0", "#bfecbd", "#e0f6cb"].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * 10, L, 11); });
      espelhar(g, () => F.serra(g, CHAO + 6, [[20, 30, 52], [96, 22, 44], [170, 34, 60], [262, 25, 50]], "#2f8f57", "#4bb06a"));
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.agua(), -.7);
      const margem = objeto(0, 0, 0, { traco: 1 }), verde = O.grama("#4bb155", "#74cf62", "#33944a", 3); verde.wrapS = verde.wrapT = T.RepeatWrapping; verde.repeat.set(7, .5);
      k.caixa(margem, 62, 1.2, 3, O.pintura(verde, .85), 0, -1, -3.4, null, .1);
      espalhar([[-26, -3.6, .9], [-22.6, -3.2, .7], [-16, -3.8, 1], [-9.4, -3.2, .75], [-3, -3.7, .95], [4.4, -3.3, .8], [9.6, -3.7, 1], [26.4, -3.6, 1]], (x, z, esc, i) => (i % 2 ? O.pinheiro : O.arvore)(k, objeto(x, 0, z, { esc })));
      O.tanque(k, objeto(-6, -.6, .9, { giro: -.3, esc: .7 }));
      O.navio(k, objeto(16.4, -.65, .9, { giro: .16, esc: .86 }));
      const j = objeto(20.4, 4.3, -1, { giro: .8, esc: .84, ordem: "YXZ" }); j.rotation.x = .34; j.rotation.z = -.24; O.jato(k, j);
    },
  },
  "super-mario-bros": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#4f93f5"], [.4, "#7fb8fc"], [.8, "#c4e4ff"]]);
      espelhar(g, (c, i) => { F.nuvem(g, 34, 20, .6); F.nuvem(g, 128, 34, .5); F.nuvem(g, 214, 16, .7);
        F.morro(g, 60, CHAO + 4, 92, 46, "#4cbf52", "#8fe57c", "#2c9440"); F.morro(g, 128, CHAO + 4, 64, 28, "#3aa94a", "#7ad968", "#238238"); F.morro(g, 236, CHAO + 4, 100, 52, "#4cbf52", "#8fe57c", "#2c9440"); });
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.blocos());
      espalhar([[-24.6, -2.4, .8], [-9, -2.2, .72], [8.8, -2.4, .78]], (x, z, esc) => O.moita(k, objeto(x, 0, z, { esc })));
      espalhar([[-17.4], [-15, -2, 1, .3], [-12.6]], (x, z, esc, i, giro = -.2) => O.moeda(k, objeto(x, 3.4 + (i % 2) * .5, z, { esc: .66, giro })));
      O.cano(k, objeto(23.6, 0, -2.4), 5.2);
      [["tijolo", 13.6], ["blocoSurpresa", 16.1], ["tijolo", 18.6]].forEach(([n, x]) => O[n](k, objeto(x, 4.1, -1.6, { esc: .92, giro: -.08 }))); O.moeda(k, objeto(12.4, .3, -.4, { esc: .66, giro: .4 }));
      O.cogumelo(k, objeto(18.9, 0, .7, { esc: 1.12 }));
    },
  },
  "super-mario-world": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#ffc955"], [.45, "#ffe08c"], [.8, "#fff3c8"]]);
      espelhar(g, () => { F.nuvem(g, 26, 26, .6, "#fffdf4", "#ffe3a4"); F.nuvem(g, 146, 16, .7, "#fffdf4", "#ffe3a4"); F.nuvem(g, 232, 34, .5, "#fffdf4", "#ffe3a4");
        F.morro(g, 78, CHAO + 5, 104, 56, "#9fd66a", "#cdf08e", "#74b850"); F.morro(g, 208, CHAO + 5, 110, 48, "#9fd66a", "#cdf08e", "#74b850"); F.morro(g, 18, CHAO + 6, 84, 40, "#67bd4d", "#a5e06c", "#3f9a3d"); F.morro(g, 148, CHAO + 6, 80, 34, "#67bd4d", "#a5e06c", "#3f9a3d"); F.morro(g, 272, CHAO + 6, 70, 42, "#67bd4d", "#a5e06c", "#3f9a3d"); });
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.grama());
      espalhar([[-25, .4, .8, "#ff5fa2"], [-21.6, -2, .74, "#fff6dc"], [-12.4, .2, .8, "#ff5fa2"], [-2.6, -1.8, .76, "#fff6dc"], [5.4, .3, .8, "#ff5fa2"], [11.6, -1.6, .74, "#fff6dc"]], (x, z, esc, i, c) => O.flor(k, objeto(x, 0, z, { esc }), c));
      O.portal(k, objeto(22.8, 0, -2.6, { giro: -.12, esc: .66 }), 9.6);
      [["#ffcf2e", 13], ["#35b84a", 15.4], ["#e5352b", 17.8]].forEach(([c, x], i) => O.blocoExclama(k, objeto(x, 4.7 + (i % 2) * .35, -1.8, { giro: -.1, esc: .86 }), c));
      const o = objeto(16.8, 0, .5, { giro: .4, esc: .96 }); O.ovo(k, o); o.rotation.z = -.1;
    },
  },
  "sonic": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#4a63e2"], [.4, "#7f97f6"], [.78, "#d2dcff"]]);
      espelhar(g, () => { F.nuvem(g, 20, 24, .6, "#ffffff", "#c3cdfb"); F.nuvem(g, 120, 14, .7, "#ffffff", "#c3cdfb"); F.nuvem(g, 220, 30, .55, "#ffffff", "#c3cdfb");
        F.serra(g, CHAO - 12, [[26, 24, 44], [92, 16, 34], [168, 27, 50], [248, 20, 42]], "#6d7fd8", "#8fa0ee"); g.fillStyle = "#3a7be8"; g.fillRect(0, CHAO - 12, L, 26);
        for (let i = 0; i < 26; i++) { g.fillStyle = i % 3 ? "#7fb2ff" : "#e6f1ff"; g.fillRect((i * 53) % 280, CHAO - 10 + (i * 7) % 14, 6 + (i % 3) * 4, 1); } });
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.xadrez());
      const g = objeto(0, 0, 0, { traco: 1 }), v = O.cor("#4cb848", .7); k.caixa(g, 62, .6, .4, v, 0, -.5, 2.35, null, .14); k.repetir(g, new T.ConeGeometry(.5, 1, 4), v, Array.from({ length: 58 }, (_, i) => [(i - 28.5) * 1.06, -.85, 2.4, Math.PI / 4, 0, Math.PI]));
      espalhar([[-24, -2.8, 5.2], [-9.6, -3, 5.8], [5.8, -2.8, 5]], (x, z, alt) => O.palmeira(k, objeto(x, 0, z), alt));
      espalhar([[-19.4], [-17.4], [-15.4], [9.4], [11.2]], (x, z, esc, i) => O.argola(k, objeto(x, 1.2, z, { giro: .3 + i * .1, esc: .72 }))); O.girassol(k, objeto(-3.4, 0, -1.6, { esc: .72 }));
      O.looping(k, objeto(19, -.1, -2.2, { giro: -.16 }), 2.9); O.palmeira(k, objeto(25, 0, -2.8), 5.6); O.argola(k, objeto(19, 1.9, -.6, { giro: .4, esc: .92 }));
      O.trampolim(k, objeto(14, 0, .6, { giro: -.3, esc: .74 })); O.gema(k, objeto(24, .9, .6, { esc: .76 }), "#28d07a");
    },
  },
  "top-gear": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#6a2f94"], [.26, "#c04a8a"], [.5, "#f3706e"], [.72, "#ffb064"], [.9, "#ffdc90"]]);
      F.sol(g, 300, CHAO - 26, 21, "#fff0ae", "#ffd070"); g.fillStyle = "#ffb45c"; [[54, 1], [59, 2], [64, 2]].forEach(([y, a]) => g.fillRect(276, y, 48, a));
      espelhar(g, (c, i) => { F.serra(g, CHAO + 3, [[24, 34, 52], [104, 22, 40], [182, 28, 48], [262, 18, 34]], "#5a2f78", "#8a4a94"); F.predios(g, CHAO + 3, Array.from({ length: 19 }, (_, n) => [n * 15 - 4, 12, 9 + ((n * 7) % 5) * 4]), "#3a2058", ["#ffd070", "#ff9a5c"], 3 + i); });
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.asfalto());
      const e = objeto(0, 0, 0, { traco: 0 }), claro = O.cor("#fff6e4", .6), vermelho = O.cor("#e0392e", .5); for (let i = 0; i < 40; i++) k.caixa(e, 1.6, .4, .8, i % 2 ? claro : vermelho, -31.2 + i * 1.6, -.12, 2.1, null, .06);
      for (let i = 0; i < 16; i++) k.caixa(e, 2, .03, .3, O.cor("#ffe28a", .6), -29 + i * 3.9, 0, -.8, null, .005);
      espalhar([[-20, -3], [-6.4, -3], [7.6, -3]], (x, z) => O.semaforo(k, objeto(x, 0, z, { esc: .66 }), 6.4));
      O.bandeirada(k, objeto(13, 0, -2.4), 6.8); O.taca(k, objeto(24.6, 0, -2.4, { giro: -.2, esc: 1.02 }));
      O.esportivo(k, objeto(18.8, 0, -.1, { giro: 1.12, esc: .98 }), "#e02d2a", "#fff6dc");
    },
  },
  "final-fantasy-vii": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#0a333b"], [.4, "#14635f"], [.68, "#2a9a84"], [.86, "#74e2b4"]]); for (let i = 0; i < 60; i++) { g.fillStyle = i % 4 ? "#7fd0c4" : "#eafff6"; g.fillRect((i * 83) % L, (i * 37) % 44, 1, 1); }
      F.sol(g, 330, 24, 13, "#d8452c", "#ff7a4a"); [[325, 20, 3.4, "#f0744a"], [334, 29, 2.6, "#a82c1c"], [336, 19, 1.8, "#a82c1c"]].forEach(([x, y, r, c]) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
      espelhar(g, (c, i) => { F.predios(g, CHAO + 4, Array.from({ length: 16 }, (_, n) => [n * 18 - 6, 15, 26 + ((n * 11) % 7) * 5]), "#14565c", ["#6fe0b0", "#ffd27a"], 2 + i); F.predios(g, CHAO + 4, Array.from({ length: 15 }, (_, n) => [n * 20 - 10, 16, 14 + ((n * 5) % 6) * 4]), "#0b3239", ["#ffd27a", "#9fffd8"], 7 + i); });
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.metal());
      espalhar([[-24, -2.8, .8], [-22, -2.4, .66], [6.6, -2.8, .8]], (x, z, esc, i) => O.barril(k, objeto(x, 0, z, { esc }), i % 2 ? "#3f7f86" : "#c2552c"));
      espalhar([[-15, -1, .62, "#35e08a"], [-5.6, -1.4, .56, "#4f8bff"], [1.6, -.6, .6, "#ffd23f"]], (x, z, esc, i, c) => O.orbe(k, objeto(x, 0, z), c, esc));
      O.reator(k, objeto(24.4, 0, -2.8, { esc: .68 }), 11); const e = objeto(17.8, -.2, -1.6, { giro: .22, esc: .52, ordem: "YXZ" }); e.rotation.z = -.2; O.espadao(k, e);
      [["#35e08a", 14.4, 4.4, .74], ["#ffd23f", 20.6, 5, .6], ["#e8443c", 21, 0, .8], ["#b45cf0", 14.6, 0, .66]].forEach(([c, x, y, r]) => O.orbe(k, objeto(x, y, .4), c, r));
    },
  },
  "zelda": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#f7b74a"], [.42, "#ffd778"], [.8, "#fff0bd"]]); F.sol(g, 196, 40, 12, "#fffbe4", "#fff0b0");
      espelhar(g, () => { F.nuvem(g, 22, 22, .56, "#fff6dc", "#ffdf9a"); F.nuvem(g, 120, 16, .6, "#fff6dc", "#ffdf9a"); });
      F.serra(g, CHAO + 4, [[276, 58, 52]], "#a8643c", "#c98450"); g.fillStyle = "#ff8a3c"; g.beginPath(); g.moveTo(272, 24); g.lineTo(276, 19); g.lineTo(280, 24); g.lineTo(276, 27); g.fill();
      for (const [c, d, r] of [["#e3b880", 1.4, 4], ["#fff6e0", 0, 3.6]]) { g.fillStyle = c; for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; g.beginPath(); g.arc(276 + Math.cos(a) * 17, 30 + Math.sin(a) * 4 + d, r - (i % 2), 0, 7); g.fill(); } }
      F.serra(g, CHAO + 4, [[40, 26, 46], [118, 20, 40], [226, 24, 44], [334, 22, 42], [420, 28, 50], [520, 22, 46]], "#8a9a52", "#a9b868");
      const p = (x, y, a, b, c) => { g.fillStyle = c; g.fillRect(x, y, a, b); }; [[152, 40, 8], [176, 40, 8], [162, 30, 11]].forEach(([x, y, l]) => { p(x, y, l, 44, "#e9d9b4"); p(x + Math.round(l * .62), y, l - Math.round(l * .62), 44, "#c9b48c"); g.fillStyle = "#3f63b8"; g.beginPath(); g.moveTo(x - 2, y); g.lineTo(x + l / 2, y - 11); g.lineTo(x + l + 2, y); g.fill(); p(x + Math.floor(l / 2) - 1, y + 5, 2, 4, "#6d5434"); }); p(156, 54, 24, 26, "#dcc99f"); p(165, 63, 6, 16, "#6d4a28");
      espelhar(g, () => { F.morro(g, 70, CHAO + 6, 110, 26, "#8fbf56", "#bfe07a", "#6f9f42"); F.morro(g, 206, CHAO + 6, 130, 20, "#7fb24c", "#b4d86c", "#5f923a"); });
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.grama(true));
      espalhar([[-25.4, -2.6, .9], [-23, -3, .7], [-3, -2.8, .84], [8.6, -2.8, .9]], (x, z, esc, i) => (i % 2 ? O.pinheiro : O.arvore)(k, objeto(x, 0, z, { esc }), "#3f8f44", "#6fc258"));
      espalhar([[-17, -.4, .5, "#28c76a"], [-14.8, -.8, .44, "#3f7be8"], [2.8, -.4, .5, "#e8443c"]], (x, z, esc, i, c) => O.pedraVerde(k, objeto(x, 0, z, { giro: .3, esc }), c)); O.placaMadeira(k, objeto(-8.6, 0, -1.8, { giro: .16, esc: .84 }));
      O.espadaNaPedra(k, objeto(23.6, 0, -2, { giro: -.24, esc: .68 })); const s = objeto(17.6, 0, -1, { giro: .2, esc: 1.02, ordem: "YXZ" }); s.rotation.x = -.1; O.escudo(k, s); O.bau(k, objeto(12.8, 0, -1.2, { giro: .4, esc: .74 }));
      O.ocarina(k, objeto(21.4, 0, .9, { giro: -.3, esc: .72 }));
    },
  },
  "gta-san-andreas": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#8a3f9c"], [.24, "#d0589f"], [.5, "#f98aa8"], [.72, "#ffb890"], [.9, "#ffe2a4"]]); F.sol(g, 312, CHAO - 28, 20, "#fff3b8", "#ffd890"); g.fillStyle = "#ffa07a"; [[52, 1], [57, 2], [62, 2]].forEach(([y, a]) => g.fillRect(290, y, 44, a));
      espelhar(g, (c, i) => { F.predios(g, CHAO + 3, [[2, 14, 40], [18, 12, 54], [32, 16, 34], [76, 14, 46], [92, 16, 58], [110, 12, 38], [166, 14, 44], [182, 16, 30], [222, 14, 50], [238, 18, 38], [262, 14, 56]], "#8a3f7c", ["#ffd890", "#ffb08a"], 4 + i); F.predios(g, CHAO + 4, Array.from({ length: 18 }, (_, n) => [n * 16 - 5, 14, 10 + ((n * 7) % 5) * 5]), "#4f2458", ["#ffd070", "#ff9ac0"], 9 + i); });
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.rua(), -.24);
      const g = objeto(0, 0, 0, { traco: 1 }); k.caixa(g, 62, .5, 3.4, O.cor("#cbb4b8", .85), 0, -.5, -2.8, null, .08); for (let i = 0; i < 14; i++) k.caixa(g, 2, .03, .28, O.cor("#ffd83d", .6), -28 + i * 4.4, -.23, 1.2, null, .005);
      espalhar([[-24.6, -3.2, 5.5], [-10.6, -3.2, 5], [3.4, -3.2, 5.5]], (x, z, alt) => O.palmeira(k, objeto(x, 0, z), alt, ["#8a5a3c", "#6d4028"], ["#2f8f5a", "#5fc46a"])); O.hidrante(k, objeto(-17.6, 0, -1.8, { esc: .74 })); O.placaDeRua(k, objeto(9.4, 0, -2.6, { esc: .66 }), "SAN ANDREAS", 8.4);
      O.palmeira(k, objeto(24.8, 0, -3.2), 5.7, ["#8a5a3c", "#6d4028"], ["#2f8f5a", "#5fc46a"]); O.radio(k, objeto(14.2, 0, -2.2, { giro: .2, esc: .7 })); O.conversivel(k, objeto(19.4, -.2, .2, { giro: 1.2, esc: .98 }), "#12b3a4");
    },
  },
};
Object.assign(FAIXAS, MODERNAS, NOVAS, FAIXAS_PORTATEIS, FAIXAS_ANTIGAS, FAIXAS_RARAS); // GameCube, Xbox e os consoles seguintes; depois, os que entraram mais tarde
export const JOGOS = Object.keys(FAIXAS);

export async function faixa(nome) {
  const { fundo, montar } = FAIXAS[nome], { cena, objeto, k } = maquete(CARTOES[nome].luz); montar(k, objeto);
  const el = .22, larg = L / PX, alt = A / PX, camera = new T.OrthographicCamera(-larg / 2, larg / 2, alt / 2, -alt / 2, .1, 200);
  camera.position.set(0, Math.sin(el) * 80, Math.cos(el) * 80); camera.lookAt(0, 0, 0); camera.position.y += 3.35;
  const imagem = tela(L, A, (g) => fundo(g)); imagem.getContext("2d").drawImage(pixelar(cena, camera, L, A), 0, 0);
  return reduzir([imagem], 72)[0];
}

// ---------- Figuras ----------

// Todos os consoles do capas.js, com as versões de cada um.
const MODELOS = [...CONSOLES.values()].flatMap(({ arquivo, versoes = [] }) => [arquivo, ...versoes.map(([outro]) => outro)]);
export const FIGURAS = [...MODELOS, ...MODELOS.map((c) => c + "-placa"), "ferramentas"];
export const COM_VERSOES = [...CONSOLES.values()].filter(({ versoes }) => versoes).map(({ arquivo }) => arquivo);

const LUZ = { ...DIA, reflexo: { parede: "#dfe6f2", mesa: "#b8a58a", teto: "#ffffff", lado: "#fff4e0", outro: "#dfeaff", forca: .55 } };

/** Chave de fenda e chave de boca cruzadas. */
function ferramentas(k, g) {
  const cabo = O.cor("#f0432e", .3), faixa = O.cor("#ffca08", .3), aco = O.cor("#c9d2de", .24, { metalness: .75 }), em = (giro, z) => { const p = new T.Group(); p.rotation.set(-.47, 0, 0); const q = new T.Group(); q.rotation.z = giro; q.position.z = z; p.add(q); g.add(p); return q; };
  const a = em(-.78, .5); k.tubo(a, .86, 4, cabo, 0, -6, 0, null, .74, .3); k.tubo(a, .9, .5, faixa, 0, -3.1, 0, null, .9, .1); k.tubo(a, .3, 5.6, aco, 0, -2.2, 0); k.caixa(a, .86, 1.3, .22, aco, 0, 3.2, 0, null, .05);
  // Chave de boca: cabo reto, com uma argola embaixo e a boca aberta em cima
  const b = em(.78, -.5), laje = (forma, y) => { const m = k.laje(b, forma, .62, aco, 0, 0, 0, null, .12); m.rotation.x = Math.PI / 2; m.position.set(0, y, -.31); };
  const boca = new Shape(); boca.absarc(0, 0, 1.75, Math.PI * .5 + .46, Math.PI * 2.5 - .46, false); boca.lineTo(.66, .1); boca.lineTo(-.66, .1); boca.closePath();
  laje(boca, 4.1); laje(redondo(1.3, 7.6, .3), -.6); laje(comFuros(circulo(1.35), circulo(.7)), -4.9);
}

export async function figura(nome) {
  const [quem, placa] = nome.split("-"), { cena, objeto, k } = maquete(LUZ), g = objeto(0, 0, 0, { giro: nome === "ferramentas" ? 0 : -.42, traco: 2 });
  if (nome === "ferramentas") ferramentas(k, g);
  else if (!placa) await console3d(g, quem);
  else {
    const { default: { montar, cena: jogo } } = await import(`../oficinas/${quem}.js`), { criarKit } = await import("../pecas.js"), kit = criarKit(g); montar(kit, undefined, telaParada(jogo));
    kit.camadas.forEach((c) => { if (!/^Placa(-mãe| do processador)/.test(c.nome)) c.g.removeFromParent(); });
  }
  const vista = enquadrar(cena, g);
  return recortar(cena, vista, Math.min(112 / vista.largo, 92 / vista.alto));
}

export async function miniaturas(nome) {
  const { arquivo, versoes } = [...CONSOLES.values()].find((c) => c.arquivo === nome), feitas = [];
  for (const m of [arquivo, ...versoes.map(([outro]) => outro)]) {
    const { cena, objeto } = maquete(LUZ), g = objeto(0, 0, 0, { giro: -.42, traco: 1.4 }); await console3d(g, m, undefined, true);
    feitas.push({ m, cena, vista: enquadrar(cena, g) });
  }
  const px = Math.min(78 / Math.max(...feitas.map(({ vista }) => vista.largo)), 58 / Math.max(...feitas.map(({ vista }) => vista.alto)));
  return Object.fromEntries(feitas.map(({ m, cena, vista }) => [m + "-mini", recortar(cena, vista, px)]));
}

// Câmera de cima e de frente, com o tamanho do objeto visto por ela.
function enquadrar(cena, g) {
  cena.updateMatrixWorld(true);
  const el = .47, camera = new T.OrthographicCamera(-1, 1, 1, -1, .1, 200); camera.position.set(0, Math.sin(el) * 80, Math.cos(el) * 80); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(true);
  const q = new T.Box3(), v = new T.Vector3();
  g.traverse((m) => { if (!m.isMesh || !m.visible) return; m.geometry.computeBoundingBox(); const { min, max } = m.geometry.boundingBox; for (const x of [min.x, max.x]) for (const y of [min.y, max.y]) for (const z of [min.z, max.z]) q.expandByPoint(v.set(x, y, z).applyMatrix4(m.matrixWorld).applyMatrix4(camera.matrixWorldInverse)); });
  return { camera, largo: q.max.x - q.min.x, alto: q.max.y - q.min.y, cx: (q.min.x + q.max.x) / 2, cy: (q.min.y + q.max.y) / 2 };
}
// Fotografa com folga e recorta o que sobra. px: pontos por unidade.
function recortar(cena, { camera, cx, cy }, px) {
  const W = 220, H = 200;
  Object.assign(camera, { left: cx - W / 2 / px, right: cx + W / 2 / px, top: cy + H / 2 / px, bottom: cy - H / 2 / px }); camera.updateProjectionMatrix();
  const inteira = reduzir([pixelar(cena, camera, W, H)], 56)[0], { data } = inteira.getContext("2d").getImageData(0, 0, W, H);
  let x0 = W, y0 = H, x1 = 0, y1 = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  return tela(x1 - x0 + 1, y1 - y0 + 1, (c) => c.drawImage(inteira, -x0, -y0));
}
