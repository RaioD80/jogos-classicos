// PS one: o PlayStation que encolheu, com a fonte do lado de fora.
import { redondo, circulo, comFuros, rotuloDisco } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import * as CONTROLES from "../controles.js";
import comodo from "../comodos/ps1.js";

const LARG = 7.9, PROF = 5.9, F = PROF / 2, Z0 = -.13; // Z0: centro do disco

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, tomada, disco, leitorOtico, placa, parafusos, plastico, liso, metal, luz, borracha, gCaixa, gTubo, avMultipla, miudezas, fonteDeFora } = modernas(kit);
  const claro = plastico("#dedbd3", .44), medio = plastico("#c3c0b8", .48), cinza = plastico("#8f8e94", .45), preto = plastico("#1c1c1f", .5), vao = liso("#070708", .95), chapa = metal("#bdc1c7", .34), TINTA = "#85848b";

  // A fonte, que ficava dentro do primeiro modelo
  const fora = camada(0, 0, { solta: true, nome: "Fonte de fora" });
  fonteDeFora(fora, -6.4, 2.7, .42, { w: 2, h: 1.15, d: 3.3, cor: "#b9b6ae", etiqueta: "#f0ede4", linhas: ["FONTE", "100-240V  50/60Hz", "7,5V  2A"], acesa: null, raio: .085, cabo: [[-7.1, .56, 1.1], [-7.4, .14, -.4], [-6.3, .1, -3.2], [-4.2, .14, -4.4], [-2.7, .34, -4.1], [-2.6, .48, -3.1]], parede: [[-5.7, .56, 4.3], [-5.5, .12, 5.4], [-7.6, .1, 7.4], [-13, .1, 8], [-17, .1, 5]] });

  // Base, com as entradas dos controles e dos cartões
  const base = camada(0, -2.5, { nome: "Base" });
  laje(base, redondo(LARG, PROF, 1.05), .12, claro, 0, .08, 0, null, .05, 4); laje(base, comFuros(redondo(LARG, PROF, 1.05), redondo(LARG - .3, PROF - .3, .92)), .66, claro, 0, .12, 0, null, .02);
  repetir(base, gTubo(.26, .1), borracha("#6d6c70"), [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (LARG / 2 - .95), 0, b * (F - .85)]));
  repetir(base, gTubo(.15, .42, .2), claro, [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [a * (LARG / 2 - .55), .18, b * (F - .6)]));
  [[-1.72, "1"], [1.72, "2"]].forEach(([x, n]) => { caixa(base, 3.2, .6, .05, medio, x, .14, F - .015, null, .02); tomada(base, 2.7, .46, x, .19, F + .015, [-.92, -.71, -.5, -.21, 0, .21, .5, .71, .92].map((a) => [a, .02]), { r: .19, fundo: .08 }); letreiro(base, n, .2, "#77767d", x - 1.42, .42, F + .014, { de: "frente", peso: 700 }); });

  // Uma placa só. Os chips do primeiro modelo foram juntados e encolheram.
  const nivel = camada(.3, -1, { nome: "Placa-mãe" }), p = placa(nivel, 7.1, 4.9, 0, 0, { semente: 101, verde: "#1c5b45", claro: "#2b7c60" });
  p.chip("CPU", "CXD8606BQ", 1.25, 1.25, -1.1, .1, null, 4); p.chip("GPU", "CXD8561BQ", 1.4, 1.4, .75, .1, null, 4); p.chip("RAM", "2 MB", 1.1, .54, -1.05, 1.45); p.chip("VRAM", "1 MB", 1.1, .54, .85, 1.45); p.chip("SOM", "CXD2938Q", 1.1, 1.1, 2.4, .2, null, 4); p.chip("BIOS", "", .9, .44, -2.45, 1.4); p.chip("LEITOR", "", .62, .62, 2.6, -1.35, null, 4);
  // Capacitor do leitor e os fusíveis, que são pecinhas do tamanho de um grão de arroz
  tubo(nivel, .2, .44, plastico("#23263a", .35), 1.62, .07, -1.45, "capacitor", .2, .03); tubo(nivel, .17, .012, metal("#d9dde2", .25), 1.62, .51, -1.45, "capacitor"); p.usar(1.62, -1.45, .6, .6);
  const fusivel = (x, z, peca, nome) => { caixa(nivel, .46, .13, .26, plastico("#e9e4d4", .3), x, .07, z, peca, .02); [-.19, .19].forEach((a) => caixa(nivel, .1, .14, .27, metal("#d8dce1", .2), x + a, .07, z, peca, .01)); letreiro(nivel, nome, .13, "#dfe9df", x, .072, z + .3); p.usar(x, z, .8, .6); };
  fusivel(-2.3, -1.35, "fusivel", "PS600"); fusivel(-2.75, .55, "tremor", "PS004");
  caixa(nivel, .62, .46, .56, preto, -2.6, .07, -2.25, "entrada", .05); tubo(nivel, .15, .05, vao, -2.6, .3, -2.53, "entrada").rotation.x = Math.PI / 2; p.usar(-2.6, -2.2, .9, .8);
  avMultipla(nivel, .4, .07, -2.36, { w: 1.1 }); p.usar(.4, -2.2, 1.5, .7); [[-1.7, -2, .15, .4], [-1.3, -2, .15, .4], [-.85, -2, .13, .34], [3.2, 1.2, .15, .38], [3.2, .75, .13, .32]].forEach((a) => p.capacitor(...a, null));
  [-1.72, 1.72].forEach((x) => { caixa(nivel, 2.4, .5, .42, preto, x, .07, 2.2, null, .03); p.usar(x, 2.2, 2.6, .6); }); miudezas(nivel, p, 90);

  // Chapa que protege a placa e espalha o calor
  const blind = camada(.52, .5, { nome: "Blindagem" });
  laje(blind, comFuros(redondo(6.7, 3.9, .22, 0, -.15), redondo(1, 1, .1, 2.3, -1.25), circulo(.22, -2.6, 1.2), circulo(.22, 2.6, 1.2), circulo(.22, 0, 1.2)), .05, chapa, 0, 0, 0, null, .012);
  repetir(blind, gCaixa(.07, .02, 1.5, .008), plastico("#6f747b", .5), Array.from({ length: 16 }, (_, i) => [-1.9 + i * .22, .045, -.1])); parafusos(blind, [[-3.1, -1.8], [3.1, -1.8], [-3.1, 1.5], [3.1, 1.5]], .05);

  // Leitor de CD, com o motor do disco no meio e a lente andando para o lado
  const leitor = camada(.68, 1.9, { nome: "Leitor de CD" });
  laje(leitor, comFuros(redondo(6.3, 4.5, .3, .1, Z0), redondo(3.2, 2.2, .15, 1.5, Z0)), .2, preto, 0, 0, 0, null, .04); caixa(leitor, 3.3, .04, 2.3, plastico("#2b2c31", .6), 1.5, -.06, Z0, null, .01);
  repetir(leitor, gTubo(.24, .13), borracha("#3a3a40"), [[-2.7, 1.6], [2.9, 1.6], [-2.7, -1.9], [2.9, -1.9]].map(([x, z]) => [x, .18, z])); repetir(leitor, gTubo(.12, .18), metal("#d6d9de", .25), [[-2.7, 1.6], [2.9, 1.6], [-2.7, -1.9], [2.9, -1.9]].map(([x, z]) => [x, .18, z]));
  tubo(leitor, .5, .12, metal("#c9cdd3", .2), 0, .19, Z0); tubo(leitor, .32, .1, preto, 0, .3, Z0); tubo(leitor, .14, .1, metal("#eef0f3", .1), 0, .4, Z0); leitorOtico(leitor, 1.5, -.12, Z0, 2.7, null, "lente");
  [[-1.5, 1.4, .4], [-2, .7, .26]].forEach(([x, z, r]) => { tubo(leitor, r, .08, plastico("#e8e4d8", .4), x, .2, z); tubo(leitor, .07, .13, metal(), x, .2, z); }); caixa(leitor, 1.1, .02, .6, plastico("#c98a2e", .35, .03), -1.6, .205, -1.4, null, .005);
  caixa(leitor, .5, .22, .34, plastico("#24252a", .5), 2.65, .2, -1.05, "chave", .03); caixa(leitor, .16, .2, .16, plastico("#e9e7e0", .4), 2.65, .4, -1.05, "chave", .04);

  const cd = camada(1.14, 3.5, { nome: "CD" }); disco(cd, 2.42, rotuloDisco("reator", 5.9, "FINAL FANTASY VII", "DISCO 1", "#0a1418e0", "#e9f3f2"), 0, 0, Z0);

  // Tampa de cima: quase toda ela é a porta do disco
  const tampa = camada(.78, 5.4, { nome: "Tampa" });
  laje(tampa, comFuros(redondo(LARG, PROF, 1.05), circulo(2.62, 0, Z0)), .74, claro, 0, 0, 0, null, .13, 6); laje(tampa, comFuros(circulo(2.78, 0, Z0), circulo(2.66, 0, Z0)), .02, medio, 0, .73, 0, null, .005);
  [-1.72, 1.72].forEach((x) => { caixa(tampa, 2.2, .24, .05, medio, x, .16, F - .015, null, .02); caixa(tampa, 2.06, .13, .05, cinza, x, .215, F + .004, null, .02); });
  [[-3.2, "POWER"], [3.2, "OPEN"]].forEach(([x, nome]) => { laje(tampa, comFuros(circulo(.5), circulo(.43)), .02, medio, x, .73, 2, null, .005); tubo(tampa, .41, .13, plastico("#d3d0c8", .42), x, .7, 2, null, .41, .06); letreiro(tampa, nome, .15, TINTA, x + (x < 0 ? .12 : -.12), .742, 2.66, { espaco: 3 }); }); caixa(tampa, .26, .03, .1, luz("#37d07a", .8), -3.2, .73, 1.32, null, .015);
  letreiro(tampa, "SONY", .24, TINTA, 0, .52, F + .001, { de: "frente", peso: 700, espaco: 3 });
  const porta = camada(1.4, 7, { nome: "Tampa do disco" });
  tubo(porta, 2.58, .17, claro, 0, 0, Z0, null, 2.6, .08); laje(porta, comFuros(circulo(1.3, 0, Z0), circulo(1.24, 0, Z0)), .012, medio, 0, .166, 0, null, .003); caixa(porta, 1.7, .15, .4, claro, 0, 0, Z0 - 2.46, null, .05);
  letreiro(porta, "PS one", .66, TINTA, 0, .172, Z0, { peso: 700, espaco: 1 }); [-1, 1].forEach((l) => caixa(porta, .5, .03, .12, medio, l * 1.95, .155, Z0, null, .015));

  return { saida: [.4, .5, -F + .05], porta: [-1.72, .42, F], piso: [LARG, PROF], largo: 13, alto: 5.2, abre: 9.6, centro: .9, sobe: 2.2 };
}

