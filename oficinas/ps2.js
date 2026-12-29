// PlayStation 2 (o primeiro modelo) simplificado, deitado, por dentro e por fora.
import { textura, redondo, circulo, comFuros } from "../modelo3d.js";
import { pintarCena } from "../tela.js";

function montar({ camada, mat, chip, capacitor, metal, ouro, bloco, tubo, laje, bandeja, placaVerde, blindagem, furinhos }) {
  const preto = () => mat("#212128"), fosco = () => mat("#141418"), grafite = () => mat("#2e2e38");
  const aco = () => mat("#7d838e", { metalness: .6, roughness: .35 });

  // Base
  const base = camada(0, -2.7);
  bandeja(base, 11, 6.4, .1, 1, preto());
  [[-4.6, -2.4], [4.6, -2.4], [-4.6, 2.4], [4.6, 2.4]].forEach(([x, z]) => tubo(base, .18, .4, preto(), x, .14, z, null, .22));

  // Placa, com a bateria do relógio
  const placa = camada(.46, -.9);
  placaVerde(placa, 10, 5.8, 0, 0);
  chip(placa, "CPU", 1.8, -1.2, .3, null, 1.7); chip(placa, "GPU", 1.6, 1.1, .3, null, 1.5);
  chip(placa, "RAM", 1.3, -1.2, 2, null, .5); chip(placa, "RAM", 1.3, 1.1, 2, null, .5); chip(placa, "SOM", 1.2, -3.6, .4, null, .8); chip(placa, "PS1", 1.2, -3.6, 1.8, null, .8);
  tubo(placa, .56, .1, mat("#2a2b31"), 3.6, .04, 1.3, "bateria"); tubo(placa, .46, .16, mat("#8b919c", { metalness: .6, roughness: .3 }), 3.6, .1, 1.3, "bateria"); bloco(placa, .16, .05, 1.2, mat("#8b919c"), 3.6, .27, 1.3, "bateria");
  [[2.6, -2.2, .17, .4], [3.2, -2.2, .17, .4], [3.8, -2.2, .17, .4]].forEach((c) => capacitor(placa, ...c, null));

  const blind = camada(.72, .5);
  blindagem(blind, 10, 5.6, .3); furinhos(blind, 11, -4, .37, 1.2); furinhos(blind, 11, -4, .37, 2.2);

  // Andar de cima: fonte, ventoinha e leitor
  const andar = camada(1.12, 2.1), xl = 2.1;
  bloco(andar, 4.2, .06, 3.9, mat("#8a6a3a"), -3.1, 0, .75, "fonte");
  bloco(andar, 1.2, .8, 1.2, mat("#4a4336"), -3.1, .06, .4, "fonte"); bloco(andar, .9, .82, 1.22, mat("#8a6f24"), -3.1, .06, .4, "fonte");
  tubo(andar, .5, .85, mat("#2b3a55"), -4.4, .06, .3, "fonte"); [[-1.7, .1], [-1.7, .9], [-2.2, 1.9]].forEach(([x, z]) => tubo(andar, .24, .6, mat("#2b3a55"), x, .06, z, "fonte"));
  bloco(andar, .7, .28, .3, mat("#a3a7b0"), -4.3, .06, 1.9, "fonte");
  // Ventoinha em pé, no fundo
  const v = "ventoinha", zv = -2.55;
  [[2, .12, 0, 0], [2, .12, 0, 1.44], [.12, 1.56, -.94, 0], [.12, 1.56, .94, 0]].forEach(([w, h, x, y]) => bloco(andar, w, h, .5, mat("#34343e"), -3.4 + x, y, zv, v));
  const miolo = tubo(andar, .3, .4, mat("#4d4f5a"), -3.4, .58, zv, v); miolo.rotation.x = Math.PI / 2;
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, p = bloco(andar, .34, .42, .05, mat("#5d606c"), -3.4 + Math.cos(a) * .5, .57 + Math.sin(a) * .5, zv, v); p.rotation.set(.35, 0, a - Math.PI / 2); }
  // Leitor de DVD, sem a tampa de metal
  laje(andar, comFuros(redondo(5.6, 5.7, .15, xl, 0), redondo(3.2, 2, .1, xl + .7, -.2)), .5, grafite(), 0, 0, 0); bloco(andar, 3.2, .05, 2, fosco(), xl + .7, .1, -.2);
  tubo(andar, .45, .3, mat("#c3c6cd", { metalness: .5, roughness: .4 }), xl - 1.4, .5, -.2);
  [-.75, .75].forEach((d) => { const m = tubo(andar, .06, 3.1, aco(), xl + .7, -1.2, -.2 + d); m.rotation.z = Math.PI / 2; });
  bloco(andar, 1, .2, 1.8, mat("#5a5c66"), xl + .4, .28, -.2); tubo(andar, .3, .1, mat("#2a2c36"), xl + .25, .48, -.2, "lente"); tubo(andar, .2, .06, mat("#4a7ad0", { roughness: .15 }), xl + .25, .57, -.2, "lente");
  // Cabo chato da lente, dobrado atrás dela
  bloco(andar, 1.5, .03, .7, mat("#a9a69a"), xl + 1.5, .44, -.2); bloco(andar, .9, .03, .7, mat("#a9a69a"), xl + 1.75, .62, -.2); const dobra = tubo(andar, .09, .7, mat("#a9a69a"), xl + 2.2, .19, -.2); dobra.rotation.x = Math.PI / 2;
  // Botões de ligar e abrir, com o cabinho deles
  bloco(andar, .9, .5, .08, mat("#2f6b45"), 5, .1, 3, "botoes"); [4.78, 5.22].forEach((x) => bloco(andar, .28, .24, .12, mat("#8f8f9c"), x, .23, 3.06, "botoes")); bloco(andar, .3, .03, .9, mat("#a9a69a"), 5, .08, 2.55, "botoes");

  // Gaveta, que sai pela frente com o disco
  const disco = camada(2.05, 2.9, 2.6), g = "gaveta";
  laje(disco, comFuros(redondo(5, 5.6, .3, xl, 0), redondo(1.1, 2.6, .5, xl, .4)), .12, mat("#34343e"), 0, -.2, 0, g); bloco(disco, 5.5, .6, .14, grafite(), xl, -.42, 2.85, g);
  [-1.7, -.6, .5, 1.6].forEach((z) => bloco(disco, .1, .12, .8, mat("#4d4f5a"), xl - 2.45, -.24, z - .3, g));
  laje(disco, comFuros(circulo(2.2, xl, -.2), circulo(.3, xl, -.2)), .05, mat("#c3c6cd", { metalness: .5, roughness: .25 }), 0, 0, 0);
  const rotulo = tubo(disco, 2.12, .02, mat("#ffffff", { map: textura(512, 512, (c, w, h) => pintarCena(c, w, h, "praia", 2.4)) }), xl, .05, -.2); rotulo.rotation.y = Math.PI / 2;
  tubo(disco, .3, .03, mat("#d9dbe2"), xl, .05, -.2);

  // Tampa: a metade de cima avança sobre a de baixo
  const tampa = camada(1, 5.9);
  bloco(tampa, 11, .85, 6.4, preto(), 0, 0, 0); bloco(tampa, 11.3, 1.15, 7, preto(), 0, .85, 0);
  for (let i = 0; i < 4; i++) bloco(tampa, 11.32, .07, 7.02, fosco(), 0, 1 + i * .24, 0);
  for (let i = 0; i < 15; i++) bloco(tampa, .16, .03, 5.4, fosco(), -5.1 + i * .3, 2, 0);
  bloco(tampa, 5.6, .62, .05, grafite(), 1.6, 1.12, 3.51);
  [-4.2, -2.4].forEach((x) => { bloco(tampa, 1.5, .4, .05, fosco(), x, .1, 3.2); bloco(tampa, 1.5, .16, .05, fosco(), x, .58, 3.2); for (let i = 0; i < 9; i++) bloco(tampa, .06, .07, .06, ouro(), x + (i - 4) * .14, .26, 3.21); });
  bloco(tampa, .24, .12, .08, mat("#3fae72"), 4.75, 1.35, 3.52); bloco(tampa, .24, .12, .08, mat("#3f7be0"), 5.2, 1.35, 3.52);

  return { largo: 14.4, alto: 7, abre: 8.8, centro: 1.3, sobe: 1.7 };
}

