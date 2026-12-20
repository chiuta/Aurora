# Aurora

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 1.4.3 · **Poslední aktualizace:** 22. 11. 2026

**Stav:** stabilní; odkaz „viz také“ na generátory frekvencí · **Offline:** úplně (bez síťových požadavků)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar, Català, हिन्दी, العربية**

Zvuk a meditace čaker — tóny, binaurální rytmy, dechový průvodce a cesta čakrami v jediném souboru HTML.

**Živá aplikace:** https://chiuta.github.io/Aurora/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Aurora je kontemplativní nástroj pro zvuk a meditaci: vyberete čakru a aplikace v prohlížeči vygeneruje tón (Web Audio API) s příslušnou frekvencí, animovanou mandalu, volitelně binaurální rytmy, gong, intervalový zvonek a dechového průvodce. Aplikace v rozhraní uvádí, že slouží k relaxaci a kontemplaci a že frekvence a čakry pocházejí z duchovních tradic, nikoli z medicíny.

## Funkce

- Výběr čakry s informacemi o frekvenci, živlu, mantře, okvětních lístcích, solfeggiu, „smyslu“ a tónu.
- Generování tónu, ovládání hlasitosti, dozvuk, samostatné hlasitosti pro pokyny, tón a gong; gong na požádání.
- Binaurální rytmy (doporučena sluchátka) s předvolbami Delta 2 Hz, Theta 6 Hz, Alfa 10 Hz a dalšími.
- Relace s nastavitelnou délkou; „Cesta čakrami“ (automatická cesta čakrami), možnosti: automatické vyvažování, včetně transpersonálních čaker (9 čaker místo 7), sestupné pořadí (od korunní po kořenovou), intervalový zvonek.
- Dechový průvodce s volitelnými vzory a pokyny při změnách fáze.
- Afirmace zobrazené pod mandalou (volitelné), jednoduchý režim (skryje pokročilé ovládací prvky), zen/celoobrazovkový režim, obrazovka, která zůstane rozsvícená (Wake Lock, kde je podporován).
- Historie posledních relací, předvolby, motiv.
- Okno „Gateway praktiky“, okno klávesových zkratek a výukový program dýchání.
- Export / import / reset nastavení (soubor JSON).
- Titulek karty zobrazuje „▶ čakra · frekvence“, když tón hraje, a metadata Media Session (název, přehrát/pozastavit) se nastavují lokálně pro systémové ovládání, kde je prohlížeč zobrazuje.
- Tisk: tisková šablona stylů ponechává pouze název, afirmaci a list vybrané čakry, plus poznámky o právech a upozornění, bez tlačítek.
- Rozhraní v 11 jazycích: angličtina, rumunština, španělština, francouzština, italština, portugalština, němčina, maďarština, katalánština, hindština, arabština.

## Novinky (1.1.0)

- **Aktuální tón jako soubor WAV** (panel „Tón“, sekce „Zvukový soubor“, v jednoduchém režimu skrytá): zvolíte délku (1, 2, 3 nebo 5 minut) a aplikace pomocí `OfflineAudioContext` vygeneruje stejný tón, jaký se přehrává (stejné oscilátory, filtr a LFO), plus binaurální rytmy, pokud jsou aktivní, s aktuálním dozvukem. Výsledek: stereofonní WAV, 16 bitů, 32 kHz, normalizovaný na −1 dBFS, s náběhem 1,5 s a doznívkou ~2,5 s; pojmenovaný například `aurora-heart-639hz-binaural6.wav`. **Neobsahuje** gong, intervalový zvonek ani dechové pokyny. 5 minut zabere ~38 MB a generuje se v paměti (na starých telefonech může selhat: aplikace pak oznámí, že prohlížeč soubor nedokázal vygenerovat). Dozvuk používá náhodnou impulzní odezvu, takže dva soubory vygenerované po sobě nejsou bit po bitu totožné.
- **QR kód scény** (panel „Relace“, „QR kód této scény“): kód obsahuje veřejnou adresu (`https://chiuta.github.io/Aurora/` nebo adresu aktuální stránky, pokud je poskytována přes HTTPS) a hash `#<chakra>&beat=<2|6|10>&breath=<pattern>`. Při otevření se použije čakra, binaurální rytmy (pokud je odkaz požaduje) a dechový vzor; neznámé hodnoty se ignorují. Odkaz lze také zkopírovat. „Vlastní“ vzor se do odkazu nezahrnuje (nelze jej vyjádřit). Generuje se lokálně; zobrazí se pouze s modulem QR.
- **Transparentnost** a **záloha `.fff.json`** (stiskněte verzi v okně „O aplikaci“): standardní okno „bez hranic“ se sítí (0 externích požadavků), klíči `aurora.*`, oprávněními a SHA-256; šifrovatelná záloha zahrnuje všechna nastavení.

