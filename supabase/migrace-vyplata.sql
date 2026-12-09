-- Obálky – úprava databáze pro den výplaty a naplnění obálky.
-- Spusť jednou: Supabase → SQL Editor → New query → vlož celý soubor → Run.
-- Jde spustit i opakovaně, nic se nezdvojí.

-- Kdy byla obálka naposledy naplněna na příděl. Od té chvíle platí obalky.pocatecni
-- jako stav obálky a starší zápisy se do zůstatku nepočítají.
alter table public.obalky add column if not exists naplneno timestamptz;

-- Společné nastavení domácnosti (jeden řádek).
create table if not exists public.nastaveni (
  id             int primary key default 1 check (id = 1),
  zacatek_mesice int not null default 1 check (zacatek_mesice between 1 and 31) -- den výplaty
);
insert into public.nastaveni (id) values (1) on conflict do nothing;

alter table public.nastaveni enable row level security;
drop policy if exists vse on public.nastaveni;
create policy vse on public.nastaveni for all using (public.je_clen()) with check (public.je_clen());
grant select, insert, update on public.nastaveni to authenticated;

do $$ begin
  alter publication supabase_realtime add table public.nastaveni;
exception when duplicate_object then null;
end $$;

-- Ať appka hned vidí nový sloupec a tabulku.
notify pgrst, 'reload schema';
