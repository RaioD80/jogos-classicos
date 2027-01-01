// Vectrex, de 1982: o console que já vem com a tela. Um raio desenha linhas de luz, e uma folha de plástico dá as cores.
import { Group, redondo, comFuros, textura } from "../pecas.js";
import { portateis } from "../pecas-portateis.js";
import { antigas } from "../pecas-antigas.js";
import { VECTREX, corpoVectrex, tampaVectrex } from "../controles-antigos.js";
import { CylinderGeometry, DoubleSide, MeshStandardMaterial } from "../lib/three.js";
import estrelas82 from "../comodos/estrelas82.js";
import "../cenas/minestorm.js";

const LARG = 7.4, PROF = 9.2, F = PROF / 2, VAO = 2, TETO = 10.3, Y = 5.95, TW = 5.1, TH = 6.8; // VAO: o espaço aberto embaixo da tela. Y: o meio dela

// A película do jogo: azul transparente, com a borda amarela e o nome embaixo
const pelicula = (c) => textura(540, 720, (g, w, h) => {
  g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 34); g.clip(); g.fillStyle = c.fundo; g.fillRect(0, 0, w, h); g.strokeStyle = c.grade; g.lineWidth = 2; for (let i = 1; i < 12; i++) { g.beginPath(); g.moveTo(i * 45, 0); g.lineTo(i * 45, h); g.stroke(); } for (let i = 1; i < 16; i++) { g.beginPath(); g.moveTo(0, i * 45); g.lineTo(w, i * 45); g.stroke(); }
  g.strokeStyle = c.borda; g.lineWidth = 26; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 38); g.stroke(); g.fillStyle = c.faixa; [[28, 1], [w - 28, -1]].forEach(([x, l]) => { g.beginPath(); g.moveTo(x, 20); g.lineTo(x + l * 150, 20); g.lineTo(x + l * 128, 52); g.lineTo(x, 52); g.fill(); });
  g.fillStyle = c.borda; g.beginPath(); g.moveTo(w * .22, h - 8); g.lineTo(w * .28, h - 62); g.lineTo(w * .72, h - 62); g.lineTo(w * .78, h - 8); g.fill(); g.fillStyle = c.letra; g.font = "400 38px 'Bagel Fat One', Gabarito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MINE STORM", w / 2, h - 32, w * .4);
});

