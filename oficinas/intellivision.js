// Intellivision da Mattel, por dentro e por fora. O modelo de 1985 usa o mesmo corpo com outras cores.
import { Group, redondo, rotulo, textura } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas, escovado, lenha } from "../pecas-antigas.js";
import { MATTEL, corpoMattel, folhaMattel, intellivision, tampaMattel } from "../controles-antigos.js";
import comodo from "../comodos/porao81.js";
import "../cenas/astrosmash.js";

const LARG = 13, PROF = 7.6, F = PROF / 2, CHAO = .5, C = CHAO + .01, ABA = 1.3; // ABA: metade da calha onde ficam os controles

/** Cartucho deitado, que entra pela direita. */
export function cartuchoMattel(kit, pai, x, z) {
  const { laje, caixa, repetir, adesivo, plastico, gCaixa } = kit, m = plastico("#2a1a14", .46); laje(pai, redondo(3, 2.7, .12), .5, m, x, 0, z, null, .06, 3); repetir(pai, gCaixa(.07, .03, 2.2, .01), plastico("#1a100c", .5), [0, 1, 2, 3].map((i) => [x + 1.36 - i * .13, .495, z]));
  const e = adesivo(pai, 1.5, 2.3, .02, rotulo(460, 700, "astrosmash", 20.3, { titulo: "ASTROSMASH", fundo: "#e0483a", cor: "#fff3d6", faixa: .2 }), x + .2, .25, z); e.rotation.x = -Math.PI / 2; e.position.y = .51; e.position.z = z; caixa(pai, .5, .2, 2.3, plastico("#2f6a3a", .5), x - 1.6, .16, z, null, .02); return e;
}
/** Os chips grandes da Mattel, em duas colunas, e a fita colorida que traz a energia da fonte. */
export function placaMattel(k, nivel, { x = 1.9, w = 8.6, d = 6.9, verde = "#2c6b3c", claro = "#438c54", semente = 79, chips, fenda = [5.2, 2], fita = -2.25 }) {
  const p = k.placa(nivel, w, d, x, 0, { semente, verde, claro }), e = new Group(); e.position.set(fenda[0], 0, fenda[1]); e.rotation.y = Math.PI / 2; nivel.add(e); k.encaixe(e, 2.6, 0, 0, "encaixe", { alto: .72 }); p.usar(...fenda, 1.3, 3); chips.forEach((c) => p.chip(...c));
  if (fita != null) { k.caixa(nivel, .34, .3, 1.5, k.plastico("#efeadb", .5), fita + .05, p.T, -.2, "fita", .03); k.caixa(nivel, .34, .3, 1.5, k.plastico("#efeadb", .5), fita - 1.15, p.T, -.2, "fita", .03); ["#c8342a", "#f08a2a", "#f2d23f", "#4fae4a", "#3a7ad8", "#8a4ac8", "#9a9ea6", "#f4f2ea"].forEach((c, i) => { const z = -.79 + i * .17; k.cabo(nivel, [[fita, .34, z], [fita - .1, .78, z], [fita - .55, .98, z], [fita - 1, .78, z], [fita - 1.1, .34, z]], .075, k.plastico(c, .5), "fita"); }); p.usar(fita + .1, -.2, .8, 1.8); } return p;
}

