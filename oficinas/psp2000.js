// PSP 2000, de 2007, o Slim: mais fino, mais leve, com o dobro de memória e saída para a TV.
import original, { criar, PLACA } from "./psp.js";

const [, direcional, , , , carga] = original.defeitos, FRENTE = ["frente", "borrachas", "tela"];
export const SLIM = { medidas: [7.68, 3.245, .845], ram: ["RAM", "64 MB"], bateria: [1.5, 2.3, .24, ["PSP-S110", "3,6V", "1200 mAh", "LI-ION"]], som: "lados", tv: true };
export const cartao = { titulo: "Não acha o cartão", nome: "Encaixe do Memory Stick", falha: "Contatos sujos", peca: "cartao", tira: FRENTE, tela: "aviso", aviso: ["MEMORY STICK", "NÃO ENCONTRADO"], texto: "Os jogos salvos ficam em um cartãozinho que entra pelo lado. Poeira nos contatos ou uma queda bastam para ele sumir do menu.", conserto: "Tire o cartão, limpe a parte dourada com um pano seco e empurre até o clique. Cartão novo deve ser formatado no próprio PSP." };

export default {
  ...original,
  montar: criar({ ...SLIM, modelo: "PSP-2000", placa: ["#1c5a7c", "#2a7ba6"], cpu: ["CPU", "333 MHz"], semente: 47, cores: { corpo: "brilho:#6fa9d6", costas: "plastico:#74add8", faixa: "metal:#a9cbe4", anel: "metal:#d4d8dd", gatilho: "brilho:#7fb4dc", tecla: "brilho:#8dbde0", letra: "#f4f9fd", nub: "#7f9db4", ponto: "#a9c6da" } }),
  sobre: "A segunda versão emagreceu: pesa 189 gramas, contra 280 da primeira. Ganhou o dobro de memória, para os jogos abrirem mais depressa, e a primeira saída para a TV.",
  ficha: [["Lançamento", "2007"], ["Memória", "64 MB"], ["Peso", "189 gramas"], ["Mudou", "Mais fino e leve, com saída para a TV e alto-falantes ao lado da tela"]],
  dentro: ["Para emagrecer, a bateria ficou menor e as paredes de dentro ficaram mais finas.", "Ao lado da entrada do fone surgiu um encaixe comprido, que leva a imagem para a TV."],
  defeitos: [
    { titulo: "Não percebe o disco", nome: "Gancho branco do leitor", falha: "Quebrou ou saiu do lugar", peca: "gatilho", tira: PLACA, tela: "aviso", aviso: ["NÃO HÁ DISCO", "NO APARELHO"], texto: "Um ganchinho branco dentro do leitor avisa que o disco entrou. Se ele quebra, o PSP age como se não tivesse disco nenhum.", conserto: "Abra a portinha e veja se o gancho está inteiro e no lugar. Se quebrou, o caminho é trocar o leitor, que sai com poucos parafusos." },
    direcional,
    { titulo: "A imagem na TV é pequena", nome: "Saída para a TV", falha: "O jogo não aumenta", peca: "tv", tira: FRENTE, tela: "menor", texto: "Os jogos saem na TV do mesmo tamanho que na telinha, com uma moldura preta em volta. Não é defeito: o PSP não sabe aumentar a imagem do jogo.", conserto: "Use o cabo de cinco pontas, que é o único que mostra os jogos neste modelo. O zoom de algumas TVs ajuda um pouco." },
    { titulo: "A carga dura pouco", nome: "Bateria", falha: "Menor que a antiga", peca: "bateria", tela: "fraco", texto: "A bateria caiu de 1.800 para 1.200 mAh para caber no corpo fino. Nova, ela dá conta. Velha, acaba no meio da fase.", conserto: "A troca não pede ferramenta: abra a tampa e encaixe outra. Baixar o brilho e desligar o Wi-Fi também ajuda." },
    { titulo: "A portinha do disco solta", nome: "Porta do disco", falha: "Travas gastas", peca: "porta", tira: [...PLACA, "lente", "gatilho"], tela: null, texto: "Neste modelo, a porta abre com a unha e fica presa só por dois ganchos de plástico. Eles gastam, e ela passa a abrir no meio do jogo.", conserto: "Limpe os encaixes e feche primeiro o lado da dobradiça. Se não segura mais, a porta inteira é barata e troca sem abrir o resto." },
    carga,
  ],
};
