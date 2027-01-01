// PC Engine GT, de 1990: o PC Engine inteiro em um portátil de tela colorida. Nos Estados Unidos, TurboExpress.
import { comFuros, curvas, redondo } from "../pecas.js";
import { etiquetaTecnica } from "../pecas-modernas.js";
import { apoiado, inteira, portateis } from "../pecas-portateis.js";
import original, { cartao, encaixeDeCartao, suave } from "./pcengine.js";

const LARG = 4.5, PROF = 7.7, ALTO = 1.95, W = LARG / 2, F = PROF / 2, TZ = -1.92; // 10,8 x 18,5 x 4,7 cm. TZ: o meio da tela
// Contorno: um retângulo de cantos redondos com dois calombos em cima
const corpo = (f = 0) => curvas([-1.62, -F + f], [1.62, -F + f], [2.04 - f, -F + f, W - f, -F + .24 + f, W - f, -F + .66], [W - f, 3.06], [W - f, 3.62 - f, 2.04 - f, F - f, 1.6, F - f], [1.14, F - f], [.84, F - f, .76, 3.58 - f, .42, 3.58 - f], [-.42, 3.58 - f], [-.76, 3.58 - f, -.84, F - f, -1.14, F - f], [-1.6, F - f], [-2.04 + f, F - f, -W + f, 3.62 - f, -W + f, 3.06], [-W + f, -F + .66], [-W + f, -F + .24 + f, -2.04 + f, -F + f, -1.62, -F + f]);
const moldura = (f = 0) => redondo(4.06 - 2 * f, 3.14 - 2 * f, .44 - f * .6, 0, TZ + .08), janela = () => redondo(2.5, 1.96, .07, 0, TZ), vaoPilhas = () => redondo(3.94, 2.3, .16, 0, 2.18);
const [, encaixe] = original.defeitos;

