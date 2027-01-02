// Xbox Series S, em pé: branco, sem leitor de disco e com a grade preta e redonda da ventoinha. Para abrir, ele deita.
import { redondo, circulo, comFuros } from "../pecas.js";
import { modernas, etiquetaTecnica, deitarParaAbrir } from "../pecas-modernas.js";
import { marca, radio } from "./xones.js";
import * as CONTROLES from "../controles-modernos.js";
import comodo from "../comodos/xsx.js";

const ALTO = 10.38, PROF = 5.7, LADO = 2.45, F = PROF / 2, B = .62, PE = .1, XV = -1.95; // Deitado, o topo dele fica à esquerda. XV: centro da ventoinha.

function montar(kit) {
  const k = modernas(kit), { camada, repetir, caixa, tubo, laje, letreiro, impresso, bandeja, placa, parafusos, plastico, liso, metal, prateado, luz, borracha, ouro, gCaixa, gTubo, nucleo, memoria, miudezas, regulagem, aletas, cobre, ventoinha, fonte, hdmi, usb, rede, forca, respiro, plano } = k;
  const branco = plastico("#efede9", .48, .05), preto = plastico("#17171a", .5, .08), vao = liso("#060607", .95), H = LADO - B, A = "apu", S = "ssd";

  const base = camada(0, -2.6, { nome: "Base" }); bandeja(base, ALTO - .08, PROF - .08, .14, B, branco); laje(base, redondo(ALTO - .6, PROF - .6, .2), .04, metal("#b9bec5", .34), 0, .16, 0, null, .01); [[-3.6, 0], [3.6, 0]].forEach(([x]) => tubo(base, .5, .05, borracha("#1a1a1d"), x, -.02, 0));

  const nivel = camada(.3, -.6, { nome: "Placa-mãe" }), p = placa(nivel, 9.5, 4.9, 0, 0, { semente: 1441, verde: "#183f35", claro: "#2c7a5f" });
  nucleo(nivel, p, "APU", "4 TERAFLOPS", 1.9, XV, 0, A, { parte: .58 }); memoria(nivel, p, [[XV - 1.55, -1.1], [XV - 1.55, 0], [XV - 1.55, 1.1], [XV - .5, 1.75, Math.PI / 2], [XV + .65, 1.75, Math.PI / 2]], { nome: "GDDR6", codigo: "2 GB", w: .68, d: .9 });
  regulagem(nivel, p, [[XV - .9, -1.75], [XV - .1, -1.75], [XV + .7, -1.75]]); p.chip("PONTE SUL", "X975", 1, 1, .55, .3, null, 4); p.chip("VÍDEO", "HDMI 2.1", .6, .6, 1.9, -1.35, "hdmi", 4);
  // Memória dos jogos: um cartãozinho preso por um parafuso só
  caixa(nivel, 1.15, .1, 1.7, plastico("#123a2e", .5, .05), 3.7, p.T + .06, .5, S, .02); caixa(nivel, .95, .16, 1.15, prateado("#c9ced6", .3), 3.7, p.T + .15, .62, S, .03); plano(nivel, .82, .95, etiquetaTecnica(240, 280, ["SSD", "512 GB", "NVMe"], { faixa: "#107c10" }), 3.7, p.T + .316, .62, S); repetir(nivel, gCaixa(.05, .02, .16, .003), ouro(), Array.from({ length: 12 }, (_, i) => [3.2 + i * .09, p.T + .165, -.26]), S); parafusos(nivel, [[3.7, 1.5]], p.T + .16, S); p.usar(3.7, .6, 1.5, 2.2); p.usar(1.95, 1.2, 1.5, 1.9); radio(k, nivel, 2, .13, 1);
  const z = -F + .3; hdmi(nivel, 1.9, .08, z, { peca: "hdmi" }); caixa(nivel, .7, .05, .5, metal("#cfd3d9", .3), 1.9, .07, z + .28, "hdmi", .01); [2.75, 3.45].forEach((x) => usb(nivel, x, .07, z, { lado: -1, cor: "#3f74e6" })); rede(nivel, .9, .07, z); caixa(nivel, 1, .3, .5, plastico("#101013", .5), -.3, .07, z + .1, null, .04); p.usar(1.7, z + .3, 5, .6); miudezas(nivel, p, 105);

  const frio = camada(.54, 1.1, { nome: "Dissipador" }); caixa(frio, 2.2, .14, 2.2, cobre(), XV, 0, 0, null, .04); aletas(frio, 5, .5, 4.7, XV, .13, 0, 33, metal("#ccd1d7", .3), null, { base: .05 }); parafusos(frio, [[XV - 1.6, -1.6], [XV + 1.6, -1.6], [XV - 1.6, 1.6], [XV + 1.6, 1.6]], .63);

  const andar = camada(.94, 2.9, { nome: "Ventoinha e fonte" }); ventoinha(andar, 2.1, .78, XV, .24, 0, { cor: "#1a1b1f", corPas: "#2d2f35", pas: 7, marca: "140 MM" });
  fonte(andar, 3.5, 1, 4.4, 2.75, .02, .15, { linhas: ["FONTE", "100-240V  50/60Hz", "165W"], cor: "#1d1e22" }); forca(andar, 4.25, .34, -F + .2, { peca: "fonte" }); caixa(andar, .7, .2, .24, plastico("#e9e4d6", .4), 2, -.14, -1.9, "fonte", .03);

  // Tampa branca com a grade preta
  const tampa = camada(B, 7.4, { nome: "Tampa" }); laje(tampa, redondo(ALTO, PROF, .16), .2, branco, 0, H - .2, 0, null, .05, 4); laje(tampa, comFuros(redondo(ALTO, PROF, .16), redondo(ALTO - .26, PROF - .26, .08)), H - .1, branco, 0, 0, 0, null, .04, 3);
  tubo(tampa, 2.2, .03, preto, XV, H, 0, null, 2.2, .015); laje(tampa, comFuros(circulo(2.26, XV, 0), circulo(2.18, XV, 0)), .035, plastico("#d8d6d1", .4), 0, H, 0, null, .012); const furos = []; for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) { const x = (i + (j % 2) * .5) * .24, zf = j * .208; if (Math.hypot(x, zf) < 2.06) furos.push([XV + x, H + .031, zf]); } repetir(tampa, gTubo(.082, .008, .082, .001), vao, furos).castShadow = false;
  // Frente estreita: botão no alto, entrada embaixo
  tubo(tampa, .36, .05, plastico("#e2e0db", .4), -4.55, H * .42, F - .01, null, .36, .02).rotation.x = Math.PI / 2; impresso(tampa, marca(), .5, .5, "#7d8087", -4.55, H * .42, F + .044, { de: "frente" }).rotation.z = Math.PI / 2; caixa(tampa, .3, .02, .03, luz("#ffffff", 1.6), -4.05, H * .42, F - .008, null, .006); usb(tampa, 4.4, H * .3, F - .02, { cor: "#3f74e6" }); tubo(tampa, .1, .04, plastico("#c9c7c2", .4), 3.75, H * .42, F, null, .1, .015).rotation.x = Math.PI / 2; letreiro(tampa, "SERIES S", .18, "#a5a7ad", 2.4, H * .42, F + .004, { de: "frente", peso: 700, espaco: 2 }).rotation.z = Math.PI / 2;
  // Atrás: respiro e o vão das entradas
  respiro(tampa, 16, 5, .27, -2.7, H * .5, -F - .003, { r: .09 }); caixa(tampa, 5.4, .7, .05, vao, 1.9, .06, -F - .005, null, .05); hdmi(tampa, 1.9, .2, -F + .05); rede(tampa, .9, .1, -F + .06); forca(tampa, 4.25, .5, -F + .02); [-1, 1].forEach((l) => laje(tampa, redondo(.05, PROF - .8, .02, l * (ALTO / 2), 0), .1, plastico("#dddbd6", .45), 0, H * .4, 0, null, .01));
  laje(tampa, redondo(LADO - .7, PROF - .9, .5), PE + .02, borracha("#141416"), ALTO / 2 - .02, LADO / 2 - B, 0, null, .02).rotation.z = -Math.PI / 2;

  return { saida: [-.72, 3.39, -F - .05], piso: [ALTO, PROF], pisoEmPe: [LADO, PROF], pose: deitarParaAbrir(ALTO, LADO, PE, 1.2), escala: .84, largo: 15, alto: 11.6, abre: 6.6, centro: 5.3, sobe: 1.4 };
}

