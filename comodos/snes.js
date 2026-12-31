import { tabuas, pintura, mobilia, cidade, cartazRobo } from "../moveis.js";
import * as CONTROLES from "../controles.js";

// Escrivaninha de quarto, fim de tarde: abajur aceso e a cidade na janela.
export default function quartoNoite(kit, tela) {
  const k = mobilia(kit), c = k.camada(0, 0), { plastico, liso, luz } = k;
  k.parede(c, pintura("#3d3687"));
  k.mesa(c, tabuas({ cores: ["#8a4a2c", "#7c4026", "#935232", "#814429"], escuro: "#3b170b", claro: "#c98150", semente: 8 }), { baixo: "#4a2338" });
  const vista = cidade({ ceu: ["#1a1466", "#4a2a9c", "#a83fae", "#f2659a", "#ffa07a"], predios: ["#5a2a80", "#1c1550"], janelas: "#ffc95c", estrelas: 40 });
  k.janela(c, 14, 13, -9.5, 9, -22.8, vista, { cor: "#5a3f86", forca: .95 });
  k.quadro(c, 6.4, 8.2, cartazRobo("#a07cc4", "#38246e", "#c39be0"), 17.5, 16.5, -22.8, { giro: .03 });
  // TV
  const lilas = plastico("#8f8399", .5), t = k.televisor(c, tela, { x: 3.4, z: -8.2, giro: -.1, w: 18, h: 15.4, d: 13, tela: [13.4, 10.1, -1, 9], corpo: lilas, aro: plastico("#5d5268", .5) });
  k.grade(t, 14, -7.6, 1.1, .02, { h: 1.3 }); k.caixa(t, 3.6, 1.4, .12, plastico("#6d6179", .5), 5.6, 1.05, .02, null, .06); k.caixa(t, 1.2, .62, .22, luz("#ff3b26", .75), 6.5, 1.42, .1, null, .06);
  k.repetir(t, k.gCaixa(.5, .5, .2, .06), plastico("#5d5268", .5), [6.9, 7.7].flatMap((x) => [5, 6.4, 7.8, 9.2].map((y) => [x, y, .02]))); k.letreiro(t, "COLOR 20", .42, "#e9e2f2", -1, 3.2, .015, { de: "frente", espaco: 6 });
  const av = k.plugues(t, 1.6, 1.9, .02, ["#e8b71e", "#e9e6df", "#c22a22"]); k.letreiro(t, "VIDEO  AUDIO", .22, "#e9e2f2", 2.25, 2.35, .015, { de: "frente", espaco: 2 });
  // Objetos
  k.luminaria(c, -11.6, -10, { cor: "#6b4a96", giro: -.3 });
  k.lapis(c, -7.6, -12, "#7a4636", ["#e8504a", "#f2b63c", "#46b07c", "#d76bc0", "#4f8bff"]);
  k.livros(c, 15.6, -5.6, -.3, [["#3a4aa8", 7.6, 1.5, "ATLAS DO MUNDO"], ["#c23a60", 7, 1.3, "CONTOS", .06], ["#1f8a86", 7.4, 1.4, "CIÊNCIAS", -.05], ["#6b3fb0", 6.8, 1.2, "REVISTAS", .08]]);
  k.relogio(c, -11.4, -2.6, .5, "18:47");
  k.caixa(c, 16, .7, 4.4, plastico("#7a3a40", .5), 18, 24, -20.6, null, .1);
  k.folhagem(c, [[11, 26.4, -18.6, 3.4, 9], [12.6, 26.2, -18.4, 5.6, 14], [14.4, 26.6, -18.6, 3, 9], [16.4, 26.4, -18.4, 8.6, 20], [18.4, 26.6, -18.6, 4, 10], [20.4, 26.4, -18.4, 7, 16]], ["#4f9a3e", "#7dbb4a", "#3a7d3a", "#a6d25e"], { tam: 1.5 });
  // Controle
  const fio = k.controle(c, CONTROLES.snes, 7.4, 8.2, -.22, .86, [.5, 2]);
  return {
    fundo: "#17123f", ceu: ["#8d7cff", "#6a3550", .75], sol: { cor: "#ffc48a", forca: 2.3, de: [-9, 17, 5], suave: 4 },
    pontos: [["#ffb056", 420, -7.4, 9.6, -8, 30], ["#8f6bff", 240, 16, 18, 6, 50]],
    reflexo: { parede: "#6f63b8", mesa: "#8a4a2c", teto: "#ffe2bd", lado: "#ffc98a", outro: "#a78bff", forca: .3 },
    vista: { x: .6, y: 6.9, z: -4, alto: 27, largo: 27, elev: .27, nitido: 15 },
    tv: { frente: [2.6, 9, -10.4], brilho: 260 },
    cabo: { cor: "#1c1a20", caminho: [[7.4, .19, -3.4], [9.6, .19, -1.4], [10.4, .19, -3.6], ...av] },
    controle: { cor: "#8a8790", plugue: "#8a8790", raio: .13, caminho: [[5.2, .16, 5.2], ...fio] },
  };
}
