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
    return { principal, outros: grupo.length - 1 };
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
