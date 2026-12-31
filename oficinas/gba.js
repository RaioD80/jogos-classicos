// Game Boy Advance, por dentro e por fora.
import { redondo, circulo, comFuros, curvas, rotulo } from "../pecas.js";
import { portateis, etiquetaTecnica, apoiado, suave } from "../pecas-portateis.js";
import { cruz } from "../controles.js";
import "../cenas/aria.js";
import comodo from "../comodos/escola.js";

const LARG = 6.59, PROF = 3.73, ALTO = 1.12, F = PROF / 2, W = LARG / 2; // 14,5 x 8,2 x 2,45 cm
const SZ = -.12, CX = -2.47, CZ = -.26; // meio da tela e do direcional
// A frente, com o recorte dos cantos de cima, onde ficam os botões L e R. f: quanto encolhe.
const contorno = (f = 0) => { const w = W - f, h = F - f; return curvas([-1.66, h], [-.6, h + .02, .6, h + .02, 1.66, h], [1.69, h - .12, 1.72, h - .3, 1.86, h - .4], [2.3, h - .62, 2.62, h - .56, w - .3, h - .98], [w - .2, h - 1.08, w - .1, h - 1.06, w, h - 1.12], [w + .03, .2, w + .02, -.4, w - .04, -h + 1.05], [w - .1, -h + .5, w - .5, -h + .42, w - 1.05, -h + .28], [1.7, -h + .08, 1.3, -h, .9, -h], [.3, -h - .02, -.3, -h - .02, -.9, -h], [-1.3, -h, -1.7, -h + .08, -w + 1.05, -h + .28], [-w + .5, -h + .42, -w + .1, -h + .5, -w + .04, -h + 1.05], [-w - .02, -.4, -w - .03, .2, -w, h - 1.12], [-w + .1, h - 1.06, -w + .2, h - 1.08, -w + .3, h - .98], [-2.62, h - .56, -2.3, h - .62, -1.86, h - .4], [-1.72, h - .3, -1.69, h - .12, -1.66, h]); };
// O botão do canto. l: -1 no L e 1 no R.
const gatilho = (l) => curvas([l * 1.74, F - .03], [l * 2.2, F - .06, l * 2.4, F - .2, l * 2.75, F - .26], [l * 3.12, F - .34, l * (W - .02), F - .6, l * (W - .02), F - 1.08], [l * (W - .12), F - 1.02, l * (W - .2), F - 1.04, l * (W - .28), F - .92], [l * 2.64, F - .5, l * 2.3, F - .56, l * 1.92, F - .35], [l * 1.78, F - .28, l * 1.75, F - .14, l * 1.74, F - .03]);
const lente = (f = 0) => curvas([-1.5 + f, 1.4 - f], [-.6, 1.43 - f, .6, 1.43 - f, 1.5 - f, 1.4 - f], [1.72 - f, 1.4 - f, 1.8 - f, 1.24, 1.8 - f, 1.02], [1.84 - f, .3, 1.84 - f, -.4, 1.72 - f, -1], [1.66 - f, -1.28 + f, 1.4, -1.38 + f, 1.1, -1.43 + f], [.4, -1.52 + f, -.4, -1.52 + f, -1.1, -1.43 + f], [-1.4, -1.38 + f, -1.66 + f, -1.28 + f, -1.72 + f, -1], [-1.84 + f, -.4, -1.84 + f, .3, -1.8 + f, 1.02], [-1.8 + f, 1.24, -1.72 + f, 1.4 - f, -1.5 + f, 1.4 - f]);

