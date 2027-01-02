// Super Nintendo Jr.: o último Super Nintendo, pequeno, com quase tudo em um chip só.
import { redondo, comFuros, rotulo } from "../pecas.js";
import comodo from "../comodos/snes.js";

const LARG = 8.7, PROF = 7.2, F = PROF / 2, ZC = -1.35;

/** Desenha os dois. japao: o Super Famicom Jr., com botões cinza e cartucho redondo. */
export function pequeno(kit, japao = false) {
  const { camada, repetir, caixa, tubo, laje, perfil, letreiro, adesivo, bandeja, blindagem, encaixe, tomada, placa, plastico, liso, metal, gCaixa } = kit;
  const claro = plastico(japao ? "#d6d3cd" : "#b3b1b8", .48), medio = plastico(japao ? "#b3b0ae" : "#8d8b95", .48), escuro = plastico("#5d5a68", .52), vao = liso("#0d0c11", .9), botao = plastico(japao ? "#77747c" : "#5b45a3", .38, .06), TINTA = japao ? "#5d5a62" : "#4d4857";

  const base = camada(0, -2.5, { nome: "Base" }); bandeja(base, LARG - .04, PROF - .04, .9, .96, medio);
  [[-1.4, "1"], [1.4, "2"]].forEach(([x, n], i) => { caixa(base, 2.4, .72, .1, escuro, x, .18, F - .02, null, .04); tomada(base, 2.04, .5, x, .29, F + .03, [-.78, -.56, -.34, -.12, .32, .54, .76].map((a) => [a, 0]), { r: .18, peca: i ? null : "porta" }); letreiro(base, n, .22, japao ? "#5d5a62" : "#e9e6ea", Math.sign(x) * 2.84, .52, F - .012, { de: "frente", peso: 800 }); });

  // Placa única: o chip principal faz o trabalho de três
  const nivel = camada(.44, -.8, { nome: "Placa-mãe" }), p = placa(nivel, 7.9, 6.2, 0, 0, { semente: 97, verde: "#1f6040", claro: "#2f7f55" }), S = "forca"; encaixe(nivel, 5.4, 0, ZC); p.usar(0, ZC, 5.8, 1.1);
  p.chip("S-CPUN", "TRÊS EM UM", 1.75, 1.75, -1.7, .75, "chip", 4); p.chip("WRAM", "128 KB", 1.5, .75, .5, .4); p.chip("VRAM", "64 KB", 1.5, .75, .5, 1.4); p.chip("S-APU", "SOM", 1.3, 1.3, 2.5, .8, "som", 4); p.chip("CIC", "F411B", .8, .4, -3.3, -.2);
  [[-3.3, -2.35]].forEach(([x, z]) => { caixa(nivel, .82, .62, .9, plastico("#1b1b20", .5), x, .07, z, S, .06); tubo(nivel, .2, .06, vao, x, .4, z - .44, S).rotation.x = -Math.PI / 2; tubo(nivel, .06, .12, metal("#d9b25a", .3), x, .4, z - .46, S).rotation.x = -Math.PI / 2; letreiro(nivel, "10 V", .2, "#e9eaee", x, .695, z, { peso: 800 }).userData.peca = S; p.usar(x, z, 1.1, 1.1); });
  tubo(nivel, .1, .56, liso("#e9e1cf", .15), -2.2, .2, -2.5, "fusivel").rotation.z = Math.PI / 2; [-2.24, -2.72].forEach((x) => { tubo(nivel, .125, .12, metal("#dfe2e6", .2), x, .2, -2.5, "fusivel").rotation.z = Math.PI / 2; }); p.usar(-2.45, -2.5, .9, .4); p.regulador(-1.3, -2.45); [[-.5, -2.5, .24, .6], [.05, -2.5, .19, .46]].forEach((c) => p.capacitor(...c));
  caixa(nivel, 1.6, .5, .8, plastico("#232329", .5), 1.7, .07, -2.6, null, .05); caixa(nivel, 1.24, .26, .06, vao, 1.7, .18, -3.01, null, .03); p.usar(1.7, -2.6, 1.8, 1); p.espalhar(64);
  const blind = camada(.58, 1.3, { nome: "Blindagem" }); blindagem(blind, 7.6, 5.9, .34, [redondo(5.8, 1.1, .1, 0, ZC), redondo(3, .9, .08, -2.1, -2.45)], [[-3.2, 0, 22, 3], [-3.2, 1.6, 22, 2]]);

  // Tampa: uma onda só, da frente baixa até a fenda
  const tampa = camada(.96, 4.9, { nome: "Tampa" }), T = 1.26, W = japao ? 5.3 : 5.2; laje(tampa, redondo(LARG, PROF, .95), .56, claro, 0, -.02, 0, null, .2, 6); perfil(tampa, [[-F + .3, .3], [1.6, .3], [.9, .62], [.2, 1.08], [-.3, T], [-2.5, T], [-F + .35, .9]], 6.6, claro, 0, 0, 0, null, .16);
  laje(tampa, comFuros(redondo(W + .34, 1.3, .16, 0, ZC), redondo(W, .94, .06, 0, ZC)), .05, medio, 0, T - .005, 0, null, .015); caixa(tampa, W, .02, .94, vao, 0, T - .012, ZC, null, .005); [-1, 1].forEach((l) => { caixa(tampa, W - .1, .03, .44, escuro, 0, T, ZC + l * .235, null, .01).rotation.x = l * .07; });
  [[-3, "POWER"], [3, "RESET"]].forEach(([x, nome], n) => { laje(tampa, redondo(1.7, .92, .3), .03, vao, 0, 0, 0, null, .005).position.set(x, .53, 1.9); caixa(tampa, n ? 1.5 : 1, .26, .7, botao, x + (n ? 0 : -.24), .5, 1.9, null, .14); repetir(tampa, gCaixa(n ? 1.1 : .6, .03, .05, .01), botao, [-.14, 0, .14].map((d) => [x + (n ? 0 : -.24), .75, 1.9 + d])); letreiro(tampa, nome, .2, TINTA, x, .545, 2.72, { peso: 800, espaco: 3 }); });
  letreiro(tampa, japao ? "SUPER FAMICOM" : "Super Nintendo", .42, TINTA, 0, .545, 2.35, { peso: 800, espaco: 1 });

  const cart = camada(1.86, 6.6, { nome: "Cartucho" });
  if (japao) { laje(cart, redondo(5.05, 3, .42), .74, plastico("#8f8d92", .48), 0, 1.5, ZC - .37, null, .1, 4).rotation.x = Math.PI / 2; } else { caixa(cart, 5, 2.9, .72, plastico("#99979f", .5), 0, 0, ZC, null, .08); [-1, 1].forEach((l) => { caixa(cart, .56, 2.7, .86, plastico("#a7a5ad", .5), l * 2.14, 0, ZC, null, .06); repetir(cart, gCaixa(.5, .06, .03, .01), medio, [.3, .5, .7, .9, 1.1].map((y) => [l * 2.14, y, ZC + .435])); }); }
  adesivo(cart, 3.5, 1.95, .02, rotulo(1050, 585, "ovo", 3.2, { titulo: "SUPER MARIO WORLD", fundo: "#c42a22", cor: "#ffd93b" }), 0, .72, ZC + .37);

  return { saida: [1.7, .8, -F], porta: [-1.4, .54, F + .03], piso: [LARG, PROF], largo: 13, alto: 7.4, abre: 9.8, centro: 1.6, sobe: 1.9 };
}

