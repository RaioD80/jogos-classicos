// Fundos das faixas dos consoles mais raros. Mesmo formato do faixas.js: o desenho se repete a cada 280 pixels.
import * as D from "./objetos-duastelas.js";
import * as Q from "./objetos-raros.js";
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
};
