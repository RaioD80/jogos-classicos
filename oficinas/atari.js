// Atari 2600 (modelo de quatro chaves com frente de madeira), por dentro e por fora.
import { Group, madeira, rotulo } from "../pecas.js";
import comodo from "../comodos/atari.js";

export const LARG = 10, PROF = 6.6;
const CHAVES = [[-4.05, "power", "on   off"], [-2.95, "tv type", "color  b·w"], [2.95, "game", "select"], [4.05, "game", "reset"]];
const tintas = ({ plastico, liso }) => ({ preto: plastico("#28272a", .5, .2), fosco: plastico("#19181b", .6), vao: liso("#060607", .95) });

/** Chave de metal soldada em uma placa. Ela atravessa a tampa. */
export function chave({ caixa, tubo, plastico, metal }, nivel, p, x, i) {
  caixa(nivel, .56, .74, .8, metal("#b9bdc2", .3), x, .07, -1.05, "chaves", .03); caixa(nivel, .4, .1, .6, plastico("#19181b", .6), x, .8, -1.05, "chaves", .02);
  const m = tubo(nivel, .1, 1.35, metal("#e6e9ed", .12), x, .82, -1.05, "chaves", .075, .09); m.rotation.x = i % 2 ? .1 : -.1; p.usar(x, -1.05, .8, 1);
}

// Base. Atrás ficam as entradas dos controles e da fonte
export function fundo(kit, canto = .25) {
  const { camada, tubo, bandeja, nove } = kit, { preto, fosco } = tintas(kit), base = camada(0, -2.5, { nome: "Base" });
  bandeja(base, LARG, PROF, canto, .74, preto);
  const tras = new Group(); tras.position.z = -PROF / 2; tras.rotation.y = Math.PI; base.add(tras);
  [-3.7, 3.7].forEach((x) => nove(tras, x, .42, .03)); tubo(tras, .16, .08, fosco, 1.2, .42, 0).rotation.x = Math.PI / 2;
}

// Tampa: parte da frente com frisos e painel inclinado atrás
export function tampa(kit, { chaves = CHAVES, fio = "#d9702a" } = {}) {
  const { camada, repetir, caixa, perfil, letreiro, plastico, gCaixa } = kit, { preto, fosco, vao } = tintas(kit), branco = "#e9e4d8", tampa = camada(.74, 3.9, { nome: "Tampa" });
  perfil(tampa, [[3.3, 0], [3.3, .36], [.46, .72], [.34, .9], [-1.95, 1.62], [-3.3, 1.62], [-3.3, 0]], LARG, preto, 0, 0, 0, null, .05);
  const frisos = repetir(tampa, gCaixa(.1, .085, 2.62, .03), fosco, Array.from({ length: 45 }, (_, i) => [(i - 22) * .217, 0, 0]));
  frisos.position.set(0, .5, 1.88); frisos.rotation.x = Math.atan2(.36, 2.84);
  const painel = new Group(); painel.position.set(0, 1.26, -.805); painel.rotation.x = Math.atan2(.72, 2.29); tampa.add(painel);
  caixa(painel, 9.5, .03, 2.12, plastico(fio, .4, .03), 0, 0, 0, null, .01); caixa(painel, 9.38, .036, 2, fosco, 0, 0, 0, null, .01);
  caixa(painel, 3.7, .05, .92, preto, 0, .02, -.4, null, .02); caixa(painel, 3.36, .056, .66, vao, 0, .02, -.4, null, .01);
  chaves.forEach(([x, um, dois]) => {
    caixa(painel, .34, .05, .92, vao, x, .02, -.24, null, .01);
    letreiro(painel, um, .2, branco, x, .04, .47); letreiro(painel, dois, .17, branco, x, .04, .72, { peso: 500 });
  });
  letreiro(painel, "VIDEO COMPUTER SYSTEM", .2, branco, 0, .04, .5, { espaco: 7 });
}

// Frente de madeira. Sem ela, o modelo todo preto
export function frente({ camada, caixa, letreiro, plastico, estampa }, madeirada = true) {
  const frente = camada(.12, 2.1, { frente: 1.5, nome: madeirada ? "Frente de madeira" : "Frente preta" }), z = PROF / 2;
  caixa(frente, LARG, .98, .1, plastico("#19181b", .6), 0, 0, z + .05, null, .02);
  caixa(frente, LARG - .12, .86, .04, madeirada ? estampa(madeira(), .36) : plastico("#232226", .34, .12), 0, .06, z + .1, null, .012);
  letreiro(frente, madeirada ? "ATARI" : "ATARI 2600", .34, "#e8e3d6", madeirada ? 4.05 : 3.5, .49, z + .142, { de: "frente", peso: 800, espaco: 7 });
}

export function cartucho(kit) {
  const { camada, repetir, caixa, adesivo, plastico, gCaixa } = kit, { fosco } = tintas(kit), cart = camada(1.5, 5.6, { nome: "Cartucho" });
  caixa(cart, 3, 2.5, .56, plastico("#1d1c1f", .5), 0, 0, -1.4, null, .06);
  repetir(cart, gCaixa(.2, .05, .02, .01), fosco, [-1, 1].flatMap((l) => Array.from({ length: 9 }, (_, i) => [l * 1.34, .3 + i * .12, -1.11])));
  adesivo(cart, 2.4, 1.95, .02, rotulo(960, 780, "rio", 2.2, { titulo: "RIVER RAID", fundo: "#1f4fa8", cor: "#ffe25a", faixa: .19 }), 0, .4, -1.12);
  adesivo(cart, 2.4, .02, .4, rotulo(960, 160, null, 0, { titulo: "RIVER RAID", fundo: "#1f4fa8", cor: "#ffe25a", faixa: .94 }), 0, 2.5, -1.4);
}

