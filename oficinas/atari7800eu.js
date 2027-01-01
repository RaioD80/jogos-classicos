// Atari 7800 da Europa, de 1987: arco-íris mais largo, controles com direcional e um jogo já na memória.
import original, { criar, fonteAntiga } from "./atari7800.js";
import { BOTOES78, botoes78, corpoBotoes78, tampaBotoes78 } from "../controles-raros.js";

export default {
  ...original,
  montar: criar({ faixa: [[["ATARI 7800", 1, 0]], { y: .36, risca: .76, grossa: 34, corpo: 100 }], expansao: false, cores: { asteroids: true, semente: 87 }, controles: [.4, corpoBotoes78, tampaBotoes78, BOTOES78, "borrachas"], fonte: (k, fora) => fonteAntiga(k, fora, "220V 50Hz") }),
  controle: (k, g) => botoes78(k, g),
  sobre: "Na Europa, o 7800 chegou em 1987 com três novidades: um controle parecido com o do Nintendinho, um arco-íris mais largo e o Asteroids na memória. É só ligar sem cartucho que o jogo começa.",
  ficha: [["Lançamento", "1987, na Europa"], ["Jogo", "Asteroids já na memória"], ...original.ficha.slice(2, 4), ["Mudou", "Controle com direcional e dois botões"]],
  dentro: ["A placa é quase a mesma do americano. Muda o chip de abertura, que aqui guarda também o Asteroids, e falta a porta de expansão.", "Cartucho europeu não abre no 7800 americano: o console de lá procura uma senha que esses jogos não têm."],
  defeitos: [
    { titulo: "Os cozinheiros vêm, e eu não jogo nada", nome: "Borrachas do controle", falha: "Gastas", peca: "borrachas", tela: "semtiro", texto: "Embaixo de cada botão há uma borracha com uma pastilha escura, que fecha o contato. Gasta ou suja, ela não fecha mais.", conserto: "Abra o controle e limpe a placa com álcool isopropílico. Se não bastar, troque as borrachas." },
    { titulo: "O jogo fica parado e não volta", nome: "Botão de pausa", falha: "Ficou preso", peca: "pausa", tela: "parado", texto: "No 7800, a pausa fica no console, e não no controle. Se a chavinha suja e gruda, o jogo para e não continua.", conserto: "Aperte várias vezes com um pouco de limpa-contatos. Se continuar presa, troque só a chavinha." },
    { titulo: "Aperto o botão e ele não desliga", nome: "Transistor da força", falha: "Em curto", peca: "transistor", tela: null, texto: "O botão só dá a ordem. Quem corta a energia é este transistor, ao lado da tomada. Em curto, ele deixa tudo ligado.", conserto: "Tire a fonte da parede ao parar de jogar. Trocar o transistor resolve de vez, e a peça é barata." },
    { titulo: "Não liga, nem a luz vermelha acende", nome: "Regulador de energia", falha: "Queimou", peca: "regulador", tela: "apagado", texto: "Ele baixa os 9 volts da fonte para os 5 que os chips usam. Trabalha quente e, quando queima, nada mais liga.", conserto: "Meça a saída dele: tem que dar 5 volts. A peça, a 7805, está em qualquer loja de eletrônica." },
    { titulo: "O jogo aparece todo embaralhado", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "riscado", texto: "Com sujeira nos contatos, o console lê o jogo errado. A tela fica preta ou aparece toda riscada.", conserto: "Passe álcool isopropílico no cartucho e no encaixe. Ponha e tire algumas vezes, com o console desligado." },
    { titulo: "Nenhum dos dois controles responde", nome: "Chip dos controles", falha: "Parou", peca: "riot", tela: "controle", texto: "O 6532 lê para que lado os dois controles apontam. Se ele falha, o jogo abre, mas ninguém sai do lugar.", conserto: "Teste antes com outro controle. Se for o chip, serve o 6532 de um Atari 2600 quebrado." },
  ],
};
