# Aurora

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 1.4.3 · **Posledná aktualizácia:** 22. 11. 2026

**Stav:** stabilná; odkaz „Pozri aj“ na generátory frekvencií · **Offline:** úplne (bez sieťových požiadaviek)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar, Català, हिन्दी, العربية**

Zvuk čakier a meditácia — tóny, binaurálne rytmy, sprievodca dýchaním a cesta cez čakry, v jedinom súbore HTML.

**Živá aplikácia:** https://chiuta.github.io/Aurora/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Aurora je nástroj na kontemplatívny zvuk a meditáciu: vyberiete čakru a aplikácia v prehliadači vygeneruje tón (Web Audio API) s príslušnou frekvenciou, animovanú mandalu, voliteľne binaurálne rytmy, gong, intervalový zvonček a sprievodcu dýchaním. Aplikácia v rozhraní uvádza, že slúži na relaxáciu a kontempláciu a že frekvencie a čakry pochádzajú z duchovných tradícií, nie z medicíny.

## Funkcie

- Výber čakry s informáciami o frekvencii, živle, mantre, lupeňoch, solfeggiu, „zmysle“ a tóne.
- Generovanie tónu, ovládanie hlasitosti, ozvena, samostatné hlasitosti pre signály, tón a gong; gong na požiadanie.
- Binaurálne rytmy (odporúčajú sa slúchadlá), s predvoľbami Delta 2 Hz, Theta 6 Hz, Alpha 10 Hz a ďalšími.
- Relácia s nastaviteľným trvaním; „Cesta čakrami“ (automatická cesta cez čakry), možnosti: automatické vyvažovanie, vrátane transpersonálnych čakier (9 čakier namiesto 7), zostupné poradie (od korunnej po koreňovú), intervalový zvonček.
- Sprievodca dýchaním s voliteľnými vzormi a signálmi pri zmene fáz.
- Afirmácie zobrazené pod mandalou (voliteľné), jednoduchý režim (skryje pokročilé ovládacie prvky), zen režim/celá obrazovka, obrazovka, ktorá zostáva zapnutá (Wake Lock, kde je podporovaný).
- História nedávnych relácií, predvoľby, motív.
- Okno „Praktiky Gateway“, okno so skratkami a návod na dýchanie.
- Export / import / obnovenie nastavení (súbor JSON).
- Titulok karty zobrazuje „▶ čakra · frekvencia“, kým tón znie, a metadáta Media Session (názov, prehrať/pozastaviť) sa nastavujú lokálne pre systémové ovládanie, kde ich prehliadač zobrazuje.
- Tlač: tlačový štýl ponecháva iba nadpis, afirmáciu a kartu vybranej čakry, plus poznámky o právach a upozornenie, bez tlačidiel.
- Rozhranie v 11 jazykoch: angličtina, rumunčina, španielčina, francúzština, taliančina, portugalčina, nemčina, maďarčina, katalánčina, hindčina, arabčina.

## Novinky (1.1.0)

- **Aktuálny tón ako súbor WAV** (panel „Tón“, sekcia „Zvukový súbor“, v jednoduchom režime skrytá): vyberiete trvanie (1, 2, 3 alebo 5 minút) a aplikácia pomocou `OfflineAudioContext` vygeneruje rovnaký tón, aký sa prehráva (rovnaké oscilátory, filter a LFO), plus binaurálne rytmy, ak sú aktívne, so súčasnou ozvenou. Výsledok: stereo WAV, 16 bitov, 32 kHz, normalizovaný na −1 dBFS, s nábehom 1,5 s a doznením ~2,5 s; pomenovaný napríklad `aurora-heart-639hz-binaural6.wav`. **Neobsahuje** gong, intervalový zvonček ani signály dýchania. 5 minút zaberie ~38 MB a generuje sa v pamäti (na starých telefónoch môže zlyhať: aplikácia vtedy oznámi, že prehliadač nemohol súbor vygenerovať). Ozvena používa náhodný impulz, takže dva súbory vygenerované za sebou nie sú zhodné bit po bite.
- **QR kód scény** (panel „Relácia“, „QR kód tejto scény“): kód obsahuje verejnú adresu (`https://chiuta.github.io/Aurora/`, alebo adresu aktuálnej stránky, ak je poskytovaná cez HTTPS) a hash `#<chakra>&beat=<2|6|10>&breath=<pattern>`. Pri otvorení sa použije čakra, binaurálne rytmy (ak ich odkaz vyžaduje) a vzor dýchania; neznáme hodnoty sa ignorujú. Odkaz možno aj skopírovať. „Vlastný“ vzor nie je v odkaze zahrnutý (nedá sa reprezentovať). Generuje sa lokálne; zobrazí sa iba s modulom QR.
- **Transparentnosť** a **záloha `.fff.json`** (stlačte verziu v okne „O aplikácii“): štandardné okno „bez hraníc“ so sieťou (0 externých požiadaviek), kľúčmi `aurora.*`, oprávneniami a SHA-256; šifrovateľná záloha pokrýva všetky nastavenia.

