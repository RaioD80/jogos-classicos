// Primeiro Xbox: a caixa preta com o X na tampa, por dentro e por fora.
import { SphereGeometry } from "../lib/three.js";
import { Shape, redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas, etiquetaTecnica, abertura } from "../pecas-modernas.js";
import comodo from "../comodos/xbox.js";

const LARG = 12, PROF = 9.7, XL = -2.35; // XL: centro do leitor

// Parede em volta, aberta no meio da frente. x0: metade da abertura. e: grossura.
function cerca(w, d, r, e, x0) {
  const s = new Shape(), a = w / 2, b = d / 2; s.moveTo(-x0, -b); s.lineTo(r - a, -b); s.quadraticCurveTo(-a, -b, -a, r - b); s.lineTo(-a, b - r); s.quadraticCurveTo(-a, b, r - a, b); s.lineTo(a - r, b); s.quadraticCurveTo(a, b, a, b - r); s.lineTo(a, r - b); s.quadraticCurveTo(a, -b, a - r, -b); s.lineTo(x0, -b);
  s.lineTo(x0, e - b); s.lineTo(a - e, e - b); s.lineTo(a - e, b - e); s.lineTo(e - a, b - e); s.lineTo(e - a, e - b); s.lineTo(-x0, e - b); return s;
}
// O X da tampa: quatro braços que alargam do meio para os cantos.
function xis(w, d, r) {
  const s = new Shape(), a = w / 2, b = d / 2, u = 2.5, v = 2; s.moveTo(-a + r, -b); s.lineTo(-a + u, -b); s.quadraticCurveTo(-1.6, -1.5, 0, -1.5); s.quadraticCurveTo(1.6, -1.5, a - u, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, -b + v); s.quadraticCurveTo(2, -1.3, 2, 0); s.quadraticCurveTo(2, 1.3, a, b - v); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(a - u, b);
  s.quadraticCurveTo(1.6, 1.5, 0, 1.5); s.quadraticCurveTo(-1.6, 1.5, -a + u, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, b - v); s.quadraticCurveTo(-2, 1.3, -2, 0); s.quadraticCurveTo(-2, -1.3, -a, -b + v); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return s;
}

