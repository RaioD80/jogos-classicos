// O primeiro Game Boy, por dentro e por fora.
import { Shape, redondo, circulo, comFuros, rotulo } from "../pecas.js";
import { portateis, etiquetaTecnica, apoiado, suave } from "../pecas-portateis.js";
import { cruz } from "../controles.js";
import "../cenas/tetris.js";
import comodo from "../comodos/cama.js";

const LARG = 4.09, PROF = 6.73, ALTO = 1.45, F = PROF / 2, SX = .02, SZ = -1.4, CX = -1.2, CZ = 1.06; // 9 x 14,8 x 3,2 cm. S: centro da tela; C: direcional
// Retângulo com o canto de baixo, à direita, bem redondo: é o desenho do corpo e da moldura da tela.
const canto = (x0, x1, z0, z1, r, R) => { const s = new Shape(); s.moveTo(x0 + r, -z0); s.lineTo(x1 - r, -z0); s.quadraticCurveTo(x1, -z0, x1, -z0 - r); s.lineTo(x1, -z1 + R); s.absarc(x1 - R, -z1 + R, R, 0, -Math.PI / 2, true); s.lineTo(x0 + r, -z1); s.quadraticCurveTo(x0, -z1, x0, -z1 + r); s.lineTo(x0, -z0 - r); s.quadraticCurveTo(x0, -z0, x0 + r, -z0); return s; };
const contorno = (f = 0) => canto(-LARG / 2 + f, LARG / 2 - f, -F + f, F - f, .16, 1.02 - f), janela = redondo(2.24, 2.02, .05, SX, SZ);

