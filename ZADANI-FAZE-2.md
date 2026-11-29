# Obálky – zadání fáze 2

## Cíl
Ze schváleného prototypu (`index.html`) udělat appku pro **iPhone**, kterou
používají dva lidé nad **společnými daty v reálném čase**. Zápis útraty zůstává
na 2 ťuknutí. Vzhled a ovládání hlavní obrazovky se nemění.

## Platforma
- **PWA:** v Safari otevřít adresu a zvolit „Sdílet → Přidat na plochu“. Spouští
  se na celou obrazovku bez lišty prohlížeče, má vlastní ikonu a název „Obálky“.
- Nativní appka z App Store se nedělá (vyžaduje Mac, Xcode a placený účet
  vývojáře). PWA na iOS 16.4+ to pro tento účel plně nahradí.
- **Offline zápis:** v obchodě často není signál. Zápis se musí uložit hned
  lokálně a odeslat, jakmile je připojení. Neodeslané zápisy appka nenápadně
  označí.

## Přihlášení a sdílení
- Jedna domácnost, dva uživatelé. Přihlásit se jde jen pozvaným účtům.
- Přihlášení vydrží dlouho, ideálně jednou provždy na daném telefonu.
- Každý zápis nese autora (v historii je vidět, kdo co zapsal).
- Změna od partnera se ukáže do pár sekund bez obnovení stránky.

## Peníze a obálky
- **Měsíční příděl** (dříve „limit“): na začátku každého měsíce se do obálky
  automaticky připíše.
- **Přelévání:** zůstatek obálky = počáteční stav + součet přídělů − součet
  útrat ± přesuny. Přebytek i mínus se přenášejí do dalšího měsíce.
- **Počáteční nastavení:** při startu se zadá počáteční stav každé obálky
  (typicky 0 nebo to, co už je „odložené“).
- **Přesun mezi obálkami:** „z obálky A přesunout X Kč do B“, uloží se jako
  jeden zápis typu přesun. Slouží i k vědomému pokrytí mínusu.
- **Mínus** je povolený (zobrazuje se červeně). Appka ho u uzavření měsíce
  připomene jako „půjčku od ostatních obálek“.
- **Čára a „z X Kč“** se počítají z částky dostupné na začátku měsíce
  (zůstatek k 1. dni + příděl). Barvy zůstávají: zelená nad 50 %, oranžová
  20–50 %, červená pod 20 % a v mínusu.

## Uzavření měsíce
- Proběhne automaticky prvního dne v měsíci (příděly se připíšou).
- Při prvním otevření nového měsíce appka ukáže krátký přehled: kde zbyly peníze,
  kde je mínus. Volitelně jde přebytek přesunout jinam (jiná obálka, „Rezerva“).
- **Kontrola proti účtu:** v přehledu jde zadat skutečný zůstatek účtu.
  Appka ukáže součet obálek a rozdíl.

## Úpravy (menu ⋯)
- Historie zápisů: celá i filtrovaná podle obálky, s opravou a smazáním (jako
  v prototypu).
- Opravit zůstatek (korekce) a Upravit příděly (pro tento měsíc nebo trvale).
- Nastavení obálek: název, ikona, příděl, pořadí. Pořadí se **nikdy nemění
  automaticky**, protože obálky se hledají podle místa.
- Přidat nebo archivovat obálku (historie se zachová).

## Mimo rozsah
- Napojení na banku.
- Pevné platby (hypotéka, školkovné, zálohy na energie, internet). Jdou trvalými
  příkazy mimo appku.
- Velké spořicí cíle (řeší se v bance).

## Nápady na později (fáze 3)
- Měsíční přehled „příjem − pevné platby − obálky = rezerva“ jako podklad
  k debatě o výdajích.
- Barva čáry podle tempa měsíce (kolik zbývá vůči tomu, kolik dní zbývá).

## Otevřené otázky
- Obálka **Energie:** pokud jde o zálohy trvalým příkazem, zrušit ji. Nechat ji
  jen pro ručně placené palivo, dřevo nebo doplatky.

## Nefunkční požadavky
- Spuštění a zobrazení zůstatků do 1 s (data z lokální mezipaměti, pak
  dosynchronizovat).
- Bez frameworku. Jeden HTML soubor + manifest + service worker + malý klient
  databáze.
- Data uložená v EU, přístup jen pro dva účty domácnosti.
- Světlý i tmavý režim, hlavní obrazovka bez scrollování.
