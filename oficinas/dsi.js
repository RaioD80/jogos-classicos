// Nintendo DSi, de 2008: ganhou duas câmeras, cartão de memória e loja pela internet. Perdeu a entrada do Game Boy Advance.
import { duasTelas } from "../pecas-duastelas.js";
import original, { DS } from "./ds.js";

export const dsi = (cores, extra) => duasTelas({ ...DS, medidas: [6.23, 3.26, .52, .36], baixo: [3, 2.25, DS.baixo[2]], cima: [3, 2.25, DS.cima[2]], raio: .34, R: .23, nos: [.42, .86], cores, cpu: ["PROCESSADOR", "CPU TWL"], ram: ["RAM", "16 MB"], modelo: ["TWL-001", "DC 4,6V  900mA"], energia: ["TWL-003", "840 mAh"], liga: "esquerda", start: "lado", som: "fenda", sd: "lado", camera: "meio", mic: 0, semente: 53, desce: .32, placa: ["#1c2f5f", "#2f4f8f"], ...extra });
const [toque, fita, , gatilhos] = original.defeitos;

export default {
  ...original,
  montar: dsi({ fora: "fosco:#23252b", dentro: "fosco:#26282e", fundo: "fosco:#202228", moldura: "brilho:#0e0f12", tecla: "plastico:#33353d", letra: "#b9bdc9" }, { abxy: ["#c9cdd8"] }),
  sobre: "O DS virou máquina fotográfica. O DSi tem uma câmera na tampa e outra virada para quem joga, grava em cartão de memória e baixava jogos pela internet. Em troca, perdeu a entrada dos cartuchos de Game Boy Advance.",
  ficha: [["Lançamento", "2008"], ["Processador", "ARM de 133 MHz e outro de 33 MHz"], ["Memória", "16 MB"], ["Telas", "Duas, de 3,25 polegadas"], ["Mudou", "Duas câmeras, cartão SD, telas maiores e corpo mais fino"]],
  dentro: ["A bateria, a placa azul e a tela de toque ficam na base. A tampa leva a outra tela, os alto-falantes e as duas câmeras.", "Sem o encaixe do Game Boy Advance, sobrou espaço para o corpo afinar e para entrar o cartão de memória, do lado direito."],
  defeitos: [
    { ...fita, titulo: "A luz acende e apaga em seguida", falha: "Fora do encaixe", texto: "O DSi testa as duas telas ao ligar. Se a fita da tela de cima está solta ou partida, a luz pisca, a tela de baixo dá um clarão e tudo se desliga.", tela: "piscando" },
    { titulo: "As fotos somem", nome: "Leitor do cartão SD", falha: "Contatos gastos", peca: "sd", tira: ["frente", "toque", "borrachas"], tela: "aviso", aviso: ["CARTÃO SD", "NÃO FOI", "ENCONTRADO"], texto: "A entrada do cartão fica do lado, com uma tampinha de borracha. Quando a tampinha some, a poeira entra e os contatos param de ler.", conserto: "Teste outro cartão, de até 32 GB. Depois limpe os contatos com ar e álcool isopropílico. O leitor também se troca, com solda." },
    { titulo: "A câmera só mostra um borrão", nome: "Câmera da tampa", falha: "Lente riscada ou suja", peca: "camera", tira: ["moldura", "fita"], tela: "manchado", texto: "A lente de fora fica no canto da tampa, sem proteção. Ela risca no bolso e junta gordura dos dedos.", conserto: "Limpe com um pano de óculos. Se a lente está riscada por dentro, a câmera inteira é trocada: ela solta de um encaixe, sem solda." },
    { ...toque, titulo: "O toque não obedece" },
    gatilhos,
    { titulo: "A bateria acaba rápido", nome: "Bateria", falha: "Cansou com os anos", peca: "bateria", tela: "piscando", texto: "Câmera, internet e telas maiores gastam mais, e a bateria do DSi ainda é menor que a do Lite. Com a idade, dura muito pouco.", conserto: "A troca é fácil: uma tampinha, dois parafusos e a bateria nova. Baixar o brilho também ajuda bastante." },
  ],
};