export default {
  comodo,
  controle: (k, g) => CONTROLES.xsx(k, g, { cor: "#eae8e3" }),
  montar,
  cena: "estrada",
  sobre: "O menor Xbox já feito, lançado em 2020 junto com o Series X. Roda os mesmos jogos com menos detalhes, custa bem menos e não tem leitor de disco: tudo é baixado.",
  ficha: [["Lançamento", "2020"], ["Processador", "AMD Zen 2, 8 núcleos"], ["Memória", "10 GB"], ["Jogo", "Baixado, sem disco"], ["Mudou", "Vídeo de 4 teraflops, contra 12 do Series X, e uma caixa quase 60% menor"]],
  dentro: [
    "De cima para baixo: a tampa com a grade redonda, a ventoinha ao lado da fonte, o dissipador, a placa e a base.",
    "Quase metade do espaço é da ventoinha, que tem uns 14 centímetros. Por ser tão grande, ela gira devagar e quase não se ouve.",
  ],
  defeitos: [
    { titulo: "Não cabe mais nenhum jogo", nome: "Memória SSD", falha: "Cheia", peca: "ssd", tela: "aviso", aviso: ["ARMAZENAMENTO", "CHEIO"],
      texto: "São 512 GB, e o sistema já ocupa uma parte. Com jogos que passam de 100 GB, ela enche com três ou quatro.",
      conserto: "Atrás há uma entrada para um cartão de expansão, tão rápido quanto a memória de dentro. Um HD comum na USB serve para guardar os jogos parados." },
    { titulo: "Não liga", nome: "Fonte de energia", falha: "Queimou", peca: "fonte", tela: "apagado",
      texto: "É uma das peças mais trocadas dele. Ela fica dentro e encaixa direto na placa, sem fio, e sofre com tomadas ruins e quedas de luz.",
      conserto: "Tire da tomada por dez segundos e tente direto na parede. Se nada acender, a fonte é trocada inteira: solta os parafusos e sai puxando para cima." },
    { titulo: "A TV fica sem sinal", nome: "Saída HDMI e chip de vídeo", falha: "Pinos tortos ou chip queimado", peca: "hdmi", tela: "semsinal",
      texto: "O console é leve, e um puxão no cabo leva tudo junto. Os pinos entortam, e um pico de energia pode queimar o chip que fica ao lado.",
      conserto: "Teste outro cabo e outra entrada da TV. Segure o botão de ligar por dez segundos e ligue de novo. Se a saída estiver frouxa, precisa de solda." },
    { titulo: "Desliga no meio do jogo", nome: "Chip principal", falha: "Pasta térmica seca", peca: "apu", tela: "apagado",
      texto: "O chip fica bem no meio do dissipador, ligado a ele por uma camada de pasta. Seca, ela deixa de levar o calor, e o console se apaga para se proteger.",
      conserto: "Confira antes se a grade preta está livre. Se continuar, uma assistência limpa tudo e troca a pasta." },
    { titulo: "Faz barulho e esquenta", nome: "Ventoinha", falha: "Poeira acumulada", peca: "ventoinha", tela: "aviso", aviso: ["O XBOX PRECISA", "DE VENTILAÇÃO"],
      texto: "Todo o ar passa pela grade preta. Encostada na parede ou coberta por outro aparelho, ela sufoca, e a poeira gruda nas pás.",
      conserto: "Deixe a grade virada para um lado livre e aspire por fora, com o console desligado. Se raspar, a ventoinha se troca com poucos parafusos." },
    { titulo: "O Wi-Fi cai toda hora", nome: "Placa do Wi-Fi", falha: "Sinal fraco", peca: "radio", tela: "aviso", aviso: ["SEM CONEXÃO", "COM A INTERNET"],
      texto: "Como tudo é baixado, este console vive da internet. A plaquinha do Wi-Fi fica embaixo da fonte, e móveis fechados ou o roteador longe derrubam o sinal.",
      conserto: "Aproxime o roteador ou use o cabo de rede, que resolve na hora. Desligue o console da tomada por um minuto para ele procurar a rede de novo." },
  ],
};
