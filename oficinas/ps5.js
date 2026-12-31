// PlayStation 5 (primeiro modelo, com leitor), em pé no suporte redondo. Para abrir, ele sai do suporte e deita.
import { Shape, redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica } from "../pecas-modernas.js";
import comodo from "../comodos/ps5.js";

const ALTO = 14.7, LADO = 4.2, F = 4.5, SUPORTE = .32, XL = 3.3, ZL = 1.6; // Deitado, o topo dele fica à esquerda. F: frente do miolo preto. XL e ZL: centro do leitor.
const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const parte = (a, b, v) => Math.min(1, Math.max(0, (v - a) / (b - a))) ** 2;
// As tampas brancas se abrem para fora em cima e na frente, como uma gola. A do leitor tem uma barriga embaixo.
const gola = (x, z) => .22 + .64 * parte(-1.5, -7.35, x) + .3 * parte(1.6, 4.9, z) - .07 * parte(-1.6, -4.9, z);
const barriga = (x, z) => .32 * suave(-1.2, 2.2, x) * (1 - suave(5.6, 7.3, x)) * suave(-3.4, .4, z);
const painel = () => { const s = new Shape(), a = ALTO / 2, b = 4.9; s.moveTo(-a, .6); s.bezierCurveTo(-a, b - 1.1, -a + 1, b, -a + 2.6, b); s.lineTo(a - 1.9, b - .3); s.bezierCurveTo(a - .6, b - .35, a, b - 1, a, b - 2.1); s.lineTo(a, -b + 2); s.bezierCurveTo(a, -b + .7, a - .7, -b + .1, a - 1.9, -b + .05); s.lineTo(-a + 3, -b); s.bezierCurveTo(-a + 1.1, -b, -a, -b + 1.2, -a, -b + 3); s.lineTo(-a, .6); return s; };

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, disco, leitorOtico, placa, parafusos, plastico, liso, metal, prateado, luz, gCaixa, casca, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, fonte, hdmi, usb, rede, forca, plano } = modernas(kit);
  const branco = plastico("#ecebee", .4, .05), piano = liso("#0a0a0d", .08), fosco = plastico("#17171b", .55, .1), vao = liso("#040405", .95), chapa = metal("#b9bec5", .34), azul = luz("#cfe6ff", 1.7);

  // Suporte redondo
  const suporte = camada(0, 0, { solta: true, mover: (v, total) => { const s = suave(0, .42, total); return [7.6 * s, 0, -8.2 * s]; } }); tubo(suporte, 3, SUPORTE - .04, fosco, 0, 0, 0, null, 3.05, .1); caixa(suporte, 2.3, .5, 3.4, piano, 0, SUPORTE - .1, 0, null, .12); tubo(suporte, .42, .05, metal("#8d929b", .3), 0, SUPORTE + .4, 0, null, .42, .02);

  // Tampa branca de baixo
  const base = camada(0, -2.9, { nome: "Tampa branca de baixo" }); casca(base, painel(), (x, z) => -gola(x, z), .17, branco, 0, 1.1, 0); [[-4, -3], [0, -3.2], [4, -3.1], [-4, 3], [0, 3.1], [4, 3]].forEach(([x, z]) => { caixa(base, .9, .3, .16, branco, x, 1.05 - gola(x, z), z, null, .03); caixa(base, .3, .16, .3, branco, x, 1.28 - gola(x, z), z + .1, null, .03); }); letreiro(base, "PS5", .7, "#c6c5cb", 3.2, 1.04, .4, { peso: 800, italico: true });

  // Dissipador: lâminas, tubos de cobre e a base que encosta no chip
  const frio = camada(1.02, -1.3, { nome: "Dissipador" }), aluminio = metal("#ccd1d7", .3); laje(frio, comFuros(redondo(13, 8.3, .6), circulo(2.1, -4.7, 0)), .05, chapa, 0, 0, 0, null, .012); aletas(frio, 3.5, .74, 7.7, -.45, .05, 0, 24, aluminio); aletas(frio, 4.6, .74, 7.7, 4, .05, 0, 30, aluminio);
  [-1.15, -.7, -.25, .2, .65].forEach((d, i) => tuboDeCalor(frio, [[-2, .74, d * 3], [-.6, .74, d * 2.2], [.7, .8, -.5 + d], [2.3, .8, -.5 + d], [3.6, .74, d * 2.4], [6, .74, d * 3]], .15)); caixa(frio, 2.5, .2, 2.5, cobre(), 1.5, .68, -.5, null, .05); parafusos(frio, [[-6, -3.6], [6, -3.6], [-6, 3.6], [6, 3.6], [-2.4, 3.7], [-2.4, -3.7]], .05);

  // Placa-mãe, virada para cima. O chip principal leva metal líquido no lugar da pasta.
  const nivel = camada(1.95, .55, { nome: "Placa-mãe" }), p = placa(nivel, 8.9, 8.1, 2.1, 0, { semente: 2020, verde: "#1b2f3a", claro: "#2f5a6c" }), A = "apu", S = "ssd";
  nucleo(nivel, p, "APU", "ZEN 2", 2.6, 1.5, -.5, A, { parte: .6 }); laje(nivel, comFuros(redondo(2.2, 2.05, .1, 1.5, -.5), redondo(1.72, 1.56, .1, 1.5, -.5)), .13, plastico("#0f0f12", .9), 0, p.T + .08, 0, A, .02); const gota = new Shape(); gota.moveTo(-.7, -.1); gota.bezierCurveTo(-.75, .5, -.3, .66, .1, .58); gota.bezierCurveTo(.6, .66, .82, .3, .72, -.1); gota.bezierCurveTo(.8, -.52, .3, -.66, -.1, -.56); gota.bezierCurveTo(-.5, -.64, -.72, -.5, -.7, -.1); laje(nivel, gota, .05, metal("#f2f5f8", .05), 1.5, p.T + .15, -.5, A, .02, 3);
  memoria(nivel, p, [[-.75, -1.6], [-.75, -.5], [-.75, .6], [3.75, -1.6], [3.75, -.5], [.95, 1.45, Math.PI / 2], [2.15, 1.45, Math.PI / 2], [1.5, -2.5, Math.PI / 2]], { nome: "GDDR6", codigo: "2 GB" });
  p.chip("SSD", "CONTROLE", 1.15, 1.15, 3.9, 2.3, S, 4); memoria(nivel, p, [[5.05, 1.1], [5.05, 2.3], [5.05, 3.4], [5.95, 1.1], [5.95, 2.3], [5.95, 3.4]], { nome: "FLASH", codigo: "SSD", w: .72, d: .95, peca: S }); p.chip("HDMI", "", .6, .6, 3.6, -3, null, 4); regulagem(nivel, p, [[-1.7, -3], [-.9, -3], [-.1, -3], [-1.7, 2.4], [-.9, 2.4]]);
  hdmi(nivel, 3.6, .08, -4.25, { peca: "hdmi" }); caixa(nivel, .72, .05, .5, metal("#cfd3d9", .3), 3.6, .07, -3.96, "hdmi", .01); rede(nivel, 5, .07, -4.2); [2, 2.7].forEach((x) => usb(nivel, x, .07, -4.2, { lado: -1, cor: "#3f74e6" })); p.usar(3.6, -3.9, 5.4, .8); miudezas(nivel, p, 165);

  // Ventoinha, fonte e leitor
  const andar = camada(2.14, 2.9, { nome: "Ventoinha, fonte e leitor" }); ventoinha(andar, 2.05, 1.5, -4.7, -.7, 0, { cor: "#1d1e22", corPas: "#2f3138", pas: 11, marca: "120 MM" });
  fonte(andar, 7.6, .94, 2.8, 2.5, 0, -2.9, { linhas: ["FONTE", "100-240V  50/60Hz", "12V  29A"] }); forca(andar, 6.1, .2, -4.32, { peca: "fonte" });
  laje(andar, comFuros(redondo(5.5, 5.3, .14, XL, ZL - .05), redondo(4.3, 3.7, .2, XL, ZL - .1)), .74, chapa, 0, 0, 0, null, .03); caixa(andar, 4.4, .04, 3.8, fosco, XL, .05, ZL - .1, null, .01); tubo(andar, .5, .22, metal("#c9cdd3", .2), XL - 1.05, .36, ZL - .1); tubo(andar, .16, .16, metal("#eef0f3", .1), XL - 1.05, .56, ZL - .1); leitorOtico(andar, XL - .05, .12, ZL - .1, 2.2, null, "lente");
  plano(andar, 1.9, .5, etiquetaTecnica(480, 130, ["LEITOR 4K ULTRA HD"], { barras: false }), XL + 1.4, .746, 3.88);
  const cd = camada(2.88, 4.7, { frente: 3.1, nome: "Disco Blu-ray" }); disco(cd, 2.26, rotuloDisco("arvoredourada", 2.6, "ELDEN RING", "BLU-RAY 4K", "#17130ce6", "#f3cf7a"), XL, 0, ZL);

  // Carcaça preta: a parte brilhante do meio, com as entradas e as luzes
  const meio = camada(.74, 8.6, { nome: "Carcaça preta" }), aro = () => comFuros(redondo(ALTO - .5, F * 2, 1), redondo(ALTO - .9, F * 2 - .4, .82)); laje(meio, aro(), 2.5, piano, 0, 0, 0, null, .04, 3); laje(meio, comFuros(redondo(ALTO - .6, F * 2 - .1, .95), circulo(2.1, -4.7, 0)), .1, fosco, 0, 2.38, 0, null, .02);
  [2.1, 1.5, .9].forEach((r) => laje(meio, comFuros(circulo(r), circulo(r - .08)), .08, fosco, -4.7, 2.39, 0, null, .01)); [0, 1, 2, 3].forEach((i) => { caixa(meio, 4.2, .08, .1, fosco, -4.7, 2.39, 0, null, .02).rotation.y = i * Math.PI / 4; }); parafusos(meio, [[-1.6, -3.7], [5.9, -3.7], [-1.6, 3.7], [5.9, 3.7], [2, 0]], 2.48);
  [[-6.2, -3.4], [-6.2, 3.4]].forEach(([x, z]) => tubo(meio, .32, .03, vao, x, 2.475, z)); // furos que juntam a poeira
  caixa(meio, 4.8, .17, .06, vao, XL, 2.02, F - .02, null, .02); [2.46, .02].forEach((y) => caixa(meio, 9.4, .045, .05, azul, -1.9, y, F - .01, null, .01)); usb(meio, -.6, 1.12, F - .02, { cor: "#e9e6dd" }); caixa(meio, .34, .13, .05, vao, .3, 1.17, F - .005, null, .05); [[5.3, .62], [6.05, .36]].forEach(([x, w]) => caixa(meio, w, .11, .06, prateado("#d5d8de"), x, 1.2, F - .01, null, .03));
  repetir(meio, gCaixa(.1, 1.7, .05, .02), vao, Array.from({ length: 32 }, (_, i) => [-6 + i * .24, .4, -F])); hdmi(meio, 3.6, 1.2, -F + .02); rede(meio, 5, 1.1, -F + .02); forca(meio, 6.1, 1.5, -F + .02);

  const cima = camada(3.1, 10.2, { nome: "Tampa branca de cima" }); casca(cima, painel(), (x, z) => gola(x, z) + barriga(x, z), .17, branco, 0, 0, 0); letreiro(cima, "PS5", .5, "#bdbcc4", -.9, .325, -1.9, { peso: 800, italico: true }).rotation.set(-Math.PI / 2, 0, Math.PI / 2);

  const pose = (v) => { const t = v * Math.PI / 2, s = Math.sin(t), noAr = Math.sin(v * Math.PI) * 1.8; return { rz: -t, x: -LADO / 2 * s, y: (ALTO / 2 + SUPORTE) * s + noAr, noAr }; };
  return { saida: [.2, 4.1, -F], piso: [ALTO, 9.8], pisoEmPe: [6.2, 8.4], pose, escala: .66, largo: 17.6, alto: 16.4, abre: 3.4, centro: 7.7, sobe: -1.9 };
}

