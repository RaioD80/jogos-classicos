// Odyssey 100, de 1975: a Magnavox troca as plaquinhas por quatro chips e põe os botões no próprio aparelho.
import { Group, redondo, circulo, comFuros, textura } from "../pecas.js";
import { portateis } from "../pecas-portateis.js";
import { antigas } from "../pecas-antigas.js";
import original from "./magnavox.js";

const LARG = 12.8, PROF = 7.2, F = PROF / 2, BAIXO = .95, ALTO = 2.3, INC = Math.atan2(ALTO - BAIXO, PROF), MEIO = (BAIXO + ALTO) / 2, PW = 12, PD = 6.5, PX = 150, GIROS = [[-5.1, -.6], [-3.75, .5], [-2.4, 1.1]], Z = 1.55;

// Painel: três botões de cada lado, a régua do placar e, no meio, a velocidade, a linha e o jogo
const painel = (titulo, jogos, { fundo, tinta, realce }) => textura(PW * PX, PD * PX, (g, w, h) => {
  const X = (x) => w / 2 + x * PX, Y = (z) => h / 2 + z * PX, texto = (t, x, z, c, cor = tinta, peso = 800, e = 1) => { g.font = `${peso} ${c}px Gabarito, sans-serif`; g.letterSpacing = `${e}px`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = cor; g.fillText(t, X(x) + e / 2, Y(z)); g.letterSpacing = "0px"; };
  g.fillStyle = fundo; g.fillRect(0, 0, w, h); texto(titulo, 0, -2.5, 118, tinta, 900, 16); texto("MAGNAVOX", 0, -1.86, 32, realce, 700, 14); g.strokeStyle = realce; g.lineWidth = 7;
  [-1, 1].forEach((l) => { g.beginPath(); g.roundRect(X(l * 3.75) - 2.06 * PX, Y(.56), 4.12 * PX, 2.4 * PX, 34); g.stroke(); });
  [-1, 1].forEach((l) => { const t = l < 0 ? "JOGADOR 1" : "JOGADOR 2"; g.font = "800 34px Gabarito, sans-serif"; g.letterSpacing = "4px"; const lar = g.measureText(t).width + 30; g.letterSpacing = "0px"; g.fillStyle = fundo; g.fillRect(X(l * 3.75) - lar / 2, Y(2.96) - 20, lar, 40); texto(t, l * 3.75, 2.96, 34, realce, 800, 4); GIROS.forEach(([x], i) => texto(["SOBE", "LADO", "CURVA"][l < 0 ? i : 2 - i], l < 0 ? x : -GIROS[2 - i][0], 2.5, 32)); });
  [-1, 1].forEach((l) => { for (let n = 0; n <= 15; n++) { const x = l * 3.75 - 1.86 + n * .248; g.fillStyle = tinta; g.fillRect(X(x) - 2, Y(-.66), 4, 14); if (n % 5 === 0) texto(String(n), x, -.84, 27); } texto("PLACAR", l * 3.75, -1.24, 25, realce, 800, 4); });
  texto("BOLA", -.62, -1, 28); texto("LINHA", .62, -1, 28); jogos.forEach((n, i) => texto(n, .62, .62 + i * 1.2 / jogos.length + .2, 28)); g.textAlign = "center"; texto("LIGA", 0, 2, 27); texto("DESLIGA", 0, 2.92, 27);
});

