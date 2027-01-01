// Atari 7800+, de 2024: menor, com saída HDMI e controle sem fio, e ainda aceita os cartuchos antigos.
import original, { criar } from "./atari7800.js";
import { botoes78 } from "../controles-raros.js";

// A placa nova: um chip só faz o trabalho de todos os antigos
function placaNova(k, v, camada) {
  const { caixa, tubo, plastico, metal, hdmi, usb } = k, nivel = camada(.24, -.6, { nome: "Placa-mãe" }), p = k.placa(nivel, 9, 5.5, 0, .1, { semente: 2024, verde: "#1b2f4a", claro: "#2f5076" }), fosco = plastico("#111113", .6);
  p.chip("PRINCIPAL", "FAZ O TRABALHO DOS ANTIGOS", 1.9, 1.9, -1.9, .9, "processador", 4); p.chip("RAM", "", 1.3, .8, .4, .7, "ram", 4); p.chip("MEMÓRIA", "PROGRAMA", 1.5, .9, 2.4, .9, "memoria", 4); p.chip("ENERGIA", "", .6, .6, 3.5, -.7, "regulagem", 4);
  k.encaixe(nivel, 3.2, 0, -1.68, "encaixe", { alto: .62 }); p.usar(0, -1.68, 3.6, 1.2); hdmi(nivel, 2.7, p.T, -2.55, { peca: "hdmi" }); p.usar(2.7, -2.4, .9, .7); usb(nivel, -2.7, p.T, -2.6, { peca: "usb", lado: -1, w: .46 }); caixa(nivel, .5, .2, .5, metal("#cfd3d9", .28), -2.7, p.T, -2.34, "usb", .05); p.usar(-2.7, -2.4, .9, .7);
  [-3.3, 3.3].forEach((x) => { k.nove(nivel, x, .32, 2.98, "entradas"); caixa(nivel, 1.2, .46, .5, fosco, x, p.T, 2.4, "entradas", .04); p.usar(x, 2.5, 1.5, .8); }); [-1.2, -.5, .5, 1.2].forEach((x) => { caixa(nivel, .46, .2, .46, fosco, x, p.T, 2.5, "botoes", .03); tubo(nivel, .12, .18, plastico("#e9e6de", .4), x, p.T + .18, 2.5, "botoes"); p.usar(x, 2.5, .5, .5); });
  [[3.5, .2, .16, .28], [-3.6, -.6, .16, .28], [-3.2, -.6, .16, .28]].forEach((c) => p.capacitor(...c)); k.miudezas(nivel, p, 90);
}
// O receptor do controle sem fio, encaixado na entrada da esquerda
function receptor(k, camada) {
  const q = "receptor", casca = camada(.3, .2, { nome: "Receptor", mover: (n) => [0, 0, n * 1.5] }), preto = k.plastico("#17171a", .5, .06); k.caixa(casca, 1.5, .5, .5, preto, -3.3, .02, 3.02, q, .08); k.caixa(casca, 1.34, .44, .7, preto, -3.3, .05, 3.5, q, .12); k.tubo(casca, .07, .04, k.luz("#5ab0ff", 1.8), -3.7, .49, 3.5, q); k.letreiro(casca, "CX78+", .2, "#e9e6de", -3.1, .5, 3.5, { peso: 800 }).userData.peca = q;
}

export default {
  ...original,
  montar: criar({ faixa: [[["ATARI", 1, 0], ["7800+", .7, .46]], { y: .32, risca: .74, grossa: 20, corpo: 92 }], dentro: placaNova, controles: null, fonte: null, extra: receptor, saida: [2.7, .5, -3.45], porta: undefined, escala: .72, largo: 11.5 }),
  controle: (k, g) => botoes78(k, g, { semFio: true }),
  sobre: "Quase 40 anos depois, a Atari refez o 7800 menor, com saída HDMI e controle sem fio. Ele aceita os cartuchos antigos, do 7800 e do 2600, mas por dentro é outra máquina: um chip moderno imita os dois.",
  ficha: [["Lançamento", "Novembro de 2024"], ["Preço", "130 dólares"], ["Jogo", "Vem com Bentley Bear's Crystal Quest"], ["Controles", "Um, sem fio"], ["Mudou", "Menor, HDMI e um chip que imita os antigos"]],
  dentro: ["Sobrou espaço: a placa de hoje tem um chip principal, a memória e pouca coisa mais. Não há MARIA nem TIA aqui dentro.", "O controle não fala direto com o console. Ele usa um receptor, encaixado na mesma entrada dos controles de 1986."],
  defeitos: [
    { titulo: "Encaixei o cartucho e o jogo veio errado", nome: "Encaixe do cartucho", falha: "Mau contato", peca: "encaixe", tela: "blocos", texto: "Nele o cartucho nunca parece bem preso, e não há tampinha contra a poeira. Um contato falho já estraga o jogo.", conserto: "Limpe o cartucho com álcool isopropílico e encaixe reto, até o fundo. Para tirar, balance de leve para os lados." },
    { titulo: "Este cartucho só dá tela preta", nome: "Memória do programa", falha: "Programa antigo", peca: "memoria", tela: "apagado", texto: "Nem todo cartucho antigo funciona. Muitos só abrem depois que o programa do console é atualizado.", conserto: "Baixe a atualização no site da Atari. Ela é feita por um computador com Windows, segurando RESET ao ligar." },
    { titulo: "Demora demais para abrir o jogo", nome: "Chip principal", falha: "Não é defeito", peca: "processador", tela: "aviso", aviso: ["CARREGANDO..."], texto: "Antes de começar, ele prepara o programa que imita o console antigo. Nos jogos maiores, passa de dez segundos.", conserto: "É só esperar. Se passar de um minuto, desligue, limpe o cartucho e tente de novo." },
    { titulo: "O controle sem fio não responde", nome: "Receptor do controle", falha: "Perdeu a ligação", peca: "receptor", tela: "controle", texto: "O controle conversa com esta pecinha, e não com o console. Se ela se solta, ou se ele descarrega, nada se mexe.", conserto: "Carregue o controle, tire o receptor e encaixe de novo. Depois ligue os dois outra vez." },
    { titulo: "Ele pisca e desliga sozinho", nome: "Entrada de energia", falha: "Falta força", peca: "usb", tela: "piscando", texto: "Na caixa vem só o cabo USB-C, sem o carregador. Ligado na porta USB da TV, pode faltar energia.", conserto: "Ligue o cabo em um carregador de celular, direto na tomada. Se continuar, troque o cabo." },
    { titulo: "A TV diz que está sem sinal", nome: "Saída HDMI", falha: "Mau contato", peca: "hdmi", tela: "semsinal", texto: "Quem puxa o cabo sem cuidado força esta entrada. Com o tempo, a solda dela racha na placa.", conserto: "Teste outro cabo e outra entrada da TV. Se for a peça, uma assistência troca." },
  ],
};
