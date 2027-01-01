// PSP 3000, de 2008: igual ao 2000 por fora, com uma tela bem mais viva e microfone.
import original, { criar } from "./psp.js";
import slim, { SLIM, cartao } from "./psp2000.js";

const [lente, direcional] = original.defeitos, [, , , carga] = slim.defeitos;

export default {
  ...original,
  montar: criar({ ...SLIM, modelo: "PSP-3000", placa: ["#1f5a3c", "#2f7d55"], cpu: ["CPU", "333 MHz"], semente: 53, inicio: "PS", quadradas: true, anelFino: true, microfone: true, cores: { corpo: "brilho:#b3121f", costas: "plastico:#a8121e", faixa: "metal:#c9cdd3", anel: "metal:#dfe2e7", gatilho: "brilho:#b81724", tecla: "brilho:#8e0e19", letra: "#fbe9ea", nub: "#5a1a20", ponto: "#8f3a42" } }),
  sobre: "Por fora, quase não dá para saber qual é qual. A diferença aparece quando ele liga: a tela tem muito mais cor e reflete menos a luz. Ganhou também um microfone, para conversar no meio do jogo.",
  ficha: [["Lançamento", "2008"], ["Memória", "64 MB"], ["Tela", "Mais cores, mais contraste e menos reflexo"], ["Mudou", "Tela nova, microfone e o botão PS no lugar do HOME"]],
  dentro: ["Por dentro é quase um 2000. A mudança maior é o painel da tela, que é outro.", "O microfone é um furinho embaixo da tela, do lado da palavra PSP."],
  defeitos: [
    { titulo: "Risquinhos quando a tela corre", nome: "Tela", falha: "É o jeito do painel novo", peca: "tela", tira: ["frente", "borrachas"], tela: "entrelinhas", texto: "Quando a imagem anda depressa, aparecem linhas bem finas, deitadas. A Sony explicou que vem do painel novo, que responde mais rápido, e avisou que não teria correção.", conserto: "Não tem conserto, porque não é peça quebrada. Muita gente nem percebe: aparece mais em jogos que correm para o lado." },
    { ...lente, texto: "O leitor é o mesmo dos outros modelos: a lente fica atrás da portinha, pega poeira e, com os anos, o laser perde força." },
    direcional,
    { ...cartao, texto: "Os jogos salvos ficam em um cartãozinho que entra pelo lado. Uma queda pode entortar o encaixe, e aí o PSP diz que não há cartão nenhum." },
    { titulo: "Os botões ficam presos", nome: "Borrachas dos botões", falha: "Sujeira embaixo", peca: "borrachas", tira: ["frente"], tela: "controle", texto: "Suor e poeira entram pela volta dos botões. Eles descem e demoram a subir, ou precisam de força para responder.", conserto: "Tire a frente, lave as borrachas com água e sabão e seque bem. Na placa, use só álcool isopropílico." },
    { ...carga, texto: "Ele usa a mesma bateria pequena do 2000, de 1.200 mAh. Com a tela nova no brilho máximo, ela vai embora depressa." },
  ],
};
