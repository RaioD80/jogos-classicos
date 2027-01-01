// Imagens, cor e textos de cada jogo. As imagens são geradas pelos arquivos da pasta "arte".
//
// Para um jogo novo, acrescente uma linha com o nome igual ao do banco.
// principal: jogo que representa o console na página inicial. Sem ele, vale o mais antigo.
// cena: animação da TV (cenas.js e cenas-largas.js). curiosidade: texto da página do jogo. São opcionais.
// Jogo fora desta lista usa a imagem cadastrada no banco ou, sem ela, um desenho de controle.

// imagem: o que está na frente, com o resto transparente. fundo: a paisagem de trás, que se move um pouco com o mouse.
// faixa: cenário no alto dos cartões de texto da página do jogo.
const imagensDe = (arquivo) => ({ imagem: `imagens/${arquivo}.webp`, fundo: `imagens/${arquivo}-fundo.webp`, faixa: `imagens/cartoes/${arquivo}-faixa.webp` });

const CAPAS = new Map([
  ["River Raid", { ...imagensDe("river-raid"), cor: "#aaeabd", cena: "rio",
    curiosidade: "Carol Shaw criou o jogo sozinha na Activision. O rio não estava desenhado no cartucho: uma conta matemática montava cada trecho na hora, e por isso tudo coube em 4 KB." }],
  ["Super Mario Bros.", { ...imagensDe("super-mario-bros"), cor: "#82d3ff", cena: "blocos",
    curiosidade: "As nuvens e os arbustos são o mesmo desenho, só muda a cor. Foi um dos truques para o jogo inteiro caber em 40 KB." }],
  ["Super Mario World", { ...imagensDe("super-mario-world"), cor: "#ffe28a", principal: true, cena: "ovo",
    curiosidade: "A ideia de o Mario montar em um dinossauro era antiga, mas o Nintendo de 8 bits não dava conta. O Yoshi só virou realidade no Super Nintendo." }],
  ["Sonic the Hedgehog", { ...imagensDe("sonic"), cor: "#8eabfa", cena: "looping",
    curiosidade: "O programador Yuji Naka gostava de terminar a primeira fase de Super Mario Bros. o mais rápido possível. Daí veio a ideia de um jogo feito para correr." }],
  ["Top Gear", { ...imagensDe("top-gear"), cor: "#ffc5a6", cena: "corrida", etiqueta: { titulo: "TOP GEAR", fundo: "#1d1838", cor: "#ffd83d" },
    curiosidade: "A trilha é de Barry Leitch, que reaproveitou temas dos jogos de corrida da Lotus. Anos depois, ele fez também a música de Horizon Chase, jogo brasileiro inspirado em Top Gear." }],
  ["Final Fantasy VII", { ...imagensDe("final-fantasy-vii"), cor: "#9ce9ef", cena: "reator",
    curiosidade: "O jogo ocupa três CDs. A série nasceu nos consoles da Nintendo e mudou de casa porque tanto vídeo não caberia em um cartucho." }],
  ["The Legend of Zelda: Ocarina of Time", { ...imagensDe("zelda"), cor: "#ffec9a", cena: "campo",
    curiosidade: "A mira que trava no inimigo virou padrão nos jogos em 3D. A equipe teve a ideia vendo uma apresentação de ninjas em um parque de Quioto." }],
  ["GTA: San Andreas", { ...imagensDe("gta-san-andreas"), cor: "#f4a1c2", cena: "praia",
    curiosidade: "É o jogo mais vendido do PlayStation 2. O mapa tem três cidades, com campo e deserto entre elas, e dá para cruzar tudo sem tela de carregamento." }],
  ["Halo: Combat Evolved", { ...imagensDe("halo"), cor: "#9fe3c8", cena: "anel",
    curiosidade: "O jogo nasceu como estratégia e foi mostrado por Steve Jobs em um evento da Apple, em 1999. No ano seguinte a Microsoft comprou o estúdio, e ele virou a estreia do Xbox." }],
  ["Resident Evil 4", { ...imagensDe("resident-evil-4"), cor: "#c3cf9c", cena: "vila",
    curiosidade: "A Capcom jogou fora várias versões antes de acertar. A primeira ficou tão diferente da série que virou outro jogo: Devil May Cry, do PlayStation 2." }],
  ["Gears of War", { ...imagensDe("gears-of-war"), cor: "#f5b48c", cena: "trincheira",
    curiosidade: "A câmera por cima do ombro veio de Resident Evil 4. O criador, Cliff Bleszinski, contou que esse foi o primeiro dos três jogos que deram origem a Gears." }],
  ["Wii Sports", { ...imagensDe("wii-sports"), cor: "#a8e2ff", cena: "boliche",
    curiosidade: "Vinha na caixa do Wii em quase todo o mundo e passou de 82 milhões de cópias. É o jogo mais vendido da história da Nintendo." }],
  ["The Last of Us", { ...imagensDe("the-last-of-us"), cor: "#c5dc94", cena: "cidadeverde",
    curiosidade: "O fungo do jogo existe de verdade, mas só ataca insetos. A ideia veio de um documentário da BBC, na cena em que ele toma conta de uma formiga." }],
  ["Splatoon", { ...imagensDe("splatoon"), cor: "#b7c0ff", cena: "tinta",
    curiosidade: "No primeiro teste, cubos brancos atiravam tinta em um labirinto. A equipe chamava os cubos de tofu e ainda pensou em coelhos antes de ficar com as lulas." }],
  ["God of War", { ...imagensDe("god-of-war"), cor: "#bcdcee", cena: "neve",
    curiosidade: "A câmera nunca corta: a aventura inteira parece uma filmagem só. O diretor já tinha oferecido a ideia para Tomb Raider, que não quis." }],
  ["Sea of Thieves", { ...imagensDe("sea-of-thieves"), cor: "#93e0d6", cena: "mar",
    curiosidade: "O estúdio é a Rare, a mesma de Donkey Kong Country, do Super Nintendo. O plano era fazer um jogo de espiões, até alguém da equipe falar em piratas." }],
  ["Animal Crossing: New Horizons", { ...imagensDe("animal-crossing"), cor: "#b4ea92", cena: "ilha",
    curiosidade: "Saiu em março de 2020, bem no começo da pandemia. Teve casal que perdeu a festa de casamento e fez a cerimônia dentro do jogo, com os amigos na ilha." }],
  ["Forza Horizon 5", { ...imagensDe("forza-horizon-5"), cor: "#ffb0cf", cena: "estrada",
    curiosidade: "O mapa tem 11 tipos de paisagem, e o clima muda com a altura: pode estar chovendo no pé do vulcão e nevando lá em cima." }],
  ["Elden Ring", { ...imagensDe("elden-ring"), cor: "#f3d27c", cena: "arvoredourada",
    curiosidade: "A história antiga desse mundo foi escrita por George R. R. Martin, o autor de Game of Thrones. Depois, a equipe do jogo transformou os personagens dele em monstros." }],
  ["Mario Kart World", { ...imagensDe("mario-kart-world"), cor: "#ffa79c", cena: "kart",
    curiosidade: "O jogo começou a ser feito em 2017, ainda para o primeiro Switch. A vaca, que só enfeitava as pistas, virou piloto por causa do rascunho de um dos criadores." }],
  ["Alex Kidd in Miracle World", { ...imagensDe("alex-kidd"), cor: "#ffc48a", cena: "kidd",
    curiosidade: "O jogo começou como uma aventura de Dragon Ball. A Sega perdeu a licença no meio do caminho e trocou o herói pelo Alex Kidd." }],
  ["NiGHTS into Dreams", { ...imagensDe("nights"), cor: "#cdb6ff", cena: "sonho",
    curiosidade: "É da mesma equipe do Sonic. O controle com alavanca do Saturn foi criado junto com o jogo, para o voo ficar bem macio." }],
  ["Crazy Taxi", { ...imagensDe("crazy-taxi"), cor: "#ffda6b", cena: "taxi",
    curiosidade: "Kenji Kanno teve a ideia preso em um engarrafamento. O jogo nasceu no fliperama, em 1999, com músicas de The Offspring e Bad Religion." }],
  ["Columns", { ...imagensDe("columns"), cor: "#f3bfe6", cena: "columns",
    curiosidade: "Jay Geertsen criou o jogo em 1989, na HP, para treinar programação. A Sega comprou os direitos no ano seguinte e fez dele a sua resposta ao Tetris." }],
  ["Tetris", { ...imagensDe("tetris"), cor: "#c3d45e", cena: "tetris",
    curiosidade: "Henk Rogers convenceu a Nintendo a vender o Game Boy junto com o Tetris: com o Mario, os meninos comprariam; com o Tetris, todo mundo. Foram mais de 35 milhões de cópias." }],
  ["Castlevania: Aria of Sorrow", { ...imagensDe("aria-of-sorrow"), cor: "#d9b8ff", cena: "aria",
    curiosidade: "A história se passa em 2035. Cada inimigo pode deixar a sua alma, que vira um poder novo, e dois amigos podiam trocar almas com o cabo que liga um console no outro." }],
  ["Nintendogs", { ...imagensDe("nintendogs"), cor: "#ffd27a", cena: "nintendogs",
    curiosidade: "A ideia nasceu quando a família de Shigeru Miyamoto ganhou um cachorro. O microfone do DS ouvia o jogador chamar o filhote pelo nome. Foram quase 24 milhões de cópias, o segundo jogo mais vendido do console." }],
  ["Luigi's Mansion 2", { ...imagensDe("luigis-mansion-2"), cor: "#b9f08a", cena: "luigi",
    curiosidade: "O primeiro Luigi's Mansion, do GameCube, já tinha rodado em 3D dentro da Nintendo. A tela especial custaria bem mais que o próprio console, e a ideia ficou guardada até o 3DS." }],
  ["Patapon", { ...imagensDe("patapon"), cor: "#7fd6c6", cena: "patapon",
    curiosidade: "Os bichinhos nasceram no site de um artista francês, o Rolito. O criador do jogo viu os desenhos e imaginou uma tropa marchando. O nome imita o som do tambor e o dos passos." }],
  ["Persona 4 Golden", { ...imagensDe("persona-4-golden"), cor: "#ffe14a", cena: "persona",
    curiosidade: "É a versão maior de um jogo do PlayStation 2, com uma personagem nova, a Marie. Na semana em que saiu no Japão, as vendas do PS Vita mais que dobraram." }],
  ["Pong", { ...imagensDe("pong"), cor: "#eec98a", cena: "pong",
    curiosidade: "No Telejogo ele se chamava Tênis e dividia a memória com Futebol e Paredão. Não existia cartucho: os jogos já vinham dentro do aparelho." }],
  ["Come-Come", { ...imagensDe("come-come"), cor: "#b59cff", cena: "comecome",
    curiosidade: "A Atari achou que ele era parecido demais com Pac-Man e, em 1982, conseguiu na Justiça que saísse das lojas dos Estados Unidos. No Brasil, virou febre." }],
]);