function montar(kit) {
  const { por, camada, repetir, caixa, tubo, laje, cabo, letreiro, disco, leitorOtico, placa, parafusos, plastico, liso, metal, ouro, luz, borracha, gCaixa, frontal, botao, nucleo, memoria, miudezas, regulagem, aletas, ventoinha, rede, forca, avMultipla, respiro, plano } = modernas(kit);
  const preto = plastico("#232427", .48, .14), fosco = plastico("#1a1b1e", .62, .12), grafite = plastico("#2f3136", .44), vao = liso("#050506", .95), chapa = metal("#b7bbc1", .34), fita = plastico("#b9bcc4", .5, .04), VERDE = "#5fc22e", f = PROF / 2;

  // Base, com as quatro entradas dos controles
  const base = camada(0, -2.9, { nome: "Base" }); laje(base, redondo(LARG, PROF, .5), .16, preto, 0, .06, 0, null, .06, 3); laje(base, comFuros(redondo(LARG, PROF, .5), redondo(LARG - .6, PROF - .6, .3)), 1.66, preto, 0, .1, 0, null, .03); [[-4.9, -3.9], [4.9, -3.9], [-4.9, 3.9], [4.9, 3.9]].forEach(([x, z]) => tubo(base, .5, .1, borracha("#111113"), x, 0, z)); laje(base, redondo(LARG - .9, PROF - .9, .3), .04, chapa, 0, .2, 0, null, .01);
  [-4.75, -3.15, 3.15, 4.75].forEach((x, i) => { frontal(base, redondo(1.36, .86, .26), .05, grafite, x, .92, f, null, .02, 3); frontal(base, redondo(1.14, .64, .2), .03, vao, x, .92, f + .04, null, .005); caixa(base, .74, .12, .05, grafite, x, .92, f + .05, null, .01); repetir(base, gCaixa(.07, .03, .03, .005), ouro(), [-.24, -.08, .08, .24].map((a) => [x + a, .895, f + .075])); Array.from({ length: i + 1 }, (_, n) => botao(base, .045, .015, liso("#8d9098", .5), x + (n - i / 2) * .16, .36, f + .005)); });

  // Placa-mãe e, ao lado, a fonte
  const nivel = camada(.38, -.9, { nome: "Placa-mãe e fonte" }), p = placa(nivel, 8.1, 8.6, 1.65, 0, { semente: 2002, verde: "#1f6a3c", claro: "#338a54" });
  nucleo(nivel, p, "GPU", "NVIDIA NV2A", 2.05, .1, -1.1, null, { parte: .5 }); nucleo(nivel, p, "CPU", "PENTIUM III", 1.8, 3.4, -1.6, null, { parte: .4 }); memoria(nivel, p, [[-1.7, -1.7], [-1.7, -.4], [-.4, 1.15, Math.PI / 2], [.9, 1.15, Math.PI / 2]], { nome: "DDR", codigo: "16 MB" }); p.chip("SOM E REDE", "MCPX", 1.5, 1.5, 3.3, 1.5, null, 4); p.chip("BIOS", "", .9, .55, 1.6, 2.9); p.chip("VÍDEO", "", .8, .8, -1.5, -3.3, null, 4);
  regulagem(nivel, p, [[5.1, -3], [5.1, -2.1], [5.1, -1.2]]); [[1.9, -2.9], [2.5, -2.9], [1.9, -.6], [1.9, .1]].forEach(([x, z]) => p.capacitor(x, z, .2, .6, null)); avMultipla(nivel, .2, .07, -4.3, { w: 1.3 }); rede(nivel, 1.5, .07, -4.3); p.usar(.8, -4, 2.6, .8); caixa(nivel, 2.2, .34, .34, plastico("#e6e2d6", .5), -.6, .07, 3.6, null, .03); repetir(nivel, gCaixa(.05, .2, .05, .005), ouro(), Array.from({ length: 26 }, (_, i) => [-1.55 + (i % 13) * .16, .36, 3.54 + Math.floor(i / 13) * .13])); p.usar(-.6, 3.6, 2.4, .6);
  // Capacitor do relógio, com o líquido que vazou na placa
  const K = "capacitor", mancha = new Shape(); mancha.moveTo(.8, 0); mancha.bezierCurveTo(.95, .6, .2, .75, -.25, .62); mancha.bezierCurveTo(-1.05, .7, -.95, -.2, -.7, -.42); mancha.bezierCurveTo(-.5, -.95, .7, -.75, .8, 0); laje(nivel, mancha, .015, liso("#7a6a24", .14), 4.75, .072, 3.05, K, 0); tubo(nivel, .36, .5, plastico("#c9a23a", .35, .03), 4.75, .08, 3.05, K, .36, .07); tubo(nivel, .29, .02, metal("#e4e7ea", .2), 4.75, .575, 3.05, K); letreiro(nivel, "1F", .24, "#5a4310", 4.75, .598, 3.05, { peso: 800 }).userData.peca = K; p.usar(4.7, 3.05, 1.9, 1.7); miudezas(nivel, p, 150);
  const F = "fonte", q = placa(nivel, 2.7, 8.6, -4.05, 0, { semente: 31, verde: "#a07a42", claro: "#b48f55", peca: F }); q.transformador(-3.9, .5, 1.5, F); q.capacitor(-4.6, -1.7, .52, 1, F); [[-3.3, 2.4], [-3.3, 3], [-3.9, 3.4], [-4.6, 3.4]].forEach(([x, z]) => q.capacitor(x, z, .24, .6, F)); caixa(nivel, .12, .9, 2.4, metal("#aeb3ba", .3), -5.15, .07, .8, F, .01); caixa(nivel, .1, .8, 1.5, metal("#aeb3ba", .3), -2.95, .07, .4, F, .01); q.usar(-5.15, .8, .4, 2.6); q.usar(-2.95, .4, .4, 1.8); caixa(nivel, .7, .5, .5, liso("#e9e5da", .5), -3.3, .07, -2.7, F, .03); tubo(nivel, .11, .62, liso("#e9e1cf", .15), -3.35, .2, -3.3, F).rotation.z = Math.PI / 2; q.usar(-3.4, -3, 1, 1.2); forca(nivel, -4.5, .07, -4.35, { peca: F }); [-.12, .12].forEach((d, i) => cabo(nivel, [[-4.5 + d, .3, -4.2], [-4.6 + d, .5, -3.6], [-4.7 + d, .3, -2.9]], .07, plastico(i ? "#2f5fc4" : "#8a5a34", .5), F)); q.espalhar(14);
  repetir(nivel, gCaixa(.72, .05, .06, .02), plastico("#c8342a", .5), Array.from({ length: 5 }, (_, i) => [-2.62, .3 + i * .07, -2.6])); repetir(nivel, gCaixa(.72, .05, .06, .02), plastico("#e8c23a", .5), Array.from({ length: 5 }, (_, i) => [-2.62, .3 + i * .07, -2.45]));

  // Dissipadores e a ventoinha de trás
  const frio = camada(.72, .9, { nome: "Dissipadores e ventoinha" }), aluminio = metal("#c4c8ce", .3); aletas(frio, 2.5, .5, 2.5, .1, 0, -1.1, 19, aluminio, null); ventoinha(frio, .82, .3, .1, .52, -1.1, { peca: null, cor: "#2c2e35", corPas: "#4a4d56", pas: 7 }); aletas(frio, 2.3, 1.05, 2.5, 3.4, 0, -1.6, 17, aluminio, null); parafusos(frio, [[-1, -2.2], [1.2, 0], [2.4, -2.7], [4.4, -.5]], .1); ventoinha(frio, 1.02, .62, 3.4, 1.02, -4.5, { eixo: "z", cor: "#26272c", corPas: "#3d4048", pas: 9, marca: "12V" }); [0, .1].forEach((d, i) => cabo(frio, [[2.3 - d, .4, -4], [1.9 - d, .2, -3.6], [1.6 - d, .05, -3.3]], .05, plastico(i ? "#c8342a" : "#17181b", .5), "ventoinha"));

  // Leitor de DVD e disco rígido, lado a lado, ligados pelo cabo chato
  const andar = camada(1.75, 2.6, { nome: "Leitor e disco rígido" }), H = "hd"; laje(andar, comFuros(redondo(5.7, 7.5, .12, XL, .1), redondo(4.2, 4, .2, XL + .1, .35)), 1.02, chapa, 0, 0, 0, null, .03); caixa(andar, 4.3, .05, 4.1, plastico("#1b1c20", .6), XL + .1, .1, .35, null, .01); tubo(andar, .5, .3, metal("#c9cdd3", .2), XL - 1.05, .56, .35); tubo(andar, .16, .2, metal("#eef0f3", .1), XL - 1.05, .84, .35); leitorOtico(andar, XL + .15, .26, .35, 2.3, null, "lente"); plano(andar, 1.9, .9, etiquetaTecnica(420, 200, ["LEITOR DE DVD", "CLASS 1 LASER PRODUCT"]), XL + 1.4, 1.026, 3.2);
  // Correia de borracha que puxa a gaveta
  { const c = "correia", m = borracha("#0e0e10"); [[-1.75, 2.95, .42], [-.75, 3.05, .22]].forEach(([x, z, r]) => tubo(andar, r, .12, plastico("#e4e0d4", .4), XL + x, 1.02, z, c, r, .02)); [[-1.68, 2.52, .98, .1], [-1.7, 3.36, .98, -.1]].forEach(([x, z, l, g]) => { caixa(andar, l + .1, .09, .07, m, XL + x + l / 2 - .06, 1.04, z + (g > 0 ? .1 : -.02), c, .02).rotation.y = g * -1.4; }); laje(andar, comFuros(circulo(.47, XL - 1.75, 2.95), circulo(.4, XL - 1.75, 2.95)), .09, m, 0, 1.04, 0, c, .01); laje(andar, comFuros(circulo(.27, XL - .75, 3.05), circulo(.2, XL - .75, 3.05)), .09, m, 0, 1.04, 0, c, .01); }
  caixa(andar, 3.85, .96, 5.5, metal("#8d9198", .42), 3.35, .02, .5, H, .06); caixa(andar, 3.4, .04, 5, metal("#c6cad0", .3), 3.35, .97, .5, H, .012); plano(andar, 2.8, 2.1, etiquetaTecnica(560, 420, ["DISCO RÍGIDO", "8 GB", "IDE  5400 RPM  12V 0.5A"], { faixa: "#4d9a2a" }), 3.35, 1.014, 1.4, H); laje(andar, circulo(.95), .03, metal("#b4b8bf", .3), 3.35, 1, -.9, H, .01); [[1.65, -2], [5.05, -2], [1.65, 3], [5.05, 3]].forEach(([x, z]) => parafusos(andar, [[x, z]], 1, H)); caixa(andar, 1.9, .3, .3, plastico("#17181b", .5), 3.1, .3, -2.35, H, .03);
  caixa(andar, 1.8, .03, 1.3, fita, 3.1, .5, -2.95, null, .005); caixa(andar, 6.6, .03, .95, fita, .6, .56, -3.75, null, .005); caixa(andar, 1.8, .03, .8, fita, -1.8, .62, -3.72, null, .005); repetir(andar, gCaixa(6.6, .005, .012, .001), plastico("#8d919b", .5), Array.from({ length: 11 }, (_, i) => [.6, .592, -4.15 + i * .08])); caixa(andar, 6.6, .006, .03, plastico("#d8302a", .5), .6, .592, -3.31, null, .001);

  // Gaveta, que sai pela frente com o disco
  const gaveta = camada(2.72, 3.7, { frente: 3.2, nome: "Gaveta e disco" }); laje(gaveta, comFuros(redondo(5.1, 5.7, .3, XL, 1.7), redondo(1.2, 2.6, .5, XL, 2.3)), .13, grafite, 0, -.16, 0, null, .03); laje(gaveta, comFuros(circulo(2.46, XL, 1.5), circulo(2.32, XL, 1.5)), .06, grafite, 0, -.04, 0, null, .015); caixa(gaveta, 5.6, .7, .2, preto, XL, -.42, f - .08, null, .07); letreiro(gaveta, "XBOX", .28, "#8d9098", XL + 1.9, -.07, f + .024, { de: "frente", peso: 800, espaco: 5 }); repetir(gaveta, gCaixa(.08, .1, .12, .01), plastico("#d9d5c9", .4), Array.from({ length: 22 }, (_, i) => [XL - 2.57, -.16, -.9 + i * .22])); disco(gaveta, 2.26, rotuloDisco("anel", 1.2, "HALO", "DVD", "#0e1a12e0", "#c9f7a4"), XL, .02, 1.5);

  // Tampa com o X e a joia verde
  const tampa = camada(1.76, 7.4, { nome: "Tampa" }), T = 1.62, x0 = LARG / 2 - .8; laje(tampa, cerca(LARG, PROF, .5, .3, x0), T - .3, preto, 0, 0, 0, null, .02); laje(tampa, redondo(LARG, PROF, .5), .48, preto, 0, T - .44, 0, null, .17, 5); frontal(tampa, comFuros(abertura(x0 * 2 + .03, T - .1, 0, .76, .02), abertura(5.6, .82, XL + .03, .9, .1)), .3, preto, 0, 0, f - .3, null, .02); caixa(tampa, 5.8, .9, .06, vao, XL, .45, f - .34, null, .02);
  // Triângulos rebaixados com frisos, e o X por cima
  const friso = (n, de, passo, fn) => Array.from({ length: n }, (_, i) => fn(de + i * passo, i)); [-1, 1].forEach((l) => { friso(6, 2.15, .42, (z, i) => caixa(tampa, 1.7 + i * 1.02, .05, .16, fosco, 0, T + .02, l * z, null, .02)); friso(7, 2.6, .44, (x, i) => caixa(tampa, .16, .05, .9 + i * .74, fosco, l * x, T + .02, 0, null, .02)); }); laje(tampa, xis(LARG - .24, PROF - .24, .42), .2, preto, 0, T + .02, 0, null, .08, 4);
  laje(tampa, comFuros(circulo(1.96), circulo(1.56)), .16, liso("#101114", .2), 0, T + .2, 0, null, .06, 4); por(tampa, new SphereGeometry(1.58, 48, 18, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .2, 1), liso("#58b524", .1), 0, T + .22, 0); [Math.PI / 4, -Math.PI / 4].forEach((r) => { const b = caixa(tampa, 2.5, .03, .3, liso("#b9f08a", .2), 0, T + .515, 0, null, .012); b.rotation.y = r; }); laje(tampa, comFuros(circulo(1.6), circulo(1.5)), .03, luz(VERDE, .5), 0, T + .3, 0, null, .008);
  // Botões da frente, com o anel de luz
  const bx = 4.05, by = .92; frontal(tampa, comFuros(circulo(.66), circulo(.52)), .05, luz(VERDE, 1.3), bx, by, f + .005, null, .015); botao(tampa, .5, .1, grafite, bx, by, f, null, .04); botao(tampa, .3, .09, grafite, 2.55, by + .08, f, null, .04); letreiro(tampa, "POWER", .15, "#8d9098", bx, by - .84, f + .004, { de: "frente", espaco: 3 }); letreiro(tampa, "EJECT", .15, "#8d9098", 2.55, by - .84, f + .004, { de: "frente", espaco: 3 });
  // Frisos dos lados e respiro
  [-1, 1].forEach((l) => { repetir(tampa, gCaixa(.05, .07, PROF - 1.6, .02), fosco, [.14, .34, .54, .74, .94, 1.14].map((y) => [l * (LARG / 2 + .008), y, 0])); respiro(base, 18, 4, .28, l * (LARG / 2 + .004), 1, -.4, { de: "lado", r: .08 }); }); respiro(tampa, 14, 4, .3, 3.3, .75, -f - .004, { r: .1 });

  return { saida: [.2, .62, -PROF / 2], porta: [-4.75, 1.3, PROF / 2 + .05], piso: [LARG, PROF], largo: 15.8, alto: 7.6, abre: 11.8, centro: 1.7, sobe: 2.4, escala: .88 };
}

