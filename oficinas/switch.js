// Nintendo Switch (primeiro modelo). Começa em pé na base da TV. Para abrir, sai da base, deita e solta os dois controles.
import { Shape, redondo, circulo, comFuros, rotuloDisco, textura } from "../pecas.js";
import { modernas, etiquetaTecnica, abertura } from "../pecas-modernas.js";
import { pintarCena } from "../tela.js";
import comodo from "../comodos/switch.js";

const LARG = 12.1, PROF = 7.14, ALTO = .98, JC = 2.35, FUNDO = .55; // JC: largura de cada controle. FUNDO: chão da base da TV.
const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
// Controle visto de cima: reto do lado do console (l = -1 é o da esquerda) e arredondado do outro.
const contorno = (l, m = 0) => { const s = new Shape(), a = (JC / 2 - m) * -l, b = PROF / 2 - m, r = 1.4, x = (v) => -a + Math.sign(a) * v; s.moveTo(a, -b); s.lineTo(a, b); s.lineTo(x(r), b); s.bezierCurveTo(x(r * .45), b, x(0), b - r * .45, x(0), b - r); s.lineTo(x(0), r - b); s.bezierCurveTo(x(0), r * .45 - b, x(r * .45), -b, x(r), -b); s.lineTo(a, -b); return s; };
const seta = (t) => { const s = new Shape(); s.moveTo(0, t); s.lineTo(t * .9, -t * .7); s.lineTo(-t * .9, -t * .7); return s; };