export default {
  ...original,
  // No lugar do controle, as pilhas de reserva
  controle: (k, g) => { const { pilha } = portateis(k); [[-1.1, 0, 1], [-.4, .1, -1], [.9, -.3, 1]].forEach(([x, z, lado], i) => pilha(k.grupo(g, x, 0, z, [0, .04, .5][i]), 0, .3, 0, .3, 2.1, { lado, peca: null, cor: "#2a4f9a", faixa: "#e0b04a" })); k.encostar(g, 2.6, 2.2, -.3, 0); },
  montar(kit, _, telaPropria) {
    const k = portateis(kit), { camada, laje, repetir, caixa, tubo, plastico, liso, metal, luz, letreiro, pilha, falante, plano, visor, parafusos, gCaixa, gTubo } = k, m = plastico("#3d3e44", .5, .1), tecla = plastico("#4a4b52", .4, .04), vao = liso("#060607", .95), preto = plastico("#17181b", .5, .05), LETRA = "#e4e5ea";
    const { pose, pisoEmPe } = apoiado(kit, LARG, PROF, ALTO, { para: [.6, -1], aba: .2 });

    const pilhas = camada(0, -4.2, { nome: "Pilhas e tampa" }); laje(pilhas, redondo(3.88, 2.24, .14, 0, 2.18), .1, m, 0, 0, 0, null, .02, 3); repetir(pilhas, gCaixa(.9, .03, .06, .01), vao, [0, 1, 2].map((i) => [0, -.012, 2.84 + i * .14])); for (let i = 0; i < 6; i++) pilha(pilhas, (i - 2.5) * .63, .42, 2.18, .285, 2, { lado: i % 2 ? 1 : -1, cor: "#2a4f9a", faixa: "#e0b04a" });
    const tras = camada(.04, -2.1, { nome: "Carcaça de trás" }); laje(tras, comFuros(corpo(), vaoPilhas()), .12, m, 0, 0, 0, null, .05, 3); laje(tras, comFuros(corpo(), corpo(.13)), .86, m, 0, .05, 0, null, .03, 3); laje(tras, comFuros(redondo(4.08, 2.44, .18, 0, 2.18), vaoPilhas()), .56, m, 0, .09, 0, null, .01);
    for (let i = 0; i < 6; i++) [-1, 1].forEach((l) => caixa(tras, .4, .4, .03, metal("#cfd3d8", .25), (i - 2.5) * .63, .16, 2.18 + l * 1.12, null, .01)); plano(tras, 2.4, 1, etiquetaTecnica(500, 210, ["PC ENGINE GT", "6V  600 mA"], { fundo: "#2a2b30", tinta: "#d9d8df", barras: false }), 0, .125, -.2); parafusos(tras, [[-1.9, -3.1], [1.9, -3.1], [-1.9, .5], [1.9, .5]], .13);

    // O cartão desce por cima, atrás da tela
    cartao(k, camada(.52, -.5, { nome: "Cartão do jogo", mover: (v) => [0, 0, -3 * suave(0, .34, v)] }), 0, -2.62);
    const nivel = camada(.9, 1, { nome: "Placa-mãe" }), p = k.placa(nivel, 4.06, 6.7, 0, .16, { semente: 90, verde: "#1f5a44", claro: "#3a8266" }), K = "capacitores", usar = { ...p, T: -.44, usar: () => {} }; encaixeDeCartao(k, nivel, usar, 0, -.38, -.8);
    [["HuC6280", "7,16 MHz", .84, .84, -1.1, -1.7, "processador", 4], ["HuC6270", "VÍDEO", .84, .84, .1, -1.7, "video", 4], ["HuC6260", "CORES", .7, .7, 1.24, -1.72, "cores", 4]].forEach((c) => p.chip(...c)); p.chip("RAM", "8 KB", .8, .42, -1.1, -.72, "ram", 2); p.chip("VRAM", "64 KB", .8, .42, .1, -.72, "memoria", 2);
    // A parte da energia e da luz da tela: é aqui que os capacitores vazam
    p.transformador(1.42, -.6, .5, "luz"); caixa(nivel, .9, .3, .62, metal("#c3c7cc", .34), -1.42, p.T, .12, "conversor", .03); letreiro(nivel, "5V", .17, "#3a3f47", -1.42, p.T + .305, .12, { peso: 800 }).userData.peca = "conversor"; p.usar(-1.42, .12, 1.1, .8); p.chip("SOM", "AMPLIF", .56, .4, .9, .32, "som", 2); [[-.6, -.02], [-.28, -.02], [.04, -.02], [.36, -.02], [-.6, .34], [-.28, .34], [.04, .34], [1.5, .16], [1.5, .5], [-.44, .7], [-.1, .7]].forEach(([x, z]) => p.capacitor(x, z, .115, .22, K));
    [[-1.34, 1.3], [1.02, 1.5], [1.7, 1.2]].forEach(([x, z], i) => { const r = i ? .2 : .13, lista = i ? [[0, 0]] : [[0, -.28], [0, .28], [-.28, 0], [.28, 0]]; repetir(nivel, gTubo(r, .012), metal("#e2b85a", .3), lista.map(([u, v]) => [x + u, .072, z + v])); p.usar(x, z, i ? .5 : 1, i ? .5 : 1); }); [-.84, .5].forEach((x) => { caixa(nivel, .44, .16, .22, metal("#c3c7cc", .34), x, p.T, 2.2, null, .02); p.usar(x, 2.2, .5, .3); }); p.espalhar(30); falante(camada(1.02, 1, {}), -.42, 0, .62, .46, "falante");

    const tela = camada(1.34, 2.6, { nome: "Tela" }), T = "tela"; caixa(tela, 2.94, .1, 2.34, metal("#c5cad1", .34), 0, 0, TZ, null, .03); tubo(tela, .055, 2.5, luz("#f4f8ff", 1.3), 1.25, .13, TZ + 1.08, "lampada").rotation.z = Math.PI / 2; caixa(tela, 2.72, .05, 2.02, liso("#070709", .08), 0, .1, TZ - .06, T, .01); inteira(visor(tela, 2.3, 1.73, telaPropria(), 0, .156, TZ - .02, T));

    // A frente: a moldura grande da tela, o direcional redondo e os botões
    const frente = camada(.94, 4.2, { nome: "Frente" }), Y = ALTO - .94, R = null; laje(frente, comFuros(corpo(), corpo(.13)), Y - .2, m, 0, 0, 0, R, .012); laje(frente, comFuros(corpo(), janela()), .22, m, 0, Y - .24, 0, R, .11, 5); laje(frente, comFuros(moldura(), moldura(.12)), .1, m, 0, Y - .05, 0, R, .045, 4); laje(frente, comFuros(moldura(.11), janela()), .05, liso("#101114", .16), 0, Y - .03, 0, R, .012);
    laje(frente, comFuros(redondo(2.66, 2.12, .12, 0, TZ), janela()), .03, plastico("#2a2b30", .4), 0, Y + .012, 0, R, .012, 3); letreiro(frente, "NEC", .17, LETRA, 1.5, Y + .026, TZ - 1.24, { peso: 900, espaco: 1 }); letreiro(frente, "PC Engine GT", .25, LETRA, -.84, Y + .026, TZ + 1.28, { peso: 800, italico: true });
    repetir(frente, gCaixa(1.5, .02, .05, .01), vao, [0, 1, 2, 3, 4].map((i) => [-.42, Y - .025, .1 + i * .13])); tubo(frente, .64, .02, vao, -1.34, Y - .03, 1.3); tubo(frente, .6, .12, tecla, -1.34, Y - .05, 1.3, null, .6, .04); [[1, .3], [.3, 1]].forEach(([w, d]) => caixa(frente, w, .07, d, tecla, -1.34, Y + .05, 1.3, null, .03)); tubo(frente, .13, .008, vao, -1.34, Y + .119, 1.3);
    [[1.02, 1.5, "II"], [1.7, 1.2, "I"]].forEach(([x, z, n]) => { tubo(frente, .33, .02, vao, x, Y - .03, z); tubo(frente, .29, .14, tecla, x, Y - .04, z, null, .29, .06); letreiro(frente, n, .2, LETRA, x - .1, Y - .01, z - .48, { peso: 800 }); }); laje(frente, redondo(.5, .74, .05, 0, 1.44), .02, plastico("#c9cad0", .5), 0, Y - .03, 0, null, .005); ["Hu", "CARD"].forEach((t, i) => letreiro(frente, t, i ? .13 : .22, "#33343a", 0, Y - .006, 1.34 + i * .24, { peso: 900 }));
    [[-.84, "II"], [.5, "I"]].forEach(([x, n]) => { laje(frente, redondo(.52, .28, .14, x, 2.2), .02, vao, 0, Y - .03, 0, null, 0); caixa(frente, .22, .1, .2, tecla, x - .08, Y - .04, 2.2, null, .03); letreiro(frente, n, .15, LETRA, x, Y - .01, 1.94, { peso: 800 }); }); repetir(frente, gTubo(.025, .008), plastico(LETRA, .5), Array.from({ length: 12 }, (_, i) => [-.29 + (i % 3) * .12, Y - .014, 2.02 + Math.floor(i / 3) * .12]));
    [[-.54, "SELECT"], [.2, "RUN"]].forEach(([x, t]) => { laje(frente, redondo(.5, .22, .11, x, 2.84), .01, vao, 0, Y - .02, 0, null, 0); laje(frente, redondo(.43, .16, .08, x, 2.84), .1, tecla, 0, Y - .05, 0, null, .03); letreiro(frente, t, .11, LETRA, x, Y - .01, 3.1, { peso: 700 }); });
    caixa(frente, .5, .14, .2, plastico("#2f9c58", .36, .03), -1.36, .5, -F + .02, null, .04); tubo(frente, .32, .12, preto, W - .04, .5, .34, null, .32, .03).rotation.z = Math.PI / 2; tubo(frente, .13, .03, metal("#c9ccd1", .3), W + .02, .5, -.5).rotation.z = -Math.PI / 2; caixa(frente, .03, .2, 1, vao, W, .42, -2.5, null, .01);
    return { semTv: true, saida: [0, .5, -F], piso: [LARG, PROF], pisoEmPe, pose, largo: 9.4, alto: 9.8, abre: 5.8, centro: 3.3, sobe: .3 };
  },
  legenda: "Na tela fica assim",
  sobre: "Não é uma versão menor: ele usa os mesmos cartões do console de mesa. Era o portátil mais potente da época e um dos mais caros. Nos Estados Unidos se chamava TurboExpress e ganhou o apelido de \"Rolls-Royce dos portáteis\".",
  ficha: [["Lançamento", "1º de dezembro de 1990, no Japão"], ["Preço", "44.800 ienes"], ["Tela", "Colorida, de 2,6 polegadas, com luz"], ["Pilhas", "6 AA, para umas 3 horas"], ["Mudou", "Virou portátil e, com um acessório, até TV"]],
  dentro: ["De cima para baixo: a frente, a tela, a placa-mãe, o cartão do jogo, a carcaça de trás e as pilhas.", "São os mesmos chips do PC Engine de mesa, apertados em uma placa estreita. O cartão entra por cima, atrás da tela."],
  defeitos: [
    { titulo: "O som some ou sai bem baixinho", nome: "Capacitores", falha: "Vazaram", peca: "capacitores", tela: "mudo", texto: "É só questão de tempo: todos os capacitores dele vazam. O primeiro sinal é o som, que vai ficando fraco até sumir.", conserto: "Troque todos, não só os do som, e limpe o líquido que escorreu. Sem isso, ele estraga as trilhas da placa." },
    { titulo: "A tela fica escura", nome: "Transformador da luz", falha: "Morreu com o vazamento", peca: "luz", tela: "fraco", texto: "Ele acende a lâmpada atrás da tela. O líquido dos capacitores ao lado entra nele e acaba com a peça.", conserto: "Só trocando a peça, tirada de outro aparelho ou refeita. Muita gente aproveita e coloca uma tela nova, com luz de LED." },
    { titulo: "Há pontinhos parados na tela", nome: "Tela", falha: "Pontos mortos", peca: "tela", tela: "mortos", texto: "Telas coloridas assim eram novidade. Muitos aparelhos já saíam da caixa com alguns pontos que nunca mudam de cor.", conserto: "Os pontos não têm conserto. Hoje existem telas modernas que entram no lugar da antiga." },
    { titulo: "Ele não liga nem com pilhas novas", nome: "Conversor de força", falha: "Queimou", peca: "conversor", tela: "apagado", texto: "Ele transforma a força das pilhas nos 5 volts do console. Com capacitores ruins por perto, trabalha forçado até parar.", conserto: "Troque primeiro os capacitores. Se não voltar, um técnico coloca um conversor novo no lugar." },
    { titulo: "Seis pilhas acabam em três horas", nome: "Pilhas", falha: "Gasto alto", peca: "pilhas", tela: "piscando", texto: "A luz da tela e os chips de console de mesa gastam muito. Não é defeito: ele sempre foi assim.", conserto: "Use pilhas recarregáveis ou a fonte. E tire as pilhas antes de guardar, para elas não vazarem lá dentro." },
    { ...encaixe, titulo: "O jogo não abre", tela: "blocos", texto: "O cartão entra por cima, e a poeira do bolso cai direto no encaixe. Com os contatos sujos, o jogo trava ou nem aparece." },
  ],
};
