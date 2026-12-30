// PlayStation (primeiro modelo), por dentro e por fora.
import { Group, redondo, circulo, comFuros, rotulo, rotuloDisco } from "../pecas.js";
import { COMODOS } from "../comodos.js";

const LARG = 10.6, PROF = 7.6, Z0 = -.5; // Z0: centro do disco

function montar({ camada, repetir, caixa, tubo, laje, letreiro, adesivo, bandeja, blindagem, tomada, disco, leitorOtico, placa, plastico, liso, borracha, metal, ouro, luz, gCaixa, gTubo }) {
  const claro = plastico("#aaa9ad", .48), medio = plastico("#8d8c92", .5), escuro = plastico("#4b4a50", .5), preto = plastico("#1c1c1f", .5), vao = liso("#070708", .95), TINTA = "#55545c";
  const f = PROF / 2;

  // Base, com as entradas dos controles e dos cartões
  const base = camada(0, -2.8, { nome: "Base" });
  bandeja(base, LARG, PROF, .4, 1.16, claro);
  repetir(base, gCaixa(.07, .84, .13, .03), claro, [-1, 1].flatMap((l) => Array.from({ length: 21 }, (_, i) => [l * (LARG / 2 + .01), .2, -2.6 + i * .26])));
  [[-2.15, "1"], [2.15, "2"]].forEach(([x, n]) => {
    caixa(base, 3.5, .92, .05, medio, x, .17, f, null, .02);
    tomada(base, 2.9, .5, x, .2, f + .04, [-.98, -.76, -.54, -.22, 0, .22, .54, .76, .98].map((a) => [a, .02]), { r: .2, fundo: .08 });
    caixa(base, 2.3, .22, .06, vao, x, .8, f + .02, null, .02); caixa(base, 2.24, .1, .05, escuro, x, .9, f + .03, null, .02);
    letreiro(base, n, .2, "#3c3b42", x - 1.52, .92, f + .032, { de: "frente" });
  });
  // Cartão de memória, encaixado na frente
  const cartao = camada(.8, -2.8, { frente: 2.4, nome: "Cartão de memória" }), c = "cartao";
  caixa(cartao, 2.05, .2, 2.6, plastico("#7b7a81", .45), -2.15, 0, 3.3, c, .05); caixa(cartao, 1.9, .03, .5, escuro, -2.15, .185, 4.28, c, .01);
  adesivo(cartao, 1.5, .02, 1.3, rotulo(480, 416, null, 0, { titulo: "MEMORY CARD", faixa: .94, fundo: "#d9d8dd", cor: "#3b3a44", borda: "#8d8c92" }), -2.15, .195, 3.15, c);
  repetir(cartao, gCaixa(.14, .02, .34, .005), ouro(), Array.from({ length: 8 }, (_, i) => [-2.15 + (i - 3.5) * .2, .195, 2.22]), c);

  // Placa e, ao lado, a fonte
  const nivel = camada(.42, -.9, { nome: "Placa-mãe" }), p = placa(nivel, 7.3, 6.6, 1.4, 0, { semente: 73, verde: "#17553a", claro: "#247352" });
  p.chip("CPU", "CXD8530BQ", 1.55, 1.55, -.9, .1, null, 4); p.chip("GPU", "CXD8514Q", 1.55, 1.55, 1.15, .1, null, 4);
  [[-1.5, 1.75], [-.3, 1.75]].forEach(([x, z]) => p.chip("RAM", "KM48V514", .98, .6, x, z)); p.chip("VRAM", "1 MB", 1.1, .6, 1.2, 1.75);
  p.chip("SPU", "CXD2922Q", 1.1, 1.1, 3.15, 2.1, null, 4); p.chip("VÍDEO", "CXA1645M", 1.15, .55, 3.35, -.1, "video"); p.chip("BIOS", "", 1.2, .5, .1, 2.75); p.chip("CD", "CXD2510Q", .9, .9, 3.4, -1.7, null, 4);
  [[-1.8, -2.7, .17, .42], [-1.35, -2.7, .17, .42], [2.2, -2.75, .17, .42], [4.6, .9, .17, .42]].forEach((a) => p.capacitor(...a, null));
  caixa(nivel, 1.7, .5, .7, metal("#c6cacf", .28), .5, .07, -2.8, null, .04); p.usar(.5, -2.8, 1.9, .9); // saída de vídeo
  p.espalhar(74);
  const F = "fonte", q = placa(nivel, 2.5, 6.6, -3.65, 0, { semente: 19, verde: "#a07a42", claro: "#b48f55", peca: F });
  q.transformador(-3.55, .1, 1.35, F); q.capacitor(-4.15, -1.75, .46, .62, F); q.capacitor(-3.2, 1.75, .24, .5, F); q.capacitor(-4, 1.75, .2, .42, F); q.capacitor(-3.1, 2.5, .2, .42, F);
  caixa(nivel, .1, .62, 1.5, metal("#aeb3ba", .3), -2.72, .07, .1, F, .01); caixa(nivel, .9, .52, .7, preto, -3.6, .07, -2.8, F, .04); q.usar(-3.6, -2.8, 1, .8);
  tubo(nivel, .1, .55, liso("#e9e1cf", .15), -2.85, .18, -1.7, F).rotation.z = Math.PI / 2; q.usar(-3.1, -1.7, .8, .4); q.espalhar(14);

  const blind = camada(.62, .85, { nome: "Blindagem" });
  blindagem(blind, 9.7, 6.7, .34, [redondo(1.6, 1.6, .1, 3.4, -1.9)], [[-4.2, 1.9, 28, 3], [-4.2, -2.9, 20, 2]]);

  // Leitor de CD: a lente anda sobre dois trilhos
  const leitor = camada(1.02, 2.1, { nome: "Leitor de CD" });
  laje(leitor, comFuros(redondo(7.2, 6, .3, 0, Z0), redondo(4.2, 2.4, .15, .75, Z0)), .28, preto, 0, 0, 0, null, .04); caixa(leitor, 4.3, .04, 2.5, plastico("#2b2c31", .6), .75, 0, Z0, null, .01);
  repetir(leitor, gTubo(.26, .14), borracha("#3a3a40"), [[-3.1, 2], [3.1, 2], [-3.1, -3], [3.1, -3]].map(([x, z]) => [x, .26, z])); repetir(leitor, gTubo(.13, .2), metal("#d6d9de", .25), [[-3.1, 2], [3.1, 2], [-3.1, -3], [3.1, -3]].map(([x, z]) => [x, .26, z]));
  tubo(leitor, .5, .36, metal("#c9cdd3", .2), -1.95, .1, Z0); tubo(leitor, .3, .16, preto, -1.95, .46, Z0); tubo(leitor, .15, .12, metal("#eef0f3", .1), -1.95, .6, Z0);
  leitorOtico(leitor, .75, .06, Z0, 4, "trilho", "lente");
  [[-1.4, 1.35, .42], [-.7, 1.6, .28]].forEach(([x, z, r]) => { tubo(leitor, r, .1, plastico("#e8e4d8", .4), x, .28, z); tubo(leitor, .07, .16, metal(), x, .28, z); });
  caixa(leitor, 1.5, .02, .7, plastico("#c98a2e", .35, .03), 1.6, .285, 1.6, null, .005);
  // Chave que avisa quando a tampa está fechada
  caixa(leitor, .62, .3, .42, plastico("#24252a", .5), 3.1, .28, 1.2, "chave", .04); caixa(leitor, .2, .22, .2, plastico("#e9e7e0", .4), 3.1, .56, 1.2, "chave", .05);

  const cd = camada(1.72, 3.9, { frente: 1.8, nome: "CD" });
  disco(cd, 2.42, rotuloDisco("reator", 5.9, "FINAL FANTASY VII", "DISCO 1", "#0a1418e0", "#e9f3f2"), 0, 0, Z0);

  // Tampa, com a abertura do disco e os botões
  const tampa = camada(1.16, 6.1, { nome: "Tampa" });
  laje(tampa, comFuros(redondo(LARG, PROF, .4), circulo(2.86, 0, Z0)), .84, claro, 0, 0, 0, null, .12);
  laje(tampa, comFuros(circulo(3.12, 0, Z0), circulo(2.98, 0, Z0)), .02, medio, 0, .83, 0, null, .005);
  [[-4, "POWER"], [4, "OPEN"]].forEach(([x, nome]) => { laje(tampa, comFuros(circulo(.86), circulo(.76)), .02, medio, x, .83, 2.3, null, .005); tubo(tampa, .72, .2, plastico("#b5b4b8", .42), x, .8, 2.3, null, .72, .09); letreiro(tampa, nome, .19, TINTA, x, .84, 3.36, { espaco: 4 }); });
  tubo(tampa, .3, .14, plastico("#b5b4b8", .42), -2.55, .8, 2.85, null, .3, .06); letreiro(tampa, "RESET", .17, TINTA, -2.55, .84, 3.36, { espaco: 3 });
  caixa(tampa, .34, .04, .12, luz("#31d27c", .7), -4, .83, 1.2, null, .02);
  letreiro(tampa, "PlayStation", .4, TINTA, .55, .84, 3.12, { peso: 800, espaco: 1 });
  const porta = camada(1.9, 8, { nome: "Tampa do disco" });
  tubo(porta, 2.82, .2, claro, 0, 0, Z0, null, 2.8, .09); laje(porta, comFuros(circulo(2.3, 0, Z0), circulo(2.22, 0, Z0)), .015, medio, 0, .195, 0, null, .004); laje(porta, comFuros(circulo(1.02, 0, Z0), circulo(.96, 0, Z0)), .015, medio, 0, .195, 0, null, .004);
  caixa(porta, 2.4, .18, .5, claro, 0, 0, Z0 - 2.72, null, .06); letreiro(porta, "PlayStation", .3, TINTA, 0, .2, Z0, { peso: 800 });

  return { saida: [-1.6, .6, -PROF / 2], porta: [-2.15, .45, PROF / 2], piso: [LARG, PROF], largo: 14, alto: 6.6, abre: 10.6, centro: 1.2, sobe: 2.6 };
}

