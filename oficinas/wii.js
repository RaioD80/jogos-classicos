// Wii, em pé no suporte. Para abrir, ele sai do suporte e deita.
import { redondo, comFuros, rotuloDisco, textura } from "../pecas.js";
import { modernas, etiquetaTecnica, abertura } from "../pecas-modernas.js";
import comodo from "../comodos/wii.js";

const LARG = 5.9, PROF = 8.1, ALTO = 1.66, INCLINA = .17, SUPORTE = .36; // medidas deitado. INCLINA: em pé, a frente fica mais alta.
const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };

/** Desenha o Wii. familia: o modelo que fica deitado, sem as entradas do GameCube. */
export function wii(kit, { familia = false } = {}) {
  const { camada, repetir, caixa, tubo, laje, perfil, letreiro, impresso, disco, leitorOtico, placa, parafusos, plastico, liso, metal, prateado, luz, gCaixa, gTubo, frontal, botao, nucleo, memoria, miudezas, regulagem, aletas, ventoinha, usb, forca, avMultipla, respiro, plano } = modernas(kit);
  const branco = liso("#eceae3", .2), fosco = plastico("#e2e0d8", .45, .05), cinza = plastico("#b3b6bb", .42), escuro = plastico("#1b1c20", .55), vao = liso("#0a0b0d", .9), chapa = metal("#bcc1c8", .34), azul = luz("#53c6ff", 2), f = PROF / 2;

  // Suporte: uma rampa cinza que segura o console em pé
  if (!familia) { const suporte = camada(0, 0, { solta: true, mover: (v, total) => { const s = suave(0, .42, total); return [4.4 * s, 0, -5.2 * s]; } }), corSup = plastico("#9a9da3", .4), rampa = (h) => [[-2.9, 0], [2.9, 0], [2.9, h + 1.02], [-2.9, h]];
  laje(suporte, redondo(3.6, 6.4, .3), .2, corSup, 0, 0, 0, null, .07, 3); perfil(suporte, rampa(.5), 1.7, plastico("#85888e", .5), 0, .04, 0, null, .03); [-1, 1].forEach((l) => perfil(suporte, rampa(1.06), .26, corSup, l * (ALTO / 2 + .16), .04, 0, null, .09)); perfil(suporte, [[2.7, .1], [3, .1], [3, 1.9], [2.7, 1.86]], 1.9, corSup, 0, .04, 0, null, .08); }

  // Base
  const base = camada(0, -1.7, { nome: "Base" });
  laje(base, redondo(LARG, PROF, .12), .12, branco, 0, 0, 0, null, .05); laje(base, comFuros(redondo(LARG, PROF, .12), redondo(LARG - .24, PROF - .24, .08)), .56, branco, 0, .06, 0, null, .04); laje(base, redondo(LARG - .5, PROF - .5, .1), .04, chapa, 0, .12, 0, null, .01);
  repetir(base, gTubo(.12, .4, .15), fosco, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (LARG / 2 - .35), .12, b * (f - .35)]));

  // Placa-mãe
  const nivel = camada(.2, -.35, { nome: "Placa-mãe" }), p = placa(nivel, 5.3, 7.3, 0, -.05, { semente: 57, verde: "#17506a", claro: "#2a7d9c" }), B = "bluetooth";
  nucleo(nivel, p, "GPU", "HOLLYWOOD", 1.35, -.75, -.5, "gpu", { parte: .46, outros: [[.42, 0, .22, .34]] }); nucleo(nivel, p, "CPU", "BROADWAY", 1.05, .95, -.5, null, { parte: .4 }); memoria(nivel, p, [[-1.95, -.6], [-.7, .85, Math.PI / 2]], { nome: "GDDR3", codigo: "64 MB" });
  p.chip("NAND", "512 MB", .8, 1.2, 1.7, 1.7); p.chip("SOM", "", .6, .6, .6, 1.5, null, 4); regulagem(nivel, p, [[2.1, -1.6], [2.1, -.5]]);
  // Módulos de rádio: um do Bluetooth, dos controles, e outro do Wi-Fi
  caixa(nivel, 1.2, .06, 1.5, plastico("#1f6a45", .45), -1.7, .1, 2.6, B, .01); caixa(nivel, .9, .16, .95, metal("#d3d7dc", .26), -1.7, .15, 2.75, B, .03); letreiro(nivel, "BLUETOOTH", .15, "#3a3d44", -1.7, .315, 2.75, { peso: 800 }).userData.peca = B; caixa(nivel, 1, .12, .16, plastico("#e9e4d6", .4), -1.7, .07, 1.92, B, .02); p.usar(-1.7, 2.5, 1.4, 1.8);
  caixa(nivel, 1.3, .18, 1.1, metal("#d3d7dc", .26), .3, .08, 2.8, null, .03); letreiro(nivel, "WI-FI", .2, "#3a3d44", .3, .265, 2.8, { peso: 800 }); p.usar(.3, 2.8, 1.5, 1.3);
  // Bateria do relógio
  const b = "bateria"; tubo(nivel, .46, .1, escuro, 1.85, .07, 3.0, b); tubo(nivel, .38, .1, metal("#d6dade", .16), 1.85, .14, 3.0, b, .38, .04); letreiro(nivel, "+", .36, "#8b9099", 1.7, .242, 3.0).userData.peca = b; caixa(nivel, .14, .03, .8, metal("#e4e7ea", .2), 1.85, .235, 3.0, b, .01); p.usar(1.85, 3, 1.05, 1.05);
  // Tomadas de trás: energia, imagem e som, USB e a da barra de sensor, que é vermelha
  const zt = -3.72; forca(nivel, 2, .07, zt); avMultipla(nivel, .75, .07, zt, { w: 1.2 }); [-.45, -.72].forEach((x) => usb(nivel, x, .08, zt, { lado: -1, emPe: true, w: .44 })); caixa(nivel, .56, .4, .34, plastico("#c8342a", .35), -1.7, .07, zt + .04, "sensor", .06); caixa(nivel, .36, .2, .06, vao, -1.7, .17, zt - .12, "sensor", .04); [2, .75, -.6, -1.7].forEach((x) => p.usar(x, zt + .15, 1.2, .7)); miudezas(nivel, p, 90);

  // Dissipador e ventoinha
  const frio = camada(.46, .85, { nome: "Dissipador e ventoinha" }); laje(frio, redondo(4.4, 2.3, .15, -.1, -.5), .06, chapa, 0, 0, 0, null, .015); aletas(frio, 3.4, .36, 1.9, -.1, .05, -.5, 23, metal("#c4c8ce", .3)); parafusos(frio, [[-2.1, -1.4], [1.9, -1.4], [-2.1, .4], [1.9, .4]], .06);
  ventoinha(frio, .56, .34, -1.75, .3, -3.2, { eixo: "z", cor: "#26272c", pas: 9, peca: null }); caixa(frio, 1.6, .5, .9, escuro, -1.75, .02, -2.3, null, .08);

  // Leitor de disco, com os roletes que puxam o disco
  const leitor = camada(.86, 2.5, { nome: "Leitor de disco" }), R = "roletes";
  laje(leitor, comFuros(redondo(5.3, 5.5, .14, 0, 1.05), redondo(3.9, 3.1, .2, .1, .7)), .5, chapa, 0, 0, 0, null, .025); caixa(leitor, 4, .04, 3.2, escuro, .1, .04, .7, null, .01); tubo(leitor, .44, .2, metal("#c9cdd3", .2), -.85, .24, .7); tubo(leitor, .15, .14, metal("#eef0f3", .1), -.85, .43, .7); leitorOtico(leitor, .05, .02, .7, 2, null, "lente");
  tubo(leitor, .16, 4.6, plastico("#3b3e46", .85), 2.3, .5, 3.35, R, .16, .04).rotation.z = Math.PI / 2; [-2.45, 2.4].forEach((x) => { tubo(leitor, .22, .14, plastico("#e9e6dd", .4), x, .5, 3.35, R).rotation.z = Math.PI / 2; caixa(leitor, .1, .36, .46, chapa, x, .3, 3.35, R, .02); }); plano(leitor, 1.7, .56, etiquetaTecnica(480, 160, ["LEITOR DE DISCO", "CLASS 1 LASER"], { barras: false }), 1.4, .506, -1.32);

  const cd = camada(1.22, 3.5, { frente: 2.5, nome: "Disco" });
  disco(cd, 2.26, rotuloDisco("boliche", 3.9, "WII SPORTS", "DISCO DO WII", "#ffffffe8", "#2a6fb0"), 0, 0, 1);

  // Tampa e frente
  const tampa = camada(.62, 5.4, { nome: "Tampa" }), T = ALTO - .62;
  caixa(tampa, LARG, T, PROF - .16, branco, 0, 0, -.08, null, .06); frontal(tampa, comFuros(abertura(LARG, ALTO - .02, 0, T - ALTO / 2 + .01, .1), abertura(4.76, .3, -.1, -.12, .1)), .24, branco, 0, 0, f - .24, null, .04, 3);
  caixa(tampa, 4.8, .3, .05, vao, -.1, -.27, f - .12, null, .01); [-.02, -.25].forEach((y) => caixa(tampa, 4.6, .035, .12, azul, -.1, y, f - .1, null, .01));
  // Clarão azul em volta da fenda
  impresso(tampa, textura(256, 64, (g, w, h) => { for (let i = 0; i < 24; i++) { g.fillStyle = `rgba(255,255,255,${.012 + i * .0022})`; g.beginPath(); g.roundRect(i * 1.6, i * 1.3, w - i * 3.2, h - i * 2.6, 30 - i); g.fill(); } }), 5.4, .84, "#38b2ff", -.1, -.12, f + .004, { de: "frente" });
  botao(tampa, .15, .05, cinza, -2.55, .62, f - .01); caixa(tampa, .1, .1, .03, luz("#6fe04a", 1.6), -2.2, .57, f - .005, null, .02); botao(tampa, .12, .05, cinza, -1.5, .62, f - .01); botao(tampa, .15, .05, cinza, 2.05, .62, f - .01);
  caixa(tampa, 1.86, .44, .015, cinza, .25, .4, f - .008, null, .005); caixa(tampa, 1.82, .4, .03, branco, .25, .42, f - .006, null, .012);
  // As letras acompanham a posição: em pé no suporte ou deitado
  if (familia) { letreiro(tampa, "Wii", .4, "#9da1a8", 2.42, -.36, f + .006, { de: "frente", peso: 700 }); [["POWER", -2.5], ["RESET", -1.5], ["EJECT", 2.05]].forEach(([l, x]) => letreiro(tampa, l, .11, "#8b8f96", x, .36, f + .004, { de: "frente", peso: 700 })); }
  else { const nome = letreiro(tampa, "Wii", .52, "#9da1a8", 2.6, -.1, f + .006, { de: "frente", peso: 700 }); nome.rotation.z = Math.PI / 2; [["POWER", -2.55], ["RESET", -1.5], ["EJECT", 2.05]].forEach(([l, x]) => { const m = letreiro(tampa, l, .12, "#8b8f96", x + .28, .62, f + .004, { de: "frente", peso: 700 }); m.rotation.z = Math.PI / 2; }); }
  // Em cima, quando ele está em pé, ficam as portinhas dos controles e cartões do GameCube
  if (!familia) [[1.35, 3.6], [-2.1, 2.2]].forEach(([z, d]) => { caixa(tampa, .02, .86, d + .05, cinza, -LARG / 2, .06, z, null, .005); caixa(tampa, .035, .82, d, branco, -LARG / 2 - .002, .08, z, null, .012); }); respiro(tampa, 9, 3, .24, -1.6, .6, -f - .002, { r: .08 });
  if (familia) return { saida: [.75, .5, -f + .1], piso: [LARG, PROF], largo: 12.4, alto: 6.6, abre: 6.4, centro: .7, sobe: 2.2 };

  // Em pé: o lado esquerdo vira para cima e a frente sobe um pouco. No caminho, o console levanta para sair do suporte.
  const pose = (v) => { const t = v * Math.PI / 2, s = Math.sin(t), i = INCLINA * v; return { rz: -t, rx: -i, x: -ALTO / 2 * s, y: LARG / 2 * s * Math.cos(i) + f * Math.sin(i) + SUPORTE * v + Math.sin(v * Math.PI) * 1.5 }; };
  return { saida: [-.1, 1.5, -f + .1], piso: [LARG, PROF], pisoEmPe: [3.4, 6.6], pose, largo: 12.6, alto: 9.4, abre: 4.6, centro: 3.7, sobe: -.5 };
}

