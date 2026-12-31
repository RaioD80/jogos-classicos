// Xbox 360 E, o último da família, com a caixa reta parecida com a do Xbox One.
import { Shape, redondo, circulo, comFuros } from "../pecas.js";
import { modernas, etiquetaTecnica, abertura } from "../pecas-modernas.js";
import { gavetaDeDvd } from "./x360.js";
import { miolo, controlePreto, pretoBrilhante, XL, XV, ZV } from "./x360s.js";
import comodo from "../comodos/x360.js";

const LARG = 9.4, PROF = 9.04, F = PROF / 2, B = .5, T = 1.88, CORTE = 1.12; // CORTE: onde a parte fosca encontra a brilhante.

function montar(kit) {
  const k = modernas(kit), { camada, repetir, caixa, tubo, laje, bandeja, plastico, liso, metal, prateado, luz, gTubo, gCaixa, frontal, botao, hdmi, usb, rede, forca, respiro, plano, ouro } = k;
  const piano = pretoBrilhante(k), fosco = plastico("#1c1d21", .6, .12), malha = plastico("#2c2d33", .5), cromo = prateado("#c9ccd2", .2), vao = liso("#050506", .95), M = "flash";

  const base = camada(0, -2.5, { nome: "Base" }); bandeja(base, LARG - .12, PROF - .4, .2, B, fosco); laje(base, redondo(LARG - .6, PROF - .9, .2), .05, metal("#b9bdc3", .36), 0, .18, 0, null, .01);

  const { andar } = miolo(k, { f: F, larg: LARG, prof: PROF, semente: 361, nomeChip: "CORONA", entradas: (n, p) => {
    const z = -F + .2; forca(n, 4, .07, z, { peca: "energia" }); hdmi(n, 3, .08, z, { peca: "hdmi" }); caixa(n, .72, .05, .5, metal("#cfd3d9", .3), 3, .07, z + .28, "hdmi", .01); caixa(n, .46, .4, .24, plastico("#17181c", .5), 2.1, .07, z, null, .05); tubo(n, .13, .05, metal("#d9b25a", .3), 2.1, .27, z - .1, null, .13, .01).rotation.x = Math.PI / 2; rede(n, 1.1, .07, z); [.2, -.5].forEach((x) => usb(n, x, .1, z, { lado: -1 })); p.usar(1.7, z + .35, 5.4, .7);
  } });
  // Vaga do disco rígido, vazia: a versão mais barata guardava tudo nesta plaquinha de 4 GB
  caixa(andar, 3.6, .05, 2.4, plastico("#2b2c32", .6), XV, 0, 2.55, null, .02); [-1, 1].forEach((l) => caixa(andar, .1, .5, 2.5, plastico("#3b3d44", .5), XV + l * 1.82, 0, 2.55, null, .03)); caixa(andar, 1.9, .07, 1.3, plastico("#1c5f46", .45, .05), XV - .5, .16, 2.6, M, .02); [[-.98, 2.6], [-.16, 2.6]].forEach(([d, z]) => caixa(andar, .68, .12, .9, plastico("#141518", .4), XV + d, .23, z, M, .02)); plano(andar, .6, .5, etiquetaTecnica(200, 160, ["4 GB"], { barras: false }), XV - .98, .355, 2.6, M); repetir(andar, gCaixa(.05, .02, .1, .003), ouro(), Array.from({ length: 9 }, (_, i) => [XV + .4, .235, 2.12 + i * .12]), M);

  gavetaDeDvd(k, camada(1.72, 4.6, { frente: 3.2, nome: "Gaveta e disco" }), XL + .05, F, { corpo: plastico("#26272c", .5), frente: piano, letra: "#8f939b", alto: .5, larg: 5.3, y: -.36 });

  // Tampa: dois terços foscos, com um degrau, e um terço brilhante
  const tampa = camada(B, 8.2, { nome: "Tampa" }), a = LARG / 2; frontal(tampa, abertura(LARG, T - .12, 0, (T - .12) / 2, .08), PROF - .3, fosco, 0, 0, -F, null, .04, 3); frontal(tampa, comFuros(abertura(LARG, T - .12 + B - .06, 0, (T - .12 - B + .06) / 2, .08), abertura(5.4, .6, XL + .05, 1.13, .06)), .3, fosco, 0, 0, F - .3, null, .04, 3); caixa(tampa, 5.44, .64, .1, vao, XL + .05, .81, F - .28, null, .02);
  laje(tampa, redondo(a - CORTE, PROF - .06, .1, (a + CORTE) / 2, 0), .14, pretoBrilhante(k, .3), 0, T - .13, 0, null, .035); frontal(tampa, abertura(a - CORTE, T + B - .1, (a + CORTE) / 2, (T - B + .06) / 2, .07), .06, piano, 0, 0, F - .02, null, .025);
  repetir(tampa, gCaixa(.018, .02, PROF - .5, .004), liso("#0a0a0c", .8), Array.from({ length: 19 }, (_, i) => [-a + .3 + i * .29, T - .123, 0])).castShadow = false;
  tubo(tampa, 1.62, .02, malha, XV + .06, T + .005, ZV, null, 1.62, .01); const furos = []; for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) { const x = (i + (j % 2) * .5) * .19, z = j * .165; if (Math.hypot(x, z) < 1.5) furos.push([XV + .06 + x, T + .026, ZV + z]); } repetir(tampa, gTubo(.066, .008, .066, .001), vao, furos).castShadow = false;
  const bx = 2.95, by = .68; frontal(tampa, comFuros(circulo(.76), circulo(.64)), .06, cromo, bx, by, F + .035, null, .02); botao(tampa, .64, .035, liso("#101014", .14), bx, by, F + .03, null, .01); [0, 1, 2, 3].forEach((i) => { const v = i * Math.PI / 2 + .13, s = new Shape(); s.absarc(0, 0, .55, v, v + Math.PI / 2 - .26, false); s.absarc(0, 0, .46, v + Math.PI / 2 - .26, v, true); frontal(tampa, s, .02, i === 1 ? luz("#8be04a", 1.8) : liso("#24252a", .3), bx, by, F + .06, null, 0); }); botao(tampa, .28, .05, prateado("#c9ccd2", .2), bx, by, F + .05, null, .02);
  [-3.9, -3.2].forEach((x) => usb(tampa, x, .12, F - .02, {})); botao(tampa, .08, .03, cromo, -2.5, .22, F - .005); botao(tampa, .13, .03, liso("#2a1015", .15), .3, .22, F - .005); botao(tampa, .1, .03, cromo, 1.5, 1.13, F + .035);
  [-1, 1].forEach((l) => respiro(tampa, 26, 4, .28, l * (a + .003), .85, -.1, { de: "lado", r: .085 })); respiro(tampa, 15, 4, .28, -2.4, 1.1, -F - .003, { r: .09 });

  return { saida: [3, .56, -F + .05], piso: [LARG, PROF], largo: 17, alto: 6.4, abre: 11.2, centro: 1, sobe: 2.2 };
}

