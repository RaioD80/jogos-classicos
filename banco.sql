-- Cole tudo no SQL Editor do Supabase e clique em Run. Rode uma vez só.

create table public.consoles (
  id bigint generated always as identity primary key,
  nome text not null unique,
  ano integer not null,
  cor text not null default '#50556f'
);

create table public.jogos (
  id bigint generated always as identity primary key,
  nome text not null,
  ano integer not null,
  descricao text not null default '',
  imagem_url text,
  console_id bigint not null references public.consoles (id)
);

create index jogos_console_id_idx on public.jogos (console_id);

-- Segurança: visitante só lê. Você edita pelo painel do Supabase.
alter table public.consoles enable row level security;
alter table public.jogos enable row level security;

revoke all on public.consoles, public.jogos from anon, authenticated;
grant select on public.consoles, public.jogos to anon, authenticated;

create policy "Leitura publica" on public.consoles for select using (true);
create policy "Leitura publica" on public.jogos for select using (true);

-- Liga o tempo real nas duas tabelas.
alter publication supabase_realtime add table public.consoles, public.jogos;

insert into public.consoles (nome, ano, cor) values
  ('Atari 2600', 1977, '#8a4b20'),
  ('Nintendo (NES)', 1983, '#b3202c'),
  ('Mega Drive', 1988, '#1f4fa3'),
  ('Super Nintendo', 1990, '#5b3f99'),
  ('PlayStation', 1994, '#4a5160'),
  ('Nintendo 64', 1996, '#1c6e3d'),
  ('PlayStation 2', 2000, '#16307a'),
  ('Xbox', 2001, '#2f7d2a'),
  ('GameCube', 2001, '#5a4bb0'),
  ('Xbox 360', 2005, '#4f8a22'),
  ('Wii', 2006, '#2a8fb4'),
  ('PlayStation 3', 2006, '#2a2f3c'),
  ('Wii U', 2012, '#0f7fa8'),
  ('PlayStation 4', 2013, '#1f4fa8'),
  ('Xbox One', 2013, '#1b6b2c'),
  ('Nintendo Switch', 2017, '#c92c1c'),
  ('Xbox Series X', 2020, '#1d5a2a'),
  ('PlayStation 5', 2020, '#2b5fc9'),
  ('Nintendo Switch 2', 2025, '#b8202a'),
  ('Master System', 1985, '#9c2230'),
  ('Sega Saturn', 1994, '#3a3f8f'),
  ('Dreamcast', 1998, '#bf5713'),
  ('Game Gear', 1990, '#2b3a55'),
  ('Game Boy', 1989, '#5d6b2f'),
  ('Game Boy Advance', 2001, '#5a3fae'),
  ('Nintendo DS', 2004, '#3d8fb8'),
  ('Nintendo 3DS', 2011, '#1f8a8f'),
  ('PSP', 2004, '#34507a'),
  ('PS Vita', 2011, '#2456c8'),
  ('Telejogo', 1977, '#a83f12'),
  ('Odyssey', 1978, '#1a6673'),
  ('Intellivision', 1980, '#7d5f1f'),
  ('ColecoVision', 1982, '#8f2f5a'),
  ('Magnavox Odyssey', 1972, '#1f6166'),
  ('Channel F', 1976, '#54349a'),
  ('Vectrex', 1982, '#22407a'),
  ('Atari 5200', 1982, '#6b2f7a'),
  ('Atari 7800', 1986, '#8a5a00'),
  ('Atari Lynx', 1989, '#b83a66'),
  ('Atari Jaguar', 1993, '#91298a'),
  ('SG-1000', 1983, '#2d62b8'),
  ('PC Engine', 1987, '#6a3f1c'),
  ('Neo Geo', 1990, '#7a1f3d'),
  ('Neo Geo Pocket Color', 1999, '#3b4a94'),
  ('CD-i', 1991, '#2c7a5a'),
  ('3DO', 1993, '#1b4f78');

