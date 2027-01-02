// Neo Geo CDZ, de 1995: o Neo Geo de CD em uma caixa menor e mais redonda, com um leitor duas vezes mais rápido. Só saiu no Japão.
import { circulo, comFuros, curvas, redondo } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import cd, { disco, leitorDeCD, placaDeCD } from "./neogeocd.js";

const H = 1.98, C = .6, DZ = -.42, PX = 1.15, R = 2.16;
const corpo = (f = 0) => curvas([-2.8, f - 3.06], [-1.4, f - 3.5, 1.4, f - 3.5, 2.8, f - 3.06], [3.34 - f * .6, f - 2.88, 3.62 - f, f * .6 - 2.5, 3.62 - f, -1.9], [3.62 - f, 2.5], [3.62 - f, 3.06 - f * .6, 3.24 - f * .6, 3.4 - f, 2.7, 3.4 - f], [-2.7, 3.4 - f], [f * .6 - 3.24, 3.4 - f, f - 3.62, 3.06 - f * .6, f - 3.62, 2.5], [f - 3.62, -1.9], [f - 3.62, f * .6 - 2.5, f * .6 - 3.34, f - 2.88, -2.8, f - 3.06]);
/** Tampa redonda com uma língua na frente, por onde se levanta. */
const tampa = (f = 0) => { const r = R - f, a = .42, x = Math.sin(a) * r, y = -DZ - Math.cos(a) * r, s = curvas([-x, y], [-x * .94, -2.52 + f], [-x * .5, -2.64 + f, x * .5, -2.64 + f, x * .94, -2.52 + f], [x, y]); s.absarc(0, -DZ, r, a - Math.PI / 2, Math.PI * 1.5 - a, false); return s; };
const [demora, lente, som, chave, direcional, morto] = cd.defeitos;

