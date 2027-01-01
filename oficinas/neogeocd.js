// Neo Geo CD, de 1994: os mesmos jogos, agora em discos. Uma caixa quadrada e pesada, com gomos dos lados e a tampa que abre na mão.
import { Group, Shape, circulo, comFuros, curvas, redondo, rotuloDisco } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { estriado } from "../pecas-antigas.js";
import { osso4NaMesa } from "../controles-snk.js";
import original, { quinze } from "./neogeo.js";

const H = 2.44, C = .6, DZ = .22, R = 1.67, PX = 1.48; // DZ: o meio do disco. R: o raio dele. PX: as tomadas do controle
/** Contorno: gomos dos lados, frente arredondada e dois recortes para as tomadas. f encolhe por igual. */
const corpo = (f = 0) => {
  const X = 4.3 - f, Z = 4.3 - f, r = .5, s = new Shape(), onda = (z) => (z > -3.5 && z < .1 ? .1 * Math.abs(Math.sin((z + 3.5) / .6 * Math.PI)) - .1 : 0), lado = Array.from({ length: 73 }, (_, i) => -3.55 + i * .051); s.moveTo(-X + r, Z); s.lineTo(X - r, Z); s.quadraticCurveTo(X, Z, X, Z - r); lado.forEach((z) => s.lineTo(X + onda(z), -z)); s.lineTo(X, -3.3); s.bezierCurveTo(X, -3.8, 3.6 - f, -Z, 2.7, -Z);
  [[2.07 + f, .89 - f], [-.89 + f, -2.07 - f]].forEach(([a, b]) => { s.lineTo(a, -Z); s.lineTo(a, f - 3.34); s.lineTo(b, f - 3.34); s.lineTo(b, -Z); }); s.lineTo(-2.7, -Z); s.bezierCurveTo(f - 3.6, -Z, -X, -3.8, -X, -3.3); lado.reverse().forEach((z) => s.lineTo(-X - onda(z), -z)); s.lineTo(-X, Z - r); s.quadraticCurveTo(-X, Z, -X + r, Z); return s;
};
const tampa = (f = 0) => curvas([-2.35 + f, 2 - f], [2.35 - f, 2 - f], [2.35 - f, f * .6 - 2.24], [1.6, f - 2.84, -1.6, f - 2.84, f - 2.35, f * .6 - 2.24], [f - 2.35, 2 - f]);
const concha = (f = 0) => curvas([f * 2 - 3, -2.42], [-2.44, -2.47 - f * .2], [-1.66, -3.04 - f, 1.66, -3.04 - f, 2.44, -2.47 - f * .2], [3 - f * 2, -2.42], [1.9, f - 3.36, -1.9, f - 3.36, f * 2 - 3, -2.42]);
const grelha = () => redondo(4.6, 1.44, .06, 0, -3.3), tecla = (r = .37) => circulo(r, -3.1, 3.3);

