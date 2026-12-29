// Atari 2600 simplificado, por dentro e por fora.
import { Group, CylinderGeometry, ExtrudeGeometry, Shape, madeira, trilhas, escrito } from "../modelo3d.js";

const LARG = 8.6, PROF = 5.8;

function montar({ camada, por, caixa, mat, chip, capacitor }) {
  // Base: bandeja aberta
  const base = camada(0, -2.3), preto = () => mat("#26272b");
  caixa(base, LARG, .14, PROF, preto(), 0, .07, 0);
  [[0, PROF / 2 - .08, LARG, .16], [0, -PROF / 2 + .08, LARG, .16], [-LARG / 2 + .08, 0, .16, PROF - .32], [LARG / 2 - .08, 0, .16, PROF - .32]]
    .forEach(([x, z, w, d]) => caixa(base, w, .5, d, preto(), x, .39, z));
  [[-3.7, -2.3], [3.7, -2.3], [-3.7, 2.3], [3.7, 2.3]].forEach(([x, z]) => por(base, new CylinderGeometry(.16, .2, .42, 16), mat("#3a3b41"), x, .33, z));

  // Placa
  const placa = camada(.66, -.4);
  caixa(placa, 7.4, .08, 4.3, mat("#ffffff", { map: trilhas(), roughness: .5 }), 0, 0, -.3);
  chip(placa, "TIA", 1.9, -1.9, .1, "tia");
  chip(placa, "6507", 1.4, .15, .1);
  chip(placa, "RIOT", 1.9, 2.2, .1, "riot");
  // Encaixe do cartucho
  caixa(placa, 3, .5, .5, mat("#3b3d45"), 0, .29, -1.3, "encaixe");
  caixa(placa, 2.7, .02, .2, mat("#0b0b0d"), 0, .55, -1.3, "encaixe");
  for (let i = 0; i < 12; i++) caixa(placa, .1, .03, .16, mat("#d9b44a", { metalness: .8, roughness: .3 }), (i - 5.5) * .21, .56, -1.3, "encaixe");
  // Regulador de tensão e capacitores
  caixa(placa, .5, .4, .2, mat("#1a1b1e"), 3.1, .34, -1.5, "regulador");
  caixa(placa, .5, .75, .06, mat("#c9ced6", { metalness: .7, roughness: .3 }), 3.1, .5, -1.63, "regulador");
  [[2.35, -1.6, .2, .6], [2.4, -1.0, .15, .45], [3.1, -.85, .17, .5]].forEach((c) => capacitor(placa, ...c));
  for (let i = 0; i < 9; i++) {
    const m = por(placa, new CylinderGeometry(.05, .05, .3, 10), mat(i % 2 ? "#c9a26a" : "#a9643a"), -2.9 + i * .34, .1, 1.25); m.rotation.x = Math.PI / 2;
  }

  // Blindagem de metal, com janela para o cartucho
  const blind = camada(.78, 1.5), metal = () => mat("#b4bac3", { metalness: .55, roughness: .4 });
  caixa(blind, 6, .06, 1.75, metal(), 0, .46, .1);
  caixa(blind, 6, .06, .3, metal(), 0, .46, -1.8);
  [-1, 1].forEach((l) => caixa(blind, 1.4, .06, .9, metal(), l * 2.3, .46, -1.22));
  caixa(blind, 6, .46, .05, metal(), 0, .23, .97); caixa(blind, 6, .46, .05, metal(), 0, .23, -1.95);
  [-1, 1].forEach((l) => caixa(blind, .05, .46, 2.9, metal(), l * 3, .23, -.5));
  for (let i = 0; i < 7; i++) por(blind, new CylinderGeometry(.09, .09, .02, 14), mat("#5b616b"), -2.4 + i * .8, .5, .5);

  // Tampa: perfil em cunha, com degrau e painel inclinado
  const tampa = camada(.64, 3.6);
  const perfil = new Shape();
  [[2.9, 0], [2.9, .5], [.55, .78], [.35, 1.02], [-1.35, 1.62], [-2.9, 1.62], [-2.9, 0]].forEach(([z, y], i) => (i ? perfil.lineTo(z, y) : perfil.moveTo(z, y)));
  const cunha = new ExtrudeGeometry(perfil, { depth: LARG, bevelEnabled: false });
  cunha.rotateY(-Math.PI / 2); cunha.translate(LARG / 2, 0, 0);
  por(tampa, cunha, preto(), 0, 0, 0);
  // Frisos da parte da frente
  const incl = Math.atan2(.28, 2.35);
  for (let i = 0; i < 30; i++) {
    const m = caixa(tampa, .12, .07, 2.25, mat("#34353b"), (i - 14.5) * .28, .67, 1.72); m.rotation.x = incl;
  }
  // Painel inclinado: filete laranja, encaixe e chaves
  const inclP = Math.atan2(.6, 1.7);
  const painel = new Group(); painel.position.set(0, 1.32, -.5); painel.rotation.x = inclP; tampa.add(painel);
  caixa(painel, 8.2, .03, 1.62, mat("#d9772b"), 0, .01, 0);
  caixa(painel, 8.08, .04, 1.5, mat("#1c1d20"), 0, .015, 0);
  caixa(painel, 3.1, .05, .62, mat("#050506"), 0, .02, -.32);
  const legenda = mat("#ffffff", { map: escrito("game reset", "#1c1d20", "#e8ecef") });
  [-3.4, -2.2, 2.2, 3.4].forEach((x, i) => {
    caixa(painel, .34, .05, .7, mat("#08080a"), x, .025, -.12, "chaves");
    const m = por(painel, new CylinderGeometry(.075, .1, .5, 16), mat("#dfe3e8", { metalness: .75, roughness: .25 }), x, .26, -.12 + (i % 2 ? .08 : -.08), "chaves");
    m.rotation.x = i % 2 ? .35 : -.35;
  });
  caixa(painel, 1.2, .045, .28, legenda, 3.4, .02, .45);
  // Frente de madeira
  const frente = camada(.12, 2.0, 1.1);
  caixa(frente, LARG, .98, .1, mat("#ffffff", { map: madeira(), roughness: .5 }), 0, .5, PROF / 2 + .05);

  // Cartucho
  const cart = camada(1.75, 5.4);
  caixa(cart, 2.7, 2, .55, mat("#1c1c1e"), 0, .75, -1.02);
  caixa(cart, 2.4, 1.3, .02, mat("#ffffff", { map: escrito("River Raid", "#d9772b", "#1c1c1e", 512, 278) }), 0, .95, -.735);

  return { largo: 11.8, alto: 5.6, abre: 7.6, centro: 1.2, sobe: 1.5 };
}

