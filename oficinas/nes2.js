// NES 2 e Famicom AV: o Nintendo de 8 bits refeito em 1993, pequeno e com o cartucho entrando por cima.
import { Shape, redondo, circulo, comFuros, rotulo } from "../pecas.js";
import { cruz, poco } from "../controles.js";
import comodo from "../comodos/nes.js";

const LARG = 6.1, PROF = 6.3, F = PROF / 2, ZC = -.95;

/** O controle dos dois, que ganhou o apelido de osso de cachorro. */
export function osso(k, g) {
  const corpo = k.plastico("#b9b6b5", .46), medio = k.plastico("#8f8c90", .48), preto = k.plastico("#222126", .42), t = .5, r = 1.6, s = new Shape(); s.absarc(-2.5, 0, r, t, 2 * Math.PI - t); s.absarc(2.5, 0, r, Math.PI + t, 3 * Math.PI - t);
  k.laje(g, s, .9, corpo, 0, .06, 0, null, .28, 7); poco(k, g, 1.1, -2.5, .965, 0, medio); cruz(k, g, preto, -2.5, .94, 0, 1.36); k.laje(g, redondo(2.5, 1.16, .56), .03, medio, 0, 0, 0, null, .01).position.set(2.5, .95, .02);
  [[1.9, .02, "B"], [3.1, .02, "A"]].forEach(([x, z, l]) => { k.tubo(g, .42, .22, k.plastico("#c22a20", .26, .03), x, .97, z, null, .42, .09); k.letreiro(g, l, .24, "#b3242c", x + .02, .975, z + .84, { peso: 800 }); }); [-.42, .42].forEach((x) => { k.caixa(g, .7, .12, .24, k.borracha("#2b2a30"), x, .95, .3, null, .06).rotation.y = .5; });
  k.letreiro(g, "SELECT  START", .17, "#b3242c", 0, .975, .82, { peso: 800, espaco: 1 }); k.letreiro(g, "Nintendo", .3, "#b3242c", 0, .975, -.56, { peso: 800, italico: true }); k.tubo(g, .2, .5, medio, 0, .48, -1.2).rotation.x = -Math.PI / 2; k.encostar(g, 7.8, 3.1, 0, 0);
}

