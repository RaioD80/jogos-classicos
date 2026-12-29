// Imagem e cor de fundo de cada jogo. As imagens são geradas pelos arquivos da pasta "arte".
//
// Para um jogo novo, acrescente uma linha com o nome igual ao do banco.
// Jogo fora desta lista usa a imagem cadastrada no banco ou, sem ela, um desenho de controle.
const CAPAS = new Map([
  ["River Raid", { imagem: "imagens/river-raid.webp", cor: "#aaeabd", pagina: "river-raid.html" }],
  ["Super Mario Bros.", { imagem: "imagens/super-mario-bros.webp", cor: "#82d3ff" }],
  ["Super Mario World", { imagem: "imagens/super-mario-world.webp", cor: "#ffe28a" }],
  ["Sonic the Hedgehog", { imagem: "imagens/sonic.webp", cor: "#8eabfa" }],
  ["Top Gear", { imagem: "imagens/top-gear.webp", cor: "#ffc5a6" }],
  ["Final Fantasy VII", { imagem: "imagens/final-fantasy-vii.webp", cor: "#9ce9ef" }],
  ["The Legend of Zelda: Ocarina of Time", { imagem: "imagens/zelda.webp", cor: "#ffec9a" }],
  ["GTA: San Andreas", { imagem: "imagens/gta-san-andreas.webp", cor: "#f4a1c2" }],
]);
