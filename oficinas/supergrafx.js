// SuperGrafx, de 1989: a versão turbinada do PC Engine, com cara de motor de carro.
import { Group, circulo, comFuros, curvas, redondo } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas } from "../pecas-antigas.js";
import original, { cartao, encaixeDeCartao, saiDoCanal, tomadaRedonda } from "./pcengine.js";
import coregrafx from "./coregrafx.js";
import { TorusGeometry } from "../lib/three.js";

const B = 2.72, W = 6.2, ZF = 4.3, ZB = -2.7, F = 5, H = 2.6, HL = 1.66, C = .8, VZ = -1.34, VL = 2.46; // B: metade do bloco do meio. W: metade da largura toda. H e HL: altura do meio e dos lados. VZ e VL: o vão do cartão
const planta = (f = 0) => curvas([-B + f, -F + f], [B - f, -F + f], [B - f, -ZF + f], [W - .3 - f, -ZF + f], [W - f, -ZF + .3 + f], [W - f, -ZB - .2 - f], [W - .2 - f, -ZB - f], [B - f, -ZB - f], [B - f, F - f], [-B + f, F - f], [-B + f, -ZB - f], [-W + .2 + f, -ZB - f], [-W + f, -ZB - .2 - f], [-W + f, -ZF + .3 + f], [-W + .3 + f, -ZF + f], [-B + f, -ZF + f]);
const [controle, encaixe] = original.defeitos, [listras, regulador] = coregrafx.defeitos;