/** cor e cores do painel, título, jogos e quantos chips há na placa. */
export const criar = ({ cor, painelCores, titulo, jogos, chips = 4, verde = "#3f6a2a", claro = "#5c8a3e", semente = 100 }) => (kit) => {
  const k = portateis(kit), v = antigas(k), { camada, repetir, caixa, tubo, laje, perfil, placa, parafusos, letreiro, plastico, liso, metal, borracha, pilha, contato, falante, plano, gCaixa, gTubo } = k, casca = plastico(cor, .32, .04), preto = plastico("#1f1c1d", .46, .1), fosco = plastico("#131214", .6), vao = liso("#060607", .95), inclinado = (c) => { const g = new Group(); g.rotation.x = INC; c.add(g); return g; };

  const base = camada(0, -2.6, { nome: "Base" }); laje(base, redondo(LARG - .1, PROF - .1, .2), .14, preto, 0, .1, 0, null, .04); laje(base, comFuros(redondo(LARG - .1, PROF - .1, .2), redondo(LARG - .4, PROF - .4, .1)), .42, preto, 0, .2, 0, null, .02); repetir(base, gTubo(.34, .12), borracha("#17171a"), [[-5.4, -2.8], [5.4, -2.8], [-5.4, 2.8], [5.4, 2.8]].map(([x, z]) => [x, 0, z]));
  [-3.3, -.72].forEach((z) => caixa(base, 6.6, .6, .1, fosco, -1.6, .22, z, null, .02)); [-4.9, 1.7].forEach((x) => caixa(base, .1, .6, 2.6, fosco, x, .22, -2.01, null, .02)); const tras = new Group(); tras.position.z = -F; tras.rotation.y = Math.PI; base.add(tras); [[-4.2, .22], [-2.9, .17]].forEach(([x, r]) => tubo(tras, r, .07, metal("#d9dce0", .25), x, .46, .02).rotation.x = Math.PI / 2);
  const pilhas = camada(0, -1.5, { nome: "Seis pilhas médias" }); [-3.85, -1.6, .65].forEach((x, i) => [-2.55, -1.48].forEach((z, j) => pilha(pilhas, x, .72, z, .43, 1.66, { emZ: false, lado: (i + j) % 2 ? -1 : 1, peca: "pilhas", faixa: "#2f62b8" }))); [[-4.82, 1], [1.62, -1]].forEach(([x, l]) => [-2.55, -1.48].forEach((z) => contato(pilhas, x, .72, z, .38, { emZ: false, lado: l, peca: "contatos" }))); pilhas.children.forEach((m) => { if (m.userData.peca === "contatos" && m.position.x < 0) m.userData.fio = true; }); // a seta aponta para o lado direito

  const nivel = camada(.5, 0, { nome: "Placa-mãe" }), p = placa(nivel, 11.6, 3.7, 0, 1.35, { semente, verde, claro, peca: "placa" }), lugares = chips === 4 ? [[-4.3, 1], [-2, 1], [1.7, 1], [4, 1]] : [[-4.6, .7], [-2.7, .7], [1.6, .7], [3.6, .7], [-3.6, 2.1], [2.6, 2.1]];
  lugares.forEach(([x, z], i) => p.chip("TEXAS", `CHIP ${i + 1}`, chips === 4 ? 1.55 : 1.4, .56, x, z, `chip${i + 1}`)); v.chaveNaPlaca(nivel, p, 0, .55, { peca: "jogos", w: .9, h: .3, haste: .34 }); v.chaveNaPlaca(nivel, p, 0, 2.3, { peca: "liga", w: .8, h: .26, haste: .26 }); v.modulador(nivel, 5, p.T, chips === 4 ? 2.5 : 2.2, { w: 1.2, d: .9, h: .42, nome: "TV" }); p.usar(5, chips === 4 ? 2.5 : 2.2, 1.4, 1.2); p.capacitor(-5.3, 2.3, .22, .5, "capacitores"); p.capacitor(-5.3, 1.5, .16, .4, "capacitores"); p.espalhar(46);
  const som = camada(.3, .3, { nome: "Alto-falante" }); caixa(som, 2.6, .12, 2.3, fosco, 3.9, 0, -2.1, null, .04); falante(som, 3.9, .14, -2.1, 1, "som");

  // Os seis botões dos jogadores giram potenciômetros presos em duas chapas
  const meio = camada(MEIO, 1.7, { nome: "Potenciômetros" }), gm = inclinado(meio); [-1, 1].forEach((l) => { laje(gm, comFuros(redondo(4.1, 1.4, .12, l * 3.75, Z), ...GIROS.map(([x]) => circulo(.17, l * Math.abs(x), Z))), .08, metal("#b9bec4", .36), 0, -.3, 0, null, .015); GIROS.forEach(([x], i) => v.potenciometro(gm, l * Math.abs(x), -.3, Z, { peca: l > 0 && i === 2 ? "pot" : "pots", r: .38, haste: .6 })); }); caixa(gm, 2, .08, .9, metal("#b9bec4", .36), 0, -.3, -.55, null, .02); [-.62, .62].forEach((x) => v.potenciometro(gm, x, -.22, -.5, { peca: "velocidade", r: .3, haste: .5 }));

  // Tampa inclinada com o painel e as duas réguas de correr do placar
  const tampa = camada(.56, 3.4, { nome: "Tampa" }); perfil(tampa, [[F, 0], [F, BAIXO - .56], [-F, ALTO - .56], [-F, 0]], LARG, casca, 0, 0, 0, null, .16); const cara = new Group(); cara.position.y = MEIO - .56; cara.rotation.x = INC; tampa.add(cara); laje(cara, redondo(PW, PD, .2), .04, fosco, 0, -.01, 0, null, .012); plano(cara, PW - .1, PD - .1, painel(titulo, jogos, painelCores), 0, .034, 0, null, { roughness: .46 });
  [[-1, 7], [1, 4]].forEach(([l, n]) => { caixa(cara, 3.86, .02, .16, vao, l * 3.75, .028, -.42, null, .004); const c = caixa(cara, .22, .22, .44, plastico(painelCores.realce, .36), l * 3.75 - 1.86 + n * .248, .03, -.42, "regua", .05); c.castShadow = true; }); v.corredica(cara, -.3, .036, .98, { emPe: true, cor: painelCores.realce, lado: -1 }); v.corredica(cara, 0, .036, 2.46, { emPe: true, cor: painelCores.tinta, lado: -1 }); parafusos(tampa, [], 0);
  const cima = camada(MEIO, 4.7, { nome: "Botões giratórios" }), gc = inclinado(cima); [-1, 1].forEach((l) => GIROS.forEach(([x, giro]) => v.giratorio(gc, l * Math.abs(x), .045, Z, .5, { giro: l * giro, alto: .46, topo: "#d4d7db" }))); [[-.62, .8], [.62, -.4]].forEach(([x, giro]) => v.giratorio(gc, x, .045, -.5, .3, { giro, alto: .3, topo: null, cor: "#2a2729" }));
  return { saida: [2.9, .46, -F], piso: [LARG, PROF], largo: 15.6, alto: 5, abre: 9.2, centro: 1.4, sobe: 1.3 };
};