function montar(kit, _, telaPropria) {
  const k = portateis(kit), { camada, repetir, caixa, tubo, laje, cabo, letreiro, placa, parafusos, plastico, liso, metal, luz, gCaixa, plano, visor, deitar, grupo, pilha, contato, falante, trilhas, borrachas, cartucho } = k;
  const cinza = plastico("#cbc7bd", .5, .1), medio = plastico("#8f8c95", .55, .08), preto = plastico("#1c1c20", .42, .04), fosco = plastico("#17171a", .7), vao = liso("#050506", .95), AZUL = "#2b2f7c";
  const { pose, pisoEmPe } = apoiado(kit, LARG, PROF, ALTO, { para: [.6, -1] });

  // Quatro pilhas lado a lado e a tampa delas
  const pilhas = camada(0, -5.2, { nome: "Pilhas e tampa" }), xs = [-1.02, -.34, .34, 1.02]; laje(pilhas, redondo(2.9, 2.6, .1, 0, 1.72), .09, cinza, 0, 0, 0, null, .02); repetir(pilhas, gCaixa(1.5, .03, .05, .01), medio, [0, 1, 2, 3].map((i) => [0, -.012, 2.5 + i * .12])); xs.forEach((x, i) => pilha(pilhas, x, .42, 1.72, .32, 2.24, { lado: i % 2 ? 1 : -1 }));

  const tras = camada(.03, -3, { nome: "Tampa traseira" }), vaga = redondo(2.9, 2.6, .1, 0, 1.72); laje(tras, comFuros(contorno(0), vaga), .1, cinza, 0, 0, 0, null, .04, 3); laje(tras, comFuros(contorno(0), contorno(.13)), .66, cinza, 0, .04, 0, null, .03, 3); laje(tras, comFuros(redondo(3.12, 2.82, .14, 0, 1.72), vaga), .5, cinza, 0, .06, 0, null, .01);
  xs.forEach((x, i) => { contato(tras, x, .4, .47, .32, { lado: 1, peca: "contatos" }); contato(tras, x, .4, 2.97, .32, { lado: -1 }); if (i % 2) caixa(tras, .9, .1, .03, metal("#d3d7dc", .24), x - .34, .62, .45, "contatos", .01); }); [-1.42, 1.42].forEach((x) => caixa(tras, .1, .5, 2.7, cinza, x, .08, -1.96, null, .02)); caixa(tras, 2.94, .4, .1, cinza, 0, .08, -.56, null, .02);
  plano(tras, 2, .86, etiquetaTecnica(500, 210, ["DMG-01", "DC 6V  0,7W"], { fundo: "#b9b5ab", tinta: "#2a2a30", barras: false }), 0, .106, -1.7); parafusos(tras, [[-1.76, -3], [1.76, -3], [-1.76, .1], [1.76, .1], [-1.76, 3.05]], .1);

  // Placa de trás: processador, memórias, encaixe do cartucho, chave e as rodinhas do som e do contraste
  const nivel = camada(.52, -.85, { nome: "Placa-mãe" }), p = placa(nivel, 3.62, 3.5, 0, -1.4, { semente: 89, verde: "#1f6b46", claro: "#2e8a5c" }), X = "encaixe", V = "chave"; p.chip("PROCESSADOR", "DMG-CPU", 1.06, 1.06, .1, -1.72, null, 4); p.chip("RAM", "8 KB", .92, .5, -1.16, -.7); p.chip("VRAM", "8 KB", .92, .5, 1.1, -.7); p.chip("SOM", "", .56, .4, 1.2, -2.5);
  caixa(nivel, .5, .2, .22, metal("#c9ccd2", .22), -.62, .07, -2.62, null, .08); [[-1.5, -2.3, .13, .3], [-1.18, -1.86, .13, .26], [1.5, -1.98, .12, .26], [.6, -2.84, .12, .26], [1.02, -1.28, .1, .2]].forEach((c) => p.capacitor(...c)); p.transformador(-1.36, -1.3, .34); p.usar(-.62, -2.62, .6, .4);
  caixa(nivel, 2.66, .24, .4, plastico("#26272c", .55), 0, .07, -.02, X, .04); caixa(nivel, 2.36, .1, .08, vao, 0, .16, -.2, X, .02); repetir(nivel, gCaixa(.034, .03, .22, .006), metal("#e0b14a", .26), Array.from({ length: 32 }, (_, i) => [(i - 15.5) * .072, .19, -.28]), X); p.usar(0, -.02, 2.8, .6);
  caixa(nivel, .78, .2, .34, metal("#c3c7cd", .3), -1.18, .07, -3.02, V, .03); caixa(nivel, .3, .17, .24, medio, -1.3, .12, -3.27, V, .03); p.usar(-1.18, -3.02, .9, .5); [[-1.76, "contraste"], [1.76, "volume"]].forEach(([x, n]) => { tubo(nivel, .34, .12, plastico("#3a3940", .5), x, .1, -1.6, n, .34, .02); repetir(nivel, gCaixa(.02, .1, .03, .004), fosco, Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 6.283; return [x + Math.cos(a) * .34, .11, -1.6 + Math.sin(a) * .34, -a]; }), n); p.usar(x, -1.6, .8, .8); }); p.espalhar(26);
  const f = placa(nivel, 1.5, .62, -.98, 2.98, { semente: 12, verde: "#1f6b46", claro: "#2e8a5c" }); caixa(nivel, .56, .34, .5, fosco, -1.1, .07, 2.98, null, .04); deitar(tubo(nivel, .1, .04, metal("#c9ccd2", .2), -1.1, .24, 3.22)); f.usar(-1.1, 2.98, .7, .6); f.espalhar(4); cabo(nivel, [[-.5, .1, 2.8], [-.2, .4, 2], [-.3, .3, .9], [-.5, .1, .32]], .035, plastico("#c9c5bc", .5));

  // Placa da frente: a tela com a fita fininha embaixo, os contatos dos botões e o alto-falante
  const tela = camada(.92, 1.6, { nome: "Tela e placa dos botões" }), T = "tela", FI = "fita"; placa(tela, 3.62, 5.5, 0, -.3, { semente: 41, verde: "#1f6b46", claro: "#2e8a5c" }).usar(0, -.3, 3.6, 5.4); caixa(tela, 2.84, .12, 2.6, metal("#c5cad1", .34), SX, .06, SZ - .02, null, .03); caixa(tela, 2.72, .05, 2.46, liso("#3f4a24", .12), SX, .17, SZ, T, .01); visor(tela, 2.16, 1.944, telaPropria(), SX, .226, SZ, T);
  caixa(tela, 2.3, .03, .46, plastico("#c08a3e", .42), SX, .13, SZ + 1.42, FI, .008); repetir(tela, gCaixa(.018, .012, .44, .002), plastico("#4a2f12", .5), Array.from({ length: 44 }, (_, i) => [SX + (i - 21.5) * .05, .155, SZ + 1.42]), FI); caixa(tela, 2.4, .07, .13, fosco, SX, .13, SZ + 1.68, FI, .02);
  trilhas(tela, [[CX, CZ - .34, .17], [CX, CZ + .34, .17], [CX - .34, CZ, .17], [CX + .34, CZ, .17], [.72, 1.36, .2], [1.42, 1.02, .2], [-.6, 2.2, .13], [.12, 2.2, .13]]); falante(tela, 1.02, .06, 2.42, .6, "falante"); [["#c9302a", 0], ["#1c1c20", .1]].forEach(([c, d]) => cabo(tela, [[.5 - d, .1, 2.3 + d], [.3 - d, .16, 1.9], [.36 - d, .08, 1.62]], .025, plastico(c, .5)));

  const bor = camada(1.05, 3.1, { nome: "Borrachas dos botões" }), B = "borrachas"; borrachas(bor, redondo(1.3, 1.3, .3, CX, CZ), [[CX, CZ - .34, .2], [CX, CZ + .34, .2], [CX - .34, CZ, .2], [CX + .34, CZ, .2]]); const ab = grupo(bor, 1.07, 0, 1.19, .452); borrachas(ab, redondo(1.5, .74, .3), [[-.39, 0, .25], [.39, 0, .25]], B); borrachas(bor, redondo(1.4, .56, .2, -.24, 2.2), [], null, "#8f8c95");

  const cart = camada(.08, 7.1, { nome: "Cartucho", mover: (v) => [0, 0, -3.1 * suave(0, .3, v)] }); cartucho(cart, -F + 1.44, rotulo(880, 780, "tetriscor", 12.6, { titulo: "TETRIS", fundo: "#1a2a7a", cor: "#ffffff", faixa: .22 }));

  // A frente: moldura da tela, direcional, botões e as fendas do som
  const frente = camada(.72, 4.7, { nome: "Frente" }), Q = "frente", Y = ALTO - .72, dela = (m) => { m.userData.peca = Q; return m; }; laje(frente, comFuros(contorno(0), janela), Y, cinza, 0, 0, 0, Q, .1, 5); laje(frente, comFuros(canto(-1.72, 1.72, -2.76, -.16, .14, .74), janela), .03, plastico("#72707f", .32, .02), 0, Y - .004, 0, Q, .01); laje(frente, comFuros(redondo(2.36, 2.14, .06, SX, SZ), redondo(2.2, 1.98, .04, SX, SZ)), Y - .06, plastico("#4c4b57", .5), 0, .09, 0, Q, .01);
  caixa(frente, LARG - .02, .02, .035, vao, 0, Y - .013, -F + .4, Q, 0); [-1.7, 1.7].forEach((x) => caixa(frente, .035, .02, .4, vao, x, Y - .013, -F + .2, Q, 0)); dela(letreiro(frente, "OFF  ON", .11, "#8a867d", -1.2, Y + .002, -F + .22, { peso: 700 }));
  [["#a32a5e", -2.6], ["#33357f", -2.52]].forEach(([c, z]) => { caixa(frente, .5, .008, .035, plastico(c, .5), -1.36, Y + .024, z, Q, 0); caixa(frente, .26, .008, .035, plastico(c, .5), 1.46, Y + .024, z, Q, 0); }); dela(letreiro(frente, "DOT MATRIX WITH STEREO SOUND", .105, "#d9d8e2", .12, Y + .028, -2.56, { peso: 600 })); tubo(frente, .055, .03, luz("#ff3020", 1.6), -1.42, Y + .02, -1.86, Q); dela(letreiro(frente, "BATTERY", .085, "#d9d8e2", -1.42, Y + .028, -1.68, { peso: 600 }));
  dela(letreiro(frente, "Nintendo", .2, AZUL, -1.2, Y + .004, .06, { peso: 700 })); dela(letreiro(frente, "GAME BOY", .29, AZUL, .02, Y + .004, .05, { peso: 800, italico: true }));
  tubo(frente, .7, .012, plastico("#bdb9af", .55), CX, Y - .008, CZ, Q); const g = grupo(frente); cruz({ ...k, caixa: (a, w, h, d, m, x, y, z, _, r) => caixa(a, w, h, d, m, x, y, z, Q, r), tubo: (a, r, h, m, x, y, z) => tubo(a, r, h, m, x, y, z, Q) }, g, preto, CX, Y - .02, CZ, 1.12, .2);
  const placas = grupo(frente, 1.07, 0, 1.19, .452); laje(placas, redondo(1.56, .74, .36), .012, plastico("#bdb9af", .55), 0, Y - .006, 0, Q, 0); [[-.39, "B"], [.39, "A"]].forEach(([x, n]) => { tubo(placas, .275, .17, plastico("#a02560", .28, .02), x, Y - .02, 0, Q, .275, .07); dela(letreiro(placas, n, .17, AZUL, x + .02, Y + .004, .56, { peso: 800 })); });
  [[-.6, "SELECT"], [.12, "START"]].forEach(([x, n]) => { const s = grupo(frente, x, 0, 2.2, .44); laje(s, redondo(.62, .24, .12), .012, plastico("#bdb9af", .55), 0, Y - .006, 0, Q, 0); caixa(s, .46, .1, .12, medio, 0, Y - .03, 0, Q, .05); dela(letreiro(s, n, .11, AZUL, 0, Y + .004, .24, { peso: 700 })); });
  repetir(frente, gCaixa(.085, .02, .82, .01), vao, [0, 1, 2, 3, 4, 5].map((i) => [.5 + i * .23, Y - .013, 2.62 - i * .055, -.5]), Q); caixa(frente, .03, .3, .66, vao, LARG / 2 - .012, .1, -.2, Q, .01); deitar(tubo(frente, .1, .03, vao, -1.1, .02, F - .01, Q));

  return { semTv: true, saida: [0, .5, -F], piso: [LARG, PROF], pisoEmPe, pose, largo: 8.4, alto: 9.2, abre: 7.8, centro: 3, sobe: -.5 };
}

