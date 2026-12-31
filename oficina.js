// Liga o texto da página ao cômodo em 3D: a rolagem aproxima e desmonta o console, e a lista mostra cada defeito.
import { criarTela } from "./tela.js";
import { criarModelo } from "./modelo3d.js";

const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
const estreita = matchMedia("(max-width: 700px), (max-width: 900px) and (max-aspect-ratio: 1/1)"); // a mesma regra do jogo.css
const el = (id) => document.getElementById(id);
const novo = (tag, texto) => Object.assign(document.createElement(tag), { textContent: texto });
const limitar = (v) => Math.min(1, Math.max(0, v));
const ICONES = { "Lançamento": "calendario", "Processador": "chip", "Memória": "memoria", "Jogo": "cartucho", "Vendidos": "sacola" };

export async function abrirOficina(oficina, nomeConsole, cena, etiqueta) {
  el("oficina-nome").textContent = nomeConsole;
  el("oficina-sobre").textContent = oficina.sobre;
  el("oficina-ficha").append(...oficina.ficha.flatMap(([nome, valor]) => {
    const dt = novo("dt", nome);
    dt.prepend(icone(/^(CD|DVD|Blu-ray|Disco|Minidisco)/.test(valor) ? "disco" : ICONES[nome] ?? "estrela"));
    return [dt, novo("dd", valor)];
  }));
  el("aberto").querySelector(".dica").before(...oficina.dentro.map((t) => novo("p", t)));
  const canvas = el("console3d"), tv = el("tv"), botaoMontar = el("montar"), sobre = el("sobre"), aberto = el("aberto"), voltar = el("perto-voltar");
  const palco = el("palco"), barra = document.querySelector(".cabecalho");
  canvas.setAttribute("aria-label", `${nomeConsole} em 3D, ligado na TV de um cômodo da época. Use as setas para girar.`);

  // perto: camada vista de perto. montado: console remontado e ligado pelo botão.
  let modelo = null, atual = null, perto = null, montado = false, ligou = 0, tvAoFundo = false;
  const mostrar = (e) => e.scrollIntoView({ block: "nearest", behavior: semMovimento.matches ? "auto" : "smooth" });

  const itens = oficina.defeitos.map((d, i) => {
    const caixa = document.createElement("div"), h3 = document.createElement("h3"), botao = novo("button", d.titulo), corpo = document.createElement("div");
    caixa.className = "defeito";
    botao.type = "button";
    botao.prepend(icone("ponteiro"));
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-controls", `conserto-${i}`);
    corpo.className = "conserto";
    corpo.id = `conserto-${i}`;
    corpo.hidden = true;
    corpo.append(novo("p", d.texto), novo("p", d.conserto));
    botao.addEventListener("click", () => { escolher(atual === d ? null : d); mostrar(caixa); });
    h3.append(botao);
    caixa.append(h3, corpo);
    el("defeitos").append(caixa);
    return { d, caixa, botao, corpo };
  });

  function escolher(defeito) {
    atual = defeito;
    perto = null;
    montado = false;
    atualizar();
  }

  function atualizar() {
    botaoMontar.textContent = montado ? "Desmontar de novo" : "Montar e ligar o console";
    itens.forEach(({ d, botao, corpo }) => {
      botao.setAttribute("aria-expanded", String(d === atual));
      corpo.hidden = d !== atual;
    });
    // O letreiro diz qual é a peça, o que ela tem e o que isso causa.
    el("letreiro-peca").textContent = atual?.nome ?? perto ?? "";
    el("letreiro-falha").textContent = atual?.falha ?? "";
    el("letreiro-sintoma").textContent = atual?.titulo ?? "";
    el("letreiro").classList.toggle("simples", !atual);
    el("partes").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === perto)));
    if (modelo) tv.hidden = !atual?.tela;
    voltar.hidden = !modelo || !(atual || perto);
    modelo?.aproximar(perto);
    modelo?.destacar(atual?.peca ?? null, atual ?? {});
    rolar();
  }

  botaoMontar.addEventListener("click", () => {
    atual = perto = null;
    montado = !montado;
    if (montado) ligou = performance.now() + 700; // espera o console fechar
    atualizar();
  });
  voltar.addEventListener("click", () => { escolher(null); canvas.focus({ preventScroll: true }); });

  // Quanto da aproximação e da abertura já passou, de 0 a 1. Cada uma começa quando o cartão dela aparece embaixo da tela
  // e termina quando ele chega na posição de leitura. A abertura só começa depois que a aproximação terminou.
  function andamento() {
    const leitura = estreita.matches ? barra.offsetHeight + palco.offsetHeight + innerHeight * .12 : innerHeight * .28;
    let fim = 0;
    return [sobre, aberto].map((secao) => {
      const topo = secao.getBoundingClientRect().top + scrollY, inicio = Math.max(fim, topo - innerHeight);
      fim = Math.max(inicio + 1, topo - leitura);
      return limitar((scrollY - inicio) / (fim - inicio));
    });
  }
  function rolar() {
    // Voltou para o começo: o que foi escolhido perde o efeito e a rolagem manda de novo.
    const [chegou, abriu] = andamento();
    if ((montado || perto || atual) && abriu < .1) { escolher(null); return; }
    modelo?.chegar(montado ? 0 : atual || perto ? 1 : chegou);
    modelo?.abrir(montado ? 0 : atual || perto ? 1 : abriu);
    modelo?.apontar();
    // Com o console aberto, a TV do cômodo está desfocada: basta trocar a imagem dela de vez em quando.
    tvAoFundo = !montado && !!(atual || perto || abriu > .2);
  }
  addEventListener("scroll", rolar, { passive: true });
  addEventListener("resize", () => { rolar(); modelo?.enquadrar(); });

  // A mesma imagem aparece na TV do cômodo e na TV pequena, que mostra o defeito.
  const desenhar = criarTela(el("tela"), cena);
  tv.classList.toggle("larga", el("tela").width > 200); // de 2005 em diante, a TV é fina
  let ultimo = 0, quadros = 0, visivel = true;
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(palco);
  function animar(agora) {
    requestAnimationFrame(animar);
    if (!visivel || agora - ultimo < 32) return;
    ultimo = agora;
    desenhar(semMovimento.matches ? 3 : agora / 1000, atual?.tela, atual?.aviso, semMovimento.matches ? 1 : limitar((agora - ligou) / 900));
    if (!tvAoFundo || quadros++ % 3 === 0) modelo?.trocarImagem();
  }
  requestAnimationFrame(animar);

  try {
    // As letras impressas no console usam a fonte do site. Se ela demorar, segue com a do sistema.
    const fontes = [500, 600, 700, 800].map((peso) => document.fonts.load(`${peso} 20px Gabarito`));
    await Promise.race([Promise.allSettled(fontes), new Promise((ok) => setTimeout(ok, 2500))]);
    canvas.hidden = false;
    modelo = await criarModelo(canvas, oficina, {
      tv: el("tela"), etiquetas: el("etiquetas"), letreiro: el("letreiro"), etiqueta,
      painel: () => (estreita.matches ? 0 : canvas.getBoundingClientRect().right - el("roteiro").getBoundingClientRect().left + 16),
      aoEscolher: (nome) => { atual = null; montado = false; perto = nome; atualizar(); voltar.focus({ preventScroll: true }); },
      aoTocar: (peca) => {
        const item = itens.find(({ d }) => d.peca === peca);
        if (!item) return;
        escolher(item.d);
        mostrar(item.caixa);
      },
    });
    // As mesmas partes também ficam no texto, da de cima para a de baixo.
    el("partes").append(...[...el("etiquetas").querySelectorAll("button")].reverse().map(({ textContent: nome }) => {
      const botao = novo("button", nome);
      botao.type = "button";
      botao.addEventListener("click", () => { atual = null; montado = false; perto = perto === nome ? null : nome; atualizar(); });
      return botao;
    }));
    ligou = performance.now() + 300;
  } catch (erro) {
    // Sem WebGL, a TV fica grande no lugar do cômodo e a lista de defeitos continua funcionando.
    console.error("Modelo 3D indisponível:", erro);
    canvas.hidden = true;
    el("palco").classList.add("sem3d");
    tv.hidden = false;
    tv.querySelector("figcaption").textContent = "Seu navegador não abriu o modelo 3D, mas a TV mostra cada defeito.";
  }
  el("espera").hidden = true;
  atualizar();
}
