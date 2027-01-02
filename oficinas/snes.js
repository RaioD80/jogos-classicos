// Super Nintendo (modelo americano, o mesmo vendido no Brasil), por dentro e por fora.
import { Group, redondo, comFuros, rotulo } from "../pecas.js";
import comodo from "../comodos/snes.js";

const LARG = 9.4, PROF = 9.6;

/** Placa-mãe e blindagem, iguais às do Super Famicom. */
export function miolo({ camada, repetir, caixa, tubo, adesivo, blindagem, encaixe, placa, plastico, liso, metal, gCaixa }) {
  // Placa
  const nivel = camada(.5, -.6, { nome: "Placa-mãe" }), p = placa(nivel, 8.4, 8.4, 0, 0, { semente: 11 });
  encaixe(nivel, 5.4, 0, -1.5);
  p.usar(0, -1.5, 5.8, 1.1);
  p.chip("S-CPU", "5A22-02", 1.35, 1.35, -2.7, .5, null, 4);
  p.chip("S-PPU1", "5C77-01", 1.25, 1.25, -.8, .5, "ppu", 4);
  p.chip("S-PPU2", "5C78-03", 1.25, 1.25, 1, .5, "ppu", 4);
  p.chip("WRAM", "LH68120", 1.5, .75, -2.6, 2.3); p.chip("VRAM", "32K x 8", 1.15, .55, -.5, 2.2); p.chip("VRAM", "32K x 8", 1.15, .55, 1, 2.2);
  p.chip("CIC", "F411A", .85, .4, -3.3, -1.1);
  // Módulo de som: plaquinha blindada encaixada na placa
  caixa(nivel, 1.9, .1, 3, plastico("#1f5c3a", .4), 3, .24, 1.4, "som"); caixa(nivel, 1.8, .52, 2.9, metal("#c9cdd2", .3), 3, .32, 1.4, "som", .04);
  adesivo(nivel, 1.3, .01, .62, rotulo(400, 190, null, 0, { titulo: "SOM SHVC", faixa: .92, fundo: "#eceade", cor: "#2a2833" }), 3, .84, 1.1, "som");
  repetir(nivel, gCaixa(.08, .012, .5, .005), liso("#2a2d33", .8), [-.6, -.36, -.12, .12, .36, .6].map((x) => [3 + x, .84, 2.2]), "som");
  p.usar(3, 1.4, 2.1, 3.2);
  // Entrada de energia: fusível, regulador e capacitores
  tubo(nivel, .1, .62, liso("#e9e1cf", .15), -2.9, .2, -3.3, "fusivel").rotation.z = Math.PI / 2;
  [-2.96, -3.46].forEach((x) => { const c = tubo(nivel, .125, .13, metal("#dfe2e6", .2), x, .2, -3.3, "fusivel"); c.rotation.z = Math.PI / 2; });
  p.usar(-3.2, -3.3, 1, .5);
  p.regulador(-1.7, -3.5);
  [[-.6, -3.3, .28, .72], [.2, -3.3, .24, .6], [.9, -3.4, .19, .46]].forEach((c) => p.capacitor(...c)); p.capacitor(-3.6, 3.5, .16, .36, null);
  caixa(nivel, 1.6, .5, .62, metal(), 2.6, .07, -3.6, null, .04); p.usar(2.6, -3.6, 1.8, .8);
  p.espalhar(70);

  // Blindagem, com janela para o cartucho
  const blind = camada(.62, 1.9, { nome: "Blindagem" });
  blindagem(blind, 8, 7.9, .44, [redondo(5.8, 1.1, .1, 0, -1.5), redondo(1.9, 3, .1, 2.9, 1.45)], [[-3.4, .5, 9, 3], [-3.4, 2.3, 12, 2]]);
}

