// Neo Geo Pocket Color no azul camuflado, uma das seis cores do lançamento.
import original, { criar } from "./ngpc.js";
import { sorteio, textura } from "../pecas.js";
import { RepeatWrapping } from "../lib/three.js";

/** Manchas de farda em quatro azuis. O desenho se repete sem emenda. */
const camuflagem = (k) => {
  const t = textura(768, 768, (g, w) => { const r = sorteio(27); g.fillStyle = "#5f86cc"; g.fillRect(0, 0, w, w); ["#1d3f9c", "#a6c4f0", "#131f52"].forEach((cor, n) => { for (let i = 0; i < [11, 9, 8][n]; i++) { const x = r() * w, y = r() * w, a = r() * 3, bolas = Array.from({ length: 6 }, (_, j) => [Math.cos(a) * (j - 2.5) * 34 + (r() - .5) * 46, Math.sin(a) * (j - 2.5) * 34 + (r() - .5) * 46, 26 + r() * 26]); g.fillStyle = cor; [0, w, -w].forEach((p) => [0, w, -w].forEach((q) => bolas.forEach(([b, c, e]) => { g.beginPath(); g.ellipse(x + p + b, y + q + c, e * 1.25, e * .8, a, 0, 7); g.fill(); }))); } }); });
  t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(.24, .24); return k.estampa(t, .72);
};

export default {
  ...original,
  montar: criar({ medidas: [5.91, 3.64, 1.39], corpo: camuflagem, letra: "#f2f6ff", etiqueta: ["NEO GEO POCKET COLOR", "DC 3V", "2 PILHAS AA"] }),
  sobre: "O azul camuflado foi uma das seis cores do lançamento, em 1999. Por dentro é o mesmo Neo Geo Pocket Color, com a mesma tela e as mesmas 40 horas de pilha.",
  ficha: [["Lançamento", "1999"], ...original.ficha.slice(2), ["Mudou", "Só a pintura, com manchas de farda em azul"]],
};
