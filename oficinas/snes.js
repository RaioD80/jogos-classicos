// Super Nintendo simplificado, por dentro e por fora.
import { Group, CylinderGeometry, ExtrudeGeometry, Shape, trilhas, escrito, textura } from "../modelo3d.js";

const LARG = 9.4, PROF = 7.8;

function montar({ camada, por, caixa, mat, chip, capacitor }) {
  const claro = () => mat("#aaa4b3"), medio = () => mat("#8b8399"), escuro = () => mat("#5b5468");
  const metal = () => mat("#b4bac3", { metalness: .55, roughness: .4 });
  // Aqui y é a base da peça.
  const bloco = (pai, w, h, d, m, x, y, z, peca) => caixa(pai, w, h, d, m, x, y + h / 2, z, peca);

  // Base: bandeja aberta, com as entradas dos controles na frente
  const base = camada(0, -2.6);
  bloco(base, LARG, .14, PROF, medio(), 0, 0, 0);
  bloco(base, LARG, 1, .16, medio(), 0, .14, -PROF / 2 + .08);
  [-1, 1].forEach((l) => bloco(base, .16, 1, PROF - .32, medio(), l * (LARG / 2 - .08), .14, 0));
  bloco(base, LARG, 1, .16, medio(), 0, .14, PROF / 2 - .08);
  [-1.9, 1.3].forEach((x) => { bloco(base, 1.9, .62, .08, escuro(), x, .3, PROF / 2 + .02); for (let i = 0; i < 7; i++) bloco(base, .1, .1, .1, mat("#d9b44a", { metalness: .8, roughness: .3 }), x + (i - 3) * .22, .56, PROF / 2 + .03); });
  [[-4, -3.2], [4, -3.2], [-4, 3.2], [4, 3.2]].forEach(([x, z]) => por(base, new CylinderGeometry(.18, .22, .6, 16), escuro(), x, .44, z));

  // Placa
  const placa = camada(.62, -.5);
  caixa(placa, 8.4, .08, 6.6, mat("#ffffff", { map: trilhas(), roughness: .5 }), 0, 0, 0);
  chip(placa, "CPU", 1.4, -2.6, .9, null, 1.2);
  chip(placa, "PPU 1", 1.3, -.7, .9, "ppu", 1.1);
  chip(placa, "PPU 2", 1.3, 1, .9, "ppu", 1.1);
  chip(placa, "RAM", 1.3, -2.6, 2.5, null, .6);
  chip(placa, "RAM", 1, .2, 2.5, null, .5);
  // Módulo de som: plaquinha blindada encaixada na placa
  bloco(placa, 1.9, .5, 2.4, metal(), 2.95, .05, 1.6, "som");
  bloco(placa, 1.5, .02, .7, mat("#ffffff", { map: escrito("SOM", "#e8ecef", "#26272b", 512, 240) }), 2.95, .55, 1.6, "som");
  // Encaixe do cartucho
  bloco(placa, 5.2, .75, .7, mat("#3b3d45"), 0, .04, -1.2, "encaixe");
  bloco(placa, 4.9, .02, .26, mat("#0b0b0d"), 0, .79, -1.2, "encaixe");
  for (let i = 0; i < 24; i++) bloco(placa, .09, .03, .2, mat("#d9b44a", { metalness: .8, roughness: .3 }), (i - 11.5) * .2, .8, -1.2, "encaixe");
  // Entrada de energia: fusível, regulador e capacitores
  bloco(placa, .6, .5, .7, mat("#1a1b1e"), -3.7, .04, -2.9);
  bloco(placa, .7, .22, .26, mat("#7d6f4e"), -2.6, .06, -2.75, "fusivel");
  [-.42, .42].forEach((x) => bloco(placa, .14, .26, .3, mat("#6d7280", { metalness: .5, roughness: .4 }), -2.6 + x, .05, -2.75, "fusivel"));
  bloco(placa, .6, .4, .22, mat("#1a1b1e"), -1.4, .1, -2.8); bloco(placa, .6, .8, .06, metal(), -1.4, .1, -2.94);
  [[-.4, -2.7, .24, .7], [.4, -2.7, .2, .55], [1.1, -2.7, .17, .45]].forEach((c) => capacitor(placa, ...c));
  bloco(placa, 1.3, .55, .5, metal(), 2.6, .04, -2.95);

  // Blindagem, com janela para o cartucho
  const blind = camada(.8, 1.3);
  bloco(blind, 8, .06, 3.9, metal(), 0, .8, 1.25); bloco(blind, 8, .06, 1.5, metal(), 0, .8, -2.45);
  [-1, 1].forEach((l) => bloco(blind, 1.2, .06, 1.02, metal(), l * 3.4, .8, -1.2));
  bloco(blind, 8, .5, .05, metal(), 0, .33, 3.2); bloco(blind, 8, .5, .05, metal(), 0, .33, -3.2);
  [-1, 1].forEach((l) => bloco(blind, .05, .5, 6.4, metal(), l * 4, .33, 0));
  for (let i = 0; i < 9; i++) [0.4, 2.4].forEach((z) => por(blind, new CylinderGeometry(.09, .09, .02, 14), mat("#5b616b"), -3.2 + i * .8, .87, z));

  // Tampa
  const tampa = camada(1.14, 4), plastico = "tampa";
  const perfil = new Shape();
  [[3.9, 0], [3.9, .3], [3.3, .85], [-3.9, 1.05], [-3.9, 0]].forEach(([z, y], i) => (i ? perfil.lineTo(z, y) : perfil.moveTo(z, y)));
  const corpo = new ExtrudeGeometry(perfil, { depth: LARG, bevelEnabled: false });
  corpo.rotateY(-Math.PI / 2); corpo.translate(LARG / 2, 0, 0);
  por(tampa, corpo, claro(), 0, 0, 0, plastico);
  bloco(tampa, 5.8, .42, 4.1, claro(), 0, .95, -1.7, plastico);
  [-3.1, 3.1].forEach((x) => bloco(tampa, .06, .06, 7.1, medio(), x, .97, -.3));
  bloco(tampa, 5.1, .05, 1, mat("#17151d"), 0, 1.36, -1.2);
  const inc = Math.atan2(.2, 7.2);
  [[-1.55, "liga"], [1.55, "reset"]].forEach(([x, nome]) => {
    const g = new Group(); g.position.set(x, .9, 1.35); g.rotation.x = inc; tampa.add(g);
    bloco(g, 2.1, .06, 1.2, medio(), 0, 0, 0); bloco(g, 1.75, .26, .75, mat("#6b46b0", { roughness: .5 }), 0, .05, 0);
    bloco(g, 1, .02, .24, mat("#ffffff", { map: escrito(nome, "#cdc6d4", "#5b5468", 512, 124) }), 0, .05, .95);
  });
  bloco(tampa, 1.5, .16, .6, medio(), 0, .96, .75);

  // Cartucho, com o ovo na etiqueta
  const cart = camada(2.55, 6);
  bloco(cart, 4.9, 2.5, .8, medio(), 0, 0, -1.2); [-2.1, 2.1].forEach((x) => bloco(cart, .7, 2.2, 1, claro(), x, 0, -1.2));
  bloco(cart, 3.2, 1.7, .02, mat("#ffffff", { map: textura(640, 340, etiqueta) }), 0, .45, -.79);

  return { largo: 13, alto: 7.4, abre: 9.4, centro: 1.6, sobe: 1.5 };
}

