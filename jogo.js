// Página de um jogo: jogo.html?id=3
const elFicha = document.getElementById("ficha");

function avisarFicha(texto) {
  elFicha.replaceChildren(criar("p", "aviso", texto));
}

function mostrarJogo(jogo) {
  document.title = jogo.nome;
  const texto = criar("div", "ficha-texto");
  const console = criar("p", "console");
  console.append(icone("controle"), consoleDe(jogo));
  texto.append(criar("p", "ano", jogo.ano), criar("h1", "", jogo.nome), criar("p", "descricao", jogo.descricao), console);
  elFicha.replaceChildren(criarArte(jogo), texto);
}

async function iniciarFicha() {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const naoAchou = "Esse jogo não está na lista. Volte para ver todos os jogos.";
  if (!Number.isInteger(id) || id < 1) return avisarFicha(naoAchou);

  if (semSupabase) {
    const jogo = JOGOS_EXEMPLO.find((j) => j.id === id);
    return jogo ? mostrarJogo(jogo) : avisarFicha(naoAchou);
  }
  const banco = conectar();
  if (!banco) return avisarFicha("Não foi possível carregar o jogo. Confira sua internet e atualize a página.");
  const { data, error } = await banco.from("jogos").select(CAMPOS_JOGO).eq("id", id).maybeSingle();
  if (error) {
    console.error("Erro do Supabase:", error);
    return avisarFicha("Não foi possível carregar o jogo. Atualize a página para tentar de novo.");
  }
  if (data) mostrarJogo(data); else avisarFicha(naoAchou);
}

iniciarFicha();