/** Leitor de CD da SNK: chapa, lente nos trilhos, eixo e a chave da tampa. */
export function leitorDeCD(k, pai, dz, { w = 4.5, d = 4.1, motor = true } = {}) {
  const { caixa, tubo, laje, plastico, metal } = k, q = new Group(), preto = plastico("#151517", .5, .05); q.position.set(0, 0, dz); pai.add(q); laje(q, comFuros(redondo(w, d, .25), redondo(1.9, 1.5, .16, .9, 0)), .09, plastico("#3b3c42", .5, .1), 0, 0, 0, null, .02); k.leitorOtico(q, .46, -.1, 0, 1.56, "trilho", "lente"); tubo(q, .36, .14, preto, 0, .09, 0, "eixo", .42, .03); tubo(q, .25, .18, metal("#d9dce1", .22), 0, .2, 0, "eixo", .27, .04);
  [[-1.06, .86, .3, 20], [-.52, 1.06, .19, 13]].forEach(([x, z, r, n]) => { laje(q, estriado(r, n, .05), .07, plastico("#f0ece0", .4, .03), x, .1, z, "engrenagem", .01); tubo(q, .06, .12, metal("#8e939b", .3), x, .1, z, "engrenagem"); }); if (motor) tubo(q, .28, .15, metal("#b9bdc4", .3), -1.56, .09, 1.06, "motor", .28, .03); k.parafusos(q, [[-w / 2 + .24, -d / 2 + .24], [w / 2 - .24, -d / 2 + .24], [-w / 2 + .24, d / 2 - .24], [w / 2 - .24, d / 2 - .24]], .09);
  caixa(q, .42, .18, .26, preto, w / 2 - .34, .09, -1.1, "chave", .03); caixa(q, .12, .18, .1, plastico("#e9e6de", .4), w / 2 - .34, .25, -1.1, "chave", .02); return q;
}
/** Placa dos modelos de CD: os chips do Neo Geo e a memória grande, que faz o papel do cartucho. */
export function placaDeCD(k, nivel, { w, d, z = 0, semente, portas, verde = "#1f5a3a", claro = "#3a8a5c", fonte = true }) {
  const { caixa, tubo, plastico, metal } = k, p = k.placa(nivel, w, d, 0, z, { semente, verde, claro }), T = p.T, preto = plastico("#141416", .5, .04), B = z - d / 2, F = z + d / 2; portas.forEach(([x, zp], i) => { quinze(k, nivel, x, T + .24, zp, i ? "entrada2" : "controle"); p.usar(x, zp - .5, 1.6, 1.2); });
  [["68000", "12 MHz", 2, .58, -w / 2 + 1.5, B + 2.4, "processador", 2], ["Z80A", "4 MHz", 1.3, .4, -w / 2 + 1.15, B + 3.3, "z80", 2], ["SOM", "YM2610", 1.4, .44, -w / 2 + 1.2, B + 4.1, "som", 2], ["LSPC2", "VÍDEO", .8, .8, .1, B + 2.5, "video", 4], ["CD", "CONTROLE", .74, .74, .1, B + 3.8, "cd", 4]].forEach((c) => p.chip(...c)); for (let i = 0; i < 8; i++) p.chip("DRAM", "", .74, .34, w / 2 - 1.66 + (i % 2) * .96, B + 2.06 + Math.floor(i / 2) * .6, "memoria", 2);
  caixa(nivel, .7, .5, .6, preto, -w / 2 + .9, T, B + .42, "tomada", .04); tubo(nivel, .22, .07, metal("#b9bdc4", .32), -w / 2 + .9, T + .26, B + .1, "tomada").rotation.x = -Math.PI / 2; p.usar(-w / 2 + .9, B + .4, .9, .9); if (fonte) { caixa(nivel, .5, .5, .12, preto, -w / 2 + 2, T + .06, B + .6, "regulador", .02); caixa(nivel, .5, .74, .05, metal("#c2c6cc", .3), -w / 2 + 2, T + .06, B + .5, "regulador", .01); p.usar(-w / 2 + 2, B + .6, .8, .6); }
  [-.2, .6].forEach((x, i) => { caixa(nivel, .6, .46, .56, preto, x, T, B + .4, "saida", .04); tubo(nivel, .2, .07, metal("#b9bdc4", .32), x, T + .24, B + .1, "saida").rotation.x = -Math.PI / 2; p.usar(x, B + .4, .8, .9); }); [[1.5, B + .5], [1.9, B + .5], [2.3, B + .5], [1.5, B + 1], [1.9, B + 1], [2.3, B + 1]].forEach(([x, c]) => p.capacitor(x, c, .14, .3, "audio")); p.chip("SOM", "4558", .5, .32, 1.1, B + 1.5, "audio2", 2); [[-w / 2 + 2.7, B + .5], [-w / 2 + .5, B + 1.4], [-w / 2 + 1, B + 1.4], [w / 2 - .5, F - 1.2]].forEach(([x, c]) => p.capacitor(x, c, .15, .36, null)); p.espalhar(70); return p;
}
/** O rótulo do disco, igual nos dois modelos. */
export const disco = (k, camada, dz) => k.disco(camada, R, rotuloDisco("torneio", 13.5, "THE KING OF FIGHTERS '98", "NEO GEO CD", "#14122a", "#ffd23a"), 0, 0, dz);

