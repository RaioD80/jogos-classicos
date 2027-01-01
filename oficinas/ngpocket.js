// Neo Geo Pocket, de 1998: o primeiro, menor e sem cor.
import original, { criar } from "./ngpc.js";

const [pilhas, relogio] = original.defeitos;

export default {
  ...original,
  montar: criar({ medidas: [5.55, 3.36, 1.16], corpo: "#989da6", letra: "#4b4f58", cor: null, pilha: [.24, 2.02], cena: "soldadopb", fundo: "#3a3d40", etiqueta: ["NEO GEO POCKET", "DC 3V", "2 PILHAS AAA"], semente: 45 }),
  cena: "soldadopb",
  sobre: "O primeiro portátil da SNK só saiu no Japão, em 1998, e mostrava oito tons de cinza. Vendeu pouco e durou meses: logo veio o modelo colorido, que também roda os jogos dele.",
  ficha: [["Lançamento", "Outubro de 1998, só no Japão"], ["Preço", "7.800 ienes"], ["Tela", "Oito tons de cinza, sem luz própria"], ["Pilhas", "Duas AAA, para umas 40 horas, e uma de relógio"], ["Mudou", "É menor e mais fino que o colorido"]],
  dentro: ["De cima para baixo: o cartucho, a frente, a tela, a placa-mãe, a tampa de trás e as pilhas.", "As pilhas são mais finas que as do modelo colorido. Por isso ele é o mais baixinho dos três."],
  defeitos: [
    { titulo: "O jogo novo não abre nele", nome: "Cartucho", falha: "Só para o colorido", peca: "cartucho", tela: "aviso", aviso: ["SÓ RODA NO", "MODELO", "COLORIDO"], texto: "Quase 40 jogos do modelo colorido rodam aqui, em cinza. Alguns poucos não abrem: foram feitos só para o aparelho novo.", conserto: "Não é defeito. Antes de comprar um cartucho, procure o nome dele numa lista de jogos que servem nos dois." },
    { titulo: "Uma mancha escura cresce na tela", nome: "Tela", falha: "Película envelhecida", peca: "tela", tira: ["frente", "carcaca", "lente"], tela: "pelicula", texto: "A tela tem uma película fina colada por cima. Com os anos e o calor, a cola estraga e a mancha avança das beiradas para o meio.", conserto: "Com paciência, dá para tirar a película velha e colar uma nova. Guarde o portátil longe do sol." },
    { ...pilhas, titulo: "Coloquei pilhas e ele não liga", texto: "As pilhas palito vazam quando ficam esquecidas lá dentro. A ferrugem cobre o metal, e a energia não passa mais." },
    { titulo: "A tampa das pilhas sumiu", nome: "Tampa das pilhas", falha: "Perdida", peca: "tampa", tela: "piscando", texto: "É a peça que mais falta nos aparelhos usados. Sem ela as pilhas balançam, e o jogo se apaga no meio.", conserto: "Procure uma tampa avulsa, ou feita em impressora 3D. Até lá, uma fita adesiva segura as pilhas." },
    { titulo: "Aperto o A e ele não pula", nome: "Contatos dos botões", falha: "Sujos", peca: "trilhas", tira: ["frente", "carcaca", "lente", "tela"], tela: "controle", texto: "Embaixo de cada botão há uma borracha, que encosta nestes desenhos dourados. Com poeira no meio, o toque falha.", conserto: "Limpe os dois lados com álcool isopropílico. Cuide bem da borracha: uma nova é difícil de achar." },
    relogio,
  ],
};