export default {
  comodo: COMODOS.ps1,
  montar,
  cena: "reator",
  sobre: "Lançado no Japão em 1994, trocou o cartucho pelo CD. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "1994"], ["Processador", "R3000A, 33,9 MHz"], ["Memória", "2 MB, mais 1 MB de vídeo"], ["Jogo", "CD de 650 MB"], ["Vendidos", "102,4 milhões"]],
  dentro: [
    "De cima para baixo: a tampa do disco, a carcaça com os botões, o CD, o leitor, a blindagem, a placa com a fonte ao lado e a base. Na frente sai o cartão de memória.",
    "A CPU comanda o jogo e a GPU desenha os polígonos. A memória principal tem 2 MB. Um CD guarda 650 MB, dez vezes o maior cartucho do Nintendo 64.",
  ],
  defeitos: [
    { titulo: "O vídeo engasga e a música pula", nome: "Trilho do leitor", falha: "Plástico gasto de um lado", peca: "trilho", tela: "pulando",
      texto: "É o defeito clássico dos primeiros modelos. O trilho de plástico gasta de um lado, a lente fica torta e perde a leitura. Por isso muita gente jogava com o console de cabeça para baixo.",
      conserto: "Limpe e lubrifique o trilho com graxa própria para plástico. A solução que dura é trocar o leitor por um mais novo, com base de metal." },
    { titulo: "O console não reconhece o disco", nome: "Lente do leitor", falha: "Suja ou cansada", peca: "lente", tela: "aviso", aviso: ["INSIRA UM CD", "DO PLAYSTATION"],
      texto: "A lente suja ou cansada não consegue ler o começo do disco, e o console acha que não há nada ali.",
      conserto: "Limpe a lente com um cotonete e álcool isopropílico, sem apertar. Se não resolver, troque o leitor." },
    { titulo: "O disco nem começa a girar", nome: "Chave da tampa", falha: "Quebrada ou presa", peca: "chave", tela: "aviso", aviso: ["SEM DISCO"],
      texto: "Uma chavinha avisa que a tampa foi fechada. Se ela quebra ou fica presa, o console acha que a tampa está aberta e não gira o disco.",
      conserto: "Aperte a chave com o dedo e veja se ela volta. Limpe com limpa-contatos ou troque a peça." },
    { titulo: "O console não liga", nome: "Fonte de energia", falha: "Queimou", peca: "fonte", tela: "apagado",
      texto: "A fonte fica dentro do console, ao lado do leitor. Um pico de energia queima o fusível ou outra peça dela.",
      conserto: "Teste outro cabo e outra tomada. A fonte pode dar choque mesmo desligada, então deixe essa parte para um técnico." },
    { titulo: "O jogo aparece em preto e branco", nome: "Chip de vídeo", falha: "A TV não entende a cor dele", peca: "video", tela: "cores",
      texto: "Nem sempre é defeito. O console importado manda a cor no padrão NTSC, e muitas TVs brasileiras da época só entendiam PAL-M.",
      conserto: "Use uma TV que aceite NTSC. Na época, a assistência fazia a transcodificação: soldava uma plaquinha que convertia a cor." },
    { titulo: "O jogo salvo não aparece", nome: "Cartão de memória", falha: "Contatos sujos ou tortos", peca: "cartao", tela: "aviso", aviso: ["NENHUM JOGO", "SALVO"],
      texto: "O cartão de memória encaixa em contatos de metal. Sujos ou tortos, eles impedem o console de achar o cartão.",
      conserto: "Limpe os contatos do cartão com álcool isopropílico e teste na outra entrada. Se só um cartão falha, o problema é nele." },
  ],
};
