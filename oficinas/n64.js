// Nintendo 64 simplificado, por dentro e por fora.
import { Group, Shape, textura, redondo } from "../modelo3d.js";
import { pintarCena } from "../tela.js";

function montar({ camada, por, mat, chip, metal, ouro, bloco, tubo, laje, bandeja, placaVerde, encaixe, adesivo, furinhos }) {
  const preto = () => mat("#33323b"), fundo = () => mat("#26252c"), cinza = () => mat("#a5a2ab");
  const deitar = (m) => { m.rotation.x = Math.PI / 2; return m; };

  // Base, com as quatro entradas de controle
  const base = camada(0, -2.7);
  bandeja(base, 10.6, 7.2, 1.5, 1.14, fundo());
  [-3.6, -2.4, 2.4, 3.6].forEach((x) => { deitar(tubo(base, .5, .1, cinza(), x, .55, 3.58)); deitar(tubo(base, .34, .12, mat("#4a4852"), x, .54, 3.6)); });
  bloco(base, .22, .14, .1, mat("#ff4b3e"), 0, .7, 3.58);

  // Placa
  const placa = camada(.52, -.9);
  placaVerde(placa, 8.6, 5.2, 0, .45);
  encaixe(placa, 4.4, 0, -1.1);
  chip(placa, "CPU", 1.4, -2.6, .7, null, 1.3); chip(placa, "RCP", 1.6, -.5, .7, null, 1.4);
  chip(placa, "RAM", 1.5, 1.7, .4, "memoria", .5); chip(placa, "RAM", 1.5, 1.7, 1.2, "memoria", .5);
  chip(placa, "VÍDEO", 1.1, 3.4, .7, null, .6);
  bloco(placa, 2.4, .26, .4, mat("#2a2b31"), 0, .04, 2.2); for (let i = 0; i < 10; i++) bloco(placa, .1, .02, .26, ouro(), (i - 4.5) * .2, .3, 2.2);

  // Dissipador de alumínio que cobre os chips
  const diss = camada(.86, .8);
  bloco(diss, 7.2, .08, 2.4, metal(), 0, .1, .75); for (let i = 0; i < 12; i++) bloco(diss, .08, .14, 1.7, metal(), -3 + i * .55, .18, .7);

  // Cartucho de memória da frente
  const pak = camada(.98, 2.2), j = "jumper";
  bloco(pak, 2.2, .5, .95, mat("#2c2c33"), 0, 0, 2.55, j); bloco(pak, 2, .05, .75, mat("#7d838e", { metalness: .55, roughness: .4 }), 0, .5, 2.55, j); bloco(pak, 2, .08, .12, mat("#0f0f12"), 0, .5, 3, j);

  // Fonte, que entra por trás como um tijolo
  const fonte = camada(.2, .3, -2.2), f = "fonte";
  bloco(fonte, 4.6, 1.2, 1.7, mat("#3f3e48"), 0, 0, -3.1, f); for (let i = 0; i < 9; i++) bloco(fonte, .22, .03, 1.2, mat("#26252c"), -1.8 + i * .45, 1.2, -3.1, f);
  bloco(fonte, 1, .3, .2, mat("#7d838e"), 0, .3, -2.2, f);

  // Tampa, com os dois pés da frente
  const tampa = camada(1.12, 4.2);
  laje(tampa, redondo(10.6, 7.2, 1.5), .75, preto(), 0, 0, 0, null, .2);
  [-3.75, 3.75].forEach((x) => laje(tampa, redondo(3, 3.4, 1.1), 1.1, preto(), x, 0, 2.2, null, .25));
  laje(tampa, redondo(9, 5.2, 1.7), .95, preto(), 0, .45, -.85, null, .3);
  bloco(tampa, 4.6, .03, .9, mat("#08080a"), 0, 1.39, -1.1); bloco(tampa, 2.3, .04, .9, mat("#26252c"), 0, .74, 2.6); bloco(tampa, 1.4, .05, .7, fundo(), 0, 1.38, .5);
  [-2.7, 2.7].forEach((x) => { bloco(tampa, .8, .05, 1, fundo(), x, 1.38, .3); bloco(tampa, .6, .22, .5, mat("#6f6d78"), x, 1.4, x < 0 ? .1 : .4); });

  // Cartucho, com a pilha que guarda o progresso
  const cart = camada(2.4, 6.2);
  bloco(cart, 4.1, 1.5, .8, mat("#7c7a84"), 0, 0, -1.1); const topo = tubo(cart, 2.05, .8, mat("#7c7a84"), 0, 1.1, -1.1); topo.scale.z = .42; topo.rotation.x = Math.PI / 2;
  adesivo(cart, 2.7, 1.35, .02, textura(640, 320, (c, w, h) => pintarCena(c, w, h, "campo", 6.4)), 0, .35, -.69);
  deitar(tubo(cart, .42, .14, mat("#a9adb6", { metalness: .6, roughness: .3 }), 1, .5, -1.15, "bateria")); deitar(tubo(cart, .3, .17, mat("#7d838e", { metalness: .6, roughness: .3 }), 1, .49, -1.15, "bateria"));

  // Controle de três pontas, na frente do console
  const chao = camada(0, -2.7), c = new Group(); c.position.set(2.2, 0, 5.9); c.scale.setScalar(.72); chao.add(c);
  const s = new Shape(); s.moveTo(-3.2, 1.4);
  [[-1.5, 2.1, 1.5, 2.1, 3.2, 1.4], [4.6, .9, 4.6, -.6, 4.2, -1.7], [4, -3.4, 2.7, -3.4, 2.5, -1.8], [2.3, -.9, 1.2, -.8, 1, -1.5], [.9, -4, -.9, -4, -1, -1.5], [-1.2, -.8, -2.3, -.9, -2.5, -1.8], [-2.7, -3.4, -4, -3.4, -4.2, -1.7], [-4.6, -.6, -4.6, .9, -3.2, 1.4]].forEach((p) => s.bezierCurveTo(...p));
  laje(c, s, .95, cinza(), 0, 0, 0, null, .2);
  [[1.3, .44], [.44, 1.3]].forEach(([w, d]) => bloco(c, w, .2, d, mat("#6f6d78"), -2.9, .92, .1));
  tubo(c, .85, .08, mat("#6f6d78"), 0, .94, .5); tubo(c, .16, .5, mat("#8b8994"), 0, .95, .5, "alavanca", .3); tubo(c, .46, .16, mat("#8b8994"), 0, 1.4, .5, "alavanca", .4);
  tubo(c, .32, .16, mat("#c23a30"), 0, .94, -.7); tubo(c, .36, .18, mat("#2f8a44"), 1.6, .94, .1); tubo(c, .36, .18, mat("#2f57c0"), 2.15, .94, .85);
  [[0, -.5], [.5, 0], [0, .5], [-.5, 0]].forEach(([x, z]) => tubo(c, .23, .16, mat("#d9a81e"), 3.15 + x, .94, z - .45));

  return { largo: 14, alto: 8.6, abre: 10.8, centro: .9, sobe: 1.05 };
}