// etiqueta: outro jogo no cartucho, com cena, titulo, fundo e cor.
function montar(kit, { cena = "ovo", titulo = "SUPER MARIO WORLD", fundo = "#c42a22", cor = "#ffd93b" } = {}) {
  const { camada, repetir, caixa, laje, perfil, letreiro, adesivo, bandeja, tomada, plastico, liso, luz, gCaixa } = kit;
  const claro = plastico("#a8a7af", .5), medio = plastico("#7f7d89", .5), escuro = plastico("#5d5a68", .55), vao = liso("#0d0c11", .9), roxo = plastico("#5b45a3", .38, .06);

  // Base, com as duas entradas de controle e a luz
  const base = camada(0, -2.7, { nome: "Base" }), f = PROF / 2;
  bandeja(base, LARG, PROF, .3, 1.12, medio);
  [-1.75, 1.75].forEach((x) => {
    caixa(base, 2.5, .84, .1, escuro, x, .2, f, null, .04);
    tomada(base, 2.1, .56, x, .34, f + .05, [-.78, -.56, -.34, -.12, .32, .54, .76].map((a) => [a, 0]), { r: .2 });
  });
  letreiro(base, "1", .24, "#d8d4dc", -3.3, .62, f + .015, { de: "frente" }); letreiro(base, "2", .24, "#d8d4dc", 3.3, .62, f + .015, { de: "frente" });
  caixa(base, .3, .14, .06, luz("#ff3b26"), -4.05, .58, f + .01, null, .03);

  miolo(kit);

  // Tampa: corpo baixo, bloco alto do cartucho e a faixa das chaves
  const tampa = camada(1.12, 5.1, { nome: "Tampa" }), t = "tampa";
  perfil(tampa, [[-f, 0], [f, 0], [f, .26], [f - .5, .62], [-f, .82]], LARG, claro, 0, 0, 0, t, .1);
  perfil(tampa, [[-4.55, .4], [1.5, .4], [1.2, 1.1], [.6, 1.42], [-4.1, 1.42], [-4.55, 1.05]], 6.3, claro, 0, 0, 0, t, .12);
  // Fenda do cartucho, com as duas portinhas contra poeira
  caixa(tampa, 5.3, .03, 1.02, vao, 0, 1.4, -1.5, null, .01);
  laje(tampa, comFuros(redondo(5.6, 1.32, .14, 0, 0), redondo(5.24, .96, .06)), .06, medio, 0, 1.4, -1.5, null, .02);
  [-1, 1].forEach((l) => { const d = caixa(tampa, 5.2, .03, .46, escuro, 0, 1.41, -1.5 + l * .245, null, .01); d.rotation.x = l * .07; });
  // Frisos dos dois lados
  [-1, 1].forEach((l) => { for (let i = 0; i < 4; i++) { const m = caixa(tampa, .07, .05, 7.4, medio, l * (3.5 + i * .28), .7, -.45, t, .02); m.rotation.x = .022; } });
  // Painel escuro com as chaves roxas e o botão de ejetar
  const painel = new Group(); painel.position.set(0, .66, 2.95); painel.rotation.x = .045; tampa.add(painel);
  caixa(painel, 6.3, .1, 1.95, medio, 0, 0, 0, null, .04);
  [[-2.1, "POWER"], [2.1, "RESET"]].forEach(([x, nome], n) => {
    caixa(painel, 1.8, .03, 1.02, vao, x, .09, -.12, null, .01);
    const z = n ? -.12 : -.24;
    caixa(painel, 1.68, .26, .76, roxo, x, .06, z, null, .08);
    repetir(painel, gCaixa(1.4, .05, .05, .02), roxo, [-.2, -.07, .06, .19].map((d) => [x, .31, z + d]));
    letreiro(painel, nome, .24, "#f0edf4", x, .1, .68, { espaco: 5 });
  });
  caixa(painel, 1.75, .06, 1.2, escuro, 0, .08, -.12, null, .02); caixa(painel, 1.6, .24, 1.04, claro, 0, .08, -.12, null, .1);
  letreiro(painel, "EJECT", .24, "#f0edf4", 0, .1, .68, { espaco: 5 });
  letreiro(tampa, "Super Nintendo", .42, "#4d4857", 0, 1.43, -.05, { peso: 800, espaco: 1 });

  // Cartucho
  const cart = camada(2.1, 7, { nome: "Cartucho" }), z = -1.5;
  caixa(cart, 5, 2.9, .72, plastico("#99979f", .5), 0, 0, z, null, .08);
  [-1, 1].forEach((l) => { caixa(cart, .56, 2.7, .86, plastico("#a7a5ad", .5), l * 2.14, 0, z, null, .06); repetir(cart, gCaixa(.5, .06, .03, .01), medio, [.3, .5, .7, .9, 1.1].map((y) => [l * 2.14, y, z + .435])); });
  caixa(cart, 3.6, .5, .06, medio, 0, .12, z + .37, null, .02);
  adesivo(cart, 3.5, 1.95, .02, rotulo(1050, 585, cena, 3.2, { titulo, fundo, cor }), 0, .78, z + .365);

  return { piso: [LARG, PROF], largo: 13.6, alto: 8, abre: 10.5, centro: 1.7, sobe: 2.1, saida: [1.2, .8, -PROF / 2], porta: [-1.75, .64, PROF / 2] };
}

