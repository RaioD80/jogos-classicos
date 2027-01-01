// Vectrex da Milton Bradley, de 1983: o mesmo console com outra marca, vendido também na Europa.
import original, { criar } from "./vectrex.js";

export default {
  ...original,
  montar: criar({ marca: "MB", tinta: "#8fb6f2", semente: 83, verde: "#2b5f8a", claro: "#4a86b4", volts: "220V" }),
  sobre: "Em 1983, a Milton Bradley, famosa pelos jogos de tabuleiro, já era a dona da marca e levou o Vectrex para a Europa. Por fora, muda só o nome no canto. O preço caiu de 199 para 150 e depois para 100 dólares, mas a crise dos videogames foi mais forte.",
  ficha: [["Lançamento", "1983, na Europa"], ["Preço", "Caiu até 100 dólares"], ...original.ficha.slice(2, 5), ["Mudou", "A marca e, na Europa, a força de 220 volts"]],
  dentro: ["Por dentro é o mesmo console: a placa de força em pé na esquerda, o tubo no meio e a placa-mãe deitada embaixo. Só o transformador muda, por causa dos 220 volts.", "A Milton Bradley perdeu mais de 31 milhões de dólares com ele. Em 1984, o Vectrex saiu das lojas."],
  defeitos: [
    { titulo: "As linhas tremem e não se encontram", nome: "Botões de ajuste", falha: "Sujos por dentro", peca: "pots", tela: "solta", texto: "Estas três peças azuis acertam o tamanho e o lugar do desenho. Com poeira dentro, o ajuste falha, e as linhas saem tortas.", conserto: "Com o console desligado, pingue limpa-contatos e gire cada um várias vezes. Depois acerte a imagem de novo." },
    { titulo: "A imagem vai e volta", nome: "Conector de quatro fios", falha: "Mau contato", peca: "conector", tela: "piscando", texto: "Quatro fios ligam a placa de força à placa-mãe. Se um deles folga, a tela apaga, mesmo com o som tocando.", conserto: "Limpe o conector e refaça a solda dos quatro pinos." },
    { titulo: "O cartucho só mostra rabiscos", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "rabiscos", texto: "O cartucho entra pelo lado direito. Com os contatos escuros, o console lê tudo errado, e o raio sai riscando a tela.", conserto: "Limpe o cartucho com álcool isopropílico. Sem cartucho, o Mine Storm tem que aparecer: se aparecer, o resto está bom." },
    { titulo: "O controle só funciona se mexer no fio", nome: "Fio enrolado", falha: "Quebrado por dentro", peca: "fio", tela: "controle", texto: "O fio estica e encolhe a cada partida. Por dentro, os fiozinhos se partem, quase sempre perto do plugue.", conserto: "Corte a parte ruim e solde de novo, ou troque o fio por outro de nove vias." },
    { titulo: "O desenho encolheu na tela", nome: "Capacitores da placa de força", falha: "Secaram", peca: "filtros", tela: "menor", texto: "Eles seguram a energia que empurra o raio. Secos, o raio perde a força e não chega mais até a borda.", conserto: "Troque todos de uma vez. Existem kits prontos só para o Vectrex." },
    { titulo: "As linhas estão fracas e apagadas", nome: "Tubo de imagem", falha: "Gasto pelo uso", peca: "tubo", tela: "fraco", texto: "Depois de muitas horas, o tubo perde o brilho. Se alguém deixou a mesma imagem por dias, ela também fica marcada no vidro.", conserto: "Aumente o brilho no botão de trás. Se não bastar, só um tubo de outro Vectrex resolve." },
  ],
};
