// Atari 2600 Jr., de 1986: pequeno, baixo, com o arco-íris na frente.
import { Group, redondo, comFuros, textura, rotulo } from "../pecas.js";
import original from "./atari.js";

const LARG = 7.66, PROF = 4.74, F = PROF / 2, ZC = -1.05;
const placaFina = () => textura(1400, 300, (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, "#d9dce0"); f.addColorStop(.5, "#b4b8be"); f.addColorStop(1, "#c9ccd1"); g.fillStyle = f; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? "#ffffff14" : "#3a3d4212"; g.fillRect(0, (i * 53) % h, w, 1.5); }
  ["#7a3b9c", "#2f6fc4", "#2f9a55", "#f0c22e", "#ee7f2b", "#d8332c"].forEach((c, i) => { g.fillStyle = c; g.fillRect(560, 62 + i * 30, w - 560, 24); });
  g.fillStyle = "#1c1b1f"; g.font = "800 122px Gabarito, sans-serif"; g.textBaseline = "middle"; g.letterSpacing = "6px"; g.fillText("ATARI", 44, 120); g.font = "700 66px Gabarito, sans-serif"; g.letterSpacing = "26px"; g.fillText("2600", 50, 218);
});

function montar({ camada, repetir, caixa, tubo, laje, perfil, letreiro, adesivo, bandeja, blindagem, encaixe, nove, placa, cabo, plastico, liso, metal, estampa, gCaixa }) {
  const preto = plastico("#232226", .46, .2), fosco = plastico("#17161a", .6), vao = liso("#060607", .95), branco = "#e4e1da";
  const base = camada(0, -2.3, { nome: "Base" }); bandeja(base, LARG, PROF, .3, .56, preto);
  const tras = new Group(); tras.position.z = -F; tras.rotation.y = Math.PI; base.add(tras); [-2.7, 2.7].forEach((x) => nove(tras, x, .32, .02)); tubo(tras, .15, .06, fosco, .9, .34, 0).rotation.x = Math.PI / 2; [-1.3, 1.7].forEach((x) => caixa(tras, .5, .2, .04, vao, x, .26, .02, null, .02));

  const nivel = camada(.3, -.7, { nome: "Placa-mãe" }), p = placa(nivel, 7, 4, 0, 0, { semente: 86, verde: "#23633c", claro: "#378353" }); encaixe(nivel, 3.4, 0, ZC, "encaixe", { alto: .56 }); p.usar(0, ZC, 3.8, 1);
  p.chip("TIA", "C010444D", 2.1, .62, -2.1, .35, "tia"); p.chip("6507", "C010745", 1.6, .62, .1, .35); p.chip("RIOT 6532", "C010750", 2.1, .62, 2.3, .35, "riot");
  const B = "botoes"; [-3, -2.3, 2.3, 3].forEach((x, i) => { if (i < 2) { caixa(nivel, .5, .22, .7, metal("#b9bdc2", .3), x, .07, -.95, "liga", .03); caixa(nivel, .16, .28, .18, fosco, x, .29, -1.05, "liga", .03); } else { caixa(nivel, .56, .03, .56, liso("#c9a14a", .4), x, .07, -.95, B, .01); tubo(nivel, .2, .12, plastico("#2a2a30", .8), x, .1, -.95, B, .2, .05); } p.usar(x, -.95, .7, .8); });
  p.regulador(-1.5, -1.75); [[-.75, -1.75, .2, .42], [1.4, -1.75, .17, .36], [.5, 1.35, .15, .34]].forEach((c) => p.capacitor(...c)); caixa(nivel, .66, .26, .24, metal("#dfe2e6", .22), -.5, .07, 1.35, null, .1); p.usar(-.5, 1.35, .8, .4); tubo(nivel, .16, .14, plastico("#e9e2cf", .4), -1.5, .07, 1.35, "tia"); p.usar(-1.5, 1.35, .5, .5);
  caixa(nivel, 1, .36, .9, metal("#c9cdd2", .28), .75, .07, -1.6, "antena", .03); tubo(nivel, .13, .2, metal("#d9b25a", .3), .75, .25, -2.05, "antena").rotation.x = -Math.PI / 2; p.usar(.75, -1.6, 1.1, 1); p.espalhar(46);

  const blind = camada(.4, 1.2, { nome: "Blindagem" }), b = new Group(); b.position.set(.1, 0, .35); blind.add(b); blindagem(b, 6.7, 1.1, .3, [], [[-2.8, -.2, 19, 2]]);

  // Tampa: reta atrás, com frisos, e a placa de metal na frente
  const tampa = camada(.56, 3.6, { nome: "Tampa" }), T = .66; perfil(tampa, [[F, 0], [F, .22], [F - .22, .3], [.75, T - .1], [.62, T], [-F + .12, T], [-F, T - .12], [-F, 0]], LARG, preto, 0, 0, 0, null, .07);
  repetir(tampa, gCaixa(.05, .05, 1.1, .02), fosco, Array.from({ length: 41 }, (_, i) => (i - 20) * .18).filter((x) => Math.abs(x) > 1.86 && Math.abs(x) < 3.7).map((x) => [x, T - .02, -1.7]));
  laje(tampa, comFuros(redondo(3.6, 1.06, .1, 0, ZC), redondo(3.16, .66, .04, 0, ZC)), .07, preto, 0, T - .01, 0, null, .025); caixa(tampa, 3.16, .02, .66, vao, 0, T - .01, ZC, null, .005);
  [[-3, "ON  OFF", "POWER"], [-2.3, "COLOR B·W", "TV"], [2.3, "SELECT", "GAME"], [3, "RESET", "GAME"]].forEach(([x, um, dois], i) => { caixa(tampa, .5, .03, .74, vao, x, T - .01, -.4, null, .02); caixa(tampa, .4, .15, .34, plastico("#3b3b42", .42), x, T, i % 2 ? -.52 : -.28, null, .05); repetir(tampa, gCaixa(.3, .03, .03, .01), fosco, [-.07, 0, .07].map((d) => [x, T + .14, (i % 2 ? -.52 : -.28) + d])); letreiro(tampa, um, .13, branco, x, T, .12); letreiro(tampa, dois, .12, branco, x, T, .28, { peso: 500 }); });
  const chapa = new Group(); chapa.position.set(0, .475, 1.42); chapa.rotation.x = Math.atan2(T - .4, F - .97); tampa.add(chapa); adesivo(chapa, LARG - .5, .03, 1.24, placaFina(), 0, 0, 0);

  const cart = camada(1.1, 5, { nome: "Cartucho" }); caixa(cart, 3, 2.5, .56, plastico("#1d1c1f", .5), 0, 0, ZC, null, .06); repetir(cart, gCaixa(.2, .05, .02, .01), fosco, [-1, 1].flatMap((l) => Array.from({ length: 9 }, (_, i) => [l * 1.34, .3 + i * .12, ZC + .29])));
  adesivo(cart, 2.4, 1.95, .02, rotulo(960, 780, "rio", 2.2, { titulo: "RIVER RAID", fundo: "#1f4fa8", cor: "#ffe25a", faixa: .19 }), 0, .4, ZC + .28); adesivo(cart, 2.4, .02, .4, rotulo(960, 160, null, 0, { titulo: "RIVER RAID", fundo: "#1f4fa8", cor: "#ffe25a", faixa: .94 }), 0, 2.5, ZC);
  return { saida: [-.75, .34, -F], porta: [2.7, .34, -F], piso: [LARG, PROF], largo: 11.4, alto: 5.8, abre: 7.9, centro: 1.3, sobe: 1.4 };
}