/** O console inteiro. cores: plástico, chapas, madeira da frente (ou nada) e as cores do controle. */
export const montarCom = ({ corpo = "#3a2720", escuro = "#1e1310", chapa = ["#dcc08a", "#b8975e", "#cfb27c"], tinta = "#3a2214", madeira = true, controle = MATTEL, luzinha = false, nome }) => (kit) => {
  const k = modernas(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, perfil, frontal, bandeja, plastico, liso, metal, borracha, gCaixa, gTubo } = k, marrom = plastico(corpo, .46), fosco = plastico(escuro, .6), vao = liso("#070504", .95), deitado = (g, x, z) => { const q = new Group(); q.position.set(x, 0, z); q.rotation.y = Math.PI / 2; g.add(q); return q; };
  const base = camada(0, -2.7, { nome: "Base" }); bandeja(base, LARG, PROF, .26, CHAO, marrom); repetir(base, gTubo(.34, .1), borracha("#15100e"), [[-5.6, -3], [5.6, -3], [-5.6, 3], [5.6, 3]].map(([x, z]) => [x, -.03, z]));

  v.fonteDeDentro(camada(.26, -.9, { nome: "Fonte de dentro" }), -4.75, 0, 6.9);
  const nivel = camada(.26, -.86, { nome: "Placa-mãe" }), p = placaMattel(k, nivel, { chips: [["CP1610", "PROCESSADOR", 2.3, .74, -.3, -1.4, "processador"], ["AY-3-8900", "VÍDEO (STIC)", 2.3, .74, 2.5, -1.4, "stic"], ["RA-3-9600", "MEMÓRIA", 2.3, .74, -.3, .2, "ram"], ["AY-3-8914", "SOM", 2.3, .74, 2.5, .2, "som"], ["RO-3-9502", "PROGRAMA", 2.3, .74, -.3, 1.8], ["RO-3-9503", "FIGURAS", 1.7, .66, 2.3, 1.8], ["GTE3539", "", 1.1, .5, 4.9, -.5]] }); v.modulador(nivel, 4.7, p.T, -2.6, { w: 1.7 }); p.usar(4.7, -2.6, 2, 1.3); p.espalhar(54);

  // Tampa: duas chapas de metal, e no meio a calha dos controles
  const tampa = camada(C, 1.9, { nome: "Tampa" }); perfil(tampa, [[F, 0], [F, 1.4], [F - .26, 1.6], [ABA, 1.76], [ABA, 0]], LARG, marrom, 0, 0, 0, null, .08); perfil(tampa, [[-ABA, 0], [-ABA, 1.76], [-F + .2, 1.9], [-F, 1.7], [-F, 0]], LARG, marrom, 0, 0, 0, null, .08); caixa(tampa, LARG - .02, .3, ABA * 2 + .2, marrom, 0, .5, 0, null, .04);
  caixa(tampa, 3.1, 1, ABA * 2 - .04, marrom, 0, .55, 0, null, .1); repetir(tampa, gCaixa(.09, .03, .96, .01), vao, [-1, 1].flatMap((l) => Array.from({ length: 11 }, (_, i) => [(i - 5) * .23, 1.54, l * .58]))); caixa(tampa, .3, 1.1, ABA * 2, marrom, LARG / 2 - .15, .5, 0, null, .06);
  const rampa = (z, y, a, w, d, map) => { const g = new Group(); g.position.set(0, y, z); g.rotation.x = a; tampa.add(g); k.plano(g, w, d, map, 0, .012, 0, null, { roughness: .3, metalness: .55 }); return g; }, [a, b, c] = chapa;
  const g = rampa((F - .26 + ABA) / 2, 1.68, .071, 12.3, 1.94, escovado(1600, 252, (q) => { q.textAlign = "left"; q.fillStyle = tinta; q.font = "700 30px Gabarito, sans-serif"; q.fillText(nome[0], 62, 88); q.font = "italic 900 66px Gabarito, sans-serif"; q.fillText(nome[1], 60, 156); q.font = "600 28px Gabarito, sans-serif"; q.fillText(nome[2], 62, 212); }, { a, b, c })); rampa((-F + .2 - ABA) / 2, 1.83, .061, 12.3, 1.9, escovado(1600, 252, () => {}, { a, b, c }));
  laje(g, redondo(3.1, 1.1, .1, 4.2, .1), .05, fosco, 0, 0, 0, null, .01); [["RESET", 3.5, -1], ["ON  OFF", 4.9, 1]].forEach(([n, x, lado]) => { v.corredica(g, x, .05, .2, { w: 1, d: .46, lado, alto: .26 }); k.letreiro(g, n, .17, a, x, .054, -.24, { peso: 800, espaco: 2 }); }); if (luzinha) tubo(g, .1, .1, k.luz("#ff3b2a", 2.2), 2.2, .01, .1);
  if (madeira) frontal(tampa, redondo(12.6, 1.12, .08, 0, -.72), .05, lenha(k, { cor: "#7a3f22", escuro: "#3a180a", claro: "#b0683a", semente: 31, rough: .3 }), 0, 0, F - .01, null, .015); else { frontal(tampa, redondo(12.6, 1.12, .08, 0, -.72), .05, fosco, 0, 0, F - .01, null, .015); frontal(tampa, redondo(12.4, .12, .03, 0, -.72), .03, metal(a, .28), 0, 0, F + .035, null, .005); }
  caixa(tampa, .12, .66, 2.94, vao, LARG / 2 - .05, .06, 2, null, .02);

  // O controle da direita fica guardado na calha. Ele abre em três partes
  const X = 4.02, Y = C + .81; corpoMattel(kit, deitado(camada(Y, 3.3, { nome: "Controle" }), X, 0), controle, "controle"); folhaMattel(kit, deitado(camada(Y + .5, 4.3, { nome: "Folha de contatos" }), X, 0), "folha"); tampaMattel(kit, deitado(camada(Y + .5, 5.5, { nome: "Tampa do controle" }), X, 0), controle, "disco");
  cartuchoMattel(kit, camada(C + .1, .7, { nome: "Cartucho", mover: (n) => [n * 3.4, 0, 0] }), 6.5, 2);
  return { saida: [4.7, .5, -F], porta: [-5.3, 1.5, 0, -Math.PI / 2], presa: true, piso: [LARG, PROF], largo: 17.4, alto: 5.4, abre: 10.6, centro: 1.4, sobe: 1.9 };
};

