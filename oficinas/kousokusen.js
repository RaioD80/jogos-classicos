// Kousokusen, de 1983: o Vectrex vendido no Japão pela Bandai.
import original, { criar } from "./vectrex.js";

export default {
  ...original,
  montar: criar({ marca: "BANDAI", nome: "KOUSOKUSEN", tinta: "#f0f2f8", semente: 54, verde: "#3a7a5a", claro: "#58a07a", volts: "100V" }),
  sobre: "No Japão, o Vectrex virou Kousokusen, a nave da velocidade da luz. A Bandai lançou em julho de 1983 por 54.800 ienes. No mesmo mês saiu o Famicom, o Nintendinho japonês, que custava quase quatro vezes menos. Poucos compraram, e hoje ele é bem raro.",
  ficha: [["Lançamento", "27 de julho de 1983, no Japão"], ["Preço", "54.800 ienes"], ...original.ficha.slice(2, 5), ["Mudou", "O nome, a marca e a força de 100 volts"]],
  dentro: ["É o mesmo aparelho dos Estados Unidos, com as mesmas placas e o mesmo tubo. O que muda é o transformador, feito para os 100 volts do Japão.", "Em 2026, mais de 40 anos depois, uma miniatura do Kousokusen apareceu em uma campanha de financiamento coletivo."],
  defeitos: [
    { titulo: "Queimou ao ligar na tomada daqui", nome: "Transformador", falha: "Feito para 100 volts", peca: "trafo", tela: "apagado", texto: "No Japão, a tomada tem 100 volts. Em 127 ele esquenta demais, e em 220 queima na hora.", conserto: "Troque pelo transformador do modelo americano. Se ainda funciona, use sempre um conversor para 100 volts." },
    { titulo: "A nave gira sozinha", nome: "Alavanca", falha: "Saiu do centro", peca: "alavanca", tela: "girando", texto: "Duas peças de girar medem para onde a alavanca vai. Quando se gastam, o meio sai do lugar, e a nave roda sem parar.", conserto: "Limpe as duas com limpa-contatos e acerte o centro. Se não parar no meio, troque as duas." },
    { titulo: "Tem som, mas a tela fica escura", nome: "Transformador do tubo", falha: "Queimou", peca: "alta", tela: "sosom", texto: "Ele transforma poucos volts nos milhares que acendem o tubo. Sem ele, o jogo roda no escuro.", conserto: "É serviço de técnico, por causa da energia alta. A peça vem de outro Vectrex ou de um fabricante de reposição." },
    { titulo: "Liga e desliga sozinho", nome: "Botão de ligar e volume", falha: "Gasto", peca: "chave", tela: "piscando", texto: "O mesmo botão liga o console e aumenta o som. Por isso é girado toda hora, e a chave de dentro dele se cansa.", conserto: "Limpe com limpa-contatos. Se continuar falhando, troque o botão por um igual, com chave." },
    { titulo: "O jogo ficou sem som", nome: "Alto-falante", falha: "Cone rasgado", peca: "som", tela: "mudo", texto: "O cone é de papel. Com o calor do tubo logo ao lado, ele resseca e rasga.", conserto: "Troque por um alto-falante do mesmo tamanho e com a mesma resistência, que vem escrita atrás dele." },
    { titulo: "As cores do jogo sumiram", nome: "Película colorida", falha: "Riscada e rachada", peca: "pelicula", tela: null, texto: "A tela é em preto e branco. Toda a cor vem desta folha de plástico, e cada jogo tinha a sua. Muitas se perderam.", conserto: "Limpe só com pano macio e água. Há quem imprima folhas novas em filme transparente, com o mesmo desenho." },
  ],
};
