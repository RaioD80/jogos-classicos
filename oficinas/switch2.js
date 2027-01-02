// Nintendo Switch 2. Começa na base da TV. Para abrir, sai da base, deita e solta os controles, que são presos por ímã.
import { MeshStandardMaterial } from "../lib/three.js";
import { Shape, redondo, circulo, comFuros, rotuloDisco, textura } from "../pecas.js";
import { modernas, etiquetaTecnica, abertura } from "../pecas-modernas.js";
import { pintarCena } from "../tela.js";
import comodo from "../comodos/switch2.js";

const LARG = 12.7, PROF = 7.34, JC = 2.32, FUNDO = .5; // JC: largura de cada controle. FUNDO: chão da base da TV.
const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
// Controle visto de cima: reto do lado do console (l = -1 é o da esquerda) e bem arredondado do outro.
const contorno = (l, m = 0) => { const s = new Shape(), a = (JC / 2 - m) * -l, b = PROF / 2 - m, r = 1.75, x = (v) => -a + Math.sign(a) * v; s.moveTo(a, -b); s.lineTo(a, b); s.lineTo(x(r), b); s.bezierCurveTo(x(r * .45), b, x(0), b - r * .45, x(0), b - r); s.lineTo(x(0), r - b); s.bezierCurveTo(x(0), r * .45 - b, x(r * .45), -b, x(r), -b); s.lineTo(a, -b); return s; };
const seta = (t) => { const s = new Shape(); s.moveTo(0, t); s.lineTo(t * .9, -t * .7); s.lineTo(-t * .9, -t * .7); return s; };

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, cabo, letreiro, placa, parafusos, plastico, liso, metal, luz, borracha, gCaixa, casca, frontal, nucleo, memoria, miudezas, regulagem, aletas, tuboDeCalor, cobre, ventoinha, respiro, plano } = modernas(kit);
  const casco = plastico("#232428", .5, .1), fosco = plastico("#1c1d21", .56, .1), vao = liso("#050506", .95), chapa = metal("#b9bec5", .34), tecla = plastico("#2b2c32", .4), aco = metal("#d3d7dc", .24), deitado = (m) => { m.rotation.x = Math.PI / 2; return m; };

  // Base da TV, de cantos redondos, com uma ventoinha própria atrás
  const D = "doca", doca = camada(0, 0, { solta: true, mover: (v, total) => { const s = suave(.2, .52, total); return [6.6 * s, 0, -9.4 * s]; } });
  laje(doca, redondo(LARG, 4.2, .9, 0, -.85), FUNDO - .05, fosco, 0, 0, 0, D, .12, 3); caixa(doca, LARG, 7, 2.3, fosco, 0, 0, -1.85, D, .6); frontal(doca, abertura(LARG, 6.5, 0, 0, 1), .5, fosco, 0, 3.25, .72, D, .16, 5); caixa(doca, .56, .4, .16, aco, 0, FUNDO - .06, -.02, null, .03);
  letreiro(doca, "SWITCH", .4, "#8b8f9a", -.32, .92, 1.226, { de: "frente", peso: 800, espaco: 4 }); laje(doca, redondo(.6, .6, .14), .03, plastico("#e8443a", .4), 1.42, .94, 1.2, null, .01).rotation.x = Math.PI / 2; letreiro(doca, "2", .42, "#ffffff", 1.42, .94, 1.236, { de: "frente", peso: 800 }); caixa(doca, .36, .1, .05, luz("#7be04a", 1.8), 5, .5, 1.21, null, .02);
  respiro(doca, 14, 14, .27, 0, 3.6, -3.02, { r: .08 }); [1, 1.8].forEach((y) => caixa(doca, .05, .28, .72, vao, -LARG / 2, y, -1.8, null, .01));

  // Tampa traseira, com o encaixe magnético dos controles e o apoio em U
  const base = camada(0, -2.7, { nome: "Tampa traseira" }), topo = -PROF / 2; laje(base, redondo(LARG, PROF, .3), .12, casco, 0, 0, 0, null, .05, 3); laje(base, comFuros(redondo(LARG, PROF, .3), redondo(LARG - .5, PROF - .44, .2)), .74, casco, 0, .06, 0, null, .04, 3);
  [-1, 1].forEach((l) => { caixa(base, .06, .42, PROF - 1.1, vao, l * (LARG / 2 + .01), .24, .1, null, .02); caixa(base, .26, .13, .9, aco, l * (LARG / 2 + .08), .36, -.2, null, .03); [-2.2, 2.2].forEach((z) => caixa(base, .06, .3, .6, aco, l * (LARG / 2 + .03), .3, z, null, .02)); });
  repetir(base, gCaixa(.05, .1, PROF - 1.2, .02), plastico("#1a1b1f", .6), [-4.6, -2.6, 2.6, 4.6].map((x) => [x, .12, 0])); plano(base, 2.4, 1, etiquetaTecnica(480, 200, ["MODELO BEE-001", "FEITO PARA JOGAR"], { fundo: "#232428", tinta: "#aeb2bb", barras: false }), 0, .126, 2.3);
  repetir(base, gCaixa(.46, .14, .05, .02), vao, Array.from({ length: 9 }, (_, i) => [-2.1 + i * .56, .42, topo])); caixa(base, .44, .22, .1, tecla, -5.4, .36, topo, null, .05); caixa(base, 1.3, .22, .1, tecla, -4.2, .36, topo, null, .05); caixa(base, .8, .26, .05, vao, -2.9, .34, topo, null, .02); deitado(tubo(base, .17, .04, vao, 3.3, .47, topo - .03)); caixa(base, 2.2, .34, .06, tecla, 4.9, .3, topo, null, .03); caixa(base, .8, .26, .05, vao, -.6, .34, -topo, null, .01); repetir(base, gCaixa(.3, .1, .05, .03), vao, [-5, -4.5, 4.5, 5].map((x) => [x, .42, -topo]));

  // Ventoinha e dissipador, maiores do que os do primeiro
  const frio = camada(.16, -1, { nome: "Ventoinha e dissipador" }); laje(frio, comFuros(redondo(11.6, 6.4, .3), circulo(1.24, -.6, -1.6), redondo(5.4, 3.7, .2, 3.02, 1.3)), .04, chapa, 0, 0, 0, null, .01); laje(frio, comFuros(circulo(1.38, -.6, -1.6), circulo(1.26, -.6, -1.6)), .24, fosco, 0, .02, 0, null, .02);
  ventoinha(frio, 1.2, .24, -.6, .01, -1.6, { quadro: false, radial: true, cor: "#24252a", corPas: "#383a42" }); aletas(frio, 3.9, .24, .7, 2.4, .04, -2.72, 32, metal("#c9ced6", .3), null, { base: .04, grosso: .03 }); [0, .34].forEach((d) => tuboDeCalor(frio, [[-3.6, .17, 1.2 - d], [-3, .17, .3 - d], [-2.6, .17, -.2 - d], [-1.6, .17, .1 - d * .4], [.4, .17, .1 - d], [1.2, .18, -1.2 - d], [2.6, .2, -2.5 - d * .5], [4, .2, -2.55 - d * .5]], .12)); caixa(frio, 1.8, .1, 1.8, cobre(), -3, .06, .3, null, .03); parafusos(frio, [[-5.5, -2.9], [5.5, -2.9], [-5.5, 2.9], [5.5, 2.9], [0, 2.9]], .04);

  // Placa em L: o leitor do cartão é soldado nela
  const nivel = camada(.34, .9, { nome: "Placa-mãe e bateria" }), verde = "#1c3b52", p = placa(nivel, 6.4, 6.5, -2.75, 0, { semente: 2025, verde, claro: "#2f6f92" });
  nucleo(nivel, p, "T239", "NVIDIA", 1.75, -3.05, .3, null, { parte: .62 }); memoria(nivel, p, [[-1.35, -.35], [-1.35, .85]], { nome: "RAM", codigo: "6 GB", w: .9, d: 1 }); memoria(nivel, p, [[-4.95, .3]], { nome: "256", codigo: "GB", w: 1, d: 1.15 }); p.chip("WI-FI 6", "", .76, .76, -5.1, -1.3, null, 4); p.chip("ENERGIA", "", .64, .64, -1.6, 2.2, null, 4); p.chip("SOM", "", .5, .5, -4.6, -2.5, null, 4); regulagem(nivel, p, [[-3.6, -2.4], [-2.8, -2.4], [-3.2, 1.9]]);
  const U = "usb"; caixa(nivel, .84, .27, .66, aco, -.6, .08, 3.1, U, .08); caixa(nivel, .64, .14, .05, vao, -.6, .145, 3.42, U, .03); caixa(nivel, .44, .05, .06, plastico("#1b1c20", .4), -.6, .19, 3.43, U, .01); caixa(nivel, 1.1, .05, .36, aco, -.6, .08, 2.92, U, .01); p.usar(-.6, 3, 1.2, .9); caixa(nivel, .84, .27, .66, aco, -2.9, .08, -3.1, null, .08); p.usar(-2.9, -3, 1.2, .9); miudezas(nivel, p, 130);
  const C = "cartao", q = placa(nivel, 5.7, 2.55, 3.3, -1.98, { semente: 77, verde, claro: "#2f6f92" }); q.usar(4.7, -1.9, 2.4, 2.6); laje(nivel, comFuros(redondo(2.1, 2.3, .08, 4.8, -2), redondo(1.3, .5, .08, 4.8, -1.35)), .28, aco, 0, .1, 0, C, .03); caixa(nivel, 1.7, .12, .05, vao, 4.8, .18, -3.15, C, .01); repetir(nivel, gCaixa(.2, .05, .13, .02), metal("#eef0f3", .18), [-1, 1].flatMap((l) => Array.from({ length: 7 }, (_, i) => [4.8 + l * 1.14, .09, -2.95 + i * .3])), C); caixa(nivel, .8, .3, 1, tecla, 3.1, .08, -2.65, null, .05); q.usar(3.1, -2.5, 1, 1.1); q.chip("USB", "", .5, .5, 1.6, -1.6, null, 4); miudezas(nivel, q, 40);
  const B = "bateria"; laje(nivel, redondo(5.9, 3.9, .3, 3.2, 1.36), .05, plastico("#e6cf8a", .35, .2), 0, -.02, 0, B, .02); caixa(nivel, 5.4, .34, 3.4, plastico("#3a3d46", .5, .05), 3.2, .02, 1.36, B, .1); plano(nivel, 4.6, 2.6, etiquetaTecnica(900, 500, ["BATERIA", "3,8V  5220 mAh  20 Wh", "COLADA: NÃO FORCE"], { fundo: "#e9ebee", faixa: "#e8443a" }), 3.2, .366, 1.36, B); [["#c8342a", -.1], ["#17181b", 0], ["#e8c23a", .1]].forEach(([c, d]) => cabo(nivel, [[.7 + d, .2, -.3], [.4 + d, .3, -.52], [0, .22, -.75 + d], [-.4, .16, -.8 + d]], .035, plastico(c, .5), B)); caixa(nivel, .3, .16, .5, plastico("#f2efe6", .5), -.42, .08, -.8, B, .03);

  // Tela, com o jogo aceso. A película de fábrica só aparece, descolando, no defeito dela.
  let vidro = null; const tela = camada(.8, 3.1, { nome: "Tela", mover: (v, total) => { if (vidro) vidro.emissiveIntensity = .82 * suave(.03, .16, total); return [0, 0, 0]; } }), jogo = textura(960, 540, (g, w, h) => pintarCena(g, w, h, "kart", 2));
  laje(tela, redondo(LARG, PROF, .3), .15, casco, 0, 0, 0, null, .05, 3); laje(tela, redondo(LARG - .12, PROF - .12, .26), .05, liso("#070709", .07), 0, .13, 0, null, .02, 3); plano(tela, 11.1, 6.24, jogo, 0, .186, 0, null, { color: "#000000", emissive: "#ffffff", emissiveMap: jogo, emissiveIntensity: .82, roughness: .1 }); vidro = tela.children.at(-1).material;
  casca(tela, redondo(LARG - .3, PROF - .3, .22), (x, z) => 1.7 * Math.max(0, x / 6.2 + z / 3.5 - .62) ** 2, .03, new MeshStandardMaterial({ color: "#dfe9f5", roughness: .12, transparent: true, opacity: .55, depthWrite: false }), 0, .22, 0, "pelicula");
  // O cartão sai pela fenda do topo e só depois sobe
  const cartao = camada(.5, 4.9, { nome: "Cartão do jogo", mover: (v) => [0, 0, -3.8 * suave(0, .13, v) + 3 * suave(.3, 1, v)] }); laje(cartao, redondo(1.5, 2.1, .1, 4.8, -2.4), .16, plastico("#e8443a", .36, .05), 0, 0, 0, null, .04, 3); plano(cartao, 1.24, 1.24, rotuloDisco("kart", 2.4, "MARIO KART WORLD", "SWITCH 2", "#c22a30e6", "#ffffff"), 4.8, .166, -2.15); repetir(cartao, gCaixa(1, .03, .04, .01), plastico("#a8241c", .5), [0, 1, 2].map((i) => [4.8, .155, -3.25 + i * .1]));

  // Controles pretos, com a cor só no anel da alavanca e na lateral que encosta no console
  [[-1, "#3fc0ee", "Joy-Con 2 esquerdo"], [1, "#ff6a50", "Joy-Con 2 direito"]].forEach(([l, cor, nome]) => {
    const j = camada(0, 0, { nome, mover: (v) => [l * 1.7 * suave(0, .7, v), 0, 0] }), X = l * (LARG / 2 + JC / 2 + .03), m = plastico("#26272c", .48, .07), viva = plastico(cor, .42, .04), F = l < 0 ? "capa" : null, dentro = -l, zA = l < 0 ? -1.4 : .82, zB = -.6 - zA;
    laje(j, comFuros(contorno(l), contorno(l, .16)), .56, m, X, 0, 0, null, .03, 3); laje(j, contorno(l), .14, m, X, 0, 0, null, .06, 4); laje(j, contorno(l), .4, m, X, .57, 0, F, .15, 5); caixa(j, .1, .52, PROF - 1.1, viva, X + dentro * (JC / 2 - .02), .2, .1, null, .03); caixa(j, .08, .2, 1, vao, X + dentro * (JC / 2 + .005), .33, -.2, null, .02); [-1.7, 1.9].forEach((z) => caixa(j, .1, .26, 1.1, aco, X + dentro * (JC / 2 - .005), .32, z, null, .05)); caixa(j, 1.6, .54, .34, tecla, X + l * .06, .28, -PROF / 2 + .06, null, .14);
    // Dentro: plaquinha, bateria e o módulo da alavanca
    caixa(j, 1.8, .06, 5.5, plastico("#1d6a55", .45), X + dentro * .1, .28, -.2, null, .01); caixa(j, 1.4, .26, 1.9, plastico("#c9ccd2", .5), X, .33, 1.9, null, .06); letreiro(j, "BATERIA", .2, "#3a3d44", X, .595, 1.9, { peso: 800 }); [[-.55, -2.8], [.55, -2.8], [0, 3.05]].forEach(([a, b]) => tubo(j, .1, .3, m, X + a, .12, b)); repetir(j, gCaixa(.16, .08, .24, .01), plastico("#1a1b1e", .5), [[-.6, -2.5], [.2, -2.6], [.6, -.2], [-.5, .3], [.2, .6]].map(([a, b]) => [X + a, .34, b]));
    const A = l < 0 ? "alavanca" : null; caixa(j, 1.26, .3, 1.26, metal("#c5cad1", .3), X, .35, zA, A, .06); caixa(j, .5, .14, .3, plastico("#d98a3a", .4), X + dentro * .7, .35, zA, A, .02); tubo(j, .3, .3, tecla, X, .62, zA, A, .5, .06);
    laje(j, comFuros(circulo(.86), circulo(.7)), .07, viva, X, .96, zA, F, .02); tubo(j, .18, .4, tecla, X, .9, zA, A); tubo(j, .6, .16, borracha("#2c2d33"), X, 1.22, zA, A, .54, .07); laje(j, comFuros(circulo(.48), circulo(.39)), .03, borracha("#18191c"), X, 1.37, zA, A, .01);
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([a, b], i) => { const x = X + a * .54, z = zB + b * .54; tubo(j, .29, .14, tecla, x, .95, z, F, .29, .05); if (l > 0) letreiro(j, "XABY"[i], .27, "#e9ebf0", x, 1.092, z, { peso: 800 }); else { const s = laje(j, seta(.1), .01, plastico("#c9ccd4", .5), x, 1.088, z, F, 0); s.rotation.y = -i * Math.PI / 2; } });
    if (l < 0) { caixa(j, .4, .12, .11, tecla, X + .72, .95, -2.8, F, .03); caixa(j, .3, .1, .3, tecla, X + .6, .95, 2.4, F, .04); } else { caixa(j, .4, .12, .12, tecla, X - .72, .95, -2.8, null, .03); caixa(j, .12, .12, .4, tecla, X - .72, .95, -2.8, null, .03); tubo(j, .2, .1, tecla, X - .6, .95, 2.2, null, .2, .04); caixa(j, .36, .1, .36, tecla, X - .6, .95, 2.78, null, .08); letreiro(j, "C", .24, "#e9ebf0", X - .6, 1.052, 2.78, { peso: 800 }); }
  });

  // u: caminho andado. Primeiro ele sobe para sair da base, depois deita.
  const pose = (v) => { const u = 1 - v, t = (1 - suave(.34, 1, u)) * Math.PI / 2, s = Math.sin(t), noAr = 6.8 * suave(0, .42, u) * (1 - suave(.52, 1, u)); return { rx: t, y: (PROF / 2 + FUNDO) * s + noAr, z: -.5 * s, noAr }; };
  return { saida: [-2.6, .8, -2.9], piso: [LARG + JC * 2, PROF], pisoEmPe: [LARG + .4, 4.4], pose, escala: .66, escondidas: ["pelicula"], largo: 21, alto: 9.8, abre: 3.6, centro: 3.7, sobe: -.6 };
}

