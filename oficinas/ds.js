// Nintendo DS, de 2004: duas telas, a de baixo sensível ao toque, e o maior sucesso entre os portáteis.
import "../cenas/nintendogs.js";
import comodo from "../comodos/parque.js";
import { duasTelas } from "../pecas-duastelas.js";

/** O que é igual nos quatro modelos do DS. */
export const DS = { jogo: { cena: "nintendogs", t: 1, titulo: "NINTENDOGS", fundo: "#e8604c", cor: "#ffffff" }, baixo: [2.77, 2.08, [0, .5, 1, .5]], cima: [2.77, 2.08, [0, 0, 1, .5]], cpu: ["PROCESSADOR", "CPU NTR"], ram: ["RAM", "4 MB"] };

export default {
  comodo, cena: "nintendogs", legenda: "Nas telas fica assim",
  montar: duasTelas({ ...DS, medidas: [6.76, 3.66, .78, .53], raio: .3, R: .31, nos: [.42, .8], cores: { fora: "metal:#8b919c", dentro: "metal:#8b919c", fundo: "plastico:#33353c", moldura: "brilho:#17181c", tecla: "plastico:#d7dae0", letra: "#3a3f4c" }, modelo: ["NTR-001", "DC 5,2V  320mA"], energia: ["NTR-003", "850 mAh"], liga: "cima", start: "cima", som: "furos", gba: true, fusivel: true, calombo: true, nome: "NINTENDO DS" }),
  sobre: "Duas telas em um portátil só, e uma delas sentia o toque da canetinha. Muita gente estranhou em 2004. Depois vieram o filhote que atende pelo nome e os jogos de memória, e ele foi o console mais vendido da Nintendo até 2026, quando o Switch passou na frente.",
  ficha: [["Lançamento", "2004"], ["Processador", "ARM de 67 MHz e outro de 33 MHz"], ["Memória", "4 MB"], ["Telas", "Duas, de 3 polegadas"], ["Vendidos", "154 milhões, somando os quatro modelos"]],
  dentro: ["Embaixo fica a base: a bateria, a placa-mãe, a tela de toque e os botões. Em cima fica a tampa, com a outra tela e os dois alto-falantes.", "O que liga uma metade na outra é uma fita fina, enrolada dentro da dobradiça. Ela dobra toda vez que o console abre e fecha."],
  defeitos: [
    { titulo: "O toque sai no lugar errado", nome: "Tela de toque", falha: "Suja na beirada ou desregulada", peca: "toque", tira: ["frente", "borrachas"], tela: "toque", texto: "Você encosta a caneta em um ponto e o jogo entende outro. Migalha presa na beirada aperta a tela sem parar, e os anos tiram a regulagem.", conserto: "Passe a ponta de um papel fino em volta da tela para soltar a sujeira. Depois use a opção de calibrar, no menu do console. Se não resolver, a tela de baixo é trocada inteira." },
    { titulo: "A tela de cima apaga", nome: "Fita da tela de cima", falha: "Partida ou fora do encaixe", peca: "fita", tira: ["moldura"], tela: "metade", texto: "A imagem da tampa vem por uma fita fina que passa por dentro da dobradiça. Com anos de abre e fecha, ela racha ou escapa do encaixe.", conserto: "Às vezes basta encaixar a fita de novo na placa. Se ela rachou, troca-se a tela de cima inteira, porque a fita já vem presa nela." },
    { titulo: "Não liga, mesmo carregado", nome: "Fusível", falha: "Queimou para proteger a placa", peca: "fusivel", tira: ["frente", "toque", "borrachas"], tela: "apagado", texto: "A placa tem dois fusíveis do tamanho de um grão de arroz. O F1 cuida da carga e o F2, da bateria. Um curto rápido já queima um deles.", conserto: "Um medidor diz na hora se o fusível está bom. Trocar pede solda fina. Se o novo queimar também, há outra peça ruim na placa." },
    { titulo: "Os botões L e R param de responder", nome: "Chavinhas do L e do R", falha: "Poeira dentro da peça", peca: "gatilhos", tira: ["frente", "toque", "borrachas"], tela: "controle", texto: "As duas chavinhas ficam bem na borda, perto da dobradiça. A poeira do bolso entra por ali, e o clique existe, mas o comando não chega.", conserto: "Assopre com força e aperte várias vezes. Se não voltar, pingue um pouco de álcool isopropílico. A troca precisa de solda." },
    { titulo: "A tampa não para mais aberta", nome: "Dobradiça", falha: "Gasta ou trincada", peca: "dobradica", tira: ["moldura", "fita"], tela: "piscando", texto: "A dobradiça tem uma mola que segura a tampa em dois pontos, com um clique. Quando o plástico em volta trinca, ela fica mole.", conserto: "A mola se compra sozinha. Plástico trincado pede uma carcaça nova, e aí o console é todo desmontado e passado para ela." },
    { titulo: "O console não acha o jogo", nome: "Encaixe do cartão", falha: "Contatos sujos", peca: "cartao", tira: ["frente", "toque", "borrachas"], tela: "aviso", aviso: ["NENHUM CARTÃO", "DE JOGO", "NO CONSOLE"], texto: "O cartão é pequeno e vive solto na mochila. A sujeira dos contatos passa dele para dentro do encaixe.", conserto: "Limpe os contatos dourados do cartão com um cotonete e álcool isopropílico, espere secar e encaixe duas ou três vezes." },
  ],
};