/** Desenha o Switch. oled: tela maior, base e controles brancos, suporte largo e entrada de rede. */
export function comBase(kit, oled = false) {
  const { camada, repetir, caixa, tubo, laje, cabo, letreiro, placa, parafusos, plastico, liso, metal, luz, borracha, gCaixa, frontal, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, respiro, plano } = modernas(kit);
  const casco = plastico("#2b2c31", .46, .1), fosco = plastico("#1b1c20", .56, .1), vao = liso("#050506", .95), chapa = metal("#b9bec5", .34), tecla = plastico("#26272c", .4), deitado = (m) => { m.rotation.x = Math.PI / 2; return m; }, daBase = oled ? plastico("#eeede8", .42, .06) : fosco;

  // Base da TV: o console desce entre a placa da frente e a caixa de trás
  const doca = camada(0, 0, { solta: true, mover: (v, total) => { const s = suave(.2, .52, total); return [6.4 * s, 0, -9.2 * s]; } });
  laje(doca, redondo(LARG, 3.95, .5, 0, -.8), FUNDO - .05, fosco, 0, 0, 0, null, .1, 3); caixa(doca, LARG, 7.1, 2.1, daBase, 0, 0, -1.75, null, oled ? .5 : .34); frontal(doca, abertura(LARG, 6.4, 0, 0, oled ? .8 : .4), .5, daBase, 0, 3.2, .67, null, .13, 4); if (oled) { caixa(doca, LARG - .7, 6.2, .1, fosco, 0, .4, -.72, null, .03); caixa(doca, .1, .9, .9, metal("#c9cdd3", .3), -LARG / 2 + .02, 3, -1.75, null, .03); caixa(doca, .1, .6, .62, vao, -LARG / 2 - .02, 3.1, -1.75, null, .02); } caixa(doca, .56, .44, .16, metal("#cfd3d9", .26), 0, FUNDO - .06, -.02, null, .03);
  letreiro(doca, "SWITCH", .4, oled ? "#b3b3b0" : "#7c808a", 0, .98, 1.176, { de: "frente", peso: 800, espaco: 4 }); caixa(doca, .36, .1, .05, luz("#7be04a", 1.8), 5.2, .5, 1.16, null, .02); [1.1, 1.9].forEach((y) => caixa(doca, .05, .28, .72, vao, -LARG / 2, y, -1.7, null, .01)); respiro(doca, 24, 3, .3, 0, 5.9, -2.82, { r: .08 });

  // Tampa traseira, com as paredes e os trilhos dos controles
  const base = camada(0, -2.7, { nome: "Tampa traseira" }), topo = -PROF / 2;
  laje(base, redondo(LARG, PROF, .28), .12, casco, 0, 0, 0, null, .05, 3); laje(base, comFuros(redondo(LARG, PROF, .28), redondo(LARG - .5, PROF - .44, .18)), .74, casco, 0, .06, 0, null, .04, 3); [-1, 1].forEach((l) => { caixa(base, .1, .5, PROF - .9, metal("#8f959d", .3), l * LARG / 2, .22, .1, null, .03); caixa(base, .06, .18, PROF - 1.3, vao, l * (LARG / 2 + .04), .38, .1, null, .01); });
  repetir(base, gCaixa(.05, .1, PROF - 1.2, .02), plastico("#202125", .6), [-4.4, -2.6, 2.6, 4.4].map((x) => [x, .12, 0])); plano(base, 2.4, 1, etiquetaTecnica(480, 200, [oled ? "MODELO HEG-001" : "MODELO HAC-001", "15V  2,6A"], { fundo: "#26272c", tinta: "#aeb2bb", barras: false }), 0, .126, 2.2);
  repetir(base, gCaixa(.46, .12, .05, .02), vao, Array.from({ length: 7 }, (_, i) => [-1.9 + i * .6, .42, topo])); caixa(base, .44, .22, .1, tecla, -5.2, .36, topo, null, .05); caixa(base, 1.3, .22, .1, tecla, -4, .36, topo, null, .05); deitado(tubo(base, .17, .04, vao, 2.9, .47, topo - .03)); caixa(base, 2.3, .34, .06, tecla, 4.5, .3, topo, null, .03); caixa(base, .8, .26, .05, vao, -.6, .34, -topo, null, .01);

  // Ventoinha fininha, tubo de cobre e chapa
  const frio = camada(.16, -1, { nome: "Ventoinha e dissipador" }), V = "ventoinha";
  laje(frio, comFuros(redondo(11, 6.2, .3), circulo(1.02, -1.1, -1.72), redondo(5.3, 3.35, .2, 2.78, 1.35)), .04, chapa, 0, 0, 0, null, .01); laje(frio, comFuros(circulo(1.16, -1.1, -1.72), circulo(1.04, -1.1, -1.72)), .24, fosco, 0, .02, 0, null, .02);
  ventoinha(frio, .98, .24, -1.1, .01, -1.72, { peca: V, quadro: false, radial: true, cor: "#24252a", corPas: "#383a42" }); aletas(frio, 3.8, .24, .56, 1.7, .04, -2.7, 30, metal("#d7935f", .3), V, { base: .04, grosso: .03 }); tuboDeCalor(frio, [[-3.4, .17, .9], [-2.7, .17, .1], [-2.9, .17, -.9], [-1.9, .17, -.5], [-.2, .17, -.5], [.9, .17, -1.7], [2.6, .2, -2.3], [3.5, .2, -2.4]], .13, V); caixa(frio, 1.5, .1, 1.5, cobre(), -2.9, .06, .2, V, .03); parafusos(frio, [[-5.2, -2.8], [5.2, -2.8], [-5.2, 2.8], [5.2, 2.8], [-.4, 2.8]], .04);

  // Placa-mãe à esquerda, bateria e leitor de cartão à direita
  const nivel = camada(.34, .9, { nome: "Placa-mãe e bateria" }), p = placa(nivel, 5.7, 6.2, -2.8, 0, { semente: 2017, verde: "#17424f", claro: "#2b7288" }), N = "chips";
  nucleo(nivel, p, "TEGRA X1", "NVIDIA", 1.5, -3, .15, N, { parte: .58 }); memoria(nivel, p, [[-1.4, -.4], [-1.4, .72]], { nome: "RAM", codigo: "2 GB", w: .86, d: .96, peca: N }); p.chip("WI-FI", "", .72, .72, -4.85, -.8, null, 4); p.chip("ENERGIA", "", .62, .62, -1.7, 2.15, null, 4); p.chip("SOM", "", .5, .5, -4.7, -2.3, null, 4); regulagem(nivel, p, [[-3.2, -2.3], [-2.4, -2.3], [-3.1, 1.75]]);
  caixa(nivel, 1.5, .09, 1.15, plastico("#1f6a45", .4), -4.75, .13, 2.05, null, .01); p.usar(-4.75, 2.05, 1.6, 1.25); caixa(nivel, .95, .1, .8, plastico("#1a1b1e", .55), -4.65, .22, 2.05, null, .02); letreiro(nivel, oled ? "64 GB" : "32 GB", .2, "#c9cdd4", -4.65, .325, 2.05, { peso: 800 });
  const U = "usb", aco = metal("#d3d7dc", .24); caixa(nivel, .84, .27, .66, aco, -.6, .08, 2.98, U, .08); caixa(nivel, .64, .14, .05, vao, -.6, .145, 3.3, U, .03); caixa(nivel, .44, .05, .06, plastico("#1b1c20", .4), -.6, .19, 3.31, U, .01); caixa(nivel, 1.1, .05, .36, aco, -.6, .08, 2.8, U, .01); p.usar(-.6, 2.9, 1.2, .9); miudezas(nivel, p, 120);
  const B = "bateria"; caixa(nivel, 5.3, .32, 3.3, plastico("#4a4d55", .5, .05), 2.85, 0, 1.4, B, .1); plano(nivel, 4.5, 2.5, etiquetaTecnica(900, 500, ["BATERIA", "3,7V  4310 mAh  16 Wh", "LI-ION RECARREGAVEL"], { fundo: "#e9ebee", faixa: "#e0463a" }), 2.85, .326, 1.4, B); [["#c8342a", -.1], ["#17181b", 0], ["#e8c23a", .1]].forEach(([c, d]) => cabo(nivel, [[.5 + d, .2, -.2], [.3 + d, .3, -.5], [-.1, .22, -.75 + d], [-.4, .16, -.8 + d]], .035, plastico(c, .5), B)); caixa(nivel, .3, .16, .5, plastico("#f2efe6", .5), -.42, .08, -.8, B, .03);
  // Leitor do cartão, em uma plaquinha só dele, junto com a saída do fone
  const C = "cartao"; caixa(nivel, 4, .06, 2.5, plastico("#17424f", .45), 3.6, 0, -1.8, C, .01); laje(nivel, comFuros(redondo(2.1, 2.3, .08, 4.5, -1.85), redondo(1.3, .5, .08, 4.5, -1.2)), .28, aco, 0, .06, 0, C, .03); caixa(nivel, 1.7, .12, .05, vao, 4.5, .14, -3, C, .01); caixa(nivel, .8, .3, 1, tecla, 2.9, .06, -2.55, null, .05); caixa(nivel, 1.7, .025, .4, plastico("#d98a3a", .4), 1, .07, -1.5, null, .005);

  // Tela, com o jogo aceso
  // Na base a tela fica apagada; ela acende quando o console sai
  let vidro = null; const tela = camada(.8, 3.1, { nome: "Tela", mover: (v, total) => { if (vidro) vidro.emissiveIntensity = .82 * suave(.03, .16, total); return [0, 0, 0]; } }), jogo = textura(960, 540, (g, w, h) => pintarCena(g, w, h, "ilha", 2));
  laje(tela, redondo(LARG, PROF, .28), .15, casco, 0, 0, 0, null, .05, 3); laje(tela, redondo(LARG - .12, PROF - .12, .24), .05, liso("#070709", .07), 0, .13, 0, null, .02, 3); plano(tela, oled ? 10.84 : 9.6, oled ? 6.1 : 5.4, jogo, 0, .186, 0, null, { color: "#000000", emissive: "#ffffff", emissiveMap: jogo, emissiveIntensity: .82, roughness: .1 }); vidro = tela.children.at(-1).material; if (oled) { tela.traverse((m) => { m.userData.peca = "oled"; }); caixa(base, LARG - 1.4, .06, 2.6, casco, 0, -.03, PROF / 2 - 1.7, null, .02); }
  // O cartão sai pela fenda do topo e só depois sobe
  const cartao = camada(.5, 4.9, { nome: "Cartão do jogo", mover: (v) => [0, 0, -3.8 * suave(0, .13, v) + 3 * suave(.3, 1, v)] }); laje(cartao, redondo(1.5, 2.1, .1, 4.5, -2.25), .16, plastico("#3a3b42", .36, .05), 0, 0, 0, null, .04, 3); plano(cartao, 1.24, 1.24, rotuloDisco("ilha", 2, "ANIMAL CROSSING", "NEW HORIZONS", "#2f8a5ae0", "#fff6d8"), 4.5, .166, -2.0); repetir(cartao, gCaixa(1, .03, .04, .01), plastico("#26272c", .5), [0, 1, 2].map((i) => [4.5, .155, -3.1 + i * .1]));

  // Controles: esquerdo azul e direito vermelho. A frente do esquerdo sai para mostrar a alavanca por dentro.
  [[-1, oled ? "#efeee9" : "#12b0dd", "Joy-Con esquerdo"], [1, oled ? "#efeee9" : "#f2473c", "Joy-Con direito"]].forEach(([l, cor, nome]) => {
    const j = camada(0, 0, { nome, mover: (v) => [l * 1.6 * suave(0, .7, v), 0, 0] }), X = l * (LARG / 2 + JC / 2 + .03), m = plastico(cor, .42, .07), F = l < 0 ? "capa" : null, dentro = -l, zA = l < 0 ? -1.35 : .75, zB = -.6 - zA;
    laje(j, comFuros(contorno(l), contorno(l, .16)), .56, m, X, 0, 0, null, .03, 3); laje(j, contorno(l), .14, m, X, 0, 0, null, .06, 4); laje(j, contorno(l), .4, m, X, .57, 0, F, .14, 5); caixa(j, .14, .34, PROF - 1, tecla, X + dentro * (JC / 2 - .03), .3, .1, null, .03); caixa(j, 1.5, .5, .3, tecla, X + l * .1, .3, -PROF / 2 + .05, null, .12);
    // Dentro: plaquinha, bateria e o módulo da alavanca
    caixa(j, 1.8, .06, 5.6, plastico("#1d6a55", .45), X + dentro * .1, .28, -.2, null, .01); caixa(j, 1.4, .26, 1.8, plastico("#c9ccd2", .5), X, .33, 1.9, null, .06); letreiro(j, "BATERIA", .2, "#3a3d44", X, .595, 1.9, { peso: 800 }); [[-.62, -2.75], [.62, -2.75], [0, 2.98]].forEach(([a, b]) => tubo(j, .1, .3, m, X + a, .12, b)); repetir(j, gCaixa(.16, .08, .24, .01), plastico("#1a1b1e", .5), [[-.6, -2.4], [.2, -2.5], [.6, -.2], [-.5, .3], [.2, .6]].map(([a, b]) => [X + a, .34, b]));
    const A = l < 0 ? "alavanca" : null; caixa(j, 1.2, .3, 1.2, metal("#c5cad1", .3), X, .35, zA, A, .06); caixa(j, .5, .14, .3, plastico("#d98a3a", .4), X + dentro * .7, .35, zA, A, .02); tubo(j, .3, .3, tecla, X, .62, zA, A, .5, .06);
    laje(j, comFuros(circulo(.74), circulo(.6)), .06, tecla, X, .96, zA, F, .02); tubo(j, .16, .4, tecla, X, .9, zA, A); tubo(j, .52, .16, borracha("#2c2d33"), X, 1.22, zA, A, .47, .07); laje(j, comFuros(circulo(.42), circulo(.34)), .03, borracha("#18191c"), X, 1.37, zA, A, .01);
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b], i) => { const x = X + a * .52, z = zB + b * .52; tubo(j, .26, .14, tecla, x, .95, z, F, .26, .05); if (l > 0) letreiro(j, "XABY"[i], .25, "#e9ebf0", x, 1.092, z, { peso: 800 }); else { const s = laje(j, seta(.09), .01, plastico("#c9ccd4", .5), x, 1.088, z, F, 0); s.rotation.y = -i * Math.PI / 2; } });
    if (l < 0) { caixa(j, .4, .12, .11, tecla, X + .72, .95, -2.75, F, .03); caixa(j, .3, .1, .3, tecla, X + .6, .95, 2.35, F, .04); } else { caixa(j, .4, .12, .12, tecla, X - .72, .95, -2.75, null, .03); caixa(j, .12, .12, .4, tecla, X - .72, .95, -2.75, null, .03); tubo(j, .2, .1, tecla, X - .6, .95, 2.35, null, .2, .04); }
  });

  // u: caminho andado. Primeiro ele sobe para sair da base, depois deita.
  const pose = (v) => { const u = 1 - v, t = (1 - suave(.34, 1, u)) * Math.PI / 2, s = Math.sin(t); const noAr = 6.8 * suave(0, .42, u) * (1 - suave(.52, 1, u)); return { rx: t, y: (PROF / 2 + FUNDO) * s + noAr, z: -.5 * s, noAr }; };
  return { saida: [-2.6, .8, -2.7], piso: [LARG + JC * 2, PROF], pisoEmPe: [LARG + .4, 4.2], pose, escala: .62, largo: 20.5, alto: 9.6, abre: 3.6, centro: 3.7, sobe: -.6 };
}