/** Desenha os dois. av: o japonês, de tampa lisa e cartucho pequeno. */
export function compacto(kit, av = false) {
  const { camada, repetir, caixa, tubo, laje, perfil, letreiro, adesivo, bandeja, blindagem, encaixe, tomada, placa, plastico, liso, metal, gCaixa } = kit;
  const claro = plastico(av ? "#dcd8cf" : "#b7b5b6", .5), escuro = plastico(av ? "#a9a5a0" : "#56555c", .52), vao = liso("#08080a", .95), cor = "#b3242c", botao = plastico(cor, .4, .04), H = av ? .92 : 1.3;

  const base = camada(0, -2.5, { nome: "Base" }), fb = F - .02; bandeja(base, LARG, PROF, .5, .84, escuro);
  [[.75, "1"], [2.1, "2"]].forEach(([x, n]) => { tomada(base, 1.1, .56, x, .22, fb, [[-.3, .1], [-.1, .1], [.1, .1], [.3, .1], [-.3, -.1], [-.1, -.1], [.1, -.1]], { r: .06, peca: x < 1 ? "porta" : null }); letreiro(base, n, .2, "#e9e6ea", x - .72, .5, fb + .01, { de: "frente", peso: 800 }); });
  letreiro(base, "Nintendo", .32, av ? "#7a1c24" : "#e8636a", -1.7, .5, fb + .006, { de: "frente", peso: 800 });

  const nivel = camada(.4, -.8, { nome: "Placa-mãe" }), p = placa(nivel, 5.5, 5.5, 0, 0, { semente: 93, verde: "#1f6a45", claro: "#2f8a5c" }), S = "saida"; encaixe(nivel, av ? 4.3 : 4.9, 0, ZC, "encaixe", { alto: av ? .76 : 1 }); p.usar(0, ZC, 5.2, 1);
  p.chip("CPU", "RP2A03G", 2, .58, -1.45, .5); p.chip("PPU", "RP2C02G", 2, .58, 1.4, .5, "ppu"); p.chip("RAM", "2K x 8", 1.15, .5, -1.8, 1.6); p.chip("RAM", "2K x 8", 1.15, .5, -.4, 1.6); p.chip("74HC373", "", .95, .42, 1.1, 1.6); caixa(nivel, .55, .26, .22, metal("#dfe2e6", .2), 2.1, .07, 1.6, null, .1); p.usar(2.1, 1.6, .7, .5);
  p.regulador(-2, -2.1); caixa(nivel, 1, .72, .06, metal("#c4c8ce", .3), -2, .1, -2.42, "regulador", .01); p.capacitor(-1.1, -2.2, .22, .56, "ppu"); p.capacitor(-.6, -2.2, .17, .4, "ppu"); p.usar(-2, -2.3, 1.1, .8);
  // Saída de imagem: caixinha de antena no americano, tomada de vídeo no japonês
  if (av) { caixa(nivel, 1.6, .5, .8, plastico("#232329", .5), 1.3, .07, -2.45, S, .05); caixa(nivel, 1.24, .26, .06, vao, 1.3, .18, -2.86, S, .03); letreiro(nivel, "VÍDEO E SOM", .16, "#d9d7dc", 1.3, .575, -2.4, { peso: 800 }).userData.peca = S; } else { caixa(nivel, 1.8, .6, 1, metal("#cfd3d8", .3), 1.3, .07, -2.3, S, .04); [[.8, -2.1], [1.8, -2.1]].forEach(([x, z]) => tubo(nivel, .11, .02, vao, x, .67, z, S)); letreiro(nivel, "ANTENA", .2, "#40444c", 1.3, .675, -2.5, { peso: 800 }).userData.peca = S; tubo(nivel, .16, .4, metal("#d9dde2", .25), 1.3, .34, -2.8, S).rotation.x = -Math.PI / 2; } p.usar(1.3, -2.3, 2, 1.1);
  [[-2.1, "chave"], [2.1, null]].forEach(([x, P]) => { caixa(nivel, .8, .34, .42, plastico("#1d1d22", .5), x, .07, 2.3, P, .04); caixa(nivel, .22, .22, .2, metal("#dfe2e6", .3), x - .1, .4, 2.3, P, .03); p.usar(x, 2.3, 1, .6); }); p.espalhar(44);

  const blind = camada(.52, .9, { nome: "Blindagem" }); blindagem(blind, 5.3, 5.2, .3, [redondo(5, 1.7, .08, 0, ZC - .5), redondo(1, .7, .06, -2, 2.3), redondo(1, .7, .06, 2.1, 2.3)], [[-2.1, .3, 15, 3]]);

  // Tampa: sobe em curva até a fenda. No americano, um degrau a mais segura o cartucho alto.
  const tampa = camada(.84, 4.6, { nome: "Tampa" }), costas = -F, curva = av ? [[costas, 0], [F, 0], [F, .26], [F - .5, .56], [.9, .74], [.35, H], [costas + .3, H], [costas, H - .3]] : [[costas, 0], [F, 0], [F, .26], [F - .5, .56], [1.2, .7], [.35, .82], [-.05, H], [-1.85, H], [-2.35, .92], [costas, .84]]; perfil(tampa, curva, LARG, claro, 0, 0, 0, null, .13);
  const wF = av ? 4.1 : 4.75; laje(tampa, comFuros(redondo(wF + .24, 1.06, .12, 0, ZC), redondo(wF, .78, .05, 0, ZC)), .05, escuro, 0, H - .01, 0, null, .015); caixa(tampa, wF, .02, .78, vao, 0, H - .015, ZC, null, .005); [-1, 1].forEach((l) => repetir(tampa, gCaixa(.05, .03, 1.5, .01), escuro, [0, 1, 2, 3].map((i) => [l * (2 + i * .2), av ? .665 : .672, 1.45, 0, .1])));
  [[-1.9, "POWER"], [1.9, "RESET"]].forEach(([x, nome], i) => { const y = .56; caixa(tampa, 1.36, .03, .66, vao, x, y - .02, 2.42, null, .01).rotation.x = .16; const b = caixa(tampa, i ? 1.24 : .78, .22, .5, botao, x + (i ? 0 : -.24), y - .02, 2.4, null, .09); b.rotation.x = .16; letreiro(tampa, nome, .19, cor, x, y - .055, 2.92, { peso: 800, espaco: 2 }).rotation.x = -Math.PI / 2 + .3; });
  letreiro(tampa, av ? "FAMILY COMPUTER" : "ENTERTAINMENT SYSTEM", .22, cor, 0, .755, av ? 1.5 : 1.62, { peso: 800, espaco: 2 }).rotation.x = -Math.PI / 2 + .1;

  const cart = camada(av ? 1.16 : 1.3, 6, { nome: "Cartucho" });
  if (av) { caixa(cart, 4.05, 2.6, .64, plastico("#d8302a", .42), 0, 0, ZC, null, .09); adesivo(cart, 3.5, 1.5, .02, rotulo(1050, 450, "blocos", 1.1, { titulo: "SUPER MARIO BROS.", fundo: "#1c3f94", cor: "#ffffff", faixa: .22 }), 0, .56, ZC + .325); }
  else { const cinza = plastico("#8d898f", .5); caixa(cart, 4.5, 4.9, .64, cinza, 0, 0, ZC, null, .06); repetir(cart, gCaixa(.05, 3.2, .06, .01), plastico("#6f6b72", .5), Array.from({ length: 8 }, (_, i) => [-2.1 + i * .1, 1.2, ZC + .31])); adesivo(cart, 3.2, 3.7, .02, rotulo(880, 1018, "blocos", 1.1, { titulo: "SUPER MARIO BROS.", fundo: "#1c3f94", cor: "#ffb14a", faixa: .15 }), .45, .95, ZC + .325); }

  return { saida: [1.3, .8, -F], porta: [.75, .5, F + .05], piso: [LARG, PROF], largo: 12, alto: av ? 6.6 : 8.4, abre: av ? 8.6 : 10.4, centro: av ? 1.3 : 2, sobe: 1.8, escala: 1.08 };
}

