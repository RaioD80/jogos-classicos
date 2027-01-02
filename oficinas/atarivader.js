// Atari 2600 todo preto, de 1982: o mesmo de quatro chaves, sem a madeira.
import original, { montar } from "./atari.js";

const [blocos, regulador, capacitores, tia, riot, chaves] = original.defeitos;

export default {
  ...original,
  montar: (kit) => montar(kit, null, null, { madeirada: false, fio: "#b9bcc2" }),
  sobre: "Em 1982 a madeira saiu de moda e o Atari ficou todo preto. Por causa da cara de capacete, ganhou o apelido de Darth Vader. Foi também o primeiro a usar o nome Atari 2600. No Brasil, o Atari oficial chegou em 1983, pela Polyvox.",
  ficha: [["Lançamento", "1982"], ...original.ficha.slice(1, 4), ["Mudou", "Só a roupa: sem madeira na frente e com o fio laranja trocado por prata. Por dentro é igual"]],
  dentro: ["De cima para baixo: o cartucho, a tampa com as chaves, a blindagem de metal contra interferência, a placa e a base.", "Todas as peças servem no modelo com madeira, inclusive a tampa. Muita gente conserta um usando as partes do outro."],
  defeitos: [
    blocos, regulador, capacitores,
    { titulo: "O jogo aparece em preto e branco", nome: "Chip TIA", falha: "Cor de outro país", peca: "tia", tela: "cores", texto: "Os primeiros Atari trazidos dos Estados Unidos ficavam sem cor aqui. A TV brasileira usava outro sistema de cores, o PAL-M, e o console precisava ser adaptado.", conserto: "Veja se a chave de TV está em colorido e se o console foi adaptado. Uma TV de hoje que aceite NTSC também resolve." },
    riot, { ...chaves, texto: "No preto as chaves continuam de metal. Elas oxidam por dentro e deixam de fazer contato." },
  ],
};
