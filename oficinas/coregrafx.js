// CoreGrafx, de 1989: o PC Engine em cinza-escuro, agora com saída de vídeo.
import original, { criar } from "./pcengine.js";

const [controle, encaixe, fusivel, , capacitores] = original.defeitos;

export default {
  ...original,
  ...criar({ corpo: "#45474e", risco: "#2a2b30", tinta: "#55a8e6", nome: [["PC Engine", .26, -1.84, 1], ["CORE", .74, -1.24, 4], ["GRAFX", .34, -.56, 5]], av: true, verde: "#2b5f4a", claro: "#47866c", fonte: ["COREGRAFX", "ENTRADA 100V 50/60Hz", "SAÍDA 9V"],
    pad: { corpo: "#43454c", aba: "#50525a", painel: "#141417", tinta: "#3f9fd8", cheio: false, segmentos: true, cruzeta: "#5c5e66", tecla: "#5c5e66" } }),
  sobre: "Dois anos depois, o PC Engine trocou o branco pelo cinza e ganhou saída de vídeo no lugar da antena. Por dentro é o mesmo console. Em 1991 veio o CoreGrafx II, mais barato e com as letras em laranja.",
  ficha: [["Lançamento", "8 de dezembro de 1989, no Japão"], ...original.ficha.slice(2, 4), ["Mudou", "Saída de vídeo, cor nova e controle com tiro rápido"]],
  dentro: ["A montagem é a mesma do PC Engine branco: cartão, carcaça, placa-mãe e base.", "A caixinha da antena saiu. No lugar dela entrou uma tomada redonda, com imagem e som direto para a TV."],
  defeitos: [
    { titulo: "Aparecem listras de pé na imagem", nome: "Saída de vídeo", falha: "Ruído da placa", peca: "saida", tela: "grades", texto: "É uma marca da família: a energia do console vaza para a imagem e deixa listras fracas, de cima a baixo.", conserto: "Um técnico acalma a energia com um capacitor pequeno perto do chip de imagem. As listras somem ou ficam bem fracas." },
    { titulo: "Ligo e a luz da TV nem pisca", nome: "Regulador de força", falha: "Cansou", peca: "regulador", tela: "apagado", texto: "Ele transforma a força da fonte nos 5 volts do console e trabalha quente. Depois de tantos anos, falha de vez.", conserto: "Troque por um regulador novo de 5 volts. Os modernos esquentam bem menos e cabem no mesmo lugar." },
    { ...controle, texto: "A tomada aguenta todo o peso do fio. Com os puxões, a solda racha embaixo dela e o controle para no meio do jogo." },
    { ...encaixe, tela: "parado", titulo: "O jogo trava logo depois de abrir" },
    { ...capacitores, tela: "zumbido", titulo: "A imagem ondula e o som ronca", falha: "Vazaram" },
    { ...fusivel, titulo: "Morreu depois de trocar a fonte", texto: "As fontes de outros consoles encaixam, mas têm o polo ou a força errada. O fusível queima para salvar o resto." },
  ],
};