export default {
  ...original,
  controle: coregrafx.controle,
  montar(kit) {
    const k = modernas(kit), v = antigas(k), { camada, laje, repetir, caixa, tubo, plastico, liso, metal, borracha, letreiro, gCaixa, gTubo } = k, m = plastico("#3f4147", .5, .1), claro = plastico("#484a51", .46, .08), vao = liso("#070708", .95), preto = plastico("#17181b", .5, .05), LADOS = [-1, 1];
    const fundo = camada(0, -2, { nome: "Base" }); laje(fundo, planta(.08), .12, m, 0, 0, 0, null, .05, 3); laje(fundo, comFuros(planta(.08), planta(.22)), C - .1, m, 0, .08, 0, null, .02); repetir(fundo, gTubo(.3, .1), borracha("#0c0c0e"), [[-5.4, -2], [5.4, -2], [-5.4, 3.5], [5.4, 3.5], [0, 4.4], [0, -4.3]].map(([x, z]) => [x, -.05, z])); repetir(fundo, gTubo(.2, .6), m, [[-5.4, -1.2], [5.4, -1.2], [-5.4, 2.9], [5.4, 2.9]].map(([x, z]) => [x, .11, z]));

    // A placa em T: o encaixe fica no pedaço de trás, e os chips de imagem vêm em dobro
    const nivel = camada(.94, 1.1, { nome: "Placa-mãe" }), cor = { verde: "#2b5f4a", claro: "#47866c" }, q = k.placa(nivel, 4.9, 2.4, 0, -3.6, { semente: 9, ...cor }), p = k.placa(nivel, 11.4, 6.3, 0, .82, { semente: 89, ...cor }), Y = H - .46 - .94; encaixeDeCartao(k, nivel, q, 0, Y, -3.5); q.espalhar(8); tomadaRedonda(k, nivel, p, 4.95, .4, ZF + .03);
    [["HuC6280", "7,16 MHz", .92, .92, -3.9, .5, "processador", 4], ["HuC6270", "VÍDEO 1", .92, .92, -1.5, .5, "video", 4], ["HuC6270", "VÍDEO 2", .92, .92, 0, .5, "video", 4], ["HuC6202", "CAMADAS", .78, .78, 1.45, .46, "camadas", 4], ["HuC6260", "CORES", .78, .78, 2.85, .46, "cores", 4]].forEach((c) => p.chip(...c)); [-4.6, -3.95, -3.3, -2.65].forEach((x) => p.chip("RAM", "8 KB", .5, .94, x, 2.1, "ram", 2)); [-1.5, -.8, -.1, .6].forEach((x) => p.chip("VRAM", "32 KB", .5, .94, x, 2.1, "memoria", 2)); p.chip("74HC", "", .5, .24, 2.1, 2, null, 2);
    caixa(nivel, .9, .6, .46, metal("#c3c7cc", .34), -4.2, p.T, -1.8, "chave", .03); caixa(nivel, .34, .98, .24, plastico("#2f9c58", .34, .03), -4.3, p.T + .5, -1.8, "chave", .03); p.usar(-4.2, -1.8, 1.1, .7); caixa(nivel, .56, .46, .6, preto, -5.2, p.T, -2.1, "tomada", .04); tubo(nivel, .16, .1, metal("#c9ccd1", .3), -5.2, p.T + .24, -2.44, "tomada").rotation.x = -Math.PI / 2; p.usar(-5.2, -2, .8, .8);
    caixa(nivel, .74, .5, .6, preto, 4.5, p.T, -2.1, "saida", .04); const s = new Group(); s.position.set(4.5, p.T + .26, -2.4); s.rotation.x = -Math.PI / 2; nivel.add(s); tubo(s, .25, .3, metal("#c9ccd1", .28), 0, 0, 0, "saida"); tubo(s, .21, .02, vao, 0, .3, 0, "saida"); p.usar(4.5, -2.1, .9, .8); v.dissipador(nivel, p, -2.6, -1.2, { w: 1.4, h: .5, d: .6, peca: "regulador" });
    [[2.2, -1.5], [2.7, -1.5], [3.2, -1.5], [3.7, -1.5], [2.45, -1.05], [2.95, -1.05], [3.45, -1.05]].forEach(([x, z]) => p.capacitor(x, z, .15, .34)); [[-5, 3.3], [4.6, 1.6], [-.6, -1.4]].forEach(([x, z]) => p.capacitor(x, z, .15, .34, null)); p.espalhar(60);
    // As trilhas atrás do encaixe, amassadas pelo pino da tampa
    const amassado = liso("#c98a3a", .5); laje(nivel, circulo(.44, 0, -4.22), .014, liso("#16302a", .85), 0, .071, 0, "trilhas", .003); repetir(nivel, gCaixa(.08, .018, .84, .003), amassado, [-.27, -.09, .09, .27].map((x, i) => [x, .08, -4.22 + (i % 2) * .07, i * .16 - .24]), "trilhas");

    const casca = camada(C, 3.4, { nome: "Carcaça" }), h = HL - C, y = H - C; laje(casca, comFuros(planta(), planta(.15)), h, m, 0, 0, 0, null, .012); LADOS.forEach((l) => laje(casca, redondo(W - B + .1, ZF - ZB, .2, l * (W + B - .1) / 2, (ZF + ZB) / 2), .16, m, 0, h - .12, 0, null, .06, 3));
    // Os "cilindros" do motor, três de cada lado, com a tampa redonda na ponta
    LADOS.forEach((l) => [.2, 1.66, 3.12].forEach((z) => { const t = tubo(casca, .46, W - B - .84, claro, l * (B - .02), h - .2, z, null, .46, .05); t.rotation.z = -l * Math.PI / 2; tubo(casca, .62, .34, claro, l * 5.34, h - .02, z, null, .64, .08); k.por(casca, new TorusGeometry(.44, .03), vao, l * 5.34, h + .32, z).rotation.x = Math.PI / 2; }));
    LADOS.forEach((l) => { caixa(casca, W - B + .04, .74, 1.3, m, l * (W + B) / 2, h - .04, ZB + .66, null, .1); repetir(casca, gCaixa(1.7, .07, .1, .03), m, [0, 1].map((i) => [l * 3.9, h + .02, -.94 + i * .34])); }); caixa(casca, .74, .03, .36, vao, -4.2, h + .69, -1.8, null, .01);
    // O bloco do meio: o vão do cartão, as nervuras e os quatro parafusos grandes
    const vaoCartao = (f = 0) => redondo(VL + f, 2.3 + f, .06, 0, VZ); laje(casca, comFuros(redondo(2 * B, F - ZB, .12, 0, (F + ZB) / 2), vaoCartao()), y - h + .1, m, 0, h - .1, 0, null, .07, 4); laje(casca, redondo(VL + .1, 2.4, .05, 0, VZ), .06, m, 0, y - .56, 0, null, .01); caixa(casca, 2.34, .22, .06, vao, 0, y - .46, VZ - 1.14, null, .01); repetir(casca, gCaixa(.05, .05, 1.9, .015), m, Array.from({ length: 11 }, (_, i) => [(i - 5) * .2, y - .51, VZ + .1]));
    caixa(casca, 2 * B, y - h + .18, ZB + F - .05, m, 0, h - .1, (ZB - F) / 2, null, .1); repetir(casca, gCaixa(.14, .1, 7.2, .035), claro, LADOS.flatMap((l) => [0, 1, 2, 3].map((i) => [l * (1.46 + i * .33), y - .03, 1.14]))); repetir(casca, gCaixa(.14, y - .1, .08, .03), claro, LADOS.flatMap((l) => [0, 1, 2, 3].map((i) => [l * (1.46 + i * .33), .06, F + .01])));
    LADOS.forEach((l) => [-.6, 3.5].forEach((z) => { tubo(casca, .46, .16, claro, l * 1.96, y + .02, z, null, .5, .06); tubo(casca, .24, .02, vao, l * 1.96, y + .17, z); k.por(casca, new TorusGeometry(.33, .035), vao, l * 1.96, y + .18, z).rotation.x = Math.PI / 2; }));
    laje(casca, redondo(2.3, 4.5, .1, 0, 2.5), .05, plastico("#34363b", .44, .06), 0, y - .02, 0, null, .02); [["SUPER", 1.02, -.18, 2.3, 2], ["GRAFX", .5, .62, 1.7, 2], ["PC Engine", .3, -.1, 4.44, 0]].forEach(([t, a, x, z, e], i) => { const r = letreiro(casca, t, a, "#48a8ea", x, y + .036, z, { peso: 900, espaco: e, italico: i === 2 }); if (i < 2) r.rotation.z = Math.PI / 2; });
    k.frontal(casca, circulo(.38), .03, preto, 4.95, .54, ZF - .004, null, .01); k.frontal(casca, redondo(1.4, .5, .05), .05, claro, 3.66, .44, ZF - .01, null, .02); [[-5.2, .6], [4.5, .6]].forEach(([x, w]) => k.frontal(casca, redondo(w, .5, .05), .03, vao, x, .46, ZB - .02, null, .01));
    cartao(k, camada(H - .46, 5.6, { nome: "Cartão do jogo", mover: saiDoCanal(5.6, .9) }), 0, -2.02);
    k.fonteDeFora(camada(0, 0, { solta: true }), 11, -3.2, -.3, { w: 2.1, h: 1.7, d: 2.8, etiqueta: "#c9c5ba", linhas: ["SUPERGRAFX", "ENTRADA 100V 50/60Hz", "SAÍDA 9V"], acesa: null, cabo: [[-5.2, 1.2, -2.9], [-5.3, .5, -3.8], [-4, .12, -4.6], [0, .12, -5.9], [6, .12, -5.6], [10.4, .5, -4.6]], parede: [[11.6, .4, -4.6], [13, .12, -5.4], [14.2, .12, -5.8], [14.8, -.5, -7.4]] });
    return { saida: [4.5, 1.3, ZB], porta: [4.95, 1.34, ZF], piso: [W * 2, F * 2], inteiro: true, largo: 14.4, alto: 6, abre: 8, centro: 1.3, sobe: 1.9 };
  },
  sobre: "Saiu no mesmo dia do CoreGrafx, com o dobro de chips de imagem e quatro vezes mais memória. Parecia o futuro, mas só cinco jogos foram feitos só para ele. Vendeu uns 75 mil.",
  ficha: [["Lançamento", "8 de dezembro de 1989, no Japão"], ["Processador", "HuC6280 de 7,16 MHz"], ["Memória", "32 KB, quatro vezes a do PC Engine"], ["Vendidos", "Cerca de 75 mil"], ["Mudou", "Dois chips de imagem e visual de motor"]],
  dentro: ["De cima para baixo: o cartão do jogo, a carcaça, a placa-mãe e a base.", "São dois chips de imagem iguais, e um terceiro que junta o desenho dos dois. Ele também roda os jogos do PC Engine."],
  defeitos: [
    { titulo: "Ele trava ou nem liga", nome: "Trilhas atrás do encaixe", falha: "Amassadas pela tampa", peca: "trilhas", tira: "encaixe", tela: "parado", texto: "A tampa tem um pino de plástico logo atrás do encaixe do cartão. Cada vez que você aperta ali, ele amassa a placa.", conserto: "Abra e corte um pouco do pino, para ele não encostar mais. Se alguma trilha já partiu, um fio fino refaz a ligação." },
    { titulo: "A imagem escurece e o som some", nome: "Capacitores", falha: "Vazaram", peca: "capacitores", tela: "fraco", texto: "Os capacitores desta época vazam um líquido que come a placa. Aqui todos costumam estar ruins.", conserto: "Troque todos e limpe bem a placa com álcool isopropílico. Quanto antes, menos trilhas para refazer." },
    { ...regulador, titulo: "Ligo e não acontece nada" },
    { ...listras, texto: "A energia do console vaza para a imagem e deixa listras fracas, de cima a baixo. Os irmãos dele têm o mesmo problema." },
    controle,
    { ...encaixe, titulo: "O jogo não abre de primeira", tela: "blocos" },
  ],
};
