// TV do topo da página inicial: passa a cena de cada jogo, troca de canal e ilumina o quarto com a cor do que está passando.
import { carregar, criarMedia, criarTela, escreverNa, pronta } from "./tela.js";

const L = 160, A = 120, NITIDO = 3; // a cena é pequena; a tela é maior para continuar nítida quando o navegador ajusta o tamanho
const TROCA = 9, CHUVISCO = .32, AVISO = 2.4; // segundos

export function ligarTv() {
  const el = (id) => document.getElementById(id), tela = el("tv-tela"), g = tela.getContext("2d"), topo = tela.closest(".topo");
  tela.width = L * NITIDO; tela.height = A * NITIDO;
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)"), cenas = new Map();
  const miudo = document.createElement("canvas"); miudo.width = L; miudo.height = A; // chuvisco da troca de canal
  const pincel = miudo.getContext("2d"), corMedia = criarMedia();

  // Começa pelo jogo que está no cartucho em cima da mesa.
  let canais = [...CAPAS].filter(([, c]) => c.cena).map(([nome, c]) => ({ nome, cena: c.cena, naMesa: c.principal }));
  let atual = Math.max(0, canais.findIndex((c) => c.naMesa)), ligada = true, visivel = true, desde = performance.now(), mudou = desde, ultimo = 0, luz = "";
  const segundos = (agora, antes) => (agora - antes) / 1000;

  function mostrarNome(avisar) {
    const { nome, id } = canais[atual], agora = el("tv-agora");
    // Quem usa leitor de tela ouve o nome só quando pediu a troca.
    agora.setAttribute("aria-live", avisar ? "polite" : "off");
    const quem = document.createElement(id ? "a" : "strong"); quem.textContent = nome; if (id) quem.href = `jogo.html?id=${encodeURIComponent(id)}`;
    agora.replaceChildren(...(ligada ? ["Passando agora: ", quem] : ["A TV está desligada."]));
    el("tv-canal").disabled = !ligada; el("tv-liga").textContent = ligada ? "Desligar a TV" : "Ligar a TV";
  }
  function trocar(avisar) { atual = (atual + 1) % canais.length; mudou = performance.now(); buscar(canais[(atual + 1) % canais.length].cena); mostrarNome(avisar); pintarParada(); }

  // A cor média da imagem, um pouco mais viva, vira a luz do quarto.
  function iluminar() {
    const [r, v, b] = corMedia(tela), m = (r + v + b) / 3;
    const nova = ligada ? [r, v, b].map((c) => Math.round(Math.min(252, Math.max(0, m + (c - m) * 1.7) * 1.3) / 12) * 12).join(" ") : "0 0 0";
    if (nova !== luz) topo.style.setProperty("--luz-tv", `rgb(${luz = nova})`);
  }
  const chuvisco = () => { for (let y = 0; y < A; y += 2) for (let x = 0; x < L; x += 2) { const v = 40 + Math.random() * 110; pincel.fillStyle = `rgb(${v} ${v} ${v + 14})`; pincel.fillRect(x, y, 2, 2); } };

  const pedidas = new Set();
  function buscar(cena) { if (pedidas.has(cena)) return; pedidas.add(cena); carregar(cena).then(pintarParada, () => pedidas.delete(cena)); }

  function pintar(agora, parada) {
    const { cena } = canais[atual], t = segundos(agora, mudou), q = segundos(agora, desde);
    g.imageSmoothingEnabled = false;
    // A cena de cada jogo novo vem de um arquivo à parte. Enquanto ele não chega, a TV mostra o chuvisco.
    if (!pronta(cena)) buscar(cena);
    if (!pronta(cena) || (!parada && ligada && t < CHUVISCO && mudou !== desde)) { chuvisco(); g.drawImage(miudo, 0, 0, tela.width, tela.height); return; }
    if (!cenas.has(cena)) { const imagem = document.createElement("canvas"); cenas.set(cena, { imagem, desenhar: criarTela(imagem, cena) }); }
    const { imagem, desenhar } = cenas.get(cena), abre = parada ? Number(ligada) : ligada ? Math.min(1, q / .9) : Math.max(0, 1 - q / .5);
    desenhar(parada ? 3 : agora / 1000, null, null, abre);
    // Imagem larga em TV de tubo fica com faixas pretas em cima e embaixo.
    const alto = Math.round(tela.width * imagem.height / imagem.width), y = (tela.height - alto) / 2;
    if (y > 0) { g.fillStyle = "#050508"; g.fillRect(0, 0, tela.width, tela.height); }
    g.drawImage(imagem, 0, y, tela.width, alto);
    if (abre === 1 && !parada && t < AVISO) { g.setTransform(NITIDO, 0, 0, NITIDO, 0, 0); escreverNa(g, `CANAL ${atual + 2}`, 8, 102, "#6dff8a", 2); g.setTransform(1, 0, 0, 1, 0, 0); }
  }
  // Com menos movimento, a imagem fica parada e só muda quando a pessoa pede.
  function pintarParada() { if (semMovimento.matches) { pintar(performance.now(), true); iluminar(); } }

  function animar(agora) {
    requestAnimationFrame(animar);
    if (semMovimento.matches || !visivel || agora - ultimo < 33 || (!ligada && segundos(agora, desde) > .7)) return;
    if (ligada && segundos(agora, mudou) > TROCA && canais.length > 1) trocar(false);
    const passou = Math.floor(agora / 500) !== Math.floor(ultimo / 500); ultimo = agora;
    pintar(agora); if (passou || !ligada) iluminar();
  }

  el("tv-canal").addEventListener("click", () => trocar(true));
  tela.addEventListener("click", () => (ligada ? trocar(true) : el("tv-liga").click()));
  el("tv-liga").addEventListener("click", () => { ligada = !ligada; desde = mudou = performance.now(); mostrarNome(true); pintarParada(); });
  semMovimento.addEventListener("change", pintarParada);
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(tela);
  mostrarNome(false); pintarParada(); requestAnimationFrame(animar); el("tv-controles").hidden = false;

  return {
    /** Fica só com os jogos cadastrados no site e liga cada nome à página dele. */
    listar(jogos) {
      const antes = canais[atual].nome, novos = jogos.flatMap((j) => (CAPAS.get(j.nome)?.cena ? [{ nome: j.nome, cena: CAPAS.get(j.nome).cena, id: j.id }] : []));
      if (!novos.length) return;
      canais = novos; atual = Math.max(0, canais.findIndex((c) => c.nome === antes)); mostrarNome(false); pintarParada();
    },
  };
}
