// Imagem e cor de fundo de cada jogo. As imagens são geradas pelos arquivos da pasta "arte".
//
// Para um jogo novo, acrescente uma linha com o nome igual ao do banco.
// principal: jogo que representa o console na página inicial. Sem ele, vale o mais antigo.
// cena e curiosidade: animação da TV (cenas.js) e texto da página do jogo. São opcionais.
// Jogo fora desta lista usa a imagem cadastrada no banco ou, sem ela, um desenho de controle.
const CAPAS = new Map([
  ["River Raid", { imagem: "imagens/river-raid.webp", cor: "#aaeabd", cena: "rio",
    curiosidade: "Carol Shaw criou o jogo sozinha na Activision. O rio não estava desenhado no cartucho: uma conta matemática montava cada trecho na hora, e por isso tudo coube em 4 KB." }],
  ["Super Mario Bros.", { imagem: "imagens/super-mario-bros.webp", cor: "#82d3ff", cena: "blocos",
    curiosidade: "As nuvens e os arbustos são o mesmo desenho, só muda a cor. Foi um dos truques para o jogo inteiro caber em 40 KB." }],
  ["Super Mario World", { imagem: "imagens/super-mario-world.webp", cor: "#ffe28a", principal: true, cena: "ovo",
    curiosidade: "A ideia de o Mario montar em um dinossauro era antiga, mas o Nintendo de 8 bits não dava conta. O Yoshi só virou realidade no Super Nintendo." }],
  ["Sonic the Hedgehog", { imagem: "imagens/sonic.webp", cor: "#8eabfa", cena: "looping",
    curiosidade: "O programador Yuji Naka gostava de terminar a primeira fase de Super Mario Bros. o mais rápido possível. Daí veio a ideia de um jogo feito para correr." }],
  ["Top Gear", { imagem: "imagens/top-gear.webp", cor: "#ffc5a6" }],
  ["Final Fantasy VII", { imagem: "imagens/final-fantasy-vii.webp", cor: "#9ce9ef", cena: "reator",
    curiosidade: "O jogo ocupa três CDs. A série nasceu nos consoles da Nintendo e mudou de casa porque tanto vídeo não caberia em um cartucho." }],
  ["The Legend of Zelda: Ocarina of Time", { imagem: "imagens/zelda.webp", cor: "#ffec9a", cena: "campo",
    curiosidade: "A mira que trava no inimigo virou padrão nos jogos em 3D. A equipe teve a ideia vendo uma apresentação de ninjas em um parque de Quioto." }],
  ["GTA: San Andreas", { imagem: "imagens/gta-san-andreas.webp", cor: "#f4a1c2", cena: "praia",
    curiosidade: "É o jogo mais vendido do PlayStation 2. O mapa tem três cidades, com campo e deserto entre elas, e dá para cruzar tudo sem tela de carregamento." }],
]);
