import { pintura, mobilia, cidade, cartaz } from "../moveis.js";
import * as CONTROLES from "../controles.js";

// Quarto em 2004, pôr do sol: TV prateada de tela plana, DVDs, celular e fone.
export default function quartoDoisMil(kit, tela) {
  const k = mobilia(kit), c = k.camada(0, 0), { plastico, liso, metal, luz } = k;
  k.parede(c, pintura("#a79cc9", 17));
  k.mesa(c, pintura("#d4d6df", 19), { baixo: "#8f93a3", rough: .28, puxador: "#e4e7ea" });
  k.janela(c, 17, 13.4, -9.4, 9.4, -22.8, cidade({ ceu: ["#5a4aa8", "#b06bc0", "#ff8f9c", "#ffc58a", "#ffe6b4"], predios: ["#8a5a9c", "#4a3a78"], janelas: "#ffe39a", estrelas: 6 }), { cor: "#f0edf5", forca: 1.05 });
  k.quadro(c, 7, 9.2, cartaz("#ff5f6d", (g, w) => { g.fillStyle = "#ffd98a"; g.beginPath(); g.arc(w / 2, 210, 120, 0, 7); g.fill(); g.fillStyle = "#1d1430"; g.fillRect(0, 300, w, 140); g.fillStyle = "#3b2a5c"; g.beginPath(); g.moveTo(w * .42, 300); g.lineTo(w * .58, 300); g.lineTo(w, 440); g.lineTo(0, 440); g.fill(); g.fillStyle = "#ffe39a"; [310, 338, 380].forEach((y, i) => g.fillRect(w / 2 - 3 - i * 2, y, 6 + i * 4, 14 + i * 8)); g.fillStyle = "#b3202c"; g.beginPath(); g.roundRect(120, 340, 180, 56, 18); g.fill(); g.beginPath(); g.moveTo(152, 344); g.lineTo(176, 300); g.lineTo(246, 300); g.lineTo(270, 344); g.fill(); g.fillStyle = "#ffe6b4"; g.fillRect(130, 356, 30, 14); g.fillRect(260, 356, 30, 14); }, "FIM DE TARDE", "#ffffff"), 14.6, 17.8, -22.7, { giro: -.03 });
  // TV plana com caixas de som dos lados
  const prata = metal("#c3c7d0", .42), t = k.televisor(c, tela, { x: 3.2, z: -8.4, giro: -.09, w: 23, h: 14.4, d: 12.6, tela: [14, 10.5, 0, 8.3], corpo: plastico("#b9bcc7", .34, .04), aro: plastico("#4a4c57", .35), canto: .7, abaulado: .12 });
  [-9.4, 9.4].forEach((x) => { k.caixa(t, 3.2, 10.4, .16, plastico("#7d808d", .5), x, 3, .02, null, .5); k.repetir(t, k.gCaixa(2.7, .1, .06, .02), plastico("#5d606c", .5), Array.from({ length: 21 }, (_, i) => [x, 3.8 + i * .42, .18])); });
  k.letreiro(t, "TELA PLANA 29", .42, "#4a4c57", 2.6, 1.5, .02, { de: "frente", espaco: 4 }); k.caixa(t, 13.6, .1, .06, prata, 0, 2.5, 0, null, .02); k.caixa(t, .3, .3, .1, luz("#46b4ff", 1.2), 6.4, 1.36, .02, null, .06);
  const av = k.plugues(t, -10.2, 1.7, .02, ["#e8b71e", "#e9e6df", "#c22a22"], -1);
  // Objetos
  k.dvds(c, 11.6, -4.4, -.3, [["#1f49b8", "CORRIDA NOTURNA"], ["#c23a2a", "GOL DE OURO"], ["#2a8a5a", "ILHA PERDIDA"], ["#6b3fb0", "CASTELO"], ["#e08a1c", "RITMO", -.1]]); k.pinoCds(c, -12, -8.8);
  k.celular(c, -10.2, 2.2, .45);
  const fio = k.controle(c, CONTROLES.ps, 7.6, 7.2, -.22, .82, [.5, 1.8], { cor: "#26262c", escuro: "#3a3a42", alavancas: true });
  return {
    fundo: "#3d3466", ceu: ["#ffc9d9", "#8f8ab5", .95], sol: { cor: "#ffc79a", forca: 2.7, de: [-12, 15, 5], suave: 3.5 },
    pontos: [["#ff9d8f", 210, -13, 15, -12, 40], ["#a9c4ff", 170, 15, 16, 7, 46]],
    reflexo: { parede: "#a99fd0", mesa: "#d4d6df", teto: "#fff0ea", lado: "#ffb9a0", outro: "#cddcff", forca: .42 },
    vista: { x: .8, y: 7, z: -4, alto: 27.5, largo: 28, elev: .27, nitido: 15 },
    tv: { frente: [2.4, 9, -10.8], brilho: 150 },
    cabo: { cor: "#1c1a20", caminho: [[-7.6, .19, -2.6], [-9.2, .19, -1], [-10, .19, -3.4], ...av] },
    controle: { cor: "#1c1c20", plugue: "#26252a", raio: .13, caminho: [[5.6, .16, 4.6], ...fio] },
  };
}
