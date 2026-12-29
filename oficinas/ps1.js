// PlayStation simplificado, por dentro e por fora.
import { textura, redondo, circulo, comFuros } from "../modelo3d.js";
import { pintarCena } from "../tela.js";

function montar({ camada, mat, chip, capacitor, metal, ouro, bloco, tubo, laje, bandeja, placaVerde, blindagem, furinhos, adesivo }) {
  const claro = () => mat("#a3a1a9"), medio = () => mat("#87858f"), escuro = () => mat("#4a4852"), preto = () => mat("#1b1b20");
  const aco = () => mat("#7d838e", { metalness: .6, roughness: .35 });

  // Base, com as entradas dos controles e dos cartões
  const base = camada(0, -2.7);
  bandeja(base, 10.4, 7.4, .4, 1.1, medio());
  [-2.1, 2.1].forEach((x) => {
    bloco(base, 3, .52, .08, escuro(), x, .16, 3.7); for (let i = 0; i < 9; i++) bloco(base, .1, .1, .06, ouro(), x + (i - 4) * .26, .37, 3.73);
    bloco(base, 2.4, .24, .08, preto(), x, .76, 3.7);
  });
  // Cartão de memória, encaixado na frente
  const cartao = camada(.8, -2.7, 2.2);
  bloco(cartao, 1.9, .17, 2.2, mat("#6e6c77"), -2.1, 0, 3.1, "cartao"); bloco(cartao, 1.3, .02, 1, mat("#9a98a4"), -2.1, .17, 3.4, "cartao");
  for (let i = 0; i < 7; i++) bloco(cartao, .12, .02, .3, ouro(), -2.1 + (i - 3) * .22, .17, 2.2, "cartao");

  // Placa e, ao lado, a fonte
  const placa = camada(.5, -.8);
  placaVerde(placa, 6.9, 6.2, 1.4, 0);
  chip(placa, "CPU", 1.5, -.9, .3, null, 1.4); chip(placa, "GPU", 1.5, 1.1, .3, null, 1.4); chip(placa, "RAM", 1.2, -.9, 2.1, null, .6);
  chip(placa, "SOM", 1.2, 1.1, 2.1, null, .8); chip(placa, "VÍDEO", 1.2, 3.2, .3, "video", .8); chip(placa, "CD", 1.1, 3.2, 2, null, .8);
  [[2.4, -2.5, .17, .4], [3, -2.5, .17, .4], [3.6, -2.5, .17, .4]].forEach((c) => capacitor(placa, ...c, null));
  bloco(placa, 2.3, .06, 6.2, mat("#8a6a3a"), -3.6, -.03, 0, "fonte");
  bloco(placa, 1.1, .52, 1.1, mat("#4a4336"), -3.7, .03, -.2, "fonte"); bloco(placa, .8, .54, 1.12, mat("#8a6f24"), -3.7, .03, -.2, "fonte");
  tubo(placa, .42, .5, mat("#2b3a55"), -3.9, .03, -1.7, "fonte"); [[-3.1, 1.2], [-3.9, 1.4]].forEach(([x, z]) => tubo(placa, .22, .44, mat("#2b3a55"), x, .03, z, "fonte"));
  bloco(placa, .14, .5, 1.3, aco(), -2.75, .03, -.4, "fonte"); bloco(placa, .8, .4, .5, preto(), -3.6, .03, -2.75, "fonte");

  const blind = camada(.75, .6);
  blindagem(blind, 9.4, 6.4, .3); furinhos(blind, 6, -1.8, .37, 2.2); furinhos(blind, 6, -1.8, .37, 2.8);

  // Leitor de CD: a lente anda sobre dois trilhos
  const leitor = camada(1.12, 1.6), z0 = -.5;
  laje(leitor, comFuros(redondo(6.8, 5.8, .2, 0, z0), redondo(3.9, 2, .15, .6, z0)), .24, preto(), 0, 0, 0);
  bloco(leitor, 3.9, .04, 2, mat("#3a3a42"), .6, 0, z0);
  tubo(leitor, .42, .34, mat("#c3c6cd", { metalness: .5, roughness: .4 }), -1.5, .2, z0); tubo(leitor, .16, .12, ouro(), -1.5, .54, z0);
  [-.72, .72].forEach((d) => { const m = tubo(leitor, .07, 3.8, aco(), .6, -1.72, z0 + d, "trilho"); m.rotation.z = Math.PI / 2; });
  bloco(leitor, 1.2, .16, 1.75, mat("#5a5c66"), .7, .1, z0, "trilho");
  tubo(leitor, .3, .1, mat("#2a2c36"), .55, .26, z0, "lente"); tubo(leitor, .2, .06, mat("#4a7ad0", { roughness: .15 }), .55, .35, z0, "lente");
  // Chave que avisa quando a tampa está fechada
  bloco(leitor, .5, .42, .34, mat("#4d4f5a"), 3.05, .2, 1.75, "chave"); bloco(leitor, .16, .24, .16, mat("#8f8f9c"), 3.05, .6, 1.75, "chave");

  const disco = camada(1.7, 3, 1.7);
  laje(disco, comFuros(circulo(2.35, 0, z0), circulo(.3, 0, z0)), .05, preto(), 0, 0, 0);
  const rotulo = tubo(disco, 2.25, .02, mat("#ffffff", { map: textura(512, 512, etiqueta) }), 0, .05, z0); rotulo.rotation.y = Math.PI / 2;
  tubo(disco, .3, .03, mat("#d9dbe2"), 0, .05, z0);

  // Tampa, com a abertura do disco e os dois botões
  const tampa = camada(1.1, 5.5);
  laje(tampa, comFuros(redondo(10.4, 7.4, .4), circulo(2.75, 0, z0)), .85, claro(), 0, 0, 0);
  [-3.95, 3.95].forEach((x) => { tubo(tampa, .85, .06, medio(), x, .85, 2.15); tubo(tampa, .62, .16, mat("#bdbbc4"), x, .87, 2.15); });
  bloco(tampa, .3, .05, .16, mat("#3fae72"), -3.95, .85, .9);
  const porta = camada(1.86, 7.5);
  tubo(porta, 2.72, .2, mat("#adabb4"), 0, 0, z0, null, 2.74); tubo(porta, 2.2, .03, claro(), 0, .2, z0); tubo(porta, .7, .04, medio(), 0, .22, z0);

  return { largo: 14, alto: 7, abre: 9.8, centro: 1.2, sobe: 2.3 };
}

