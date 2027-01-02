// New Nintendo 2DS XL, de 2017: o último da família. Fecha de novo, tem telas grandes e deixou o 3D de lado.
import { duasTelas } from "../pecas-duastelas.js";
import original, { TRES } from "./n3ds.js";
import novo, { NOVO } from "./new3ds.js";

const [cstick, microsd, alavanca] = novo.defeitos, [, , fita] = original.defeitos;

export default {
  ...original,
  montar: duasTelas({ ...NOVO, medidas: [7.25, 3.72, .54, .3], raio: .4, R: .3, nos: [.5, .84], desce: .26, baixo: [3.86, 2.9, TRES.baixo[2]], cima: [4.83, 2.9, TRES.cima[2]], cores: { fora: "plastico:#1a1b20", dentro: "fosco:#24262c", fundo: "plastico:#0f8f98", moldura: "brilho:#0b0c10", tecla: "plastico:#15a2ab", letra: "#dff8fa" }, abxy: ["#eafcff"], modelo: ["JAN-001", "DC 4,6V  900mA"], energia: ["LI-ION", "1300 mAh"], som: "embaixo", camera: "meio", vidro: true, semente: 73 }),
  sobre: "Em 2017 o Switch já estava nas lojas, e mesmo assim saiu mais um. Ele juntou o melhor dos dois lados: fecha como o 3DS, custa menos como o 2DS e tem as telas do tamanho grande. Pesa só 260 gramas.",
  ficha: [["Lançamento", "2017"], ["Telas", "4,88 polegadas em cima e 4,18 embaixo"], ["Peso", "260 gramas"], ["Mudou", "Voltou a fechar, sem 3D. A câmera foi para a dobradiça e o som, para a parte de baixo"]],
  dentro: ["A tampa ficou fina porque quase tudo saiu dela: ali só tem a tela. Os alto-falantes agora ficam na base, embaixo das mãos.", "A câmera e o microfone moram na dobradiça, que aparece bastante atrás do console."],
  defeitos: [
    { ...fita, titulo: "A tela de cima fica preta", texto: "A fita da tela passa por dentro da dobradiça e rasga com facilidade, tanto em um tombo como na hora de remontar o console.", conserto: "Os guias de conserto colocam esta troca entre as mais difíceis. Tire a tela com a fita inteira e não dobre a fita em ângulo reto." },
    { titulo: "A tampa se solta de um lado", nome: "Dobradiça", falha: "Quebrou com a batida", peca: "dobradica", tira: ["moldura", "fita"], tela: "piscando", texto: "A dobradiça fica para fora do corpo e a tampa é fininha. Uma queda com o console aberto acerta justamente esse canto.", conserto: "Pare de abrir e fechar na hora, para a fita da tela não rasgar junto. A troca da carcaça resolve se a fita estiver inteira." },
    { titulo: "O som sai abafado", nome: "Alto-falante", falha: "A mão tampa a saída", peca: "som", tira: ["frente", "toque", "borrachas"], tela: "mudo", texto: "Os alto-falantes foram para a base, bem onde a palma da mão encosta. Suor e poeira também entram por essas frestas.", conserto: "Segure um pouco mais para cima ou use fone. Para limpar, um pincel seco nas frestas. A peça se troca sem solda." },
    cstick, { ...microsd, titulo: "O cartão de memória sumiu", texto: "O cartão pequeno fica na beirada da frente, do lado da entrada dos jogos, embaixo de uma tampinha. Quando ele sai do lugar, os jogos baixados somem do menu.", conserto: "Desligue, abra a tampinha com a unha e aperte o cartão até ouvir o clique. Copie tudo para o computador de vez em quando." }, alavanca,
  ],
};
