// Nintendo DSi XL, de 2009: o DSi com telas quase do tamanho de um cartão-postal.
import { DS } from "./ds.js";
import original, { dsi } from "./dsi.js";

const [luz, sd, camera, toque, gatilhos, bateria] = original.defeitos;

export default {
  ...original,
  montar: dsi({ fora: "brilho:#5a1524", dentro: "plastico:#7a2a38", fundo: "plastico:#4a1420", moldura: "brilho:#120c0f", tecla: "plastico:#8f3a49", letra: "#f1d9c0" }, { medidas: [7.32, 4, .58, .4], baixo: [3.88, 2.91, DS.baixo[2]], cima: [3.88, 2.91, DS.cima[2]], raio: .36, R: .25, modelo: ["UTL-001", "DC 4,6V  900mA"], energia: ["UTL-003", "1050 mAh"], semente: 59, abxy: ["#f1d9c0"], desce: .34 }),
  sobre: "É o DSi para dividir com quem está do lado: as telas quase dobraram de área e dá para ver de vários ângulos. Vinha com uma caneta grossa, do tamanho de uma caneta de escrever.",
  ficha: [["Lançamento", "2009"], ["Telas", "Duas, de 4,2 polegadas"], ["Peso", "314 gramas, contra 214 do DSi"], ["Mudou", "Telas com quase o dobro da área e uma caneta grande. Por dentro é um DSi"]],
  dentro: ["As camadas são as do DSi, só que maiores. As duas telas tomam quase toda a largura.", "A imagem não ganhou detalhes: são os mesmos pontinhos do DSi, só que maiores. Por isso tudo aparece grande e fácil de ler."],
  defeitos: [
    { ...luz, titulo: "Desliga quando a tampa mexe", nome: "Fita da tela de cima", falha: "Partida na dobradiça", texto: "A tampa grande pesa e puxa mais a fita que passa na dobradiça. Quando ela racha, qualquer movimento da tampa desliga o console." },
    toque,
    { titulo: "Não carrega", nome: "Conector de carga", falha: "Sujo ou com a solda solta", peca: "carga", tira: ["frente", "toque", "borrachas"], tela: "aviso", aviso: ["SEM CARGA", "CONFIRA", "O CARREGADOR"], texto: "O plugue é pequeno e fica na parte de trás. Jogar com o fio esticado força o encaixe, e os contatos entortam ou soltam da placa.", conserto: "Limpe e teste outro carregador de DSi ou de 3DS, que é igual. Se só carrega com o fio torto, é preciso refazer a solda." },
    { titulo: "O som sai baixo ou falha", nome: "Alto-falante", falha: "Fio solto ou cone cansado", peca: "som", tira: ["moldura"], tela: "mudo", texto: "Os dois alto-falantes ficam na tampa, e os fios deles também passam pela dobradiça. Um fio partido cala um dos lados.", conserto: "Teste com fone de ouvido. Se no fone o som é bom, o problema está no alto-falante ou no fio dele, e a peça é barata." },
    gatilhos, sd,
  ],
};
