// Página de um jogo: jogo.html?id=3
// Nome de cada console no banco e nome dos arquivos dele: o cômodo em 3D (pasta oficinas) e as figuras (pasta imagens/cartoes).
const OFICINAS = {
  "Atari 2600": "atari",
  "Nintendo (NES)": "nes",
  "Mega Drive": "mega",
  "Super Nintendo": "snes",
  "PlayStation": "ps1",
  "Nintendo 64": "n64",
  "PlayStation 2": "ps2",
  "Xbox": "xbox",
  "GameCube": "gc",
  "Xbox 360": "x360",
  "Wii": "wii",
  "PlayStation 3": "ps3",
  "Wii U": "wiiu",
  "PlayStation 4": "ps4",
  "Xbox One": "xone",
  "Nintendo Switch": "switch",
  "Xbox Series X": "xsx",
  "PlayStation 5": "ps5",
  "Nintendo Switch 2": "switch2",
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

function mostrarOutros(jogo, todos, nomeConsole) {
  const outros = jogo.consoles ? todos.filter((j) => j.id !== jogo.id && consoleDe(j) === nomeConsole) : [];
  pegar("outros-titulo").textContent = `Outros jogos do ${nomeConsole}`;
  pegar("outros-jogos").replaceChildren(...outros.map((j) => criarCartao(j)));
  pegar("outros").hidden = !outros.length;
  pegar("ir-outros").textContent = `Ver outros jogos do ${nomeConsole}`;
  pegar("ir-outros").hidden = !outros.length;
}

async function mostrarJogo(jogo, todos) {
  document.title = jogo.nome;
  const nomeConsole = consoleDe(jogo), arquivo = OFICINAS[nomeConsole];
  const { cena, curiosidade, cor, faixa, etiqueta } = CAPAS.get(jogo.nome) ?? {};
  mostrarOutros(jogo, todos, nomeConsole);
  if (!arquivo) return mostrarFicha(jogo);

  pegar("jogo-ano").textContent = jogo.ano;
  // "Série: subtítulo" quebra a linha depois dos dois-pontos.
  pegar("jogo-nome").replaceChildren(...jogo.nome.replace(": ", ":\n").split("\n").map((parte) => criar("span", "", parte)));
  pegar("jogo-descricao").textContent = jogo.descricao;
  pegar("jogo-curiosidade").textContent = curiosidade ?? "";
  pegar("jogo-curiosidade").hidden = !curiosidade;
  if (cor) pegar("oficina").style.setProperty("--cor", cor);
  if (faixa) document.querySelectorAll(".faixa").forEach((f) => { f.style.backgroundImage = `url("${faixa}")`; f.classList.add("mundo"); });
  pegar("figura-console").src = `imagens/cartoes/${arquivo}.webp`;
  pegar("figura-placa").src = `imagens/cartoes/${arquivo}-placa.webp`;
  pegar("pagina").hidden = true;
  pegar("oficina").hidden = false;
  try {
    const [{ abrirOficina }, { default: oficina }] = await Promise.all([import("./oficina.js"), import(`./oficinas/${arquivo}.js`)]);
    await abrirOficina(oficina, nomeConsole, cena ?? oficina.cena, etiqueta && { cena, ...etiqueta });
  } catch (erro) {
    window.console.error("Não foi possível abrir o console em 3D:", erro);
    // Sem o 3D, a página mostra pelo menos a ficha do jogo.
    pegar("oficina").hidden = true;
    pegar("pagina").hidden = false;
    mostrarFicha(jogo);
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
