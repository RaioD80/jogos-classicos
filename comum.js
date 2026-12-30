// Partes usadas pela página inicial (app.js) e pela página de cada jogo (jogo.js).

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
].map(([nome, ano, console, descricao], i) => ({
  id: i + 1, nome, ano, descricao, imagem_url: null, consoles: CONSOLES_EXEMPLO[console],
}));

const CAMPOS_JOGO = "id, nome, ano, descricao, imagem_url, consoles (nome, cor)";
const semSupabase = !SUPABASE_URL || !SUPABASE_CHAVE_PUBLICA;

// Devolve null quando a biblioteca do Supabase não carregou.
const conectar = () => (window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_CHAVE_PUBLICA) : null);

// textContent em vez de innerHTML: o que vem do banco nunca vira código na página.
function criar(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto != null) el.textContent = texto;
  return el;
}

// Ícones do arquivo icones.svg: robo, controle, estrela, coracao, grade e seta.
function icone(nome) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", `icone icone-${nome}`);
  svg.setAttribute("aria-hidden", "true");
  const uso = document.createElementNS(NS, "use");
  uso.setAttribute("href", `icones.svg#${nome}`);
  svg.append(uso);
  return svg;
}

// Uma camada da arte. larga: imagem usada quando o cartão ocupa duas colunas.
function criarCamada(classe, endereco, larga) {
  const quadro = criar("picture", classe), img = criar("img");
  if (larga) {
    const fonte = criar("source");
    fonte.media = "(min-width: 620px)";
    fonte.srcset = larga;
    quadro.append(fonte);
  }
  img.alt = "";
  img.loading = "lazy";
  img.src = endereco;
  quadro.append(img);
  return quadro;
}

// Arte do jogo em duas camadas. A imagem cadastrada no banco vale mais que a do site.
function criarArte(jogo, dupla) {
  const capa = CAPAS.get(jogo.nome);
  const arte = criar("div", "arte");
  const cor = capa?.cor ?? jogo.consoles?.cor;
  if (cor) arte.style.setProperty("--cor", cor);
  const endereco = jogo.imagem_url || capa?.imagem;
  if (!endereco) {
    arte.append(icone("controle"));
    return arte;
  }
  if (!jogo.imagem_url && capa.fundo) arte.append(criarCamada("fundo", capa.fundo, dupla?.fundo));
  const frente = criarCamada("frente", endereco, dupla?.imagem);
  frente.lastChild.onerror = () => frente.replaceWith(icone("controle"));
  arte.append(frente);
  return arte;
}

const consoleDe = (jogo) => jogo.consoles?.nome ?? "Console não informado";
const paginaDe = (jogo) => `jogo.html?id=${encodeURIComponent(jogo.id)}`;
const contarJogos = (n) => (n === 1 ? "+1 jogo" : `+${n} jogos`);

// outros: jogos do mesmo console, que ficam dentro da página deste.
function criarCartao(jogo, outros = []) {
  const cartao = criar("article", "cartao");
  const par = DUPLAS.get(consoleDe(jogo)), parceiro = par?.jogos[0] === jogo.nome && !jogo.imagem_url && outros.find((j) => j.nome === par.jogos[1]);

  const arte = criarArte(jogo, parceiro && par);
  arte.append(criar("p", "ano", jogo.ano));
  if (parceiro) {
    // No cartão largo, o ano do segundo jogo fica em cima dele. Na tela estreita, a imagem é a de um jogo só.
    cartao.classList.add("largo");
    arte.append(criar("p", "ano ano-direita so-largo", outros.length === 1 ? parceiro.ano : contarJogos(outros.length)));
  }
  if (outros.length) arte.append(criar("p", `ano ano-direita mais${parceiro ? " so-estreito" : ""}`, contarJogos(outros.length)));

  const titulo = criar("h2");
  const link = criar("a", "", parceiro ? `${jogo.nome} e ${parceiro.nome}` : jogo.nome);
  link.href = paginaDe(jogo);
  titulo.append(link);

  const console = criar("p", "console");
  console.append(icone("controle"), consoleDe(jogo));

  const dados = criar("div", "dados");
  dados.append(titulo, console, icone("seta"));
  cartao.append(arte, dados);
  return cartao;
}