export default {
  comodo,
  montar,
  cena: "tetris",
  legenda: "Na tela fica assim",
  sobre: "Saiu em 1989 com a tela verde e sem luz, mas cabia na mochila, aguentava tombo e as quatro pilhas duravam até 30 horas. Com o Tetris na caixa, virou mania entre crianças e adultos.",
  ficha: [["Lançamento", "1989"], ["Processador", "Sharp de 4,19 MHz"], ["Memória", "8 KB"], ["Tela", "Verde, sem luz, com quatro tons"], ["Vendidos", "118,69 milhões, somando o Color"]],
  dentro: ["De cima para baixo: o cartucho, a frente, as borrachas dos botões, a placa da tela, a placa-mãe, a tampa de trás e as pilhas.", "São duas placas. A de trás tem o processador e o encaixe do cartucho. A da frente tem a tela, os contatos dos botões e o alto-falante."],
  defeitos: [
    { titulo: "Somem linhas da tela", nome: "Fita da tela", falha: "Descolou do vidro", peca: "fita", tira: ["frente", "borrachas"], tela: "linhas", texto: "É o defeito mais conhecido dele. Uma fita bem fina leva a imagem até o vidro. Com os anos ela descola, e colunas inteiras somem.", conserto: "Aquecer a fita com cuidado, usando um ferro de solda, faz ela grudar de novo. Calor demais estraga a tela para sempre." },
    { titulo: "Só aparece uma faixa preta", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "faixa", texto: "Ao ligar, o nome da marca desce pela tela. Se o console não consegue ler o cartucho, desce só uma faixa preta e o jogo não começa.", conserto: "Limpe os contatos do cartucho com cotonete e álcool isopropílico. Soprar não ajuda: a umidade enferruja o metal." },
    { titulo: "Não liga nem com pilhas novas", nome: "Contatos das pilhas", falha: "Enferrujados", peca: "contatos", tela: "apagado", texto: "Quase sempre é pilha que ficou esquecida lá dentro. Ela vaza e come os contatos de metal, que ficam verdes ou brancos.", conserto: "Limpe com vinagre branco e cotonete, e depois com álcool. Contato muito comido precisa ser trocado. Nunca guarde com pilhas." },
    { titulo: "O console fica mudo", nome: "Alto-falante", falha: "Estragou ou soltou", peca: "falante", tira: ["frente", "borrachas"], tela: "mudo", texto: "O alto-falante pega poeira e umidade pelas fendas. Às vezes ele está bom, e quem falhou foi a entrada do fone, que não devolve o som.", conserto: "Ligue um fone. Se o som sair nele, limpe a entrada com álcool. Se não, o alto-falante é barato e fácil de trocar." },
    { titulo: "Pisca ou desliga sozinho", nome: "Chave de ligar", falha: "Suja por dentro", peca: "chave", tela: "piscando", texto: "A chave de ligar junta sujeira com o tempo. O contato falha, a imagem treme e o jogo apaga quando alguém encosta nela.", conserto: "Com ele desligado, use limpa-contato na chave e deslize várias vezes. Se continuar, a chave pode ser trocada." },
    { titulo: "Um botão para de responder", nome: "Borrachas dos botões", falha: "Sujas ou gastas", peca: "borrachas", tira: "frente", tela: "controle", texto: "Embaixo de cada botão há uma borracha com uma pontinha de carvão, que fecha o contato na placa. Suja ou gasta, ela não fecha mais.", conserto: "Limpe a borracha e as trilhas douradas com álcool isopropílico. Se não resolver, um jogo de borrachas novas custa pouco." },
  ],
};
