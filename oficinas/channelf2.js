// Channel F System II, de 1979: a versão da Zircon, sem a tampa fumê e com os controles guardados atrás.
import original, { criar } from "./channelf.js";

export default {
  ...original,
  montar: criar({
    segundo: true, falante: false, sub: "PROGRAMMABLE VIDEO ENTERTAINMENT", pequeno: "System II", tom: { cor: "#57301b", escuro: "#28150b", claro: "#8c5a34" }, semente: 79, verde: "#2b5f7a", claro: "#4488a6",
    chips: [["F3850", "PROCESSADOR", 2.1, .7, -.4, .9, "jogos"], ["F3851", "JOGOS", 2.1, .7, -.4, -.2, "jogos"], ["FCM9101", "VÍDEO", 1.9, .7, -.4, 2.3, "video"], ["FCM9102", "", 1.5, .6, 2.1, -1], ["SL90025", "", 1.2, .5, 1.5, 2.4], ["74LS02", "", 1, .46, 3.2, 2.4], ["74LS32", "", 1, .46, 3.2, 3.2]],
  }),
  sobre: "Em 1979, a Zircon comprou o Channel F e lançou esta versão, mais simples e mais moderna. Os controles passaram a soltar do console e a ficar guardados na parte de trás.",
  ficha: [["Lançamento", "1979, pela Zircon"], ...original.ficha.slice(2, 4), ["Controles", "Dois, agora com plugue"], ["Mudou", "O som passou a sair pela TV"]],
  dentro: ["De cima para baixo: o controle que fica atrás, aberto em dois, a tampa cheia de riscos, as teclas, a placa-mãe e a base. O cartucho sai pela frente.", "A placa ficou mais simples, e o alto-falante foi embora. Os cartuchos continuaram os mesmos, mas só mais seis jogos novos foram lançados."],
  defeitos: [
    { titulo: "Não sai da pergunta G?", nome: "Teclas", falha: "Fio terra solto", peca: "teclas", tela: "escolha", texto: "Ao ligar, o console mostra G? para perguntar qual é o jogo. Se o fio terra das teclas se solta, nenhuma delas responde.", conserto: "Abra o console e solde de novo o fio terra na plaquinha das teclas." },
    { titulo: "O controle não funciona", nome: "Tomadas dos controles", falha: "Contatos escuros", peca: "tomadas", tela: "controle", texto: "Neste modelo os controles têm plugue, e cada pino cuida de um movimento. Com os anos, os pinos escurecem.", conserto: "Limpe os pinos e as tomadas com álcool isopropílico. O controle do Atari até encaixa aqui, mas não funciona." },
    { titulo: "A raquete não volta para o meio", nome: "Haste do botão", falha: "Partiu", peca: "haste", tela: "sozinha", texto: "O botão de três pontas é puxado, apertado e girado o tempo todo. Um dia, a haste que o segura se parte.", conserto: "Use a haste de um controle Video Command, que é da mesma marca e encaixa no lugar." },
    { titulo: "A imagem vem embaralhada", nome: "Chip de vídeo", falha: "Queimou", peca: "video", tela: "blocos", texto: "Neste modelo, um chip feito só para ele cuida da imagem. Quando queima, a tela vira um monte de quadrados.", conserto: "Ele não se fabrica mais. Só dá para trocar pelo chip de outro console igual." },
    { titulo: "Liga e desliga sozinho", nome: "Fio da tomada", falha: "Quebrado por dentro", peca: "forca", tela: "piscando", texto: "O fio dobra sempre no mesmo ponto, na saída do console. Por dentro, ele se parte; por fora, nem aparece.", conserto: "Troque o fio inteiro. Não adianta só enrolar fita: ele leva a energia da parede." },
    { titulo: "A imagem chega cheia de chuvisco", nome: "Saída da TV", falha: "Tomada com folga", peca: "antena", tela: "chuvisco", texto: "O cabo da TV também passou a soltar. De tanto pôr e tirar, a tomada dele fica com folga.", conserto: "Refaça a solda da tomada e use um cabo novo, bem firme." },
  ],
};