export default {
  ...original,
  controle: osso4NaMesa,
  montar(kit) {
    const k = modernas(kit), { camada, laje, repetir, caixa, tubo, plastico, liso, borracha, gTubo, gCaixa } = k, m = plastico("#1e1f22", .48, .13), escuro = plastico("#131416", .56, .1), vao = liso("#060607", .95), LETRA = "#d6d4cc", y = H - C, sai = (q) => { q.castShadow = false; return q; };
    const fundo = camada(0, -2, { nome: "Base" }); laje(fundo, corpo(.07), .12, m, 0, 0, 0, null, .04, 3); laje(fundo, comFuros(corpo(.07), corpo(.2)), C - .1, m, 0, .08, 0, null, .02); repetir(fundo, gTubo(.3, .1), borracha("#0c0c0e"), [[-3.4, -3.4], [3.4, -3.4], [-3.4, 2.6], [3.4, 2.6]].map(([x, z]) => [x, -.05, z]));
    placaDeCD(k, camada(.34, .7, { nome: "Placa-mãe" }), { w: 7.9, d: 7, z: -.5, semente: 94, portas: [[-PX, 3.42], [PX, 3.42]] }); leitorDeCD(k, camada(1.22, 2.9, { nome: "Leitor de CD" }), DZ);
    const casca = camada(C, 6.3, { nome: "Carcaça" }); laje(casca, comFuros(corpo(), corpo(.14)), y - .2, m, 0, 0, 0, null, .012); laje(casca, comFuros(corpo(), tampa(-.05), concha(), grelha(), tecla(.42)), .26, m, 0, y - .26, 0, null, .055, 3); laje(casca, comFuros(tampa(-.02), circulo(1.95, 0, DZ)), .07, escuro, 0, y - .62, 0, null, .012); laje(casca, concha(-.06), .05, escuro, 0, y - .34, 0, null, 0);
    laje(casca, grelha(), .04, vao, 0, y - .3, 0, null, 0); repetir(casca, gCaixa(4.6, .09, .13, .03), m, [0, 1, 2, 3, 4].map((i) => [0, y - .2, -3.86 + i * .28])); tubo(casca, .36, .16, plastico("#8c8f96", .36, .05), -3.1, y - .12, 3.3, null, .36, .05); sai(k.letreiro(casca, "POWER", .12, LETRA, -3.1, y + .006, 2.72, { peso: 700, espaco: 1 })); tubo(casca, .07, .02, k.luz("#ff3a2a", 1.8), 0, y - .004, 3.72);
    disco(k, camada(C + y - .5, 7.5, { nome: "CD" }), DZ);
    const cima = camada(H - .24, 9.1, { nome: "Tampa do CD" }); laje(cima, tampa(), .34, m, 0, 0, 0, null, .09, 5); tubo(cima, .5, .1, escuro, 0, -.07, DZ, null, .46, .03); [["SNK", .24, -1.06, 900, 2], ["NEO GEO CD", .46, -.5, 700, 3], ["COMPACT DISC ENTERTAINMENT SYSTEM", .12, -.1, 700, 1], ["ABRIR", .11, 2.16, 700, 2]].forEach(([t, h, z, peso, espaco]) => sai(k.letreiro(cima, t, h, LETRA, 0, .346, z, { peso, espaco })));
    return { saida: [-.2, .68, -4.1], porta: [-PX, .66, 3.44], piso: [8.6, 8.6], inteiro: true, largo: 13, alto: 6, abre: 12.6, centro: 1.3, sobe: 3.4 };
  },
  sobre: "Os mesmos jogos, em CDs bem mais baratos que os cartuchos. O problema era a espera: o leitor é lento, e uma luta podia levar de 30 segundos a um minuto para começar.",
  ficha: [["Lançamento", "1994, no Japão; 1996 nos Estados Unidos"], ["Preço", "49.800 ienes"], ...original.ficha.slice(2, 3), ["Jogo", "Vem em CD, e a música também"], ["Mudou", "Troca o cartucho pelo CD"]],
  dentro: ["De cima para baixo: a tampa, o CD, a carcaça, o leitor, a placa-mãe e a base.", "Os chips são os do Neo Geo de cartucho. Ele ganhou uma memória grande, onde o jogo do CD fica guardado durante a luta."],
  defeitos: [
    { titulo: "A luta demora demais para começar", nome: "Leitor de CD", falha: "Não é defeito", peca: "motor", tela: "carregando", texto: "O leitor gira na velocidade de um CD de música. A cada luta ele troca quase tudo o que está na memória, e isso leva tempo.", conserto: "Não há o que consertar: todos são assim. O CDZ, que veio depois, lê duas vezes mais rápido." },
    { titulo: "O CD gira, e aparece um erro", nome: "Lente do leitor", falha: "Suja ou fraca", peca: "lente", tela: "aviso", aviso: ["ERRO 0001"], texto: "O erro 0001 quer dizer que ele não leu o disco. Quase sempre é poeira na lente ou risco no CD.", conserto: "Limpe a lente com um cotonete seco e teste outro disco. Se não voltar, dá para trocar a lente." },
    { titulo: "A música sumiu, mas os golpes fazem barulho", nome: "Capacitores do som", falha: "Secaram", peca: "audio", tela: "mudo", texto: "A música toca direto do CD e passa por estas pecinhas. O barulho dos golpes vem de outro chip, e por isso continua.", conserto: "Troque todos de uma vez. São baratos, mas precisam de solda e de cuidado com o lado certo." },
    { titulo: "Fechei a tampa e nada acontece", nome: "Chave da tampa", falha: "Contato sujo", peca: "chave", tela: "aviso", aviso: ["COLOQUE", "UM DISCO"], texto: "Esta chavinha avisa que a tampa está fechada. Se ela falha, o console acha que está aberta e não gira o CD.", conserto: "Limpe com limpa-contatos e veja se a tampa aperta a chavinha até o fim." },
    { titulo: "O direcional não vai para um lado", nome: "Entrada do controle", falha: "Chavinha gasta no controle", peca: "controle", tela: "controle", texto: "O direcional redondo estala porque tem chavinhas dentro. Com o uso, uma delas para de funcionar.", conserto: "Teste o controle na outra entrada. Se o defeito for junto, é a chavinha dele, e dá para trocar." },
    { titulo: "Ele não dá sinal de vida", nome: "Entrada de força", falha: "Não chega energia", peca: "tomada", tela: "apagado", texto: "Ele usa uma fonte só dele, com mais de uma voltagem no mesmo plugue. Fonte errada ou plugue frouxo, e nada acende.", conserto: "Meça a fonte antes de abrir o console. Se ela estiver boa, a solda desta tomada é a próxima suspeita." },
  ],
};
