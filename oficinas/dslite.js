// Nintendo DS Lite, de 2006: o mesmo DS, menor, mais leve e com a tela bem mais clara.
import { duasTelas } from "../pecas-duastelas.js";
import original, { DS } from "./ds.js";

export const lite = (cores, extra) => duasTelas({ ...DS, medidas: [6.05, 3.2, .58, .4], raio: .3, R: .25, nos: [.36, .88], cores, modelo: ["USG-001", "DC 5,2V  450mA"], energia: ["USG-003", "1000 mAh"], liga: "lado", start: "lado", som: "furos", gba: true, fusivel: true, mic: 0, semente: 47, desce: .36, ...extra });
const [toque, fita, fusivel, gatilhos] = original.defeitos;

export default {
  ...original,
  montar: lite({ fora: "brilho:#ccd0d9", dentro: "plastico:#cdd1da", fundo: "plastico:#bfc4ce", moldura: "plastico:#949ba8", tecla: "plastico:#dfe2e9", letra: "#5f6576" }),
  sobre: "Um ano e pouco depois do primeiro, a Nintendo refez o DS: menor, mais leve e com as telas bem mais claras. Este branco brilhante virou o DS que quase todo mundo lembra.",
  ficha: [["Lançamento", "2006"], ["Processador", "ARM de 67 MHz e outro de 33 MHz"], ["Telas", "Duas, de 3 polegadas, bem mais claras"], ["Mudou", "Menor, mais leve e com brilho em quatro níveis. As peças e os jogos são os mesmos"]],
  dentro: ["A ordem é a mesma do primeiro DS, só que tudo mais fino. A placa-mãe encolheu e a bateria ficou maior.", "O encaixe comprido na beirada da frente é para os cartuchos de Game Boy Advance. No Lite eles ficam com a ponta para fora."],
  defeitos: [
    { titulo: "A dobradiça trinca do lado direito", nome: "Dobradiça", falha: "Plástico rachado", peca: "dobradica", tira: ["moldura", "fita"], tela: "piscando", texto: "É a marca registrada do Lite: aparece uma rachadura no canto da dobradiça, e um dia a tampa fica pendurada. Em 2006 a Nintendo consertou de graça os que saíram assim.", conserto: "Cola não segura. O caminho é uma carcaça nova, que é barata. O trabalho é passar todas as peças de uma para a outra." },
    { ...toque, titulo: "A caneta risca fora do lugar" },
    { ...fusivel, titulo: "Não carrega ou não liga" },
    gatilhos,
    { ...fita, titulo: "A tela de cima fica branca ou preta" },
    { titulo: "O jogo antigo não abre", nome: "Encaixe do Game Boy Advance", falha: "Contatos sujos", peca: "gba", tira: ["frente", "toque", "borrachas"], tela: "aviso", aviso: ["SEM CARTUCHO", "DE GAME BOY", "ADVANCE"], texto: "Os cartuchos de Game Boy Advance entram pela frente. O encaixe fica aberto quando a pessoa perde a tampinha de plástico, e aí a poeira entra.", conserto: "Limpe os contatos do cartucho com álcool isopropílico e encaixe algumas vezes. E guarde a tampinha: ela protege o encaixe." },
  ],
};