export const criar = ({ marca = "GCE", nome = "VECTREX", tinta = VECTREX.azul, verde = "#2f6f45", claro = "#4a9560", semente = 82, volts = "120V", folha = {} } = {}) => (kit, _, telaPropria) => {
  const k = portateis(kit), v = antigas(k), { camada, caixa, tubo, laje, perfil, frontal, repetir, cabo, letreiro, plastico, liso, metal, borracha, gCaixa, gTubo } = k, preto = plastico("#1b1b1e", .44), fosco = plastico("#111113", .6), vao = liso("#060607", .95), cores = { ...VECTREX, azul: tinta, nome };
  const base = camada(0, 0, { nome: "Base" }), ZP = F - 2.5; laje(base, redondo(LARG - 1, PROF - .7, .3), .24, fosco, 0, .12, 0, null, .06); repetir(base, gTubo(.34, .12), borracha("#0d0d0f"), [[-2.7, -3.6], [2.7, -3.6], [-2.7, 3.6], [2.7, 3.6]].map(([x, z]) => [x, 0, z]));
  // Parede do vão da frente, com a chave de ligar, as duas tomadas e o botão RESET
  frontal(base, redondo(LARG - 1, 1.62, .1, 0, -1.14), .14, preto, 0, 0, ZP, null, .03); k.nove(base, -.5, 1.02, ZP + .2, "tomadas"); k.nove(base, 1.1, 1.02, ZP + .2, "tomadas"); k.botao(base, .42, .36, plastico("#2a2a2e", .4), -2.3, 1.1, ZP + .14, "chave", .07); caixa(base, .06, .34, .03, liso("#e8ecf4", .5), -2.3, 1.1, ZP + .5, "chave", .005); k.botao(base, .24, .2, plastico("#b8281e", .36), 2.5, 1.1, ZP + .14, null, .05);
  letreiro(base, "VOLUME", .14, "#c8ccd4", -2.3, .46, ZP + .15, { de: "frente", peso: 700 }); letreiro(base, "RESET", .14, "#c8ccd4", 2.5, .6, ZP + .15, { de: "frente", peso: 700 }); [["1", -.5], ["2", 1.1]].forEach(([n, x]) => letreiro(base, n, .18, "#c8ccd4", x, .5, ZP + .15, { de: "frente", peso: 800 }));
  v.trafo(base, -1.6, .36, -3, { w: 2.7, h: 2.1, d: 2.1 }); const som = new Group(); som.position.set(1.9, 1.5, -3); som.rotation.x = .5; base.add(som); k.falante(som, 0, 0, 0, 1.15, "som"); tubo(som, .6, .5, metal("#8f949b", .4), 0, -.46, 0, "som", .6, .06); caixa(base, 2.3, 1, .3, metal("#a7acb3", .4), 1.9, .36, -3.5, null, .04);

  // Placa-mãe deitada, entre o vão e o transformador
  const logica = camada(.5, 1.5, { nome: "Placa-mãe", frente: .5 }), p = k.placa(logica, 6.2, 3.9, 0, .05, { semente, verde, claro }); [["68A09", "PROCESSADOR", 2.2, .7, -1.7, 1.3, "processador"], ["6522A", "CONTROLES E TELA", 2.2, .7, -1.7, .3, "via"], ["MINE STORM", "MEMÓRIA DO JOGO", 1.7, .7, .7, 1.3, "rom"], ["2114", "", .9, .44, .3, .35], ["2114", "", .9, .44, 1.5, .35], ["AY-3-8912", "SOM", 1.6, .6, -2, -.75, "ay"], ["LF347N", "GUIA DO RAIO", .96, .46, -.2, -.75, "deflexao"], ["CD4052", "", .9, .42, 1, -.75], ["MC1408", "", .9, .42, -.2, -1.45], ["LF353", "", .5, .4, -2.4, -1.45]].forEach((c) => p.chip(...c));
  caixa(logica, .62, .74, 2.9, plastico("#16161a", .5), 2.66, p.T, .5, "encaixe", .05); caixa(logica, .03, .2, 2.5, vao, 2.975, p.T + .28, .5, "encaixe", .005); repetir(logica, gCaixa(.05, .1, .07, .01), metal("#e0b04a", .3), Array.from({ length: 16 }, (_, i) => [2.98, p.T + .38, -.68 + i * .157]), "encaixe"); p.usar(2.7, .5, .8, 3.1); [[1.1, -1.4, .17, .36], [1.7, -1.42, .17, .36]].forEach((c) => p.capacitor(...c)); p.espalhar(40);

  // Placa de força, em pé do lado esquerdo: cuida da energia, do som e de empurrar o raio
  const forca = camada(.5, 2.6, { nome: "Placa de força", mover: (a) => [-4.6 * a, 0, 0] }), pe = new Group(); pe.position.set(-3.1, 4.1, -.9); pe.rotation.z = -Math.PI / 2; forca.add(pe); const q = k.placa(pe, 6.8, 6, 0, 0, { semente: semente + 9, verde: "#a07a42", claro: "#b48f55" }), al = metal("#c8ccd1", .34), chapa = (x, z, w, nomes, peca) => { caixa(pe, w, .8, .1, al, x, q.T, z, peca, .015); repetir(pe, gCaixa(.05, .64, .2, .012), al, Array.from({ length: Math.round(w / .3) }, (_, i) => [x - w / 2 + .16 + i * .3, q.T + .06, z - .14]), peca); nomes.forEach((n, i) => { const o = x + (i - (nomes.length - 1) / 2) * .7; caixa(pe, .5, .52, .18, plastico("#17171a", .6, .1), o, q.T + .2, z + .14, peca, .03); }); q.usar(x, z, w, .8); };
  tubo(pe, .62, 1.1, fosco, -2.3, q.T, -2, "alta", .58, .1); caixa(pe, 1.1, .6, 1, fosco, -2.3, q.T, -2, "alta", .08); q.usar(-2.3, -2, 1.5, 1.5); chapa(-.1, -2.3, 1.7, [1, 2], "saidax"); chapa(2.2, -2.3, 1.5, [1, 2], "regulador"); [[-2.6, .6], [-1.8, .6], [-1, .6]].forEach(([x, z]) => { caixa(pe, .5, .34, .5, plastico("#2f5fb0", .5), x, q.T, z, "pots", .04); tubo(pe, .16, .1, liso("#f2ecd8", .5), x, q.T + .32, z, "pots"); caixa(pe, .24, .02, .05, vao, x, q.T + .42, z, "pots", .004); q.usar(x, z, .6, .6); });
  q.chip("LM386", "", .72, .46, .7, .7, "amplificador"); q.capacitor(1.5, .7, .2, .4, "amplificador"); [[2.6, -.9, .36, .8], [1.7, -.9, .3, .7], [.9, -1, .24, .54], [2.6, .5, .26, .6]].forEach((c) => q.capacitor(...c, "filtros")); caixa(pe, .7, .3, .3, liso("#f2ecd8", .5), .9, q.T, 2.3, "conector", .03); repetir(pe, gTubo(.05, .2), metal("#dfe3e8", .3), [0, 1, 2, 3].map((i) => [.66 + i * .16, q.T + .2, 2.3]), "conector"); q.usar(.9, 2.3, .9, .5); q.espalhar(34);

  const tubao = camada(VAO, 4.3, { nome: "Tubo de imagem" }), ZT = F - 1.3; v.cinescopio(tubao, 5.7, 7.5, 0, Y - VAO, ZT); k.visor(tubao, TW - .1, TH - .13, telaPropria(), 0, Y - VAO, ZT + .03, "tela").rotation.x = 0;
  const filme = camada(VAO, 4.3, { nome: "Película colorida", frente: 3.2 }); k.plano(filme, TW, TH, pelicula({ fundo: "rgba(28,84,206,.36)", grade: "rgba(140,190,255,.22)", borda: "#f0c93a", faixa: "#e0443a", letra: "#c8281e", ...folha }), 0, Y - VAO, ZT + .12, "pelicula", { transparent: true, depthWrite: false, roughness: .1 }).rotation.x = 0;

  // Carcaça: o corpo, a moldura funda da tela, o teto arredondado e as duas pernas
  const casca = camada(0, 11.8, { nome: "Carcaça" }), R = Array.from({ length: 7 }, (_, i) => { const a = i / 6 * Math.PI / 2; return [F - .8 + Math.cos(a) * .8, 11.2 - .74 + Math.sin(a) * .74]; }); perfil(casca, [[F - 1.8, VAO], [F - 1.8, TETO + .1], [-3.4, TETO + .1], [-F, 8.9], [-F, VAO]], LARG, preto, 0, 0, 0, null, .1); perfil(casca, [[F + .02, TETO + .06], ...R, [-2.2, 11.2], [-3.9, TETO + .06]], LARG + .04, preto, 0, 0, 0, null, .06);
  frontal(casca, comFuros(redondo(LARG, TETO - VAO, .14, 0, -(TETO + VAO) / 2), redondo(6.6, 7.3, .3, 0, -Y)), 1.8, preto, 0, 0, F - 1.8, null, .07); const funil = new CylinderGeometry(1, 1, 1, 4, 1, true).rotateY(Math.PI / 4).rotateX(Math.PI / 2), pt = funil.attributes.position; for (let i = 0; i < pt.count; i++) { const fora = pt.getZ(i) > 0; pt.setXYZ(i, Math.sign(pt.getX(i)) * (fora ? 3.28 : TW / 2), Math.sign(pt.getY(i)) * (fora ? 3.63 : TH / 2), fora ? F - .12 : F - 1.14); }
  const dentro = funil.toNonIndexed(); dentro.computeVertexNormals(); k.por(casca, dentro, new MeshStandardMaterial({ color: "#161618", roughness: .5, side: DoubleSide }), 0, Y, 0); [-1, 1].forEach((l) => perfil(casca, [[F - .5, 0], [F - .16, VAO + .1], [-F, VAO + .1], [-F, 0]], .44, preto, l * (LARG / 2 - .22), 0, 0, null, .05)); caixa(casca, LARG - .1, VAO, .3, preto, 0, .06, -F + .16, null, .04);
  caixa(casca, .05, 1.2, 3.6, fosco, LARG / 2, .34, .5, null, .02); caixa(casca, .04, .6, 2.9, vao, LARG / 2 + .02, .62, .5, null, .01); letreiro(casca, nome, .32, tinta, 0, TETO - .4, F + .002, { de: "frente", peso: 800, espaco: nome.length > 8 ? 4 : 10, italico: true }); letreiro(casca, marca, marca.length > 4 ? .2 : .26, cores.vermelho, -LARG / 2 + .36 + marca.length * .1, TETO - .38, F + .002, { de: "frente", peso: 900, espaco: 1 });
  repetir(casca, gCaixa(4.6, .05, .16, .02), vao, Array.from({ length: 9 }, (_, i) => [0, 11.19, 1.6 - i * .42])); caixa(casca, 1.5, .5, .03, liso("#d9dce2", .5), 1.7, 3, -F - .01, null, .01); letreiro(casca, volts, .2, "#26282c", 1.7, 3.16, -F - .03, { de: "frente", peso: 700 });

  // O controle fica na mesa, na frente do console, preso pelo fio enrolado
  const posto = (c) => { const g = new Group(); g.position.set(-.7, 0, 8.3); g.rotation.y = .16; c.add(g); return g; }; corpoVectrex(k, posto(camada(0, 0, { nome: "Controle" })), cores, "alavanca", "botoes"); tampaVectrex(k, posto(camada(.48, 1.7, { nome: "Tampa do controle" })), cores, "alavanca");
  v.enrolado(base, [[-.5, 1.02, ZP + .3], [-.5, .95, ZP + 1.1], [-.1, .4, ZP + 2.2], [1.4, .3, F + .9], [1.2, .3, F + 1.9], [-.2, .32, F + 2], [-.52, .34, 7.1]], { R: .2, r: .07, voltas: 30, peca: "fio" }); cabo(camada(0, 0, { nome: "Fio da tomada", solta: true }), [[-1.8, .9, -F], [-1.9, .5, -F - 1.4], [-3, .13, -F - 3], [-6, .13, -F - 5], [-8, .13, -F - 9]], .12, plastico("#141416", .5));
  return { semTv: true, inteiro: true, saida: [0, 1, -F], piso: [LARG, PROF], largo: 14.5, alto: 13.4, abre: 14, centro: 5.1, sobe: 5.6 };
};