export default {
  comodo,
  montar: (kit) => comBase(kit),
  cena: "ilha",
  sobre: "Lançado em 2017, é de mesa e portátil ao mesmo tempo: na base, o jogo vai para a TV; fora dela, continua na tela dele. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2017"], ["Processador", "NVIDIA Tegra X1"], ["Memória", "4 GB"], ["Jogo", "Cartão de até 32 GB"], ["Vendidos", "157,2 milhões"]],
  dentro: [
    "De cima para baixo: o cartão do jogo, a tela, a placa ao lado da bateria, a ventoinha e a tampa traseira. Os dois controles saem pelos trilhos dos lados.",
    "Tudo cabe em menos de um centímetro e meio de altura. O calor do chip corre por um tubo de cobre até a saída de ar do topo.",
  ],
  defeitos: [
    { titulo: "O personagem anda sozinho", nome: "Alavanca do Joy-Con", falha: "Contatos gastos", peca: "alavanca", tela: "puxando", tira: "capa",
      texto: "É o defeito mais famoso dele. Dentro da alavanca, pecinhas raspam em uma trilha a cada movimento. Com o tempo a trilha gasta e o controle sente um empurrão que não existe.",
      conserto: "Calibre as alavancas nas configurações do console. Se voltar, troque a peça inteira da alavanca: ela é barata e sai com poucos parafusos." },
    { titulo: "Não carrega nem passa para a TV", nome: "Entrada USB-C", falha: "Pinos tortos ou soltos", peca: "usb", tela: "semsinal",
      texto: "A mesma entrada recebe a energia e manda a imagem para a base. Um tranco com o cabo encaixado entorta os pinos ou solta a peça da placa.",
      conserto: "Teste com o carregador original e olhe a entrada com uma lanterna. A troca exige solda fina. Evite bases genéricas: algumas queimam o chip de energia." },
    { titulo: "A bateria acaba rápido", nome: "Bateria", falha: "Gasta", peca: "bateria", tela: "aviso", aviso: ["BATERIA", "FRACA"],
      texto: "Depois de alguns anos ela segura bem menos carga. Se a tampa traseira estiver estufada, a bateria inchou e o console deve ficar desligado.",
      conserto: "A troca devolve as horas de jogo, mas ela é colada e não pode ser furada nem dobrada. Prefira uma assistência." },
    { titulo: "O cartão não é reconhecido", nome: "Leitor de cartão", falha: "Contatos sujos", peca: "cartao", tela: "aviso", aviso: ["INSIRA UM", "CARTÃO"],
      texto: "Poeira e umidade cobrem os contatos do leitor ou do cartão, e o jogo some da tela inicial.",
      conserto: "Tire e coloque o cartão algumas vezes e limpe os contatos dele com cotonete e álcool isopropílico. O leitor fica em uma plaquinha separada e pode ser trocado." },
    { titulo: "Esquenta e se desliga", nome: "Ventoinha", falha: "Poeira ou desgaste", peca: "ventoinha", tela: "aviso", aviso: ["O CONSOLE ESTÁ", "QUENTE DEMAIS"],
      texto: "A ventoinha tem uns três centímetros e trabalha mais quando ele está na base. Com poeira, ela faz barulho, perde força e o console se desliga.",
      conserto: "Aspire a saída de ar do topo e a base da TV. Se o barulho continuar, a peça é simples de trocar." },
    { titulo: "Aparece uma tela azul", nome: "Processador e memória", falha: "Solda rachada", peca: "chips", tela: "azul",
      texto: "O console é fino e entorta um pouco quando cai ou é apertado na mochila. Isso racha a solda dos chips, e ele para em uma tela lisa, azul ou laranja.",
      conserto: "Não aperte o console para fazer funcionar. Uma assistência com equipamento de solda consegue refazer os contatos." },
  ],
};
