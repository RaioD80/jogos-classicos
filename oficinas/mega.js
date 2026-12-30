// Mega Drive (primeiro modelo), por dentro e por fora.
import { Group, redondo, circulo, comFuros, textura, rotulo } from "../pecas.js";
import { COMODOS } from "../comodos.js";

const LARG = 10.8, PROF = 8.2, XC = .7, ZC = -.55; // XC e ZC: centro do círculo da tampa

// Texto impresso em volta do círculo, como no console de verdade.
const arco = () => textura(1024, 1024, (g, w) => {
  g.translate(w / 2, w / 2); g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "600 27px Gabarito, sans-serif";
  const escrever = (t, meio, passo) => [...t].forEach((c, i) => { g.save(); g.rotate(meio + (i - (t.length - 1) / 2) * passo); g.fillText(c, 0, -472); g.restore(); });
  escrever("HIGH DEFINITION GRAPHICS", -.78, .0415); escrever("STEREO SOUND", .78, .0415);
});

function montar({ camada, por, repetir, caixa, tubo, laje, letreiro, adesivo, bandeja, blindagem, encaixe, nove, placa, plastico, liso, metal, ouro, luz, gCaixa, impresso }) {
  const preto = plastico("#232227", .42), fosco = plastico("#17161a", .6, .2), grafite = plastico("#35343b", .45), vao = liso("#050506", .95), cinza = plastico("#a9a8b2", .42);
  const BRANCO = "#dcdbe2", f = PROF / 2;

  // Base, com as duas entradas de controle e a saída do fone
  const base = camada(0, -2.8, { nome: "Base" });
  bandeja(base, LARG, PROF, 1.1, 1.16, preto);
  caixa(base, 4.3, .84, .06, fosco, -2.35, .2, f, null, .03);
  [[-3.35, "CONTROL 1"], [-1.4, "CONTROL 2"]].forEach(([x, nome]) => { nove(base, x, .66, f + .03); letreiro(base, nome, .15, BRANCO, x, .29, f + .034, { de: "frente", espaco: 3 }); });
  caixa(base, 3.4, .06, .05, plastico("#b3221f", .4), 2.6, .5, f, null, .02);

  // Placa
  const nivel = camada(.52, -.8, { nome: "Placa-mãe" }), p = placa(nivel, 9.5, 7, 0, 0, { semente: 57, verde: "#1d5a3a", claro: "#2c7a50" });
  encaixe(nivel, 4.9, XC, -1.15); p.usar(XC, -1.15, 5.3, 1.1);
  p.chip("MC68000P8", "16 BITS", 3.5, .95, -2.2, .55); p.chip("VDP", "315-5313", 1.5, 1.5, 1, .85, "vdp", 4);
  p.chip("VRAM", "MB81461", 1.25, .5, 2.95, .4, "vdp"); p.chip("VRAM", "MB81461", 1.25, .5, 2.95, 1.3, "vdp");
  p.chip("Z80", "Z0840004", 2.1, .66, -2.6, 1.85); p.chip("YM2612", "SOM FM", 1.35, .6, -.55, 2.4); p.chip("RAM", "62256", 1.5, .6, 1.2, 2.5); p.chip("RAM", "62256", 1.5, .6, 3.1, 2.5);
  // Reguladores presos ao dissipador
  const r = "regulador", aleta = metal("#aeb3ba", .3);
  caixa(nivel, 2.6, 1, .14, aleta, -3.1, .07, -3.05, r, .02); repetir(nivel, gCaixa(.08, 1, .42, .01), aleta, Array.from({ length: 9 }, (_, i) => [-4.3 + i * .3, .07, -3.26]), r);
  [-3.7, -2.5].forEach((x) => p.regulador(x, -2.76)); p.usar(-3.1, -3, 2.9, 1);
  [[-1.3, -2.8, .3, .85], [-.5, -2.85, .24, .66], [.2, -2.85, .24, .66], [.9, -2.9, .18, .46]].forEach((c) => p.capacitor(...c));
  // Volume do fone de ouvido
  const v = "volume"; caixa(nivel, .66, .34, 2.1, metal("#c3c7cc", .3), -4.35, .07, .3, v, .03); caixa(nivel, .16, .03, 1.7, vao, -4.35, .41, .3, v, .005); caixa(nivel, .3, .5, .26, plastico("#e4e2e8", .4), -4.35, .36, .65, v, .04); p.usar(-4.35, .3, .8, 2.3);
  // Entradas dos controles
  [-3.35, -1.4].forEach((x) => { caixa(nivel, 1.5, .72, .62, metal("#c9cdd2", .28), x, .07, 3.3, "portas", .03); nove(nivel, x, .42, 3.6, "portas"); p.usar(x, 3.2, 1.7, .9); });
  p.espalhar(56);

  // Blindagem, com janela para o cartucho
  const blind = camada(.64, 1.55, { nome: "Blindagem" });
  blindagem(blind, 7.6, 6, .42, [redondo(5.3, 1.15, .1, XC, -1.15)], [[-3.3, .3, 23, 3], [-3.3, 1.9, 23, 2]]);

  // Tampa, com o disco em volta do cartucho
  const tampa = camada(1.16, 4.9, { nome: "Tampa" });
  laje(tampa, redondo(LARG, PROF, 1.1), .72, preto, 0, 0, 0, null, .16);
  laje(tampa, redondo(10, 6.9, 1), .3, preto, 0, .66, -.32, null, .13);
  tubo(tampa, 3.42, .34, grafite, XC, .92, ZC, null, 3.52, .16); tubo(tampa, 3.05, .06, fosco, XC, 1.24, ZC, null, 3.05, .02);
  laje(tampa, comFuros(circulo(2.72), circulo(2.6)), .05, grafite, XC, 1.28, ZC, null, .015); tubo(tampa, 2.58, .05, preto, XC, 1.28, ZC, null, 2.58, .02);
  const volta = impresso(tampa, arco(), 6.36, 6.36, "#c9c8d0", XC, 1.306, ZC); volta.position.y = 1.306;
  // Fenda do cartucho, com as portinhas
  laje(tampa, comFuros(redondo(4.7, 1.3, .2), redondo(4.36, .96, .06)), .09, grafite, XC, 1.32, ZC - .6, null, .03); caixa(tampa, 4.36, .02, .96, vao, XC, 1.32, ZC - .6, null, .005);
  [-1, 1].forEach((l) => { caixa(tampa, 4.32, .03, .45, fosco, XC, 1.335, ZC - .6 + l * .235, null, .01).rotation.x = l * .07; });
  letreiro(tampa, "16-BIT", .74, "#d9b45a", XC, 1.335, ZC + 1.12, { peso: 800, espaco: 5, italico: true });
  // Painel da esquerda: liga, reset e volume
  caixa(tampa, .5, .03, 2.2, vao, -4.05, .95, .55, null, .01); caixa(tampa, .44, .22, .4, cinza, -4.05, .95, .95, null, .06); repetir(tampa, gCaixa(.36, .03, .04, .01), grafite, [-.1, 0, .1].map((d) => [-4.05, 1.16, .95 + d]));
  repetir(tampa, gCaixa(.14, .006, .02, .002), liso(BRANCO, .6), Array.from({ length: 9 }, (_, i) => [-3.68, .957, -.35 + i * .225]));
  letreiro(tampa, "VOLUME", .15, BRANCO, -4.05, .96, 1.82, { espaco: 3 }); letreiro(tampa, "MAX", .12, BRANCO, -3.52, .96, -.35); letreiro(tampa, "MIN", .12, BRANCO, -3.52, .96, 1.45);
  caixa(tampa, 1, .03, .5, vao, -3.95, .95, -2.75, null, .01); caixa(tampa, .5, .2, .4, cinza, -4.15, .95, -2.75, null, .06); letreiro(tampa, "OFF    ON", .14, BRANCO, -3.95, .96, -2.32); letreiro(tampa, "POWER", .15, BRANCO, -3.95, .96, -3.16, { espaco: 3 });
  tubo(tampa, .08, .05, luz("#ff2a1c"), -3.15, .95, -2.75);
  caixa(tampa, .8, .16, .46, cinza, -3.95, .94, -1.35, null, .07); letreiro(tampa, "RESET", .15, BRANCO, -3.95, .96, -.92, { espaco: 3 });
  letreiro(tampa, "MEGA DRIVE", .42, BRANCO, 3.05, .73, 3.42, { peso: 800, espaco: 4, italico: true });

  // Cartucho, com os cantos de cima arredondados
  const cart = camada(2.35, 6.7, { nome: "Cartucho" }), z = ZC - .6, corpo = redondo(4.2, 2.3, .5);
  const m = laje(cart, corpo, .74, preto, XC, 1.15, z - .37, null, .06); m.rotation.x = Math.PI / 2; m.position.set(XC, 1.15, z - .37);
  caixa(cart, 4.2, .7, .74, preto, XC, 0, z, null, .05); repetir(cart, gCaixa(.05, .5, .03, .01), grafite, [-1, 1].flatMap((l) => [0, 1, 2, 3].map((i) => [XC + l * (1.55 + i * .13), .1, z + .375])));
  adesivo(cart, 3.5, 1.62, .02, rotulo(1050, 486, "looping", 3.75, { titulo: "SONIC THE HEDGEHOG", fundo: "#12357f", cor: "#ffd83d", faixa: .22 }), XC, .56, z + .375);

  return { saida: [-1.2, .6, -PROF / 2], porta: [-3.35, .66, PROF / 2], piso: [LARG, PROF], largo: 14.4, alto: 7.4, abre: 10.2, centro: 1.6, sobe: 2 };
}