export default {
  comodo: estrelas82,
  montar: criar(),
  cena: "minestorm",
  legenda: "Na tela dele fica assim",
  sobre: "É o único console que já vinha com uma tela feita para linhas de luz, como a das máquinas de fliperama do Asteroids. Ela é em preto e branco: as cores vêm de uma folha de plástico diferente para cada jogo.",
  ficha: [["Lançamento", "1982, nos Estados Unidos"], ["Preço", "199 dólares"], ["Processador", "Motorola 68A09, 1,5 MHz"], ["Memória", "1 KB"], ["Tela", "9 polegadas, em pé, de linhas"], ["Jogo", "Mine Storm já vem dentro dele"]],
  dentro: ["O tubo de vidro ocupa quase tudo. Na esquerda fica a placa de força, em pé. Embaixo, a placa-mãe deitada, com o Mine Storm guardado em um chip.", "Na TV comum, o raio varre a tela inteira, linha por linha. Aqui ele vai direto de um ponto ao outro, como uma caneta, e por isso as linhas são tão lisas."],
  defeitos: [
    { titulo: "Não liga", nome: "Transformador", falha: "Fusível de dentro queimou", peca: "trafo", tela: "apagado", texto: "Dentro dele, no meio do fio enrolado, há um fusível escondido. Se o transformador esquenta demais, o fusível abre e a energia não passa mais.", conserto: "Troque o transformador inteiro por um novo, com as mesmas tensões de saída." },
    { titulo: "O jogo trava depois da fase 13", nome: "Memória do jogo", falha: "Erro de fábrica", peca: "rom", tela: "parado", texto: "A lista de fases do Mine Storm só tinha 13 linhas. Quem passava da última via o console travar.", conserto: "Não é peça quebrada. Quem reclamava recebia de graça, pelo correio, o cartucho Mine Storm II, já sem o erro." },
    { titulo: "Tem som, mas a tela fica escura", nome: "Chip que guia o raio", falha: "Queimou", peca: "deflexao", tela: "sosom", texto: "Este chip diz ao raio para onde ir. Sem ele, o raio ficaria parado em um ponto só, e uma proteção apaga a tela para não queimar o vidro.", conserto: "Troque o chip LF347, que é comum e barato. Ponha um soquete no lugar para facilitar a próxima troca." },
    { titulo: "A imagem virou um risco em pé", nome: "Transistores do raio", falha: "Queimaram", peca: "saidax", tela: "empe", texto: "Eles empurram o raio para os lados. Quando queimam, ele só consegue subir e descer, e o jogo inteiro vira uma linha.", conserto: "Troque os transistores. É serviço de técnico: o tubo guarda energia alta mesmo fora da tomada." },
    { titulo: "A nave não atira mais", nome: "Borracha dos botões", falha: "Não encosta mais", peca: "botoes", tela: "semtiro", texto: "O botão 4 é o do tiro, o mais apertado do jogo. A pontinha preta da borracha gasta e para de fechar o contato.", conserto: "Abra o controle e limpe os contatos com álcool isopropílico. Se não bastar, troque a borracha." },
    { titulo: "O alto-falante não para de zumbir", nome: "Amplificador do som", falha: "Pega ruído da placa", peca: "amplificador", tela: null, texto: "Nos primeiros aparelhos, o som é aumentado na mesma placa que cuida da energia. O zumbido muda conforme o desenho da tela.", conserto: "Existem kits que levam o som por outro caminho e calam o zumbido. Muita gente gosta dele e deixa assim." },
  ],
};
