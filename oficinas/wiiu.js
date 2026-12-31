// Wii U preto, deitado, por dentro e por fora.
import { Shape, redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica, abertura } from "../pecas-modernas.js";
import comodo from "../comodos/wiiu.js";

const LARG = 6.7, PROF = 10.1, ALTO = 1.8, MEIO = .62, R = .6; // MEIO: altura em que a tampa encontra a base. R: curva dos lados.

// Metade de baixo ou de cima da caixa, vista de frente. e: grossura da parede (0 = cheia).
function fatia(cima, e) {
  const s = new Shape(), a = LARG / 2, y0 = cima ? MEIO : 0, y1 = cima ? ALTO : MEIO, q = cima ? y1 : y0, d = cima ? -1 : 1, borda = cima ? y0 : y1; // q: lado da curva
  s.moveTo(-a, borda); s.lineTo(-a, q + d * R); s.quadraticCurveTo(-a, q, -a + R, q); s.lineTo(a - R, q); s.quadraticCurveTo(a, q, a, q + d * R); s.lineTo(a, borda);
  if (e) { s.lineTo(a - e, borda); s.lineTo(a - e, q + d * R); s.quadraticCurveTo(a - e, q + d * e, a - R, q + d * e); s.lineTo(-a + R, q + d * e); s.quadraticCurveTo(-a + e, q + d * e, -a + e, q + d * R); s.lineTo(-a + e, borda); }
  return s;
}
const frente = () => { const s = new Shape(), a = LARG / 2; s.moveTo(-a, R); s.lineTo(-a, ALTO - R); s.quadraticCurveTo(-a, ALTO, -a + R, ALTO); s.lineTo(a - R, ALTO); s.quadraticCurveTo(a, ALTO, a, ALTO - R); s.lineTo(a, R); s.quadraticCurveTo(a, 0, a - R, 0); s.lineTo(-a + R, 0); s.quadraticCurveTo(-a, 0, -a, R); return s; };

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, cabo, letreiro, disco, leitorOtico, placa, parafusos, plastico, liso, metal, luz, borracha, gCaixa, frontal, botao, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, ventoinha, hdmi, usb, forca, avMultipla, respiro, plano } = modernas(kit);
  const preto = liso("#17181b", .16), fosco = plastico("#1d1e22", .5, .1), grafite = plastico("#33353b", .42), escuro = plastico("#1b1c20", .55), vao = liso("#050506", .95), chapa = metal("#bcc1c8", .34), f = PROF / 2;

  // Base
  const base = camada(.08, -2, { nome: "Base" }); frontal(base, fatia(false, .14), PROF - .5, preto, 0, 0, -f + .2, null, .03); frontal(base, fatia(false, 0), .2, fosco, 0, 0, -f, null, .03); laje(base, redondo(LARG - .7, PROF - .8, .2), .04, chapa, 0, .16, 0, null, .01); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => tubo(base, .3, .1, borracha("#101012"), a * 2.5, -.08, b * 4.2));

  // Placa-mãe
  const nivel = camada(.3, -.5, { nome: "Placa-mãe" }), p = placa(nivel, 5.9, 8.9, 0, -.1, { semente: 1603, verde: "#1c4f86", claro: "#2f78b4" }), N = "nand", W = "radio";
  nucleo(nivel, p, "CPU + GPU", "MÓDULO DUPLO", 2.05, -.2, -1.9, null, { parte: .46, outros: [[.62, -.1, .24, .3]] }); memoria(nivel, p, [[-2.2, -2.6], [-2.2, -1.3], [1.85, -2.6], [1.85, -1.3]], { nome: "DDR3", codigo: "512 MB" }); regulagem(nivel, p, [[-1.4, -3.35], [-.5, -3.35], [.4, -3.35]]); [[2.6, .1], [2.6, -.4], [2.1, .1]].forEach(([x, z]) => p.capacitor(x, z, .17, .4));
  p.chip("MEMÓRIA", "32 GB", 1.35, 1.15, -1.5, .75, N, 2); p.chip("SOM", "", .7, .7, .3, .6, null, 4); p.chip("DISCO", "", .6, .6, 1.5, .95, null, 4);
  // Os rádios: o maior só conversa com o GamePad
  caixa(nivel, 1.7, .07, 1.5, plastico("#1f6a45", .45), 1.75, .1, 2.6, W, .01); caixa(nivel, 1.4, .18, 1, metal("#d3d7dc", .26), 1.75, .16, 2.7, W, .03); letreiro(nivel, "GAMEPAD", .19, "#3a3d44", 1.75, .345, 2.7, { peso: 800 }).userData.peca = W; [1.35, 2.15].forEach((x) => tubo(nivel, .07, .07, metal("#e2b84a", .25), x, .17, 2, W)); p.usar(1.75, 2.6, 1.9, 1.7);
  [[[1.35, .24, 2], [.6, .3, 1.7], [-.6, .22, 1.9], [-2.6, .22, 1.7]], [[2.15, .24, 2], [2.5, .3, 1.5], [2.72, .22, .9], [2.74, .22, .6]]].forEach((c) => cabo(nivel, c, .045, plastico("#17181b", .5))); caixa(nivel, 1.15, .16, .95, metal("#d3d7dc", .26), -.1, .08, 2.75, null, .03); letreiro(nivel, "WI-FI", .18, "#3a3d44", -.1, .245, 2.75, { peso: 800 }); p.usar(-.1, 2.75, 1.4, 1.2);
  tubo(nivel, .46, .1, escuro, -1.9, .07, 2.85); tubo(nivel, .38, .1, metal("#d6dade", .16), -1.9, .14, 2.85, null, .38, .04); letreiro(nivel, "+", .36, "#8b9099", -2.05, .242, 2.85); caixa(nivel, .14, .03, .8, metal("#e4e7ea", .2), -1.9, .235, 2.85, null, .01); p.usar(-1.9, 2.85, 1.1, 1.1);
  // Tomadas de trás e da frente
  const zt = -4.5; forca(nivel, 2.3, .07, zt, { peca: "forca" }); caixa(nivel, .5, .4, .34, plastico("#c8342a", .35), 1.45, .07, zt + .04, null, .06); caixa(nivel, .32, .2, .06, vao, 1.45, .17, zt - .12, null, .04); hdmi(nivel, .7, .08, zt, { peca: "hdmi" }); avMultipla(nivel, -.4, .07, zt, { w: 1.1 }); [-1.55, -2.25].forEach((x) => usb(nivel, x, .1, zt, { lado: -1 })); [2.3, 1.45, .7, -.4, -1.9].forEach((x) => p.usar(x, zt + .2, 1.3, .8));
  [-2.3, -1.6].forEach((x) => usb(nivel, x, .1, 4.36, { peca: "usb", w: .54 })); [-2.3, -1.6].forEach((x) => caixa(nivel, .5, .2, .5, metal("#cfd3d9", .28), x, .1, 4.06, "usb", .02)); caixa(nivel, 1.2, .16, .8, metal("#cfd3d9", .3), -.4, .08, 3.95, null, .02); caixa(nivel, .9, .05, .05, vao, -.4, .13, 4.34, null, .005); tubo(nivel, .12, .1, plastico("#c8342a", .35), .55, .12, 4.3).rotation.x = Math.PI / 2; [-1.95, -.4, .55].forEach((x) => p.usar(x, 4.1, 1.5, .8)); miudezas(nivel, p, 110);

  // Dissipador e ventoinha
  const frio = camada(.56, .8, { nome: "Dissipador e ventoinha" }); laje(frio, redondo(4.6, 2.5, .15, .3, -1.9), .06, chapa, 0, 0, 0, null, .015); aletas(frio, 3.5, .74, 2, .35, .06, -1.9, 25, metal("#c4c8ce", .3)); [-2.3, -1.6].forEach((z) => tuboDeCalor(frio, [[-1.2, .12, z], [.4, .1, z], [2, .16, z], [2.3, .5, z], [1.8, .8, z], [-.8, .8, z]], .09)); parafusos(frio, [[-1.8, -2.9], [2.4, -2.9], [-1.8, -.9], [2.4, -.9]], .06); ventoinha(frio, .56, .4, -1.7, .32, -4.05, { eixo: "z", cor: "#26272c", pas: 9, peca: null, marca: "" }); caixa(frio, 1.6, .5, .8, escuro, -1.7, .02, -3.3, null, .08);

  // Leitor de disco, com os roletes que puxam o disco
  const leitor = camada(.98, 3.2, { nome: "Leitor de disco" }), L = "leitor"; laje(leitor, comFuros(redondo(5.4, 5.7, .14, 0, 1.7), redondo(3.9, 3.1, .2, .1, 1.35)), .5, chapa, 0, 0, 0, null, .025); caixa(leitor, 4, .04, 3.2, escuro, .1, .04, 1.35, null, .01); tubo(leitor, .44, .2, metal("#c9cdd3", .2), -.85, .24, 1.35); tubo(leitor, .15, .14, metal("#eef0f3", .1), -.85, .43, 1.35); leitorOtico(leitor, .05, .02, 1.35, 2, null, L);
  tubo(leitor, .16, 4.7, plastico("#3b3e46", .85), 2.35, .5, 4.1, L, .16, .04).rotation.z = Math.PI / 2; [-2.5, 2.45].forEach((x) => { tubo(leitor, .22, .14, plastico("#e9e6dd", .4), x, .5, 4.1, L).rotation.z = Math.PI / 2; caixa(leitor, .1, .36, .46, chapa, x, .3, 4.1, L, .02); }); plano(leitor, 1.8, .6, etiquetaTecnica(480, 160, ["LEITOR DE DISCO", "CLASS 1 LASER"], { barras: false }), 1.4, .506, -.66);

  const cd = camada(1.34, 4.5, { frente: 2.7, nome: "Disco" }); disco(cd, 2.26, rotuloDisco("tinta", 2.6, "SPLATOON", "DISCO DO WII U", "#101a3ae0", "#ffb52e"), 0, 0, 1.4);

  // Tampa, com a frente inteira
  const tampa = camada(.08, 7.2, { nome: "Tampa" }), azul = luz("#4fb8ff", 1.8); frontal(tampa, fatia(true, .13), PROF - .5, preto, 0, 0, -f + .2, null, .035, 4); frontal(tampa, fatia(true, 0), .2, fosco, 0, 0, -f, null, .03); frontal(tampa, comFuros(frente(), abertura(4.78, .17, -.5, 1.24, .08)), .3, preto, 0, 0, f - .3, null, .07, 4); caixa(tampa, 5, .3, .05, vao, -.5, 1.1, f - .26, null, .01);
  // Portinha da frente: atrás dela ficam duas entradas USB, o cartão de memória e o botão de sincronizar
  frontal(tampa, comFuros(redondo(4.86, .74, .12), redondo(4.8, .68, .1)), .012, vao, -.5, .62, f - .002, null, 0); letreiro(tampa, "WII U", .25, "#9da2ab", 1.2, .62, f + .008, { de: "frente", peso: 700 });
  botao(tampa, .2, .06, grafite, 2.52, 1.24, f - .01, null, .025); botao(tampa, .15, .06, grafite, 2.52, .62, f - .01, null, .025); caixa(tampa, .3, .05, .03, azul, 2.52, .92, f - .008, null, .02); [["POWER", 1.46], ["EJECT", .36]].forEach(([l, y]) => letreiro(tampa, l, .1, "#8d929b", 2.52, y, f + .006, { de: "frente", peso: 700, espaco: 2 }));
  // Respiros: atrás, dos lados e um friso em volta
  respiro(tampa, 10, 4, .2, -1.7, 1.14, -f - .004, { r: .07 }); [-1, 1].forEach((l) => { respiro(tampa, 16, 2, .24, l * (LARG / 2 + .003), .92, -1.4, { de: "lado", r: .07 }); caixa(tampa, .02, .03, PROF - .5, vao, l * (LARG / 2), MEIO - .015, -.05, null, .002); });

  return { saida: [.7, .55, -PROF / 2], piso: [LARG, PROF], largo: 12.4, alto: 6.4, abre: 11, centro: 1.7, sobe: 2.4 };
}