insert into public.jogos (nome, ano, descricao, console_id)
select v.nome, v.ano, v.descricao, c.id
from (values
  ('River Raid', 1982, 'Um avião, um rio e o combustível sempre acabando.', 'Atari 2600'),
  ('Super Mario Bros.', 1985, 'Virou a referência de jogo de plataforma.', 'Nintendo (NES)'),
  ('Super Mario World', 1990, 'Apresentou o Yoshi e um mapa cheio de saídas secretas.', 'Super Nintendo'),
  ('Sonic the Hedgehog', 1991, 'Velocidade pura e o novo mascote da Sega.', 'Mega Drive'),
  ('Top Gear', 1992, 'Corrida em tela dividida com trilha sonora inesquecível.', 'Super Nintendo'),
  ('Final Fantasy VII', 1997, 'Levou o RPG japonês para o mundo inteiro.', 'PlayStation'),
  ('The Legend of Zelda: Ocarina of Time', 1998, 'Mostrou como fazer aventura em 3D.', 'Nintendo 64'),
  ('GTA: San Andreas', 2004, 'Um estado inteiro para explorar do seu jeito.', 'PlayStation 2'),
  ('Halo: Combat Evolved', 2001, 'Provou que jogo de tiro também funciona bem no controle.', 'Xbox'),
  ('Resident Evil 4', 2005, 'Colocou a câmera no ombro do herói e mudou os jogos de ação.', 'GameCube'),
  ('Gears of War', 2006, 'Ensinou todo mundo a se proteger atrás do muro antes de atirar.', 'Xbox 360'),
  ('Wii Sports', 2006, 'Fez a família inteira jogar tênis e boliche na sala.', 'Wii'),
  ('The Last of Us', 2013, 'A viagem de Joel e Ellie por cidades tomadas pela natureza.', 'PlayStation 3'),
  ('Splatoon', 2015, 'Em vez de acertar o rival, o que vale é pintar o chão.', 'Wii U'),
  ('God of War', 2018, 'Kratos troca a Grécia pela neve e leva o filho na viagem.', 'PlayStation 4'),
  ('Sea of Thieves', 2018, 'Um navio, os amigos e um mar cheio de tesouros.', 'Xbox One'),
  ('Animal Crossing: New Horizons', 2020, 'Uma ilha só sua, no ritmo que você quiser.', 'Nintendo Switch'),
  ('Forza Horizon 5', 2021, 'O México inteiro para acelerar, do deserto ao vulcão.', 'Xbox Series X'),
  ('Elden Ring', 2022, 'Um mundo enorme, perigoso e cheio de segredos.', 'PlayStation 5'),
  ('Mario Kart World', 2025, 'Corridas com 24 pilotos em um mundo todo ligado por estradas.', 'Nintendo Switch 2'),
  ('Alex Kidd in Miracle World', 1986, 'Pedra, papel e tesoura para vencer os chefes.', 'Master System'),
  ('NiGHTS into Dreams', 1996, 'Voar pelos sonhos, de argola em argola.', 'Sega Saturn'),
  ('Crazy Taxi', 2000, 'Levar o passageiro a tempo, pela rua ou por cima dela.', 'Dreamcast'),
  ('Columns', 1990, 'Três pedras da mesma cor em linha, e elas somem.', 'Game Gear'),
  ('Tetris', 1989, 'As peças caem, as linhas somem e ninguém larga.', 'Game Boy'),
  ('Castlevania: Aria of Sorrow', 2003, 'Um castelo dentro de um eclipse e almas para colecionar.', 'Game Boy Advance'),
  ('Nintendogs', 2005, 'Um filhote que atende pelo nome e pede carinho na tela.', 'Nintendo DS'),
  ('Luigi''s Mansion 2', 2013, 'Uma lanterna, um aspirador e muitos fantasmas para prender.', 'Nintendo 3DS'),
  ('Patapon', 2007, 'Um exército de um olho só que marcha no ritmo do tambor.', 'PSP'),
  ('Persona 4 Golden', 2012, 'Uma TV que acende sozinha à meia-noite e um mistério para resolver com os amigos.', 'PS Vita'),
  ('Pong', 1972, 'Duas raquetes, uma bolinha e a família inteira na frente da TV.', 'Telejogo'),
  ('Come-Come', 1981, 'Os pontinhos fogem, e o último corre tanto quanto você.', 'Odyssey'),
  ('Astrosmash', 1981, 'Pedras caem do céu sem parar, e só o seu canhão pode acertar todas.', 'Intellivision'),
  ('Donkey Kong', 1982, 'Suba a obra pulando barris e chegue ao topo, onde está o gorila.', 'ColecoVision'),
  ('Tennis', 1972, 'Rebata o quadrado de luz em uma quadra de plástico grudada na TV.', 'Magnavox Odyssey'),
  ('Pinball Challenge', 1978, 'Rebata a bola e derrube a parede de tijolos coloridos.', 'Channel F'),
  ('Mine Storm', 1982, 'Sua nave está cercada de minas em forma de estrela, tudo desenhado com linhas de luz.', 'Vectrex'),
  ('Centipede', 1982, 'Uma centopeia desce pelo jardim de cogumelos, e cada tiro parte ela em duas.', 'Atari 5200'),
  ('Food Fight', 1986, 'Atravesse o refeitório e pegue o sorvete antes que ele derreta. Quatro cozinheiros querem pegar você, e a defesa é jogar comida neles: torta, tomate, melancia.', 'Atari 7800'),
  ('California Games', 1989, 'Quatro provas de praia, uma atrás da outra: skate no half-pipe, surfe, bolinha no pé e bicicleta. Vinha na caixa do Lynx.', 'Atari Lynx'),
  ('Tempest 2000', 1994, 'Uma garra corre pela beirada de uma teia de luz e atira nos inimigos que sobem do fundo.', 'Atari Jaguar'),
  ('Girl''s Garden', 1985, 'Colha dez flores abertas, fuja dos ursos e entregue o buquê na casinha. O pote de mel distrai o urso por um instante.', 'SG-1000'),
  ('Bonk''s Adventure', 1989, 'Um menino das cavernas de cabeça enorme derruba dinossauros a cabeçadas para salvar a princesa Za do rei Drool.', 'PC Engine'),
  ('The King of Fighters ''98', 1998, 'Lutas de três contra três: quem perde sai, e o próximo do time entra para continuar a briga.', 'Neo Geo'),
  ('Metal Slug: 1st Mission', 1999, 'Um recruta pula de paraquedas na selva, atravessa tiroteios, liberta prisioneiros e dirige um tanque que também sabe pular.', 'Neo Geo Pocket Color'),
  ('Hotel Mario', 1994, 'A princesa sumiu, e os hotéis estão cheios de monstros. A missão é correr pelos andares, pegar elevadores e bater todas as portas antes que alguém as abra de novo.', 'CD-i'),
  ('The Need for Speed', 1994, 'Carros de verdade, estrada aberta, trânsito no sentido contrário e a polícia atrás. Três multas, e a corrida acaba na cadeia.', '3DO')
) as v (nome, ano, descricao, console)
join public.consoles c on c.nome = v.console;
