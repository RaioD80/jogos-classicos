// New Nintendo 3DS, de 2014: mais dois botões em cima, um segundo direcional pequenino e o 3D que segue o rosto.
import { duasTelas } from "../pecas-duastelas.js";
import original, { TRES } from "./n3ds.js";

export const NOVO = { ...TRES, cpu: ["PROCESSADOR", "CPU LGR A"], ram: ["RAM", "256 MB"], start: "lado", casa: true, liga: "frente", mic: false, analogico: true, zlzr: true, placa: ["#1c2c58", "#31508c"] };
const [alavanca, dobro, fita, carga, dobradica, bateria] = original.defeitos;

export default {
  ...original,
  montar: duasTelas({ ...NOVO, medidas: [6.45, 3.5, .58, .4], raio: .42, R: .24, desce: .3, baixo: [3.08, 2.31, TRES.baixo[2]], cima: [3.84, 2.3, TRES.cima[2]], cores: { fora: "plastico:#c4c8d1", dentro: "plastico:#c6cad3", fundo: "plastico:#b4b9c4", moldura: "fosco:#8d94a2", tecla: "plastico:#dde0e8", letra: "#565c6c" }, abxy: ["#1f62c8", "#c79a00", "#1f8f4a", "#c8242c"], modelo: ["KTR-001", "DC 4,6V  900mA"], energia: ["KTR-003", "1400 mAh"], som: "pontos", camera: "alto", volume3d: true, semente: 71 }),
  sobre: "Os botões coloridos são uma homenagem ao Super Famicom. O New 3DS ganhou processador mais forte, mais dois botões em cima, um segundo direcional do tamanho de uma ervilha e um 3D que acompanha os olhos de quem joga.",
  ficha: [["Lançamento", "2014"], ["Memória", "256 MB"], ["Telas", "3,88 polegadas em cima e 3,33 embaixo"], ["Mudou", "Botões ZL e ZR, C-Stick, 3D que segue o rosto e capas que trocam"]],
  dentro: ["Uma câmera e uma luz invisível na tampa olham para o rosto de quem joga. É assim que o 3D se ajusta quando a cabeça se mexe.", "A tampa de baixo sai com dois parafusos, e é ali dentro que fica o cartão de memória."],
  defeitos: [
    { titulo: "A câmera do jogo não gira", nome: "C-Stick", falha: "Sente a pressão do dedo", peca: "analogico", tira: ["borrachas", "toque"], tela: "controle", texto: "O C-Stick quase não se mexe: ele mede para que lado o dedo empurra. Muito jogo antigo nem usa. Se nenhum jogo responde, a peça de dentro quebrou.", conserto: "Teste em um jogo que use o C-Stick. Trocar só a borrachinha não resolve. A peça inteira é barata, mas exige desmontar o console." },
    { titulo: "Não acho o cartão de memória", nome: "Leitor do cartão microSD", falha: "Escondido embaixo da tampa", peca: "sd", tira: ["frente", "toque", "borrachas"], tela: "aviso", aviso: ["CARTÃO SD", "NÃO FOI", "ENCONTRADO"], texto: "Neste modelo, o cartão não entra pelo lado. Ele fica debaixo da tampa de trás, e o cartão pequeno às vezes sai um pouco do lugar.", conserto: "Desligue, solte os dois parafusos até girarem livres e levante a tampa com a caneta. Eles não saem inteiros, então não force." },
    { ...alavanca },
    { titulo: "O 3D demora para acertar", nome: "Chavinha do 3D", falha: "A câmera não vê o rosto", peca: "volume3d", tira: ["moldura", "fita"], tela: "dobrado", texto: "O 3D segue o rosto pela câmera de dentro. Lente suja, óculos escuros ou outra pessoa olhando junto atrapalham, e a imagem dobra por um instante.", conserto: "Limpe a lente que fica em cima da tela e jogue de frente. Nas configurações há um ajuste para o 3D." },
    { ...fita },
    { ...bateria, texto: "Processador mais forte e a câmera do 3D também gastam. Com os anos, a bateria entrega cada vez menos tempo." },
  ],
};