export default {
  comodo,
  montar: montarCom({ nome: ["MATTEL ELECTRONICS", "INTELLIVISION", "Intelligent Television"] }),
  controle: (k, g) => intellivision(k, g),
  cena: "astrosmash",
  sobre: "Foi o primeiro rival de peso do Atari. A fábrica de brinquedos Mattel fez um teste em uma cidade da Califórnia em 1979 e lançou para valer em 1980. No lugar da alavanca, o controle tem um disco e doze números.",
  ficha: [["Lançamento", "1980 (teste em uma cidade em 1979)"], ["Preço", "299 dólares"], ["Processador", "General Instrument CP1610"], ["Jogo", "Cartucho, que entra pelo lado"], ["Vendidos", "Cerca de 3 milhões"]],
  dentro: ["De cima para baixo: o controle aberto em três partes, a tampa, o cartucho, a placa-mãe, a fonte e a base.", "O controle não tem botões de verdade. Embaixo dos números e do disco há uma folha com trilhas de prata, e cada toque fecha um contato."],
  defeitos: [
    { titulo: "O canhão para de obedecer", nome: "Folha de contatos", falha: "Trilhas gastas", peca: "folha", tela: "controle", texto: "É o defeito mais comum dele. A prata das trilhas racha de tanto dobrar, e alguns números ou uma direção do disco param de responder.", conserto: "Troque a folha por uma nova, que ainda se fabrica, ou refaça a trilha com tinta condutora de prata. São quatro parafusos." },
    { titulo: "Não liga", nome: "Cabo entre a fonte e a placa", falha: "Mau contato", peca: "fita", tela: "apagado", texto: "Um cabo de oito fios leva a energia da fonte até os chips. O encaixe dele escurece e afrouxa, e às vezes basta um toque para o console voltar.", conserto: "Tire e recoloque o cabo algumas vezes e limpe os contatos. Se não firmar, solde os fios direto na placa." },
    { titulo: "A tela enche de letras e blocos", nome: "Memória", falha: "Chip queimado", peca: "ram", tela: "blocos", texto: "É nesta memória que o jogo anota o que vai em cada lugar da tela. Com um pedaço dela queimado, aparece qualquer coisa no lugar das pedras.", conserto: "Troque o chip RA-3-9600. Ninguém fabrica mais, então ele sai de outro Intellivision." },
    { titulo: "A imagem some depois de alguns minutos", nome: "Chip de vídeo", falha: "Esquenta demais", peca: "stic", tela: "piscando", texto: "O chip que desenha a tela trabalha muito quente. Com a idade, ele funciona frio e falha quando a temperatura sobe.", conserto: "Cole um dissipador de alumínio em cima dele e deixe as grades da tampa livres. Se continuar, só trocando o chip." },
    { titulo: "Faixas escuras sobem pela tela", nome: "Capacitores", falha: "Secaram com o tempo", peca: "capacitores", tela: "zumbido", texto: "Eles alisam a energia da tomada antes de ela chegar aos chips. Depois de quarenta anos o líquido de dentro seca.", conserto: "Troque os capacitores da placa da fonte por novos do mesmo valor." },
    { titulo: "Ele liga, mas o jogo não começa", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "parado", texto: "O cartucho entra deitado, e a poeira da prateleira fica toda ali. Com um contato sujo, o jogo trava antes de começar.", conserto: "Passe um cotonete com álcool isopropílico nos contatos do cartucho e encaixe de novo, sem força." },
  ],
};
