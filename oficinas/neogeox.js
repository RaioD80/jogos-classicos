// Neo Geo X, de 2012: um portátil que se guarda dentro de uma base com a cara do Neo Geo antigo, e a base liga na TV.
import { Group, Shape, circulo, comFuros, redondo } from "../pecas.js";
import { etiquetaTecnica, modernas } from "../pecas-modernas.js";
import { semMira } from "../pecas-portateis.js";
import { fliperama } from "../controles-snk.js";
import original, { D, W, criar } from "./neogeo.js";

const L = 5.96, P = 2.8, ZP = -.5; // tamanho do portátil e o meio dele dentro da base
const forma = (f = 0) => redondo(L - f * 2, P - f * 2, .62 - f, 0, ZP);

/** O que fica dentro da base: a placa com as tomadas e, em cima dela, o portátil aberto em duas partes. */
function dentro(kit, camada, _, telaPropria) {
  const k = modernas(kit), { caixa, tubo, laje, repetir, plastico, liso, metal, letreiro, gCaixa } = k, preto = plastico("#1b1c1f", .44, .06), vao = liso("#060607", .95), ouro = metal("#e0b04a", .28), F = D / 2;
  const nivel = camada(.14, .5, { nome: "Placa da base" }), p = k.placa(nivel, 8.3, 5.6, 0, 0, { semente: 212, verde: "#1b2b3c", claro: "#3a5876" }), T = p.T; const entrada = (x) => { k.usb(nivel, x, T + .2, F - .02, { peca: "usb", w: .52 }); caixa(nivel, .56, .5, .7, plastico("#26272b", .5), x, T, 2.72, "usb", .03); p.usar(x, 2.6, .8, .7); }; semMira(nivel, () => entrada(-2.5)); entrada(.95);
  k.hdmi(nivel, -1, T, -2.72, { peca: "saida" }); p.usar(-1, -2.7, .8, .6); caixa(nivel, .5, .36, .5, preto, -3.5, T, -2.6, "tomada", .04); tubo(nivel, .12, .08, metal("#c9ccd1", .3), -3.5, T + .18, -2.84, "tomada").rotation.x = -Math.PI / 2; p.usar(-3.5, -2.6, .8, .8); p.chip("HDMI", "IMAGEM", .7, .7, .4, -2.36, "video", 4); p.chip("USB", "CONTROLES", .6, .6, -.75, 2.1, null, 4);
  caixa(nivel, 1.9, .24, .3, preto, 0, T, 1.16, "contatos", .03); repetir(nivel, gCaixa(.05, .1, .34, .01), ouro, Array.from({ length: 12 }, (_, i) => [(i - 5.5) * .14, T + .2, 1.1]), "contatos"); p.usar(0, 1.1, 2.2, .7); p.espalhar(44);
  // O portátil por dentro: bateria grande, processador, memória com os jogos e a gavetinha do cartão
  const meio = camada(.36, 2.5, { nome: "Placa-mãe do portátil" }); laje(meio, forma(.04), .05, preto, 0, 0, 0, null, .015); laje(meio, comFuros(forma(.04), forma(.13)), .22, preto, 0, .03, 0, null, .01); const q = k.placa(meio, L - 1.2, P - .5, 0, ZP, { semente: 12, verde: "#16161a", claro: "#3b3b44" }), B = .05 + q.T;
  caixa(meio, 2, .12, 1.36, plastico("#3b3e46", .42, .03), 1.05, B, ZP - .3, "bateria", .04); k.plano(meio, 1.76, 1.08, etiquetaTecnica(360, 220, ["BATERIA", "3,7V  2100mAh", "LI-ION"], { fundo: "#e8e4d8", tinta: "#26262b", faixa: "#d8b45a" }), 1.05, B + .126, ZP - .3, "bateria"); q.usar(1.05, ZP - .3, 2.2, 1.5); [["JZ4770", "PROCESSADOR", .66, .66, -.7, ZP - .2, "processador"], ["MEMÓRIA", "20 JOGOS", .52, .44, -1.6, ZP - .3, "memoria"], ["RAM", "", .44, .4, -1.6, ZP + .4, null]].forEach((c) => q.chip(...c, 4)); caixa(meio, .66, .1, .5, metal("#cfd3d9", .28), -.4, B, ZP + .9, "cartaoDeJogo", .02); q.usar(-.4, ZP + .9, .8, .6); k.miudezas(meio, q, 26);
  // Frente do portátil: a tela, o direcional redondo que estala e os quatro botões
  const face = camada(.62, 4.9, { nome: "Tela e botões" }), sai = (m) => { m.castShadow = false; return m; }; laje(face, comFuros(forma(), redondo(3.42, 1.98, .1, 0, ZP - .12)), .17, preto, 0, 0, 0, null, .07, 4); caixa(face, 3.5, .06, 2.06, vao, 0, .02, ZP - .12, "tela", .01); k.visor(face, 3.3, 1.86, telaPropria(), 0, .086, ZP - .12, "tela", [0, .09, 1, .764]);
  sai(laje(face, comFuros(circulo(.53, -2.34, ZP - .2), circulo(.5, -2.34, ZP - .2)), .01, liso("#8a8d95", .5), 0, .168, 0, null, 0)); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, s = new Shape(); s.moveTo(.06, 0); s.lineTo(-.04, .06); s.lineTo(-.04, -.06); s.closePath(); const m = sai(laje(face, s, .006, liso("#d9d6cc", .5), -2.34 + Math.cos(a) * .4, .17, ZP - .2 + Math.sin(a) * .4, null, 0)); m.rotation.y = -a; } tubo(face, .27, .14, plastico("#0f0f11", .36, .05), -2.34, .14, ZP - .2, "direcional", .24, .05); tubo(face, .19, .02, plastico("#26272b", .5), -2.34, .275, ZP - .2, "direcional", .19, .008);
  [["A", 2.02, ZP + .06, "#e23a30"], ["B", 2.28, ZP + .36, "#f2c230"], ["C", 2.3, ZP - .32, "#3aa855"], ["D", 2.58, ZP - .02, "#2f7fe0"]].forEach(([n, x, z, cor]) => { tubo(face, .155, .1, plastico("#0f0f11", .34, .03), x, .14, z, "botoes", .155, .03); sai(letreiro(face, n, .15, cor, x, .246, z, { peso: 900 })); }); [-.5, .5].forEach((x) => caixa(face, .4, .05, .11, plastico("#3a3c43", .4), x, .15, ZP + 1.16, null, .03)); sai(letreiro(face, "NEO GEO X", .17, "#d8b45a", -2, .174, ZP + 1.06, { peso: 700, espaco: 2 }));
}
const controle = original.defeitos[4];

