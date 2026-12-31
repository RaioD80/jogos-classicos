// Game Gear Micro, de 2020: uma miniatura que cabe entre dois dedos.
import { Group, redondo, circulo, comFuros } from "../pecas.js";
import { modernas, etiquetaTecnica, apoiado } from "../pecas-modernas.js";
import original, { rosto, contorno, inteira, LARG, PROF } from "./gamegear.js";

const ALTO = 1.96, F = PROF / 2; // 8 x 4,3 x 2 cm, desenhado grande e encolhido no fim

function montar(kit, _, telaPropria) {
  const { camada, repetir, caixa, tubo, laje, cabo, letreiro, placa, parafusos, plastico, liso, metal, ouro, borracha, gCaixa, gTubo, plano, visor, miudezas } = modernas(kit), cores = { corpo: "#c4202c", tecla: "#1b1b1f", start: "#2458c8", letra: "#fff1ee" };
  const corpo = plastico(cores.corpo, .4, .04), vao = liso("#050506", .95), { pose, pisoEmPe } = apoiado(kit, LARG, PROF, ALTO, { para: [.6, -1] });

  const pilhas = camada(0, -3.6, { nome: "Tampa das pilhas" }), P = "pilhas"; laje(pilhas, redondo(5.1, 2.5, .3, 0, .1), .1, corpo, 0, 0, 0, null, .02); [-.55, .75].forEach((z, i) => { const l = i ? 1 : -1; [[0, 4.2, plastico("#23252b", .4), .53], [l * 1.45, 1.3, plastico("#d98b2b", .36), .535]].forEach(([d, c, m, r]) => { tubo(pilhas, r, c, m, d + c / 2, .66, z, P).rotation.z = Math.PI / 2; }); tubo(pilhas, .17, .18, metal("#d9dde2", .25), l * 2.18 + .09, .66, z, P).rotation.z = Math.PI / 2; });
  const tras = camada(.04, -1.9, { nome: "Tampa traseira" }), C = "contatos", vaga = redondo(5.1, 2.5, .3, 0, .1); laje(tras, comFuros(contorno(0), vaga), .14, corpo, 0, 0, 0, null, .06, 3); laje(tras, comFuros(contorno(0), contorno(.18)), 1.1, corpo, 0, .05, 0, null, .04, 3); laje(tras, comFuros(redondo(5.3, 2.7, .36, 0, .1), vaga), 1, corpo, 0, .08, 0, null, .01); [-1, 1].forEach((l) => [-.55, .75].forEach((z) => { caixa(tras, .05, .7, .8, metal("#cfd3d8", .25), l * 2.5, .3, z, l < 0 ? C : null, .01); })); parafusos(tras, [[-3.5, 1.4], [3.5, 1.4], [-3.4, -1.7], [3.4, -1.7]], .15);

  const nivel = camada(1.16, .3, { nome: "Placa-mãe" }), p = placa(nivel, 7, 3.3, 0, .1, { semente: 52, verde: "#1b2a6a", claro: "#2b3e8c" }); p.chip("PROCESSADOR", "EMULADOR", 1.5, 1.5, -.2, .1, null, 4); p.chip("MEMÓRIA", "4 JOGOS", 1.2, .8, 1.75, .3, "jogos"); p.chip("RAM", "", .9, .6, 1.7, -.7); const U = "usb"; caixa(nivel, .9, .32, .7, metal("#cfd3d9", .22), -1.9, .07, -1.4, U, .08); caixa(nivel, .7, .16, .06, vao, -1.9, .14, -1.74, U, .02); p.usar(-1.9, -1.4, 1.1, .8);
  const B = "borracha"; [[-3.02, -.62, .5], [2.72, .28, .3], [3.22, -.06, .3]].forEach(([x, z, r]) => { tubo(nivel, r, .16, borracha("#4a4c55"), x, .08, z, B, r * .9, .03); tubo(nivel, r * .6, .06, borracha("#6a6c76"), x, .24, z, B); p.usar(x, z, r * 2, r * 2); }); const A = "falante"; tubo(nivel, .62, .16, plastico("#2a2b31", .5), -2.95, .08, .95, A); tubo(nivel, .5, .03, metal("#c3c7cd", .35), -2.95, .25, .95, A); tubo(nivel, .22, .04, plastico("#1a1a1f", .5), -2.95, .27, .95, A); p.usar(-2.95, .95, 1.3, 1.3); miudezas(nivel, p, 30);
  const tela = camada(1.36, 2, { nome: "Tela" }), T = "tela"; caixa(tela, 3, .12, 2.5, metal("#c5cad1", .34), -.04, 0, -.46, null, .03); caixa(tela, 2.8, .06, 2.1, liso("#070709", .08), -.04, .1, -.54, T, .01); inteira(visor(tela, 2.5, 1.88, telaPropria(), -.04, .166, -.54, T)); caixa(tela, 1.6, .02, .5, plastico("#c98a3c", .4), -.04, .04, .98, "fita", .005);
  const frente = camada(1.16, 3.8, { nome: "Frente" }); rosto(kit, frente, ALTO - 1.16, ALTO - 1.22, cores); caixa(frente, 2.3, .34, .1, plastico("#161619", .5), 0, .1, -F + .02, null, .04);

  return { semTv: true, saida: [0, .5, -F], piso: [LARG, PROF], pisoEmPe, pose, largo: 11.8, alto: 7.6, abre: 6.4, centro: 1.9, sobe: 1.5, escala: .6 };
}