export default {
  comodo,
  montar,
  cena: "reator",
  controle: (k, g) => CONTROLES.ps(k, g, { cor: "#dcd9d1", escuro: "#8d8c93", alavancas: true }),
  sobre: "Quando o PlayStation 2 chegou, em 2000, o primeiro ganhou uma versão branca com um terço do peso. Naquele ano, ela vendeu mais que o próprio PlayStation 2.",
  ficha: [["Lançamento", "2000"], ["Processador", "R3000A, 33,9 MHz"], ["Memória", "2 MB, mais 1 MB de vídeo"], ["Jogo", "CD de 650 MB"], ["Vendidos", "28,15 milhões"], ["Mudou", "Fonte do lado de fora e sem o botão RESET. Tinha até uma tela que encaixava em cima"]],
  dentro: [
    "De cima para baixo: a tampa do disco, a carcaça com os botões, o CD, o leitor, a blindagem, a placa e a base. A fonte fica na mesa.",
    "É o mesmo PlayStation com menos peças: o que ocupava duas placas coube em uma. Por isso roda os mesmos jogos e usa os mesmos cartões de memória.",
  ],
  defeitos: [
    { titulo: "O console não reconhece o disco", nome: "Lente do leitor", falha: "Gasta ou suja", peca: "lente", tela: "aviso", aviso: ["INSIRA UM CD", "DO PLAYSTATION"],
      texto: "É a peça que mais dá trabalho. O laser enfraquece com os anos e não consegue mais ler o começo do disco.",
      conserto: "Limpe a lente com um cotonete e álcool isopropílico, sem apertar. Se não resolver, o leitor inteiro ainda é vendido novo e troca fácil." },
    { titulo: "O disco gira, mas o jogo não abre", nome: "Capacitor do leitor", falha: "Perdeu a força", peca: "capacitor", tela: "aviso", aviso: ["ERRO AO LER", "O DISCO"],
      texto: "Um capacitor bem pequeno, marcado C705 na placa, ajuda o leitor a ficar firme. Quando ele estraga, parece defeito na lente, mas não é.",
      conserto: "Antes de mexer no ajuste da lente, teste e troque esse capacitor. A peça custa centavos, mas precisa de solda." },
    { titulo: "Nada acende, mesmo com a tomada boa", nome: "Fusível da entrada", falha: "Queimou", peca: "fusivel", tela: "apagado",
      texto: "O fusível fica logo depois da entrada de energia e queima para salvar o resto. Quase sempre a culpa é de uma fonte errada: a certa é de 7,5 volts.",
      conserto: "Um técnico mede o fusível com o multímetro e solda outro igual, de 2 ampères. Confira a etiqueta da fonte antes de ligar de novo." },
    { titulo: "Desliga quando alguém mexe no fio", nome: "Fonte de fora", falha: "Fio partido por dentro", peca: "fonte", tela: "piscando",
      texto: "O fio dobra sempre no mesmo lugar, perto do plugue, e vai se partindo por dentro. Aí o console apaga com qualquer mexida.",
      conserto: "Teste outra fonte de 7,5 volts com o mesmo plugue. Não enrole o fio apertado na hora de guardar." },
    { titulo: "O controle parou de tremer", nome: "Fusível dos controles", falha: "Queimou", peca: "tremor", tela: "controle",
      texto: "A vibração usa uma energia separada, com um fusível só dela. Quando ele queima, o controle funciona, mas não treme em jogo nenhum.",
      conserto: "Teste o controle em outro console. Se lá ele treme, o fusível da placa precisa ser trocado." },
    { titulo: "O disco nem começa a girar", nome: "Chave da tampa", falha: "Não sente a tampa fechada", peca: "chave", tela: "aviso", aviso: ["SEM DISCO"],
      texto: "Uma chavinha avisa que a tampa foi fechada. Suja ou quebrada, ela faz o console achar que a tampa continua aberta.",
      conserto: "Aperte a chave com o dedo e veja se ela volta. Limpe com limpa-contatos ou troque a peça." },
  ],
};
