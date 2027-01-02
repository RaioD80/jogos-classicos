// PlayStation Vita, de 2011, por dentro e por fora. A mesma função monta o Slim.
import { Shape, redondo, circulo, comFuros } from "../pecas.js";
import { portateis, etiquetaTecnica, apoiado, suave, tintas } from "../pecas-portateis.js";
import { LADOS, setas, acoes } from "../pecas-sony.js";
import "../cenas/persona.js";
import comodo from "../comodos/cozinha.js";

const N = 30, serie = (a, b) => Array.from({ length: N + 1 }, (_, i) => a + (b - a) * i / N);
const fechar = (pontos) => { const s = new Shape(), p = pontos.filter(([x, y], i) => !i || Math.hypot(x - pontos[i - 1][0], y - pontos[i - 1][1]) > .003), [[a, b], [c, d]] = [p[0], p.at(-1)]; if (Math.hypot(a - c, b - d) < .003) p.pop(); p.forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](x, y)); s.closePath(); return s; };
// Ponto do canto de cima, à direita. s: de 0, na beirada de cima, a 1, no meio da altura. f: quanto entra.
const ponto = (W, H, f, s) => { const u = 1 - s, a = u ** 3, b = 3 * u * u * s, c = 3 * u * s * s, d = s ** 3; return [(W - f) * (a * .62 + b * .86 + c + d), (H - f) * (a + b + c * .56)]; };
/** Contorno visto de cima. cima e baixo: quanto os cantos entram em cada ponto. */
const contorno = (W, H, cima = () => 0, baixo = cima) => fechar([[-1, 1, cima, 1, 0], [1, 1, cima, 0, 1], [1, -1, baixo, 1, 0], [-1, -1, baixo, 0, 1]].flatMap(([sx, sy, f, a, b]) => serie(a, b).map((s) => { const [x, y] = ponto(W, H, f(s), s); return [sx * x, sy * y]; })));
/** Fatia da beirada de um canto, de s0 a s1, entre duas distâncias da borda. */
const fatia = (W, H, sx, sy, fora, dentro, s0, s1) => fechar([...serie(s0, s1).map((s) => ponto(W, H, fora(s), s)), ...serie(s1, s0).map((s) => ponto(W, H, dentro(s), s))].map(([x, y]) => [sx * x, sy * y]));
const corte = (g, fim) => (s) => g * suave(0, .18, s) * (1 - suave(fim - .16, fim, s));
// O rebaixo em forma de oito, que junta os botões e a alavanca
const oito = (x1, z1, r1, x2, z2, r2, f = 0) => { const d = Math.atan2(z2 - z1, x2 - x1), arco = (x, z, r, a, b) => serie(a, b).map((q) => [x + Math.cos(q) * r, -z - Math.sin(q) * r]); return fechar([...arco(x1, z1, r1 - f, d + .42, d + 5.86), ...arco(x2, z2, r2 - f, d + Math.PI + .64, d + Math.PI + 5.64)]); };
const oval = (w, d, x, z) => { const s = new Shape(); s.absellipse(x, -z, w / 2, d / 2, 0, Math.PI * 2); return s; };

const DX = -3.23, AX = 3.25, CZ = -.7, NX = 3.06, NZ = .3, SZ = -.22, P = .365, TZ = 1.03, FX = 3.68, FZ = .38; // direcional, botões, alavancas, tela, teclas de baixo e furos do som
const BRACO = [[-.165, .46], [.165, .46], [.17, .2], [0, .03], [-.17, .2]];
const FRENTE = ["frente", "borrachas", "tela"];
/** Tudo que fica na frente da bateria. */
export const PLACA = [...FRENTE, "placa", "cartao", "carga", "alavanca", "acessorio", "memoria"];

/**
 * o: medidas [larg, prof, alto] e cores { corpo, costas, aro, gatilho, tecla, letra, marca }; placa [verde, claro]; alcas: aberturas de metal nos cantos de baixo
 * lcd: tela com luz atrás. vidro: o preto só em volta da tela. redondas: teclas de baixo redondas. micro: entrada igual à dos celulares. interna: memória do lado de dentro. acessorio: a entrada que nunca foi usada
 */