Nové texty jsou v 11 jazycích aplikace (EN, RO, ES, FR, IT, PT, DE, HU, CA, HI, AR); překlady jiné než EN/RO jsou strojové a **nebyly zkontrolovány rodilými mluvčími**.

## Sada „fff-kit“

Moduly vložené do `index.html`: `core`, `label`, `bundle`, `qr`. Okno „Transparentnost“ sady má 8 jazyků (RO, EN, FR, IT, ES, PT, HU, DE); když je aplikace v CA, HI nebo AR, zobrazí se anglicky. Bez sady aplikace funguje stejně, ale bez tlačítka QR.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, síť zablokována): soubor WAV se stáhne a v testu se spektrálně analyzuje (hlavička, délka, úroveň, vrchol na frekvenci čakry, L=220 Hz a R=220+beat Hz pro binaurální rytmy), scéna se zakóduje do QR kódu, dekóduje zpět a znovu otevře na čisté stránce, 9 jazyků (včetně arabštiny psané zprava doleva), axe-core 0 porušení ve 3 motivech a v modálním okně, 360 px, bez sady.

## Uživatelská příručka

1. Otevřete stránku a přečtěte si úvodní poznámku; stiskněte „Got it“ (nebo ekvivalent ve zvoleném jazyce). Při prvním spuštění se zobrazí uvítací průvodce („Welcome“ / „Begin“).
2. Jazyk zvolíte tlačítkem jazyka v záhlaví nebo stisknutím `L` pro přepnutí na další.
3. Vyberte čakru (šipky nahoru/dolů mění čakru).
4. Mezerníkem tón spustíte/zastavíte; `G` udeří do gongu.
5. Hlasitost upravíte pomocí `+` / `-` nebo ovládacími prvky „Volume“, „Reverb“, „Tone volume“, „Gong volume“.
6. Pro binaurální rytmy otevřete sekci „Binaural beats“, zvolte „Beat“ a použijte sluchátka.
7. Pro dýchání zvolte vzor v sekci „Breathing“; `B` přepne na další vzor; `?` otevře dechového průvodce.
8. V sekci „Session“ nastavte „Duration“ a případně „Chakra journey“.
9. Escape zavře okna a ukončí zen režim.
10. Ukládání dat: „Export settings“ stáhne `aurora-settings.json`; „Import settings“ jej znovu načte; „Reset to defaults“ vrátí výchozí hodnoty.

## Upozornění

Kontemplativní/relaxační obsah, nikoli lékařský. Čakry, přiřazené frekvence a „léčivé zvuky“ pocházejí z duchovních tradic a nemají vědecké ověření; neexistují pevné důkazy, že určité frekvence léčí onemocnění nebo že binaurální rytmy spolehlivě mění stav mozku. Nenahrazuje lékařskou radu. Aplikace toto upozornění zobrazuje při prvním spuštění, v „O aplikaci“ a v patičce stránky.

## Soukromí a síť