function montar(kit, _, telaPropria) {
  const k = portateis(kit), { camada, repetir, caixa, tubo, laje, letreiro, placa, parafusos, plastico, liso, metal, luz, gCaixa, gTubo, plano, visor, deitar, grupo, pilha, contato, falante, trilhas, borrachas } = k;
  const roxo = plastico("#4b3c98", .36, .05), claro = plastico("#bdb7dc", .34, .03), fosco = plastico("#17171a", .7), vao = liso("#050506", .95), Q = "frente", janela = redondo(2.84, 1.92, .06, 0, SZ), dela = (m) => { m.userData.peca = Q; return m; };
  const { pose, pisoEmPe } = apoiado(kit, LARG, PROF, ALTO, { para: [.6, -1] }), r = .32, c = 2.24, PZ = [F - .32 - r, F - .38 - r * 3], vaga = redondo(c + .56, r * 4 + .3, .12, 0, (PZ[0] + PZ[1]) / 2);

  const pilhas = camada(0, -3.6, { nome: "Pilhas e tampa" }); laje(pilhas, vaga, .08, roxo, 0, 0, 0, null, .02); PZ.forEach((z, i) => pilha(pilhas, 0, r + .1, z, r, c, { emZ: false, lado: i ? 1 : -1 }));
  const tras = camada(.02, -2, { nome: "Tampa traseira" }); laje(tras, comFuros(contorno(0), vaga), .09, roxo, 0, 0, 0, null, .04, 3); laje(tras, comFuros(contorno(0), contorno(.12)), ALTO * .46, roxo, 0, .04, 0, null, .03, 3); caixa(tras, c + .8, r * 1.5, .08, roxo, 0, .06, PZ[1] - r - .12, null, .01);
  PZ.forEach((z) => { contato(tras, -c / 2 - .19, r + .06, z, r, { emZ: false, lado: 1, peca: "contatos" }); contato(tras, c / 2 + .19, r + .06, z, r, { emZ: false, lado: -1 }); }); plano(tras, 1.7, .66, etiquetaTecnica(500, 200, ["AGB-001", "DC 3V  0,6W"], { fundo: "#2a2a30", tinta: "#d9d8df", barras: false }), 0, .096, -.92); parafusos(tras, [[-2.7, -.6], [2.7, -.6], [-2.6, 1], [2.6, 1]], .1);

  // A placa, com os contatos dos botões, as chavinhas do L e do R e, embaixo, a chave de ligar, o fone e o volume
  const nivel = camada(ALTO * .3, -.2, { nome: "Placa-mãe" }), p = placa(nivel, 5.5, 2.6, 0, .16, { semente: 83, verde: "#1f6b46", claro: "#2e8a5c" }), X = "encaixe", V = "chave", G = "gatilhos";
  p.chip("PROCESSADOR", "CPU AGB", 1.06, 1.06, .1, -.06, null, 4); p.chip("RAM", "256 KB", .92, .5, -1.05, .08); p.chip("SOM", "", .46, .36, 1.12, .14); caixa(nivel, 2.7, .24, .36, plastico("#26272c", .55), 0, .07, -.98, X, .04); caixa(nivel, 2.4, .1, .08, vao, 0, .16, -1.15, X, .02); repetir(nivel, gCaixa(.034, .03, .2, .006), metal("#e0b14a", .26), Array.from({ length: 32 }, (_, i) => [(i - 15.5) * .073, .2, -1.23]), X); p.usar(0, -1.04, 2.9, .7);
  trilhas(nivel, [[CX, CZ - .26, .13], [CX, CZ + .26, .13], [CX - .26, CZ, .13], [CX + .26, CZ, .13], [-2.02, .62, .1], [-2.02, .98, .1], [2.74, -.36, .17], [2.1, -.14, .17]].map(([x, z, q]) => [x, z, Math.min(q, 2.84 - Math.abs(x) + .02)])); p.usar(CX, CZ, 1, 1); p.usar(-2.02, .8, .4, .8); p.usar(2.4, -.25, 1.1, .7);
  [-1, 1].forEach((l) => { const g = grupo(nivel, l * 2.42, 0, -1.02, -l * .3); caixa(g, .56, .24, .34, metal("#c3c7cd", .3), 0, .07, 0, l > 0 ? G : null, .03); caixa(g, .22, .16, .16, fosco, 0, .11, -.22, l > 0 ? G : null, .03); p.usar(l * 2.42, -1.02, .8, .6); });
  caixa(nivel, .72, .22, .32, metal("#c3c7cd", .3), -1.2, .07, 1.26, V, .03); caixa(nivel, .26, .16, .22, fosco, -1.3, .11, 1.5, V, .03); p.usar(-1.2, 1.26, .9, .6); caixa(nivel, .52, .3, .5, fosco, .35, .07, 1.2, null, .04); deitar(tubo(nivel, .12, .05, metal("#c9ccd2", .2), .35, .22, 1.44)); p.usar(.35, 1.2, .7, .6); tubo(nivel, .3, .12, plastico("#33323a", .5), 1.3, .08, 1.3, "volume", .3, .02); repetir(nivel, gCaixa(.02, .1, .03, .004), fosco, Array.from({ length: 20 }, (_, i) => { const a = i / 20 * 6.283; return [1.3 + Math.cos(a) * .3, .09, 1.3 + Math.sin(a) * .3, -a]; }), "volume"); p.usar(1.3, 1.3, .7, .7);
  [[-1.5, -.42, .11, .22], [-.66, -.5, .11, .22], [1.5, -.5, .12, .24], [-.5, .74, .12, .24], [.86, .68, .1, .2]].forEach((q) => p.capacitor(...q)); falante(nivel, 2.24, .07, .74, .42, "falante"); p.usar(2.24, .74, 1, 1); p.espalhar(26);

  // Tela sem luz própria, com a fita larga embaixo
  const tela = camada(ALTO * .67, 1.2, { nome: "Tela" }), T = "tela"; caixa(tela, 3.12, .09, 2.24, metal("#c5cad1", .34), 0, 0, SZ, null, .03); caixa(tela, 2.98, .05, 2.08, liso("#23262b", .12), 0, .08, SZ, T, .01); visor(tela, 2.78, 1.853, telaPropria(), 0, .136, SZ, T); caixa(tela, 1.5, .03, .4, plastico("#c08a3e", .42), .3, .04, SZ + 1.24, null, .008); caixa(tela, 1.6, .06, .12, fosco, .3, .04, SZ + 1.46, null, .02);
  const bor = camada(ALTO * .7, 2.4, { nome: "Borrachas e botões L e R" }); borrachas(bor, redondo(1, 1, .26, CX, CZ), [[CX, CZ - .26, .15], [CX, CZ + .26, .15], [CX - .26, CZ, .15], [CX + .26, CZ, .15]]); borrachas(grupo(bor, 2.42, 0, -.25, .33), redondo(1.22, .56, .26), [[-.34, 0, .19], [.34, 0, .19]]); borrachas(bor, redondo(.4, .76, .18, -2.02, .8), [[-2.02, .62, .1], [-2.02, .98, .1]]);
  [-1, 1].forEach((l) => laje(bor, gatilho(l), .5, claro, 0, -.44, 0, "teclaLR", .09, 4));

  const cart = camada(.1, 5.2, { nome: "Cartucho", mover: (v) => [0, 0, -1.5 * suave(0, .3, v)] }), CZ2 = -F + .78; laje(cart, redondo(2.6, 1.58, .1, 0, CZ2), .38, plastico("#5d5a66", .46), 0, 0, 0, null, .05, 3); repetir(cart, gCaixa(.5, .03, .04, .01), plastico("#4a4753", .6), [-1, 1].flatMap((l) => [0, 1].map((i) => [l * .96, .375, CZ2 - .62 + i * .09]))); plano(cart, 2.06, 1.04, rotulo(824, 416, "aria", 4.15, { titulo: "ARIA OF SORROW", fundo: "#1a1238", cor: "#ffd9a0", faixa: .26 }), 0, .386, CZ2 + .12);

  const base = ALTO * .46, frente = camada(base, 3.6, { nome: "Frente" }), Y = ALTO - base; laje(frente, comFuros(contorno(0), janela), Y, roxo, 0, 0, 0, Q, .15, 5); laje(frente, comFuros(lente(0), janela), .035, liso("#0b0b0e", .1), 0, Y - .004, 0, Q, .012); laje(frente, comFuros(redondo(2.96, 2.04, .08, 0, SZ), redondo(2.8, 1.88, .05, 0, SZ)), Y - .06, plastico("#1c1c20", .5), 0, .092, 0, Q, .01);
  dela(letreiro(frente, "GAME BOY", .2, "#e4e4ee", -.44, Y + .034, 1.1, { peso: 900, italico: true })); dela(letreiro(frente, "ADVANCE", .17, "#b9b4dc", .56, Y + .034, 1.11, { peso: 700, italico: true })); dela(letreiro(frente, "Nintendo", .17, "#2f2566", 0, Y + .003, -1.62, { peso: 700 }));
  tubo(frente, .055, .02, luz("#4dff5a", 1.4), 2.1, Y - .008, -1.16, Q); dela(letreiro(frente, "POWER", .1, "#2f2566", 2.42, Y + .003, -1.16, { peso: 700 })); cruz({ ...k, caixa: (a, w, h, d, m, x, y, z, _, q) => caixa(a, w, h, d, m, x, y, z, Q, q), tubo: (a, q, h, m, x, y, z) => tubo(a, q, h, m, x, y, z, Q) }, grupo(frente), claro, CX, Y - .02, CZ, .86, .16);
  [[2.1, -.14, "B"], [2.74, -.36, "A"]].forEach(([x, z, n]) => { laje(frente, comFuros(circulo(.29, x, z), circulo(.235, x, z)), .02, vao, 0, Y - .012, 0, Q, 0); tubo(frente, .225, .16, claro, x, Y - .03, z, Q, .225, .07); dela(letreiro(frente, n, .15, "#5f5890", x, Y + .132, z, { peso: 800 })); });
  [[.62, "START"], [.98, "SELECT"]].forEach(([z, n]) => { laje(frente, comFuros(redondo(.98, .24, .12, -2.3, z), redondo(.93, .19, .095, -2.3, z)), .012, plastico("#3a2d7c", .5), 0, Y - .002, 0, Q, 0); tubo(frente, .1, .1, claro, -2.02, Y - .03, z, Q, .1, .04); dela(letreiro(frente, n, .1, "#2f2566", -2.44, Y + .003, z, { peso: 700 })); });
  repetir(frente, gCaixa(.78, .02, .07, .01), vao, [0, 1, 2, 3, 4, 5].map((i) => [2.24 - i * .02, Y - .013, .42 + i * .13, .09]), Q); caixa(frente, .62, .14, .03, vao, -1.2, .08, F - .02, Q, .01); deitar(tubo(frente, .11, .03, vao, .35, .16, F - .02, Q)); caixa(frente, 1.1, .2, .04, fosco, 0, .06, -F - .01, Q, .02);

  return { semTv: true, saida: [0, .5, -F], piso: [LARG, PROF], pisoEmPe, pose, largo: 10, alto: 6.4, abre: 6, centro: 1.7, sobe: .5 };
}

