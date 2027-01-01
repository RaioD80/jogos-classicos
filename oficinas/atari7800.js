// Atari 7800, de 1986: o sucessor do 2600, que também roda os cartuchos dele. A frente é arredondada, com os quatro botões em linha.
import { Group, comFuros, redondo, rotulo } from "../pecas.js";
import { modernas } from "../pecas-modernas.js";
import { antigas } from "../pecas-antigas.js";
import { PROLINE, corpoProline, faixaAtari, proline, tampaProline } from "../controles-raros.js";
import comodo from "../comodos/festa87.js";
import "../cenas/comidas.js";

const LARG = 10, PROF = 6.9, F = PROF / 2, C = .3, Z0 = F - .62, Y0 = 1.13, INC = .11; // INC: a inclinação da tampa. Z0 e Y0: onde ela começa, atrás da frente redonda
const topo = (z) => Y0 + (Z0 - z) * Math.tan(INC) - C;

/** faixa: [as linhas de texto, os ajustes da faixa prateada]. expansao: a porta lateral dos primeiros. dentro: monta a placa. controles: [altura do corpo, corpo, tampa, cores e nomes das peças]. extra: o que só aquele modelo tem. */
export const criar = ({ faixa = [[["ATARI", 1, 0], ["7800  PROSYSTEM", .46, .5]], { y: .36 }], expansao = true, dentro = placa, cores = {}, controles = [.46, corpoProline, tampaProline, PROLINE, "pastilhas", "fio"], portas = true, fonte = fonteAntiga, extra, ...resto } = {}) => (kit) => {
  const k = modernas(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, perfil, frontal, bandeja, plastico, liso, metal, borracha, luz, gCaixa, gTubo } = k, preto = plastico("#1f1f22", .46, .2), fosco = plastico("#111113", .6), vao = liso("#050506", .95);
  const base = camada(0, -2.2, { nome: "Base" }); bandeja(base, LARG - .5, PROF - .8, .24, C, fosco); repetir(base, gTubo(.3, .1), borracha("#111113"), [[-4, -2.6], [4, -2.6], [-4, 2.6], [4, 2.6]].map(([x, z]) => [x, -.03, z])); dentro(k, v, camada, { expansao, portas, ...cores });

  // Carcaça: a frente é um rolo, e a tampa sobe devagar até o fundo
  const casca = camada(C, 2.6, { nome: "Carcaça" }), inclinado = (c, y = C) => { const g = new Group(); g.position.set(0, Y0 - y, Z0); g.rotation.x = INC; c.add(g); return g; }, cima = inclinado(casca), nariz = Array.from({ length: 9 }, (_, i) => { const a = -1.5 + i / 8 * 3.05; return [F - .4 + Math.cos(a) * .4, .76 - C + Math.sin(a) * .385]; });
  perfil(casca, [[F - .46, 0], ...nariz, [Z0, Y0 - C], [-F + .16, topo(-F + .16)], [-F, topo(-F) - .16], [-F, 0]], LARG, preto, 0, 0, 0, null, .1); caixa(cima, LARG - .04, .03, .05, vao, 0, -.006, -.02, null, .004);
  [[-3.75, "POWER"], [-2.75, "PAUSE"], [2.5, "SELECT"], [3.6, "RESET"]].forEach(([x, t]) => { laje(cima, redondo(.82, .34, .04, x, -.24), .012, vao, 0, -.004, 0, null, 0); caixa(cima, .74, .06, .26, plastico("#26262a", .36, .05), x, 0, -.24, null, .025); k.letreiro(cima, t, .11, "#e9e6de", x, .066, -.24, { peso: 700, espaco: 1 }); }); tubo(cima, .05, .03, luz("#ff3a2a", 1.8), -3.25, 0, -.24);
  const [linhas, ajuste] = faixa; caixa(cima, LARG + .03, .06, 1.56, metal("#c6c1b4", .32), 0, -.01, -2.84, null, .025); k.plano(cima, LARG - .02, 1.5, faixaAtari(2000, 300, linhas, { x: 250, corpo: 84, risca: .66, grossa: 9, ...ajuste }), 0, .054, -2.84);
  laje(cima, comFuros(redondo(3.5, 1.3, .14, 0, -4.5), redondo(3.3, 1.1, .1, 0, -4.5)), .04, preto, 0, -.01, 0, null, .015); laje(cima, redondo(3.3, 1.1, .1, 0, -4.5), .012, vao, 0, -.006, 0, null, 0); const fendas = Array.from({ length: 34 }, (_, i) => (i - 16.5) * .215); repetir(cima, gCaixa(.09, .03, .42, .01), vao, fendas.map((x) => [x, -.002, -5.94])); repetir(casca, gCaixa(.09, .5, .03, .01), vao, fendas.map((x) => [x, topo(-F) - .5, -F + .005]));
  if (portas) [-3.3, 3.3].forEach((x) => frontal(casca, comFuros(redondo(1.66, .5, .06, x, -.26), redondo(1.44, .42, .05, x, -.26)), .04, fosco, 0, 0, F - .47, null, .008));

  const fita = camada(C + .5, 5, { nome: "Cartucho" }), q = new Group(), corpo = plastico("#1a1a1e", .46); q.position.set(0, topo(Z0 - 4.48) - .1, Z0 - 4.48); q.rotation.x = INC; fita.add(q); frontal(q, redondo(2.95, 3, .1, 0, -1.02), .62, corpo, 0, 0, -.31, null, .05); k.adesivo(q, 2.6, 1.86, .02, rotulo(700, 500, "comidas", 3, { titulo: "FOOD FIGHT", fundo: "#c9c5ba", cor: "#1d1d22", faixa: .22 }), 0, 1.42, .33); k.adesivo(q, 2.7, .05, .02, faixaAtari(600, 12, [], { risca: .5, grossa: 12 }), 0, .42, .33);

  // O segundo controle fica na mesa e abre em duas partes
  if (controles) { const posto = (c) => { const g = new Group(); g.position.set(8.7, 0, 3.5); g.rotation.y = .36; c.add(g); return g; }, [alto, fundo, tampa, tintas, ...pecas] = controles; fundo(kit, posto(camada(0, 0, { solta: true })), tintas, ...pecas); tampa(kit, posto(camada(alto, 1.5, { solta: true, mover: (a) => [2.3 * a, 0, -1.1 * a] })), tintas); }
  extra?.(k, camada); fonte?.(k, camada(0, 0, { nome: "Fonte de fora", solta: true })); return { saida: [2.7, .7, -F], porta: [-3.3, .56, F - .4], piso: [LARG, PROF], inteiro: true, largo: 17, alto: 4.6, abre: 9.4, centro: 1.3, sobe: 2.1, ...resto };
};

