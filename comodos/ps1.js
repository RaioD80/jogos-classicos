import { tabuas, pintura, impressao, mobilia } from "../moveis.js";
import * as CONTROLES from "../controles.js";

const quadroCasa = () => impressao(640, 460, (g, w, h) => {
  const c = g.createLinearGradient(0, 0, 0, h); c.addColorStop(0, "#5f8fb0"); c.addColorStop(.6, "#e8d6a8"); g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = "#4f7d5a"; g.beginPath(); g.moveTo(0, 260); g.quadraticCurveTo(200, 150, 420, 260); g.quadraticCurveTo(540, 200, w, 250); g.lineTo(w, h); g.lineTo(0, h); g.fill(); g.fillStyle = "#7da35a"; g.beginPath(); g.moveTo(0, 330); g.quadraticCurveTo(300, 260, w, 340); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  g.fillStyle = "#f2e6cc"; g.fillRect(380, 250, 120, 80); g.fillStyle = "#a8452a"; g.beginPath(); g.moveTo(364, 252); g.lineTo(440, 200); g.lineTo(516, 252); g.fill(); g.fillStyle = "#5a3a24"; g.fillRect(428, 284, 26, 46); g.fillStyle = "#4a86a8"; g.beginPath(); g.moveTo(230, h); g.bezierCurveTo(260, 380, 160, 350, 250, 310); g.lineTo(276, 312); g.bezierCurveTo(210, 352, 330, 384, 330, h); g.fill();
});

// Sala de madrugada em 1997: só a TV e um abajur acesos, videocassete e fitas da locadora.
export default function salaDeMadrugada(kit, tela) {
  const k = mobilia(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k;
  k.parede(c, pintura("#2f5a50", 11));
  k.mesa(c, tabuas({ cores: ["#5a2a1c", "#522518", "#633021", "#57281a"], escuro: "#210a05", claro: "#9a5236", semente: 15, n: 4 }), { baixo: "#3a180f", rough: .3 });
  k.quadro(c, 11, 7.9, quadroCasa(), -12.4, 17.4, -22.7, { moldura: metal("#a8803a", .4) });
  // TV em cima do videocassete
  k.videocassete(c, 2.4, 0, -6.6, 18, -.06);
  const grafite = plastico("#4b4b53", .45), t = k.televisor(c, tela, { x: 2.5, y: 2.92, z: -8, giro: -.06, w: 19.4, h: 15.4, d: 13, tela: [14.6, 11, 0, 9.1], corpo: grafite, aro: plastico("#2a2a30", .45), canto: .9 });
  [-7.2, 7.2].forEach((x) => k.grade(t, 15, x - 1.7, 1.2, .02, { h: 1.5 })); k.letreiro(t, "STEREO 29", .46, "#cfd2da", 0, 2.65, .02, { de: "frente", espaco: 6 }); k.caixa(t, 5.6, 1.4, .1, plastico("#3b3b42", .5), 1.6, .8, .02, null, .1); k.repetir(t, k.gCaixa(.62, .34, .2, .07), plastico("#6a6a74", .4), [2, 2.9, 3.8].map((x) => [x, 1.3, .08])); k.caixa(t, .26, .26, .1, luz("#46e05a", 1), .8, 1.35, .1, null, .06);
  const av = k.plugues(t, -5, 1.6, .02, ["#e8b71e", "#e9e6df", "#c22a22"], -1);
  // Objetos
  k.torreCds(c, -11.6, -8.6, .35, [["#d8302a", "ROCK"], ["#2f7de0"], ["#e8e4da"], ["#1f9a4a", "MPB"], ["#f7c51e"], ["#1d1d22", "TRILHAS"], ["#c23a90"], ["#e8e4da", ""], ["#f07a1c", "AO VIVO"], ["#2aa39a"], ["#5a3f9c"], ["#d8302a"], ["#e8e4da"]]);
  const altura = k.vhs(c, 12.6, -4.6, -.3, [["AVENTURA NA SELVA", "#d8302a"], ["FESTA 1996", "#2f7de0", .07], ["O ROBÔ PERDIDO", "#1f9a4a", -.05]]); k.caneca(c, -8.8, -.2, .6, "#d9d2c2");
  k.abajur(c, 14.4, -14.6, { base: "#23403a", pano: "#ffb45e", forca: 1.25, t: 1.12 });
  k.remoto(c, -8.8, 5, .5);
  const fio = k.controle(c, CONTROLES.ps, 7.4, 7.2, -.22, .82, [.5, 1.8]);
  return {
    fundo: "#0f1f1c", ceu: ["#7fb5c9", "#4a2418", .5], sol: { cor: "#ffd2a0", forca: 2.1, de: [12, 15, 7], suave: 5 },
    pontos: [["#ffa14a", 640, 13.6, 9.6, -11.6, 34], ["#7fc4ff", 130, -14, 14, 6, 44]],
    reflexo: { parede: "#3c6e62", mesa: "#5a2a1c", teto: "#d9ecff", lado: "#9fd0ff", outro: "#ffc27a", forca: .32 },
    vista: { x: .4, y: 7.8, z: -4, alto: 28.5, largo: 28, elev: .26, nitido: 15 },
    tv: { frente: [2.2, 12, -10.4], brilho: 190 },
    cabo: { cor: "#1c1a20", caminho: [[-7, .19, -2.8], [-7.2, .3, -4], [-5.6, 2.2, -5], av[1]] },
    controle: { cor: "#8d8c92", plugue: "#8d8c92", raio: .13, caminho: [[5.4, .16, 4.6], ...fio] },
  };
}
