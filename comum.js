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
  xbox: { nome: "Xbox", cor: "#2f7d2a" },
  gc: { nome: "GameCube", cor: "#5a4bb0" },
  x360: { nome: "Xbox 360", cor: "#4f8a22" },
  wii: { nome: "Wii", cor: "#2a8fb4" },
  ps3: { nome: "PlayStation 3", cor: "#2a2f3c" },
  wiiu: { nome: "Wii U", cor: "#0f7fa8" },
  ps4: { nome: "PlayStation 4", cor: "#1f4fa8" },
  xone: { nome: "Xbox One", cor: "#1b6b2c" },
  switch: { nome: "Nintendo Switch", cor: "#c92c1c" },
  xsx: { nome: "Xbox Series X", cor: "#1d5a2a" },
  ps5: { nome: "PlayStation 5", cor: "#2b5fc9" },
  switch2: { nome: "Nintendo Switch 2", cor: "#b8202a" },
  master: { nome: "Master System", cor: "#9c2230" },
  saturn: { nome: "Sega Saturn", cor: "#3a3f8f" },
  dreamcast: { nome: "Dreamcast", cor: "#bf5713" },
  gamegear: { nome: "Game Gear", cor: "#2b3a55" },
  gameboy: { nome: "Game Boy", cor: "#5d6b2f" },
  gba: { nome: "Game Boy Advance", cor: "#5a3fae" },
  ds: { nome: "Nintendo DS", cor: "#3d8fb8" },
  n3ds: { nome: "Nintendo 3DS", cor: "#1f8a8f" },
  psp: { nome: "PSP", cor: "#34507a" },
  vita: { nome: "PS Vita", cor: "#2456c8" },
  telejogo: { nome: "Telejogo", cor: "#a83f12" },
  odyssey: { nome: "Odyssey", cor: "#1a6673" },
  intellivision: { nome: "Intellivision", cor: "#7d5f1f" },
  coleco: { nome: "ColecoVision", cor: "#8f2f5a" },
  magnavox: { nome: "Magnavox Odyssey", cor: "#1f6166" },
  channelf: { nome: "Channel F", cor: "#54349a" },
  vectrex: { nome: "Vectrex", cor: "#22407a" },
  atari5200: { nome: "Atari 5200", cor: "#6b2f7a" },
  atari7800: { nome: "Atari 7800", cor: "#8a5a00" },
  lynx: { nome: "Atari Lynx", cor: "#b83a66" },
  jaguar: { nome: "Atari Jaguar", cor: "#91298a" },
  sg1000: { nome: "SG-1000", cor: "#2d62b8" },
  pcengine: { nome: "PC Engine", cor: "#6a3f1c" },
  neogeo: { nome: "Neo Geo", cor: "#7a1f3d" },
  ngpc: { nome: "Neo Geo Pocket Color", cor: "#3b4a94" },
  cdi: { nome: "CD-i", cor: "#2c7a5a" },
  tresdo: { nome: "3DO", cor: "#1b4f78" },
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
  ["Halo: Combat Evolved", 2001, "xbox", "Provou que jogo de tiro também funciona bem no controle."],
  ["Resident Evil 4", 2005, "gc", "Colocou a câmera no ombro do herói e mudou os jogos de ação."],
  ["Gears of War", 2006, "x360", "Ensinou todo mundo a se proteger atrás do muro antes de atirar."],
  ["Wii Sports", 2006, "wii", "Fez a família inteira jogar tênis e boliche na sala."],
  ["The Last of Us", 2013, "ps3", "A viagem de Joel e Ellie por cidades tomadas pela natureza."],
  ["Splatoon", 2015, "wiiu", "Em vez de acertar o rival, o que vale é pintar o chão."],
  ["God of War", 2018, "ps4", "Kratos troca a Grécia pela neve e leva o filho na viagem."],
  ["Sea of Thieves", 2018, "xone", "Um navio, os amigos e um mar cheio de tesouros."],
  ["Animal Crossing: New Horizons", 2020, "switch", "Uma ilha só sua, no ritmo que você quiser."],
  ["Forza Horizon 5", 2021, "xsx", "O México inteiro para acelerar, do deserto ao vulcão."],
  ["Elden Ring", 2022, "ps5", "Um mundo enorme, perigoso e cheio de segredos."],
  ["Mario Kart World", 2025, "switch2", "Corridas com 24 pilotos em um mundo todo ligado por estradas."],
  ["Alex Kidd in Miracle World", 1986, "master", "Pedra, papel e tesoura para vencer os chefes."],
  ["NiGHTS into Dreams", 1996, "saturn", "Voar pelos sonhos, de argola em argola."],
  ["Crazy Taxi", 2000, "dreamcast", "Levar o passageiro a tempo, pela rua ou por cima dela."],
  ["Columns", 1990, "gamegear", "Três pedras da mesma cor em linha, e elas somem."],
  ["Tetris", 1989, "gameboy", "As peças caem, as linhas somem e ninguém larga."],
  ["Castlevania: Aria of Sorrow", 2003, "gba", "Um castelo dentro de um eclipse e almas para colecionar."],
  ["Nintendogs", 2005, "ds", "Um filhote que atende pelo nome e pede carinho na tela."],
  ["Luigi's Mansion 2", 2013, "n3ds", "Uma lanterna, um aspirador e muitos fantasmas para prender."],
  ["Patapon", 2007, "psp", "Um exército de um olho só que marcha no ritmo do tambor."],
  ["Persona 4 Golden", 2012, "vita", "Uma TV que acende sozinha à meia-noite e um mistério para resolver com os amigos."],
  ["Pong", 1972, "telejogo", "Duas raquetes, uma bolinha e a família inteira na frente da TV."],
  ["Come-Come", 1981, "odyssey", "Os pontinhos fogem, e o último corre tanto quanto você."],
  ["Astrosmash", 1981, "intellivision", "Pedras caem do céu sem parar, e só o seu canhão pode acertar todas."],
  ["Donkey Kong", 1982, "coleco", "Suba a obra pulando barris e chegue ao topo, onde está o gorila."],
  ["Tennis", 1972, "magnavox", "Rebata o quadrado de luz em uma quadra de plástico grudada na TV."],
  ["Pinball Challenge", 1978, "channelf", "Rebata a bola e derrube a parede de tijolos coloridos."],
  ["Mine Storm", 1982, "vectrex", "Sua nave está cercada de minas em forma de estrela, tudo desenhado com linhas de luz."],
  ["Centipede", 1982, "atari5200", "Uma centopeia desce pelo jardim de cogumelos, e cada tiro parte ela em duas."],
  ["Food Fight", 1986, "atari7800", "Atravesse o refeitório e pegue o sorvete antes que ele derreta. Quatro cozinheiros querem pegar você, e a defesa é jogar comida neles: torta, tomate, melancia."],
  ["California Games", 1989, "lynx", "Quatro provas de praia, uma atrás da outra: skate no half-pipe, surfe, bolinha no pé e bicicleta. Vinha na caixa do Lynx."],
  ["Tempest 2000", 1994, "jaguar", "Uma garra corre pela beirada de uma teia de luz e atira nos inimigos que sobem do fundo."],
  ["Girl's Garden", 1985, "sg1000", "Colha dez flores abertas, fuja dos ursos e entregue o buquê na casinha. O pote de mel distrai o urso por um instante."],
  ["Bonk's Adventure", 1989, "pcengine", "Um menino das cavernas de cabeça enorme derruba dinossauros a cabeçadas para salvar a princesa Za do rei Drool."],
  ["The King of Fighters '98", 1998, "neogeo", "Lutas de três contra três: quem perde sai, e o próximo do time entra para continuar a briga."],
  ["Metal Slug: 1st Mission", 1999, "ngpc", "Um recruta pula de paraquedas na selva, atravessa tiroteios, liberta prisioneiros e dirige um tanque que também sabe pular."],
  ["Hotel Mario", 1994, "cdi", "A princesa sumiu, e os hotéis estão cheios de monstros. A missão é correr pelos andares, pegar elevadores e bater todas as portas antes que alguém as abra de novo."],
  ["The Need for Speed", 1994, "tresdo", "Carros de verdade, estrada aberta, trânsito no sentido contrário e a polícia atrás. Três multas, e a corrida acaba na cadeia."],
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

