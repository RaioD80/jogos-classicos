// Nintendo GameCube: o cubo com alça, por dentro e por fora. É desenhado maior do que é, para os detalhes aparecerem.
import { Shape, redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica } from "../pecas-modernas.js";
import comodo from "../comodos/gc.js";

const LARG = 9.2, PROF = 9.7, ALTO = 6.4, Z0 = -.35; // Z0: centro do minidisco

/** Placa-mãe, dissipador e entradas dos controles, iguais às do GameCube da Panasonic. */
export function miolo(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, placa, parafusos, plastico, liso, metal, ouro, gCaixa, frontal, nucleo, miudezas, regulagem, aletas, avMultipla } = modernas(kit);
  const cinza = plastico("#8b8a96", .45), claro = plastico("#b9b8c4", .42), preto = plastico("#1b1b20", .45), vao = liso("#060608", .95), aco = metal("#c3c7cd", .3), f = PROF / 2, deitado = (m) => { m.rotation.x = Math.PI / 2; return m; };
  // Placa, com as saídas atrás e o cartão de memória na frente
  const nivel = camada(.72, -1.5, { nome: "Placa-mãe" }), p = placa(nivel, 7.9, 7.8, 0, -.3, { semente: 2001, verde: "#1c5a45", claro: "#2b7d60" });
  nucleo(nivel, p, "GEKKO", "IBM", 1.75, -2.15, -.5, null, { parte: .5 }); nucleo(nivel, p, "FLIPPER", "ATI", 2.25, .85, -.4, null, { parte: .6 }); p.chip("RAM", "12 MB", 1.5, .78, .2, 1.72); p.chip("RAM", "12 MB", 1.5, .78, 2.1, 1.72); p.chip("SOM", "16 MB", 1.35, .7, 3, -1.9, null, 4); p.chip("BIOS", "", .7, .7, -3.2, 1.2, null, 4); p.chip("VÍDEO", "", .8, .6, -.7, -2.75);
  regulagem(nivel, p, [[-3.3, -2.2], [-2.5, -2.2], [-1.7, -2.2]]); [[-3.55, -3.3, .18, .46], [-3.05, -3.3, .18, .46], [3.5, .4, .18, .46]].forEach((a) => p.capacitor(...a, null));
  const E = "forca"; caixa(nivel, 1.3, .8, .9, preto, -2.35, .08, -3.95, E, .07); [-.24, .24].forEach((x) => { deitado(tubo(nivel, .2, .06, vao, -2.35 + x, .5, -4.44, E)); deitado(tubo(nivel, .06, .1, ouro(), -2.35 + x, .5, -4.5, E, .06, .01)); }); letreiro(nivel, "12 V", .34, "#e9eaee", -2.35, .885, -3.95, { peso: 800 }).userData.peca = E; caixa(nivel, .34, .5, .34, metal("#c98a3a", .3), -1.45, .08, -3.6, E, .04); tubo(nivel, .1, .6, liso("#e9e1cf", .15), -1.05, .2, -3.55, E).rotation.x = Math.PI / 2; p.usar(-2, -3.8, 2.4, 1.2);
  avMultipla(nivel, .2, .1, -4.2, { w: 1.5 }); caixa(nivel, 1.5, .5, .8, aco, .2, .08, -3.75, null, .04); caixa(nivel, 1.3, .42, .8, preto, 2.1, .08, -3.8, null, .04); caixa(nivel, 1.06, .22, .05, vao, 2.1, .17, -4.22, null, .02); p.usar(1.1, -3.8, 3.6, 1.1);
  const M = "memoria"; [-1.7, 1.7].forEach((x) => { caixa(nivel, 2.1, .52, .12, aco, x, .06, 2.35, M, .02); [-1, 1].forEach((l) => caixa(nivel, .1, .52, 1.4, aco, x + l * 1, .06, 3.05, M, .02)); caixa(nivel, 1.9, .06, 1.4, aco, x, .52, 3.05, M, .01); repetir(nivel, gCaixa(.08, .05, .34, .01), ouro(), Array.from({ length: 10 }, (_, i) => [x - .72 + i * .16, .2, 2.6]), M); });
  caixa(nivel, 1.72, .32, 2.1, plastico("#8f8e9a", .4), -1.7, .14, 4, M, .07); caixa(nivel, 1.4, .05, .7, plastico("#4b4a55", .5), -1.7, .45, 4.6, M, .02); letreiro(nivel, "MEMORY CARD 59", .17, "#ffffff", -1.7, .505, 4.6, { peso: 800 }).userData.peca = M; p.usar(0, 3, 6, 1.6); miudezas(nivel, p, 130);

  // Dissipador de alumínio, que cobre a placa inteira
  const frio = camada(1.42, -.5, { nome: "Dissipador" }), chapa = metal("#c0c4ca", .36); laje(frio, comFuros(redondo(8, 6.3, .3, 0, -.75), redondo(1.2, 1, .1, 3, 1.5)), .16, chapa, 0, 0, 0, null, .03); aletas(frio, 5.4, .62, 3.6, -.4, .1, -.5, 26, metal("#d0d4da", .3), null, { base: .1, grosso: .06 }); parafusos(frio, [[-3.7, -3.6], [3.7, -3.6], [-3.7, 2.1], [3.7, 2.1], [0, 2.1]], .16);

  // Painel das quatro entradas, que também carrega a bateria do relógio
  const painel = camada(2.15, -1.3, { frente: 3.3, nome: "Entradas dos controles" }), zp = f - 1; caixa(painel, 7.9, 1.5, .5, plastico("#33323a", .5), 0, .12, zp - .1, null, .06); caixa(painel, 8, .12, 2.1, plastico("#1f6a50", .45), 0, 1.7, zp - .5, null, .02);
  [-2.85, -.95, .95, 2.85].forEach((x, i) => { const P = i ? null : "porta"; frontal(painel, comFuros(circulo(.8), circulo(.6)), .66, cinza, x, .86, zp + .07, P, .06, 4); deitado(tubo(painel, .62, .02, vao, x, .86, zp + .3, P)); frontal(painel, redondo(.52, .3, .08), .3, cinza, x, .86, zp + .3, P, .03); [[-.38, .2], [0, .38], [.38, .2], [-.38, -.18], [0, -.36], [.38, -.18]].forEach(([a, b]) => deitado(tubo(painel, .06, .26, ouro(), x + a, .86 + b, zp + .3, P, .06, .015))); });
  const B = "bateria", yb = 1.82; tubo(painel, .78, .1, plastico("#1c1c20", .5), 2.3, yb, zp - .5, B); tubo(painel, .68, .16, metal("#d6dade", .16), 2.3, yb + .08, zp - .5, B, .68, .05); letreiro(painel, "+", .5, "#8b9099", 2.3, yb + .245, zp - .3).userData.peca = B; caixa(painel, .24, .03, 1.1, metal("#e4e7ea", .2), 2.3, yb + .24, zp - .95, B, .01); [.6, .95].forEach((x) => { tubo(painel, .14, .34, plastico("#2f3f8a", .4), x, yb, zp - .5); }); caixa(painel, 1.2, .3, .46, claro, -2.6, yb, zp - .9, null, .04); repetir(painel, gCaixa(.24, .1, .14, .01), plastico("#2a2a30", .5), Array.from({ length: 9 }, (_, i) => [-1.3 + (i % 5) * .38, yb, zp - .3 - Math.floor(i / 5) * .5])); letreiro(painel, "CR2032", .2, "#d9efe4", 2.3, yb + .005, zp + .42);
}

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, cabo, letreiro, parafusos, disco, leitorOtico, plastico, liso, metal, ouro, luz, gCaixa, gTubo, frontal, ventoinha, plano } = modernas(kit);
  const roxo = plastico("#574c9e", .46, .12), fundo = plastico("#463d84", .5, .1), cinza = plastico("#8b8a96", .45), claro = plastico("#b9b8c4", .42), preto = plastico("#1b1b20", .45), vao = liso("#060608", .95), aco = metal("#c3c7cd", .3), TINTA = "#d9d5f2", f = PROF / 2, deitado = (m) => { m.rotation.x = Math.PI / 2; return m; };

  // Base, com as tampinhas de baixo
  const base = camada(0, -2.6, { nome: "Base" });
  laje(base, redondo(LARG - .1, PROF - .1, .95), .3, fundo, 0, .1, 0, null, .1, 4); laje(base, comFuros(redondo(LARG - .1, PROF - .1, .95), redondo(LARG - .7, PROF - .7, .7)), .62, fundo, 0, .3, 0, null, .04); [[-3.4, -3.6], [3.4, -3.6], [-3.4, 3.6], [3.4, 3.6]].forEach(([x, z]) => tubo(base, .5, .14, preto, x, 0, z)); caixa(base, 5.4, .05, 2, plastico("#3c3474", .5), 0, .39, .6, null, .02); parafusos(base, [[-3.9, -4], [3.9, -4], [-3.9, 4], [3.9, 4]], .42);
  plano(base, 3.4, 1.5, etiquetaTecnica(620, 270, ["MODELO DOL-001", "12V  3,25A"], { fundo: "#3c3474", tinta: "#d9d5f2", barras: false }), 0, .446, .6);

  miolo(kit);

  // Leitor do minidisco e a ventoinha, que sopra para o lado
  const leitor = camada(2.45, .35, { nome: "Leitor e ventoinha" }); laje(leitor, redondo(6.5, 6.6, .3, .7, -.5), .2, aco, 0, 0, 0, null, .04); laje(leitor, comFuros(redondo(6.5, 6.6, .3, .7, -.5), circulo(2.75, .6, Z0)), .62, plastico("#2a2b31", .5), 0, .18, 0, null, .05); caixa(leitor, 5, .05, 5, plastico("#202127", .6), .6, .19, Z0, null, .02);
  tubo(leitor, .62, .3, aco, -.75, .2, Z0); tubo(leitor, .34, .22, preto, -.75, .48, Z0); tubo(leitor, .16, .14, metal("#eef0f3", .1), -.75, .68, Z0); leitorOtico(leitor, 1.7, .2, Z0, 3.1, null, "lente"); repetir(leitor, gTubo(.14, .1), aco, [[-2.2, -3.4], [3.6, -3.4], [-2.2, 2.4], [3.6, 2.4]].map(([x, z]) => [x, .8, z])); caixa(leitor, .7, .34, .5, claro, 3.3, .8, 1.5, null, .05); caixa(leitor, 1.1, .03, .7, plastico("#c98a2e", .35, .03), -1.6, .8, 2.3, null, .005);
  ventoinha(leitor, 1.24, .8, -3.45, .92, -.5, { eixo: "x", cor: "#26272d", corPas: "#3d3f48" }); cabo(leitor, [[-3.4, .3, 1], [-3, .3, 1.8], [-2.7, .2, 2.7]], .06, plastico("#c8342a", .5)); cabo(leitor, [[-3.3, .3, 1], [-2.85, .32, 1.8], [-2.55, .2, 2.7]], .06, preto);
  const mini = camada(3.2, 1.9, { frente: 1.4, nome: "Minidisco" }); disco(mini, 2.35, rotuloDisco("vila", 1, "RESIDENT EVIL 4", "DISCO 1", "#1a0c0ce0", "#ffe3c4"), .6 - 1.35 + .62, 0, Z0);

  // Carcaça: paredes, teto com o buraco do disco e a alça
  const casca = camada(.62, 8.1, { nome: "Carcaça" }), R = 1, teto = ALTO - .62; laje(casca, comFuros(redondo(LARG, PROF, R), redondo(LARG - .56, PROF - .56, R - .24)), teto - .9, roxo, 0, 0, 0, null, .02); laje(casca, comFuros(redondo(LARG, PROF, R), circulo(3.42, 0, Z0)), 1.4, roxo, 0, teto - 1.4, 0, null, .42, 7); laje(casca, comFuros(circulo(3.7, 0, Z0), circulo(3.46, 0, Z0)), .03, fundo, 0, teto - .02, 0, null, .01);
  { const a = new Shape(), y0 = f - .2, y1 = f + 1.55; a.moveTo(-3.75, y0); a.lineTo(-3.75, y1 - .9); a.quadraticCurveTo(-3.75, y1, -2.85, y1); a.lineTo(2.85, y1); a.quadraticCurveTo(3.75, y1, 3.75, y1 - .9); a.lineTo(3.75, y0); a.lineTo(2.95, y0); a.lineTo(2.95, y1 - 1.05); a.quadraticCurveTo(2.95, y1 - .74, 2.6, y1 - .74); a.lineTo(-2.6, y1 - .74); a.quadraticCurveTo(-2.95, y1 - .74, -2.95, y1 - 1.05); a.lineTo(-2.95, y0); laje(casca, a, 1.2, fundo, 0, teto - 1.3, 0, null, .2, 5); }
  // Frente: as entradas, com um ponto a mais em cada número, e as portinhas dos cartões
  const yP = 2.38; frontal(casca, redondo(8, 1.86, .4), .07, fundo, 0, yP, f + .04, null, .03, 3); [-2.85, -.95, .95, 2.85].forEach((x, i) => { frontal(casca, circulo(.79), .06, vao, x, yP, f + .07, null, .01); frontal(casca, comFuros(circulo(.86), circulo(.7)), .1, claro, x, yP, f + .11, null, .03, 3); frontal(casca, redondo(.48, .28, .07), .06, cinza, x, yP, f + .1, null, .02); [[-.34, .18], [0, .34], [.34, .18], [-.34, -.16], [0, -.33], [.34, -.16]].forEach(([a, b]) => deitado(tubo(casca, .05, .03, ouro(), x + a, yP + b, f + .07, null, .05, .01))); Array.from({ length: i + 1 }, (_, n) => deitado(tubo(casca, .055, .02, liso("#d9d5f2", .5), x + (n - i / 2) * .2, yP + 1.06, f + .005))); });
  [-1.7, 1.7].forEach((x, i) => { frontal(casca, redondo(2.6, .74, .12), .06, fundo, x, .86, f + .03, null, .02); caixa(casca, 2.3, .07, .05, vao, x, 1.05, f + .03, null, .01); letreiro(casca, i ? "SLOT B" : "SLOT A", .19, TINTA, x, .78, f + .036, { de: "frente", espaco: 3 }); }); letreiro(casca, "GAMECUBE", .36, TINTA, 0, teto - 1.55, f + .008, { de: "frente", peso: 800, espaco: 4 });
  // Respiros dos lados
  [-1, 1].forEach((l) => { laje(casca, redondo(2.3, 4.6, .2), .05, vao, l * (LARG / 2 - .015), 2.5, -.3, null, .01).rotation.set(0, 0, -l * Math.PI / 2); repetir(casca, gCaixa(.09, .11, 4.4, .03), roxo, Array.from({ length: 9 }, (_, i) => [l * (LARG / 2 + .03), 1.48 + i * .245, -.3])); });
  // Atrás: tomadas
  caixa(casca, 6.6, 1.3, .05, vao, 0, .1, -f - .01, null, .06);
  // Botões de cima
  const yT = teto - .02; tubo(casca, .62, .16, claro, 3.55, yT, 3.2, null, .6, .07); letreiro(casca, "OPEN", .2, TINTA, 3.5, yT + .025, 4.1, { espaco: 2 }); caixa(casca, .9, .14, .5, claro, -3.45, yT, 3.35, null, .1); letreiro(casca, "RESET", .2, TINTA, -3.5, yT + .025, 3.95, { espaco: 2 }); caixa(casca, .52, .2, .9, claro, -3.75, yT, -3.7, null, .1); letreiro(casca, "POWER", .2, TINTA, -3.3, yT + .025, -4.35, { espaco: 1 }); caixa(casca, .5, .05, .14, luz("#ff7a2a", 1.4), 2.5, yT + .01, 3.9, null, .02);
  // Tampa redonda, com o selo preto no meio
  const porta = camada(ALTO - .08, 10, { nome: "Tampa do disco" }); tubo(porta, 3.36, .34, roxo, 0, 0, Z0, null, 3.36, .16); laje(porta, comFuros(circulo(2.2, 0, Z0), circulo(2.1, 0, Z0)), .02, fundo, 0, .33, 0, null, .006); tubo(porta, 1.62, .1, liso("#121216", .14), 0, .3, Z0, null, 1.62, .04); laje(porta, comFuros(circulo(1.62, 0, Z0), circulo(1.5, 0, Z0)), .03, metal("#b9bcc6", .25), 0, .39, 0, null, .008);
  { const h = (r) => { const s = new Shape(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } return s; }, prata = metal("#d9dbe4", .3); laje(porta, comFuros(h(.62), h(.48)), .02, prata, 0, .4, Z0 - .28, null, 0); [0, 1, 2].forEach((i) => { const r = caixa(porta, .1, .02, .5, prata, Math.sin(i * 2.094) * .25, .4, Z0 - .28 + Math.cos(i * 2.094 + Math.PI) * -.25, null, .003); r.rotation.y = i * 2.094; }); letreiro(porta, "GAMECUBE", .3, "#e4e6ee", 0, .405, Z0 + .78, { peso: 800, espaco: 1 }); } caixa(porta, 2.6, .3, .5, roxo, 0, 0, Z0 - 3.2, null, .1);

  return { saida: [.2, 1.1, -PROF / 2], porta: [-2.85, 3, PROF / 2 + .1], piso: [LARG - .2, PROF - .2], largo: 14.6, alto: 9.6, abre: 13.4, centro: 3, sobe: 3, escala: .72, giro: -.74 };
}