export default {
  comodo,
  montar,
  cena: "arvoredourada",
  sobre: "Lançado em 2020, passou de 100 milhões de unidades. É um dos maiores consoles já feitos, e quase metade do que tem dentro serve para esfriar. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2020"], ["Processador", "AMD Zen 2, 8 núcleos de 3,5 GHz"], ["Memória", "16 GB"], ["Jogo", "Blu-ray 4K de até 100 GB"], ["Vendidos", "Mais de 100 milhões"]],
  dentro: [
    "De cima para baixo: a tampa branca, a carcaça preta, o disco, o andar da ventoinha, da fonte e do leitor, a placa, o dissipador e a outra tampa branca.",
    "Em pé, o leitor fica embaixo e a ventoinha, em cima. As duas tampas brancas saem com a mão, sem nenhum parafuso.",
  ],
  defeitos: [
    { titulo: "A TV fica sem sinal", nome: "Entrada HDMI", falha: "Pinos tortos", peca: "hdmi", tela: "semsinal",
      texto: "É o conserto mais comum dele. O console é alto e pesado: se tomba ou é puxado com o cabo encaixado, os pinos entortam ou a entrada racha.",
      conserto: "Teste outro cabo e outra entrada da TV. Se a entrada estiver amassada ou frouxa, ela precisa ser trocada na placa por quem sabe soldar." },
    { titulo: "Desliga de repente no jogo", nome: "Metal líquido do chip", falha: "Secou ou saiu do lugar", peca: "apu", tela: "apagado",
      texto: "Em vez de pasta térmica, há uma gota de metal líquido entre o chip e o dissipador. Técnicos relatam casos em que ela seca ou escorre, e o chip esquenta em segundos.",
      conserto: "Não abra essa parte em casa: o metal conduz eletricidade e pode queimar a placa. Procure uma assistência que já tenha feito esse serviço." },
    { titulo: "Faz barulho e avisa que está quente", nome: "Ventoinha", falha: "Poeira acumulada", peca: "ventoinha", tela: "aviso", aviso: ["O PS5 ESTA", "QUENTE DEMAIS"],
      texto: "A ventoinha puxa ar pelos dois lados e a poeira fica nas pás e nas lâminas do dissipador. O ar não passa e ela gira cada vez mais rápido.",
      conserto: "Desligue da tomada, tire as tampas brancas e aspire os dois furos coletores de poeira. Deixe um palmo livre em volta do console." },
    { titulo: "O disco não é lido", nome: "Lente do leitor", falha: "Suja ou gasta", peca: "lente", tela: "aviso", aviso: ["DISCO NAO", "RECONHECIDO"],
      texto: "O disco entra, faz barulho e nada acontece. Pode ser sujeira na lente ou um disco colocado do lado errado: com o console em pé, o desenho fica virado para a direita.",
      conserto: "Limpe o disco e teste outro. Se nenhum funcionar, o leitor precisa de limpeza ou troca, e a placa dele é casada com a do console." },
    { titulo: "Não liga, nem com a luz", nome: "Fonte de energia", falha: "Queimou", peca: "fonte", tela: "apagado",
      texto: "A fonte fica dentro do console e sofre com raios e tomadas ruins. Quando ela falha, não acende luz nem faz o bipe.",
      conserto: "Tire da tomada por um minuto e teste outro cabo, direto na parede. Se nada mudar, a fonte precisa ser trocada. Não abra a caixa dela: guarda energia." },
    { titulo: "Pede para reparar o armazenamento", nome: "Memória SSD", falha: "Dados corrompidos", peca: "ssd", tela: "aviso", aviso: ["REPARANDO O", "ARMAZENAMENTO"],
      texto: "Aparece quando falta energia ou alguém puxa o cabo no meio de uma gravação. Os jogos ficam nestes chips, e um pedaço da gravação se perde.",
      conserto: "Deixe terminar e desligue sempre pelo menu. Se repetir, use o modo de segurança e escolha recriar o banco de dados. Os chips são soldados e não saem." },
  ],
};
