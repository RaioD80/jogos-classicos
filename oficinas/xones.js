// Xbox One S, deitado: branco, com a fonte por dentro e a grade redonda da ventoinha em cima.
import { redondo, comFuros, rotuloDisco, textura, circulo } from "../pecas.js";
import { modernas, etiquetaTecnica, abertura } from "../pecas-modernas.js";
import * as CONTROLES from "../controles-modernos.js";
import comodo from "../comodos/xone.js";

const LARG = 11.13, PROF = 8.68, ALTO = 2.42, F = PROF / 2, B = .5, XV = 2.75, ZV = -1.4, XL = -2.6, ZL = 1.35; // B: altura da base. XV e ZV: ventoinha. XL e ZL: leitor.

/** Botão com a marca, feita de dois traços que se cruzam. */
export const marca = () => textura(128, 128, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.globalCompositeOperation = "destination-out"; g.lineWidth = 11; g.strokeStyle = "#000"; g.beginPath(); g.moveTo(22, 14); g.quadraticCurveTo(74, 44, 104, 116); g.moveTo(106, 14); g.quadraticCurveTo(54, 44, 24, 116); g.stroke(); });
/** Leitor de Blu-ray com os roletes que puxam o disco. x e z: centro. */
export function leitorDeFenda({ laje, caixa, tubo, leitorOtico, plano, metal, plastico }, pai, x, z, prof = 5.1) {
  const claro = plastico("#e9e6dd", .4), R = "roletes", f = z + prof / 2;
  laje(pai, comFuros(redondo(5.5, prof, .14, x, z), redondo(4.4, 3.5, .2, x, z - .05)), .78, metal("#b7bcc3", .34), 0, 0, 0, null, .03); caixa(pai, 4.5, .04, 3.6, plastico("#141417", .6), x, .06, z - .05, null, .01);
  tubo(pai, .5, .22, metal("#c9cdd3", .2), x - 1.05, .4, z - .05); tubo(pai, .16, .16, metal("#eef0f3", .1), x - 1.05, .6, z - .05); leitorOtico(pai, x - .05, .14, z - .05, 2.2, null, "lente");
  tubo(pai, .19, 4.8, plastico("#3b3e46", .85), x + 2.4, .48, f + .2, R, .19, .05).rotation.z = Math.PI / 2; [-2.5, 2.5].forEach((d) => caixa(pai, .14, .48, .7, claro, x + d, .2, f + .1, R, .03)); tubo(pai, .25, .16, claro, x + 2.74, .48, f + .2, R, .25, .03).rotation.z = Math.PI / 2;
  plano(pai, 1.9, .5, etiquetaTecnica(480, 140, ["LEITOR DE BLU-RAY 4K"], { barras: false }), x + 1.4, .786, f - .34);
}
/** Plaquinha do Wi-Fi e do controle sem fio, com as duas antenas. */
export function radio({ caixa, letreiro, tubo, cabo, metal, plastico }, pai, x, y, z, peca = "radio") {
  caixa(pai, 1.1, .08, 1.5, plastico("#0f2f4a", .5, .05), x, y, z, peca, .02); caixa(pai, .9, .14, 1, metal("#d3d7dc", .3), x, y + .07, z - .14, peca, .03); letreiro(pai, "WI-FI", .2, "#30343c", x, y + .214, z - .14, { peso: 800 }).userData.peca = peca;
  [[-.28, "#e9e6dd"], [.28, "#2a2c31"]].forEach(([d, cor], i) => { tubo(pai, .1, .1, metal("#d9b25a", .3), x + d, y + .07, z + .56, peca, .1, .02); cabo(pai, [[x + d, y + .18, z + .56], [x + d - .1, y + .34, z + .95], [x + d - .5, y + .22, z + 1.3 + i * .15], [x - 1.1, y + .14, z + 1.2 + i * .25]], .045, plastico(cor, .5), peca); });
}