export default {
  ...original,
  controle: null,
  montar: criar({ cor: "#e4611c", painelCores: { fundo: "#211b19", tinta: "#f6ecd6", realce: "#f09a3a" }, titulo: "ODYSSEY 100", jogos: ["TÊNIS", "HÓQUEI"] }),
  cena: "tenis100",
  sobre: "Três anos depois, a Magnavox lançou este aparelho laranja, mais simples. Saíram os cartões e as folhas de plástico. Ficaram dois jogos na memória, e o placar era marcado à mão, em duas réguas.",
  ficha: [["Lançamento", "1975, nos Estados Unidos"], ["Jogo", "Dois na memória: tênis e hóquei"], ["Controles", "Três botões de girar para cada jogador, no aparelho"], ["Pilhas", "Seis médias, ou fonte de 9 volts"], ["Preço", "99,95 dólares"], ["Mudou", "Quatro chips no lugar das plaquinhas, e agora tem som"]],
  dentro: [
    "De cima para baixo: os botões, a tampa com o painel, os potenciômetros, o alto-falante, a placa com quatro chips, as pilhas e a base.",
    "As doze plaquinhas de 1972 viraram quatro chips da Texas Instruments. O placar continua fora da tela: são duas réguas de correr, de 0 a 15, que o jogador empurra com o dedo.",
  ],
  defeitos: [
    { titulo: "Não liga mais com pilhas", nome: "Contatos das pilhas", falha: "Corroídos pelo vazamento", peca: "contatos", tela: "apagado",
      texto: "Pilhas esquecidas por anos vazam. O líquido corrói os contatos de metal, e a energia não passa mais.",
      conserto: "Limpe com vinagre, lixe de leve e guarde o aparelho sempre sem pilhas." },
    { titulo: "O jogador treme na tela", nome: "Potenciômetro", falha: "Sujo por dentro", peca: "pot", tela: "raquete",
      texto: "Girar o botão raspa uma trilha de carvão. Com o tempo ela junta sujeira, e o quadrado pula sem ninguém mexer.",
      conserto: "Aplique limpa-contatos e gire de um lado ao outro várias vezes." },
    { titulo: "A linha do meio sumiu", nome: "Um dos quatro chips", falha: "Queimou", peca: "chip3", tela: "semlinha",
      texto: "Os chips dividem o trabalho entre eles. Quando um queima, some só o pedaço da imagem que ele fazia.",
      conserto: "O chip não é mais fabricado. O jeito é tirar um bom de outro Odyssey 100." },
    { titulo: "O jogo ficou mudo", nome: "Alto-falante", falha: "Parou de vibrar", peca: "som", tela: "mudo",
      texto: "O som sai do próprio aparelho, e não da TV. Com umidade e poeira, o alto-falante pequeno para.",
      conserto: "Teste com uma pilha: se não estalar, troque por um novo do mesmo tamanho." },
    { titulo: "A imagem falha ao trocar de jogo", nome: "Chave dos jogos", falha: "Contato oxidado", peca: "jogos", tela: "piscando",
      texto: "A chave de correr passa de um contato de metal para outro. Oxidados, eles falham, e a imagem vai e volta.",
      conserto: "Aplique limpa-contatos e corra a chave de um lado ao outro umas vinte vezes." },
    { titulo: "Só aparece chuvisco", nome: "Saída para a TV", falha: "Solda solta", peca: "antena", tela: "chuvisco",
      texto: "Esta caixinha transforma o jogo em um canal de TV. Os puxões no cabo soltam a solda do encaixe.",
      conserto: "Refaça a solda do encaixe e confira se a TV está no canal certo, 3 ou 4." },
  ],
};
