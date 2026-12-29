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

function criarCartao(jogo) {
  const cartao = criar("article", "cartao");

  const arte = criarArte(jogo);
  const ano = criar("p", "ano", jogo.ano);
  arte.append(ano);

  const titulo = criar("h2");
  const link = criar("a", "", jogo.nome);
  link.href = CAPAS.get(jogo.nome)?.pagina ?? `jogo.html?id=${encodeURIComponent(jogo.id)}`;
  titulo.append(link);

  const console = criar("p", "console");
  console.append(icone("controle"), consoleDe(jogo));

  const dados = criar("div", "dados");
  dados.append(titulo, console, icone("seta"));
  cartao.append(arte, dados);
  return cartao;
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

  const visiveis = jogos.filter((j) => decadaAtiva === null || decadaDe(j.ano) === decadaAtiva);
  elTotal.replaceChildren(icone("grade"), visiveis.length === 1 ? "1 jogo" : `${visiveis.length} jogos`);
  elJogos.replaceChildren(...visiveis.map(criarCartao));
}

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
  jogos = data;
  avisar(jogos.length ? "" : "Nenhum jogo cadastrado ainda.");
  desenhar();
}

function iniciar() {
  if (semSupabase) {
    jogos = JOGOS_EXEMPLO;
    desenhar();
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
