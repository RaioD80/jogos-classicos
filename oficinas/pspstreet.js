// PSP Street, de 2011: o mais barato, vendido só na Europa e vizinhança. Fosco, sem Wi-Fi e com som de um lado só.
import original, { criar } from "./psp.js";
import { SLIM, cartao } from "./psp2000.js";

const [lente, direcional] = original.defeitos, FRENTE = ["frente", "borrachas", "tela"];

export default {
  ...original,
  montar: criar({ ...SLIM, medidas: [7.84, 3.34, .98], modelo: "PSP-E1000", placa: ["#234a3c", "#356b57"], cpu: ["CPU", "333 MHz"], semente: 61, inicio: "PS", quadradas: true, anelFino: true, wifi: false, fixa: true, tv: false, som: "um", bateria: [1.5, 2.2, .28, ["PSP-E100", "3,7V", "925 mAh", "LI-ION"]], cores: { corpo: "fosco:#26272c", costas: "fosco:#232428", faixa: "fosco:#1c1d21", anel: "fosco:#33343a", gatilho: "fosco:#2b2c31", tecla: "plastico:#303138", letra: "#b9bdc7", nub: "#3a3b42", ponto: "#55575f" } }),
  sobre: "No fim da vida do PSP, a Sony fez um modelo de 99 euros para a Europa. Ele perdeu o brilho, a internet sem fio e um dos alto-falantes, e ainda roda os mesmos discos.",
  ficha: [["Lançamento", "2011, na Europa"], ["Memória", "64 MB"], ["Preço", "99 euros"], ["Mudou", "Plástico fosco, sem Wi-Fi, som de um lado só e bateria que não sai"]],
  dentro: ["É um PSP com menos peças. O lugar do Wi-Fi continua na placa, só que vazio.", "A bateria mora atrás da tampa parafusada, e não em uma gavetinha como nos outros."],
  defeitos: [
    { titulo: "Não entra na internet", nome: "Lugar do Wi-Fi", falha: "Veio vazio de fábrica", peca: "vazio", tira: FRENTE, tela: "aviso", aviso: ["SEM WI-FI", "NESTE MODELO"], texto: "Para custar menos, a Sony tirou o Wi-Fi. Não dá para jogar com um amigo ao lado nem baixar nada direto no aparelho.", conserto: "Não tem como pôr depois. Jogos comprados passam pelo computador ou por um PlayStation 3, com um cabo." },
    { titulo: "O som sai de um lado só", nome: "Alto-falante", falha: "Só existe um", peca: "som", tira: FRENTE, tela: "mudo", texto: "Não é defeito: este modelo tem um alto-falante só. Os outros têm dois.", conserto: "Com fone de ouvido, o som sai dos dois lados. Se ele fica mudo de vez, aí sim o alto-falante precisa de troca." },
    { titulo: "A bateria não sai", nome: "Bateria", falha: "Presa por dentro", peca: "bateria", tira: [...FRENTE, "placa", "quadrado", "cartao", "carga", "som", "alavanca", "chave", "vazio", "lente", "gatilho"], tela: "fraco", texto: "Nos outros PSPs, a bateria troca em segundos. Aqui ela fica atrás da tampa parafusada, e quando perde força o aparelho só dura perto da tomada.", conserto: "Tire os parafusos de trás e solte o conector da bateria com cuidado. A peça nova é ligada no mesmo lugar, sem solda." },
    { ...lente, texto: "O leitor é o mesmo dos irmãos. A lente pega poeira pela portinha e, com os anos, o laser perde força." },
    direcional,
    cartao,
  ],
};