export default {
  comodo,
  montar: (kit) => pequeno(kit),
  cena: "ovo",
  sobre: "Em 1997, com o Nintendo 64 já nas lojas, saiu este Super Nintendo pequeno e barato. Roda todos os cartuchos, mas perdeu o botão de ejetar, a luz e a entrada de baixo.",
  ficha: [["Lançamento", "1997, nos Estados Unidos"], ["Processador", "5A22, até 3,58 MHz"], ["Memória", "128 KB, mais 64 KB de vídeo"], ["Jogo", "Os mesmos cartuchos"], ["Mudou", "A CPU e os dois chips de imagem viraram um só, e a imagem ficou mais nítida"]],
  dentro: ["De cima para baixo: o cartucho, a tampa com as duas chaves, a blindagem, a placa única e a base.", "O módulo de som, que no primeiro era uma placa separada, virou um chip. Com menos peças, a placa é quase metade da original."],
  defeitos: [
    { titulo: "Só liga se mexer no fio", nome: "Tomada da fonte", falha: "Quebrada", peca: "forca", tela: "piscando",
      texto: "É o defeito mais comum deste modelo. A tomada é de plástico e fica solta na borda da placa. Um puxão no fio quebra o pino do meio.",
      conserto: "Não force o plugue. A tomada é trocada com solda, e as novas, com reforço de metal, custam pouco." },
    { titulo: "Aparecem blocos no lugar do jogo", nome: "Encaixe do cartucho", falha: "Contatos sujos", peca: "encaixe", tela: "blocos",
      texto: "Sem o botão de ejetar, muita gente arranca o cartucho torto. Os contatos se sujam, se abrem e passam a ler errado.",
      conserto: "Puxe o cartucho reto, com as duas mãos. Limpe os contatos com álcool isopropílico e espere secar." },
    { titulo: "Não liga", nome: "Fusível", falha: "Queimado", peca: "fusivel", tela: "apagado",
      texto: "Uma fonte errada queima o fusível, que se sacrifica para proteger os chips. Como este modelo não tem luz, parece que o defeito é na TV.",
      conserto: "Confira a fonte e teste outra TV. Depois troque o fusível por um do mesmo valor." },
    { titulo: "A imagem sai errada ou preta", nome: "Chip principal", falha: "Queimou", peca: "chip", tela: "riscado",
      texto: "Um chip só faz o trabalho de três. Se ele falha, o jogo não abre ou a imagem vem cheia de riscos, e não há como trocar só uma parte.",
      conserto: "Limpe o encaixe primeiro, porque o sintoma é parecido. Se for o chip, só com outro tirado de uma placa igual." },
    { titulo: "O jogo fica sem som", nome: "Chip de som", falha: "Parou de funcionar", peca: "som", tela: "mudo",
      texto: "O som tem processador e memória próprios, agora dentro de um chip. Com defeito, o jogo fica mudo ou trava ao abrir.",
      conserto: "Teste outro cabo e outra entrada da TV. Se o chip falhou, ele precisa ser trocado com ar quente." },
    { titulo: "O controle falha", nome: "Entrada do controle", falha: "Pinos frouxos", peca: "porta", tela: "controle",
      texto: "As entradas são soldadas direto na placa, sem reforço. Quem puxa pelo fio afrouxa os pinos, e alguns botões param.",
      conserto: "Teste o controle na outra entrada. Se lá funcionar, refaça a solda dos sete pinos desta." },
  ],
};