export default {
  comodo,
  montar,
  cena: "kart",
  sobre: "Lançado em 2025, é a geração atual da Nintendo. Os controles agora grudam por ímã e também funcionam como mouse. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2025"], ["Processador", "NVIDIA feito sob medida (T239)"], ["Memória", "12 GB"], ["Jogo", "Cartão de até 64 GB"], ["Vendidos", "26,3 milhões até setembro de 2026"]],
  dentro: [
    "De cima para baixo: o cartão do jogo, a tela, a placa em L ao lado da bateria, a ventoinha e a tampa traseira. Os controles soltam dos lados com um botão.",
    "Ele é mais potente que o primeiro, mas mais difícil de consertar: a bateria é bem colada e o leitor de cartão é soldado na placa.",
  ],
  defeitos: [
    { titulo: "O personagem anda sozinho", nome: "Alavanca do Joy-Con 2", falha: "Contatos gastos", peca: "alavanca", tela: "puxando", tira: "capa",
      texto: "A alavanca cresceu, mas por dentro continua usando contatos que raspam e se gastam, como no primeiro Switch. O console é novo e ainda não há números de quantas falham.",
      conserto: "Calibre as alavancas nas configurações. Se voltar, use a garantia. Fora dela, a peça da alavanca pode ser trocada." },
    { titulo: "A TV fica sem sinal", nome: "Base da TV", falha: "Cabo ou carregador errado", peca: "doca", tela: "semsinal",
      texto: "A base só manda a imagem quando recebe força suficiente. Com o carregador ou a base do primeiro Switch, a tela da TV fica preta.",
      conserto: "Use a base, o carregador e o cabo HDMI que vieram na caixa. Tire tudo da tomada por meio minuto e ligue primeiro o carregador, depois o HDMI." },
    { titulo: "Não carrega", nome: "Entrada USB-C de baixo", falha: "Pinos tortos ou soltos", peca: "usb", tela: "apagado",
      texto: "É a entrada que encaixa na base e a que mais trabalha. Um tranco com o cabo encaixado entorta os pinos ou solta a peça da placa.",
      conserto: "Carregue pela outra entrada, no topo: ele tem duas. Se por ela funcionar, a de baixo precisa ser trocada por quem sabe soldar." },
    { titulo: "A bateria acaba rápido", nome: "Bateria", falha: "Gasta e colada", peca: "bateria", tela: "aviso", aviso: ["BATERIA", "FRACA"],
      texto: "Toda bateria perde força com os anos. A deste modelo é maior, mas vem presa com uma cola forte, e isso torna a troca arriscada.",
      conserto: "No menu, limite a carga a 90% para ela durar mais. Se precisar trocar, leve a uma assistência: puxar à força pode furar a bateria." },
    { titulo: "O cartão não é reconhecido", nome: "Leitor de cartão", falha: "Contatos sujos", peca: "cartao", tela: "aviso", aviso: ["INSIRA UM", "CARTÃO"],
      texto: "Poeira ou umidade cobrem os contatos do leitor ou do cartão, e o jogo some da tela inicial.",
      conserto: "Tire e coloque o cartão algumas vezes e limpe os contatos dele com cotonete e álcool isopropílico. O leitor é soldado: se quebrar, o conserto é na placa." },
    { titulo: "A película da tela está soltando", nome: "Película de fábrica", falha: "Não é para tirar", peca: "pelicula", tela: "aviso", aviso: ["NÃO TIRE", "A PELÍCULA"],
      texto: "Parece o plástico da embalagem, mas faz parte da tela. Ela segura os cacos no lugar se o vidro quebrar.",
      conserto: "Não puxe a ponta. Se quiser mais proteção, cole uma película comum por cima. Se ela já descolou ou riscou, procure a assistência." },
  ],
};
