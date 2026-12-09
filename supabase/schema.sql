-- Obálky – schéma databáze.
-- Spusť celé najednou v Supabase: SQL Editor → New query → vlož → Run.
-- Poslední blok (členové domácnosti) spusť až po přidání obou uživatelů, viz README.

-- ---------- Členové domácnosti ----------
create table public.clenove (
  user_id uuid primary key references auth.users on delete cascade,
  jmeno   text not null
);

-- Pravda jen pro přihlášeného člena domácnosti. Na tom stojí všechna oprávnění.
create function public.je_clen() returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.clenove where user_id = auth.uid()) $$;

-- ---------- Obálky ----------
create table public.obalky (
  id          uuid primary key default gen_random_uuid(),
  nazev       text not null check (length(nazev) between 1 and 40),
  ikona       text not null default 'kosik',
  barva       text,                                       -- klíč z BARVY v app.js
  poradi      int  not null default 0,
  pridel      int  not null default 0 check (pridel >= 0),  -- výchozí měsíční příděl v Kč
  pocatecni   int  not null default 0,                      -- počáteční stav v Kč
  od_mesice   date not null default date_trunc('month', now())::date,
  naplneno    timestamptz,                                  -- kdy byla obálka naplněna na příděl (pak pocatecni = stav v tu chvíli)
  archivovana boolean not null default false,
  vytvoreno   timestamptz not null default now()
);

-- Příděl konkrétního měsíce (mesic = první den měsíce). Chybějící měsíc = výchozí příděl obálky.
create table public.pridely (
  obalka_id uuid not null references public.obalky on delete cascade,
  mesic     date not null check (extract(day from mesic) = 1),
  castka    int  not null check (castka >= 0),
  primary key (obalka_id, mesic)
);

-- Zápisy: castka = o kolik se zůstatek obálky SNÍŽÍ.
--   utrata  … kladná částka
--   korekce … libovolná (záporná = zůstatek se zvýšil)
--   presun  … kladná, z obálky obalka_id do obálky cil_id
create table public.zapisy (
  id        uuid primary key default gen_random_uuid(),
  obalka_id uuid not null references public.obalky on delete cascade,
  cil_id    uuid references public.obalky on delete cascade,
  castka    int  not null,
  typ       text not null check (typ in ('utrata', 'korekce', 'presun')),
  autor     uuid default auth.uid() references auth.users on delete set null,
  cas       timestamptz not null default now(),
  check ((typ = 'presun') = (cil_id is not null)),
  check (typ = 'korekce' or castka > 0)
);
create index zapisy_cas on public.zapisy (cas);

-- Společné nastavení domácnosti (jeden řádek).
create table public.nastaveni (
  id             int primary key default 1 check (id = 1),
  zacatek_mesice int not null default 1 check (zacatek_mesice between 1 and 31) -- den výplaty
);
insert into public.nastaveni (id) values (1);

-- ---------- Oprávnění: vše jen pro členy domácnosti ----------
alter table public.clenove enable row level security;
alter table public.obalky  enable row level security;
alter table public.pridely enable row level security;
alter table public.zapisy  enable row level security;
alter table public.nastaveni enable row level security;

create policy cist   on public.clenove for select using (public.je_clen());
create policy jmeno  on public.clenove for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy vse    on public.obalky  for all using (public.je_clen()) with check (public.je_clen());
create policy vse    on public.pridely for all using (public.je_clen()) with check (public.je_clen());
create policy vse    on public.zapisy  for all using (public.je_clen()) with check (public.je_clen());
create policy vse    on public.nastaveni for all using (public.je_clen()) with check (public.je_clen());

-- Nové projekty Supabase nedávají přihlášeným přístup k tabulkám automaticky.
grant select, insert, update, delete on public.obalky, public.pridely, public.zapisy to authenticated;
grant select, update on public.clenove to authenticated;
grant select, insert, update on public.nastaveni to authenticated;

-- ---------- Měsíční příděly ----------
-- Appka volá při spuštění: doplní řádky přídělů za všechny měsíce až do p_mesic.
create function public.doplnit_pridely(p_mesic date) returns void
language sql security invoker set search_path = public
as $$
  insert into public.pridely (obalka_id, mesic, castka)
  select o.id, m::date, o.pridel
  from public.obalky o,
       generate_series(o.od_mesice, date_trunc('month', least(p_mesic, now() + interval '2 days')), interval '1 month') m
  where not o.archivovana
  on conflict do nothing;
$$;

-- Triviální dotaz pro automatickou úlohu na GitHubu, aby se projekt neuspal.
create function public.ping() returns text language sql as $$ select 'ok' $$;
grant execute on function public.ping() to anon;
grant execute on function public.je_clen(), public.doplnit_pridely(date) to authenticated;

-- ---------- Změny v reálném čase ----------
alter publication supabase_realtime add table public.obalky, public.pridely, public.zapisy, public.nastaveni;

-- ---------- Výchozí obálky (v appce jdou kdykoli změnit) ----------
insert into public.obalky (nazev, ikona, poradi, pridel) values
  ('Jídlo',     'kosik',     1, 12000),
  ('Domácnost', 'dum',       2,  3000),
  ('Děti',      'kocarek',   3,  2500),
  ('Psi',       'tlapka',    4,  1200),
  ('Mája',      'srdce',     5,     0),
  ('Drogerie',  'drogerie',  6,  1500),
  ('Auta',      'auto',      7,  4000),
  ('Zahrada',   'rostlina',  8,  1000),
  ('Kafíčka',   'kava',      9,     0),
  ('Dárky',     'darek',    10,  1000),
  ('Oblečení',  'tricko',   11,  2000),
  ('Koníčky',   'paleta',   12,  1500),
  ('Terka',     'osoba',    13,     0),
  ('Dominik',   'osoba',    14,     0);


-- ===================================================================
-- POSLEDNÍ KROK – spusť zvlášť, až budou v Authentication → Users oba účty:
--
-- insert into public.clenove (user_id, jmeno)
-- select id, split_part(email, '@', 1) from auth.users
-- on conflict do nothing;
-- ===================================================================
