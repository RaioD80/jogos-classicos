// Fundos das faixas dos consoles mais raros. Mesmo formato do faixas.js: o desenho se repete a cada 280 pixels.
import * as D from "./objetos-duastelas.js";
import * as Q from "./objetos-raros.js";
import * as C from "./objetos-cavernas.js";
import * as K from "./objetos-luta.js";
import * as M from "./objetos-missao.js";
import * as H from "./objetos-hotel.js";
import * as E from "./objetos-estrada.js";
import { esporte } from "../carros.js";
import { tatuTanque } from "../bichos.js";
import * as O from "./objetos.js";
import { A, CHAO, L, piso } from "./partes.js";

const duasVezes = (g, pintar) => [0, 280].forEach((x) => { g.save(); g.translate(x, 0); g.beginPath(); g.rect(0, 0, 280, A); g.clip(); pintar(); g.restore(); });

export const FAIXAS_RARAS = {
  "food-fight": {
    fundo(g) { duasVezes(g, () => Q.refeitorio(g, 280, CHAO + 2, .66)); g.fillStyle = "#58bcc6"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) {
      piso(k, objeto, Q.PISOS.refeitorio()); Q.sorvete(k, objeto(-25.6, 0, -1, { esc: .44 })); Q.tomate(k, objeto(-21, 0, .4), .7); Q.melancia(k, objeto(-16.4, 0, -.4, { giro: .2 }), .5); Q.torta(k, objeto(-9.6, 0, -.6, { esc: .6 })); Q.tomate(k, objeto(-2, 0, -.8), .6); Q.melancia(k, objeto(5.4, 0, -.6, { giro: -.3 }), .44);
      Q.cozinheiro(k, objeto(13.4, 0, -.4, { giro: .7, esc: .44 }), "#2f6fe0"); Q.menino(k, objeto(19.6, 0, .2, { giro: .8, esc: .5 })); Q.cozinheiro(k, objeto(25.8, 0, -.4, { giro: -.6, esc: .44 }));
    },
  },
  "california-games": {
    fundo(g) { duasVezes(g, () => Q.praiaDaCalifornia(g, 280, CHAO + 2, .5, .46)); g.fillStyle = "#f2c98a"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) {
      piso(k, objeto, Q.PISOS.praia()); Q.pranchaDeSurfe(k, objeto(-25.4, 0, -1.4, { giro: .2, esc: .46 })); Q.skate(k, objeto(-19.6, 0, .2, { giro: .2, esc: .5 })); Q.bolinhaDePano(k, objeto(-14.6, 0, .4, { giro: .4 }), .7); D.disco(k, objeto(-8.6, 0, 0, { esc: .56 })); Q.bolinhaDePano(k, objeto(-1.6, 0, -.4, { giro: 1 }), .56); Q.pranchaDeSurfe(k, objeto(6, 0, -1.6, { giro: -.2, esc: .4 }), { cores: ["#22b4d8", "#ffe04a", "#7a3fb0"] });
      const s = objeto(13.2, 1.1, -.2, { giro: .3, esc: .44 }); s.rotation.z = .22; Q.skate(k, s); Q.radical(k, objeto(13.06, 1.72, -.2, { giro: .3, esc: .44 })); Q.bmx(k, objeto(19.8, 0, .2, { giro: .3, esc: .66 })); Q.skate(k, objeto(25.8, 0, 0, { giro: -.2, esc: .46 }), { tabua: "#7a3fb0", roda: "#22b4d8" });
    },
  },
  "tempest-2000": {
    fundo(g) { duasVezes(g, () => Q.espacoDeLuz(g, 280, CHAO + 2, { e: .7, n: 70 })); g.fillStyle = "#25107a"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) {
      piso(k, objeto, Q.PISOS.teia()); const gira = (x, y, z, r, giro = 0) => { const q = objeto(x, y, z, { giro }); q.rotation.z = r; return q; }; Q.losango(k, objeto(-26, 1.3, -.6, {}), 1); Q.virador(k, gira(-20.6, 2.6, -1, .5), 1.2); Q.losango(k, objeto(-14.6, 1, .2, {}), .74, "#3ae86a"); Q.virador(k, gira(-8.4, 1.4, -.4, -.3), 1); Q.losango(k, objeto(-1, 2.8, -1.2, {}), .8); Q.virador(k, gira(6.2, 1.2, -.4, .4), .9, "#3ae86a");
      Q.teia(k, objeto(20, 3.1, -2.6, {}), Q.RODA(5.6, 2.9), { fundo: 4, r: .1 }); Q.garra(k, gira(14.5, 4.1, -1.6, 1.16), 1.05); Q.virador(k, gira(22.2, 3.9, -2, -.5), .9); Q.faiscas(k, objeto(19, 3.4, -1.8, { traco: 0 }), 12, 1.5); Q.losango(k, objeto(27.2, 1.1, .4, {}), .86);
    },
  },
  "girls-garden": {
    fundo(g) { duasVezes(g, () => Q.quintal(g, 280, CHAO + 2, .5, { casa: .79 })); g.fillStyle = "#58c85c"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) {
      piso(k, objeto, Q.PISOS.quintal()); [[-25.8, "#ff8ab0", 2.4], [-23.4, "#ffb04a", 1.8], [-14.6, "#c88af8", 2.2], [-8.8, "#ffffff", 1.8], [-3.2, "#ff8ab0", 2.3], [3, "#ffe26a", 1.8], [8.4, "#ff6a7a", 2.2]].forEach(([x, c, a]) => Q.margarida(k, objeto(x, 0, -.2), { h: a, c, r: .8 }));
      Q.poteDeMel(k, objeto(-19.2, 0, -.4, { esc: .56 })); Q.abelha(k, objeto(-11.6, 3.2, -.6, { giro: .2, esc: .5 })); Q.urso(k, objeto(13.2, 0, -.6, { giro: .5, esc: .48 }), { comMel: true, pelo: "#c98046" }); Q.papri(k, objeto(19.4, 0, .2, { giro: -.3, esc: .5 })); Q.urso(k, objeto(25.6, 0, -.6, { giro: -.5, esc: .5 }));
    },
  },
  "bonks-adventure": {
    fundo(g) { duasVezes(g, () => C.ilha(g, 280, CHAO + 2, .46, { vulcao: .64 })); g.fillStyle = "#62c23e"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) {
      piso(k, objeto, C.PISOS.selva()); [[-26.4, 5], [-4.4, 4.4], [9.4, 5]].forEach(([x, a]) => O.palmeira(k, objeto(x, 0, -1.2), a)); C.carne(k, objeto(-21.2, 0, 0, { esc: .44 })); [[-15.4, .2], [-.4, -.3], [6, .3]].forEach(([x, r]) => C.osso(k, objeto(x, 0, .2, { giro: r, esc: .6 })));
      C.filhote(k, objeto(-10.4, 0, 0, { giro: .5, esc: .62 })); C.cabecudo(k, objeto(15.2, 0, .2, { giro: .5, esc: .5 })); C.filhote(k, objeto(19.8, 0, .2, { giro: -.5, esc: .6 })); C.chefao(k, objeto(25.2, 0, -.9, { giro: -.5, esc: .41 }));
    },
  },
  "the-king-of-fighters-98": {
    fundo(g) { duasVezes(g, () => K.casario(g, 280, CHAO + 2, .5, { lua: .74, n: 6 })); g.fillStyle = "#7c6299"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) {
      piso(k, objeto, K.PISOS.ladeira()); [[-25.6, 1, .5], [-9.6, 3, .42], [7.4, 5, .5]].forEach(([x, s, t]) => K.fogo(k, objeto(x, 0, -.2), { t, n: 6, semente: s })); [[-19.4, 2, .48], [-1.6, 4, .44]].forEach(([x, s, t]) => K.gelo(k, objeto(x, 0, -.2), { t, n: 6, semente: s })); K.fogo(k, objeto(-14.4, 0, .4), { t: .3, n: 5, semente: 8 }); K.gelo(k, objeto(3, 0, .4), { t: .3, n: 5, semente: 9 });
      K.dende(k, objeto(13.2, 0, .2, { giro: .1, esc: .5 })); K.nadja(k, objeto(19.6, 0, .2, { giro: -.34, esc: .52 })); K.rocco(k, objeto(25.6, 0, -.6, { giro: -.3, esc: .47 }));
    },
  },
  "metal-slug-1st-mission": {
    fundo(g) { duasVezes(g, () => M.selva(g, 280, CHAO + 2, .46, { sol: .7, n: 5, pir: [[.16, 5], [.46, 6]] })); g.fillStyle = "#b06a38"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) { piso(k, objeto, M.PISOS.trilha()); M.sacos(k, objeto(-24.6, 0, -1, { giro: .2, esc: .62 }), 3); M.recruta(k, objeto(13.4, 0, -1, { giro: .36, esc: .5 })); tatuTanque(k, objeto(18.8, 0, -1, { giro: -.26, esc: .54 })); M.helicoptero(k, objeto(24, 1.9, -2, { giro: .3, esc: .36 })); },
  },
  "hotel-mario": {
    fundo(g) { duasVezes(g, () => H.corredor(g, 280, CHAO + 2, .5, { n: 4 })); g.fillStyle = "#c4223c"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) { piso(k, objeto, H.PISOS.tapete()); H.mala(k, objeto(-24, 0, -1, { giro: .34, esc: .48 })); H.lagarto(k, objeto(14.2, 0, -1, { giro: .2, esc: .46 })); H.porteiro(k, objeto(19.6, 0, -1, { giro: -.1, esc: .42 })); H.mala(k, objeto(24.8, 0, -1, { giro: -.3, esc: .44 })); },
  },
  "the-need-for-speed": {
    fundo(g) { duasVezes(g, () => E.costa(g, 280, CHAO + 2, .44, { sol: .3, n: 3 })); g.fillStyle = "#4a4c5c"; g.fillRect(0, CHAO - 3, L, 30); },
    montar(k, objeto) { piso(k, objeto, E.PISOS.estrada()); E.curva(k, objeto(-24, 0, -1.4, { giro: .2, esc: .62 }), 6.4, -1); esporte(k, objeto(14.6, 0, -.6, { giro: Math.PI + .42, esc: .8 }), { farois: 1.2 }); E.policia(k, objeto(23, 0, -1, { giro: Math.PI + .36, esc: .72 })); },
  },
};