export default {
  montar,
  cena: "rio",
  sobre: "Lançado em 1977, com frente imitando madeira e chaves de metal. Role a página para desmontar o console e arraste para girar.",
  dentro: [
    "De cima para baixo: o cartucho, a tampa com as chaves, a blindagem de metal contra interferência, a placa e a base.",
    "Quase todo o trabalho fica em três chips. O 6507 é o processador. O TIA desenha a imagem e faz o som. O RIOT lê os controles e guarda a memória inteira do console: 128 bytes, menos que uma mensagem de texto.",
  ],
  // peca: nome usado no modelo acima. tela: aparência na TV (tela.js).
  defeitos: [
    { titulo: "Aparecem blocos no lugar do jogo", peca: "encaixe", tela: "blocos",
      texto: "É o defeito mais comum. Os contatos do encaixe ou do cartucho estão sujos ou oxidados, e o console lê dados errados.",
      conserto: "Limpe os contatos dos dois com álcool isopropílico e espere secar." },
    { titulo: "O console não liga", peca: "regulador", tela: "apagado",
      texto: "O regulador transforma a energia da fonte nos 5 volts que os chips usam. Quando queima, nada recebe energia.",
      conserto: "Teste a fonte primeiro. Se ela estiver boa, troque o regulador, um 7805." },
    { titulo: "A imagem treme e chuvisca", peca: "capacitores", tela: "tremendo",
      texto: "Com os anos, os capacitores secam e deixam de alisar a energia. A sujeira elétrica vai parar na imagem.",
      conserto: "Troque os capacitores por novos, com os mesmos valores." },
    { titulo: "O jogo aparece sem cor", peca: "tia", tela: "cores",
      texto: "O chip TIA gera as cores e o som. Se ele falha, as cores somem ou saem trocadas.",
      conserto: "Veja antes se a chave de TV está em colorido e se o ajuste de cor da placa saiu do lugar. Se não for isso, troque o TIA." },
    { titulo: "O jogo não obedece ao controle", peca: "riot", tela: "controle",
      texto: "O chip RIOT lê a alavanca do controle. Com defeito, o jogo roda, mas a direção não chega nele.",
      conserto: "Teste outro controle. Se continuar igual, troque o RIOT." },
    { titulo: "O jogo não começa ao apertar reset", peca: "chaves", tela: "parado",
      texto: "As chaves de metal oxidam por dentro e deixam de fazer contato.",
      conserto: "Aplique limpa-contatos e mexa a chave várias vezes. Se não voltar, troque a chave." },
  ],
};
