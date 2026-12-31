// Xbox Series X, em pé como uma torre. Para abrir, ele deita, a caixa preta desliza para a frente e sobe.
import { Shape, redondo, circulo, comFuros, rotuloDisco, textura } from "../pecas.js";
import { modernas, etiquetaTecnica } from "../pecas-modernas.js";
import comodo from "../comodos/xsx.js";

const ALTO = 11.36, LADO = 5.7, F = LADO / 2, PE = .16; // Deitado, o topo dele fica à esquerda e o lado do disco, embaixo.
const suave = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
// As peças de dentro só sobem depois que a caixa sai.
const espera = (sobe, x = 0, z = 0) => (v) => { const u = suave(.3, 1, v); return [x * u, sobe * (u - v), z * u]; };

function montar(kit) {
  const { camada, repetir, caixa, tubo, laje, letreiro, impresso, disco, leitorOtico, placa, parafusos, plastico, liso, metal, prateado, luz, gCaixa, gTubo, nucleo, memoria, miudezas, regulagem, aletas, cobre, ventoinha, fonte, hdmi, usb, rede, forca, respiro, plano } = modernas(kit);
  const fosco = plastico("#1c1c1f", .62, .12), vao = liso("#040405", .95), chapa = metal("#b9bec5", .34), escuro = plastico("#141417", .6), verde = plastico("#2fae3a", .5);

  // Leitor de disco, no lado de baixo
  const base = camada(0, 0, { nome: "Leitor de Blu-ray" }), XL = 1.7, ZL = .1; laje(base, comFuros(redondo(5.4, 5.1, .14, XL, ZL), redondo(4.4, 3.8, .2, XL, ZL + .1)), .94, chapa, 0, .26, 0, null, .03); caixa(base, 4.5, .04, 3.9, escuro, XL, .32, ZL + .1, null, .01);
  tubo(base, .5, .24, metal("#c9cdd3", .2), XL - 1.05, .68, ZL + .1); tubo(base, .16, .16, metal("#eef0f3", .1), XL - 1.05, .9, ZL + .1); leitorOtico(base, XL - .05, .42, ZL + .1, 2.2, null, "lente"); plano(base, 1.9, .5, etiquetaTecnica(480, 130, ["LEITOR 4K ULTRA HD"], { barras: false }), XL + 1.3, 1.206, ZL - 2.24); caixa(base, 1.5, .8, 4.2, escuro, -2, .26, 0, null, .08); parafusos(base, [[-2.5, -1.7], [-2.5, 1.7], [-1.5, -1.7], [-1.5, 1.7]], 1.05);
  const cd = camada(1.24, 1.5, { nome: "Disco Blu-ray", mover: espera(1.5, 0, 1.5) }); disco(cd, 2.26, rotuloDisco("estrada", 2.4, "FORZA HORIZON 5", "BLU-RAY 4K", "#4a1747e6", "#ffd98a"), XL, 0, ZL + .1);

  // A placa foi dividida em duas. Esta fica com a memória dos jogos, a rede e as conexões.
  const baixo = camada(1.5, 3, { nome: "Placa das conexões", mover: espera(3) }), q = placa(baixo, 8.2, 5, .9, 0, { semente: 411, verde: "#173f33", claro: "#2b7a5c" }), S = "ssd", R = "radio";
  q.chip("PONTE SUL", "X975", 1.25, 1.25, .2, -.3, null, 4); caixa(baixo, 1.5, .1, 2.3, plastico("#123a2e", .5, .05), 2.7, q.T + .06, .6, S, .02); caixa(baixo, 1.3, .16, 1.9, prateado("#c9ced6", .3), 2.7, q.T + .15, .7, S, .03); plano(baixo, 1.1, 1.5, etiquetaTecnica(300, 420, ["SSD", "1 TB", "NVMe"], { faixa: "#107c10" }), 2.7, q.T + .316, .75, S); q.usar(2.7, .6, 1.7, 2.5);
  caixa(baixo, 1.1, .1, 1.5, plastico("#0f2f4a", .5, .05), -2, q.T + .02, .9, R, .02); caixa(baixo, .9, .16, 1, metal("#d3d7dc", .3), -2, q.T + .1, .75, R, .03); letreiro(baixo, "WI-FI", .2, "#30343c", -2, q.T + .265, .75, { peso: 800 }).userData.peca = R; [[-.28, "#e9e6dd"], [.28, "#2a2c31"]].forEach(([d, cor], i) => { tubo(baixo, .1, .12, metal("#d9b25a", .3), -2 + d, q.T + .1, 1.46, R, .1, .02); kit.cabo(baixo, [[-2 + d, q.T + .24, 1.46], [-2.2 + d, q.T + .5, 1.9], [-2.9, q.T + .4, 2.1 - i * .3], [-3.1, q.T + .3, .2 - i * .5]], .05, plastico(cor, .5), R); }); q.usar(-2, .9, 1.4, 1.8);
  q.chip("REDE", "", .6, .6, 1.6, -1.6, null, 4); [[3.6, 0], [4.35, 0]].forEach(([x]) => usb(baixo, x, .07, -2.5, { lado: -1, cor: "#3f74e6" })); rede(baixo, 2.6, .07, -2.48); caixa(baixo, 1, .3, .7, plastico("#101013", .5), 1.1, .07, -2.3, null, .04); q.usar(2.7, -2.2, 4.8, .7); miudezas(baixo, q, 105);

  // Chassi de alumínio, entre as duas placas
  const meio = camada(2, 3.9, { nome: "Chassi de alumínio", mover: espera(3.9) }); laje(meio, comFuros(redondo(9.6, 5.1, .2, .35, 0), redondo(1.6, .9, .1, -2.6, 1.4), redondo(1.6, .9, .1, -2.6, -1.4), circulo(.5, 3.9, 1.5), redondo(1.3, .5, .1, 3.6, -1.6)), .26, metal("#cbd0d6", .32), 0, 0, 0, null, .04); repetir(meio, gCaixa(.12, .12, 4.6, .03), metal("#dfe3e8", .3), [-1.3, .1, 1.5, 2.6].map((x) => [x, .24, 0])); parafusos(meio, [[-4.2, -2.2], [-4.2, 2.2], [4.8, -2.2], [4.8, 2.2]], .26);

  // Placa do processador
  const nivel = camada(2.4, 4.9, { nome: "Placa do processador", mover: espera(4.9) }), p = placa(nivel, 8.8, 5, .6, 0, { semente: 2010, verde: "#1b4a3a", claro: "#318a66" }), M = [-1.55, .57, 1.7];
  nucleo(nivel, p, "SOC", "8 NÚCLEOS + VÍDEO", 2.1, -1, 0, null, { parte: .66 }); memoria(nivel, p, [[-2.75, -1.1], [-2.75, 0], [-2.75, 1.1], [.75, -1.1], [.75, 0], [.75, 1.1], [M[0], M[2] + .05, Math.PI / 2], [-.45, M[2] + .05, Math.PI / 2], [M[0], -M[2] - .05, Math.PI / 2], [-.45, -M[2] - .05, Math.PI / 2]], { nome: "GDDR6", codigo: "16 GB" });
  regulagem(nivel, p, [[1.9, -.9], [2.5, -.9], [3.1, -.9], [1.9, .5], [2.5, .5], [3.1, .5]]); p.chip("VÍDEO", "HDMI 2.1", .72, .72, 3.7, -1.6, "hdmi", 4); hdmi(nivel, 3.7, .08, -2.52, { peca: "hdmi" }); caixa(nivel, .7, .05, .5, metal("#cfd3d9", .3), 3.7, .07, -2.24, "hdmi", .01); p.usar(3.7, -2.3, .9, .6); miudezas(nivel, p, 120);

  // Dissipador e fonte
  const frio = camada(2.82, 6.1, { nome: "Dissipador e fonte", mover: espera(6.1) }), fino = metal("#ccd1d7", .3); caixa(frio, 3.7, .22, 4.6, cobre(), -1.3, 0, 0, null, .06); aletas(frio, 4.5, 2.2, 4.7, -1.5, .22, 0, 34, fino, null, { fila: "z", base: .06, grosso: .045 }); [-1.9, 1.9].forEach((z) => caixa(frio, 4.5, .1, .5, chapa, -1.5, 2.4, z, null, .02));
  fonte(frio, 4.1, 2.3, 4.8, 3.2, .1, 0, { linhas: ["FONTE", "100-240V  50/60Hz", "315W"], cor: "#232429" }); forca(frio, 4.4, 1, -2.48, { peca: "fonte" }); caixa(frio, .5, .4, .7, plastico("#e9e4d6", .4), 1.3, .3, 1.4, "fonte", .04);

  // Ventoinha grande, no topo
  const topo = camada(.3, 5.1, { nome: "Ventoinha", mover: (v) => { const u = suave(.42, 1, v); return [-3.5 * u, 5.1 * (u - v), 0]; } }); ventoinha(topo, 2.36, 1.02, -ALTO / 2 + .34, F - .3, 0, { eixo: "x", pas: 7, cor: "#1d1e22", corPas: "#2f3138", marca: "130 MM" });
  // Painel de trás, com os recortes das entradas
  const tras = camada(.1, 2.6, { mover: espera(2.6, 0, -3.6) }); laje(tras, redondo(ALTO - .4, LADO - .4, .1), .14, fosco, 0, F - .1, -F + .01, null, .03).rotation.x = -Math.PI / 2; respiro(tras, 20, 16, .28, -1.9, F - .1, -F - .01, { de: "tras", r: .08 }); [[3.7, 2.62, .62, .3], [3.6, 1.6, .56, .28], [4.35, 1.6, .56, .28], [2.6, 1.72, .66, .56], [1.1, 1.6, 1.04, .32], [4.4, 4, .76, .44]].forEach(([x, y, w, h]) => caixa(tras, w, h, .04, vao, x, y - .1, -F - .005, null, .04));

  // Caixa de fora: uma peça só, aberta atrás
  const caixaPreta = camada(0, 13.4, { nome: "Caixa de fora", mover: (v) => [0, 13.4 * (suave(.2, .74, v) - v), 7.2 * (suave(0, .3, v) - suave(.58, 1, v))] }), e = .15, u = new Shape(); u.moveTo(-F, F); u.lineTo(-F, -F + .1); u.quadraticCurveTo(-F, -F, -F + .1, -F); u.lineTo(F - .1, -F); u.quadraticCurveTo(F, -F, F, -F + .1); u.lineTo(F, F); u.lineTo(F - e, F); u.lineTo(F - e, -F + e); u.lineTo(-F + e, -F + e); u.lineTo(-F + e, F); u.lineTo(-F, F);
  const casco = laje(caixaPreta, u, ALTO - .06, fosco, ALTO / 2 - .03, F, 0, null, .035, 3); casco.rotation.z = Math.PI / 2; [[ALTO / 2, 1], [-ALTO / 2 + .14, -1]].forEach(([x]) => { laje(caixaPreta, redondo(LADO - .02, LADO - .02, .1), .14, fosco, x, F, 0, null, .035).rotation.z = Math.PI / 2; });
  // Topo: furos redondos com o fundo verde, que só aparece de lado
  const FURO = .172, furos = []; for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) { const y = (i - 6) * .4, z = (j - 6) * .4, r = Math.hypot(y, z) / 3.4; furos.push([y, z, FURO - r * .05]); }
  [[verde, 0, -.006], [vao, .05, -.012]].forEach(([m, d, x]) => repetir(caixaPreta, gTubo(FURO, .012, FURO, .002), m, furos.map(([y, z, r]) => [-ALTO / 2 + x, F + y, z - d * .9, 0, 0, Math.PI / 2, r / FURO * (d ? .9 : 1)])).castShadow = false);
  tubo(caixaPreta, 2.2, PE, plastico("#111113", .7), ALTO / 2, F, 0, null, 2.3, .04).rotation.z = -Math.PI / 2;
  // Frente: fenda do disco, botões e entrada
  caixa(caixaPreta, 4.8, .2, .06, vao, XL, 1.05, F - .02, null, .02); [1.03, 1.26].forEach((y) => caixa(caixaPreta, 4.86, .02, .03, prateado("#5c5e66", .4), XL, y, F - .012, null, .006)); caixa(caixaPreta, .5, .15, .06, prateado("#4c4e55", .4), 4.62, 1.075, F - .01, null, .06); usb(caixaPreta, 4.4, 4.45, F - .02); tubo(caixaPreta, .11, .04, escuro, 3.5, 4.56, F, null, .11, .015).rotation.x = Math.PI / 2;
  impresso(caixaPreta, textura(128, 128, (g) => { g.fillStyle = "#fff"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.globalCompositeOperation = "destination-out"; g.lineWidth = 11; g.strokeStyle = "#000"; g.beginPath(); g.moveTo(22, 14); g.quadraticCurveTo(74, 44, 104, 116); g.moveTo(106, 14); g.quadraticCurveTo(54, 44, 24, 116); g.stroke(); }), .6, .6, "#ffffff", -4.72, 1.1, F + .006, { de: "frente" }).rotation.z = Math.PI / 2; letreiro(caixaPreta, "SERIES X", .2, "#6f727b", 5.2, F, F + .006, { de: "frente", peso: 700, espaco: 2 }).rotation.z = Math.PI / 2; caixa(caixaPreta, .3, .02, .03, luz("#ffffff", 1.6), -4.72, .7, F - .012, null, .006);

  const pose = (v) => { const t = v * Math.PI / 2, s = Math.sin(t), noAr = Math.sin(v * Math.PI) * 1.2; return { rz: -t, x: -F * s, y: (ALTO / 2 + PE) * s + noAr, noAr }; };
  return { saida: [-.2, 2.16, -F - .05], piso: [ALTO, LADO], pisoEmPe: [LADO, LADO], pose, escala: .84, largo: 15.4, alto: 12.6, abre: 7.4, centro: 5.9, sobe: 3.4 };
}