// Dois jogos do mesmo console em um cartão largo. Só vale quando os dois estão cadastrados.
const DUPLAS = new Map([
  ["Super Nintendo", { jogos: ["Super Mario World", "Top Gear"], imagem: "imagens/super-nintendo.webp", fundo: "imagens/super-nintendo-fundo.webp" }],
]);

// Consoles que abrem em 3D, com o nome igual ao do banco. falha: o defeito mais famoso, que aparece na página inicial.
// arquivo: nome usado em oficinas/ (o modelo), imagens/dentro- (a foto) e imagens/cartoes/ (as figuras do console e da placa).
// ano: lançamento do primeiro modelo. versoes: os outros modelos, [arquivo, nome, ano], que aparecem como botões na página do jogo.
const CONSOLES = new Map([
  ["Atari 2600", { arquivo: "atari", ano: 1980, versoes: [["atari6", "Atari de seis chaves", 1977], ["atarivader", "Atari 2600 preto", 1982], ["atarijr", "Atari 2600 Jr.", 1986]], falha: "os contatos do cartucho, sujos ou oxidados." }],
  ["Nintendo (NES)", { arquivo: "nes", ano: 1985, versoes: [["famicom", "Famicom", 1983], ["nes2", "NES 2", 1993], ["famicomav", "Famicom AV", 1993]], falha: "o conector de 72 contatos, que fazia a tela piscar sem parar." }],
  ["Super Nintendo", { arquivo: "snes", ano: 1991, versoes: [["sfc", "Super Famicom", 1990], ["snesjr", "Super Nintendo Jr.", 1997], ["sfcjr", "Super Famicom Jr.", 1998]], falha: "o plástico cinza, que ficava amarelo com o tempo." }],
  ["Mega Drive", { arquivo: "mega", ano: 1988, versoes: [["mega2", "Mega Drive 2", 1993], ["nomad", "Sega Nomad", 1995], ["genesis3", "Genesis 3", 1998]], falha: "o botão de volume do fone, que chiava de tanta poeira." }],
  ["PlayStation", { arquivo: "ps1", ano: 1994, versoes: [["psone", "PS one", 2000]], falha: "o trilho do leitor, que gastava. Muita gente virava o console de ponta-cabeça para o jogo rodar." }],
  ["Nintendo 64", { arquivo: "n64", ano: 1996, versoes: [["n64uva", "Nintendo 64 Uva", 2000], ["n64tangerina", "Nintendo 64 Tangerina", 2000], ["n64cereja", "Nintendo 64 Cereja", 2000]], falha: "a alavanca do controle, que ficava mole de tanto jogar." }],
  ["PlayStation 2", { arquivo: "ps2", ano: 2000, versoes: [["ps2slim", "PlayStation 2 Slim", 2004]], falha: "a lente do leitor, que parava de reconhecer os discos." }],
  ["Xbox", { arquivo: "xbox", ano: 2001, versoes: [["xboxcristal", "Xbox Crystal", 2004]], falha: "o capacitor do relógio, que vazava e corroía a placa." }],
  ["GameCube", { arquivo: "gc", ano: 2001, versoes: [["gclaranja", "GameCube laranja", 2001], ["gcprata", "GameCube prata", 2002], ["gcq", "Panasonic Q", 2001]], falha: "a lente do leitor, que cansava e parava de ler os minidiscos." }],
  ["Xbox 360", { arquivo: "x360", ano: 2005, versoes: [["x360s", "Xbox 360 S", 2010], ["x360e", "Xbox 360 E", 2013]], falha: "a solda do chip de vídeo, que rachava com o calor e acendia as três luzes vermelhas." }],
  ["Wii", { arquivo: "wii", ano: 2006, versoes: [["wiipreto", "Wii preto", 2009], ["wiifamilia", "Wii Family Edition", 2011], ["wiimini", "Wii mini", 2012]], falha: "o chip de vídeo, que cansava com o calor e enchia a imagem de pontinhos." }],
  ["PlayStation 3", { arquivo: "ps3", ano: 2006, versoes: [["ps3slim", "PlayStation 3 Slim", 2009], ["ps3super", "PlayStation 3 Super Slim", 2012]], falha: "os capacitores do chip de vídeo, que gastavam e acendiam a luz amarela." }],
  ["Wii U", { arquivo: "wiiu", ano: 2012, versoes: [["wiiubranco", "Wii U branco", 2012]], falha: "a memória interna, que se corrompia e travava tudo com o erro 160-0103." }],
  ["PlayStation 4", { arquivo: "ps4", ano: 2013, versoes: [["ps4slim", "PlayStation 4 Slim", 2016], ["ps4pro", "PlayStation 4 Pro", 2016]], falha: "o botão de ejetar, que disparava sozinho e soltava o disco no meio do jogo." }],
  ["Xbox One", { arquivo: "xone", ano: 2013, versoes: [["xones", "Xbox One S", 2016], ["xonex", "Xbox One X", 2017]], falha: "os roletes do leitor, que gastam e deixam o disco preso lá dentro." }],
  ["Nintendo Switch", { arquivo: "switch", ano: 2017, versoes: [["switchlite", "Switch Lite", 2019], ["switcholed", "Switch OLED", 2021]], falha: "a alavanca do Joy-Con, que gasta e faz o personagem andar sozinho." }],
  ["Xbox Series X", { arquivo: "xsx", ano: 2020, versoes: [["xss", "Xbox Series S", 2020], ["xsx25", "Xbox Series X25", 2026]], falha: "a saída HDMI, que entorta com um puxão no cabo e deixa a TV sem sinal." }],
  ["PlayStation 5", { arquivo: "ps5", ano: 2020, versoes: [["ps5slim", "PlayStation 5 Slim", 2023], ["ps5pro", "PlayStation 5 Pro", 2024]], falha: "o metal líquido do chip, que seca ou sai do lugar e faz o console desligar." }],
  ["Nintendo Switch 2", { arquivo: "switch2", falha: "a película da tela, que muita gente arranca sem saber que faz parte do console." }],
  ["Master System", { arquivo: "master", ano: 1986, versoes: [["master2", "Master System 2", 1990], ["masterportatil", "Super Compact", 1994], ["mastergirl", "Master System Girl", 1994]], falha: "os contatos do cartucho, sujos: a TV mostrava a mensagem “software error” e nada de jogo." }],
  ["Sega Saturn", { arquivo: "saturn", ano: 1995, versoes: [["saturnjp", "Saturn japonês", 1994], ["saturn2", "Saturn 2", 1996], ["saturnbranco", "Saturn branco", 1996]], falha: "a lente do leitor, que cansava: o disco estava ali e o console dizia que não havia nenhum." }],
  ["Dreamcast", { arquivo: "dreamcast", ano: 1998, versoes: [["dreamcastpreto", "Dreamcast preto", 2000], ["divers", "Divers 2000", 2000]], falha: "os pinos da fonte, que oxidavam e faziam o console reiniciar sozinho no meio do jogo." }],
  ["Game Gear", { arquivo: "gamegear", ano: 1990, versoes: [["gamegearbranco", "Game Gear branco", 1991], ["gamegearazul", "Game Gear azul", 1994], ["gamegearmicro", "Game Gear Micro", 2020]], falha: "os capacitores, que vazavam e deixavam a tela quase apagada." }],
  ["Game Boy", { arquivo: "gameboy", ano: 1989, versoes: [["gameboypocket", "Game Boy Pocket", 1996], ["gameboylight", "Game Boy Light", 1998], ["gameboycolor", "Game Boy Color", 1998]], falha: "a tela, que perdia colunas inteiras de pontos quando a fita dela descolava." }],
  ["Game Boy Advance", { arquivo: "gba", ano: 2001, versoes: [["gbasp", "Game Boy Advance SP", 2003], ["gbamicro", "Game Boy Micro", 2005], ["gbamicrofamicom", "Micro vinho e dourado", 2005]], falha: "a chave de ligar, que oxidava por dentro: o console não ligava nem com pilhas novas." }],
  ["Nintendo DS", { arquivo: "ds", ano: 2004, versoes: [["dslite", "Nintendo DS Lite", 2006], ["dsi", "Nintendo DSi", 2008], ["dsixl", "Nintendo DSi XL", 2009]], falha: "a tela de toque, que parava de obedecer na beirada por causa da sujeira presa embaixo da moldura." }],
  ["Nintendo 3DS", { arquivo: "n3ds", ano: 2011, versoes: [["n3dsxl", "Nintendo 3DS XL", 2012], ["n2ds", "Nintendo 2DS", 2013], ["new3ds", "New Nintendo 3DS", 2014], ["new2dsxl", "New Nintendo 2DS XL", 2017]], falha: "o direcional redondo, que gastava e fazia o boneco andar sozinho." }],
  ["PSP", { arquivo: "psp", ano: 2004, versoes: [["psp2000", "PSP 2000", 2007], ["psp3000", "PSP 3000", 2008], ["pspgo", "PSP go", 2009], ["pspstreet", "PSP Street", 2011]], falha: "o botão quadrado dos primeiros, que ficava torto: a tela larga empurrou o contato dele para o lado." }],
  ["PS Vita", { arquivo: "vita", ano: 2011, versoes: [["vitaslim", "Vita Slim", 2013], ["pstv", "PS TV", 2013]], falha: "as manchas da tela OLED, que apareciam nas cenas escuras até em aparelho novo." }],
  ["Telejogo", { arquivo: "telejogo", ano: 1977, versoes: [["telejogo2", "Telejogo II", 1979], ["pongatari", "Pong da Atari", 1976], ["tvgame6", "Color TV-Game 6", 1977]], falha: "os potenciômetros gastos, que fazem a raquete tremer e pular sozinha na tela." }],
  ["Odyssey", { arquivo: "odyssey", ano: 1978, versoes: [["g7200", "Videopac G7200", 1983], ["g7400", "Videopac+ G7400", 1983]], falha: "a folha do teclado, que perde as trilhas e não deixa escolher o jogo." }],
]);
