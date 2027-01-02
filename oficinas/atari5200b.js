// Atari 5200 de duas entradas, de 1983: mais simples, com a fonte ligada direto nele.
import original, { criar } from "./atari5200.js";

export default {
  ...original,
  montar: criar({ entradas: [-2.5, 1.9], direta: true, semente: 83, verde: "#2b5f86", claro: "#4a86b0" }),
  sobre: "Em 1983, a Atari simplificou o 5200: duas entradas de controle em vez de quatro, a fonte ligada direto nele e uma caixinha de antena comum. O encaixe também mudou, para aceitar um adaptador que roda os jogos do Atari 2600.",
  ficha: [["Lançamento", "1983, nos Estados Unidos"], ["Preço", "199 dólares"], ...original.ficha.slice(2, 4), ["Mudou", "Duas entradas, fonte direta e adaptador do 2600"]],
  dentro: ["A carcaça é quase a mesma, com o porta-controles atrás. Na placa, sobraram duas tomadas de controle na frente e apareceu uma de força atrás.", "Alguns dos últimos 5200 de quatro entradas já vinham com parte das mudanças. Eles têm um asterisco no número de série."],
  defeitos: [
    { titulo: "O atirador treme parado", nome: "Medidores da alavanca", falha: "Gastos", peca: "pots", tela: "treme", texto: "São duas peças azuis que giram com a alavanca e dizem onde ela está. Gastas, elas mudam de ideia o tempo todo.", conserto: "Pingue limpa-contatos e gire cada uma várias vezes. Se continuar tremendo, troque as duas." },
    { titulo: "Aperto o botão e nada liga", nome: "Botão de ligar", falha: "Gastou", peca: "liga", tela: "apagado", texto: "O mesmo botão liga e desliga o console, e cada toque gasta um pouco a chave que fica na placa.", conserto: "Limpe a chave por dentro com limpa-contatos. Se não voltar, troque por uma nova do mesmo tamanho." },
    { titulo: "Sem som, e o controle não responde", nome: "Chip de som e controles", falha: "Queimou", peca: "pokey", tela: "mudo", texto: "O POKEY faz duas coisas de uma vez: toca o som e lê a alavanca e as teclas. Por isso os dois param juntos.", conserto: "Troque o POKEY. Ele é o mesmo dos computadores da Atari, e por isso ainda se acha." },
    { titulo: "O jogo aparece embaralhado", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "riscado", texto: "O encaixe fica aberto para cima, e a poeira cai direto nele. Com um contato ruim, a imagem sai toda riscada.", conserto: "Limpe o cartucho e o encaixe com álcool isopropílico. Guarde o console com um cartucho dentro, para não entrar pó." },
    { titulo: "A imagem chega fraca e sem cor", nome: "Caixinha da imagem", falha: "Fora do ponto", peca: "antena", tela: "fraco", texto: "Esta caixa de metal transforma o jogo em um canal de TV. Com o tempo ela sai do ponto, e a TV pega mal.", conserto: "Há um ajuste só, no furinho de cima. Gire bem devagar, com uma chave de plástico, olhando a TV." },
    { titulo: "Desliga se eu mexer no fio", nome: "Tomada da fonte", falha: "Solda rachada", peca: "tomada", tela: "piscando", texto: "Neste modelo a fonte entra direto no console. Cada puxão no fio força a solda, até ela rachar.", conserto: "Abra o console e refaça a solda da tomada. É barato, e dura anos." },
  ],
};