export const criar = (o) => function montar(kit, _, telaPropria) {
  const k = portateis(kit), { camada, repetir, caixa, tubo, laje, letreiro, placa, parafusos, plastico, liso, metal, luz, gCaixa, gTubo, plano, visor, rolo, bateria, falante, borrachas, cabo } = k, tinta = tintas(k), cor = Object.fromEntries(Object.entries(o.cores).filter(([, c]) => c.includes(":")).map(([n, c]) => [n, tinta(c)])), { letra, marca } = o.cores;
  const [LARG, PROF, ALTO] = o.medidas, W = LARG / 2, H = PROF / 2, aco = metal("#c3c7cd", .3), escuro = plastico("#1b1c20", .6), vao = liso("#050506", .95), dourado = metal("#e0b14a", .26), fita = plastico("#c08a3e", .42), Q = "frente", PL = "placa", dois = [-1, 1], dela = (m, q = Q) => { m.userData.peca = q; return m; }, dentro = (f) => contorno(W, H, () => f);
  const { pose, pisoEmPe } = apoiado(kit, LARG, PROF, ALTO, { para: [.6, -1], aba: .2 });

  // As costas, com o painel que sente o dedo colado do lado de dentro
  const tras = camada(.02, -3.1, { nome: "Tampa de trás" }), T2 = "toque"; laje(tras, dentro(0), .09, cor.costas, 0, 0, 0, null, .045, 3); laje(tras, comFuros(dentro(0), dentro(.11)), ALTO * .42, cor.costas, 0, .03, 0, null, .03, 3); laje(tras, redondo(4.5, 2.3, .5, 0, .1), .03, plastico("#24262d", .5), 0, .08, 0, T2, .01); repetir(tras, gCaixa(4.1, .006, .018, .002), dourado, Array.from({ length: 11 }, (_, i) => [0, .11, .1 + (i - 5) * .19]), T2); repetir(tras, gCaixa(.018, .006, 2, .002), dourado, Array.from({ length: 21 }, (_, i) => [(i - 10) * .2, .11, .1]), T2);
  caixa(tras, .7, .02, .5, fita, 1.2, .1, -1.2, T2, .005); caixa(tras, .42, .05, .42, plastico("#16171b", .5), 1.2, .115, -1.26, T2, .01); dela(letreiro(tras, "TOQUE", .1, "#c9cdd6", 1.2, .166, -1.26, { peso: 800 }), T2); plano(tras, 1.5, .5, etiquetaTecnica(510, 170, [o.modelo, "DC 5V  1,5A"], { fundo: "#24252b", tinta: "#aeb4bf", barras: false }), -2.9, .1, .8).rotation.z = Math.PI / 2; parafusos(tras, [[-3.5, -.6], [-3.5, .6], [3.5, -.6], [3.5, .6]], .1); tubo(tras, .2, .1, escuro, 2.6, .08, -1.2); tubo(tras, .11, .05, liso("#31405e", .04), 2.6, .17, -1.2);

  // A bateria não leva cola: uma barrinha e dois parafusos azuis seguram
  const bat = camada(.11, -1.8, { nome: "Bateria" }), B = "bateria", azul = metal("#3f74d8", .3); bateria(bat, 3.7, ALTO * .25, 1.9, -.1, 0, .22, B, etiquetaTecnica(740, 380, ["SP65M", "3,7V  2210 mAh", "LI-ION"], { fundo: "#2c2d34", tinta: "#dfe3ea", barras: false }), { cor: "#232429", r: .06 }); caixa(bat, 4, .07, .2, plastico("#e4e6e8", .5), -.1, ALTO * .13, -.86, B, .03); dois.forEach((l) => { tubo(bat, .09, .03, azul, -.1 + l * 1.86, ALTO * .13 + .07, -.86, B); }); [["#c9302a", 0], ["#1b1b1f", .1], ["#e8c23a", .2]].forEach(([c, d]) => cabo(bat, [[1.74, .12, .9 - d], [2, .16, .96 - d], [2.3, .12, .8 - d]], .032, plastico(c, .5), B)); caixa(bat, .18, .12, .42, plastico("#f4f4f0", .5), 2.38, .04, .7, B, .02);

  // O cartão do jogo sai por cima, dá a volta e vai para o lado
  const jogo = camada(ALTO * .44, -.6, { nome: "Cartão do jogo", mover: (q) => [7.1 * suave(.12, .6, q), 0, -1.3 * suave(0, .12, q) + 3.1 * suave(.3, .7, q)] }), JX = -1.35, JZ = -H + .62; laje(jogo, redondo(1.36, 1, .07, JX, JZ), .09, plastico("#17181c", .4), 0, 0, 0, null, .025, 3); plano(jogo, 1.06, .7, etiquetaTecnica(424, 280, ["P4 GOLDEN", "VERSÃO VITA", "CARTÃO DO JOGO"], { fundo: "#ffdf1a", tinta: "#17131f", barras: false }), JX, .095, JZ - .06); repetir(jogo, gCaixa(.07, .01, .14, .002), dourado, Array.from({ length: 9 }, (_, i) => [JX + (i - 4) * .11, .09, JZ + .4]));

  // A placa do meio e as plaquinhas dos lados, embaixo dos botões
  const nivel = camada(Math.min(ALTO * .45, ALTO - .52), .5, { nome: "Placa-mãe" }), y = .07, [verde, claro] = o.placa; if (ALTO < .8) nivel.scale.y = .8; const p = placa(nivel, 4.9, 3.2, 0, 0, { semente: o.semente ?? 52, verde, claro, peca: PL }), lado = plastico(verde, .5, .05), mais = dois.map((l) => [[0, -1], [0, 1], [-1, 0], [1, 0]].map(([a, b]) => [l * (l < 0 ? -DX : AX) + a * (l < 0 ? .3 : P), CZ + b * (l < 0 ? .3 : P)])); dois.forEach((l) => laje(nivel, redondo(1.2, 2.5, .5, l * 3.2, 0), .06, lado, 0, 0, 0, PL, .01));
  p.chip("CPU", "4 NÚCLEOS", 1.1, 1.1, .62, -.3, PL, 4); p.chip("ENERGIA", "", .6, .6, 1.84, .5, PL, 4); p.chip("TOQUE", "", .46, .46, -.5, .46, PL, 4); p.chip("SOM", "", .42, .42, 1.66, -.2, PL, 4); p.chip("GIRO", "", .34, .34, -.16, -.1, PL, 4); p.capacitor(-.9, .16, .09, .15, PL); p.capacitor(-1.16, .16, .09, .15, PL); p.capacitor(1.3, .58, .09, .15, PL); if (o.interna) p.chip("1 GB", "MEMÓRIA", .74, .6, .5, .68, "memoria", 4);
  caixa(nivel, .94, .05, .6, plastico("#2f6fae", .5), 1.78, y, -.98, PL, .01); caixa(nivel, .74, .1, .46, aco, 1.74, y + .04, -.98, PL, .02); dela(letreiro(nivel, "WI-FI", .14, "#4a4f5a", 1.74, y + .144, -.98, { peso: 800 }), PL); p.usar(1.78, -.98, 1.1, .8);
  { const [x, z] = [JX, JZ]; laje(nivel, comFuros(redondo(1.6, 1.16, .06, x, z), redondo(1.3, .3, .06, x, z - .3)), .05, aco, 0, y, 0, PL, .01); dois.forEach((l) => caixa(nivel, .08, .18, 1.16, aco, x + l * .76, y, z, PL, .015)); caixa(nivel, 1.5, .16, .12, escuro, x, y, z + .56, PL, .02); p.usar(x, z, 1.8, 1.4); }
  { const [x, z] = [-1.66, 1.1], C = "cartao"; caixa(nivel, 1, .05, .8, aco, x, y, z, C, .02); dois.forEach((l) => caixa(nivel, .06, .15, .8, aco, x + l * .47, y, z, C, .015)); caixa(nivel, .7, .08, .6, plastico("#1d1e24", .4), x, y + .05, z + .08, C, .03); plano(nivel, .5, .34, etiquetaTecnica(300, 204, ["8 GB", "CARTÃO"], { fundo: "#e9edf3", tinta: "#1d3a7e", barras: false }), x, y + .134, z + .12, C); repetir(nivel, gCaixa(.045, .02, .1, .004), dourado, Array.from({ length: 8 }, (_, i) => [x + (i - 3.5) * .09, y + .07, z - .3]), C); p.usar(x, z, 1.2, 1); }
  { const C = "carga", w = o.micro ? .36 : .86, x = .1, z = H - .26; caixa(nivel, w, .15, .34, aco, x, .02, z, C, .03); caixa(nivel, w - .12, .07, .05, vao, x, .06, z + .15, C, .01); repetir(nivel, gCaixa(.025, .02, .06, .003), dourado, Array.from({ length: o.micro ? 5 : 13 }, (_, i) => [x + (i - (o.micro ? 2 : 6)) * (o.micro ? .045 : .052), .1, z + .16]), C); p.usar(x, z - .2, w + .2, .7); }
  caixa(nivel, .44, .24, .34, escuro, 1.1, .02, H - .3, PL, .03); rolo(nivel, .08, .06, aco, 1.1, .14, H - .12, true, PL); p.usar(1.1, H - .5, .6, .7);
  if (o.acessorio) { const C = "acessorio", x = .1, z = -H + .32; caixa(nivel, .84, .14, .34, aco, x, .04, z, C, .03); caixa(nivel, .68, .06, .05, vao, x, .08, z - .16, C, .01); repetir(nivel, gCaixa(.025, .02, .2, .003), dourado, Array.from({ length: 11 }, (_, i) => [x + (i - 5) * .06, .18, z + .02]), C); caixa(nivel, .9, .16, .07, cor.costas, x, .04, z - .26, C, .03); p.usar(x, z + .2, 1, .8); }
  p.espalhar(26);
  // Chavinhas dos botões e as duas alavancas, cada uma na sua caixinha
  mais.flat().forEach(([x, z]) => { tubo(nivel, .15, .03, dourado, x, .06, z, PL); tubo(nivel, .11, .03, aco, x, .08, z, PL, .08, .01); });
  dois.forEach((l) => { const C = l < 0 ? "alavanca" : PL, x = l * NX, z = NZ; laje(nivel, redondo(.78, .78, .1, x, z), .17, escuro, 0, .06, 0, C, .03); laje(nivel, comFuros(redondo(.72, .72, .08, x, z), circulo(.27, x, z)), .03, aco, 0, .22, 0, C, .01); tubo(nivel, .24, .1, plastico("#33353c", .5), x, .2, z, C, .18, .03); tubo(nivel, .09, .12, plastico("#eef0f2", .45), x, .28, z, C, .07, .02); caixa(nivel, .44, .03, .24, fita, x - l * .5, .07, z + .12, C, .005); falante(nivel, l * FX, .03, FZ, .16, PL); });
  caixa(nivel, .36, .14, .36, escuro, 2.79, .05, -1.22, PL, .03); tubo(nivel, .1, .06, liso("#26324e", .05), 2.79, .19, -1.22, PL);

  // A tela: na OLED cada ponto tem luz própria, por isso ela é fina. Na LCD vai uma luz branca atrás
  const alta = ALTO - .25, tela = camada(alta, 2, { nome: o.lcd ? "Tela LCD" : "Tela OLED" }), T = "tela"; if (o.lcd) { caixa(tela, 5.3, .05, 3.1, plastico("#eef2f6", .5), 0, -.04, SZ, T, .02); repetir(tela, gCaixa(.16, .03, .05, .004), luz("#f4f8ff", 1.2), Array.from({ length: 12 }, (_, i) => [(i - 5.5) * .4, .005, SZ + 1.53]), T); } else caixa(tela, 5.26, .04, 3.04, aco, 0, 0, SZ, null, .02); caixa(tela, 5.2, .05, 3, liso("#0b0c10", .1), 0, .04, SZ, T, .01); visor(tela, 5.03, 2.83, telaPropria(), 0, .096, SZ, T); caixa(tela, 1, .02, .36, fita, -.9, .02, SZ + 1.64, null, .005); caixa(tela, .36, .02, .46, fita, 1.5, .02, SZ + 1.66, null, .005);
  const bor = camada(ALTO - .32, 3, { nome: "Borrachas dos botões" }), G = "borrachas"; borrachas(bor, redondo(1.02, 1.02, .3, AX, CZ), mais[1].map(([x, z]) => [x, z, .14]), G); borrachas(bor, redondo(.96, .96, .3, DX, CZ), mais[0].map(([x, z]) => [x, z, .12]), G); bor.children.slice(9).forEach((m) => { m.userData.fio = true; });

  // A frente, com os quatro cantos recortados: em cima entram os gatilhos e embaixo ficam as alças
  const de = ALTO * .56, frente = camada(de, 4.2, { nome: "Frente" }), Y = ALTO - de, emCima = corte(.24, .66), embaixo = o.alcas ? corte(.3, .5) : () => 0, janela = (f = 0) => redondo(5.06 + f, 2.86 + f, .04, 0, SZ);
  if (cor.aro) laje(frente, comFuros(dentro(-.012), dentro(.08)), ALTO * .13, cor.aro, 0, -ALTO * .12, 0, Q, .03, 3); laje(frente, comFuros(contorno(W, H, emCima, embaixo), janela()), Y, cor.corpo, 0, 0, 0, Q, .06, 5); laje(frente, comFuros(janela(.2), janela(-.05)), .1, plastico("#1c1c20", .5), 0, Y - .11, 0, Q, .01);
  dois.forEach((l) => {
    laje(frente, fatia(W, H, l, 1, () => .004, (s) => emCima(s) - .022, .07, .6), Y - .03, cor.gatilho, 0, 0, 0, Q, .03, 4); dela(letreiro(frente, l < 0 ? "L" : "R", .14, letra, l * W * .76, Y - .012, -H + .2, { peso: 800 }));
    if (o.alcas) { laje(frente, fatia(W, H, l, -1, () => .03, (s) => embaixo(s) + .03, .06, .47), .05, vao, 0, .02, 0, Q, .005); laje(frente, fatia(W, H, l, -1, () => .002, () => .075, 0, .56), Y - .05, cor.aro, 0, 0, 0, Q, .02, 3); laje(frente, fatia(W, H, l, -1, (s) => embaixo(s) - .05, (s) => embaixo(s) + .01, .13, .42), Y - .03, cor.aro, 0, 0, 0, Q, .015, 2); }
  });
  if (o.vidro) { laje(frente, comFuros(redondo(5.46, 3.3, .18, 0, SZ + .02), janela(.02)), .02, liso("#0b0c0f", .1), 0, Y - .006, 0, Q, .008); }
  // Direcional e alavanca de um lado, botões e a outra alavanca do outro
  dois.forEach((l) => { const X = l < 0 ? DX : AX, r = l < 0 ? .55 : .58, x = l * NX, sulco = (f) => oito(X, CZ, r, x, NZ, .38, f); laje(frente, sulco(.01), .008, cor.fundo, 0, Y - .003, 0, Q, .002); laje(frente, comFuros(sulco(0), sulco(.024)), .012, vao, 0, Y - .003, 0, Q, .002); tubo(frente, .345, .012, vao, x, Y + .003, NZ, Q); laje(frente, comFuros(circulo(.35, x, NZ), circulo(.322, x, NZ)), .03, cor.anel, 0, Y, 0, Q, .008); tubo(frente, .17, .12, cor.tecla, x, Y - .02, NZ, Q); tubo(frente, .25, .09, cor.tecla, x, Y + .08, NZ, Q, .235, .04); laje(frente, comFuros(circulo(.235, x, NZ), circulo(.19, x, NZ)), .02, cor.tecla, 0, Y + .16, 0, Q, .008); [-1, 0, 1].forEach((a) => [0, 1].forEach((b) => tubo(frente, .038, .014, vao, l * FX + a * .13, Y - .006, FZ + (b - .5) * .15, Q))); });
  setas(k, frente, DX, CZ, Y, 1, cor.tecla, letra, Q, BRACO); acoes(k, frente, AX, CZ, Y, P, .17, cor.tecla, letra, Q);
  tubo(frente, .1, .02, plastico("#3a3f42", .4), 2.76, Y - .012, -1.22, Q); tubo(frente, .055, .02, liso("#5a6b78", .05), 2.76, Y - .004, -1.22, Q);
  // As teclas de baixo e as letras
  [[-3.1, .5, .28, "PS", .15], [2.9, .35, .21, "SELECT", .07], [3.33, .35, .21, "START", .075]].forEach(([x, w, d, n, t]) => { const s = (f) => (o.redondas ? circulo((n === "PS" ? .19 : .15) + f, x, TZ) : oval(w + f * 2, d + f * 2, x, TZ)); laje(frente, comFuros(s(.03), s(.004)), .01, vao, 0, Y - .004, 0, Q, .002); laje(frente, s(0), o.redondas ? .08 : .045, cor.tecla, 0, Y - .01, 0, Q, .018, 3); if (o.redondas && n !== "PS") dela(letreiro(frente, n, .085, marca, x, Y + .004, TZ + .25, { peso: 700 })); else dela(letreiro(frente, n, t, letra, x, Y + (o.redondas ? .072 : .038), TZ, { peso: 800 })); });
  dela(letreiro(frente, "SONY", .2, marca, -2.94, Y + .004, -1.44, { peso: 900, espaco: 1 })); dela(letreiro(frente, "PSVITA", .24, marca, 0, Y + .004, H - .36, { peso: 400, espaco: 4 }));

  return { semTv: true, saida: [0, .5, 0], piso: [LARG, PROF], pisoEmPe, pose, largo: LARG + 4.4, alto: 6.4, abre: 5.8, centro: 2.7, sobe: -.6 };
};