export default {
  ...cd,
  montar(kit) {
    const k = modernas(kit), { camada, laje, repetir, caixa, tubo, plastico, liso, metal, borracha, gTubo, gCaixa } = k, m = plastico("#2b2c31", .44, .1), escuro = plastico("#17181b", .54, .08), vao = liso("#060607", .95), LETRA = "#dedcd4", y = H - C, sai = (q) => { q.castShadow = false; return q; }, pes = [[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.2], [2.5, 2.2]];
    const fundo = camada(0, -2.9, { nome: "Base" }); laje(fundo, comFuros(corpo(.07), ...[-1.5, -.9, -.3, .3, .9, 1.5].map((x) => redondo(.3, 2.6, .14, x, -.4))), .12, m, 0, 0, 0, null, .04, 3); laje(fundo, comFuros(corpo(.07), corpo(.2)), C - .1, m, 0, .08, 0, null, .02); repetir(fundo, gTubo(.28, .1), borracha("#0c0c0e"), pes.map(([x, z]) => [x, -.05, z]));
    // A blindagem foi posta depois do projeto pronto e tapa a entrada de ar que fica embaixo da placa
    const lata = camada(.16, -1, { nome: "Blindagem" }), al = metal("#c6cad0", .32); laje(lata, redondo(6, 5.3, .16, 0, -.3), .04, al, 0, 0, 0, "blindagem", .01); laje(lata, comFuros(redondo(6, 5.3, .16, 0, -.3), redondo(5.9, 5.2, .12, 0, -.3)), .14, al, 0, 0, 0, "blindagem", .005); [-1.9, -.7, .5, 1.7].forEach((x) => caixa(lata, .1, .03, 4.6, al, x, .04, -.3, "blindagem", .012)); k.parafusos(lata, [[-2.8, -2.75], [2.8, -2.75], [-2.8, 2.15], [2.8, 2.15]], .05);
    const nivel = camada(.36, .9, { nome: "Placa-mãe" }), p = placaDeCD(k, nivel, { w: 6.2, d: 5.7, z: -.28, semente: 95, portas: [[-PX, 3.4], [PX, 3.4]], verde: "#1d4f5a", claro: "#367d8c", fonte: false }); [-PX, PX].forEach((x) => caixa(nivel, 1.56, .3, .5, escuro, x, p.T, 2.5, null, .03)); leitorDeCD(k, camada(.96, 3, { nome: "Leitor de CD" }), DZ, { w: 4.1, d: 3.9 });
    const casca = camada(C, 6.3, { nome: "Carcaça" }); laje(casca, comFuros(corpo(), corpo(.13)), y - .24, m, 0, 0, 0, null, .012); laje(casca, comFuros(corpo(), tampa(-.05), circulo(.5, -2.72, 2.1), circulo(.5, 2.72, 2.1)), .3, m, 0, y - .3, 0, null, .14, 6); laje(casca, comFuros(tampa(-.02), circulo(1.86, 0, DZ)), .06, escuro, 0, y - .5, 0, null, .012);
    [-1, 1].forEach((l) => { sai(laje(casca, circulo(.5, l * 2.72, 2.1), .04, vao, 0, y - .28, 0, null, 0)); tubo(casca, .43, .24, plastico(l < 0 ? "#8a8d95" : "#3a3c43", .36, .05), l * 2.72, y - .2, 2.1, null, .43, .07); sai(k.letreiro(casca, l < 0 ? "POWER" : "OPEN", .13, LETRA, l * 2.72, y + .006, 1.42, { peso: 700, espaco: 1 })); repetir(casca, gCaixa(.7, .012, .08, .004), vao, Array.from({ length: 8 }, (_, i) => [l * 2.9, y - .003, -2.9 + i * .2])); });
    sai(k.letreiro(casca, "NEO GEO CDZ", .36, "#d8b45a", 0, y + .006, 2.98, { peso: 700, espaco: 3 })); tubo(casca, .06, .02, k.luz("#ff3a2a", 1.8), -1.72, y - .004, 2.98); disco(k, camada(C + y - .42, 7.5, { nome: "CD" }), DZ);
    const cima = camada(H - .22, 9.1, { nome: "Tampa do CD" }); laje(cima, tampa(), .32, m, 0, 0, 0, null, .12, 6); sai(laje(cima, comFuros(circulo(1.78, 0, DZ), circulo(1.7, 0, DZ)), .012, escuro, 0, .314, 0, null, 0)); tubo(cima, .46, .1, escuro, 0, -.07, DZ, null, .42, .03); sai(k.letreiro(cima, "SNK", .46, LETRA, 0, .326, DZ, { peso: 900, espaco: 4 })); sai(k.letreiro(cima, "COMPACT DISC", .12, LETRA, 0, .326, 2.22, { peso: 700, espaco: 2 }));
    k.fonteDeFora(camada(0, 0, { solta: true }), 9.6, -3.2, -.2, { w: 1.7, h: 1.3, d: 2.5, etiqueta: "#d9d6cc", linhas: ["NEO GEO CDZ", "ENTRADA 100V", "SAÍDA 5V E 10V"], peca: "fonte", acesa: null, cabo: [[-2.2, .68, -3.3], [-2.2, .4, -4.3], [-.6, .12, -5], [5, .12, -5.2], [9.2, .45, -4.5]], parede: [[10, .4, -4.5], [11.6, .12, -5.6], [13.6, .12, -6.6], [14.6, -.5, -7.6]] });
    return { saida: [-.2, .68, -3.2], porta: [-PX, .67, 3.42], piso: [7.2, 6.9], inteiro: true, largo: 11.6, alto: 5.4, abre: 12.2, centro: 1.1, sobe: 3.2 };
  },
  sobre: "A SNK tentou resolver a espera do Neo Geo CD: a caixa ficou menor, e o leitor, duas vezes mais rápido. Os jogos ainda demoram, só que menos. Ele nunca saiu do Japão.",
  ficha: [["Lançamento", "29 de dezembro de 1995, no Japão"], ["Preço", "39.800 ienes"], ...cd.ficha.slice(2, 4), ["Mudou", "É menor e lê o CD duas vezes mais rápido"]],
  dentro: ["De cima para baixo: a tampa, o CD, a carcaça, o leitor, a placa-mãe, a blindagem de metal e a base.", "A chapa de metal foi posta depois do projeto pronto, para segurar interferência. Ela acabou tapando a saída de ar."],
  defeitos: [
    { titulo: "Depois de umas duas horas, ele trava", nome: "Blindagem", falha: "Tapa a saída de ar", peca: "blindagem", tela: "parado", texto: "Esta chapa cobre os furos de ventilação embaixo da placa. Em dia quente, o calor não sai e o jogo para.", conserto: "Pés de borracha mais altos já ajudam, porque o ar passa por baixo. E nada de deixar o console em cima de um pano." },
    { titulo: "Liguei na tomada de casa e queimou", nome: "Fonte", falha: "É para 100 volts", peca: "fonte", tela: "apagado", texto: "Ele só foi vendido no Japão, e a fonte dele é para a tomada de lá, de 100 volts. Aqui, a tomada tem 127 ou 220.", conserto: "Use um transformador, ou troque por uma fonte nova, feita para ele, que aceita de 100 a 240 volts." },
    { ...lente, titulo: "Ele procura, procura e dá erro", texto: "Um leitor mais rápido também é mais exigente com a lente. Poeira ou risco no CD, e ele mostra o erro 0001." },
    { ...chave, titulo: "Fecho a tampa, e ele não percebe" },
    { ...som, titulo: "A música ficou baixa e com chiado", tela: "mudo" },
    { ...direcional, titulo: "O boneco pula sem eu mandar", texto: "O direcional redondo tem uma chavinha para cada lado. Se a de cima fica presa, o boneco pula sozinho." },
  ],
};
