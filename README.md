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

### 1. Databáze (Supabase)
1. **SQL Editor → New query**, vlož celý `supabase/schema.sql` a dej **Run**.
2. **Authentication → Sign In / Providers → Email:**
   - vypni **Allow new users to sign up** (nikdo cizí se nezaregistruje),
   - nech zapnuté **Email** a **Confirm email**.
3. **Authentication → Emails → Templates → Magic Link:** do textu e-mailu přidej
   kód, například:
   ```html
   <h2>Přihlášení do Obálek</h2>
   <p>Tvůj kód: <strong>{{ .Token }}</strong></p>
   ```
   (Na iPhonu se odkaz z e-mailu otevře v Safari, ne v appce na ploše. Proto se
   přihlašuje opsáním kódu.)
4. **Authentication → URL Configuration → Site URL:**
   `https://rgynk5zvj7-dotcom.github.io/Obalky/`
5. **Authentication → Users → Add user → Create new user:** přidej oba e-maily,
   zaškrtni **Auto Confirm User**, heslo nech prázdné.
6. Znovu **SQL Editor** a spusť poslední blok ze `schema.sql` (bez `--` na
   začátku řádků):
   ```sql
   insert into public.clenove (user_id, jmeno)
   select id, split_part(email, '@', 1) from auth.users
   on conflict do nothing;
   ```
   Jméno, které se ukazuje v historii, jde změnit v **Table Editor → clenove**.

### 2. Appka (GitHub Pages)
**Settings → Pages → Build and deployment:** Source **Deploy from a branch**, branch
**main**, složka **/ (root)** → Save. Za minutu běží na
`https://rgynk5zvj7-dotcom.github.io/Obalky/`.

### 3. Pojistka proti uspání
**Actions → Udržet Supabase vzhůru → Run workflow**, jednou ručně pro kontrolu.
Pak běží sama každé 3 dny.

### 4. iPhone
Otevři adresu appky v **Safari** → tlačítko **Sdílet** → **Přidat na plochu**.
Spusť z plochy, zadej e-mail, opiš kód z e-mailu. Přihlášení vydrží.

## Jak to počítá
- **Zůstatek obálky** = počáteční stav + příděly všech měsíců − útraty ± přesuny a korekce.
  Přebytek i mínus se přelévají do dalšího měsíce.
- **„z X Kč“ a čára** = kolik bylo k dispozici na začátku tohoto měsíce (zůstatek + nový příděl).
- **Barva čáry:** zelená nad 50 %, oranžová 20–50 %, červená pod 20 % a v mínusu
  (`ZELENA_OD`, `CERVENA_POD` v `app.js`).
- Zápisy se ukládají nejdřív do telefonu a odešlou se, jakmile je připojení.
  Neodeslané ukazuje nápis „neodesláno“ vpravo nahoře.

## Bezpečnost
Klíč v `app.js` je veřejný (publishable) a do appky patří. Data chrání pravidla
v databázi: číst a zapisovat smí jen účty v tabulce `clenove`. Tajný klíč
(`service_role` / `secret`) do repozitáře nikdy nepatří.