export default {
  comodo,
  montar: criar({
    medidas: [8.27, 3.8, .845], cores: { corpo: "brilho:#111216", costas: "fosco:#1b1c20", aro: "metal:#d5d9de", anel: "metal:#b9bec6", fundo: "fosco:#17181c", gatilho: "claro:#e6edf2", tecla: "brilho:#16171b", letra: "#aab0bb", marca: "#eceef2" },
    modelo: "PCH-1000", placa: ["#1a5a50", "#2a8272"], alcas: true, acessorio: true,
  }),
  cena: "persona", legenda: "Na tela fica assim",
  sobre: "O sucessor do PSP chegou com duas alavancas, tela de toque na frente e nas costas e uma imagem linda para a época. Vendeu pouco, mas quem teve não larga: virou a casa de Persona 4 Golden e de muitos jogos pequenos.",
  ficha: [["Lançamento", "2011 no Japão, 2012 no resto do mundo"], ["Tela", "OLED de 5 polegadas, com toque"], ["Processador", "ARM de quatro núcleos"], ["Memória", "512 MB"], ["Jogo", "Cartão próprio ou baixado"]],
  dentro: ["O chip principal é uma torre: cinco pastilhas empilhadas, com o processador embaixo e a memória em cima.", "Quase tudo tem encaixe próprio, e a bateria não leva cola. O iFixit deu nota 8 de 10 para a facilidade de conserto."],
  defeitos: [
    { titulo: "Pede o cartão de memória", nome: "Encaixe do cartão de memória", falha: "Cartão não reconhecido", peca: "cartao", tira: FRENTE, tela: "aviso", aviso: ["INSIRA UM CARTÃO", "DE MEMÓRIA"], texto: "O Vita só aceita o cartão da própria Sony, que no lançamento custava de 30 a 120 dólares. Se ele falha, vários jogos nem abrem.", conserto: "Tire o cartão, limpe a parte dourada com um pano seco e empurre até o clique. Se continuar, teste outro antes de abrir o aparelho." },
    { titulo: "O boneco anda sozinho", nome: "Alavanca esquerda", falha: "Gasta por dentro", peca: "alavanca", tira: FRENTE, tela: "puxando", texto: "As alavancas são baixinhas, com peças bem pequenas. Depois de muito uso, o meio sai do lugar, e o jogo acha que você está empurrando.", conserto: "Cada alavanca é uma peça separada, ligada por uma fita de encaixe. Quem tem paciência troca em meia hora, com a peça comprada pela internet." },
    { titulo: "Manchas nas cenas escuras", nome: "Tela OLED", falha: "Acende desigual", peca: "tela", tira: ["frente", "borrachas"], tela: "manchado", texto: "Nesta tela cada ponto tem luz própria, e o preto fica bem preto. Só que muitas já saíram da caixa com manchas que aparecem nas telas escuras.", conserto: "Não tem conserto, só troca. A tela é colada no vidro da frente, então os dois são trocados juntos. Em cenas claras, quase não se nota." },
    { titulo: "Não carrega", nome: "Entrada do carregador", falha: "Suja ou torta", peca: "carga", tira: FRENTE, tela: "apagado", texto: "O primeiro Vita usa um cabo só dele, largo e cheio de contatos. Poeira ou um pino torto já bastam para a carga não entrar.", conserto: "Limpe com uma escovinha seca e teste outro cabo. Se ficou meses guardado, deixe na tomada um bom tempo antes de desistir." },
    { titulo: "O toque de trás não responde", nome: "Painel de toque das costas", falha: "Fita fora do encaixe", peca: "toque", tira: [...PLACA, "bateria"], tela: "toque", texto: "As costas também sentem o dedo. O painel é colado na tampa de trás e liga na placa por uma fita, que pode ficar mal encaixada depois de um conserto.", conserto: "Abra de novo com calma, porque a tampa fica presa por essa fita. Limpe a ponta, encaixe reto e feche a travinha." },
    { titulo: "Uma entrada que não serve para nada", nome: "Entrada de acessórios", falha: "Nunca foi usada", peca: "acessorio", tira: FRENTE, tela: null, texto: "Em cima do aparelho, uma tampinha esconde uma entrada para acessórios. Nunca saiu nenhum oficial, e o modelo seguinte veio sem ela.", conserto: "Não é defeito. Deixe a tampinha fechada para não entrar poeira." },
  ],
};
