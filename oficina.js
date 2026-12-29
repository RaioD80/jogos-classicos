// Liga a TV, o console 3D e a lista de defeitos na página do jogo.
import { criarTela } from "./tela.js";
import { criarModelo } from "./modelo3d.js";

const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
const el = (id) => document.getElementById(id);

// Redesenha as TVs que estiverem visíveis, a uns 30 quadros por segundo.
const telas = [];
let ultimo = 0;
function animar(agora) {
  requestAnimationFrame(animar);
  if (agora - ultimo < 33) return;
  ultimo = agora;
  const t = semMovimento.matches ? 3 : agora / 1000;
  telas.forEach((desenhar) => desenhar(t));
}
requestAnimationFrame(animar);

export function ligarTv(canvas, cena) {
  const desenhar = criarTela(canvas, cena);
  let visivel = true;
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(canvas);
  telas.push((t) => { if (visivel) desenhar(t); });
}

export function abrirOficina(oficina, nomeConsole, cena) {
  el("oficina-nome").textContent = nomeConsole;
  el("oficina-sobre").textContent = oficina.sobre;
  oficina.dentro.forEach((t) => { const p = document.createElement("p"); p.textContent = t; el("aberto").append(p); });
  const canvas = el("console3d");
  canvas.setAttribute("aria-label", `${nomeConsole} em 3D. Use as setas para girar.`);
  el("oficina").hidden = false;

  const tvDefeito = el("tv-defeito"), botaoMontar = el("montar"), aberto = el("aberto");
  let modelo = null, atual = null;
  let montado = false; // console remontado e ligado pelo botão
  const mostrar = (e) => e.scrollIntoView({ block: "nearest", behavior: semMovimento.matches ? "auto" : "smooth" });

  const itens = oficina.defeitos.map((d, i) => {
    const h3 = document.createElement("h3"), botao = document.createElement("button"), corpo = document.createElement("div");
    botao.type = "button";
    botao.textContent = d.titulo;
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-controls", `conserto-${i}`);
    corpo.className = "conserto";
    corpo.id = `conserto-${i}`;
    corpo.hidden = true;
    [d.texto, d.conserto].forEach((t) => { const p = document.createElement("p"); p.textContent = t; corpo.append(p); });
    botao.addEventListener("click", () => { escolher(atual === d ? null : d); mostrar(botao); });
    h3.append(botao);
    el("defeitos").append(h3, corpo);
    return { d, botao, corpo };
  });

  function escolher(defeito) {
    atual = defeito;
    montado = false;
    atualizar();
  }

  function atualizar() {
    botaoMontar.textContent = montado ? "Desmontar de novo" : "Montar e ligar o console";
    itens.forEach(({ d, botao, corpo }) => {
      botao.setAttribute("aria-expanded", String(d === atual));
      corpo.hidden = d !== atual;
    });
    tvDefeito.hidden = !atual && !montado;
    modelo?.destacar(atual?.peca ?? null, atual?.tinta);
    rolar();
  }

  botaoMontar.addEventListener("click", () => { atual = null; montado = !montado; atualizar(); });

  const desenharDefeito = criarTela(el("tela-defeito"), cena);
  telas.push((t) => { if (atual || montado) desenharDefeito(t, atual?.tela, atual?.aviso); });

  function rolar() {
    // Voltou para o começo: o botão de montar perde o efeito e a rolagem manda de novo.
    if (montado && aberto.getBoundingClientRect().top > innerHeight) { montado = false; atualizar(); return; }
    // Começa a abrir quando "O que tem dentro" entra na tela e termina quando ela chega ao meio.
    const v = (innerHeight - aberto.getBoundingClientRect().top) / (innerHeight * .8);
    modelo?.abrir(montado ? 0 : atual ? 1 : Math.min(1, Math.max(0, v)));
  }
  addEventListener("scroll", rolar, { passive: true });
  addEventListener("resize", rolar);

  try {
    modelo = criarModelo(canvas, oficina.montar, {
      aoTocar: (peca) => {
        const item = itens.find(({ d }) => d.peca === peca);
        if (!item) return;
        escolher(item.d);
        mostrar(item.botao);
      },
    });
    rolar();
  } catch (erro) {
    console.error("Modelo 3D indisponível:", erro);
    canvas.hidden = true;
    el("sem3d").hidden = false;
  }
}