/** A placa dos anos 80: o processador, o MARIA, que desenha, e o TIA do Atari 2600, que faz o som. */
export function placa(k, v, camada, { expansao, asteroids = false, semente = 78, verde = "#2c6b40", claro = "#479058" }) {
  const { caixa, tubo, plastico, metal, borracha } = k, fosco = plastico("#111113", .6), nivel = camada(.24, -.6, { nome: "Placa-mãe" }), p = k.placa(nivel, 9.1, 5.6, 0, .1, { semente, verde, claro });
  [["6502C", "PROCESSADOR", 2.2, .7, -2.1, 1.5, "processador"], ["MARIA", "DESENHO", 2.3, .76, .5, 1.5, "maria"], ["TIA", "SOM E 2600", 1.9, .66, 2.8, .7, "tia"], ["6532", "CONTROLES", 1.9, .66, -2.4, .5, "riot"], ["6116", "2 KB", 1.15, .5, -.2, .55, "ram"], ["6116", "2 KB", 1.15, .5, 1.15, .55, "ram"], [asteroids ? "ASTEROIDS" : "ROM", asteroids ? "JOGO NA MEMÓRIA" : "ABERTURA", asteroids ? 2 : 1.4, .62, asteroids ? -2.5 : -2.7, -.4, "abertura"]].forEach((c) => p.chip(...c));
  k.encaixe(nivel, 3.2, 0, -1.68, "encaixe", { alto: .62 }); p.usar(0, -1.68, 3.6, 1.2); v.dissipador(nivel, p, -3.6, -1.7, { w: 1.2, h: .7 }); v.modulador(nivel, 2.7, p.T, -2.3, { w: 1.5, h: .46, peca: "antena" }); p.usar(2.7, -2.2, 1.8, 1.1); [[3.9, -.7, .2, .44], [2.5, -.6, .16, .36], [3.3, -.7, .16, .36], [-1.3, -.6, .14, .32]].forEach((c) => p.capacitor(...c));
  [-3.3, 3.3].forEach((x) => { k.nove(nivel, x, .32, 2.98, "entradas"); caixa(nivel, 1.2, .46, .5, fosco, x, p.T, 2.4, "entradas", .04); p.usar(x, 2.5, 1.5, .8); v.chaveNaPlaca(nivel, p, x + (x < 0 ? 1.2 : -1.2), 2.5, { peca: "dificuldade", w: .7, d: .4, h: .3, haste: .2, cor: "#d9dce0" }); });
  [[-1.2, "liga"], [-.5, "pausa"], [.5, "select"], [1.2, "reset"]].forEach(([x, n]) => { caixa(nivel, .46, .2, .46, plastico("#17171a", .5), x, p.T, 2.5, n, .03); tubo(nivel, .12, .18, plastico(n === "liga" ? "#d8402e" : "#e9e6de", .4), x, p.T + .18, 2.5, n); p.usar(x, 2.5, .5, .5); });
  caixa(nivel, .7, .44, .7, fosco, -1.9, p.T, -2.4, "tomada", .05); tubo(nivel, .17, .1, metal("#c9ccd1", .3), -1.9, p.T + .22, -2.78, "tomada").rotation.x = -Math.PI / 2; p.usar(-1.9, -2.4, .9, .8); tubo(nivel, .15, .3, plastico("#151517", .4), -2.9, p.T + .22, -2.6, "transistor", .15, .03); k.repetir(nivel, k.gCaixa(.03, .26, .03, .005), metal("#d5d9de", .3), [-.08, 0, .08].map((d) => [-2.9 + d, p.T + .12, -2.6]), "transistor"); p.usar(-2.9, -2.6, .4, .4); if (expansao) { caixa(nivel, .4, .4, 2, fosco, -4.3, p.T, -.1, "expansao", .03); p.usar(-4.3, -.1, .6, 2.2); } p.espalhar(46);
}
/** A fonte tem uma tomada só dela. */
export const fonteAntiga = (k, fora, rede = "120V 60Hz") => k.fonteDeFora(fora, 10.2, -3.8, -.25, { w: 2.4, h: 1.7, d: 3.2, etiqueta: "#c9c5ba", linhas: ["ATARI 7800", `ENTRADA ${rede}`, "SAÍDA 9V  1A"], acesa: null, cabo: [[-1.9, .6, -F - .05], [-1.6, .3, -F - 1.3], [1, .12, -F - 2.6], [7, .12, -F - 3.1], [9.9, .6, -5.6]], parede: [[10.8, .4, -5.4], [12, .12, -7.6], [14.2, .12, -9.8]] });

