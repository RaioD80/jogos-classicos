// PS Vita Slim, de 2013: mais fino e mais leve, com tela LCD, entrada de celular e uma memória pequena por dentro.
import original, { criar, PLACA } from "./vita.js";

const [cartao, alavanca] = original.defeitos, FRENTE = ["frente", "borrachas", "tela"];

export default {
  ...original,
  montar: criar({
    medidas: [8.35, 3.87, .68], cores: { corpo: "plastico:#dddcd7", costas: "plastico:#dddcd7", anel: "plastico:#c3c5c9", fundo: "plastico:#d3d3cf", gatilho: "plastico:#c9cacb", tecla: "plastico:#e6e5e0", letra: "#5b606a", marca: "#4b4f59" },
    modelo: "PCH-2000", placa: ["#1c4f7c", "#2a72a6"], semente: 61, lcd: true, vidro: true, redondas: true, micro: true, interna: true,
  }),
  sobre: "Dois anos depois, o Vita emagreceu: pesa 219 gramas, contra 260 do primeiro, e a bateria dura cerca de uma hora a mais. Em troca, a tela OLED virou uma LCD comum.",
  ficha: [["Lançamento", "2013 no Japão, 2014 no resto do mundo"], ["Tela", "LCD de 5 polegadas, com toque"], ["Memória", "512 MB, e mais 1 GB para guardar jogos"], ["Peso", "219 gramas"], ["Mudou", "Mais fino e leve, com bateria maior em horas e carregador de celular"]],
  dentro: ["A tela LCD precisa de uma luz branca atrás. Ela fica em uma fileira de luzinhas na beirada de baixo.", "Na placa apareceu um chip de 1 GB, para salvar os jogos sem comprar o cartão."],
  defeitos: [
    { titulo: "Não carrega no computador", nome: "Entrada micro USB", falha: "Recebe pouca energia", peca: "carga", tira: FRENTE, tela: "apagado", texto: "O cabo agora é igual ao dos celulares da época. Só que a entrada do computador pode ser fraca demais, e a bateria não sobe.", conserto: "Use um carregador de celular na tomada. Se nem assim carrega, olhe a entrada: a micro USB é fininha e entorta quando o cabo entra virado." },
    { titulo: "Memória cheia", nome: "Memória de dentro", falha: "Só 1 GB", peca: "memoria", tira: FRENTE, tela: "aviso", aviso: ["MEMÓRIA CHEIA"], texto: "Ele já vem com 1 GB guardado na placa. Dá para salvar o progresso e guardar um jogo pequeno. Persona 4 Golden inteiro não cabe.", conserto: "Para baixar jogos, ainda é preciso comprar o cartão da Sony. Apagar fotos e demonstrações libera um pouco de espaço." },
    { titulo: "As cores parecem mais fracas", nome: "Tela LCD", falha: "O preto vira cinza", peca: "tela", tira: ["frente", "borrachas"], tela: "lavado", texto: "A tela nova é mais barata e gasta menos, mas a luz de trás fica sempre acesa. Ao lado do primeiro Vita, o preto parece cinza escuro.", conserto: "Não é defeito. Suba o brilho nas configurações. A vantagem é que ela não fica com as manchas da OLED." },
    { ...alavanca, falha: "Molhou ou gastou", texto: "A fita fininha que liga a alavanca na placa não gosta de suor nem de bebida derramada. Ela falha, e o jogo acha que você está empurrando.", conserto: "Abra as costas, que têm só quatro parafusos, e veja se a fita está seca e bem encaixada. Se não resolver, a alavanca é vendida separada." },
    { titulo: "A luz laranja pisca e ele não liga", nome: "Bateria", falha: "Descarregou demais", peca: "bateria", tira: PLACA, tela: "apagado", texto: "Guardado por muito tempo, ele gasta até a última gota. Aí a luz só pisca quando você liga o carregador.", conserto: "Deixe na tomada por algumas horas antes de desistir. Se a luz continuar piscando, a bateria precisa ser trocada, e ela sai sem solda." },
    cartao,
  ],
};
