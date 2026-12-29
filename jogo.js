// Página de um jogo: jogo.html?id=3
// Modelo 3D de cada console, pelo nome cadastrado no banco.
const OFICINAS = {
  "Atari 2600": "./oficinas/atari.js",
  "Nintendo (NES)": "./oficinas/nes.js",
  "Mega Drive": "./oficinas/mega.js",
  "Super Nintendo": "./oficinas/snes.js",
  "PlayStation": "./oficinas/ps1.js",
  "Nintendo 64": "./oficinas/n64.js",
  "PlayStation 2": "./oficinas/ps2.js",
};

const pegar = (id) => document.getElementById(id);

function avisarFicha(texto) {
  pegar("ficha").replaceChildren(criar("p", "aviso", texto));
}

function mostrarFicha(jogo) {
  const texto = criar("div", "ficha-texto");
  const console = criar("p", "console");
  console.append(icone("controle"), consoleDe(jogo));
  texto.append(criar("p", "ano", jogo.ano), criar("h1", "", jogo.nome), criar("p", "descricao", jogo.descricao), console);
  pegar("ficha").replaceChildren(criarArte(jogo), texto);
}

async function mostrarJogo(jogo, todos) {
  document.title = jogo.nome;
  const { cena, curiosidade } = CAPAS.get(jogo.nome) ?? {};
  if (cena) {
    pegar("abertura-nome").textContent = jogo.nome;
    pegar("abertura-descricao").textContent = `${jogo.ano}. ${jogo.descricao}`;
    pegar("abertura-curiosidade").textContent = curiosidade ?? "";
    pegar("abertura").hidden = false;
    pegar("pagina").hidden = true;
  } else {
    mostrarFicha(jogo);
  }

  const nomeConsole = consoleDe(jogo);
  const outros = jogo.consoles ? todos.filter((j) => j.id !== jogo.id && consoleDe(j) === nomeConsole) : [];
  pegar("outros-titulo").textContent = `Outros jogos do ${nomeConsole}`;
  pegar("outros-jogos").replaceChildren(...outros.map((j) => criarCartao(j)));
  pegar("outros").hidden = !outros.length;
  pegar("ir-outros").textContent = `Ver outros jogos do ${nomeConsole}`;
  pegar("ir-outros").hidden = !outros.length;

  const arquivo = OFICINAS[nomeConsole];
  if (!cena && !arquivo) return;
  try {
    const { ligarTv, abrirOficina } = await import("./oficina.js");
    if (cena) ligarTv(pegar("tela-jogo"), cena);
    if (arquivo) {
      const oficina = (await import(arquivo)).default;
      abrirOficina(oficina, nomeConsole, cena ?? oficina.cena);
    }
  } catch (erro) {
    window.console.error("Não foi possível abrir o console em 3D:", erro);
  }
}

async function iniciarJogo() {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const abrir = (todos) => {
    const jogo = todos.find((j) => j.id === id);
    return jogo ? mostrarJogo(jogo, todos) : avisarFicha("Esse jogo não está na lista. Volte para ver todos os consoles.");
  };
  if (semSupabase) return abrir(JOGOS_EXEMPLO);

  const banco = conectar();
  if (!banco) return avisarFicha("Não foi possível carregar o jogo. Confira sua internet e atualize a página.");
  const { data, error } = await banco.from("jogos").select(CAMPOS_JOGO).order("ano");
  if (error) {
    console.error("Erro do Supabase:", error);
    return avisarFicha("Não foi possível carregar o jogo. Atualize a página para tentar de novo.");
  }
  return abrir(data);
}

iniciarJogo();
