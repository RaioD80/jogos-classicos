// PlayStation 5 Slim, em pé no aro de metal. Para abrir, ele sai do suporte e deita. O leitor é uma peça que sai inteira.
import { Shape, redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica } from "../pecas-modernas.js";
import comodo from "../comodos/ps5.js";

const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const parte = (a, b, v) => Math.min(1, Math.max(0, (v - a) / (b - a))) ** 2;

// ---------- Partes que o Slim e o Pro têm iguais ----------
// Deitado, o topo do console fica à esquerda. alto: comprimento. f: meia largura das tampas brancas.
/** As tampas brancas de cada lado são duas, com um corte inclinado no meio. vao: metade do espaço entre elas. */
export function painelDuplo(alto, f, corte, vao = .06) {
  const a = alto / 2, topo = new Shape(), pe = new Shape(), i = .5;
  topo.moveTo(-a, .2); topo.bezierCurveTo(-a, f - 1, -a + .8, f, -a + 2.2, f); topo.lineTo(corte - i - vao, f - .12); topo.lineTo(corte + i - vao, -f + .06); topo.lineTo(-a + 2.4, -f); topo.bezierCurveTo(-a + .8, -f, -a, -f + 1, -a, -f + 2.4); topo.lineTo(-a, .2);
  pe.moveTo(corte - i + vao, f - .13); pe.lineTo(a - 1.6, f - .26); pe.bezierCurveTo(a - .5, f - .3, a, f - .9, a, f - 1.9); pe.lineTo(a, -f + 1.8); pe.bezierCurveTo(a, -f + .6, a - .6, -f + .1, a - 1.6, -f + .08); pe.lineTo(corte + i + vao, -f + .06); pe.lineTo(corte - i + vao, f - .13);
  return [[topo, { centro: [(corte - a) / 2, 0] }], [pe, { centro: [(corte + a) / 2, 0] }]];
}
/** Aro de metal que segura o console em pé. É vendido à parte. */
export function suporteDeMetal({ camada, tubo, laje, metal, borracha }, recua) {
  const s = camada(0, 0, { solta: true, mover: (v, total) => { const t = suave(0, .42, total); return [recua[0] * t, 0, recua[1] * t]; } }), aco = metal("#c9ccd2", .24);
  laje(s, comFuros(circulo(2.7), circulo(2.36)), .14, aco, 0, .06, 0, null, .05, 4); tubo(s, 2.6, .06, borracha("#1a1a1d"), 0, 0, 0, null, 2.66); laje(s, circulo(2.4), .05, borracha("#26262b"), 0, .06, 0, null, .01); tubo(s, .2, .3, aco, 0, .1, 0, null, .2, .05);
}
/** Fica em pé fechado e deita para abrir. */
export const deitarParaAbrir = (alto, lado, chao) => (v) => { const t = v * Math.PI / 2, s = Math.sin(t), noAr = Math.sin(v * Math.PI) * 1.8; return { rz: -t, x: -lado / 2 * s, y: (alto / 2 + chao) * s + noAr, noAr }; };

