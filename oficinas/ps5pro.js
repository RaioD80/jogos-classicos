// PlayStation 5 Pro, em pé no aro de metal. Não tem leitor de disco e leva três lâminas pretas no meio.
import { Shape, redondo, circulo, comFuros } from "../pecas.js";
import { modernas, etiquetaTecnica, deitarParaAbrir } from "../pecas-modernas.js";
import { painelDuplo, suporteDeMetal } from "./ps5slim.js";
import comodo from "../comodos/ps5.js";

const ALTO = 14.6, LADO = 3.4, F = 3.8, CHAO = .2, CORTE = -.3; // Deitado, o topo dele fica à esquerda. CORTE: meio das três lâminas.
const parte = (a, b, v) => Math.min(1, Math.max(0, (v - a) / (b - a))) ** 2;
const gola = (x, z) => .14 + .36 * parte(-1.6, -7.3, x) + .22 * parte(1.4, 4.1, z) - .05 * parte(-1.4, -4.1, z);

function montar(kit) {
  const { camada, repetir, caixa, laje, letreiro, placa, parafusos, plastico, liso, metal, prateado, luz, tubo, ouro, gCaixa, casca, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, fonte, hdmi, usb, rede, forca, plano } = modernas(kit);
  const branco = plastico("#efeef1", .24, .03), piano = liso("#0a0a0d", .08), fosco = plastico("#17171b", .55, .1), vao = liso("#040405", .95), chapa = metal("#b9bec5", .34), azul = luz("#cfe6ff", 1.6);
  const paineis = painelDuplo(ALTO, 4.05, CORTE, .74);
  const lamina = (x) => { const s = new Shape(), w = .16; s.moveTo(x - .5 - w, 3.88); s.lineTo(x - .5 + w, 3.88); s.lineTo(x + .5 + w, -3.96); s.lineTo(x + .5 - w, -3.96); s.closePath(); return s; };

  suporteDeMetal(kit, [7.4, -7.6]);

  const base = camada(0, -2.8, { nome: "Tampas brancas de baixo" });
  paineis.forEach(([forma, c]) => casca(base, forma, (x, z) => -gola(x, z), .15, branco, 0, .8, 0, null, c)); [-.46, 0, .46].forEach((x) => casca(base, lamina(CORTE + x), (a, z) => -gola(a, z), .13, piano, 0, .8, 0, null, { centro: [CORTE + x, 0] })); [[-5, -2.6], [2.4, -2.7], [5.6, -2.6], [-5, 2.5], [2.4, 2.6], [5.6, 2.5]].forEach(([x, z]) => caixa(base, .8, .26, .14, branco, x, .78 - gola(x, z), z, null, .03));

  // Dissipador com canaletas finas em volta do chip, para segurar o metal líquido
  const frio = camada(.76, -1.3, { nome: "Dissipador" }), aluminio = metal("#ccd1d7", .3), A = "apu";
  laje(frio, comFuros(redondo(13.2, 6.9, .6), circulo(2.05, -4.8, 0)), .05, chapa, 0, 0, 0, null, .012); aletas(frio, 3.4, .56, 6.3, -.6, .05, 0, 24, aluminio); aletas(frio, 4.8, .56, 6.3, 3.9, .05, 0, 33, aluminio);
  [-1.2, -.8, -.4, 0, .4].forEach((d) => tuboDeCalor(frio, [[-2, .56, d * 2.4], [-.6, .56, d * 1.8], [.7, .62, -.2 + d], [2.3, .62, -.2 + d], [3.6, .56, d * 2], [6, .56, d * 2.4]], .14)); caixa(frio, 2.6, .16, 2.5, cobre(), 1.5, .5, -.6, null, .05); repetir(frio, gCaixa(2.3, .012, .03, .003), plastico("#6e3a1c", .6), Array.from({ length: 14 }, (_, i) => [1.5, .655, -1.62 + i * .157])); parafusos(frio, [[-6, -3], [6, -3], [-6, 3], [6, 3], [-2.5, 3.1], [-2.5, -3.1]], .05);

  const nivel = camada(1.46, .6, { nome: "Placa-mãe" }), p = placa(nivel, 9, 6.9, 2.1, 0, { semente: 7000, verde: "#1b2f3a", claro: "#2f5f72" }), S = "ssd";
  nucleo(nivel, p, "APU", "16,7 TERAFLOPS", 2.6, 1.3, -.4, A, { parte: .62 }); laje(nivel, comFuros(redondo(2.3, 2.1, .1, 1.3, -.4), redondo(1.78, 1.6, .1, 1.3, -.4)), .13, plastico("#0f0f12", .9), 0, p.T + .08, 0, A, .02); const gota = new Shape(); gota.moveTo(-.74, -.1); gota.bezierCurveTo(-.78, .52, -.3, .68, .1, .6); gota.bezierCurveTo(.62, .68, .84, .3, .74, -.1); gota.bezierCurveTo(.82, -.54, .3, -.68, -.1, -.58); gota.bezierCurveTo(-.52, -.66, -.74, -.52, -.74, -.1); laje(nivel, gota, .05, metal("#f2f5f8", .05), 1.3, p.T + .15, -.4, A, .02, 3);
  memoria(nivel, p, [[-1, -1.5], [-1, -.5], [-1, .5], [3.6, -1.5], [3.6, -.5], [.7, 1.45, Math.PI / 2], [1.9, 1.45, Math.PI / 2], [1.3, -2.3, Math.PI / 2]], { nome: "GDDR6", codigo: "2 GB" }); p.chip("DDR5", "MAIS 2 GB", .9, .6, -1.2, 1.7);
  p.chip("SSD", "CONTROLE", 1, 1, 3.7, 1.9, null, 4); memoria(nivel, p, [[4.8, .5], [4.8, 1.6], [4.8, 2.7], [5.6, .5], [5.6, 1.6], [5.6, 2.7]], { nome: "FLASH", codigo: "SSD", w: .68, d: .9 }); p.chip("HDMI", "", .56, .56, 3.4, -2.5, null, 4); regulagem(nivel, p, [[-1.8, -2.6], [-1.1, -2.6]]);
  hdmi(nivel, 3.4, .08, -3.65, { peca: "hdmi" }); caixa(nivel, .72, .05, .5, metal("#cfd3d9", .3), 3.4, .07, -3.36, "hdmi", .01); rede(nivel, 4.8, .07, -3.6); [1.9, 2.55].forEach((x) => usb(nivel, x, .07, -3.6, { lado: -1, cor: "#3f74e6" })); p.usar(3.3, -3.3, 5, .8); miudezas(nivel, p, 150);

  const andar = camada(1.62, 2.6, { nome: "Ventoinha e fonte" });
  ventoinha(andar, 2, 1.16, -4.8, -.55, 0, { peca: "ventoinha", cor: "#1d1e22", corPas: "#2f3138", pas: 13, marca: "120 MM" }); fonte(andar, 7.4, .74, 2.4, 2.6, 0, -2.3, { linhas: ["FONTE", "100-240V  50/60Hz", "12V  32A"] }); forca(andar, 6.2, .12, -3.55);

  // Carcaça, com o lugar vazio do leitor, a vaga para outro SSD e a bateria do relógio à mão
  const meio = camada(.58, 5.6, { nome: "Carcaça preta" }), L = "lugar", b = "bateria", X = 3.7, Z = .9;
  laje(meio, comFuros(redondo(ALTO - .5, F * 2, .9), redondo(ALTO - .9, F * 2 - .4, .72)), 1.98, piano, 0, 0, 0, null, .04, 3); laje(meio, comFuros(redondo(ALTO - .6, F * 2 - .1, .85), circulo(2.05, -4.8, 0), redondo(5.5, 5.2, .14, X, Z)), .1, fosco, 0, 1.86, 0, null, .02); [2.05, 1.5, .9].forEach((r) => laje(meio, comFuros(circulo(r), circulo(r - .08)), .08, fosco, -4.8, 1.87, 0, null, .01)); [0, 1, 2, 3].forEach((i) => { caixa(meio, 4.1, .08, .1, fosco, -4.8, 1.87, 0, null, .02).rotation.y = i * Math.PI / 4; });
  caixa(meio, 5.44, .06, 5.14, plastico("#222329", .7), X, 1.3, Z, L, .02); [-1, 1].forEach((l) => { caixa(meio, .06, .6, 5.2, fosco, X + l * 2.74, 1.32, Z, null, .01); caixa(meio, 5.5, .6, .06, fosco, X, 1.32, Z + l * 2.58, null, .01); }); caixa(meio, .22, .26, 1.7, plastico("#e9e6de", .4), X - 2.5, 1.36, Z - .7, L, .03); repetir(meio, gCaixa(.05, .16, .07, .01), ouro(), Array.from({ length: 12 }, (_, i) => [X - 2.38, 1.42, Z - 1.38 + i * .125]), L); plano(meio, 2.6, .9, etiquetaTecnica(520, 180, ["LUGAR DO LEITOR", "VENDIDO À PARTE"], { barras: false }), X + .2, 1.366, Z + 1.2, L);
  caixa(meio, 3.6, .05, .9, plastico("#1f6a45", .4), -.1, 1.96, -3, S, .01); [-1.1, -.1, .9].forEach((x) => caixa(meio, .74, .08, .62, plastico("#15161a", .4), x, 2, -3, S, .02)); caixa(meio, .1, .06, .8, ouro(), 1.75, 1.97, -3, S, .01); letreiro(meio, "SSD", .3, "#d5d8de", -.1, 2.083, -3, { peso: 700 }).userData.peca = S;
  tubo(meio, .44, .06, plastico("#2a2b30", .5), -1.7, 1.96, 2.4, b); tubo(meio, .36, .07, metal("#d6dade", .16), -1.7, 2, 2.4, b, .36, .03); letreiro(meio, "+", .34, "#8b9099", -1.7, 2.074, 2.4).userData.peca = b;
  [1.95, .02].forEach((y) => caixa(meio, 9.4, .045, .05, azul, -1.9, y, F - .01, null, .01)); [-.5, .25].forEach((x) => caixa(meio, .34, .13, .05, vao, x, .94, F - .005, null, .05)); caixa(meio, .5, .1, .06, prateado("#d5d8de"), 5.8, .94, F - .01, null, .03); repetir(meio, gCaixa(.1, 1.34, .05, .02), vao, Array.from({ length: 32 }, (_, i) => [-6.2 + i * .24, .32, -F])); hdmi(meio, 3.4, .98, -F + .02); rede(meio, 4.8, .9, -F + .02); forca(meio, 6.2, 1.2, -F + .02);

  const cima = camada(2.52, 8.8, { nome: "Tampas brancas de cima" }); paineis.forEach(([forma, c]) => casca(cima, forma, gola, .15, branco, 0, 0, 0, null, c)); [-.46, 0, .46].forEach((x) => casca(cima, lamina(CORTE + x), gola, .13, piano, 0, 0, 0, null, { centro: [CORTE + x, 0] })); letreiro(cima, "PS5", .46, "#bdbcc4", -2.7, .165, -1.5, { peso: 800, italico: true }).rotation.set(-Math.PI / 2, 0, Math.PI / 2);

  return { saida: [.2, 3.8, -F], piso: [ALTO, 8.1], pisoEmPe: [5.6, 7], pose: deitarParaAbrir(ALTO, LADO, CHAO), escala: .66, largo: 17.6, alto: 16.2, abre: 2.4, centro: 7.6, sobe: -2 };
}