export default {
  comodo,
  montar: criar(),
  controle: (k, g) => proline(k, g),
  cena: "comidas",
  sobre: "Ficou pronto em 1984, mas a Atari foi vendida bem na hora, e ele passou dois anos guardado. Quando saiu, o Nintendinho já mandava. Um trunfo dele: roda também quase todos os cartuchos do Atari 2600.",
  ficha: [["Lançamento", "Maio de 1986, nos Estados Unidos"], ["Preço", "140 dólares"], ["Processador", "6502C, 1,79 MHz"], ["Memória", "4 KB"], ["Controles", "Dois, com alavanca e dois botões"]],
  dentro: ["De cima para baixo: o cartucho, a carcaça, a placa-mãe e a base. Na mesa, um dos controles abre também.", "O chip MARIA desenha os jogos dele. O TIA, o mesmo do Atari 2600, roda os cartuchos antigos e faz o som dos dois."],
  defeitos: [
    { titulo: "Aperto o botão e ele não liga", nome: "Botão de ligar", falha: "Gastou por dentro", peca: "liga", tela: "apagado", texto: "Os quatro botões da frente usam a mesma chavinha, que fica na placa. A de ligar é a que mais sofre com sujeira e uso.", conserto: "Um pouco de limpa-contatos costuma resolver. Se não voltar, solde uma chavinha nova: custa centavos." },
    { titulo: "Os jogos dele não abrem, só os do 2600", nome: "Chip MARIA", falha: "Queimou", peca: "maria", tela: "blocos", texto: "O MARIA só trabalha nos jogos do 7800. Por isso os cartuchos do 2600 continuam funcionando, e os outros viram uma bagunça.", conserto: "Limpe antes o encaixe do cartucho. Se continuar, só trocando o MARIA por um tirado de outro 7800." },
    { titulo: "A imagem está boa, mas sumiu o som", nome: "Chip TIA", falha: "Parou", peca: "tia", tela: "mudo", texto: "Ele veio do Atari 2600 e faz o som de quase todos os jogos. Quando falha de vez, os jogos do 2600 também param.", conserto: "O TIA de um Atari 2600 quebrado serve aqui. Dessolde com calma e ponha um soquete no lugar." },
    { titulo: "A fonte queimou e nenhuma outra serve", nome: "Tomada da fonte", falha: "Só aceita a da Atari", peca: "tomada", tela: "apagado", texto: "A Atari fez um plugue só para ele. Uma fonte comum de 9 volts não entra, e a original é difícil de achar.", conserto: "Muita gente troca a tomada por uma comum. Confira qual lado é o positivo antes de ligar." },
    { titulo: "A TV não mostra nada, só chuvisco", nome: "Caixinha da imagem", falha: "Enferrujou", peca: "antena", tela: "chuvisco", texto: "O jogo vira um canal de TV dentro desta caixa de metal. Se ela enferruja, somem a imagem e o som.", conserto: "Limpe a ferrugem e refaça as soldas. Hoje há uma plaquinha que pula essa caixa e melhora a imagem." },
    { titulo: "O controle só anda para três lados", nome: "Pastilhas do controle", falha: "Uma amassou", peca: "pastilhas", tela: "controle", texto: "Embaixo da alavanca há quatro pastilhas de metal, uma para cada lado. Cada uma estala e faz o contato.", conserto: "Abra o controle e limpe embaixo da pastilha. Se estiver amassada, troque por uma do mesmo tamanho." },
  ],
};
