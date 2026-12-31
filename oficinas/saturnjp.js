// O primeiro Saturn, lançado no Japão em 1994: cinza, com os botões azuis.
import { saturn } from "../controles-novos.js";
import original, { criar } from "./saturn.js";

const [lente, pilha, encaixe, fonte, chave, fita] = original.defeitos;

export default {
  ...original,
  montar: criar({ corpo: "#a4a5ab", faixa: "#26272e", tecla: "#2f6fe0", letra: "#4b4c56", naFaixa: "#dfe2ec", papel: "#2f6fe0" }),
  controle: (k, g) => saturn(k, g, { cor: "#a9aab0", tecla: "#4a4b54", letra: "#3b3c46", azul: "#5f97ea" }),
  sobre: "É o primeiro de todos: saiu no Japão em novembro de 1994, cinza e com botões azuis. Lá ele foi um sucesso: vendeu meio milhão em pouco mais de um mês, na frente do PlayStation.",
  ficha: [["Lançamento", "1994"], ...original.ficha.slice(0, 3), ["Mudou", "É o original japonês. Só a cor e o controle são diferentes"]],
  defeitos: [
    lente,
    { ...pilha, texto: "Os jogos salvos e o relógio dependem de uma pilha de moeda. Como estes são os Saturn mais antigos, a pilha de fábrica já acabou faz muito tempo." },
    { ...encaixe, titulo: "Jogos de fora não rodam", falha: "Bloqueio de região", tela: "aviso", aviso: ["ESTE DISCO NÃO", "SERVE NESTE CONSOLE"], texto: "O Saturn japonês só aceita discos do Japão. Quem comprava jogos de outros países precisava de um cartucho especial neste encaixe.", conserto: "Use um cartucho que libera discos de outras regiões. Limpe os contatos com álcool isopropílico antes de encaixar." },
    { ...fonte, titulo: "Queimou ao ligar na tomada", falha: "Tensão errada", texto: "No Japão a tomada é de 100 volts. Ligado direto em 220, a fonte queima na hora, e em 110 ela esquenta mais do que deveria.", conserto: "Use um transformador de 100 volts. Se já queimou, dá para pôr a fonte de um Saturn vendido no Brasil do mesmo tipo de placa." },
    chave,
    fita,
  ],
};