Nové texty sú v 11 jazykoch aplikácie (EN, RO, ES, FR, IT, PT, DE, HU, CA, HI, AR); preklady iné ako EN/RO sú strojové a **nekontrolované rodenými hovorcami**.

## Súprava „fff-kit“

Moduly vložené do `index.html`: `core`, `label`, `bundle`, `qr`. Okno „Transparentnosť“ súpravy má 8 jazykov (RO, EN, FR, IT, ES, PT, HU, DE); keď je aplikácia v CA, HI alebo AR, zobrazí sa v angličtine. Bez súpravy aplikácia funguje rovnako, ale bez tlačidla QR.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, sieť zablokovaná): súbor WAV sa v teste stiahne a spektrálne analyzuje (hlavička, trvanie, úroveň, vrchol na frekvencii čakry, L=220 Hz a R=220+beat Hz pre binaurálne), scéna sa zakóduje do QR kódu, dekóduje späť a znova otvorí v čistej stránke, 9 jazykov (vrátane arabčiny písanej sprava doľava), axe-core 0 porušení na 3 motívoch a v modálnom okne, 360 px, bez súpravy.

## Používateľská príručka

1. Otvorte stránku a prečítajte si úvodnú poznámku; stlačte „Got it“ (alebo ekvivalent vo zvolenom jazyku). Pri prvom spustení sa zobrazí uvítací sprievodca („Welcome“ / „Begin“).
2. Jazyk zvoľte tlačidlom jazyka v hlavičke alebo stlačte `L` na prepnutie na ďalší.
3. Vyberte čakru (šípky hore/dole menia čakru).
4. Medzerníkom spustíte/zastavíte tón; `G` udrie do gongu.
5. Hlasitosť upravte pomocou `+` / `-` alebo ovládacími prvkami „Volume“, „Reverb“, „Tone volume“, „Gong volume“.
6. Pre binaurálne rytmy otvorte sekciu „Binaural beats“, vyberte „Beat“ a použite slúchadlá.
7. Pre dýchanie vyberte vzor v „Breathing“; `B` prepne na ďalší vzor; `?` otvorí sprievodcu dýchaním.
8. V „Session“ nastavte „Duration“ a, ak chcete, „Chakra journey“.
9. Escape zatvorí okná a ukončí zen režim.
10. Ukladanie údajov: „Export settings“ stiahne `aurora-settings.json`; „Import settings“ ho znova načíta; „Reset to defaults“ vráti predvolené hodnoty.

## Upozornenie

Kontemplatívny obsah/obsah na relaxáciu, nie lekársky. Čakry, súvisiace frekvencie a „liečivé zvuky“ pochádzajú z duchovných tradícií a nemajú vedecké potvrdenie; neexistujú pevné dôkazy, že určité frekvencie liečia ochorenia alebo že binaurálne rytmy spoľahlivo menia stav mozgu. Nenahrádza lekársku radu. Aplikácia zobrazuje toto upozornenie pri prvom spustení, v „About“ a v pätičke stránky.

## Súkromie a sieť

