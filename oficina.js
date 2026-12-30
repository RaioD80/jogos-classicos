// Liga o texto da página ao cômodo em 3D: a rolagem aproxima e desmonta o console, e a lista mostra cada defeito.
import { criarTela } from "./tela.js";
import { criarModelo } from "./modelo3d.js";

const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
const estreita = matchMedia("(max-width: 900px)");
const el = (id) => document.getElementById(id);
const novo = (tag, texto) => Object.assign(document.createElement(tag), { textContent: texto });
const limitar = (v) => Math.min(1, Math.max(0, v));

export async function abrirOficina(oficina, nomeConsole, cena, etiqueta) {
  el("oficina-nome").textContent = nomeConsole;
  el("oficina-sobre").textContent = oficina.sobre;
  el("oficina-ficha").append(...oficina.ficha.flatMap(([nome, valor]) => [novo("dt", nome), novo("dd", valor)]));
  el("aberto").querySelector(".dica").before(...oficina.dentro.map((t) => novo("p", t)));
  const canvas = el("console3d"), tv = el("tv"), botaoMontar = el("montar"), sobre = el("sobre"), aberto = el("aberto"), voltar = el("perto-voltar");
  canvas.setAttribute("aria-label", `${nomeConsole} em 3D, ligado na TV de um cômodo da época. Use as setas para girar.`);

  // perto: camada vista de perto. montado: console remontado e ligado pelo botão.
  let modelo = null, atual = null, perto = null, montado = false, ligou = 0;
  const mostrar = (e) => e.scrollIntoView({ block: "nearest", behavior: semMovimento.matches ? "auto" : "smooth" });

  const itens = oficina.defeitos.map((d, i) => {
    const h3 = document.createElement("h3"), botao = novo("button", d.titulo), corpo = document.createElement("div");
    botao.type = "button";
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-controls", `conserto-${i}`);
    corpo.className = "conserto";
    corpo.id = `conserto-${i}`;
    corpo.hidden = true;
    corpo.append(novo("p", d.texto), novo("p", d.conserto));
    botao.addEventListener("click", () => { escolher(atual === d ? null : d); mostrar(botao); });
    h3.append(botao);
    el("defeitos").append(h3, corpo);
    return { d, botao, corpo };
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

  // 0 quando o topo da seção aparece embaixo da tela, 1 quando ela já está em posição de leitura.
  const chegou = (secao) => limitar((innerHeight - secao.getBoundingClientRect().top) / (innerHeight * (estreita.matches ? .4 : .72)));
  function rolar() {
    // Voltou para o começo: o que foi escolhido perde o efeito e a rolagem manda de novo.
    if ((montado || perto || atual) && aberto.getBoundingClientRect().top > innerHeight * .95) { escolher(null); return; }
    modelo?.chegar(montado ? 0 : atual || perto ? 1 : chegou(sobre));
    modelo?.abrir(montado ? 0 : atual || perto ? 1 : chegou(aberto));
    modelo?.apontar();
  }
  addEventListener("scroll", rolar, { passive: true });
  addEventListener("resize", () => { rolar(); modelo?.enquadrar(); });

  // A mesma imagem aparece na TV do cômodo e na TV pequena, que mostra o defeito.
  const desenhar = criarTela(el("tela"), cena);
  let ultimo = 0, quadros = 0, visivel = true;
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(el("palco"));
  function animar(agora) {
    requestAnimationFrame(animar);
    if (!visivel || agora - ultimo < 32) return;
    ultimo = agora;
    desenhar(semMovimento.matches ? 3 : agora / 1000, atual?.tela, atual?.aviso, semMovimento.matches ? 1 : limitar((agora - ligou) / 900));
    // Com o console aberto, a TV do cômodo está desfocada: basta trocar a imagem dela de vez em quando.
    if (!(atual || perto) || quadros++ % 3 === 0) modelo?.trocarImagem();
  }
  requestAnimationFrame(animar);

  try {
    // As letras impressas no console usam a fonte do site. Se ela demorar, segue com a do sistema.
    const fontes = [500, 600, 700, 800].map((peso) => document.fonts.load(`${peso} 20px Gabarito`));
    await Promise.race([Promise.allSettled(fontes), new Promise((ok) => setTimeout(ok, 2500))]);
    canvas.hidden = false;
    modelo = criarModelo(canvas, oficina, {
      tv: el("tela"), etiquetas: el("etiquetas"), letreiro: el("letreiro"), etiqueta,
      painel: () => (estreita.matches ? 0 : canvas.getBoundingClientRect().right - el("roteiro").getBoundingClientRect().left + 16),
      aoEscolher: (nome) => { atual = null; montado = false; perto = nome; atualizar(); voltar.focus({ preventScroll: true }); },
      aoTocar: (peca) => {
        const item = itens.find(({ d }) => d.peca === peca);
        if (!item) return;
        escolher(item.d);
        mostrar(item.botao);
      },
    });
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