export default {
  comodo: COMODOS.mega,
  montar,
  cena: "looping",
  sobre: "Lançado no Japão em 1988, chegou ao Brasil em 1990 pela Tectoy. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "1988"], ["Processador", "68000, 7,6 MHz"], ["Memória", "64 KB, mais 64 KB de vídeo"], ["Jogo", "Cartucho"], ["Vendidos", "Mais de 30 milhões"]],
  dentro: [
    "De cima para baixo: o cartucho, a tampa com o disco e o volume do fone, a blindagem de metal, a placa e a base.",
    "O 68000 comanda o jogo e é o mesmo processador do primeiro Macintosh. O Z80 cuida do som e o VDP desenha a imagem. A memória principal tem 64 KB.",
  ],
  defeitos: [
    { titulo: "O jogo não abre ou aparecem blocos", nome: "Encaixe do cartucho", falha: "Contatos sujos ou oxidados", peca: "encaixe", tela: "blocos",
      texto: "É o defeito mais comum. Os contatos do encaixe ou do cartucho estão sujos ou oxidados, e o console lê dados errados.",
      conserto: "Limpe os contatos dos dois com álcool isopropílico e espere secar." },
    { titulo: "O console não liga", nome: "Reguladores de energia", falha: "Queimaram", peca: "regulador", tela: "apagado",
      texto: "Dois reguladores entregam os 5 volts da placa. Uma fonte errada, com o polo trocado, pode queimar os dois.",
      conserto: "Confira a fonte: 9 volts, com o negativo no centro. Se ela estiver certa, troque os reguladores, do tipo 7805." },
    { titulo: "O som do fone chia ou some", nome: "Volume do fone", falha: "Cheio de poeira", peca: "volume", tela: "mudo",
      texto: "Este modelo tem um volume só para o fone. A poeira entra na fenda e o controle deslizante perde o contato.",
      conserto: "Aplique limpa-contatos na fenda e mexa o volume várias vezes, de ponta a ponta." },
    { titulo: "A imagem fica embaralhada", nome: "Chip de vídeo e memórias", falha: "Uma das memórias falhou", peca: "vdp", tela: "riscado",
      texto: "O VDP monta a imagem usando duas memórias só dele, as VRAM. Se uma falha, surgem riscos e desenhos trocados.",
      conserto: "Limpe o encaixe primeiro, porque o sintoma é parecido. Depois teste e troque as memórias de vídeo." },
    { titulo: "O controle não responde", nome: "Entradas dos controles", falha: "Solda trincada", peca: "portas", tela: "controle",
      texto: "De tanto encaixar e puxar o controle, a solda das entradas trinca, e os botões param de chegar ao jogo.",
      conserto: "Teste outro controle. Se continuar igual, refaça a solda da entrada na placa." },
    { titulo: "A imagem ondula e o som chia", nome: "Capacitores", falha: "Secaram com o tempo", peca: "capacitores", tela: "tremendo",
      texto: "Com os anos, os capacitores secam e deixam de alisar a energia. A sujeira elétrica aparece na imagem e no som.",
      conserto: "Troque os capacitores por novos, com os mesmos valores." },
  ],
};