export default {
  montar,
  comodo,
  cena: "ovo",
  sobre: "Lançado no Japão em 1990, chegou ao Brasil em 1993. Role a página para desmontar o console e arraste para girar.",
  ficha: [["Lançamento", "1990 no Japão, 1991 nos EUA"], ["Processador", "5A22, até 3,58 MHz"], ["Memória", "128 KB, mais 64 KB de vídeo"], ["Jogo", "Cartucho"], ["Vendidos", "49,1 milhões"]],
  dentro: [
    "De cima para baixo: o cartucho, a tampa com as chaves roxas, a blindagem de metal contra interferência, a placa e a base.",
    "A CPU comanda o jogo e as duas PPU montam a imagem. O módulo de som foi feito pela Sony, anos antes do PlayStation. A memória principal tem 128 KB, cerca de mil vezes a do Atari 2600.",
  ],
  defeitos: [
    { titulo: "Aparecem blocos no lugar do jogo", nome: "Encaixe do cartucho", falha: "Contatos sujos ou oxidados", peca: "encaixe", tela: "blocos",
      texto: "É o defeito mais comum. Os contatos do encaixe ou do cartucho estão sujos ou oxidados, e o console lê dados errados.",
      conserto: "Limpe os contatos dos dois com álcool isopropílico e espere secar. Se não resolver, o encaixe do Super Nintendo sai da placa sem solda e pode ser trocado." },
    { titulo: "O console não liga", nome: "Fusível", falha: "Queimado", peca: "fusivel", tela: "apagado",
      texto: "Uma fonte errada costuma queimar o fusível. Ele se sacrifica para proteger os chips.",
      conserto: "Confira se a fonte é a certa antes de tudo. Depois troque o fusível por um do mesmo valor." },
    { titulo: "Faltam pedaços da imagem", nome: "Chips de imagem (PPU)", falha: "Um dos dois falhou", peca: "ppu", tela: "riscado",
      texto: "As duas PPU desenham cenário e personagens. Se uma falha, aparecem riscos e partes do jogo somem.",
      conserto: "Limpe o encaixe primeiro, porque o sintoma é parecido. Se for a PPU, só trocando o chip por um de outra placa." },
    { titulo: "O jogo fica sem som", nome: "Módulo de som", falha: "Parou de funcionar", peca: "som", tela: "mudo",
      texto: "O módulo de som tem processador e memória próprios. Com defeito, o jogo fica mudo ou trava ao abrir.",
      conserto: "Teste outro cabo de vídeo. Nos primeiros modelos o módulo é encaixado, então vale tirar, limpar os contatos e encaixar de novo." },
    { titulo: "Uma faixa escura passa pela imagem", nome: "Capacitores", falha: "Secaram com o tempo", peca: "capacitores", tela: "tremendo",
      texto: "Com os anos, os capacitores secam e deixam de alisar a energia. A sujeira elétrica vai parar na imagem.",
      conserto: "Troque os capacitores por novos, com os mesmos valores." },
    { titulo: "O plástico ficou amarelo", nome: "Carcaça", falha: "Plástico amarelado", peca: "tampa", tela: null, tinta: "#a8925c",
      texto: "O plástico cinza amarela com o tempo, a luz e o calor. É só aparência: o console funciona igual.",
      conserto: "Água oxigenada em creme e luz ultravioleta clareiam a peça desmontada, mas ela pode amarelar de novo." },
  ],
};
