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
  ('PlayStation 2', 2000, '#16307a');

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
  ('GTA: San Andreas', 2004, 'Um estado inteiro para explorar do seu jeito.', 'PlayStation 2')
) as v (nome, ano, descricao, console)
join public.consoles c on c.nome = v.console;