// Desenho do arquivo icones.svg, pelo nome.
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

// Uma camada da arte.
function criarCamada(classe, endereco) {
  const img = criar("img", classe);
  img.alt = "";
  img.loading = "lazy";
  img.src = endereco;
  return img;
}

// Arte do jogo em duas camadas. A imagem cadastrada no banco vale mais que a do site. par: imagens do cartão com dois jogos.
function criarArte(jogo, par) {
  const capa = CAPAS.get(jogo.nome);
  const arte = criar("div", "arte");
  const cor = capa?.cor ?? jogo.consoles?.cor;
  if (cor) arte.style.setProperty("--cor", cor);
  const endereco = jogo.imagem_url || capa?.imagem;
  if (!endereco) {
    arte.append(icone("controle"));
    return arte;
  }
  if (!jogo.imagem_url && capa.fundo) arte.append(criarCamada("fundo", par?.fundo ?? capa.fundo));
  const frente = criarCamada("frente", par?.imagem ?? endereco);
  frente.onerror = () => frente.replaceWith(icone("controle"));
  arte.append(frente);
  return arte;
}

const consoleDe = (jogo) => jogo.consoles?.nome ?? "Console não informado";
// Versões do console, com a original na frente. Lista vazia quando ele ainda não tem modelo 3D.
const modelosDe = (nome) => {
  const { arquivo, ano, versoes = [] } = CONSOLES.get(nome) ?? {};
  return arquivo ? [{ arquivo, nome, ano }, ...versoes.map(([outro, nomeDele, anoDele]) => ({ arquivo: outro, nome: nomeDele, ano: anoDele }))] : [];
};
const paginaDe = (jogo) => `jogo.html?id=${encodeURIComponent(jogo.id)}`;
const contarJogos = (n) => (n === 1 ? "+1 jogo" : `+${n} jogos`);
const semQuebra = (nome) => nome.replace(/ (?=\d)/g, "\u00a0"); // "PlayStation 2" nunca separa o número

