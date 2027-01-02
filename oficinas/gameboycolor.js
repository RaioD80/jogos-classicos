// Game Boy Color, de 1998, no roxo transparente que deixa ver a placa.
import original from "./gameboy.js";
import { criar } from "./gameboypocket.js";

const [, , pilhasVelhas, mudo] = original.defeitos;

export default {
  ...original,
  montar: criar({
    medidas: [3.55, 6.07, 1.25], corpo: ["#a78cf0", .27], lente: "#0c0c10", tecla: "#1a1a20", inclinado: false, aa: true, infra: true, furos: true, barriga: .16, verde: "#2a6a52", claro: "#3f8d70", etiqueta: ["CGB-001", "DC 3V  0,6W"], cartucho: { cena: "tetriscor", titulo: "TETRIS DX", fundo: "#101018", cor: "#26262c" },
    marca: ({ letreiro }, z) => { letreiro("GAME BOY", .2, "#e9e9f2", -.46, z, { peso: 800, italico: true }); ["C#ff3f78", "O#7a6cff", "L#9be03f", "O#ffd23a", "R#2fc6d8"].forEach((s, i) => letreiro(s[0], .2, s.slice(1), .32 + i * .21, z, { peso: 800 })); },
    chips: (p, z) => { p.chip("PROCESSADOR", "CPU CGB", 1, 1, -.1, z - .15, null, 4); p.chip("RAM", "32 KB", .8, .44, .55, z + .66); p.chip("SOM", "", .46, .34, -.95, z + .66); [[-1.1, z - .75, .11, .2], [-1.1, z + .1, .11, .2], [.85, z - .75, .1, .18]].forEach((c) => p.capacitor(...c)); },
  }),
  cena: "tetriscor",
  sobre: "Em 1998 o Game Boy ganhou cores, até 56 ao mesmo tempo, e continuou rodando os cartuchos antigos. O roxo transparente virou a cara dele: dá para ver a placa sem abrir.",
  ficha: [["Lançamento", "1998"], ["Processador", "Sharp de 8,39 MHz"], ["Memória", "32 KB"], ["Mudou", "Tela colorida, o dobro da velocidade e uma janelinha de infravermelho"]],
  dentro: ["De cima para baixo: o cartucho, a frente, as borrachas dos botões, a tela, a placa-mãe, a tampa de trás e as pilhas.", "O chip principal junta o processador, o vídeo e o som. No alto da placa fica o sensor de infravermelho, que troca dados com outro Color sem cabo."],
  defeitos: [
    { ...mudo, titulo: "O som sai baixo ou rouco", falha: "Ressecou com o tempo", tira: ["frente", "borrachas", "tela"], texto: "É a queixa mais comum dele. O alto-falante é pequeno, fica bem atrás dos furinhos e pega poeira e umidade. O som fica baixo, rouco ou some.", conserto: "Ligue um fone. Se o som sair limpo, o alto-falante é que está ruim. A troca é barata: são só dois fios." },
    { titulo: "O console não liga mais", nome: "Chave de ligar", falha: "Suja ou gasta", peca: "chave", tira: ["frente", "borrachas", "tela"], tela: "apagado", texto: "A chave de ligar junta sujeira e, com pilha vazada por perto, enferruja por dentro. A luzinha nem acende.", conserto: "Limpe com álcool isopropílico e deslize várias vezes. Se não voltar, dá para soldar uma chave nova no lugar." },
    { titulo: "A tela é escura demais", nome: "Tela", falha: "Não tem luz própria", peca: "tela", tira: ["frente", "borrachas"], tela: "fraco", texto: "As cores só aparecem bem perto de uma janela ou de uma lâmpada. Muita gente comprava uma luzinha de encaixar para jogar à noite.", conserto: "Isso é normal nele. Hoje existem telas novas, com luz, que cabem no mesmo lugar." },
    { ...pilhasVelhas, tela: "piscando", titulo: "Desliga quando balança", texto: "As pilhas ficam presas por molinhas de metal. Com ferrugem ou mola cansada, qualquer balanço corta a força e o jogo se perde." },
    { titulo: "A troca sem fio não funciona", nome: "Infravermelho", falha: "Só funciona de perto", peca: "infra", tira: ["frente", "borrachas", "tela"], tela: "aviso", aviso: ["SEM CONTATO", "CHEGUE MAIS", "PERTO"], texto: "Dois consoles trocam dados por uma luz invisível, como a do controle da TV. Se não estão bem de frente um para o outro, a troca falha.", conserto: "Ponha os dois quase encostados, no mesmo nível, longe do sol forte. Limpe a janelinha escura do alto." },
    { ...original.defeitos[1], tela: "riscado", titulo: "O jogo aparece embaralhado", texto: "Com os contatos sujos, o console lê o cartucho pela metade. A imagem sai toda trocada, ou o jogo trava logo na abertura." },
  ],
};
