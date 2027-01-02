// Faixas dos jogos dos consoles mais antigos. Mesmo formato do faixas.js: paisagem pintada, enfeites pequenos e, à direita, os objetos do jogo.
import * as O from "./objetos.js";
import * as N from "./objetos-modernos.js";
import * as R from "./objetos-antigos.js";
import * as P from "./objetos-portateis.js";
import * as F from "./fundos.js";
import { SETENTA, arcos, ceuDeMeteoros, espacoDeLinhas, labirintoDeFundo, noiteNaObra, painelDeLuzes, partida, torcida } from "./cartoes-antigos.js";
import { estrelas } from "./cartoes-portateis.js";
import { A, CHAO, L, espalhar, espelhar, piso } from "./partes.js";

export const FAIXAS_ANTIGAS = {
  centipede: {
    fundo(g) { [0, 280].forEach((x) => { g.save(); g.translate(x, 0); g.beginPath(); g.rect(0, 0, 280, A); g.clip(); R.jardimNoturno(g, 280, CHAO + 2, .62); g.restore(); }); g.fillStyle = "#2c7a4a"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) {
      piso(k, objeto, R.PISOS.canteiro()); const cogu = (x, z, esc, c) => O.cogumelo(k, objeto(x, 0, z, { esc }), c); cogu(-26, -1, 1.1, "#ff4a5e"); cogu(-18, -1.6, .7, "#ff8a2a"); cogu(-9.4, -1, .9, "#ff4a5e"); cogu(.4, -1.6, .7, "#ff8a2a"); cogu(7, -1, 1, "#ff4a5e");
      R.centopeia(k, objeto(0, 0, 0), [[14.2, 1.9, .6], [15.9, 1.7, .2], [17.5, 2, 0], [19.1, 2.6, -.2], [20.7, 2.6, -.3], [22.3, 2, -.3], [23.9, 1.8, -.3]], { r: .98, vira: -.1 }); cogu(26.6, -1.4, 1.5, "#ff8a2a"); R.aranha(k, objeto(-22, 0, .6), "#b04aff", .66);
    },
  },
  "mine-storm": {
    fundo(g) { [0, 280].forEach((x) => { g.save(); g.translate(x, 0); g.beginPath(); g.rect(0, 0, 280, A); g.clip(); espacoDeLinhas(g, 280, A, 14, 6, 11, .7); g.restore(); }); g.fillStyle = "#0a1a52"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) {
      piso(k, objeto, R.PISOS.vetor()); const mina = (x, y, z, tipo, r, luz, giro = 0) => R.minaDeLuz(k, objeto(x, y, z, { giro }), tipo, r, luz); mina(-26, 0, -1, 0, 1.3, "#ff8a3a"); mina(-17.6, 2.6, -2, 2, 1.1, "#ff6ad0"); mina(-9, 0, -1, 1, 1.3, "#4aa8ff"); mina(.6, 2.2, -2, 2, 1.2, "#3ad6c0");
      const q = objeto(15.4, 2.3, .2, { giro: .2 }); q.rotation.z = -1; R.naveDeLuz(k, q, .8); mina(20.4, 3, -1.6, 1, 1.25, "#4aa8ff", -.2); mina(24.8, 0, -.8, 0, 1.7, "#ff8a3a", -.3); mina(25.6, 3.9, -2.4, 2, 1, "#ff6ad0"); k.por(objeto(17.9, 3.7, 0, { traco: 0 }), O.esfera(.22, 12), P.brilho("#fff6c0", 1, .3), 0, 0, 0);
    },
  },
  "pinball-challenge": {
    fundo(g) { g.fillStyle = "#2a1c74"; g.fillRect(0, 0, L, A); [70, 210, 350, 490].forEach((x) => { g.save(); g.beginPath(); g.rect(x - 70, 0, 140, A); g.clip(); painelDeLuzes(g, 140, A, x, 82, .52); g.restore(); }); g.fillStyle = "#1c1250"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) {
      piso(k, objeto, R.PISOS.pinball()); R.pinoDeBater(k, objeto(-25.6, 0, -1.4), "#ff4a5e", .62); R.bolaDeAco(k, objeto(-17.6, .4, -1), .7); R.paredeDeTijolos(k, objeto(-9, 1.7, -2), ["#4a7aff", "#2fc46a"], 4, ["1,2"], { w: 1.9, h: .9, d: 1 }); R.pinoDeBater(k, objeto(2.6, 0, -1.6), "#ff9a3c", .62);
      R.paredeDeTijolos(k, objeto(20, 3.1, -2.8), ["#ff4a5e", "#4a7aff", "#2fc46a"], 7, ["2,2", "2,3", "1,3"], { w: 1.84, h: .94, d: 1 }); R.pinoDeBater(k, objeto(15.2, 0, -.6), "#ff4a5e", .6); R.pinoDeBater(k, objeto(25.4, 0, -.8), "#ff9a3c", .6); R.bolaDeAco(k, objeto(20, 2, -.6), .82);
    },
  },
  "tennis": {
    fundo(g) { g.fillStyle = "#1f6166"; g.fillRect(0, 0, L, A); espelhar(g, () => { [[60, 46, 44], [210, 50, 52]].forEach(([x, y, r]) => arcos(g, x, y, r, r / 5, ["#f2dfb4", "#e3a62e", "#d8652a", "#9a3a24"])); torcida(g, 280, 38, 66); g.fillStyle = "#f4efe0"; g.fillRect(0, 66, 280, 3); }); g.fillStyle = "#8f3a22"; g.fillRect(0, 69, L, 40); },
    montar(k, objeto) {
      piso(k, objeto, R.PISOS.tenis()); R.quadradoDeLuz(k, objeto(-26, 0, -1), 2.2); R.bolaQuadrada(k, objeto(-17.4, 2.6, -1), .9, [-1.1, -.5, 0]); R.redeDeTenis(k, objeto(-9.4, 0, -1.4), 9, 2.6); R.quadradoDeLuz(k, objeto(2, 0, -1), 2.2);
      R.redeDeTenis(k, objeto(18.6, 0, -2.6), 13, 3.6); R.quadradoDeLuz(k, objeto(14.2, 0, .2, { giro: .2 }), 2.4); R.bolaQuadrada(k, objeto(19.4, 4.3, -1), 1, [-1, -.5, 0]); const q = objeto(24.6, .1, .4, { giro: -.3, esc: .48 }); q.rotation.z = -.2; R.raqueteDeMadeira(k, q);
    },
  },
  "pong": {
    fundo(g) { g.fillStyle = "#f6e3b8"; g.fillRect(0, 0, L, A); espelhar(g, () => { [[40, 78, 62], [176, 92, 74]].forEach(([x, y, r]) => arcos(g, x, y, r, r / 6, SETENTA)); arcos(g, 110, 8, 24, 5, [...SETENTA].reverse()); arcos(g, 254, 14, 22, 4.6, [...SETENTA].reverse()); }); g.fillStyle = "#3a1a10"; g.fillRect(0, CHAO - 2, L, 30); },
    montar(k, objeto) {
      piso(k, objeto, R.PISOS.quadra()); R.raquete(k, objeto(-26.4, 0, -1), 3.6); R.bolaQuadrada(k, objeto(-16, .6, -1), .9, [-1.1, .5, 0]); R.raquete(k, objeto(-6.6, 0, -1), 3.6); R.bolaQuadrada(k, objeto(4.4, 1.2, -1), .9, [-1.1, -.34, 0]);
      R.digito(k, objeto(13.6, 0, -2), 3, .84); R.digito(k, objeto(17.2, 0, -2), 2, .84); R.tvDeTubo(k, objeto(23.4, 0, -2.6, { giro: -.16, esc: .5 }), (c, w, h) => partida(c, w, h, w / 26));
    },
  },
  "come-come": {
    fundo(g) { const d = g.createLinearGradient(0, 0, 0, CHAO); [[0, "#3a1f9a"], [.55, "#8a4fe0"], [1, "#ff9ad0"]].forEach(([p, c]) => d.addColorStop(p, c)); g.fillStyle = d; g.fillRect(0, 0, L, CHAO); estrelas(g, L, 44, 60, 5); labirintoDeFundo(g, L, CHAO); g.save(); g.translate(288, 0); labirintoDeFundo(g, L, CHAO); g.restore(); },
    montar(k, objeto) {
      piso(k, objeto, R.PISOS.labirinto()); R.paredeAcesa(k, objeto(-19, 0, -3.4), [[-9, 2], [-9, 0], [-1.5, 0]], "#8a5af0", { h: 1.5, t: .6 }); R.paredeAcesa(k, objeto(-4, 0, -3.4), [[-6, 0], [5, 0], [5, 2]], "#8a5af0", { h: 1.5, t: .6 }); [-24, -20.5, -17, -13.5, -10, -6.5, -3, .5, 4, 7.5].forEach((x, i) => R.pontinho(k, objeto(x, .7, -.6), i % 4 === 1, .66));
      R.comilao(k, objeto(14, 0, -1.6, { giro: -.5, esc: .66 })); R.polvinho(k, objeto(19.6, 0, -2, { giro: -.5, esc: .64 })); R.polvinho(k, objeto(24.4, 0, -2.2, { giro: -.5, esc: .58 }), "#4fd97a");
    },
  },
  "donkey-kong": {
    fundo(g) { [0, L / 2].forEach((x) => { g.save(); g.translate(x, 0); noiteNaObra(g, L / 2, CHAO, .62); g.restore(); }); },
    montar(k, objeto) {
      piso(k, objeto, R.PISOS.obra()); [-24.6, -10.4, 3.8].forEach((x, i) => R.barrilDaObra(k, objeto(x, 0, -1.4, { giro: i % 2 ? -.3 : .3, esc: .52 }), true)); [-17.4, -3.2].forEach((x) => R.marreta(k, objeto(x, 0, -1.4, { giro: x < -10 ? .3 : -.3, esc: .34 })));
      R.gorilaDaObra(k, objeto(19.2, 0, -2, { giro: .1, esc: .54 })); R.escada(k, objeto(13.4, 0, -2.6, { esc: .8 }), 7.6); R.gaiola(k, objeto(25.2, 0, -1, { esc: .84 })); R.barrilDaObra(k, objeto(14.4, 0, .6, { giro: .24, esc: .56 }), true);
    },
  },
  "astrosmash": {
    fundo(g) { ceuDeMeteoros(g, L / 2, CHAO, 1); g.save(); g.translate(L / 2, 0); ceuDeMeteoros(g, L / 2, CHAO, 1); g.restore(); },
    montar(k, objeto) {
      piso(k, objeto, R.PISOS.cratera()); const p = (c, x, y, r, s, z = -1.4) => R.pedraEspacial(k, objeto(x, y, z, { giro: s }), c, r, s); [["#6ab8ff", -25, 0, 1.2, 7], ["#ffd23f", -17.4, 0, .7, 3], ["#ff8ad0", -9.6, 0, 1, 4], ["#4fd35a", -1.4, 0, .74, 5], ["#ff6a3c", 6.4, 0, 1.1, 2]].forEach((a) => p(...a));
      R.canhaoEspacial(k, objeto(19.6, 0, -1.6, { esc: .6 })); p("#ff6a3c", 13.4, 1.7, 1.5, 2, -3); p("#4fd35a", 25.6, 2.5, 1.3, 5, -3); R.bombaGiratoria(k, objeto(26.3, 0, 1.4, { esc: .6 }), 1.1);
    },
  },
};