export default {
  comodo,
  montar,
  cena: "anel",
  sobre: "Lançado em 2001, foi o primeiro console da Microsoft e um dos primeiros com disco rígido de fábrica. Por dentro, parece um computador. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2001"], ["Processador", "Intel Pentium III adaptado, 733 MHz"], ["Memória", "64 MB"], ["Jogo", "DVD de até 8,5 GB"], ["Vendidos", "Cerca de 24 milhões"]],
  dentro: [
    "De cima para baixo: a tampa com o X, a gaveta do disco, o leitor de DVD ao lado do disco rígido, os dissipadores com a ventoinha, a placa ao lado da fonte e a base.",
    "O disco rígido de 8 GB guarda os jogos salvos, então ele não precisa de cartão de memória. Pesa quase quatro quilos.",
  ],
  defeitos: [
    { titulo: "Perde a hora e a placa é corroída", nome: "Capacitor do relógio", falha: "Vazando", peca: "capacitor", tela: "aviso", aviso: ["AJUSTE O", "RELÓGIO"],
      texto: "Uma pecinha guarda a hora quando ele está desligado. Com os anos ela vaza um líquido que corrói as trilhas da placa. É o defeito mais grave, porque avança com o console guardado.",
      conserto: "Leve para retirar o capacitor antes que estrague a placa. Na maioria dos modelos ele funciona sem a peça: só esquece a hora fora da tomada." },
    { titulo: "A gaveta não abre", nome: "Correia da gaveta", falha: "Gasta", peca: "correia", tela: "aviso", aviso: ["COLOQUE", "UM DISCO"],
      texto: "Uma correia de borracha puxa a gaveta. Ela resseca e escorrega: o motor faz barulho e a gaveta não sai, ou abre só um pouco.",
      conserto: "A correia nova é barata e a troca é simples. Dá para abrir a gaveta com um clipe, pelo furinho de emergência." },
    { titulo: "O disco não é lido", nome: "Lente do leitor", falha: "Suja ou cansada", peca: "lente", tela: "aviso", aviso: ["DISCO SUJO", "OU RISCADO"],
      texto: "O laser perde força e o console avisa que o disco está sujo ou estragado, mesmo com discos bons. Alguns modelos de leitor falham mais que outros.",
      conserto: "Limpe a lente com cotonete e álcool isopropílico. Se não bastar, troque o leitor por outro da mesma marca." },
    { titulo: "Aparece um pedido de assistência", nome: "Disco rígido", falha: "Falhando", peca: "hd", tela: "aviso", aviso: ["PROCURE A", "ASSISTÊNCIA"],
      texto: "Sem o disco rígido o console não liga até o fim. Quando ele falha ou o cabo chato solta, a tela mostra um aviso com um número de erro.",
      conserto: "Encaixe de novo o cabo chato. O disco é travado com uma senha para cada console: trocar exige um técnico que saiba copiar essa senha." },
    { titulo: "O cabo de força esquenta", nome: "Fonte e cabo de força", falha: "Risco de incêndio", peca: "fonte", tela: "apagado",
      texto: "Em 2005 a Microsoft trocou de graça mais de 14 milhões de cabos de força dos primeiros modelos, porque alguns aqueciam e queimavam.",
      conserto: "Se o cabo estiver escuro, mole ou quente, não use. Compre um novo, com proteção, e tire da tomada quando não estiver jogando." },
    { titulo: "Trava depois de um tempo", nome: "Ventoinha", falha: "Poeira ou desgaste", peca: "ventoinha", tela: "parado",
      texto: "Com poeira a ventoinha não vence o calor do processador e do chip de vídeo. O jogo congela, e o anel do botão pisca em laranja e vermelho.",
      conserto: "Limpe por dentro e troque a pasta que fica entre os chips e os dissipadores. A ventoinha é de um tamanho comum e fácil de achar." },
  ],
};
