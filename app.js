const elFiltros = document.getElementById("filtros");
const elJogos = document.getElementById("jogos");
const elAviso = document.getElementById("aviso");
const elTotal = document.getElementById("total");

let jogos = [];
let decadaAtiva = null; // null = todas

const decadaDe = (ano) => Math.floor(ano / 10) * 10;
const rotuloDecada = (d) => (d < 2000 ? `Anos ${d % 100}` : `Anos ${d}`);

function avisar(texto) {
  elAviso.textContent = texto || "";
  elAviso.hidden = !texto;
}

// Um cartão por console: o jogo principal ou, sem ele, o mais antigo. Os outros aparecem na página dele.
function agrupar(lista) {
  const porConsole = new Map();
  lista.forEach((j) => porConsole.set(consoleDe(j), [...(porConsole.get(consoleDe(j)) ?? []), j]));
  return [...porConsole.values()].map((grupo) => {
    const principal = grupo.find((j) => CAPAS.get(j.nome)?.principal) ?? grupo[0];
    return { principal, outros: grupo.filter((j) => j !== principal) };
  }).sort((x, y) => x.principal.ano - y.principal.ano);
}

function desenhar() {
  const decadas = [...new Set(jogos.map((j) => decadaDe(j.ano)))].sort((a, b) => a - b);
  if (!decadas.includes(decadaAtiva)) decadaAtiva = null;

  elFiltros.replaceChildren(...[null, ...decadas].map((d) => {
    const botao = criar("button", "", d === null ? "Todos" : rotuloDecada(d));
    if (d === null) botao.prepend(icone("robo"));
    botao.type = "button";
    botao.dataset.decada = d ?? "";
    botao.setAttribute("aria-pressed", String(d === decadaAtiva));
    return botao;
  }));

  const grupos = agrupar(jogos.filter((j) => decadaAtiva === null || decadaDe(j.ano) === decadaAtiva));
  elTotal.replaceChildren(icone("grade"), grupos.length === 1 ? "1 console" : `${grupos.length} consoles`);
  elJogos.replaceChildren(...grupos.map(({ principal, outros }) => criarCartao(principal, outros)));
}

// ---------- Por dentro do console ----------

let consoleNaFoto = null;

function mostrarPorDentro() {
  const grupos = agrupar(jogos).filter(({ principal }) => CONSOLES.has(consoleDe(principal)));
  document.getElementById("dentro").hidden = !grupos.length;
  if (!grupos.length) return;
  const lista = document.getElementById("dentro-lista"), foto = document.getElementById("dentro-imagem"), abrir = document.getElementById("dentro-abrir");
  const escolher = (nome, jeito) => {
    const { principal } = grupos.find((g) => consoleDe(g.principal) === nome), { arquivo, falha } = CONSOLES.get(nome);
    consoleNaFoto = nome;
    [...lista.children].forEach((b) => {
      const este = b.textContent === nome;
      b.setAttribute("aria-pressed", String(este));
      // No celular a lista rola de lado: o escolhido fica no meio.
      if (este) lista.scrollTo({ left: b.offsetLeft - (lista.clientWidth - b.offsetWidth) / 2, behavior: jeito });
    });
    foto.src = `imagens/dentro-${arquivo}.webp`;
    foto.alt = `${nome} aberto em cima da mesa, com as peças separadas em camadas.`;
    document.getElementById("dentro-legenda").replaceChildren(criar("strong", "", "Defeito clássico: "), falha);
    abrir.href = paginaDe(principal);
    abrir.textContent = `Desmontar o ${nome}`;
  };
  lista.replaceChildren(...grupos.map(({ principal }) => {
    const nome = consoleDe(principal), botao = criar("button"), figura = criar("img");
    botao.type = "button";
    figura.alt = "";
    figura.loading = "lazy";
    figura.src = `imagens/cartoes/${CONSOLES.get(nome).arquivo}.webp`;
    botao.append(figura, criar("span", "", nome));
    botao.addEventListener("click", () => escolher(nome, matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"));
    return botao;
  }));
  // A foto só carrega quando a faixa está perto de aparecer.
  const nomes = grupos.map(({ principal }) => consoleDe(principal)), inicial = nomes.includes(consoleNaFoto) ? consoleNaFoto : nomes.includes("Super Nintendo") ? "Super Nintendo" : nomes[0];
  foto.loading = "lazy";
  escolher(inicial);
}

// ---------- Mouse nos cartões ----------

// A paisagem do cartão acompanha o mouse, e a cena ganha profundidade.
elJogos.addEventListener("pointermove", (evento) => {
  const arte = evento.pointerType === "mouse" && evento.target.closest(".cartao")?.querySelector(".arte");
  if (!arte) return;
  const { left, top, width, height } = arte.getBoundingClientRect();
  arte.style.setProperty("--px", ((evento.clientX - left) / width - .5).toFixed(2));
  arte.style.setProperty("--py", ((evento.clientY - top) / height - .5).toFixed(2));
});

elFiltros.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  if (!botao) return;
  const valor = botao.dataset.decada;
  decadaAtiva = valor === "" ? null : Number(valor);
  desenhar();
  elFiltros.querySelector(`[data-decada="${valor}"]`)?.focus();
});

async function carregar(banco) {
  const { data, error } = await banco.from("jogos").select(CAMPOS_JOGO).order("ano");

  if (error) {
    console.error("Erro do Supabase:", error);
    avisar("Não foi possível carregar os jogos. Atualize a página para tentar de novo.");
    return;
  }
  receber(data);
  avisar(jogos.length ? "" : "Nenhum jogo cadastrado ainda.");
}

// A TV do topo já liga com os jogos conhecidos. Quando a lista chega, cada nome ganha a página dele.
const tv = import("./tv.js").then(({ ligarTv }) => ligarTv()).catch((erro) => console.error("A TV do topo não ligou:", erro));

function receber(lista) {
  jogos = lista;
  desenhar();
  mostrarPorDentro();
  tv.then((ligada) => ligada?.listar(jogos));
}

function iniciar() {
  if (semSupabase) {
    receber(JOGOS_EXEMPLO);
    return;
  }
  const banco = conectar();
  if (!banco) {
    avisar("Não foi possível carregar os jogos. Confira sua internet e atualize a página.");
    return;
  }

  // Várias mudanças seguidas viram uma única busca.
  let espera;
  const recarregar = () => {
    clearTimeout(espera);
    espera = setTimeout(() => carregar(banco), 200);
  };

  carregar(banco);
  banco
    .channel("mudancas-do-site")
    .on("postgres_changes", { event: "*", schema: "public", table: "jogos" }, recarregar)
    .on("postgres_changes", { event: "*", schema: "public", table: "consoles" }, recarregar)
    // Ao (re)conectar, busca de novo para não perder mudanças feitas sem conexão.
    .subscribe((estado) => { if (estado === "SUBSCRIBED") recarregar(); });
}

iniciar();