function etiqueta(g, w, h) {
  g.fillStyle = "#58b9f2"; g.fillRect(0, 0, w, h);
  const bola = (x, y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
  bola(90, h, 190, 130, "#36a24c"); bola(560, h, 210, 100, "#2b8f43"); g.fillStyle = "#3fb54a"; g.fillRect(0, h - 50, w, 50);
  bola(w / 2, h * .53, 84, 116, "#1a1838"); bola(w / 2, h * .53, 76, 108, "#fffdf0");
  [[-30, -40, 22], [34, -6, 24], [-24, 44, 22], [24, 66, 16], [14, -76, 13]].forEach(([x, y, r]) => bola(w / 2 + x, h * .53 + y, r, r, "#d8402f"));
}

export default {
  montar,
  cena: "ovo",
  sobre: "Lançado no Japão em 1990, chegou ao Brasil em 1993. Role a página para desmontar o console e arraste para girar.",
  dentro: [
    "De cima para baixo: o cartucho, a tampa com as chaves roxas, a blindagem de metal contra interferência, a placa e a base.",
    "A CPU comanda o jogo e as duas PPU montam a imagem. O módulo de som foi feito pela Sony, anos antes do PlayStation. A memória principal tem 128 KB, cerca de mil vezes a do Atari 2600.",
  ],
  defeitos: [
    { titulo: "Aparecem blocos no lugar do jogo", peca: "encaixe", tela: "blocos",
      texto: "É o defeito mais comum. Os contatos do encaixe ou do cartucho estão sujos ou oxidados, e o console lê dados errados.",
      conserto: "Limpe os contatos dos dois com álcool isopropílico e espere secar. Se não resolver, o encaixe do Super Nintendo sai da placa sem solda e pode ser trocado." },
    { titulo: "O console não liga", peca: "fusivel", tela: "apagado",
      texto: "Uma fonte errada costuma queimar o fusível. Ele se sacrifica para proteger os chips.",
      conserto: "Confira se a fonte é a certa antes de tudo. Depois troque o fusível por um do mesmo valor." },
    { titulo: "Faltam pedaços da imagem", peca: "ppu", tela: "riscado",
      texto: "As duas PPU desenham cenário e personagens. Se uma falha, aparecem riscos e partes do jogo somem.",
      conserto: "Limpe o encaixe primeiro, porque o sintoma é parecido. Se for a PPU, só trocando o chip por um de outra placa." },
    { titulo: "O jogo fica sem som", peca: "som", tela: "mudo",
      texto: "O módulo de som tem processador e memória próprios. Com defeito, o jogo fica mudo ou trava ao abrir.",
      conserto: "Teste outro cabo de vídeo. Nos primeiros modelos o módulo é encaixado, então vale tirar, limpar os contatos e encaixar de novo." },
    { titulo: "Uma faixa escura passa pela imagem", peca: "capacitores", tela: "tremendo",
      texto: "Com os anos, os capacitores secam e deixam de alisar a energia. A sujeira elétrica vai parar na imagem.",
      conserto: "Troque os capacitores por novos, com os mesmos valores." },
    { titulo: "O plástico ficou amarelo", peca: "tampa", tela: null, tinta: "#a8925c",
      texto: "O plástico cinza amarela com o tempo, a luz e o calor. É só aparência: o console funciona igual.",
      conserto: "Água oxigenada em creme e luz ultravioleta clareiam a peça desmontada, mas ela pode amarelar de novo." },
  ],
};
