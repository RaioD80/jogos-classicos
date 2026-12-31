// Faixas dos jogos de 2001 em diante. Mesmo formato do faixas.js: paisagem pintada, enfeites pequenos e, à direita, os objetos do jogo.
import { T, acaso } from "./base.js";
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as F from "./fundos.js";
import { A, CHAO, L, espalhar, espelhar, piso } from "./partes.js";

const zebra = (k, objeto) => { const e = objeto(0, 0, 0, { traco: 0 }), claro = O.cor("#fff6e4", .6), vermelho = O.cor("#e0392e", .5); for (let i = 0; i < 40; i++) k.caixa(e, 1.6, .4, .8, i % 2 ? claro : vermelho, -31.2 + i * 1.6, -.12, 2.1, null, .06); for (let i = 0; i < 16; i++) k.caixa(e, 2, .03, .3, O.cor("#ffe28a", .6), -29 + i * 3.9, 0, -.8, null, .005); };

export const MODERNAS = {
  "halo": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#2a62a8"], [.38, "#5fa8d4"], [.8, "#d4f0ea"]]); g.fillStyle = "#ffffff"; for (let i = 0; i < 40; i++) g.fillRect((i * 97) % L, (i * 31) % 30, 1, 1); F.anel(g, 330, 112, 190, 104, .9); F.bola(g, "#d8c8f0", 96, 22, 10); F.bola(g, "#b8a4e0", 99, 24, 6.4);
      espelhar(g, () => { F.picos(g, CHAO + 4, [[36, 40, 46], [128, 30, 44], [214, 44, 52]], "#4f7f9c", "#76a8bc", "#e8fbff"); F.morro(g, 80, CHAO + 6, 120, 20, "#3f9268", "#6cbf8a", "#2f7452"); F.morro(g, 206, CHAO + 6, 130, 17, "#358258", "#5fb07c", "#286846"); F.pinheiros(g, CHAO + 4, [10, 22, 58, 150, 162, 250, 262, 274], 17, "#1f5a48"); });
    },
    montar(k, objeto) {
      piso(k, objeto, N.PISOS.anel()); espalhar([[-24, -2.4, .72], [-9.6, -2.6, .66], [6.8, -2.4, .74]], (x, z, esc) => N.cristais(k, objeto(x, 0, z, { esc }), "#5fd0ff")); espalhar([[-18, -1, .8], [-4, -.6, .7], [1.6, -2, .8], [11.4, -.8, .7]], (x, z, esc) => N.capim(k, objeto(x, 0, z, { esc, traco: 1 }), ["#2f8258", "#5fb880", "#9ae0a0"]));
      N.jipe(k, objeto(20, 0, -1.2, { giro: 1.05, esc: .82 })); N.capacete(k, objeto(14.2, 0, .2, { giro: -.5, esc: .66 })); const e = objeto(25.6, .2, -1.4, { giro: .1, esc: .6 }); e.rotation.z = -.12; N.espadaDeLuz(k, e);
    },
  },
  "resident-evil-4": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#1b3540"], [.4, "#3c6660"], [.82, "#a8b47c"]]); F.sol(g, 236, 26, 13, "#f8f2cc", "#a8d0b0"); espelhar(g, (c, i) => { F.nuvem(g, 60, 20, .6, "#4a7070", "#33585c"); F.nuvem(g, 178, 30, .5, "#4a7070", "#33585c"); F.serra(g, CHAO + 4, [[40, 26, 56], [150, 20, 50], [240, 28, 54]], "#2f5250", "#3f6660"); F.morro(g, 96, CHAO + 6, 130, 18, "#22393a", "#2f4e4c", "#1a2c2e"); F.morro(g, 224, CHAO + 6, 120, 14, "#22393a", "#2f4e4c", "#1a2c2e"); [[18, 50, 1], [66, 40, 7], [138, 54, 3], [198, 42, 5], [262, 52, 8]].forEach(([x, a, s]) => F.arvoreSeca(g, x, CHAO + 6, a, "#101e24", s + i)); });
    },
    montar(k, objeto) {
      piso(k, objeto, N.PISOS.noite()); espalhar([[-22, -2.4, .86], [-6.6, -2.6, .8], [8.4, -2.4, .86]], (x, z, esc) => N.tocha(k, objeto(x, 0, z, { esc }), 4)); espalhar([[-16.4, -1.2, .52, "#3fae4a", "#8fe07a"], [-14.4, -.8, .44, "#e0402e", "#ff8a5a"], [1.6, -1, .5, "#3fae4a", "#8fe07a"]], (x, z, esc, i, c, l) => N.vasoDeErva(k, objeto(x, 0, z, { giro: i, esc }), c, l)); espalhar([[-26.4, -.6, .8], [-10.6, -.4, .7], [4.6, -2, .8], [11.8, -.4, .7]], (x, z, esc) => N.capim(k, objeto(x, 0, z, { esc, traco: 1 }), ["#3f5a34", "#64804a", "#8a9c5a"]));
      N.cabana(k, objeto(22.8, 0, -2.6, { giro: -.36, esc: .72 })); N.maleta(k, objeto(15.8, 0, -.2, { giro: -.3, esc: .6 })); N.maquinaDeEscrever(k, objeto(19.9, 0, 1, { giro: -.2, esc: .36 }));
    },
  },
  "gears-of-war": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#5a3a40"], [.3, "#a85c48"], [.6, "#eeA464"], [.88, "#ffdc98"]]); F.sol(g, 300, CHAO - 26, 15, "#fff0c0", "#ffc880"); espelhar(g, (c, i) => { F.fumaca(g, 70, 44, "#6d4644", 6, 5, 6); F.fumaca(g, 210, 40, "#7a4c46", 6, 5, 5); [[50, 24, 40], [116, 20, 32], [160, 26, 46], [236, 22, 36]].forEach(([x, l, a]) => F.ruina(g, x, CHAO + 4, l, a, "#b07a5c", "#c89070", "#f0b47c")); [[0, 28, 50], [84, 26, 30], [138, 20, 24], [194, 30, 42], [262, 18, 54]].forEach(([x, l, a]) => F.ruina(g, x, CHAO + 5, l, a, "#6d4844", "#855a50", "#e08a50")); });
    },
    montar(k, objeto) {
      piso(k, objeto, N.PISOS.lajes()); espalhar([[-25, -2.6, .56, 9], [-10, -2.8, .5, 7], [5.6, -2.6, .56, 10]], (x, z, esc, i, alt) => N.coluna(k, objeto(x, 0, z, { giro: i, esc }), alt)); espalhar([[-18, -1.2, .52], [10.4, -1, .5]], (x, z, esc) => N.sacos(k, objeto(x, 0, z, { giro: .2, esc }))); espalhar([[-14, -.6, .5], [-3.6, -1.4, .62], [1, -.4, .44]], (x, z, esc, i) => N.entulho(k, objeto(x, 0, z, { giro: i * 1.4, esc })));
      N.coluna(k, objeto(25.4, 0, -3, { esc: .54 }), 9); N.engrenagem(k, objeto(16.4, 3.1, -2, { giro: -.2, esc: .76 })); N.fuzilSerra(k, objeto(18.8, .3, .4, { giro: -.12, esc: .66 }));
    },
  },
  "wii-sports": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#5fbcf6"], [.45, "#a8e0ff"], [.8, "#eefbff"]]); espelhar(g, () => { F.nuvem(g, 26, 20, .6); F.nuvem(g, 128, 14, .7); F.nuvem(g, 226, 24, .55); g.fillStyle = "#f6fbff"; g.fillRect(0, 40, 280, 5); g.fillStyle = "#c8dcec"; g.fillRect(0, 45, 280, 2); g.fillStyle = "#8fb0cc"; g.fillRect(0, 47, 280, 34); for (let j = 0; j < 5; j++) for (let i = 0; i < 50; i++) { const x = i * 5.8 + (j % 2) * 3, y = 51 + j * 5.6; if (acaso(i * 3 + j * 7) < .14) continue; F.bola(g, ["#ffd9b0", "#e8b088", "#b87a50"][Math.floor(acaso(i + j * 5) * 3)], x, y, 1.5); g.fillStyle = ["#ff5a5a", "#ffd23f", "#3f8ff0", "#5fc85a", "#ff8ac0", "#ffffff"][Math.floor(acaso(i * 7 + j) * 6)]; g.fillRect(x - 1.8, y + 1.2, 3.6, 3); } for (let i = 0; i < 20; i++) F.poligono(g, ["#ff5a5a", "#ffd23f", "#3f8ff0", "#5fc85a"][i % 4], [[i * 14, 40], [i * 14 + 8, 40], [i * 14 + 4, 32]]); });
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.grama()); k.caixa(objeto(0, 0, 0, { traco: 0 }), 62, .04, .3, O.cor("#fffaf0", .6), 0, 0, .9, null, .01); N.bandeiraDeGolfe(k, objeto(-23, 0, -2.2, { esc: .72 }), 7); espalhar([[-16.6, -1.2, .7, "tenis"], [-3.4, -1.6, .62, "beisebol"], [2.2, -.6, .7, "tenis"]], (x, z, esc, i, t) => N.bolinha(k, objeto(x, 0, z, { esc, giro: i }), t)); N.luvaDeBoxe(k, objeto(-9.8, 0, -1.6, { giro: -.3, esc: .66 })); const t = objeto(7.6, .1, -1.8, { esc: .62 }); t.rotation.z = -.5; N.taco(k, t);
      [[24, -1], [22.9, -2.2], [25.1, -2.2], [21.8, -3.4], [24, -3.4], [26.2, -3.4]].forEach(([x, z]) => N.pino(k, objeto(x, 0, z, { esc: .74 }))); N.bolaDeBoliche(k, objeto(18.4, 0, .2, { giro: -.2, esc: .86 })); const r = objeto(14.4, .2, -1.4, { giro: -.2, esc: .6 }); r.rotation.z = .24; N.raquete(k, r);
    },
  },
  "the-last-of-us": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#7fbcbc"], [.4, "#c4dcb4"], [.8, "#ffe6a4"]]); F.sol(g, 300, CHAO - 26, 14, "#fff8d8", "#fff0b0"); espelhar(g, () => { F.nuvem(g, 30, 18, .56, "#eefaf0", "#c0e0d0"); F.nuvem(g, 160, 12, .6, "#eefaf0", "#c0e0d0"); F.serra(g, CHAO + 4, [[70, 24, 60], [210, 28, 66]], "#9cc4a8", "#b4d4b4"); const torre = (x, l, a, tomba, c, luz, jan) => { g.save(); g.translate(x, CHAO + 5); g.rotate(tomba); F.ruina(g, 0, 0, l, a, c, luz, jan); for (let i = 0; i < 5; i++) F.bola(g, ["#6d9a58", "#86b466"][i % 2], acaso(i * 3 + x) * l, -a * (.1 + acaso(i * 7 + x) * .7), 2 + acaso(i) * 2.4, 3 + acaso(i * 5) * 3); g.restore(); }; torre(30, 20, 58, .1, "#7f9a94", "#98b2a4", "#5c7a7c"); torre(62, 22, 50, -.04, "#74908c", "#8caaa0", "#546f74"); torre(150, 22, 62, -.03, "#7f9a94", "#98b2a4", "#5c7a7c"); torre(212, 20, 44, .06, "#74908c", "#8caaa0", "#546f74"); torre(250, 24, 56, 0, "#7f9a94", "#98b2a4", "#5c7a7c"); F.morro(g, 60, CHAO + 6, 150, 13, "#6fa04c", "#96c464", "#58843c"); F.morro(g, 214, CHAO + 6, 160, 12, "#689a48", "#90be60", "#527e3a"); });
    },
    montar(k, objeto) {
      piso(k, objeto, N.PISOS.cidade()); N.carroVelho(k, objeto(-19, 0, -1.6, { giro: 1.2, esc: .66 })); O.arvore(k, objeto(-9.6, 0, -2.8, { esc: 1 }), "#4c8f3c", "#7cb84c"); O.arvore(k, objeto(8.4, 0, -3, { esc: 1.1 }), "#4c8f3c", "#7cb84c"); espalhar([[-26.4, -1.4, .9], [-14, -.4, .8], [-5.6, -1, .9], [.4, -1.8, 1], [4.6, -.4, .8], [11.6, -.8, .9], [27, -.2, .9]], (x, z, esc) => N.capim(k, objeto(x, 0, z, { esc, traco: 1 })));
      N.girafa(k, objeto(22.6, 0, -2.4, { giro: -.2, esc: .57 })); const v = objeto(17.4, 0, -.8, { giro: -.2, esc: .47 }); v.rotation.z = .12; N.violao(k, v); N.mochila(k, objeto(14, 0, .1, { giro: .2, esc: .56 }));
    },
  },
  "splatoon": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#38bfe8"], [.45, "#8fe6f6"], [.8, "#e2fff8"]]); espelhar(g, () => { F.nuvem(g, 40, 16, .6, "#ffffff", "#c0f0fa"); F.nuvem(g, 200, 12, .6, "#ffffff", "#c0f0fa"); F.predios(g, CHAO + 4, [[20, 18, 44], [108, 16, 50], [170, 18, 40], [226, 16, 52]], "#a4dcec"); const b = (x, l, a, c, luz) => { g.fillStyle = c; g.fillRect(x, CHAO + 5 - a, l, a); g.fillStyle = luz; g.fillRect(x, CHAO + 5 - a, l * .2, a); g.fillStyle = "#4a5494"; for (let i = 0; i < Math.floor(l / 7); i++) for (let j = 0; j < Math.floor(a / 9) - 1; j++) g.fillRect(x + 4 + i * 7, CHAO + 10 - a + j * 9, 3, 4); g.fillStyle = "#8a86c8"; g.fillRect(x - 1, CHAO + 3 - a, l + 2, 2.6); }; b(0, 30, 32, "#f4f0ff", "#ffffff"); b(40, 32, 40, "#ff9ad0", "#ffc0e2"); b(80, 26, 28, "#fff0b0", "#fff9dc"); b(126, 34, 42, "#b8a8ff", "#d4c8ff"); b(190, 30, 34, "#fff0b0", "#fff9dc"); b(244, 36, 44, "#ff9ad0", "#ffc0e2"); F.respingo(g, "#ff7a1c", 58, 56, 7, 3); F.respingo(g, "#4a5cff", 144, 54, 7, 5); F.respingo(g, "#ff7a1c", 204, 60, 6, 7); F.respingo(g, "#4a5cff", 262, 54, 7, 9); });
    },
    montar(k, objeto) {
      const a = "#ff7a1c", b = "#4a5cff"; piso(k, objeto, N.PISOS.praca()); espalhar([[-24, -1.4, 1, a, 2.2], [-15, -.8, 1, b, 1.6], [-4.6, -1.2, 1, a, 2], [3.4, -.6, 1, b, 1.5], [9.8, -1.6, 1, a, 1.8], [19.4, -.6, 1, b, 2.8], [24.6, -2, 1, a, 2]], (x, z, esc, i, c, r) => N.poca(k, objeto(x, 0, z, { traco: 1 }), c, r, i + 2)); espalhar([[-19.6, -1.6, .62, b], [6.4, -1.8, .62, a]], (x, z, esc, i, c) => N.vidroDeTinta(k, objeto(x, 0, z, { esc }), c)); N.tenis(k, objeto(-9.8, .1, -.8, { giro: -.2, esc: .62 }), a);
      N.lula(k, objeto(23.4, 0, -1.8, { giro: -.2, esc: .84 }), a); const s = objeto(13.6, .1, -1.6, { giro: .2, esc: .6 }); s.rotation.z = -.14; N.lula(k, s, b); N.pistolaDeTinta(k, objeto(18.2, .1, .4, { giro: -.2, esc: .62 }), a);
    },
  },
  "god-of-war": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#6d9cc0"], [.42, "#a8d0e4"], [.8, "#ecf8f8"]]); espelhar(g, () => { F.nuvem(g, 44, 18, .6, "#d8eaf4", "#b0cee0"); F.nuvem(g, 196, 14, .6, "#d8eaf4", "#b0cee0"); F.picos(g, CHAO + 4, [[70, 56, 56], [200, 62, 60]], "#7f9fbc", "#a4c0d6"); F.picos(g, CHAO + 4, [[16, 40, 44], [136, 38, 46], [262, 42, 46]], "#64849f", "#88a8c0", "#f4fbff"); F.pinheiros(g, CHAO + 4, [6, 18, 46, 58, 104, 116, 166, 178, 232, 244], 20, "#3a5f74"); }); g.fillStyle = "#ffffff"; for (let i = 0; i < 90; i++) { const r = 1 + (i % 3) * .5; g.fillRect((i * 83) % L, (i * 29) % 74, r, r); }
    },
    montar(k, objeto) {
      piso(k, objeto, N.PISOS.neve()); espalhar([[-25, -2.4, .8], [-22, -3, .66], [-7, -2.6, .8], [6.4, -2.8, .74], [9, -2.2, .6]], (x, z, esc) => N.pinheiroComNeve(k, objeto(x, 0, z, { esc }))); espalhar([[-16.6, -1.6, .62, 6], [1, -1.8, .54, 6]], (x, z, esc, i, alt) => N.pedraDeRuna(k, objeto(x, 0, z, { giro: .1, esc }), alt)); espalhar([[-12, -.4, .8], [-2.6, -.2, .7], [11.8, 0, .8], [26.8, .4, .9]], (x, z, esc) => { k.por(objeto(x, 0, z, { esc }), O.esfera(1, 18), O.cor("#fbfeff", .7), 0, 0, 0).scale.set(1.4, .5, .9); });
      N.pedraDeRuna(k, objeto(25.6, 0, -2.6, { giro: -.1, esc: .8 }), 7); const m = objeto(20.6, -.1, -1, { giro: .1, esc: .62 }); m.rotation.z = .16; N.machado(k, m); const e = objeto(15.2, 0, -.6, { giro: .2, esc: .76, ordem: "YXZ" }); e.rotation.x = -.1; N.escudoRedondo(k, e);
    },
  },
  "sea-of-thieves": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#3fa8d4"], [.36, "#8fdcdc"], [.6, "#fff0c4"], [.74, "#ffdca4"]]); espelhar(g, () => { F.nuvem(g, 10, 44, .9, "#fff2dc", "#f4cfae"); F.nuvem(g, 120, 40, 1, "#fff2dc", "#f4cfae"); F.nuvem(g, 222, 46, .8, "#fff2dc", "#f4cfae"); F.nuvem(g, 70, 14, .5, "#eefaf6", "#c4e6e4"); F.nuvem(g, 186, 16, .5, "#eefaf6", "#c4e6e4"); F.ondas(g, 60, 84, 280, "#1fb0ae", "#8ff0e0"); g.fillStyle = "#6fe0d4"; g.fillRect(0, 60, 280, 1.4); }); F.bola(g, "#7f9a86", 276, 42, 15, 14); g.fillStyle = "#7f9a86"; g.fillRect(268, 50, 16, 12); [[270.6, 44], [281.4, 44]].forEach(([x, y]) => F.bola(g, "#3f5f5c", x, y, 3.4)); F.bola(g, "#4f9a58", 276, 29, 12, 3.6); F.bola(g, "#e8c888", 276, 62, 24, 2.6);
    },
    montar(k, objeto) {
      piso(k, objeto, N.PISOS.areia()); espalhar([[-24.6, -2.8, 5.6], [-8.4, -3, 5], [4.4, -2.8, 5.6]], (x, z, alt) => O.palmeira(k, objeto(x, 0, z), alt)); N.canhao(k, objeto(-16.4, 0, -1, { giro: -.2, esc: .62 })); N.lampiao(k, objeto(-2.4, 0, -1, { esc: .52 })); N.mapa(k, objeto(1.6, 0, .2, { esc: .46 })); N.barrilDeMadeira(k, objeto(9.6, 0, -1.8, { esc: .8 }));
      N.navioPirata(k, objeto(21, -.3, -3, { giro: -.12, esc: .46 })); O.bau(k, objeto(14.2, 0, -.2, { giro: .3, esc: .72 })); N.caveira(k, objeto(26.4, -.1, .2, { giro: -.4, esc: .5 }));
    },
  },
  "animal-crossing": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#6cc4f6"], [.45, "#b4e8ff"], [.8, "#effdff"]]); espelhar(g, () => { F.nuvem(g, 28, 20, .66); F.nuvem(g, 140, 14, .7); F.nuvem(g, 230, 26, .56); F.ondas(g, 58, 84, 280, "#3fc4dc", "#b8f6fa"); F.morro(g, 60, CHAO + 4, 120, 24, "#5fbf6a", "#8fe07e", "#48a058"); F.pinheiros(g, CHAO, [30, 44, 78, 90], 15, "#2f8f5c"); F.morro(g, 214, CHAO + 4, 120, 20, "#74cc58", "#a4ea78", "#5cb048"); });
    },
    montar(k, objeto) {
      piso(k, objeto, N.PISOS.ilha()); N.arvoreDeFruta(k, objeto(-24, 0, -2.6, { esc: .74 }), "maca"); N.casinha(k, objeto(-13.6, 0, -2.6, { giro: -.2, esc: .62 })); N.arvoreDeFruta(k, objeto(-2, 0, -2.8, { esc: .7 }), "laranja"); espalhar([[-19, -.6, .8, "#ff5fa2"], [-8, -.4, .8, "#ffd23f"], [1.8, -.8, .8, "#ffffff"], [4.4, -.4, .74, "#ff5fa2"], [11.6, -.6, .8, "#ff7a3a"], [26.8, .4, .8, "#ff5fa2"]], (x, z, esc, i, c) => O.flor(k, objeto(x, 0, z, { esc }), c)); N.varaDePescar(k, objeto(7.6, .1, -1.4, { esc: .6 }));
      N.arvoreDeFruta(k, objeto(25.4, 0, -3, { esc: .84 }), "cereja"); N.barraca(k, objeto(19.8, 0, -2, { giro: -.42, esc: .92 })); N.sacoDeMoedas(k, objeto(14.4, 0, .2, { giro: .1, esc: .66 }));
    },
  },
  "forza-horizon-5": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#6f9cea"], [.32, "#ffc0b8"], [.6, "#ffb884"], [.86, "#ffe4a8"]]); F.fumaca(g, 278, 22, "#ffeee4", 5, 4, 6); F.picos(g, CHAO + 4, [[280, 56, 66]], "#8a5f8a", "#b07fa0", "#fff4ee"); espelhar(g, () => { F.nuvem(g, 40, 16, .6, "#fff0e8", "#ffd0c0"); F.nuvem(g, 160, 12, .5, "#fff0e8", "#ffd0c0"); F.serra(g, CHAO + 4, [[30, 26, 50], [120, 20, 44], [196, 28, 50]], "#b0708a", "#cc8c98"); ["#ff7a6a", "#ffd25a", "#5fc0c8", "#ff9ac0", "#fff0cc", "#8fd07a", "#ff8a4a"].forEach((c, i) => { const x = 60 + i * 13, y = CHAO - 14 - (i % 3) * 3; g.fillStyle = c; g.fillRect(x, y, 11, 24); g.fillStyle = "#5a3048"; g.fillRect(x + 4, y + 4, 3, 4); g.fillStyle = "#a8503a"; g.fillRect(x - .6, y - 1.6, 12.2, 2); }); F.morro(g, 40, CHAO + 6, 120, 14, "#d09a5c", "#f0c080", "#ac7844"); F.morro(g, 214, CHAO + 6, 130, 13, "#d09a5c", "#f0c080", "#ac7844"); });
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.asfalto()); zebra(k, objeto); espalhar([[-24.6, -2.8, .66], [-8, -3, .56], [6.6, -2.8, .66]], (x, z, esc, i) => N.cacto(k, objeto(x, 0, z, { giro: i * .3, esc }))); espalhar([[-19.4, -2.4, .56], [-3.4, -2.6, .5], [10.4, -2.4, .52]], (x, z, esc) => N.agave(k, objeto(x, 0, z, { esc }))); N.balao(k, objeto(-13.4, 2.6, -3, { esc: .44 })); N.balao(k, objeto(1.6, 3.6, -3, { giro: .5, esc: .34 }), ["#2fb8e8", "#ffffff", "#ffd23f"]);
      N.piramide(k, objeto(24.4, 0, -3.8, { giro: -.3, esc: .56 })); N.supercarro(k, objeto(17.6, 0, -.1, { giro: 1.15, esc: .96 }), "#ff4fa0"); N.cacto(k, objeto(27, 0, -.4, { esc: .5 }));
    },
  },
  "elden-ring": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#8a6c38"], [.36, "#cfa248"], [.66, "#f4d47c"], [.9, "#fff2c4"]]); espelhar(g, () => { F.nuvem(g, 34, 20, .62, "#d4b068", "#a88a4a"); F.nuvem(g, 178, 16, .62, "#d4b068", "#a88a4a"); F.serra(g, CHAO + 4, [[60, 36, 56], [150, 26, 46], [240, 40, 58]], "#a8854a", "#c4a05c"); F.serra(g, CHAO + 4, [[16, 22, 40], [106, 18, 36], [196, 22, 42]], "#7a6238", "#94784a"); [[112, 8, 34], [122, 10, 42], [134, 8, 30]].forEach(([x, l, a]) => { g.fillStyle = "#5f4c30"; g.fillRect(x, CHAO + 4 - a, l, a); F.poligono(g, "#5f4c30", [[x - 1, CHAO + 5 - a], [x + l / 2, CHAO - 5 - a], [x + l + 1, CHAO + 5 - a]]); }); F.morro(g, 50, CHAO + 6, 130, 14, "#6d5f30", "#8f8040", "#524722"); F.morro(g, 214, CHAO + 6, 140, 12, "#786a34", "#9c8c48", "#5a4e26"); }); g.fillStyle = "#fff0a8"; for (let i = 0; i < 60; i++) g.fillRect((i * 97) % L, (i * 41) % 70, 1.4, 1.4);
    },
    montar(k, objeto) {
      piso(k, objeto, N.PISOS.dourado()); espalhar([[-24, -2.2, .5], [-7.4, -2.4, .46], [7.2, -2.2, .5]], (x, z, esc) => N.estandarte(k, objeto(x, 0, z, { giro: .1, esc }), "#a8242c", 11)); N.graca(k, objeto(-15.6, 0, -1, { esc: .62 })); N.elmo(k, objeto(1, 0, -1.2, { giro: -.4, esc: .56 })); espalhar([[-19.6, -.6, .8], [-11.4, -.8, .7], [-3, -.6, .8], [4.2, -.4, .7], [11.4, -.8, .8], [27, .2, .8]], (x, z, esc) => N.capim(k, objeto(x, 0, z, { esc, traco: 1 }), ["#8a7430", "#b89a40", "#e0c45c"]));
      N.arvoreDourada(k, objeto(23, 0, -3.6), 8.4); N.castelo(k, objeto(15.6, 0, -3.2, { giro: .16, esc: .5 })); O.espadaNaPedra(k, objeto(19.8, 0, -.4, { giro: -.1, esc: .56 }));
    },
  },
  "mario-kart-world": {
    fundo(g) {
      F.ceu(g, L, A, [[0, "#4f9cf4"], [.42, "#8fd4ff"], [.8, "#e8fbff"]]); F.arcoIris(g, 190, CHAO + 6, 62, 4); espelhar(g, () => { F.nuvem(g, 22, 20, .62); F.nuvem(g, 140, 14, .62); F.nuvem(g, 236, 26, .5); F.morro(g, 40, CHAO + 5, 96, 40, "#5fce5a", "#98f07a", "#44a848"); F.morro(g, 112, CHAO + 5, 90, 24, "#48b84f", "#7fe06a", "#349a40"); F.morro(g, 196, CHAO + 5, 110, 34, "#5fce5a", "#98f07a", "#44a848"); F.morro(g, 270, CHAO + 5, 80, 26, "#48b84f", "#7fe06a", "#349a40"); });
    },
    montar(k, objeto) {
      piso(k, objeto, O.PISOS.asfalto()); zebra(k, objeto); espalhar([[-21.6, -2.2, .5], [-19, -2.2, .5], [-16.4, -2.2, .5]], (x, z, esc, i) => N.caixaDeItem(k, objeto(x, 1.6 + (i % 2) * .4, z, { giro: -.3 + i * .3, esc }))); N.banana(k, objeto(-9.4, 0, -.6, { giro: .3, esc: .44 })); N.pneus(k, objeto(-3.6, 0, -2.4, { esc: .72 })); espalhar([[1.2], [3.2], [5.2]], (x, z, esc, i) => O.moeda(k, objeto(x, 1.1, z, { giro: .2 + i * .2, esc: .64 }))); N.casco(k, objeto(9.4, 0, -1, { giro: -.3, esc: .7 }), "#e5352b");
      N.largada(k, objeto(20.4, 0, -3.2, { esc: .72 }), 16, 6.6); N.kart(k, objeto(19.4, 0, -.2, { giro: 1.05, esc: .92 })); N.casco(k, objeto(13.4, 0, .2, { giro: .3, esc: .72 })); O.cogumelo(k, objeto(25.6, 0, .4, { esc: .72 }));
    },
  },
};