export default {
  comodo,
  montar,
  cena: "arvoredourada",
  sobre: "Chegou em novembro de 2024 como o PlayStation mais forte já feito. Não vem com leitor de disco, e as três lâminas pretas no meio são a marca dele.",
  ficha: [["Lançamento", "2024"], ["Processador", "AMD Zen 2, 8 núcleos de até 3,85 GHz"], ["Memória", "16 GB, mais 2 GB para o sistema"], ["Jogo", "Baixado. O leitor de Blu-ray é vendido à parte"], ["Mudou", "Vídeo de 16,7 teraflops, contra 10,3 do comum, e 2 TB para guardar jogos"]],
  dentro: [
    "De cima para baixo: as tampas brancas com as lâminas, a carcaça preta, a ventoinha com a fonte, a placa, o dissipador e as tampas de baixo.",
    "Atrás de uma tampa branca ficam as três coisas que o dono pode mexer: o lugar do leitor, a vaga para outro SSD e a bateria do relógio, que no primeiro PlayStation 5 exigia desmontar tudo.",
  ],
  defeitos: [
    { titulo: "Não tem onde pôr o disco", nome: "Lugar do leitor", falha: "Vem vazio de fábrica", peca: "lugar", tela: "aviso", aviso: ["NENHUM LEITOR", "INSTALADO"],
      texto: "Não é defeito: o Pro é vendido só para jogos baixados. Muita gente descobre em casa, com os discos na mão.",
      conserto: "O leitor do Slim serve nele. Encaixe até ouvir o clique e deixe o console ligado na internet para fazer o registro." },
    { titulo: "A ventoinha assobia no meio do jogo", nome: "Ventoinha", falha: "Gira rápido demais", peca: "ventoinha", tela: "tremendo",
      texto: "A Sony usa ventoinhas de fábricas diferentes, e algumas fazem um assobio agudo quando o jogo pesa. Poeira nas entradas de ar piora tudo.",
      conserto: "Aspire as entradas de ar e deixe um palmo livre em volta. Se ele assobia desde o primeiro dia, vale pedir a troca na garantia." },
    { titulo: "A imagem pisca ou engasga", nome: "Entrada HDMI", falha: "Perde o ritmo com a TV", peca: "hdmi", tela: "piscando",
      texto: "As TVs novas mudam a velocidade da imagem junto com o jogo. Em alguns jogos, o console sai desse modo por um instante, e a imagem engasga.",
      conserto: "Use o cabo que veio na caixa e atualize o console e a TV. Se continuar, desligue a taxa de atualização variável, a VRR, no menu de vídeo." },
    { titulo: "Desliga de repente no jogo", nome: "Metal líquido do chip", falha: "Secou ou saiu do lugar", peca: "apu", tela: "apagado",
      texto: "Uma gota de metal líquido leva o calor do chip para o dissipador. No Pro, o cobre ganhou canaletas bem finas para ela não escorrer com o console em pé.",
      conserto: "Não abra essa parte em casa: o metal conduz eletricidade e queima a placa. Procure uma assistência que já tenha feito esse serviço." },
    { titulo: "Pede para ajustar a data toda hora", nome: "Bateria do relógio", falha: "Acabou", peca: "bateria", tela: "aviso", aviso: ["AJUSTE A DATA", "E A HORA"],
      texto: "Uma bateria redonda, do tamanho de uma moeda, guarda a hora quando o console fica fora da tomada. Ela dura uns bons anos.",
      conserto: "É o conserto mais fácil dele: desligue da tomada, tire a tampa branca e troque por outra CR2032. Não precisa abrir mais nada." },
    { titulo: "Não cabe mais nenhum jogo", nome: "Vaga para outro SSD", falha: "Está sem uso", peca: "ssd", tela: "aviso", aviso: ["ARMAZENAMENTO", "CHEIO"],
      texto: "Os jogos de hoje passam de 100 GB, e até 2 TB acabam. A memória de fábrica é soldada na placa e não pode ser trocada.",
      conserto: "Há uma vaga livre para um segundo SSD do tipo M.2, embaixo da tampa branca. Escolha um com dissipador e que seja PCIe 4.0." },
  ],
};