// ---------- Slim ----------
const ALTO = 13.5, LADO = 3.6, F = 3.8, CHAO = .2, XL = 3.35, ZL = .92; // F: frente do miolo preto. XL e ZL: centro do leitor.
const gola = (x, z) => .16 + .34 * parte(-1.2, -6.75, x) + .2 * parte(1.4, 4.1, z) - .05 * parte(-1.4, -4.1, z);
const barriga = (x, z) => .3 * suave(-.4, 1.2, x) * suave(-3.2, -.6, z);

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, disco, leitorOtico, placa, parafusos, plastico, liso, metal, prateado, luz, ouro, gCaixa, casca, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, fonte, hdmi, usb, rede, forca, plano } = modernas(kit);
  const branco = plastico("#ecebee", .42, .05), brilho = plastico("#f1f0f3", .16, .03), piano = liso("#0a0a0d", .08), fosco = plastico("#17171b", .55, .1), vao = liso("#040405", .95), chapa = metal("#b9bec5", .34), azul = luz("#cfe6ff", 1.6);
  const [[topo, t], [pe, e]] = painelDuplo(ALTO, 4.05, -.9);

  suporteDeMetal(kit, [7, -7.6]);

  const base = camada(0, -2.7, { nome: "Tampas brancas de baixo" });
  casca(base, topo, (x, z) => -gola(x, z), .15, brilho, 0, .82, 0, null, t); casca(base, pe, (x, z) => -gola(x, z), .15, branco, 0, .82, 0, null, e); [[-4, -2.6], [2, -2.7], [5, -2.6], [-4, 2.5], [2, 2.6], [5, 2.5]].forEach(([x, z]) => caixa(base, .8, .26, .14, branco, x, .8 - gola(x, z), z, null, .03)); letreiro(base, "PS5", .6, "#c6c5cb", 3.4, .78, .3, { peso: 800, italico: true });

  const frio = camada(.78, -1.2, { nome: "Dissipador" }), aluminio = metal("#ccd1d7", .3);
  laje(frio, comFuros(redondo(12, 6.9, .6), circulo(1.95, -4.4, 0)), .05, chapa, 0, 0, 0, null, .012); aletas(frio, 3.1, .56, 6.3, -.4, .05, 0, 22, aluminio); aletas(frio, 3.9, .56, 6.3, 3.7, .05, 0, 27, aluminio);
  [-.95, -.55, -.15, .25].forEach((d, i) => tuboDeCalor(frio, [[-1.8, .56, d * 2.8], [-.5, .56, d * 2], [.7, .62, -.4 + d], [2.1, .62, -.4 + d], [3.2, .56, d * 2.3], [5.4, .56, d * 2.8]], .14)); caixa(frio, 2.2, .16, 2.2, cobre(), 1.4, .5, -.4, null, .05); parafusos(frio, [[-5.5, -3], [5.5, -3], [-5.5, 3], [5.5, 3], [-2.2, 3.1], [-2.2, -3.1]], .05);

  const nivel = camada(1.5, .6, { nome: "Placa-mãe" }), p = placa(nivel, 8.2, 6.8, 1.9, 0, { semente: 2023, verde: "#1a2e3c", claro: "#2d596f" }), A = "apu";
  nucleo(nivel, p, "APU", "6 nm", 2.3, 1.3, -.4, A, { parte: .58 }); laje(nivel, comFuros(redondo(1.95, 1.8, .1, 1.3, -.4), redondo(1.5, 1.35, .1, 1.3, -.4)), .13, plastico("#0f0f12", .9), 0, p.T + .08, 0, A, .02); const gota = new Shape(); gota.moveTo(-.6, -.1); gota.bezierCurveTo(-.64, .44, -.26, .56, .1, .5); gota.bezierCurveTo(.5, .56, .7, .26, .62, -.1); gota.bezierCurveTo(.68, -.44, .26, -.56, -.1, -.48); gota.bezierCurveTo(-.42, -.54, -.62, -.42, -.6, -.1); laje(nivel, gota, .05, metal("#f2f5f8", .05), 1.3, p.T + .15, -.4, A, .02, 3);
  memoria(nivel, p, [[-.7, -1.4], [-.7, -.4], [-.7, .6], [3.35, -1.4], [3.35, -.4], [.8, 1.35, Math.PI / 2], [1.95, 1.35, Math.PI / 2], [1.3, -2.15, Math.PI / 2]], { nome: "GDDR6", codigo: "2 GB" });
  p.chip("SSD", "CONTROLE", 1, 1, 3.5, 1.9, null, 4); memoria(nivel, p, [[4.6, .9], [4.6, 2], [5.4, .9], [5.4, 2]], { nome: "FLASH", codigo: "SSD", w: .68, d: .9 }); p.chip("HDMI", "", .56, .56, 3.3, -2.4, null, 4); regulagem(nivel, p, [[-1.5, -2.5], [-.8, -2.5], [-1.5, 2], [-.8, 2]]);
  hdmi(nivel, 3.3, .08, -3.6, { peca: "hdmi" }); caixa(nivel, .72, .05, .5, metal("#cfd3d9", .3), 3.3, .07, -3.31, "hdmi", .01); rede(nivel, 4.6, .07, -3.55); [1.8, 2.45].forEach((x) => usb(nivel, x, .07, -3.55, { lado: -1, cor: "#3f74e6" })); p.usar(3.3, -3.3, 5, .8); miudezas(nivel, p, 140);

  const andar = camada(1.66, 2.3, { nome: "Ventoinha e fonte" });
  ventoinha(andar, 1.9, 1.2, -4.4, -.55, 0, { cor: "#1d1e22", corPas: "#2f3138", pas: 11, marca: "120 MM" }); fonte(andar, 6.6, .74, 2.3, 2.3, 0, -2.3, { linhas: ["FONTE", "100-240V  50/60Hz", "12V  29A"] }); forca(andar, 5.5, .12, -3.5, { peca: "fonte" });

  // O leitor é um módulo com tampa própria, preso por uma trava e ligado por um conector dourado
  const modulo = camada(1.7, 7, { frente: .8, nome: "Leitor de disco" }), E = "encaixe";
  laje(modulo, comFuros(redondo(5.5, 5.2, .14, XL, ZL), redondo(4.3, 3.7, .2, XL, ZL - .1)), .62, chapa, 0, 0, 0, null, .03); caixa(modulo, 4.4, .04, 3.8, fosco, XL, .04, ZL - .1, null, .01); tubo(modulo, .5, .18, metal("#c9cdd3", .2), XL - 1.05, .3, ZL - .1); tubo(modulo, .16, .14, metal("#eef0f3", .1), XL - 1.05, .47, ZL - .1); leitorOtico(modulo, XL - .05, .06, ZL - .1, 2.2, null, "lente"); plano(modulo, 1.9, .5, etiquetaTecnica(480, 130, ["LEITOR 4K ULTRA HD"], { barras: false }), XL + 1.4, .626, ZL + 2.22);
  caixa(modulo, .26, .3, 1.7, plastico("#1b1c20", .5), XL - 2.88, .1, ZL - .8, E, .03); repetir(modulo, gCaixa(.05, .2, .07, .01), ouro(), Array.from({ length: 12 }, (_, i) => [XL - 3.02, .15, ZL - 1.48 + i * .125]), E); caixa(modulo, .3, .1, .9, plastico("#4a7ac9", .4), XL - 2.86, .42, ZL + 1.4, E, .03);
  caixa(modulo, 5.4, .62, .08, fosco, XL, .4, ZL + 2.54, null, .02);
  const cd = camada(2.32, 8.3, { frente: 2.4, nome: "Disco Blu-ray" }); disco(cd, 2.26, rotuloDisco("arvoredourada", 2.6, "ELDEN RING", "BLU-RAY 4K", "#17130ce6", "#f3cf7a"), XL, 0, ZL);

  const meio = camada(.6, 4.6, { nome: "Carcaça preta" }), aro = () => comFuros(redondo(ALTO - .5, F * 2, .9), redondo(ALTO - .9, F * 2 - .4, .72));
  laje(meio, aro(), 2.05, piano, 0, 0, 0, null, .04, 3); laje(meio, comFuros(redondo(ALTO - .6, F * 2 - .1, .85), circulo(1.95, -4.4, 0), redondo(5.5, 5.2, .14, XL, ZL)), .1, fosco, 0, 1.93, 0, null, .02); [1.95, 1.4, .85].forEach((r) => laje(meio, comFuros(circulo(r), circulo(r - .08)), .08, fosco, -4.4, 1.94, 0, null, .01)); [0, 1, 2, 3].forEach((i) => { caixa(meio, 3.9, .08, .1, fosco, -4.4, 1.94, 0, null, .02).rotation.y = i * Math.PI / 4; });
  caixa(meio, 4.8, .15, .06, vao, XL, 1.68, F - .02, null, .02); [2, .02].forEach((y) => caixa(meio, 8.6, .045, .05, azul, -1.8, y, F - .01, null, .01)); [-.6, .15].forEach((x) => caixa(meio, .34, .13, .05, vao, x, .98, F - .005, null, .05)); caixa(meio, .5, .1, .06, prateado("#d5d8de"), 5.3, .98, F - .01, null, .03);
  repetir(meio, gCaixa(.1, 1.4, .05, .02), vao, Array.from({ length: 28 }, (_, i) => [-5.6 + i * .24, .32, -F])); hdmi(meio, 3.3, 1, -F + .02); rede(meio, 4.6, .92, -F + .02); forca(meio, 5.6, 1.22, -F + .02);

  const cima = camada(2.56, 10.8, { nome: "Tampas brancas de cima" }), alto = (x, z) => gola(x, z) + barriga(x, z);
  casca(cima, topo, gola, .15, brilho, 0, 0, 0, null, t); casca(cima, pe, alto, .15, branco, 0, 0, 0, null, e); letreiro(cima, "PS5", .46, "#bdbcc4", -2.6, .22, -1.5, { peso: 800, italico: true }).rotation.set(-Math.PI / 2, 0, Math.PI / 2);

  return { saida: [.2, 3.6, -F], piso: [ALTO, 8.1], pisoEmPe: [5.6, 7], pose: deitarParaAbrir(ALTO, LADO, CHAO), escala: .66, largo: 17, alto: 15.2, abre: 4, centro: 7.1, sobe: -1.2 };
}

