// Famicom AV: o último Famicom do Japão, com saída de vídeo e controles que saem.
import nes2, { compacto } from "./nes2.js";

const [listras, blocos, , semEnergia, liga, controle] = nes2.defeitos;

export default {
  ...nes2,
  montar: (kit) => compacto(kit, true),
  sobre: "É o irmão japonês do NES 2, também de 1993. Ganhou controles que saem do console e a saída de vídeo do Super Famicom, por isso a imagem é bem melhor. Ficou à venda até 2003.",
  ficha: [["Lançamento", "1993, no Japão"], ["Processador", "Ricoh 2A03, 1,79 MHz"], ["Memória", "2 KB, mais 2 KB de vídeo"], ["Jogo", "Os cartuchos do Famicom"], ["Mudou", "Saída de vídeo e som, controles removíveis e tampa lisa. O microfone do segundo controle sumiu"]],
  dentro: ["De cima para baixo: o cartucho pequeno, a tampa com as duas chaves vermelhas, a blindagem, a placa única e a base.", "A placa é quase a do NES 2. Só que, no lugar da caixinha de antena, há uma tomada de vídeo e som igual à do Super Famicom."],
  defeitos: [
    { titulo: "A TV fica sem imagem", nome: "Saída de vídeo e som", falha: "Pinos gastos ou sujos", peca: "saida", tela: "semsinal",
      texto: "O cabo é o mesmo do Super Famicom, do Nintendo 64 e do GameCube. De tanto trocar de um para o outro, os pinos da tomada afrouxam.",
      conserto: "Limpe a tomada e teste o cabo em outro console. Se só aqui falhar, refaça a solda da tomada na placa." },
    blocos,
    { ...listras, texto: "Também aparecem aqui, mas bem mais fracas que no NES 2. São linhas finas e fixas, que se notam no fundo azul.", conserto: "Um cabo de boa qualidade já ajuda. Quem quer zerar o ruído troca os capacitores e puxa a imagem direto do chip." },
    { ...semEnergia, texto: "O regulador transforma a energia da fonte nos 5 volts dos chips. A fonte certa é a do Famicom ou a do Super Famicom. Outra pode queimar esta peça.", conserto: "Confira a fonte antes de tudo: 10 volts, com o negativo no centro. Depois troque o regulador, um 7805." },
    liga, { ...controle, conserto: "Teste o controle na outra entrada. Se lá funcionar, refaça a solda dos sete pinos desta. Os controles do NES também servem." },
  ],
};