export default {
  ...original,
  montar: criar({ base: dentro, tinta: "#1a1b1e", linhas: ["GOLD", "ENTERTAINMENT SYSTEM"], paredes: [[-W / 2 + .1, -2.78], [-2.22, .67], [1.23, W / 2 - .1]], letras: [["POWER", -3.84, 2.72]], sobeCasca: 8.3, fundura: .08, porta: [-2.5, .52, D / 2 + .02], saida: [-1, .34, -D / 2 + .1], medidas: { escala: .8, largo: 12.4, alto: 6.4, abre: 10.4, centro: 1, sobe: 3.1 } }),
  controle: (k, g) => fliperama(k, g, { nova: true }),
  sobre: "Para lembrar os 20 anos do Neo Geo, ele voltou como portátil. Guardado dentro da base, que imita o console antigo, ele liga na TV e vira um console de mesa. Foram 20 jogos na memória.",
  ficha: [["Lançamento", "Dezembro de 2012"], ["Preço", "199,99 dólares"], ["Tela", "4,3 polegadas, no portátil"], ["Jogo", "20 na memória, e mais em cartões"], ["Mudou", "Virou portátil, e a base liga na TV"]],
  dentro: ["De cima para baixo: a tampa com a cara do Neo Geo, o portátil aberto em duas partes, a placa da base e o fundo.", "Os chips de 1990 não estão aqui. Um processador de portátil imita o console antigo por programa."],
  defeitos: [
    { titulo: "Fora da base, ele desliga rápido", nome: "Bateria", falha: "Perdeu a carga", peca: "bateria", tela: "apagado", texto: "A bateria já nasceu pequena, e perde força a cada ano, mesmo guardada na caixa.", conserto: "Ela sai com chave de fenda e um plugue. Troque por uma de mesmo tamanho e voltagem." },
    { titulo: "Pus na base, e a TV não mostra nada", nome: "Contatos da base", falha: "Sujos ou tortos", peca: "contatos", tela: "semsinal", texto: "A imagem e a carga passam por estes pinos dourados. Basta uma sujeira, ou o portátil mal encaixado, para não chegar nada.", conserto: "Limpe os pinos com álcool isopropílico e encaixe de novo, até o fim, antes de fechar a tampa." },
    { titulo: "Na TV, a imagem parece embaçada", nome: "Saída para a TV", falha: "Não é defeito", peca: "saida", tela: "borrado", texto: "Ele pega uma imagem pequena e estica até encher a TV. Perto do console de 1990, os desenhos perdem o contorno.", conserto: "Procure no menu o formato de tela original, 4 por 3. Na TV, desligue os efeitos de imagem." },
    { titulo: "Minha alavanca antiga não encaixa", nome: "Entradas USB", falha: "Não é defeito", peca: "usb", tela: "controle", texto: "A base imita o console antigo só por fora. As tomadas são USB, e servem para a alavanca que veio com ele.", conserto: "Os controles e os cartuchos de 1990 não servem aqui. Guarde os seus para o console original." },
    { ...controle, titulo: "No portátil, ele não vai para um lado", nome: "Direcional", falha: "Chavinha gasta", peca: "direcional", texto: "Este direcional redondo também estala, porque tem uma chavinha para cada lado. Com o uso, uma delas falha.", conserto: "Ponha o portátil na base e jogue com a alavanca. Para arrumar de vez, só trocando a peça." },
    { titulo: "Tem um ponto que nunca apaga", nome: "Tela", falha: "Pontos mortos", peca: "tela", tela: "mortos", texto: "A tela é feita de milhares de pontinhos. Se um deles para de mudar de cor, fica aceso ou apagado para sempre.", conserto: "Um ponto só não atrapalha o jogo. Se forem muitos, a saída é trocar a tela inteira." },
  ],
};