export default {
  comodo,
  montar,
  cena: "arvoredourada",
  sobre: "No fim de 2023 o PlayStation 5 perdeu quase um terço do volume. O leitor de disco virou uma peça separada: dá para comprar o console sem ele e colocar depois.",
  ficha: [["Lançamento", "2023"], ["Processador", "AMD Zen 2, 8 núcleos de 3,5 GHz"], ["Memória", "16 GB"], ["Jogo", "Blu-ray 4K de até 100 GB"], ["Mudou", "Leitor que sai sem parafuso, 1 TB para jogos no lugar de 825 GB e quatro tampas brancas em vez de duas"]],
  dentro: [
    "De cima para baixo: as tampas brancas, o disco, o leitor, a carcaça preta, a ventoinha com a fonte, a placa, o dissipador e as tampas de baixo.",
    "O aro de metal que segura o console em pé é vendido à parte. Sem ele, o Slim fica deitado em dois pezinhos transparentes que vêm na caixa.",
  ],
  defeitos: [
    { titulo: "O leitor novo não funciona", nome: "Leitor de disco", falha: "Falta registrar pela internet", peca: "lente", tela: "aviso", aviso: ["CONECTE À INTERNET", "PARA USAR O LEITOR"],
      texto: "Cada leitor é ligado a um console só. Na primeira vez, os dois conversam com a Sony pela internet, e sem isso nenhum disco abre.",
      conserto: "Conecte o console à internet uma vez e siga o aviso na tela. Quem compra um leitor usado deve conferir isso antes de pagar." },
    { titulo: "O console diz que não tem leitor", nome: "Encaixe do leitor", falha: "Mal encaixado", peca: "encaixe", tela: "aviso", aviso: ["LEITOR DE DISCO", "NÃO ENCONTRADO"],
      texto: "O leitor é preso só por uma trava e um conector. Se ele não entrou até o clique, ou se soltou numa mudança, o console não enxerga a peça.",
      conserto: "Desligue da tomada, tire a tampa branca de baixo e empurre o leitor até ouvir o clique. Não precisa de ferramenta." },
    { titulo: "A TV fica sem sinal", nome: "Entrada HDMI", falha: "Pinos tortos ou soltos", peca: "hdmi", tela: "semsinal",
      texto: "Continua sendo o conserto mais comum. Um tombo ou um puxão com o cabo encaixado entorta os pinos ou arranca a peça da placa.",
      conserto: "Teste outro cabo e outra entrada da TV. Se a entrada estiver frouxa, ela precisa ser trocada na placa por quem sabe soldar." },
    { titulo: "Desliga de repente no jogo", nome: "Metal líquido do chip", falha: "Saiu do lugar", peca: "apu", tela: "apagado",
      texto: "Como no primeiro modelo, uma gota de metal líquido leva o calor do chip para o dissipador. Se ela escorre ou seca, o chip esquenta em segundos.",
      conserto: "Não abra essa parte em casa: o metal conduz eletricidade e queima a placa. Procure uma assistência que já tenha feito esse serviço." },
    { titulo: "Ouve-se um zumbido fino", nome: "Fonte de energia", falha: "Bobinas vibrando", peca: "fonte", tela: "tremendo",
      texto: "Algumas bobinas vibram quando passa muita corrente e fazem um chiado fino. Incomoda, mas não estraga o console.",
      conserto: "Mude o console de posição e afaste de móveis que façam eco. Se o barulho for alto e o console for novo, use a garantia." },
    { titulo: "Avisa que está quente demais", nome: "Ventoinha", falha: "Poeira acumulada", peca: "ventoinha", tela: "aviso", aviso: ["O PS5 ESTÁ", "QUENTE DEMAIS"],
      texto: "O corpo menor tem menos espaço para o ar passar. A poeira junta nas pás e nas lâminas do dissipador, e o calor fica preso.",
      conserto: "Tire as tampas brancas com a mão e aspire a ventoinha com o console desligado. Deixe um palmo livre em volta dele." },
  ],
};