export default {
  comodo, montar,
  cena: "aria",
  legenda: "Na tela fica assim",
  sobre: "Em 2001 o Game Boy deitou: tela larga no meio, botões dos lados e dois gatilhos em cima. Tinha força para jogos como os do Super Nintendo, na palma da mão, e continuava aceitando os cartuchos antigos.",
  ficha: [["Lançamento", "2001"], ["Processador", "ARM de 16,78 MHz"], ["Memória", "256 KB"], ["Tela", "Colorida, de 2,9 polegadas, sem luz"], ["Vendidos", "81,51 milhões, com todos os modelos"]],
  dentro: ["De cima para baixo: o cartucho, a frente, as borrachas com os botões L e R, a tela, a placa-mãe, a tampa de trás e as pilhas.", "O chip do meio guarda dois processadores: o novo e o dos Game Boys antigos. É por isso que ele roda os cartuchos velhos."],
  defeitos: [
    { titulo: "A tela é escura demais", nome: "Tela", falha: "Não tem luz própria", peca: "tela", tira: ["frente", "teclaLR"], tela: "fraco", texto: "Foi a maior reclamação de quem comprou. Em jogo de castelo e caverna, só dava para enxergar bem perto da janela ou de um abajur.", conserto: "É assim desde a fábrica. Hoje existem telas acesas que cabem no lugar. A troca pede um pouco de recorte no plástico." },
    { titulo: "Só liga às vezes, ou nem liga", nome: "Chave de ligar", falha: "Contatos corroídos", peca: "chave", tira: ["frente", "teclaLR", "tela"], tela: "piscando", texto: "Por dentro da chave há dois contatos bem pequenos. Eles escurecem com o tempo, e a força das pilhas não passa mais.", conserto: "Pingue álcool isopropílico e deslize a chave muitas vezes. Se não resolver, uma chave nova custa pouco, mas pede solda." },
    { titulo: "Os botões L e R não respondem", nome: "Chavinhas do L e do R", falha: "Sujas ou gastas", peca: "gatilhos", tira: ["frente", "teclaLR", "tela"], tela: "controle", texto: "Cada gatilho aperta uma chavinha de metal na placa. Com poeira ou muito uso, ela para de fazer clique e o golpe não sai.", conserto: "Limpe com álcool e aperte várias vezes. Se continuar muda, dá para trocar só a chavinha." },
    { titulo: "Não liga nem com pilhas novas", nome: "Contatos das pilhas", falha: "Enferrujados", peca: "contatos", tela: "apagado", texto: "Pilha esquecida na gaveta vaza. O líquido come os contatos de metal e pode subir pelo fio até a placa.", conserto: "Limpe com vinagre branco e um cotonete, depois com álcool. Guarde o console sempre sem as pilhas." },
    { titulo: "O jogo aparece embaralhado", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tira: ["frente", "teclaLR", "tela"], tela: "riscado", texto: "Com sujeira nos contatos, o console lê o jogo pela metade. A abertura aparece, mas depois vem tela torta ou travada.", conserto: "Passe um cotonete com álcool nos contatos do cartucho e encaixe algumas vezes. Não assopre: a saliva enferruja o metal." },
    { titulo: "O som some quando mexe no volume", nome: "Rodinha do volume", falha: "Suja por dentro", peca: "volume", tira: ["frente", "teclaLR", "tela"], tela: "mudo", texto: "A rodinha junta poeira e começa a chiar. Em certas posições, o som some de um lado ou de vez.", conserto: "Gire de ponta a ponta umas vinte vezes. Um pouco de limpa-contato resolve quase sempre." },
  ],
};