export default {
  ...original,
  montar,
  sobre: "Uma miniatura feita para os 60 anos da Sega, vendida só no Japão. Tem 8 centímetros de largura e uma tela menor que uma moeda. São quatro cores, cada uma com quatro jogos. O Columns vem na vermelha.",
  ficha: [["Lançamento", "2020"], ["Tela", "Colorida, de 1,15 polegada"], ["Pilhas", "2 AAA ou cabo USB"], ["Preço", "4.980 ienes"], ["Mudou", "O tamanho. Não usa cartucho: os jogos já vêm dentro"]],
  dentro: ["De cima para baixo: a frente, a tela, a placa, a tampa de trás e a tampa com as duas pilhas.", "Um único chip imita o Game Gear antigo inteiro. Os quatro jogos ficam gravados na memória ao lado dele."],
  defeitos: [
    { titulo: "Não dá para ler as letras", nome: "Tela", falha: "Pequena demais", peca: "tela", tira: ["frente", "carcaca"], tela: null, texto: "Não é defeito, é o tamanho: a tela tem 1,15 polegada. Os textos dos jogos ficam menores que letra de bula.", conserto: "Quem comprou o pacote com as quatro cores ganhou uma lente de aumento que se prende na frente." },
    { titulo: "Só tem quatro jogos", nome: "Memória", falha: "Não aceita outros", peca: "jogos", tela: null, texto: "Não há entrada de cartucho. Cada cor vem com quatro jogos gravados, e não existe loja para baixar outros.", conserto: "Para jogar os outros é preciso ter as outras cores. Os dezesseis jogos ficam divididos entre as quatro." },
    { titulo: "Não liga com as pilhas", nome: "Contatos das pilhas", falha: "Sujos ou frouxos", peca: "contatos", tela: "apagado", texto: "São duas pilhas palito. Se o contato suja ou a pilha entra ao contrário, ele não acende.", conserto: "Confira o lado das pilhas e limpe os contatos com álcool. Tire as pilhas antes de guardar." },
    { titulo: "Tiro o cabo e ele apaga", nome: "Entrada USB", falha: "Não carrega as pilhas", peca: "usb", tela: "apagado", texto: "O cabo USB só alimenta o console na hora. Ele não carrega as pilhas, porque não tem bateria por dentro.", conserto: "Use pilhas recarregáveis e carregue fora dele. Com o cabo, jogue sem pilhas mesmo." },
    { titulo: "O botão não responde", nome: "Borracha dos botões", falha: "Gasta ou suja", peca: "borracha", tela: "controle", texto: "Debaixo de cada botão há uma borracha que encosta na placa. Com botões tão pequenos, qualquer sujeira atrapalha.", conserto: "Abra os quatro parafusos, limpe a borracha e a placa com álcool e espere secar." },
    { titulo: "O som é baixo e chiado", nome: "Alto-falante", falha: "Pequeno demais", peca: "falante", tela: "mudo", texto: "O alto-falante tem o tamanho de um botão de camisa. Em volume alto ele distorce.", conserto: "Use fone de ouvido: a entrada fica na parte de cima." },
  ],
};
