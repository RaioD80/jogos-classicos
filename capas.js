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
  ["Xbox", { foto: "imagens/dentro-xbox.webp", falha: "o capacitor do relógio, que vazava e corroía a placa." }],
  ["GameCube", { foto: "imagens/dentro-gc.webp", falha: "a lente do leitor, que cansava e parava de ler os minidiscos." }],
  ["Xbox 360", { foto: "imagens/dentro-x360.webp", falha: "a solda do chip de vídeo, que rachava com o calor e acendia as três luzes vermelhas." }],
  ["Wii", { foto: "imagens/dentro-wii.webp", falha: "o chip de vídeo, que cansava com o calor e enchia a imagem de pontinhos." }],
  ["PlayStation 3", { foto: "imagens/dentro-ps3.webp", falha: "os capacitores do chip de vídeo, que gastavam e acendiam a luz amarela." }],
  ["Wii U", { foto: "imagens/dentro-wiiu.webp", falha: "a memória interna, que se corrompia e travava tudo com o erro 160-0103." }],
  ["PlayStation 4", { foto: "imagens/dentro-ps4.webp", falha: "o botão de ejetar, que disparava sozinho e soltava o disco no meio do jogo." }],
  ["Xbox One", { foto: "imagens/dentro-xone.webp", falha: "os roletes do leitor, que gastam e deixam o disco preso lá dentro." }],
  ["Nintendo Switch", { foto: "imagens/dentro-switch.webp", falha: "a alavanca do Joy-Con, que gasta e faz o personagem andar sozinho." }],
  ["Xbox Series X", { foto: "imagens/dentro-xsx.webp", falha: "a saída HDMI, que entorta com um puxão no cabo e deixa a TV sem sinal." }],
  ["PlayStation 5", { foto: "imagens/dentro-ps5.webp", falha: "o metal líquido do chip, que seca ou sai do lugar e faz o console desligar." }],
  ["Nintendo Switch 2", { foto: "imagens/dentro-switch2.webp", falha: "a película da tela, que muita gente arranca sem saber que faz parte do console." }],
]);