const [blocos, regulador, capacitores, tia, riot] = original.defeitos;

export default {
  ...original,
  montar,
  sobre: "Em 1986, já com nove anos de estrada, o Atari voltou pequeno e barato. Tem uma faixa de metal com arco-íris na frente e, por dentro, os mesmos três chips.",
  ficha: [["Lançamento", "1986"], ...original.ficha.slice(1, 4), ["Mudou", "Quase metade do tamanho e botões de plástico no lugar das chaves de metal. Custava 50 dólares"]],
  dentro: ["De cima para baixo: o cartucho, a tampa com a faixa de metal, a blindagem, a placa e a base.", "É o mesmo videogame de 1977, apertado em uma placa pequena. Seleção e reset viraram botões de borracha, que encostam direto na placa."],
  defeitos: [
    blocos,
    { titulo: "O console não liga", nome: "Botão de ligar", falha: "Gasto por dentro", peca: "liga", tela: "apagado", texto: "O botão de ligar é pequeno e de plástico. Com o tempo o contato de dentro fica fraco, e a energia não passa.", conserto: "Aplique limpa-contatos e mexa o botão várias vezes. Se não voltar, a peça é barata e fácil de trocar." },
    { ...regulador, titulo: "Liga e desliga sozinho", tela: "piscando", falha: "Cansado pelo calor", texto: "O regulador transforma os 9 volts da fonte nos 5 volts dos chips e esquenta muito nesse trabalho. Cansado, ele corta a energia no meio do jogo." },
    { ...capacitores }, 
    { ...tia },
    { titulo: "Seleção e reset não respondem", nome: "Botões de borracha", falha: "Sujos ou ressecados", peca: "botoes", tela: "parado", texto: "No lugar das chaves de metal, há duas borrachas que encostam na placa. Elas ressecam, e é preciso apertar com muita força.", conserto: "Limpe a borracha e a placa com álcool isopropílico. Se não bastar, pinte o contato com tinta condutiva." },
  ],
};
