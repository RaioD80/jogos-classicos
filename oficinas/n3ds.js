// Nintendo 3DS, de 2011: imagem em 3D sem óculos, com uma chavinha para aumentar ou tirar o efeito.
import "../cenas/luigi.js";
import comodo from "../comodos/bruxas.js";
import { duasTelas } from "../pecas-duastelas.js";

/** O que é igual nos cinco modelos do 3DS. */
export const TRES = {
  jogo: { cena: "luigi", t: 7.6, titulo: "LUIGI'S MANSION 2", fundo: "#1d4f34", cor: "#d9ffb0" }, cartao: "#e4e2e8", baixo: [2.79, 2.09, [.1, .5, .8, .5]], cima: [3.49, 2.09, [0, 0, 1, .5]],
  cpu: ["PROCESSADOR", "CPU CTR"], ram: ["RAM", "128 MB"], energia: ["CTR-003", "1300 mAh"], alavanca: true, sd: "lado", nos: [.4, .88], placa: ["#1d4a63", "#2f7294"],
};

export default {
  comodo, cena: "luigi", legenda: "Nas telas fica assim",
  montar: duasTelas({ ...TRES, medidas: [6.09, 3.2, .56, .4], raio: .32, R: .24, desce: .3, cores: { fora: "metal:#1f7f95", dentro: "metal:#2387a0", fundo: "metal:#175f72", moldura: "brilho:#0b0c10", tecla: "plastico:#2f93a8", letra: "#dff6fb" }, abxy: ["#eafcff"], modelo: ["CTR-001", "DC 4,6V  900mA"], liga: "direita", start: "barra", som: "fenda", camera: "alto", volume3d: true, vidro: true, nome: "NINTENDO 3DS", semente: 61 }),
  sobre: "A imagem saltava da tela, e sem óculos. Uma chavinha do lado da tela aumentava, diminuía ou tirava o efeito. Em 2011 ele começou caro e vendeu pouco. O preço caiu quase um terço em cinco meses, e aí ele deslanchou.",
  ficha: [["Lançamento", "2011"], ["Processador", "ARM de dois núcleos, 268 MHz"], ["Memória", "128 MB"], ["Telas", "3,53 polegadas em cima e 3,02 embaixo"], ["Vendidos", "75,9 milhões, somando a família toda"]],
  dentro: ["Na base ficam a bateria, a placa-mãe, a tela de toque e os botões. Na tampa ficam a tela larga, os alto-falantes e as câmeras.", "O 3D nasce dentro da tela de cima. Uma película manda uma imagem para o olho direito e outra para o esquerdo, e o cérebro junta as duas."],
  defeitos: [
    { titulo: "O boneco anda sozinho", nome: "Direcional redondo", falha: "Gasto ou fora do centro", peca: "alavanca", tira: ["frente", "toque", "borrachas"], tela: "puxando", texto: "O disco que desliza foi a novidade do 3DS. Entra poeira embaixo dele e a peça gasta. Aí ela puxa para um lado mesmo sem o dedo em cima.", conserto: "Primeiro calibre: a opção fica nas configurações do console. Se não resolver, a peça se troca com o console aberto, sem solda." },
    { titulo: "Vejo tudo dobrado", nome: "Chavinha do 3D", falha: "O olho saiu do lugar certo", peca: "volume3d", tira: ["moldura", "fita"], tela: "dobrado", texto: "O 3D sem óculos só funciona de frente, a mais ou menos um palmo e meio do rosto. Um pouco para o lado, e cada olho recebe a imagem errada.", conserto: "Não é defeito. Segure o console reto na sua frente e baixe a chavinha até a imagem juntar. Toda para baixo, ela desliga o 3D." },
    { titulo: "A tela de cima fica preta", nome: "Fita da tela de cima", falha: "Partida na dobradiça", peca: "fita", tira: ["moldura"], tela: "metade", texto: "O som continua e a tela de baixo funciona, mas a de cima não acende. A fita que leva a imagem até a tampa passa por dentro da dobradiça e cansa.", conserto: "É um dos consertos mais delicados do 3DS, porque a fita atravessa a dobradiça enrolada. Vale procurar quem já fez isso antes." },
    { titulo: "Não carrega na base", nome: "Conector de carga", falha: "Contatos sujos", peca: "carga", tira: ["frente", "toque", "borrachas"], tela: "aviso", aviso: ["LUZ LARANJA", "NÃO ACENDE", "SEM CARGA"], texto: "O 3DS vinha com uma base de carregar. Se os contatos dela ou do console estão sujos, ele fica ali a noite toda e acorda vazio.", conserto: "Limpe os contatos com um pano seco e teste o carregador ligado direto no console. Se assim carrega, o problema é só a base." },
    { titulo: "A tampa balança", nome: "Dobradiça", falha: "Folga ou plástico trincado", peca: "dobradica", tira: ["moldura", "fita"], tela: "piscando", texto: "Um pouco de folga é normal, e quem diz é a própria Nintendo. O problema é quando aparece uma rachadura no canto ou a tampa não para aberta.", conserto: "Com folga pequena, não mexa. Com rachadura, troca-se a carcaça da dobradiça, e o trabalho é passar a fita da tela sem machucar." },
    { titulo: "A bateria acaba rápido", nome: "Bateria", falha: "O 3D gasta mais luz", peca: "bateria", tela: "piscando", texto: "Novo, ele durava de três a cinco horas em jogos de 3DS. Com o 3D ligado e o brilho no máximo, menos ainda. A idade piora a conta.", conserto: "Desligue o 3D e baixe o brilho. A troca é simples: a tampa de trás sai com parafusos comuns e a bateria só está encaixada." },
  ],
};