export default {
  comodo,
  controle: osso,
  montar: (kit) => compacto(kit),
  cena: "blocos",
  sobre: "Em 1993, com o Super Nintendo já nas lojas, a Nintendo refez o NES pequeno e barato. O cartucho passou a entrar por cima, e a luz que piscava sem parar ficou no passado.",
  ficha: [["Lançamento", "1993, nos Estados Unidos"], ["Processador", "Ricoh 2A03, 1,79 MHz"], ["Memória", "2 KB, mais 2 KB de vídeo"], ["Jogo", "Os mesmos cartuchos do NES"], ["Mudou", "Cartucho por cima e sem o chip de trava. Em troca, só tem saída de antena"]],
  dentro: [
    "De cima para baixo: o cartucho em pé, a tampa com as duas chaves vermelhas, a blindagem, a placa única e a base.",
    "Sumiram a gaveta, as molas e o chip de trava, justamente as peças que mais davam defeito no primeiro NES.",
  ],
  defeitos: [
    { titulo: "Listras na vertical da imagem", nome: "Chip de imagem (PPU)", falha: "Ruído na placa", peca: "ppu", tela: "riscado",
      texto: "Quase todos têm: linhas finas e fixas, mais claras no fundo azul. O sinal de vídeo passa perto demais dos outros na placa.",
      conserto: "A Nintendo chegou a trocar a placa de quem reclamava. Hoje, um técnico puxa a imagem direto do chip e instala uma saída AV." },
    { titulo: "Aparecem blocos no lugar do jogo", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "blocos",
      texto: "Sem o chip de trava, ele não fica reiniciando como o primeiro NES. Mas, se os contatos estiverem sujos, o jogo abre todo embaralhado.",
      conserto: "Limpe o cartucho e o encaixe com álcool isopropílico. Aqui não há gaveta para gastar, e quase sempre a limpeza resolve." },
    { titulo: "Imagem ruim na TV nova", nome: "Saída de antena", falha: "Única saída que ele tem", peca: "saida", tela: "tremendo",
      texto: "O primeiro NES tinha duas saídas, e a melhor foi cortada para baratear este. Pela antena, a imagem chega com chuvisco e cores lavadas.",
      conserto: "Aperte bem o cabo da antena e procure o canal 3 ou 4. Para uma imagem limpa, dá para instalar uma saída AV por dentro." },
    { titulo: "Não liga", nome: "Regulador de energia", falha: "Queimou", peca: "regulador", tela: "apagado",
      texto: "A peça transforma a energia da fonte nos 5 volts dos chips. Fonte errada ou curto na tomada de trás acabam com ela.",
      conserto: "Teste a fonte primeiro. Depois troque o regulador, um 7805, preso na chapa de metal que espalha o calor." },
    { titulo: "Liga e desliga sozinho", nome: "Chave de ligar", falha: "Contato gasto", peca: "chave", tela: "piscando",
      texto: "A chave vermelha desliza sobre dois contatos. Com sujeira ou desgaste, a energia vai e volta com qualquer toque no console.",
      conserto: "Pingue limpa-contatos na chave e deslize várias vezes, com ele fora da tomada. Se não firmar, troque a chave." },
    { titulo: "O controle falha", nome: "Entrada do controle", falha: "Pinos soltos", peca: "porta", tela: "controle",
      texto: "Quem tropeça no fio puxa a tomada junto. Os pinos se soltam da placa, e um botão ou uma direção para de funcionar.",
      conserto: "Teste o controle na outra entrada. Se lá funcionar, refaça a solda dos sete pinos desta. Os controles do primeiro NES também servem." },
  ],
};
