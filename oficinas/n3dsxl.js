// Nintendo 3DS XL, de 2012: as mesmas peças, com telas quase duas vezes maiores.
import { duasTelas } from "../pecas-duastelas.js";
import original, { TRES } from "./n3ds.js";

const [alavanca, dobro, fita, , dobradica, bateria] = original.defeitos;

export default {
  ...original,
  montar: duasTelas({ ...TRES, medidas: [7.09, 4, .58, .42], raio: .52, R: .25, desce: .3, baixo: [3.86, 2.9, TRES.baixo[2]], cima: [4.83, 2.9, TRES.cima[2]], cores: { fora: "metal:#a11722", dentro: "fosco:#2b2c32", fundo: "fosco:#1e1f24", moldura: "fosco:#141519", tecla: "plastico:#3a3c45", letra: "#c4c8d4" }, abxy: ["#d5d9e4"], modelo: ["SPR-001", "DC 4,6V  900mA"], energia: ["SPR-003", "LI-ION"], liga: "direita", start: "barra", som: "pontos", camera: "alto", volume3d: true, semente: 67 }),
  sobre: "O mesmo 3DS, com telas 90% maiores. O brilho de espelho deu lugar a um acabamento fosco, que não marca tanto o dedo. Quem jogava muitas horas seguidas agradeceu.",
  ficha: [["Lançamento", "2012"], ["Telas", "4,88 polegadas em cima e 4,18 embaixo"], ["Peso", "336 gramas"], ["Mudou", "Telas 90% maiores, cantos redondos e acabamento fosco. Os jogos e o processador são os mesmos"]],
  dentro: ["As camadas são iguais às do 3DS, só que maiores. A tela de cima ocupa quase a tampa inteira.", "A imagem tem o mesmo número de pontos do modelo pequeno. Eles só ficaram maiores, e o 3D também cresceu."],
  defeitos: [
    { titulo: "A luz da tela apaga", nome: "Fita da tela de cima", falha: "A luz ou a fita falhou", peca: "fita", tira: ["moldura"], tela: "fraco", texto: "O console liga, o som sai, e as telas ficam escuras. Se com uma lanterna dá para ver a imagem lá no fundo, quem morreu foi a luz da tela.", conserto: "Um técnico troca o LED ou a tela inteira. Se não há imagem nem com a lanterna, o problema pode estar na placa-mãe." },
    { ...alavanca, titulo: "A borracha do direcional descasca", falha: "Gasta no lugar do dedo", texto: "O dedo passa milhares de vezes no mesmo ponto, e a borracha do disco alisa ou solta. Embaixo dela, a peça também cansa e começa a puxar." },
    { titulo: "Os botões L e R falham", nome: "Chavinhas do L e do R", falha: "Poeira dentro da peça", peca: "gatilhos", tira: ["frente", "toque", "borrachas"], tela: "controle", texto: "Elas ficam no canto, perto da dobradiça, e a poeira do bolso cai bem ali. O clique existe, mas o comando não chega.", conserto: "Um pouco de ar e de álcool isopropílico costuma resolver. Se não, a chavinha é trocada com solda." },
    { titulo: "O cartão não aparece", nome: "Leitor do cartão SD", falha: "Contatos sujos ou gastos", peca: "sd", tira: ["frente", "toque", "borrachas"], tela: "aviso", aviso: ["CARTÃO SD", "NÃO FOI", "ENCONTRADO"], texto: "Os jogos baixados e as fotos ficam no cartão, do lado direito. Sem ele, o menu aparece quase vazio, e dá um susto.", conserto: "Desligue, tire e encaixe o cartão de novo. Teste outro. E copie o conteúdo para o computador de vez em quando." },
    dobradica, bateria,
  ],
};