function montar(kit) {
  const k = modernas(kit), { camada, repetir, caixa, tubo, laje, letreiro, impresso, bandeja, disco, placa, parafusos, plastico, liso, metal, prateado, borracha, gTubo, frontal, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, hd, fonte, hdmi, usb, rede, forca, respiro } = k;
  const branco = plastico("#eceae6", .5, .06), preto = plastico("#1a1a1d", .55, .1), vao = liso("#0a0a0b", .95), H = ALTO - B;

  const base = camada(0, -2.6, { nome: "Base" }); laje(base, redondo(LARG - .7, PROF - .7, .3), .2, preto, 0, 0, 0, null, .04); bandeja(base, LARG - .1, PROF - .1, .14, B, branco); laje(base, redondo(LARG - .7, PROF - .7, .2), .04, metal("#b7bcc3", .34), 0, .2, 0, null, .01);

  const nivel = camada(.3, -.7, { nome: "Placa-mãe" }), p = placa(nivel, 10.2, 7.7, 0, -.2, { semente: 1681, verde: "#1b4f63", claro: "#2f86a0" });
  nucleo(nivel, p, "APU", "8 NÚCLEOS + VÍDEO", 2, XV, ZV, null, { parte: .58 });
  memoria(nivel, p, [[XV - 1.85, ZV - 1], [XV - 1.85, ZV], [XV - 1.85, ZV + 1], [XV + 1.85, ZV - 1], [XV + 1.85, ZV], [XV + 1.85, ZV + 1], [XV - .6, ZV + 1.75, Math.PI / 2], [XV + .6, ZV + 1.75, Math.PI / 2]], { nome: "DDR3", codigo: "1 GB", w: .62, d: .82 });
  p.chip("PONTE SUL", "X861949", 1.2, 1.2, -1.4, -.3, null, 4); p.chip("NAND", "8 GB", .85, .65, -3, .9, null, 2); p.chip("REFORÇO", "HDMI", .62, .62, -1.6, -2.75, "hdmi", 4); regulagem(nivel, p, [[XV - 1, ZV - 1.7], [XV - .2, ZV - 1.7], [XV + .6, ZV - 1.7]]); p.usar(-4.2, 1.6, 1.4, 1.9); radio(k, nivel, -4.2, .13, 1.4);
  const z = -F + .22; hdmi(nivel, -1.6, .08, z, { peca: "hdmi" }); caixa(nivel, .7, .05, .5, metal("#cfd3d9", .3), -1.6, .07, z + .28, "hdmi", .01); hdmi(nivel, -.7, .08, z); [.2, 1].forEach((x) => usb(nivel, x, .07, z, { lado: -1, cor: "#3f74e6" })); rede(nivel, 3.1, .07, z); caixa(nivel, .6, .4, .22, plastico("#e9e6dd", .5), 2.1, .07, z, null, .04); p.usar(.8, z + .35, 6.6, .75); miudezas(nivel, p, 165);

  const frio = camada(.54, 1, { nome: "Dissipador" }); caixa(frio, 2.1, .14, 2.1, cobre(), XV, 0, ZV, null, .04); aletas(frio, 4, .46, 4, XV, .13, ZV, 27, metal("#c5cad1", .32)); [-.7, 0, .7].forEach((d) => tuboDeCalor(frio, [[XV + d, .1, ZV - 1], [XV + d, .12, ZV + 1], [XV + d * 1.5, .3, ZV + 1.8], [XV + d * 1.8, .46, ZV + 2.05]], .12)); parafusos(frio, [[XV - 1.75, ZV - 1.75], [XV + 1.75, ZV - 1.75], [XV - 1.75, ZV + 1.75], [XV + 1.75, ZV + 1.75]], .58);

  // Andar de cima: a fonte veio para dentro e divide o espaço com o leitor, o disco rígido e a ventoinha
  const andar = camada(.84, 2.8, { nome: "Fonte, leitor e ventoinha" }); ventoinha(andar, 1.95, .86, XV, .26, ZV, { cor: "#1d1e22", corPas: "#2f3138", pas: 9, marca: "120 MM" }); leitorDeFenda(k, andar, XL, ZL);
  fonte(andar, 5.3, .8, 2.4, XL, 0, -2.75, { linhas: ["FONTE", "100-240V  50/60Hz", "12V  9,6A"] }); forca(andar, -4.5, .1, -F + .1, { peca: "fonte" }); hd(andar, XV + .1, .04, 2.75, { w: 3.77, d: 2.6, tamanho: "500 GB" }); [-1, 1].forEach((l) => caixa(andar, .1, .46, 2.6, preto, XV + .1 + l * 1.95, 0, 2.75, "hd", .03));
  const cd = camada(1.46, 4.4, { frente: 3, nome: "Disco Blu-ray" }); disco(cd, 2.26, rotuloDisco("mar", 2.6, "SEA OF THIEVES", "BLU-RAY", "#0b2f3ae0", "#ffe9b0"), XL, 0, ZL);

  // Tampa branca: em cima, lisa com a grade redonda; embaixo, toda furadinha
  const tampa = camada(B, 7.6, { nome: "Tampa" }), meio = H * .5; laje(tampa, redondo(LARG, PROF, .14), H - meio, branco, 0, meio, 0, null, .05, 4); laje(tampa, redondo(LARG - .16, PROF - .16, .14), .06, vao, 0, meio - .05, 0, null, .01); laje(tampa, comFuros(redondo(LARG, PROF - .3, .14, 0, -.15), redondo(LARG - .3, PROF - .6, .1, 0, -.15)), meio - .05, branco, 0, 0, 0, null, .04);
  const furos = []; for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) { const x = (i + (j % 2) * .5) * .24, zf = j * .208; if (Math.hypot(x, zf) < 2.1) furos.push([XV + x, H + .003, ZV + .5 + zf]); } repetir(tampa, gTubo(.086, .012, .086, .001), vao, furos).castShadow = false;
  // Frente: fenda do disco à esquerda, furos à direita e o botão no alto
  const f = F; frontal(tampa, comFuros(abertura(LARG, meio - .05, 0, 0, .06), abertura(4.95, .15, XL, .12, .07)), .3, branco, 0, (meio - .05) / 2, f - .3, null, .03); caixa(tampa, 5.1, .3, .06, vao, XL, .46, f - .2); caixa(tampa, .3, .1, .05, prateado("#c9ccd2"), .45, .56, f - .015, null, .04); usb(tampa, -4.9, .1, f - .02, { cor: "#3f74e6" }); tubo(tampa, .09, .04, preto, -4.2, .22, f - .01, null, .09, .015).rotation.x = Math.PI / 2;
  respiro(tampa, 17, 4, .24, 3.3, .46, f + .003, { de: "frente", r: .076 }); [-1, 1].forEach((l) => respiro(tampa, 34, 4, .24, l * (LARG / 2 + .003), .46, -.15, { de: "lado", r: .076 })); respiro(tampa, 40, 3, .24, .2, .7, -F - .003, { r: .07 });
  tubo(tampa, .36, .05, plastico("#dcdad5", .4), 4.75, meio + .48, f - .01, null, .36, .02).rotation.x = Math.PI / 2; impresso(tampa, marca(), .5, .5, "#8b8e95", 4.75, meio + .48, f + .044, { de: "frente" }); letreiro(tampa, "XBOX ONE S", .15, "#a5a7ad", -4.55, meio + .3, f + .004, { de: "frente", peso: 600, espaco: 2 });

  return { saida: [-1.6, .46, -F - .1], piso: [LARG, PROF], largo: 17.4, alto: 6.2, abre: 11.8, centro: .9, sobe: 2.2 };
}