- **Lokální úložiště:** `localStorage`, všechny klíče s předponou `aurora.` (jazyk, motiv, hlasitosti, předvolby relace, předvolby, historie, příznaky, že poznámky byly zobrazeny). Pokud je úložiště blokováno, aplikace zobrazí upozornění.
- **Síť:** v kódu aplikace není žádné `fetch`, CDN, skripty ani externí zdroje načítané automaticky; nenašel jsem žádnou analytiku. Zvuk se syntetizuje lokálně.
- Aplikace obsahuje textový odkaz na Centrum AmaneSer (amaneser.ro) v poznámce „O aplikaci“, aniž by odtud načítala zdroje.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. K práci nepotřebuje internet. Není potřeba žádný server.

## Viz také: generátory frekvencí (27. 10. 2026)

V Nastavení je pod tlačítkem CalmWaves krátký řádek „Viz také“ (8 jazyků; ca/hi/ar zobrazují anglický text) s odkazy na [Frequency Laboratory](https://chiuta.github.io/FrequencyLaboratory/) a [generator-frecvente](https://chiuta.github.io/generator-frecvente/): ty generují libovolnou frekvenci, zatímco Aurora nabízí tóny čaker, binaurální rytmy a dechového průvodce. Pouze odkazy; žádné síťové požadavky. Aplikace **nebyly sloučeny** a nebyl přidán žádný modul.

## Licence

MIT pro kód a strukturu aplikace — viz soubor `LICENSE`. Případné knihovny třetích stran zahrnuté v souboru si ponechávají své vlastní licence.

Prohlášení se objevuje také v záhlaví `index.html` a v patičce aplikace (RO + EN).

## Práva a uvedení původu

- **Podíl autora:** kód, texty a design aplikace (Alexio — Alexandru-Ionuț Chiuță). Jakákoli později vyhlášená licence se bude vztahovat pouze na tuto část.
- **Třetí strany / inspirace:** aplikace je inspirována praxí zvuků pro relaxaci (např. Centrum AmaneSer, amaneser.ro — nejsou odtud načítány žádné zdroje) a zmiňuje praktiku „Gateway“ (Monroe Institute). Jde o nezávislý projekt; neimplikuje žádnou spřízněnost ani podporu z jejich strany a nepředstavuje oficiální stanovisko žádné organizace.
- Práva k materiálům a jménům třetích stran náleží jejich vlastníkům.
- **Oprava / stažení:** pokud jste držitelem práv nebo zmíněnou osobou a přejete si opravu nebo stažení, napište na alexio@trom.tf; odpovídáme do 7 dnů.

*Práva a uvedení původu:* kód, texty a design jsou dílem autora; jakákoli později vyhlášená licence se vztahuje pouze na tuto část. Inspirace/zmínky (Centrul AmaneSer, Monroe Institute „Gateway“) neimplikují spřízněnost ani podporu; práva k materiálům a jménům třetích stran náleží jejich vlastníkům. Držitelé práv nebo zmíněné osoby: pište na alexio@trom.tf kvůli opravě či odstranění; odpovídáme do 7 dnů.

## Audit

Audit: 10. 10. 2026 — ověřeno pomocí Playwright a axe-core; CSP `default-src 'none'` potvrzeno; žádné `fetch`/CDN. Kolo 3 (11. 10. 2026): prohlášení o nevyhlášené licenci + „Práva a uvedení původu“ v aplikaci a README. Opraveno: horizontální přetékání na mobilu, přístupné názvy tlačítek čaker; přidáno trvalé upozornění v patičce. Kolo 2 (11. 10. 2026): přeformulován meta popis (bez „léčení“: nástroj pro relaxaci, nikoli léčbu); `<html lang>` se již aktualizuje při změně jazyka.

## Historie / Seznam změn

- 1.3.7 — 23. 10. 2026: parita i18n: doplněn chybějící popisek `chakraNav` pro katalánštinu, hindštinu a arabštinu; klíč `cwBtn` (doplňovaný za běhu pro všechny jazyky) je zdokumentován jako výjimka v `fff.config.json`
- 1.3.5 — 22. 10. 2026: fff-kit 1.1.4: dotykové cíle a minimální velikost textu; opraveny dotykové cíle/text
- 1.3.4 — 22. 10. 2026: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu
- 1.3.3 — 22. 10. 2026: Popisky čaker, nápovědy panelů a popisky metadat používají text nejméně 12 px; dotykové cíle nejméně 24 px (zaškrtávací políčka, odkazy v patičce).

- 1.3.2 — 22. 10. 2026: **oprava**: přístupný název výběru čakry nyní odpovídá jazyku rozhraní.
### 1.3.1 — 22. 10. 2026
- Němčina a maďarština mají nyní přeložené názvy čaker, živlů, afirmací, popisů a smyslů (dosud se zobrazovala angličtina).

### 19. října 2026 (v1.2.0)
- Tlačítko „Ambientní verze v CalmWaves“ (nová karta): předá účel (spánek/relaxace/soustředění podle binaurálního rytmu, „meditace“ bez binaurálního), délku a frekvenci čakry do adresy CalmWaves (`?v=…&from=aurora`). Pouze odkaz, žádné síťové požadavky.

### 14. října 2026 (v1.1.0)
- Nové: aktuální tón jako WAV, QR kód scény (čakra + binaurální rytmy + dýchání) a rozšířený hash `#chakra&beat=…&breath=…`, okno „Transparentnost“ (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hash skriptu přepočítán.

### 1.0.0 — 12. 10. 2026
- Verze a datum poslední aktualizace se zobrazují v aplikaci (okno „O aplikaci“, v 11 jazycích).

### 11. října 2026 (kolo 7)
- Vylepšeno: při prvním otevření (bez uloženého motivu) aplikace respektuje systémové předvolby: „světlý“ motiv, pokud systém žádá světlé schéma, „kontrastní“, pokud žádá zvýšený kontrast (`prefers-color-scheme` / `prefers-contrast`); ruční volba má přednost a zachovává se. Ověřeno: 0 porušení axe-core ve světlém a kontrastním motivu.
- Ověřeno, nejde o vadu: tlačítko „Begin“ je skryto, když tón hraje (zamýšlené chování; Přehrát/Pozastavit zůstává viditelné) a po pozastavení se znovu objeví.

### 11. října 2026 (kolo 6)
- Zabezpečení: CSP `script-src` na hash SHA-256 jediného skriptu, bez `'unsafe-inline'` pro skripty (inline styly zůstávají povoleny).
- Přidáno: titulek karty a Media Session odrážejí čakru a stav přehrávání; tisková šablona stylů.

### 11. října 2026
- Opraveno: obsah je nyní zasazen do landmarků (`<main>`, `<footer>`), takže pravidlo axe-core „region“ projde; 0 porušení při 1280 a 360 px.
- Poznámka (beze změny): asociace čakra–frekvence/živel/„smysl“ pocházejí z duchovních tradic, nikoli z vědeckých zdrojů, jak uvádí poznámka zobrazená v aplikaci; zvuk nebylo možné v automatizovaných testech posoudit sluchem.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Souhrn

Aurora je jednosouborový nástroj pro zvuk a meditaci čaker: syntetizované tóny (Web Audio), binaurální rytmy, gong, dechový průvodce, automatická cesta čakrami, historie relací, export/import nastavení a rozhraní v 11 jazycích. Předvolby se ukládají do localStorage pod předponou `aurora.`; aplikace nevytváří žádné síťové požadavky. Slouží k relaxaci, nikoli k medicíně.

Novinky v 1.1.0: uložení aktuálního tónu jako stereofonního 16bitového WAV (1–5 min, vykreslováno offline v prohlížeči; bez gongu, zvonků a dechových pokynů), QR kód/odkaz pro aktuální scénu (čakra + binaurální rytmus + vzor dýchání) a dialog „Transparentnost“. Překlady nových řetězců jiné než EN/RO jsou strojové a nebyly zkontrolovány rodilými mluvčími.