export default {
  montar,
  cena: "praia",
  sobre: "Lançado no Japão em 2000, é o console mais vendido da história, com mais de 155 milhões de unidades. Este é o primeiro modelo. Role a página para desmontar o console e arraste para girar.",
  dentro: [
    "De cima para baixo: a tampa, a gaveta com o disco, o andar da fonte, da ventoinha e do leitor de DVD, a blindagem, a placa e a base.",
    "A memória principal tem 32 MB, 16 vezes a do PlayStation. O processador do console anterior também está na placa, e é por isso que ele roda os jogos antigos.",
  ],
  defeitos: [
    { titulo: "Aparece erro de leitura do disco", peca: "lente", tela: "aviso", aviso: ["ERRO AO LER", "O DISCO"],
      texto: "É o defeito mais famoso deste console. A lente suja ou gasta não consegue ler o disco. Às vezes ela lê CD e não lê DVD.",
      conserto: "Teste outro disco. Depois limpe a lente com um cotonete e álcool isopropílico, sem apertar. Se não resolver, troque a lente." },
    { titulo: "O console não liga", peca: "fonte", tela: "apagado",
      texto: "A fonte fica dentro do console e tem um fusível. Um pico de energia queima ele ou outra peça da placa.",
      conserto: "Teste outro cabo e veja se a chave de trás está ligada. A fonte pode dar choque mesmo desligada, então deixe essa parte para um técnico." },
    { titulo: "O botão de ligar não responde", peca: "botoes", tela: "apagado",
      texto: "Os botões da frente se ligam à placa por um cabinho chato e frágil. É fácil rasgar ou desencaixar ele ao abrir o console.",
      conserto: "Encaixe o cabinho de novo. Se estiver rasgado, troque a peça, que é barata." },
    { titulo: "A gaveta do disco não abre", peca: "gaveta", tela: "aviso", aviso: ["SEM DISCO"],
      texto: "A gaveta corre em trilhos, puxada por um motor pequeno. Correia frouxa, sujeira ou engrenagem gasta fazem ela emperrar.",
      conserto: "Limpe e lubrifique os trilhos e troque a correia. Não force a gaveta com a mão." },
    { titulo: "O relógio volta para o começo", peca: "bateria", tela: "aviso", aviso: ["01/01/2000", "00:00", "ACERTE O RELOGIO"],
      texto: "Uma bateria pequena mantém a data e a hora com o console desligado. Quando acaba, ele pede o ajuste toda vez.",
      conserto: "Troque a bateria, uma CR2032 comum. Os jogos salvos não se perdem, porque ficam no cartão de memória." },
    { titulo: "O console esquenta e o jogo trava", peca: "ventoinha", tela: "parado",
      texto: "A ventoinha puxa ar para resfriar os chips. Com poeira nas pás e nas grades, o ar não passa e o calor sobe.",
      conserto: "Limpe a ventoinha e as grades com pincel e ar comprimido, e deixe espaço livre em volta do console." },
  ],
};