export default {
  comodo,
  fonteDaSala: false,
  controle: controlePreto,
  montar,
  cena: "trincheira",
  sobre: "Apareceu em 2013, na mesma apresentação que marcou o preço do Xbox One, e copiou o jeito dele: caixa reta, uma parte fosca e outra brilhante. Foi o último Xbox 360, fabricado até 2016.",
  ficha: [["Lançamento", "2013"], ["Processador", "IBM, 3 núcleos de 3,2 GHz, no mesmo chip do vídeo"], ["Memória", "512 MB"], ["Jogo", "DVD de até 8,5 GB"], ["Mudou", "Sem a tomada de vídeo antiga e sem áudio óptico. Ficou só o HDMI e uma tomadinha redonda"]],
  dentro: [
    "De cima para baixo: a tampa, a gaveta com o disco, o andar do leitor e da ventoinha, o dissipador, a placa e a base.",
    "Por dentro, é quase igual ao modelo S. Este é o mais barato: no lugar do disco rígido há só uma plaquinha com 4 GB de memória.",
  ],
  defeitos: [
    { titulo: "Aperta o botão e nada acontece", nome: "Placa do botão de ligar", falha: "Solta ou queimada", peca: "botao", tela: "apagado",
      texto: "O botão fica em uma plaquinha separada, ligada à placa-mãe por um cabo chato. Se o cabo se solta ou a plaquinha falha, nada acende, mesmo com a fonte boa.",
      conserto: "Olhe primeiro a luz da fonte. Vermelha, ela esquentou: espere esfriar. Apagada, teste outra tomada, direto na parede. Se estiver acesa, o problema é a plaquinha." },
    { titulo: "A gaveta não abre", nome: "Gaveta do disco", falha: "Motor fraco", peca: "gaveta", tela: "aviso", aviso: ["ABRINDO A GAVETA"],
      texto: "Um ímã segura o disco no lugar, e o motor precisa de força para soltar. Com os anos o motor enfraquece, e a gaveta fica presa, principalmente vazia.",
      conserto: "Um truque simples ajuda: deixe sempre um disco lá dentro, que o ímã puxa menos. Para abrir agora, use um clipe no furinho do leitor." },
    { titulo: "A TV não mostra imagem", nome: "Saída HDMI", falha: "Contatos tortos", peca: "hdmi", tela: "semsinal",
      texto: "O console liga e a luz fica verde, mas a TV continua preta. Um cabo enfiado torto amassa os contatos, e quase tudo aqui depende dessa saída.",
      conserto: "Teste outro cabo e outra entrada da TV. Para tirar a dúvida, use a tomadinha redonda com um cabo de três pontas coloridas: se aparecer imagem, só o HDMI está ruim." },
    { titulo: "Avisa de calor assim que liga", nome: "Ventoinha", falha: "Ar bloqueado", peca: "ventoinha", tela: "aviso", aviso: ["DESLIGANDO PARA", "ESFRIAR"],
      texto: "O ar entra pelos lados e sai pela grade redonda de cima. Dentro de um armário ou com poeira, o console mostra o aviso e se apaga.",
      conserto: "Deixe o console em lugar aberto e aspire as grades. Se o aviso aparece com ele frio, a ventoinha parou ou o sensor de calor falhou." },
    { titulo: "Os jogos salvos somem", nome: "Memória de 4 GB", falha: "Queimou", peca: "flash", tela: "aviso", aviso: ["DISPOSITIVO DE", "ARMAZENAMENTO", "NÃO ENCONTRADO"],
      texto: "Esta plaquinha guarda os jogos salvos da versão mais barata. De tanto gravar e apagar, ela se gasta e some da lista de aparelhos.",
      conserto: "Não precisa trocar a plaquinha: um disco rígido na vaga ao lado, ou um pen drive na entrada USB, assume o lugar dela. Guarde uma cópia na nuvem." },
    { titulo: "O disco não é lido", nome: "Leitor de DVD", falha: "Lente suja ou gasta", peca: "leitor", tela: "aviso", aviso: ["O DISCO ESTÁ SUJO", "OU DANIFICADO"],
      texto: "O disco gira, para e o console diz que está sujo, mesmo limpo. A lente fica fraca com o uso ou coberta de poeira.",
      conserto: "Limpe o disco do centro para a borda e teste outro. Se nenhum abrir, limpe a lente com álcool isopropílico ou troque só ela." },
  ],
};