- **Lokálne úložisko:** `localStorage`, všetky kľúče s predponou `aurora.` (jazyk, motív, hlasitosti, preferencie relácie, predvoľby, história, príznaky, že poznámky boli zobrazené). Ak je úložisko zablokované, aplikácia zobrazí upozornenie.
- **Sieť:** v kóde aplikácie nie je `fetch`, CDN, skripty ani externé zdroje načítavané automaticky; nenašiel som žiadnu analytiku. Zvuk sa syntetizuje lokálne.
- Aplikácia obsahuje textový odkaz na Centrum AmaneSer (amaneser.ro) v poznámke „About“, bez načítavania zdrojov odtiaľ.

## Spustenie lokálne / offline

Stiahnite `index.html` a otvorte ho v prehliadači. Na fungovanie nepotrebuje internet. Server nie je potrebný.

## Pozri aj: generátory frekvencií (27. 10. 2026)

V Nastaveniach, pod tlačidlom CalmWaves, je krátky riadok „Pozri aj“ (8 jazykov; ca/hi/ar zobrazujú anglický text), ktorý odkazuje na [Frequency Laboratory](https://chiuta.github.io/FrequencyLaboratory/) a [generator-frecvente](https://chiuta.github.io/generator-frecvente/): generujú ľubovoľnú frekvenciu, zatiaľ čo Aurora ponúka tóny čakier, binaurálne rytmy a sprievodcu dýchaním. Iba odkazy; žiadne sieťové požiadavky. Aplikácie **neboli zlúčené** a nebol pridaný žiadny modul.

## Licencia

MIT pre kód a štruktúru aplikácie — pozri súbor `LICENSE`. Všetky knižnice tretích strán zahrnuté v súbore si ponechávajú vlastné licencie.

Vyhlásenie sa nachádza aj v hlavičke `index.html` a v pätičke aplikácie (RO + EN).

## Práva a uvedenie autorstva

- **Autorova časť:** kód, texty a dizajn aplikácie (Alexio — Alexandru-Ionuț Chiuță). Akákoľvek neskôr vyhlásená licencia sa bude vzťahovať iba na túto časť.
- **Tretie strany / inšpirácia:** aplikácia je inšpirovaná praxou zvukov na relaxáciu (napr. Centrum AmaneSer, amaneser.ro — nenačítavajú sa odtiaľ žiadne zdroje) a spomína prax „Gateway“ (Monroe Institute). Je to nezávislý projekt; nenaznačuje žiadnu spriaznenosť ani podporu z ich strany a nepredstavuje oficiálne stanovisko žiadnej organizácie.
- Práva k materiálom a menám tretích strán patria ich vlastníkom.
- **Oprava / stiahnutie:** ak ste držiteľ práv alebo spomenutá osoba a želáte si opravu alebo stiahnutie, napíšte na alexio@trom.tf; odpovedáme do 7 dní.

*Práva a uvedenie autorstva:* kód, texty a dizajn patria autorovi; akákoľvek neskôr vyhlásená licencia sa vzťahuje iba na túto časť. Inšpirácie/zmienky (Centrul AmaneSer, Monroe Institute „Gateway“) nenaznačujú spriaznenosť ani podporu; práva k materiálom a menám tretích strán patria ich vlastníkom. Držitelia práv alebo spomenuté osoby: napíšte na alexio@trom.tf kvôli oprave alebo odstráneniu; odpovedáme do 7 dní.

## Audit

Audit: 10. 10. 2026 — overené pomocou Playwright a axe-core; CSP `default-src 'none'` potvrdená; žiadny `fetch`/CDN. 3. kolo (11. 10. 2026): vyhlásenie o nedeklarovanej licencii + „Práva a uvedenie autorstva“ v aplikácii a README. Opravené: horizontálne pretekanie na mobile, prístupné názvy tlačidiel čakier; pridané trvalé upozornenie v pätičke. 2. kolo (11. 10. 2026): meta popis prepracovaný (bez „liečenia“: nástroj na relaxáciu, nie liečba); `<html lang>` sa už aktualizuje pri zmene jazyka.

## História / Zoznam zmien

- 1.3.7 — 23. 10. 2026: parita i18n: pridaný chýbajúci popis `chakraNav` pre katalánčinu, hindčinu a arabčinu; kľúč `cwBtn` (dopĺňaný za behu pre všetky jazyky) je zdokumentovaný ako výnimka v `fff.config.json`
- 1.3.5 — 22. 10. 2026: fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy/text opravené
- 1.3.4 — 22. 10. 2026: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 1.3.3 — 22. 10. 2026: Popisy čakier, tipy panelov a popisy metadát používajú text s veľkosťou aspoň 12 px; dotykové plochy aspoň 24 px (začiarkavacie políčka, odkazy v pätičke).

- 1.3.2 — 22. 10. 2026: **oprava**: prístupný názov výberu čakier teraz sleduje jazyk rozhrania.
### 1.3.1 — 22. 10. 2026
- Nemčina a maďarčina majú teraz preložené názvy čakier, živlov, afirmácie, popisy a zmysly (stále sa zobrazovala angličtina).

### 19. októbra 2026 (v1.2.0)
- Tlačidlo „Ambientná verzia v CalmWaves“ (nová karta): prenesie účel (spánok/relaxácia/sústredenie podľa binaurálneho rytmu, „meditácia“ bez binaurálneho), trvanie a frekvenciu čakry do adresy CalmWaves (`?v=…&from=aurora`). Iba odkaz, bez sieťových požiadaviek.

### 14. októbra 2026 (v1.1.0)
- Nové: aktuálny tón ako WAV, QR kód scény (čakra + binaurálne rytmy + dýchanie) a rozšírený hash `#chakra&beat=…&breath=…`, okno „Transparentnosť“ (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hash skriptu prepočítaný.

### 1.0.0 — 12. 10. 2026
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (okno „O aplikácii“, v 11 jazykoch).

### 11. októbra 2026 (7. kolo)
- Vylepšené: pri prvom otvorení (bez uloženého motívu) aplikácia rešpektuje systémové preferencie: „svetlý“ motív, ak systém žiada svetlú schému, „kontrast“, ak žiada zvýšený kontrast (`prefers-color-scheme` / `prefers-contrast`); manuálny výber má prednosť a uchováva sa. Overené: 0 porušení axe-core vo svetlom a kontrastnom motíve.
- Overené, nie je to chyba: tlačidlo „Begin“ je skryté, kým tón znie (zamýšľané správanie; Play/Pause zostáva viditeľné) a po pozastavení sa znova zobrazí.

### 11. októbra 2026 (6. kolo)
- Bezpečnosť: CSP `script-src` na hashi SHA-256 jediného skriptu, bez `'unsafe-inline'` pre skripty (vložené štýly zostávajú povolené).
- Pridané: titulok karty a Media Session odrážajú čakru a stav prehrávania; tlačový štýl.

### 11. októbra 2026
- Opravené: obsah je teraz zarámovaný orientačnými bodmi (`<main>`, `<footer>`), takže pravidlo axe-core „region“ prechádza; 0 porušení pri 1280 a 360 px.
- Poznámka (nezmenená): asociácie čakra–frekvencia/živel/„zmysel“ pochádzajú z duchovných tradícií, nie z vedeckých zdrojov, ako uvádza poznámka zobrazená v aplikácii; zvuk sa v automatizovaných testoch nedal posúdiť sluchom.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

Aurora je jednosúborový nástroj na zvuk čakier a meditáciu: syntetizované tóny (Web Audio), binaurálne rytmy, gong, sprievodca dýchaním, automatická cesta cez čakry, história relácií, export/import nastavení a rozhranie v 11 jazykoch. Preferencie sa ukladajú do localStorage pod predponou `aurora.`; aplikácia nevykonáva žiadne sieťové požiadavky. Je určená na relaxáciu, nie na medicínu.

Novinky v 1.1.0: uloženie aktuálneho tónu ako stereo 16-bitového WAV (1–5 min, vykreslené offline v prehliadači; bez gongu, zvončekov a signálov dýchania), QR kód/odkaz pre aktuálnu scénu (čakra + binaurálny rytmus + vzor dýchania) a dialóg „Transparentnosť“. Preklady nových reťazcov iné ako EN/RO sú strojové a nekontrolované rodenými hovorcami.