export default {
  comodo,
  fonteDaSala: false,
  controle: (k, g) => CONTROLES.xone(k, g, { cor: "#e6e4df" }),
  montar,
  cena: "mar",
  sobre: "Em 2016 o Xbox One encolheu 40%, ficou branco e guardou a fonte por dentro: acabou o tijolo no chão. Foi também o primeiro Xbox a tocar filmes em Blu-ray 4K.",
  ficha: [["Lançamento", "2016"], ["Processador", "AMD Jaguar, 8 núcleos de 1,75 GHz"], ["Memória", "8 GB"], ["Jogo", "Blu-ray de até 50 GB"], ["Mudou", "Fonte por dentro e filmes em 4K. A tomada do Kinect sumiu, e a câmera passou a precisar de um adaptador"]],
  dentro: [
    "De cima para baixo: a tampa com a grade redonda, o disco, o andar da fonte, do leitor, do disco rígido e da ventoinha, o dissipador, a placa e a base.",
    "Para caber em uma caixa tão menor, o chip encolheu e a fonte perdeu a ventoinha que tinha: agora a grande cuida de tudo.",
  ],
  defeitos: [
    { titulo: "A TV diz que não há sinal", nome: "Chip da saída HDMI", falha: "Queimou", peca: "hdmi", tela: "semsinal",
      texto: "Perto da saída há um chip que reforça a imagem antes de ela ir para a TV. Um pico de energia pode queimar só ele, e a saída parece perfeita por fora.",
      conserto: "Confira se o cabo está em HDMI OUT, e não em HDMI IN, e teste outro cabo. Se a TV continuar sem sinal, uma assistência troca o chip sem trocar a placa." },
    { titulo: "O disco não entra com ele em pé", nome: "Roletes do leitor", falha: "Puxam torto", peca: "roletes", tela: "aviso", aviso: ["INSIRA UM", "DISCO"],
      texto: "Em pé, o disco encosta na borda da fenda e os roletes puxam de lado. Com o tempo eles gastam, e aparecem estalos ou barulho de raspar.",
      conserto: "Deite o console para colocar o disco. Se o barulho continuar com ele deitado, o leitor está gasto e precisa de conserto." },
    { titulo: "Aparece um erro ao ligar", nome: "Disco rígido", falha: "Dados corrompidos", peca: "hd", tela: "aviso", aviso: ["ALGO DEU", "ERRADO E106"],
      texto: "O sistema mora no disco rígido. Quando não consegue ler, o console mostra a letra E e um número. Falta de luz no meio de uma atualização é a causa mais comum.",
      conserto: "A Microsoft ensina no site dela a reinstalar o sistema com um pen drive. Se o erro voltar, o disco está no fim e deve ser trocado." },
    { titulo: "Não liga", nome: "Fonte de energia", falha: "Desarmou ou queimou", peca: "fonte", tela: "apagado",
      texto: "Quando a energia oscila, a fonte se desliga para se proteger, e o console parece morto. Se o pico foi forte, ela não volta mais.",
      conserto: "Tire da tomada, espere dez segundos e ligue de novo, direto na parede. Se nada acender, a fonte sai inteira e é trocada por outra." },
    { titulo: "Faz barulho e esquenta", nome: "Ventoinha", falha: "Poeira acumulada", peca: "ventoinha", tela: "aviso", aviso: ["VENTILAÇÃO", "INSUFICIENTE"],
      texto: "A grade redonda fica virada para cima, e a poeira cai direto na ventoinha. Ela perde o equilíbrio, raspa e gira cada vez mais rápido.",
      conserto: "Não ponha nada em cima da grade. Com o console desligado, aspire por fora. Se continuar raspando, troque a ventoinha, que é barata." },
    { titulo: "O Wi-Fi cai ou some", nome: "Placa do Wi-Fi", falha: "Mau contato", peca: "radio", tela: "aviso", aviso: ["SEM CONEXÃO", "COM A INTERNET"],
      texto: "Uma plaquinha separada cuida do Wi-Fi e do controle sem fio, com duas antenas presas por fio. Se um fio se solta, o sinal fica fraco ou desaparece.",
      conserto: "Reinicie o roteador e teste com o cabo de rede. Se pelo cabo funcionar, o problema é a plaquinha: encaixe de novo os fios ou troque a peça." },
  ],
};
