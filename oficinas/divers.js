// Divers 2000 CX-1: uma TV de 14 polegadas com um Dreamcast dentro, vendida só no Japão.
import { SphereGeometry, CylinderGeometry, TorusGeometry } from "../lib/three.js";
import { Shape, redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { dreamcast } from "../controles-novos.js";
import original from "./dreamcast.js";

const LARG = 8.6, PROF = 7.2, F = PROF / 2, A = 4.7, H = 4.15, Y0 = 4.75, ZF = 2.9; // A e H: metade da largura e da altura da TV. Y0: altura do meio dela
const raio = (v, n = 3) => 1 / (Math.abs(Math.cos(v)) ** n + Math.abs(Math.sin(v)) ** n) ** (1 / n); // círculo com jeito de quadrado
const contorno = (f = 0) => { const s = new Shape(); for (let i = 0; i < 80; i++) { const v = i / 80 * Math.PI * 2, r = raio(v); s[i ? "lineTo" : "moveTo"](Math.cos(v) * r * (A - f), Math.sin(v) * r * (H - f)); } s.closePath(); return s; };

function montar(kit, _, telaPropria) {
  const { camada, por, repetir, caixa, tubo, laje, cabo, letreiro, bandeja, disco, leitorOtico, placa, plastico, liso, metal, luz, translucido, gCaixa, gTubo, frontal, botao, ventoinha, nucleo, visor } = modernas(kit);
  const branco = plastico("#ece9e2", .36), cinza = plastico("#b9bcc4", .42), escuro = plastico("#222329", .5), vao = liso("#050506", .95), azul = translucido("#2f7fd6", .58, .16), TINTA = "#4f5a78";

  // Base branca, com as entradas dos controles
  const base = camada(0, -2.6, { nome: "Base" }); bandeja(base, LARG, PROF, 1.9, 1.5, branco); [[-3, -2.4], [3, -2.4], [-3, 2.4], [3, 2.4]].forEach(([x, z]) => tubo(base, .5, .16, escuro, x, -.02, z));
  ["A", "B", "C", "D"].forEach((n, i) => { const x = (i - 1.5) * 1.16; frontal(base, comFuros(circulo(.4, x, -.72), circulo(.31, x, -.72)), .08, cinza, 0, 0, F - .01, null, .03); frontal(base, circulo(.33, x, -.72), .03, vao, 0, 0, F, null, .005); frontal(base, redondo(.4, .2, .08, x, -.7), .05, escuro, 0, 0, F + .01, null, .02); letreiro(base, n, .13, TINTA, x, 1.18, F + .012, { de: "frente", peso: 800 }); });

  const nivel = camada(.34, -.9, { nome: "Placa-mãe" }), p = placa(nivel, 7.2, 5.8, 0, 0, { semente: 98, verde: "#1c5b40", claro: "#2c7b57" }); nucleo(nivel, p, "SH-4", "200 MHz", 1.2, -1, -.4, null, { tampa: true }); nucleo(nivel, p, "POWERVR2", "IMAGEM", 1.4, .8, -.4, null, { tampa: true }); p.chip("AICA", "SOM", 1, 1, 2.4, .9, null, 4); [[-.4, 1.1], [.6, 1.1]].forEach(([x, z]) => p.chip("RAM", "", .8, .5, x, z)); p.chip("BIOS", "2 MB", 1.1, .5, -1.9, 1.1); ventoinha(nivel, .74, .56, -2.6, .07, -1.7, { peca: "ventoinha", pas: 9, quadro: true, cor: "#1d1d21", corPas: "#2c2c31" }); p.usar(-2.6, -1.7, 1.7, 1.7);
  const G = "bateria"; tubo(nivel, .4, .14, metal("#d6dade", .18), 2.5, .1, -1.9, G, .4, .03); caixa(nivel, .2, .04, 1, metal("#e2c46a", .3), 2.5, .24, -1.9, G, .01); p.usar(2.5, -1.9, 1, 1); p.espalhar(40);

  // Placa da TV: a fonte e o transformador que acende o tubo
  const tv = camada(1.05, .7, { nome: "Placa da TV" }), q = placa(tv, 6.4, 5, 0, -.4, { semente: 14, verde: "#a07a42", claro: "#b48f55" }), T = "alta", Q = "fonte"; tubo(tv, .55, 1.1, escuro, 2.1, .07, -1.6, T, .5, .1); caixa(tv, 1, .7, .9, escuro, 2.1, .07, -1.6, T, .08); cabo(tv, [[2.1, 1.1, -1.6], [2.4, 1.7, -1.7], [2.2, 2.2, -1.3], [1.5, 2.3, -.8]], .09, liso("#b5322a", .4)); q.usar(2.1, -1.6, 1.3, 1.3);
  q.transformador(-1.9, -1.6, 1.1, Q); q.capacitor(-2.4, .1, .4, .66, Q); q.capacitor(-1.3, .2, .2, .46, Q); caixa(tv, .1, .66, 1.3, metal("#aeb3ba", .3), -.7, .07, -1.5, Q, .01); [[.9, .9], [1.7, .9], [2.5, .2], [.2, .1]].forEach(([x, z]) => q.capacitor(x, z, .16, .4)); q.chip("TV", "COR", 1.3, .5, -1.6, 1.3); q.espalhar(26);

  // Tubo de imagem: o vidro da frente, o funil, o pescoço e a bobina de cobre em volta dele
  const tuboTv = camada(1.6, 2.4, { nome: "Tubo de imagem" }), Y = Y0 - 1.6 + .35, vidro = liso("#3a3f4a", .12); const fr = frontal(tuboTv, redondo(7, 5.4, .7, 0, -Y), .7, vidro, 0, 0, ZF - 1.1, null, .16, 4); fr.castShadow = true; const fu = por(tuboTv, new CylinderGeometry(.62, 3.4, 2.6, 4, 1).rotateY(Math.PI / 4).rotateX(-Math.PI / 2).scale(1.36, 1.06, 1), plastico("#4a4d57", .4), 0, Y, ZF - 2.3); fu.castShadow = true;
  const pe = tubo(tuboTv, .4, 1.6, vidro, 0, Y, ZF - 5, null, .4, .1); pe.rotation.x = Math.PI / 2; [[1.15, .3, 3.3], [.98, .28, 3.66], [.8, .24, 3.96]].forEach(([r, g, z]) => por(tuboTv, new TorusGeometry(r, g, 12, 36), metal("#c47a3e", .32), 0, Y, ZF - z)); caixa(tuboTv, 1.3, 1.3, .12, plastico("#a07a42", .6), 0, Y - .65, ZF - 5.1, null, .03);
  visor(tuboTv, 6.6, 5, telaPropria(), 0, Y, ZF - .22, "tela").rotation.x = 0;

  // Leitor do disco, no alto
  const leitor = camada(7.5, 4.6, { nome: "Leitor de GD-ROM" }); laje(leitor, comFuros(circulo(2.36, 0, -1), redondo(2.3, 1.5, .15, .82, -1)), .2, escuro, 0, 0, 0, null, .04); caixa(leitor, 2.4, .04, 1.6, plastico("#2b2c31", .6), .82, 0, -1, null, .01); tubo(leitor, .42, .26, metal("#c9cdd3", .2), -1, .1, -1); tubo(leitor, .26, .12, escuro, -1, .34, -1); leitorOtico(leitor, .85, .04, -1, 2.1, null, "lente");
  const gd = camada(7.94, 5.6, { nome: "GD-ROM" }); disco(gd, 2.1, rotuloDisco("taxi", 4.2, "CRAZY TAXI", "DREAMCAST", "#b5641ae8", "#fff6d8"), 0, 0, -1);

  // Carcaça azul transparente, com os espinhos atrás
  const casca = camada(0, 8.6, { nome: "Carcaça" }), geo = new SphereGeometry(1, 72, 30, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-Math.PI / 2), g = geo.attributes.position; for (let i = 0; i < g.count; i++) { const x = g.getX(i), y = g.getY(i), r = raio(Math.atan2(y, x)); g.setXYZ(i, x * r * A * .985, y * r * H * .985, g.getZ(i) * 5.6); } geo.computeVertexNormals(); por(casca, geo, azul, 0, Y0, ZF - .5);
  [[0, 2.9, .2, 1.5], [-2.2, 1.9, -.5, 1.25], [2.2, 1.9, .5, 1.25], [-2.5, -.6, -.6, 1.1], [2.5, -.6, .6, 1.1], [0, .2, 0, 1.5]].forEach(([x, y, gy, r]) => { const e = por(casca, new CylinderGeometry(.06, r, 3, 32, 1).translate(0, 1.5, 0), azul, x, Y0 + y, -.9 - (Math.abs(x) + Math.abs(y) < 1 ? 1 : 0)); e.rotation.set(-1.75, 0, -gy * .7); });
  laje(casca, comFuros(circulo(2.66, 0, -1), circulo(2.42, 0, -1)), 2.1, branco, 0, 6.3, 0, null, .07, 3); laje(casca, comFuros(redondo(LARG, PROF, 1.9), redondo(6.4, 4.6, 1.2, 0, -.2)), .2, branco, 0, 1.46, 0, null, .06, 3);
  const porta = camada(8.24, 10, { nome: "Tampa do disco" }); tubo(porta, 2.38, .3, branco, 0, 0, -1, null, 2.34, .1); letreiro(porta, "Dreamcast", .4, "#5f6a9c", 0, .305, -1, { peso: 700 });

  // Frente branca com os alto-falantes e os botões
  const frente = camada(0, 3.4, { frente: 4.4, nome: "Frente" }), em = (f, e, m, z, q2, w) => { const c = frontal(frente, f, e, m, 0, Y0, z, null, q2, w); return c; }; em(comFuros(contorno(), redondo(6.7, 5.1, .5, 0, -.35)), .9, branco, ZF - .55, .3, 6); em(comFuros(redondo(7, 5.4, .6, 0, -.35), redondo(6.5, 4.9, .4, 0, -.35)), .24, escuro, ZF - .1, .06, 3);
  [-1, 1].forEach((l) => repetir(frente, gTubo(.07, .03), vao, Array.from({ length: 21 }, (_, i) => [l * (1.95 + (i % 7) * .2), Y0 - 2.68 - Math.floor(i / 7) * .2, ZF + .34, 0, Math.PI / 2]))); letreiro(frente, "DIVERS 2000", .28, TINTA, 0, Y0 - 2.7, ZF + .36, { de: "frente", peso: 800, espaco: 2 }); [-.5, 0, .5].forEach((x) => botao(frente, .13, .08, cinza, x, Y0 - 3.06, ZF + .33)); botao(frente, .07, .05, luz("#ff8a2e", 1.6), .95, Y0 - 3.06, ZF + .35);
  frente.traverse((m) => { if (m.isMesh) m.userData.peca = "frente"; });
  // Câmera que vinha junto, presa no alto
  const cam = camada(8.84, 9, { frente: 1.4, nome: "Câmera" }); caixa(cam, .9, .3, .7, branco, 0, 0, 2.75, "camera", .1); const olho = por(cam, new SphereGeometry(.62, 28, 20), branco, 0, .72, 2.8, "camera"); olho.castShadow = true; botao(cam, .3, .12, escuro, 0, .72, 3.32, "camera"); botao(cam, .16, .05, liso("#2a3f7a", .06), 0, .72, 3.43, "camera");

  return { semTv: true, cascaFechada: true, saida: [0, .6, -F], porta: [-1.74, .72, F], piso: [LARG, PROF], largo: 13, alto: 12.4, abre: 11, centro: 4.6, sobe: 3.4 };
}

const [, , lente, bateria, ventoinha] = original.defeitos;

export default {
  ...original,
  montar,
  controle: (k, g) => dreamcast(k, g, { cor: "#dfe6f2", detalhe: "#4f8fd8" }),
  legenda: "Na tela fica assim",
  sobre: "Uma TV de 14 polegadas com um Dreamcast dentro. Só saiu no Japão, em uma edição pequena, por umas quatro vezes o preço do console comum. Vinha com câmera, teclado e controle remoto.",
  ficha: [["Lançamento", "2000"], ...original.ficha.slice(1, 4), ["Mudou", "TV e console em uma peça só, em plástico azul transparente"]],
  dentro: ["De cima para baixo: a tampa do disco, a câmera, a carcaça, o disco, o leitor, a frente, o tubo de imagem, a placa da TV, a placa do console e a base.", "O tubo é uma garrafa de vidro sem ar dentro. A bobina de cobre guia o raio que desenha a imagem, linha por linha, no vidro da frente."],
  defeitos: [
    { titulo: "Aparecem manchas de cor nos cantos", nome: "Tubo de imagem", falha: "Magnetizado", peca: "tela", tira: "frente", tela: "manchado", texto: "Uma caixa de som perto da tela magnetiza o tubo, e as cores saem do lugar. O jogo continua normal, só a imagem fica manchada.", conserto: "Afaste as caixas de som, desligue por meia hora e ligue de novo. Se a mancha ficar, um técnico desmagnetiza o tubo em um minuto." },
    { titulo: "A imagem encolhe e apaga", nome: "Transformador do tubo", falha: "Fraco ou queimado", peca: "alta", tela: "tremendo", texto: "Esta peça gera milhares de volts para acender o tubo. Quando enfraquece, a imagem treme, encolhe e depois some.", conserto: "Nunca abra por conta própria: o tubo guarda um choque perigoso mesmo fora da tomada. É trabalho para técnico de TV antiga." },
    lente,
    { titulo: "Não pode ligar direto na tomada", nome: "Fonte", falha: "Feita para 100 volts", peca: "fonte", tela: "apagado", texto: "Ela só foi vendida no Japão, onde a tomada é de 100 volts. Em 110 ela esquenta mais, e em 220 queima na hora.", conserto: "Use sempre um transformador de 100 volts. Peça de reposição para esta TV quase não existe." },
    ventoinha,
    bateria,
  ],
};
