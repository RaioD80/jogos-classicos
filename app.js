// Exemplos usados enquanto o Supabase não está configurado.
const CONSOLES_EXEMPLO = {
  atari: { nome: "Atari 2600", cor: "#8a4b20" },
  nes: { nome: "Nintendo (NES)", cor: "#b3202c" },
  mega: { nome: "Mega Drive", cor: "#1f4fa3" },
  snes: { nome: "Super Nintendo", cor: "#5b3f99" },
  ps1: { nome: "PlayStation", cor: "#4a5160" },
  n64: { nome: "Nintendo 64", cor: "#1c6e3d" },
  ps2: { nome: "PlayStation 2", cor: "#16307a" },
};

const JOGOS_EXEMPLO = [
  ["River Raid", 1982, "atari", "Um avião, um rio e o combustível sempre acabando."],
  ["Super Mario Bros.", 1985, "nes", "Virou a referência de jogo de plataforma."],
  ["Super Mario World", 1990, "snes", "Apresentou o Yoshi e um mapa cheio de saídas secretas."],
  ["Sonic the Hedgehog", 1991, "mega", "Velocidade pura e o novo mascote da Sega."],
  ["Top Gear", 1992, "snes", "Corrida em tela dividida com trilha sonora inesquecível."],
  ["Final Fantasy VII", 1997, "ps1", "Levou o RPG japonês para o mundo inteiro."],
  ["The Legend of Zelda: Ocarina of Time", 1998, "n64", "Mostrou como fazer aventura em 3D."],
  ["GTA: San Andreas", 2004, "ps2", "Um estado inteiro para explorar do seu jeito."],
].map(([nome, ano, console, descricao]) => ({
  nome, ano, descricao, imagem_url: null, consoles: CONSOLES_EXEMPLO[console],
}));

const elFiltros = document.getElementById("filtros");
const elJogos = document.getElementById("jogos");
const elAviso = document.getElementById("aviso");

let jogos = [];
let decadaAtiva = null; // null = todas

const decadaDe = (ano) => Math.floor(ano / 10) * 10;
const rotuloDecada = (d) => (d < 2000 ? `Anos ${d % 100}` : `Anos ${d}`);

// textContent em vez de innerHTML: o que vem do banco nunca vira código na página.
function criar(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto != null) el.textContent = texto;
  return el;
}

function avisar(texto) {
  elAviso.textContent = texto || "";
  elAviso.hidden = !texto;
}

function criarCartao(jogo) {
  const cartao = criar("article", "cartao");
  // A imagem cadastrada no banco vale mais que a capa ilustrada de capas.js.
  const ilustrada = jogo.imagem_url ? null : CAPAS.get(jogo.nome);

  // Sem imagem nem ilustração, a capa mostra o ano na cor do console.
  const capa = criar("div", "capa");
  const cor = jogo.consoles?.cor;
  if (cor) capa.style.setProperty("--cor", cor);
  if (ilustrada) {
    cartao.classList.add("cartao-midia");
    capa.innerHTML = ilustrada.svg; // desenho fixo do capas.js, nunca texto do banco
  } else {
    const anoCapa = criar("span", "", jogo.ano);
    anoCapa.setAttribute("aria-hidden", "true");
    capa.append(anoCapa);
  }
  if (jogo.imagem_url) {
    const img = criar("img");
    img.alt = `Imagem de ${jogo.nome}`;
    img.loading = "lazy";
    img.onerror = () => img.remove();
    img.src = jogo.imagem_url;
    capa.append(img);
  }

  const dados = criar("div", "dados");
  dados.append(
    criar("h2", "", jogo.nome),
    criar("p", "ano", jogo.ano),
    criar("p", "descricao", jogo.descricao),
  );

  const console = criar("p", "console");
  console.append(criar("span", "", "Rodava no"), jogo.consoles?.nome ?? "Console não informado");

  cartao.append(capa, dados, console);
  if (ilustrada?.pagina) {
    const link = criar("a", "convite", ilustrada.convite);
    link.href = ilustrada.pagina;
    cartao.append(link);
  }
  return cartao;
}

function desenhar() {
  const decadas = [...new Set(jogos.map((j) => decadaDe(j.ano)))].sort((a, b) => a - b);
  if (!decadas.includes(decadaAtiva)) decadaAtiva = null;

  elFiltros.replaceChildren(...[null, ...decadas].map((d) => {
    const botao = criar("button", "", d === null ? "Todos" : rotuloDecada(d));
    botao.type = "button";
    botao.dataset.decada = d ?? "";
    botao.setAttribute("aria-pressed", String(d === decadaAtiva));
    return botao;
  }));

  elJogos.replaceChildren(...jogos
    .filter((j) => decadaAtiva === null || decadaDe(j.ano) === decadaAtiva)
    .map(criarCartao));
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
  const { data, error } = await banco
    .from("jogos")
    .select("id, nome, ano, descricao, imagem_url, consoles (nome, cor)")
    .order("ano");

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
  if (!SUPABASE_URL || !SUPABASE_CHAVE_PUBLICA) {
    jogos = JOGOS_EXEMPLO;
    desenhar();
    return;
  }
  if (!window.supabase) {
    avisar("Não foi possível carregar os jogos. Confira sua internet e atualize a página.");
    return;
  }

  const banco = window.supabase.createClient(SUPABASE_URL, SUPABASE_CHAVE_PUBLICA);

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