export default {
  comodo,
  montar: (kit) => wii(kit),
  cena: "boliche",
  sobre: "Lançado em 2006, trocou os botões pelo movimento do braço e fez a família inteira jogar. Vendeu mais de 101 milhões de unidades. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2006"], ["Processador", "IBM Broadway, 729 MHz"], ["Memória", "88 MB"], ["Jogo", "Disco óptico de 4,7 GB"], ["Vendidos", "101,6 milhões"]],
  dentro: [
    "De cima para baixo: a tampa, o disco, o leitor, o dissipador com a ventoinha, a placa e a base.",
    "O console é pouco maior que três caixas de DVD empilhadas. Ele gasta tão pouca energia que uma ventoinha pequena dá conta de tudo.",
  ],
  defeitos: [
    { titulo: "O disco não é lido", nome: "Lente do leitor", falha: "Suja ou gasta", peca: "lente", tela: "aviso", aviso: ["NÃO FOI POSSÍVEL", "LER O DISCO"],
      texto: "É a queixa mais comum. Poeira e fumaça sujam a lente. Os jogos em disco de duas camadas são os primeiros a falhar.",
      conserto: "Use um disco de limpeza próprio ou limpe a lente com cotonete e álcool isopropílico. Se não resolver, troque o leitor." },
    { titulo: "O disco não entra ou não sai", nome: "Roletes do leitor", falha: "Presos ou gastos", peca: "roletes", tela: "aviso", aviso: ["INSIRA UM DISCO"],
      texto: "Não há gaveta: roletes de borracha puxam o disco. Borracha gasta, etiqueta colada no disco ou uma moeda enfiada por criança travam tudo.",
      conserto: "Desligue da tomada e não puxe o disco à força. Abra o leitor, tire o que estiver preso e limpe os roletes." },
    { titulo: "Aparecem pontinhos na imagem", nome: "Chip de vídeo", falha: "Cansado pelo calor", peca: "gpu", tela: "pontos",
      texto: "Muitos donos contam que o defeito veio depois de anos com o console em espera, com a luz laranja ou amarela. Nesse modo a ventoinha para, mas o chip continua quente.",
      conserto: "Teste outro cabo primeiro. Desligue de verdade, até a luz ficar vermelha, e deixe espaço para o ar. Se o chip estiver danificado, só trocando a placa." },
    { titulo: "O controle não conecta", nome: "Placa do Bluetooth", falha: "Solta ou queimada", peca: "bluetooth", tela: "controle",
      texto: "Uma plaquinha separada conversa com os controles. Se ela solta ou queima, nenhum controle funciona, e alguns consoles nem passam da tela preta.",
      conserto: "Troque as pilhas e sincronize pelo botão vermelho atrás da portinha. Se nenhum controle conectar, encaixe ou troque a plaquinha, que é barata." },
    { titulo: "O ponteiro some da tela", nome: "Entrada da barra de sensor", falha: "Fio rompido", peca: "sensor", tela: "aviso", aviso: ["APONTE O CONTROLE", "PARA A TELA"],
      texto: "A barra em cima da TV só tem luzes invisíveis, que o controle enxerga. O fio dela é fino e costuma ser mordido ou esmagado por móveis.",
      conserto: "Olhe a barra pela câmera do celular: as luzes devem aparecer. Se não, troque a barra. Duas velas acesas servem de teste." },
    { titulo: "O relógio volta para o começo", nome: "Bateria do relógio", falha: "Acabou", peca: "bateria", tela: "aviso", aviso: ["ACERTE", "A DATA E A HORA"],
      texto: "Uma bateria de moeda guarda a data e a hora quando o console fica fora da tomada. Depois de uns dez anos, ela acaba.",
      conserto: "Troque a bateria, uma CR2032 comum. Ela fica em uma gavetinha embaixo do console, presa por um parafuso." },
  ],
};