function etiqueta(g, w, h) {
  pintarCena(g, w, h, "reator", 5.9);
  g.globalAlpha = .35; g.fillStyle = "#07131c"; g.fillRect(0, h * .74, w, h * .26); g.globalAlpha = 1;
}

export default {
  montar,
  cena: "reator",
  sobre: "Lançado no Japão em 1994, trocou o cartucho pelo CD. Role a página para desmontar o console e arraste para girar.",
  dentro: [
    "De cima para baixo: a tampa do disco, a carcaça com os botões, o CD, o leitor, a blindagem, a placa com a fonte ao lado e a base. Na frente sai o cartão de memória.",
    "A CPU comanda o jogo e a GPU desenha os polígonos. A memória principal tem 2 MB. Um CD guarda 650 MB, dez vezes o maior cartucho do Nintendo 64.",
  ],
  defeitos: [
    { titulo: "O vídeo engasga e a música pula", peca: "trilho", tela: "pulando",
      texto: "É o defeito clássico dos primeiros modelos. O trilho de plástico gasta de um lado, a lente fica torta e perde a leitura. Por isso muita gente jogava com o console de cabeça para baixo.",
      conserto: "Limpe e lubrifique o trilho com graxa própria para plástico. A solução que dura é trocar o leitor por um mais novo, com base de metal." },
    { titulo: "O console não reconhece o disco", peca: "lente", tela: "aviso", aviso: ["INSIRA UM CD", "DO PLAYSTATION"],
      texto: "A lente suja ou cansada não consegue ler o começo do disco, e o console acha que não há nada ali.",
      conserto: "Limpe a lente com um cotonete e álcool isopropílico, sem apertar. Se não resolver, troque o leitor." },
    { titulo: "O disco nem começa a girar", peca: "chave", tela: "aviso", aviso: ["SEM DISCO"],
      texto: "Uma chavinha avisa que a tampa foi fechada. Se ela quebra ou fica presa, o console acha que a tampa está aberta e não gira o disco.",
      conserto: "Aperte a chave com o dedo e veja se ela volta. Limpe com limpa-contatos ou troque a peça." },
    { titulo: "O console não liga", peca: "fonte", tela: "apagado",
      texto: "A fonte fica dentro do console, ao lado do leitor. Um pico de energia queima o fusível ou outra peça dela.",
      conserto: "Teste outro cabo e outra tomada. A fonte pode dar choque mesmo desligada, então deixe essa parte para um técnico." },
    { titulo: "O jogo aparece em preto e branco", peca: "video", tela: "cores",
      texto: "Nem sempre é defeito. O console importado manda a cor no padrão NTSC, e muitas TVs brasileiras da época só entendiam PAL-M.",
      conserto: "Use uma TV que aceite NTSC. Na época, a assistência fazia a transcodificação: soldava uma plaquinha que convertia a cor." },
    { titulo: "O jogo salvo não aparece", peca: "cartao", tela: "aviso", aviso: ["NENHUM JOGO", "SALVO"],
      texto: "O cartão de memória encaixa em contatos de metal. Sujos ou tortos, eles impedem o console de achar o cartão.",
      conserto: "Limpe os contatos do cartão com álcool isopropílico e teste na outra entrada. Se só um cartão falha, o problema é nele." },
  ],
};