// outros: jogos do mesmo console, que ficam dentro da página deste.
function criarCartao(jogo, outros = []) {
  const cartao = criar("article", "cartao");
  const par = DUPLAS.get(consoleDe(jogo)), parceiro = par?.jogos[0] === jogo.nome && !jogo.imagem_url && outros.find((j) => j.nome === par.jogos[1]);

  const arte = criarArte(jogo, parceiro && par);
  arte.append(criar("p", "ano", jogo.ano));
  if (parceiro) cartao.classList.add("largo");
  // No cartão largo, o ano do segundo jogo fica em cima dele.
  if (parceiro && outros.length === 1) arte.append(criar("p", "ano ano-direita", parceiro.ano));
  else if (outros.length) arte.append(criar("p", "ano ano-direita mais", contarJogos(outros.length)));
  // Quantos modelos do console abrem em 3D
  const modelos = modelosDe(consoleDe(jogo)).length;
  if (modelos > 1) arte.append(criar("p", "ano ano-embaixo", `${modelos} modelos`));

  const titulo = criar("h2");
  const link = criar("a", "", parceiro ? `${jogo.nome} e ${parceiro.nome}` : jogo.nome);
  link.href = paginaDe(jogo);
  titulo.append(link);

  const console = criar("p", "console");
  console.append(icone("controle"), semQuebra(consoleDe(jogo)));

  const dados = criar("div", "dados");
  dados.append(titulo, console, icone("seta"));
  cartao.append(arte, dados);
  return cartao;
}
