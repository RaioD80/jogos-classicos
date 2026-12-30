import { tabuas, impressao, escrever, mobilia, cartazRobo, listras } from "../moveis.js";
import * as CONTROLES from "../controles.js";

// Sábado na casa do amigo em 1998: TV grande, pipoca, refrigerante e controle para todo mundo.
export default function salaDoAmigo(kit, tela) {
  const k = mobilia(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k;
  k.parede(c, listras(["#f7dfa0", "#fbeac0"]), { u: 5.2 }); k.caixa(c, 150, .7, .5, plastico("#ffffff", .4), 0, 7.6, -22.8, null, .1); const lambri = k.bloco(c, 150, 8, .3, plastico("#fff6e2", .5), 0, 0, -22.9); lambri.castShadow = false;
  k.mesa(c, tabuas({ cores: ["#d9a566", "#cf9857", "#e2b176", "#d49f5f"], escuro: "#86501e", claro: "#f8dcae", semente: 21, n: 4 }), { baixo: "#b9793c" });
  k.quadro(c, 7.4, 9.6, cartazRobo("#2f7de0", "#ffd23f", "#1c2f6b"), -13, 17.6, -22.7, { giro: .04 });
  // TV
  const prata = plastico("#a9abb3", .4), t = k.televisor(c, tela, { x: 1.6, z: -8.6, giro: -.04, w: 21.6, h: 16.6, d: 13.4, tela: [15, 11.3, 0, 9.6], corpo: prata, aro: plastico("#3a3b42", .4), canto: 1.3, quina: .45 });
  [-9.2, 9.2].forEach((x) => { k.caixa(t, 1.9, 11.6, .1, plastico("#8b8d96", .5), x, 3.8, .02, null, .3); k.grade(t, 30, 4.5, 4.4, .12, { passo: .35, w: 1.3, h: .14, emLinha: false, x0: x }); });
  k.caixa(t, 14, 1.7, .1, plastico("#8b8d96", .5), 0, 1, .02, null, .3); k.letreiro(t, "CINEMA EM CASA", .46, "#3a3b42", 3.4, 1.85, .13, { de: "frente", espaco: 3 }); k.caixa(t, .3, .3, .1, luz("#46e05a", 1), 6.4, 1.7, .1, null, .06);
  const av = k.plugues(t, -5.6, 1.9, .12, ["#e8b71e", "#e9e6df", "#c22a22"], -1);
  // Lanche e os outros controles
  k.pipoca(c, 11.6, -6.6); k.garrafa(c, -12.2, -9.4, impressao(512, 160, (g, w, h) => { g.fillStyle = "#ffd23f"; g.fillRect(0, 0, w, h); g.fillStyle = "#e0342a"; g.fillRect(0, 0, w, 22); g.fillRect(0, h - 22, w, 22); [w * .2, w * .7].forEach((x) => escrever(g, "GUARANÁ", x, h / 2 + 4, w * .42, 84, "#1f6b2e")); })); k.copo(c, -8.8, -7.6, "#a9560f"); k.copo(c, 12.6, -.6, "#a9560f", "#2f7de0");
  [[-11.6, 1.4, .55, "#d8a21c", "#a87a10"], [12.4, 6.4, -.7, "#2f63c9", "#1f438f"]].forEach(([x, z, giro, cor, escuro]) => { const g = k.grupo(c, x, 0, z, giro); CONTROLES.n64(k, g, { cor, escuro }); k.cabo(g, [[0, .5, -2], [.3, .5, -2.9], [1.6, .16, -3.6], [2.8, .16, -2.8], [1.4, .16, -2.4], [-1.4, .16, -3.4], [-3.4, .16, -3.2], [-4.6, .16, -4.4]], .12, plastico("#3a3b42", .5)); });
  return {
    fundo: "#b98f4a", ceu: ["#fff6e4", "#d9a566", 1.1], sol: { cor: "#fff2d6", forca: 2.7, de: [-9, 19, 9], suave: 3 },
    pontos: [["#ffd9a0", 190, 13, 17, 2, 44]],
    reflexo: { parede: "#f3dfae", mesa: "#d9a566", teto: "#ffffff", lado: "#fff2d8", outro: "#e6f0ff", forca: .4 },
    vista: { x: .2, y: 7.4, z: -3.6, alto: 28.5, largo: 28, elev: .3, nitido: 15 },
    tv: { frente: [1.4, 10, -11], brilho: 110 },
    cabo: { cor: "#26252a", caminho: [[-6.8, .19, -3.4], [-8.6, .19, -1.4], [-9.6, .19, -3.4], ...av] },
  };
}
