// Atari de seis chaves: o primeiro de todos, de 1977, com a placa dentro de uma caixa grossa de alumínio.
import { Group, redondo, comFuros } from "../pecas.js";
import original, { fundo, tampa, frente, cartucho, chave, medidas } from "./atari.js";

const CHAVES = [[-4.3, "power", "on   off"], [-3.38, "tv type", "color b·w"], [-2.46, "left", "a      b"], [2.46, "right", "a      b"], [3.38, "game", "select"], [4.3, "game", "reset"]];

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, encaixe, placa, cabo, plastico, liso, metal, gCaixa } = kit, aluminio = metal("#a9aeb5", .5);
  fundo(kit, .7);

  // No meio, a placa dos chips. Dos lados, as duas partes da placa das chaves
  const nivel = camada(.36, -.9, { nome: "Placa-mãe" }), p = placa(nivel, 4.7, 5.2, 0, 0, { semente: 1977, verde: "#2f5b33", claro: "#477c46" }); encaixe(nivel, 3.5, 0, -1.3); p.usar(0, -1.3, 3.9, 1.1);
  p.chip("TIA", "C010444", 1.9, .62, -1.1, .25, "tia"); p.chip("6507", "C010745", 1.6, .62, 1.15, .25); p.chip("RIOT 6532", "C010750", 2.2, .62, -.9, 1.35, "riot");
  caixa(nivel, .8, .5, .3, metal("#dfe2e6", .22), 1.5, .07, 1.3, null, .12); p.usar(1.5, 1.3, 1, .5); tubo(nivel, .17, .16, plastico("#e9e2cf", .4), .75, .07, 1.35, "tia"); p.usar(.75, 1.35, .5, .5); p.capacitor(1.7, -2.3, .17, .42, null); p.espalhar(30);
  const lados = camada(.62, .9, { nome: "Placa das chaves" }); [-1, 1].forEach((l) => {
    const X = l * 3.62, q = placa(lados, 2.1, 5.2, X, 0, { semente: 78 + l, verde: "#2f5b33", claro: "#477c46" }); CHAVES.filter(([x]) => x * l > 0).forEach(([x], i) => chave(kit, lados, q, x, i)); caixa(lados, .8, .4, .7, plastico("#1b1b20", .5), X + .42, .07, -2.2, null, .04); q.usar(X, -2.2, 1.7, .9);
    if (l > 0) { q.usar(2.84, 1.7, .5, .9); q.regulador(X - .5, -2.35); q.capacitor(X + .5, .45, .27, .56); q.capacitor(X + .6, 1.2, .19, .5); } q.espalhar(16);
  });
  // O cabo de fita que liga as duas placas
  [-.18, -.09, 0, .09, .18].forEach((d, i) => cabo(lados, [[2.75, .12, 1.7 + d], [2.3, .34, 1.7 + d], [1.8, .1, 1.7 + d], [1.6, -.2, 1.7 + d]], .042, plastico(["#c9c4b8", "#b8b3a7"][i % 2], .5), "fita")); caixa(lados, .24, .2, .7, plastico("#e9e2cf", .45), 2.84, .07, 1.7, "fita", .03);

  // A caixa de alumínio: grossa, com aletas, por cima dos chips
  const blind = camada(.7, 2.1, { nome: "Blindagem grossa" }), b = new Group(); b.position.set(0, 0, 0); blind.add(b);
  laje(b, comFuros(redondo(4.6, 5.1, .3), redondo(3.8, 1.1, .1, 0, -1.3)), .34, aluminio, 0, 0, 0, null, .08, 3); repetir(b, gCaixa(4.1, .07, .1, .03), aluminio, Array.from({ length: 8 }, (_, i) => [0, .33, -.35 + i * .33])); repetir(b, gCaixa(.26, .1, .26, .05), metal("#d9dde2", .25), [[-2, -2.25], [2, -2.25], [-2, 2.3], [2, 2.3]].map(([x, z]) => [x, .3, z]));

  tampa(kit, { chaves: CHAVES }); frente(kit); cartucho(kit);
  return { ...medidas, abre: 9.4 };
}

const [blocos, regulador, capacitores, tia, riot, chaves] = original.defeitos;

export default {
  ...original,
  montar,
  sobre: "É o primeiro de todos, de 1977. Tem seis chaves na frente em vez de quatro, plástico grosso e uma caixa de alumínio por dentro. Os colecionadores o chamam de Heavy Sixer, algo como “o pesado de seis”.",
  ficha: [["Lançamento", "1977"], ...original.ficha.slice(1, 4), ["Mudou", "Este veio antes. O modelo de quatro chaves passou a dificuldade para trás e perdeu a caixa de alumínio"]],
  dentro: ["De cima para baixo: o cartucho, a tampa, a caixa de alumínio, as placas das chaves, a placa dos chips e a base.", "A caixa de alumínio existe por causa da lei americana da época: o console não podia atrapalhar o sinal das TVs vizinhas. Ela é tão grossa que o Atari ficou pesado."],
  defeitos: [
    blocos, { ...regulador, texto: "O regulador fica na placa das chaves, longe dos chips. Ele entrega os 5 volts do console. Quando queima, nada recebe energia." }, capacitores,
    { ...tia, texto: "O chip TIA gera as cores e o som. Se ele falha, ou se o ajuste sai do lugar, as cores somem ou saem trocadas." },
    { titulo: "O jogo não obedece ao controle", nome: "Cabo entre as placas", falha: "Mau contato", peca: "fita", tela: "controle", texto: "Os controles e as chaves ficam em uma placa, e os chips ficam em outra. Se o cabo que une as duas falha, o jogo roda e ninguém manda nele.", conserto: "Limpe as pontas do cabo e encaixe de novo. Se um fio partiu, refaça a solda." },
    { ...chaves, texto: "São seis chaves de metal, e todas oxidam por dentro. As mais usadas, liga e reset, são as primeiras a falhar." },
  ],
};