export default {
  comodo,
  montar,
  cena: "vila",
  sobre: "Lançado em 2001, é um cubo com alça que cabe na mochila. O jogo vem em um disco pequeno, de 8 centímetros. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2001"], ["Processador", "IBM Gekko, 485 MHz"], ["Memória", "43 MB"], ["Jogo", "Minidisco de 1,5 GB"], ["Vendidos", "21,7 milhões"]],
  dentro: [
    "De cima para baixo: a tampa do disco, a carcaça com a alça, o minidisco, o leitor e a ventoinha, as entradas dos controles, o dissipador, a placa e a base.",
    "Tudo é empilhado para caber no cubo. O ar entra por um lado, passa pelo dissipador e sai pelo outro. A fonte fica do lado de fora, no meio do cabo.",
  ],
  defeitos: [
    { titulo: "O disco não é lido", nome: "Lente do leitor", falha: "Suja ou cansada", peca: "lente", tela: "aviso", aviso: ["O DISCO NÃO", "PODE SER LIDO"],
      texto: "É o defeito mais comum dele. Com os anos o laser perde força, e o disco pequeno exige uma leitura bem precisa. O console gira o disco e mostra um aviso.",
      conserto: "Limpe a lente com cotonete e álcool isopropílico. Se não bastar, um técnico pode regular a força do laser ou trocar o leitor." },
    { titulo: "Perde a data e a hora", nome: "Bateria do relógio", falha: "Descarregada", peca: "bateria", tela: "aviso", aviso: ["AJUSTE A DATA", "E A HORA"],
      texto: "Uma bateria de moeda guarda o relógio quando ele está desligado. Depois de vinte anos ela acaba, e o console pede a data toda vez que liga.",
      conserto: "Os jogos salvos não se perdem, porque ficam no cartão. A bateria é soldada na placa das entradas: a troca pede ferro de solda." },
    { titulo: "O controle não responde", nome: "Entrada do controle", falha: "Contatos gastos", peca: "porta", tela: "controle",
      texto: "Encaixar e puxar o plugue por anos gasta e afrouxa os contatos. O controle falha quando o fio mexe, ou só funciona em outra entrada.",
      conserto: "Teste o mesmo controle nas outras três entradas. Limpe os contatos com álcool isopropílico. A placa das entradas sai inteira e pode ser trocada." },
    { titulo: "O jogo salvo some", nome: "Cartão de memória", falha: "Mau contato", peca: "memoria", tela: "aviso", aviso: ["CARTÃO NÃO", "ENCONTRADO"],
      texto: "O cartão guarda todos os jogos salvos. Com sujeira nos contatos, ou se for tirado durante a gravação, o console deixa de reconhecê-lo.",
      conserto: "Limpe os contatos dourados do cartão e teste na outra entrada. Se o console pedir para formatar, pare: formatar apaga tudo." },
    { titulo: "Esquenta e trava", nome: "Ventoinha", falha: "Poeira ou desgaste", peca: "ventoinha", tela: "parado",
      texto: "Ela é a única que puxa o ar pelo cubo. Com poeira nos respiros dos lados, o calor fica preso e a imagem congela.",
      conserto: "Aspire os respiros dos dois lados e deixe um palmo livre em volta. Se ela fizer barulho, a troca é simples depois de abrir a carcaça." },
    { titulo: "Não liga", nome: "Entrada de força", falha: "Solda solta ou fonte queimada", peca: "forca", tela: "apagado",
      texto: "A fonte fica fora do console e o plugue pesado força a entrada. A solda dela se solta da placa, ou a própria fonte para de funcionar.",
      conserto: "Teste primeiro com outra fonte original. Os parafusos dele são especiais e a solda fica na placa: se a fonte estiver boa, leve a um técnico." },
  ],
};
