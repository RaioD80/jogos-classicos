// INTV System III: o corpo do primeiro Intellivision em preto e prata, com uma luz de ligado.
import { intellivision } from "../controles-antigos.js";
import original, { montarCom } from "./intellivision.js";

const PRETO = { corpo: "#1c1c20", escuro: "#0c0c0e", tecla: "#c3c7cc", brilho: "#ffffff", letra: "#17171a", disco: "#cfd3d8" };

export default {
  ...original,
  montar: montarCom({ corpo: "#1d1d21", escuro: "#101013", chapa: ["#d6d9dd", "#a4a9b0", "#c6cacf"], tinta: "#17171a", madeira: false, controle: PRETO, luzinha: true, nome: ["INTV CORPORATION", "INTV SYSTEM III", "Intelligent Television"] }),
  controle: (k, g) => intellivision(k, g, PRETO),
  sobre: "Em 1984 a Mattel saiu dos videogames. Um executivo dela comprou a marca e o que sobrou nos galpões, abriu a INTV Corporation e continuou vendendo, muito por correio. Este foi o primeiro modelo da empresa nova.",
  ficha: [["Lançamento", "1985"], ...original.ficha.slice(2, 4), ["Mudou", "Preto e prata, com uma luz de ligado"]],
  dentro: ["De cima para baixo: o controle aberto, a tampa, o cartucho, a placa-mãe, a fonte e a base.", "Por dentro é o Intellivision de 1980, montado com peças que a Mattel deixou nos galpões. De novo, só a luz que avisa que ele está ligado."],
  defeitos: [
    { titulo: "O disco não vira para um lado", nome: "Folha de contatos", falha: "Trilhas gastas", peca: "folha", tela: "controle", texto: "Embaixo do disco há dezesseis contatos em roda. Quando um deles racha, o canhão não anda mais naquela direção.", conserto: "Abra os quatro parafusos do controle e troque a folha. A nova é igual nos três modelos." },
    { titulo: "Chia e perde a imagem", nome: "Caixa da antena", falha: "Encaixe frouxo", peca: "antena", tela: "borrado", texto: "É esta caixinha de metal que transforma a imagem em um canal de TV. O plugue do cabo afrouxa depois de tanto entrar e sair.", conserto: "Aperte o anel do encaixe com um alicate fino e troque o cabo por um novo, blindado." },
    { titulo: "Não liga", nome: "Cabo entre a fonte e a placa", falha: "Mau contato", peca: "fita", tela: "apagado", texto: "É o mesmo cabo de oito fios do primeiro modelo, com o mesmo problema: o encaixe escurece e a energia não passa.", conserto: "Tire, limpe os contatos e recoloque. Se não firmar, solde os fios na placa." },
    { titulo: "Ele liga e desliga sozinho", nome: "Regulador", falha: "Esquenta demais", peca: "regulador", tela: "piscando", texto: "Ele segura a energia em 5 volts e joga o resto fora em calor. Com a pasta térmica seca, esquenta até desligar.", conserto: "Limpe o dissipador e passe pasta térmica nova. Se continuar, troque o regulador." },
    { titulo: "Faixas escuras sobem pela tela", nome: "Capacitores", falha: "Secaram com o tempo", peca: "capacitores", tela: "zumbido", texto: "As peças já tinham alguns anos de galpão quando ele foi montado. Hoje os capacitores passam dos quarenta.", conserto: "Troque todos os capacitores da placa da fonte por novos do mesmo valor." },
    { titulo: "O jogo fica sem som", nome: "Chip de som", falha: "Queimou", peca: "som", tela: "mudo", texto: "Este chip faz a música e os tiros em três vozes. Ele também lê os controles, então às vezes os dois param juntos.", conserto: "Troque o AY-3-8914 por um tirado de outro Intellivision." },
  ],
};