export default {
  comodo,
  montar,
  cena: "tinta",
  sobre: "Lançado em 2012, trouxe o GamePad: um controle com tela, para jogar no sofá com a TV desligada. Vendeu pouco, mas abriu caminho para o Switch. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2012"], ["Processador", "IBM Espresso, 3 núcleos, 1,24 GHz"], ["Memória", "2 GB"], ["Jogo", "Disco óptico de 25 GB"], ["Vendidos", "13,56 milhões"]],
  dentro: [
    "De cima para baixo: a tampa, o disco, o leitor, o dissipador com a ventoinha, a placa e a base. O processador e o chip de vídeo dividem a mesma peça.",
    "O GamePad recebe a imagem por um rádio só dele, quase sem atraso. A bateria dele dura de três a cinco horas; quando cansa, a troca é simples.",
  ],
  defeitos: [
    { titulo: "Aparece o erro 160-0103", nome: "Memória interna", falha: "Dados corrompidos", peca: "nand", tela: "aviso", aviso: ["CODIGO DE ERRO", "160-0103"],
      texto: "O sistema mora em um chip soldado na placa. Em alguns aparelhos ele perde dados, principalmente depois de anos sem ligar, e o console para nesse erro.",
      conserto: "Ligue o console de vez em quando e copie seus jogos salvos. Depois do erro, só um técnico consegue recuperar ou trocar o chip." },
    { titulo: "O disco não é lido ou não sai", nome: "Leitor de disco", falha: "Lente suja ou roletes gastos", peca: "leitor", tela: "aviso", aviso: ["NAO FOI POSSIVEL", "LER O DISCO"],
      texto: "Não há gaveta: roletes de borracha puxam o disco. Com poeira na lente ou borracha gasta, ele não lê, faz barulho ou prende o disco.",
      conserto: "Limpe a lente com cotonete e álcool isopropílico. Se o disco prendeu, não puxe à força: abra o leitor e solte os roletes." },
    { titulo: "O GamePad não conecta", nome: "Rádio do GamePad", falha: "Sem sinal", peca: "radio", tela: "controle",
      texto: "Um rádio dentro do console manda a imagem para a tela do controle. Antena solta, parede no caminho ou outros aparelhos sem fio cortam o sinal.",
      conserto: "Chegue mais perto e sincronize pelo botão vermelho, atrás da portinha. Se não resolver, encaixe de novo os fios da antena." },
    { titulo: "Sem imagem na TV", nome: "Entrada HDMI", falha: "Solta ou amassada", peca: "hdmi", tela: "semsinal",
      texto: "O GamePad liga, mas a TV fica sem sinal. Puxões no cabo entortam os pinos ou soltam a entrada da placa.",
      conserto: "Teste outro cabo e outra entrada da TV. Se os pinos estiverem tortos, a entrada precisa ser trocada com solda." },
    { titulo: "O disco externo some", nome: "Entradas USB", falha: "Pouca energia", peca: "usb", tela: "aviso", aviso: ["DISPOSITIVO USB", "DESCONECTADO"],
      texto: "A memória interna é pequena, e muita gente liga um disco rígido por fora. As entradas USB dão pouca energia, e ele desliga no meio do jogo.",
      conserto: "Use um disco com fonte própria ou um cabo em Y, que ocupa duas entradas. Um pen drive não é recomendado para guardar jogos." },
    { titulo: "A luz pisca e ele não liga", nome: "Entrada de energia", falha: "Fonte em proteção", peca: "forca", tela: "apagado",
      texto: "A fonte fica fora do console, em uma caixa preta no cabo. Um pico de luz faz ela se desligar sozinha para se proteger.",
      conserto: "Tire a fonte da tomada por alguns minutos e ligue direto na parede, sem extensão. Se continuar, teste outra fonte igual." },
  ],
};
