// Imagem e cor de cada jogo. As imagens são geradas pelos arquivos da pasta "arte".
// imagem: o que está na frente, com o resto transparente. fundo: a paisagem de trás, que se move um pouco com o mouse.
//
// Para um jogo novo, acrescente uma linha com o nome igual ao do banco.
// principal: jogo que representa o console na página inicial. Sem ele, vale o mais antigo.
// faixa: cenário no alto dos cartões de texto da página do jogo. cena: animação da TV (cenas.js). curiosidade: texto. São opcionais.
// Jogo fora desta lista usa a imagem cadastrada no banco ou, sem ela, um desenho de controle.
const CAPAS = new Map([
  ["River Raid", { imagem: "imagens/river-raid.webp", fundo: "imagens/river-raid-fundo.webp", faixa: "imagens/cartoes/river-raid-faixa.webp", cor: "#aaeabd", cena: "rio",
    curiosidade: "Carol Shaw criou o jogo sozinha na Activision. O rio não estava desenhado no cartucho: uma conta matemática montava cada trecho na hora, e por isso tudo coube em 4 KB." }],
  ["Super Mario Bros.", { imagem: "imagens/super-mario-bros.webp", fundo: "imagens/super-mario-bros-fundo.webp", faixa: "imagens/cartoes/super-mario-bros-faixa.webp", cor: "#82d3ff", cena: "blocos",
    curiosidade: "As nuvens e os arbustos são o mesmo desenho, só muda a cor. Foi um dos truques para o jogo inteiro caber em 40 KB." }],
  ["Super Mario World", { imagem: "imagens/super-mario-world.webp", fundo: "imagens/super-mario-world-fundo.webp", faixa: "imagens/cartoes/super-mario-world-faixa.webp", cor: "#ffe28a", principal: true, cena: "ovo",
    curiosidade: "A ideia de o Mario montar em um dinossauro era antiga, mas o Nintendo de 8 bits não dava conta. O Yoshi só virou realidade no Super Nintendo." }],
  ["Sonic the Hedgehog", { imagem: "imagens/sonic.webp", fundo: "imagens/sonic-fundo.webp", faixa: "imagens/cartoes/sonic-faixa.webp", cor: "#8eabfa", cena: "looping",
    curiosidade: "O programador Yuji Naka gostava de terminar a primeira fase de Super Mario Bros. o mais rápido possível. Daí veio a ideia de um jogo feito para correr." }],
  ["Top Gear", { imagem: "imagens/top-gear.webp", fundo: "imagens/top-gear-fundo.webp", faixa: "imagens/cartoes/top-gear-faixa.webp", cor: "#ffc5a6", cena: "corrida", etiqueta: { titulo: "TOP GEAR", fundo: "#1d1838", cor: "#ffd83d" },
    curiosidade: "A trilha é de Barry Leitch, que reaproveitou temas dos jogos de corrida da Lotus. Anos depois, ele fez também a música de Horizon Chase, jogo brasileiro inspirado em Top Gear." }],
  ["Final Fantasy VII", { imagem: "imagens/final-fantasy-vii.webp", fundo: "imagens/final-fantasy-vii-fundo.webp", faixa: "imagens/cartoes/final-fantasy-vii-faixa.webp", cor: "#9ce9ef", cena: "reator",
    curiosidade: "O jogo ocupa três CDs. A série nasceu nos consoles da Nintendo e mudou de casa porque tanto vídeo não caberia em um cartucho." }],
  ["The Legend of Zelda: Ocarina of Time", { imagem: "imagens/zelda.webp", fundo: "imagens/zelda-fundo.webp", faixa: "imagens/cartoes/zelda-faixa.webp", cor: "#ffec9a", cena: "campo",
    curiosidade: "A mira que trava no inimigo virou padrão nos jogos em 3D. A equipe teve a ideia vendo uma apresentação de ninjas em um parque de Quioto." }],
  ["GTA: San Andreas", { imagem: "imagens/gta-san-andreas.webp", fundo: "imagens/gta-san-andreas-fundo.webp", faixa: "imagens/cartoes/gta-san-andreas-faixa.webp", cor: "#f4a1c2", cena: "praia",
    curiosidade: "É o jogo mais vendido do PlayStation 2. O mapa tem três cidades, com campo e deserto entre elas, e dá para cruzar tudo sem tela de carregamento." }],
]);

// Dois jogos do mesmo console em um cartão largo. Só vale quando os dois estão cadastrados.
const DUPLAS = new Map([
  ["Super Nintendo", { jogos: ["Super Mario World", "Top Gear"], imagem: "imagens/super-nintendo.webp", fundo: "imagens/super-nintendo-fundo.webp" }],
]);

// Foto de cada console aberto, na faixa "Por dentro do console" da página inicial.
const POR_DENTRO = new Map([
  ["Atari 2600", { foto: "imagens/dentro-atari.webp", falha: "os contatos do cartucho, sujos ou oxidados." }],
  ["Nintendo (NES)", { foto: "imagens/dentro-nes.webp", falha: "o conector de 72 contatos, que fazia a tela piscar sem parar." }],
  ["Super Nintendo", { foto: "imagens/dentro-snes.webp", falha: "o plástico cinza, que ficava amarelo com o tempo." }],
  ["Mega Drive", { foto: "imagens/dentro-mega.webp", falha: "o botão de volume do fone, que chiava de tanta poeira." }],
  ["PlayStation", { foto: "imagens/dentro-ps1.webp", falha: "o trilho do leitor, que gastava. Muita gente virava o console de ponta-cabeça para o jogo rodar." }],
  ["Nintendo 64", { foto: "imagens/dentro-n64.webp", falha: "a alavanca do controle, que ficava mole de tanto jogar." }],
  ["PlayStation 2", { foto: "imagens/dentro-ps2.webp", falha: "a lente do leitor, que parava de reconhecer os discos." }],
]);
