import { criarTela } from "./tela.js";

// peca: nome usado no modelo 3D. tela: aparência na TV (tela.js).
const DEFEITOS = [
  { titulo: "Aparecem blocos no lugar do jogo", peca: "encaixe", tela: "blocos",
    texto: "É o defeito mais comum. Os contatos do encaixe ou do cartucho estão sujos ou oxidados, e o console lê dados errados.",
    conserto: "Limpe os contatos dos dois com álcool isopropílico e espere secar." },
  { titulo: "O console não liga", peca: "regulador", tela: "apagado",
    texto: "O regulador transforma a energia da fonte nos 5 volts que os chips usam. Quando queima, nada recebe energia.",
    conserto: "Teste a fonte primeiro. Se ela estiver boa, troque o regulador, um 7805." },
  { titulo: "A imagem treme e chuvisca", peca: "capacitores", tela: "tremendo",
    texto: "Com os anos, os capacitores secam e deixam de alisar a energia. A sujeira elétrica vai parar na imagem.",
    conserto: "Troque os capacitores por novos, com os mesmos valores." },
  { titulo: "O jogo aparece sem cor", peca: "tia", tela: "cores",
    texto: "O chip TIA gera as cores e o som. Se ele falha, as cores somem ou saem trocadas.",
    conserto: "Veja antes se a chave de TV está em colorido e se o ajuste de cor da placa saiu do lugar. Se não for isso, troque o TIA." },
  { titulo: "O avião não obedece ao controle", peca: "riot", tela: "controle",
    texto: "O chip RIOT lê a alavanca do controle. Com defeito, o jogo roda, mas a direção não chega nele.",
    conserto: "Teste outro controle. Se continuar igual, troque o RIOT." },
  { titulo: "O jogo não começa ao apertar reset", peca: "chaves", tela: "parado",
    texto: "As chaves de metal oxidam por dentro e deixam de fazer contato.",
    conserto: "Aplique limpa-contatos e mexa a chave várias vezes. Se não voltar, troque a chave." },
];

const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
const lista = document.getElementById("defeitos");
const tvDefeito = document.getElementById("tv-defeito");
let atari = null;
let atual = null;
let montado = false; // console remontado e ligado pelo botão
const botaoMontar = document.getElementById("montar");

const mostrar = (el) => el.scrollIntoView({ block: "nearest", behavior: semMovimento.matches ? "auto" : "smooth" });

const itens = DEFEITOS.map((d, i) => {
  const h3 = document.createElement("h3");
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = d.titulo;
  botao.setAttribute("aria-expanded", "false");
  botao.setAttribute("aria-controls", `conserto-${i}`);
  const corpo = document.createElement("div");
  corpo.className = "conserto";
  corpo.id = `conserto-${i}`;
  corpo.hidden = true;
  [d.texto, d.conserto].forEach((t) => { const p = document.createElement("p"); p.textContent = t; corpo.append(p); });
  botao.addEventListener("click", () => {
    escolher(atual === d ? null : d);
    mostrar(botao);
  });
  h3.append(botao);
  lista.append(h3, corpo);
  return { d, botao, corpo };
});

function escolher(defeito) {
  atual = defeito;
  montado = false;
  atualizar();
}

function atualizar() {
  botaoMontar.textContent = montado ? "Desmontar de novo" : "Montar e ligar o Atari";
  itens.forEach(({ d, botao, corpo }) => {
    botao.setAttribute("aria-expanded", String(d === atual));
    corpo.hidden = d !== atual;
  });
  tvDefeito.hidden = !atual && !montado;
  atari?.destacar(atual?.peca ?? null);
  rolar();
}

botaoMontar.addEventListener("click", () => { atual = null; montado = !montado; atualizar(); });

// ---------- TVs ----------
const telaJogo = document.getElementById("tela-jogo");
const desenharJogo = criarTela(telaJogo);
const desenharDefeito = criarTela(document.getElementById("tela-defeito"));
let jogoVisivel = true;
new IntersectionObserver(([e]) => { jogoVisivel = e.isIntersecting; }).observe(telaJogo);

let ultimo = 0;
function animar(agora) {
  requestAnimationFrame(animar);
  if (agora - ultimo < 33) return;
  ultimo = agora;
  const t = semMovimento.matches ? 3 : agora / 1000;
  if (jogoVisivel) desenharJogo(t);
  if (atual || montado) desenharDefeito(t, atual?.tela);
}
requestAnimationFrame(animar);

// ---------- Console 3D ----------
const aberto = document.getElementById("aberto");
function rolar() {
  // Voltou para o começo: o botão de montar perde o efeito e a rolagem manda de novo.
  if (montado && aberto.getBoundingClientRect().top > innerHeight) { montado = false; atualizar(); return; }
  // Começa a abrir quando "O que tem dentro" entra na tela e termina quando ela chega ao meio.
  const q = aberto.getBoundingClientRect();
  const v = (innerHeight - q.top) / (innerHeight * .8);
  atari?.abrir(montado ? 0 : atual ? 1 : Math.min(1, Math.max(0, v)));
}
addEventListener("scroll", rolar, { passive: true });
addEventListener("resize", rolar);

try {
  const { criarAtari } = await import("./atari3d.js");
  atari = criarAtari(document.getElementById("console3d"), {
    aoTocar: (peca) => {
      escolher(DEFEITOS.find((d) => d.peca === peca));
      mostrar(itens.find(({ d }) => d === atual).botao);
    },
  });
  if (atual) atari.destacar(atual.peca);
  rolar();
} catch (erro) {
  console.error("Modelo 3D indisponível:", erro);
  document.getElementById("console3d").hidden = true;
  document.getElementById("sem3d").hidden = false;
}
