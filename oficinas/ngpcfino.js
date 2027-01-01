// New Neo Geo Pocket Color, de 1999: mais fino, mais redondo e de plástico transparente.
import original, { criar } from "./ngpc.js";

const [pilhas, , fita, , direcional] = original.defeitos;

export default {
  ...original,
  montar: criar({ medidas: [5.68, 3.32, 1.23], corpo: (k) => k.translucido("#2f78e6", .46, .12), letra: "#dcebff", cor: ["color", "#9fd0ff", false], cantos: [.62, 1.12], pontos: false, folga: .04, etiqueta: ["NEW NEO GEO POCKET COLOR", "DC 3V", "2 PILHAS AA"], semente: 47, verde: "#1f5f74", claro: "#2f86a0" }),
  sobre: "Sete meses depois do primeiro colorido, a SNK lançou este no Japão: 13% menor, mais leve e com som melhor. No plástico azul transparente, dá para ver a placa sem abrir.",
  ficha: [["Lançamento", "Outubro de 1999, só no Japão"], ["Preço", "6.800 ienes"], ...original.ficha.slice(2, 4), ["Mudou", "Menor, mais leve e com som melhor"]],
  dentro: ["De cima para baixo: o cartucho, a frente, a tela, a placa-mãe, a tampa de trás e as pilhas.", "As pilhas são as mesmas duas AA. Para afinar o aparelho, a SNK juntou a placa, a tela e as pilhas quase sem folga."],
  defeitos: [
    { titulo: "Apareceu uma rachadura no canto", nome: "Plástico transparente", falha: "Trincou", peca: "carcaca", tela: null, texto: "O plástico transparente é mais duro que o pintado. Um tombo, ou um parafuso apertado demais, abre uma trinca perto do canto.", conserto: "Não force o parafuso. Uma gota de cola própria para plástico segura a trinca, e existem carcaças novas." },
    { ...direcional, titulo: "O direcional perdeu o estalo" },
    { titulo: "Ele desliga quando eu mexo", nome: "Chave de ligar", falha: "Suja por dentro", peca: "chave", tira: ["frente", "carcaca", "lente"], tela: "piscando", texto: "A chave é pequena e junta poeira. O contato fica fraco, e qualquer toque nela corta a energia.", conserto: "Pingue álcool isopropílico e ligue e desligue várias vezes, sem pilhas. Se não voltar, troque a chave." },
    { titulo: "O som está baixo e rouco", nome: "Alto-falante", falha: "Cone ressecado", peca: "falante", tira: ["frente", "carcaca", "lente"], tela: "mudo", texto: "O alto-falante fica logo atrás dos furinhos e pega poeira e umidade. Com o tempo, o papel dele endurece.", conserto: "Ligue um fone. Se o som sair limpo, troque o alto-falante por um do mesmo tamanho: são só dois fios." },
    { ...pilhas, titulo: "As pilhas vazaram lá dentro" },
    { ...fita, titulo: "A tela ficou cheia de riscos" },
  ],
};