export const medidas = { saida: [-1.2, .42, -PROF / 2], porta: [3.7, .42, -PROF / 2], piso: [LARG, PROF], largo: 13.6, alto: 6.8, abre: 8.9, centro: 1.5, sobe: 1.6 };

// opcoes: chaves e fio da tampa, e madeira ou não na frente
export function montar(kit, _, __, { madeirada = true, fio } = {}) {
  const { camada, caixa, tubo, blindagem, encaixe, placa, plastico, metal } = kit, { vao } = tintas(kit); fundo(kit);

  // Placa. As chaves são soldadas nela
  const nivel = camada(.36, -.7, { nome: "Placa-mãe" }), p = placa(nivel, 9.2, 5.6, 0, -.1, { semente: 23, verde: "#2f5b33", claro: "#477c46" });
  encaixe(nivel, 3.5, 0, -1.3); p.usar(0, -1.3, 3.9, 1.1);
  p.chip("TIA", "C010444", 2.3, .66, -2.75, .75, "tia"); p.chip("6507", "C010745", 1.7, .66, -.3, .75); p.chip("RIOT 6532", "C010750", 2.3, .66, 2.2, .75, "riot");
  CHAVES.forEach(([x], i) => chave(kit, nivel, p, x, i));
  p.regulador(3.9, -2.4); [[2.95, -2.35, .27, .7], [2.2, -2.4, .19, .5]].forEach((c) => p.capacitor(...c)); p.capacitor(-3.95, 2, .16, .4, null);
  caixa(nivel, .62, .4, .2, metal("#dfe2e6", .22), -1.6, .07, 1.75, null, .09); p.usar(-1.6, 1.75, .8, .4); // cristal
  tubo(nivel, .17, .16, plastico("#e9e2cf", .4), -.7, .07, 1.8, "tia"); caixa(nivel, .22, .02, .04, vao, -.7, .23, 1.8, "tia"); p.usar(-.7, 1.8, .5, .5); // ajuste de cor
  p.espalhar(52);

  // Blindagem de metal por cima dos três chips
  const blind = camada(.46, 1.45, { nome: "Blindagem" }), b = new Group(); b.position.set(-.25, 0, .75); blind.add(b);
  blindagem(b, 7.7, 1.75, .5, [], [[-3.1, -.45, 21, 2], [-3.1, .35, 21, 1]]);

  tampa(kit, { fio }); frente(kit, madeirada); cartucho(kit);
  return medidas;
}

export default {
  comodo,
  montar,
  cena: "rio",
  sobre: "O Atari saiu em 1977. Este é o modelo de quatro chaves, de 1980, com a frente imitando madeira. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "1977. Este modelo, 1980"], ["Processador", "6507, 1,19 MHz"], ["Memória", "128 bytes"], ["Jogo", "Cartucho, em geral de 4 KB"], ["Vendidos", "Cerca de 30 milhões"]],
  dentro: [
    "De cima para baixo: o cartucho, a tampa com as chaves, a blindagem de metal contra interferência, a placa e a base.",
    "Quase todo o trabalho fica em três chips. O 6507 é o processador. O TIA desenha a imagem e faz o som. O RIOT lê os controles e guarda a memória inteira do console: 128 bytes, menos que uma mensagem de texto.",
  ],
  // nome e falha: letreiro que aponta para a peça. peca: nome usado no modelo acima. tela: aparência na TV (tela.js).
  defeitos: [
    { titulo: "Aparecem blocos no lugar do jogo", nome: "Encaixe do cartucho", falha: "Contatos sujos ou oxidados", peca: "encaixe", tela: "blocos",
      texto: "É o defeito mais comum. Os contatos do encaixe ou do cartucho estão sujos ou oxidados, e o console lê dados errados.",
      conserto: "Limpe os contatos dos dois com álcool isopropílico e espere secar." },
    { titulo: "O console não liga", nome: "Regulador de energia", falha: "Queimou", peca: "regulador", tela: "apagado",
      texto: "O regulador transforma a energia da fonte nos 5 volts que os chips usam. Quando queima, nada recebe energia.",
      conserto: "Teste a fonte primeiro. Se ela estiver boa, troque o regulador, um 7805." },
    { titulo: "A imagem treme e chuvisca", nome: "Capacitores", falha: "Secaram com o tempo", peca: "capacitores", tela: "tremendo",
      texto: "Com os anos, os capacitores secam e deixam de alisar a energia. A sujeira elétrica vai parar na imagem.",
      conserto: "Troque os capacitores por novos, com os mesmos valores." },
    { titulo: "O jogo aparece sem cor", nome: "Chip TIA", falha: "Parou de gerar as cores", peca: "tia", tela: "cores",
      texto: "O chip TIA gera as cores e o som. Se ele falha, as cores somem ou saem trocadas.",
      conserto: "Veja antes se a chave de TV está em colorido e se o ajuste de cor da placa saiu do lugar. Se não for isso, troque o TIA." },
    { titulo: "O jogo não obedece ao controle", nome: "Chip RIOT", falha: "Não lê mais o controle", peca: "riot", tela: "controle",
      texto: "O chip RIOT lê a alavanca do controle. Com defeito, o jogo roda, mas a direção não chega nele.",
      conserto: "Teste outro controle. Se continuar igual, troque o RIOT." },
    { titulo: "O jogo não começa ao apertar reset", nome: "Chaves de metal", falha: "Oxidadas por dentro", peca: "chaves", tela: "parado",
      texto: "As chaves de metal oxidam por dentro e deixam de fazer contato.",
      conserto: "Aplique limpa-contatos e mexa a chave várias vezes. Se não voltar, troque a chave." },
  ],
};