export default {
  montar,
  cena: "campo",
  sobre: "Lançado em 1996, continuou no cartucho e já veio com quatro entradas de controle. Role a página para desmontar o console e arraste para girar.",
  dentro: [
    "De cima para baixo: o cartucho, a tampa, o Jumper Pak, a fonte que entra por trás, o dissipador de alumínio, a placa e a base.",
    "O RCP, criado pela Silicon Graphics, desenha os cenários em 3D e ainda processa o som. A memória tem 4 MB e dobra com o cartucho de expansão, que entra no lugar do Jumper Pak.",
  ],
  defeitos: [
    { titulo: "A luz acende, mas a tela fica preta", peca: "jumper", tela: "apagado",
      texto: "O Jumper Pak completa o circuito da memória. Sem ele, ou com ele mal encaixado, o console liga e não mostra nada.",
      conserto: "Abra a portinha da frente, tire o Jumper Pak, limpe os contatos com álcool isopropílico e encaixe até o fim." },
    { titulo: "O personagem anda devagar ou torto", peca: "alavanca", tela: "controle",
      texto: "Por dentro da alavanca, plástico raspa em plástico. Com o uso ela vira pó, fica mole e já não chega até o fim do curso.",
      conserto: "Troque o miolo da alavanca por um novo. Existem versões com engrenagens de metal." },
    { titulo: "O jogo trava no meio", peca: "encaixe", tela: "parado",
      texto: "Um contato sujo ou um cartucho mal encaixado interrompe a leitura, e a imagem congela.",
      conserto: "Limpe os contatos do cartucho e do encaixe com álcool isopropílico e espere secar." },
    { titulo: "O console não liga", peca: "fonte", tela: "apagado",
      texto: "A fonte é um bloco que se encaixa atrás do console. Com a idade ela perde força ou deixa de funcionar.",
      conserto: "Encaixe de novo e teste com a fonte de outro Nintendo 64. Trocar o bloco inteiro resolve sem abrir o console." },
    { titulo: "Aparecem riscos e manchas na imagem", peca: "memoria", tela: "riscado",
      texto: "Os chips de memória esquentam bastante. Com solda trincada ou defeito, os desenhos saem corrompidos.",
      conserto: "Se houver cartucho de expansão, teste sem ele e com o Jumper Pak. Depois confira a solda e o contato com o dissipador." },
    { titulo: "O jogo salvo sumiu", peca: "bateria", tela: "aviso", aviso: ["NENHUM JOGO", "SALVO"],
      texto: "Em Ocarina of Time, o progresso fica em uma memória mantida por uma pilha dentro do cartucho. Depois de uns 20 anos ela acaba, e tudo se apaga.",
      conserto: "Troque a pilha, uma CR2032 com terminais soldados. O que estava salvo se perde na troca." },
  ],
};