export default {
  comodo,
  montar,
  cena: "estrada",
  sobre: "Lançado em 2020, parece uma caixa de som, mas é uma torre de vento: uma ventoinha só, no alto, puxa todo o ar de baixo para cima. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "2020"], ["Processador", "AMD Zen 2, 8 núcleos de 3,8 GHz"], ["Memória", "16 GB"], ["Jogo", "Blu-ray 4K de até 100 GB"], ["Vendidos", "Número não divulgado; a estimativa é de 35 milhões, com o Series S"]],
  dentro: [
    "De cima para baixo: a caixa de fora, que é uma peça só, o dissipador ao lado da fonte, a placa do processador, o chassi de alumínio, a placa das conexões, o disco e o leitor.",
    "A placa-mãe foi cortada em duas, uma de cada lado do chassi. Assim o console coube em uma torre estreita e o ar passa pelos dois lados.",
  ],
  defeitos: [
    { titulo: "A TV fica sem sinal", nome: "Saída HDMI e chip de vídeo", falha: "Pinos tortos ou chip queimado", peca: "hdmi", tela: "semsinal",
      texto: "O console liga e apita, mas a tela fica preta. A entrada entorta quando alguém puxa o cabo, e o chip ao lado dela pode queimar com um pico de energia.",
      conserto: "Teste outro cabo e outra entrada da TV. Se não voltar, a entrada ou o chip precisam ser trocados na placa por quem sabe soldar." },
    { titulo: "Desliga sozinho no meio do jogo", nome: "Fonte de energia", falha: "Sem força", peca: "fonte", tela: "apagado",
      texto: "Quando o jogo exige mais, a fonte precisa entregar mais força. Se ela está fraca ou esquentou, o console apaga de uma vez, sem aviso.",
      conserto: "Ligue direto na parede, sem filtro de linha, e deixe esfriar. Se continuar, a fonte precisa ser trocada. Ela guarda energia: não abra a caixa dela." },
    { titulo: "O disco não é reconhecido", nome: "Lente do leitor", falha: "Suja ou gasta", peca: "lente", tela: "aviso", aviso: ["INSIRA UM", "DISCO"],
      texto: "O disco entra e o console continua pedindo um disco. Também acontece de ele fazer barulho ou devolver o disco sozinho.",
      conserto: "Limpe o disco e teste outro. Se nenhum funcionar, o leitor precisa de conserto, e a placa dele é casada com a do console." },
    { titulo: "Avisa que falta ventilação", nome: "Ventoinha", falha: "Poeira ou saída tapada", peca: "ventoinha", tela: "aviso", aviso: ["O XBOX PRECISA", "DE VENTILAÇÃO"],
      texto: "Todo o ar quente sai pela grade de cima. Um pano, um livro ou muita poeira ali já bastam para o console esquentar e se desligar.",
      conserto: "Deixe a grade livre e um palmo de espaço em volta. Desligado da tomada, aspire a poeira por cima e pelos furos de trás." },
    { titulo: "Mostra um código de erro ao ligar", nome: "Memória SSD", falha: "Dados corrompidos ou chip com defeito", peca: "ssd", tela: "aviso", aviso: ["ALGO DEU", "ERRADO  E105"],
      texto: "O sistema e os jogos ficam nesta plaquinha. Se uma atualização é interrompida ou a peça falha, o console para na tela de erro.",
      conserto: "Tente a recuperação do sistema com um pendrive. Se o erro voltar, é a plaquinha. Ela solta da placa, mas uma nova precisa ser preparada para o console." },
    { titulo: "O controle perde a conexão", nome: "Placa sem fio", falha: "Interferência ou programa antigo", peca: "radio", tela: "controle",
      texto: "O personagem para e aparece o aviso de controle desconectado, mesmo com pilha nova. Aconteceu tanto no começo que a Microsoft lançou uma correção.",
      conserto: "Atualize o console e o controle. Deixe o aparelho longe do roteador e de outros metais e pareie de novo. Se só um controle falha, o problema é nele." },
  ],
};
