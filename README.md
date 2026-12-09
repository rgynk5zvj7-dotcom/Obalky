# Obálky

Obálkový rozpočet pro dva. Webová appka pro iPhone (instaluje se na plochu ze Safari),
data jsou sdílená přes Supabase. Zadání je v [ZADANI-FAZE-2.md](ZADANI-FAZE-2.md).

## Co kde je

| Soubor | Co dělá |
|---|---|
| `index.html` | Vzhled appky (HTML a styly) |
| `app.js` | Logika: zápisy, výpočty, synchronizace, přihlášení. Nahoře je nastavení. |
| `sw.js` | Offline mezipaměť. **Při každé změně souborů zvyš `VERZE`.** |
| `manifest.webmanifest`, `ikony/` | Instalace na plochu |
| `vendor/` | Knihovna Supabase (vložená, aby appka nezávisela na cizím CDN) |
| `supabase/schema.sql` | Databáze: tabulky, oprávnění, výchozí obálky |
| `.github/workflows/udrzet-supabase.yml` | Každé 3 dny pošťouchne databázi, aby se neuspala |

## Jednorázové nastavení

Hotovo z Claude Code: databázové schéma (`supabase/schema.sql`), vypnutá volná
registrace, adresa appky v nastavení přihlašování.

Zbývá ručně:

0. **Úprava pro den výplaty a naplnění** (jednou, pokud databáze vznikla dřív): v *SQL Editor*
   spustit celý soubor `supabase/migrace-vyplata.sql`. Dokud neproběhne, appka to v Nastavení obálek hlásí.

1. **Účty.** V Supabase *Authentication → Users → Add user → Create new user*:
   e-mail, heslo, zaškrtnout **Auto Confirm User**. Pro každého zvlášť.
2. **Členové domácnosti.** V *SQL Editor* spustit:
   ```sql
   insert into public.clenove (user_id, jmeno)
   select id, split_part(email, '@', 1) from auth.users
   on conflict do nothing;
   ```
   Jméno, které se ukazuje v historii, jde změnit v *Table Editor → clenove*.
3. **GitHub Pages.** *Settings → Pages*, Source **Deploy from a branch**, branch
   **main**, složka **/ (root)** → Save. Appka pak běží na
   `https://rgynk5zvj7-dotcom.github.io/Obalky/`.
4. **Pojistka proti uspání.** *Actions → Udržet Supabase vzhůru → Run workflow*,
   jednou ručně pro kontrolu.
5. **iPhone.** Adresu appky otevřít v **Safari** → *Sdílet* → *Přidat na plochu*.
   Spustit z plochy a přihlásit se e-mailem a heslem. Klíčenka heslo uloží.

Přihlašuje se heslem, ne kódem z e-mailu: bezplatná Supabase nedovolí upravit
e-mail tak, aby obsahoval kód. Heslo jde změnit v menu appky. Zapomenuté heslo
se nastaví znovu v Supabase (*Authentication → Users → … → Reset password*).

## Jak to počítá
- **Měsíc** (období) začíná dnem výplaty, nastavuje se nahoře v *Nastavení obálek* (výchozí 1.).
  Když měsíc ten den nemá, začíná jeho posledním dnem. Příděl se připíše v den výplaty.
- **Zůstatek obálky** = počáteční stav + příděly všech období − útraty ± přesuny a korekce.
  Přebytek i mínus se přelévají do dalšího období.
- **Naplnění:** změna přídělu v *Nastavení obálek* obálku hned naplní na nový příděl
  (stejně tlačítko *Naplnit všechny obálky na příděl*). Od té chvíle se starší zápisy do zůstatku
  nepočítají (v historii zůstanou s poznámkou) a další příděl přijde v příští den výplaty.
- **„z X Kč“ a čára** = kolik bylo k dispozici na začátku tohoto měsíce (zůstatek + nový příděl)
  plus co během měsíce do obálky přibylo (přesun, korekce). Čára tak nikdy nepřeleze 100 %.
- **Kde se co mění:** měsíční příděl jen v *Nastavení obálek* (platí od tohoto měsíce dál);
  jednorázové peníze navíc *Přesunem* z jiné obálky nebo přes *Opravit zůstatek*.
- **Barva čáry:** zelená nad 50 %, oranžová 20–50 %, červená pod 20 % a v mínusu
  (`ZELENA_OD`, `CERVENA_POD` v `app.js`).
- Zápisy se ukládají nejdřív do telefonu a odešlou se, jakmile je připojení.
  Neodeslané ukazuje nápis „neodesláno“ vpravo nahoře.

## Bezpečnost
Klíč v `app.js` je veřejný (publishable) a do appky patří. Data chrání pravidla
v databázi: číst a zapisovat smí jen účty v tabulce `clenove`. Tajný klíč
(`service_role` / `secret`) do repozitáře nikdy nepatří.
