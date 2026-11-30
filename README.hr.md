# Aurora

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 1.4.3 · **Posljednje ažuriranje:** 22. 11. 2026.

**Status:** stabilna; poveznica „Pogledajte i“ na generatore frekvencija · **Izvanmrežno:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar, Català, हिन्दी, العربية**

Zvuk čakri i meditacija — tonovi, binauralni ritmovi, vodič za disanje i putovanje kroz čakre, u jednoj HTML datoteci.

**Aplikacija uživo:** https://chiuta.github.io/Aurora/

![Snimka zaslona](screenshot.en.png)

## Što je to

Aurora je alat za kontemplativni zvuk i meditaciju: odaberete čakru, a aplikacija u pregledniku generira ton (Web Audio API) s pripadajućom frekvencijom, animiranu mandalu, po želji binauralne ritmove, gong, intervalno zvonce i vodič za disanje. Aplikacija u sučelju navodi da služi opuštanju i kontemplaciji te da frekvencije i čakre potječu iz duhovnih tradicija, a ne iz medicine.

## Značajke

- Odabir čakre s podacima o frekvenciji, elementu, mantri, laticama, solfeđu, „osjetilu“ i tonu.
- Generiranje tona, upravljanje glasnoćom, odjek, odvojene glasnoće za signale, ton i gong; gong na zahtjev.
- Binauralni ritmovi (preporučuju se slušalice), s unaprijed postavljenim vrijednostima Delta 2 Hz, Theta 6 Hz, Alpha 10 Hz i drugima.
- Sesija s podesivim trajanjem; „Putovanje kroz čakre“ (automatsko putovanje kroz čakre), opcije: automatsko uravnoteživanje, uključujući transpersonalne čakre (9 čakri umjesto 7), silazni redoslijed (od krunske do korijenske), intervalno zvonce.
- Vodič za disanje s odabirom uzoraka i signalima pri promjeni faza.
- Afirmacije prikazane ispod mandale (neobavezno), jednostavni način rada (skriva napredne kontrole), zen način/cijeli zaslon, zaslon koji ostaje uključen (Wake Lock, gdje je podržano).
- Povijest nedavnih sesija, unaprijed postavljene vrijednosti, tema.
- Prozor „Gateway prakse“, prozor s prečacima i vodič za disanje.
- Izvoz / uvoz / vraćanje postavki (JSON datoteka).
- Naslov kartice prikazuje „▶ čakra · frekvencija“ dok ton svira, a metapodaci Media Session (naslov, reprodukcija/pauza) postavljaju se lokalno za sustavne kontrole, gdje ih preglednik prikazuje.
- Ispis: stilski list za ispis zadržava samo naslov, afirmaciju i list odabrane čakre, uz napomene o pravima i upozorenje, bez gumba.
- Sučelje na 11 jezika: engleski, rumunjski, španjolski, francuski, talijanski, portugalski, njemački, mađarski, katalonski, hindski, arapski.

## Nove značajke (1.1.0)

- **Trenutni ton kao WAV datoteka** (ploča „Ton“, odjeljak „Audiodatoteka“, skriven u jednostavnom načinu): odaberete trajanje (1, 2, 3 ili 5 minuta), a aplikacija pomoću `OfflineAudioContext` generira isti ton koji se reproducira (iste oscilatore, filtar i LFO-ove), uz binauralne ritmove ako su aktivni, s trenutnim odjekom. Rezultat: stereo WAV, 16 bita, 32 kHz, normaliziran na −1 dBFS, s postupnim pojačavanjem od 1,5 s i utišavanjem od ~2,5 s; imenovan poput `aurora-heart-639hz-binaural6.wav`. **Ne uključuje** gong, intervalno zvonce i signale disanja. 5 minuta zauzima ~38 MB i generira se u memoriji (na starim telefonima može ne uspjeti: aplikacija tada javlja da preglednik nije mogao generirati datoteku). Odjek koristi nasumični impuls, pa dvije datoteke generirane jedna za drugom nisu identične bit po bit.
- **QR kod scene** (ploča „Sesija“, „QR kod ove scene“): kod sadrži javnu adresu (`https://chiuta.github.io/Aurora/`, ili adresu trenutne stranice ako se poslužuje preko HTTPS-a) i hash `#<chakra>&beat=<2|6|10>&breath=<pattern>`. Pri otvaranju primjenjuju se čakra, binauralni ritmovi (ako ih poveznica traži) i uzorak disanja; nepoznate vrijednosti se zanemaruju. Poveznicu je moguće i kopirati. „Prilagođeni“ uzorak nije uključen u poveznicu (ne može se prikazati). Generira se lokalno; pojavljuje se samo uz QR modul.
- **Transparentnost** i **sigurnosna kopija `.fff.json`** (pritisnite verziju u prozoru „O aplikaciji“): standardni prozor „bez granica“ s mrežom (0 vanjskih zahtjeva), ključevima `aurora.*`, dozvolama i SHA-256; sigurnosna kopija koja se može šifrirati obuhvaća sve postavke.

Novi tekstovi su na 11 jezika aplikacije (EN, RO, ES, FR, IT, PT, DE, HU, CA, HI, AR); prijevodi osim EN/RO strojni su i **nisu provjereni od izvornih govornika**.

## Komplet „fff-kit“

Moduli umetnuti u `index.html`: `core`, `label`, `bundle`, `qr`. Prozor „Transparentnost“ kompleta ima 8 jezika (RO, EN, FR, IT, ES, PT, HU, DE); kada je aplikacija na CA, HI ili AR, pojavljuje se na engleskom. Bez kompleta aplikacija radi jednako, ali bez gumba QR.

## Testovi

`node tests/fff-r8.test.mjs` (Playwright, mreža blokirana): WAV datoteka se u testu preuzima i spektralno analizira (zaglavlje, trajanje, razina, vrh na frekvenciji čakre, L=220 Hz i R=220+beat Hz za binauralne), scena se kodira u QR kod, dekodira natrag i ponovno otvara u čistoj stranici, 9 jezika (uključujući arapski s pisanjem zdesna nalijevo), axe-core 0 prekršaja na 3 teme i u modalnom prozoru, 360 px, bez kompleta.

## Korisnički vodič

1. Otvorite stranicu i pročitajte početnu napomenu; pritisnite „Got it“ (ili ekvivalent na odabranom jeziku). Pri prvom pokretanju pojavljuje se uvodni vodič („Welcome“ / „Begin“).
2. Odaberite jezik gumbom za jezik u zaglavlju ili pritisnite `L` za prelazak na sljedeći.
3. Odaberite čakru (strelice gore/dolje mijenjaju čakru).
4. Razmaknicom pokrećete/zaustavljate ton; `G` udara u gong.
5. Glasnoću podesite pomoću `+` / `-` ili kontrolama „Volume“, „Reverb“, „Tone volume“, „Gong volume“.
6. Za binauralne ritmove otvorite odjeljak „Binaural beats“, odaberite „Beat“ i koristite slušalice.
7. Za disanje odaberite uzorak u „Breathing“; `B` prelazi na sljedeći uzorak; `?` otvara vodič za disanje.
8. U „Session“ postavite „Duration“ i, ako želite, „Chakra journey“.
9. Escape zatvara prozore i izlazi iz zen načina.
10. Spremanje podataka: „Export settings“ preuzima `aurora-settings.json`; „Import settings“ ga ponovno učitava; „Reset to defaults“ vraća zadane vrijednosti.

## Upozorenje

Kontemplativni sadržaj/sadržaj za opuštanje, nije medicinski. Čakre, pripadajuće frekvencije i „iscjeljujući zvukovi“ potječu iz duhovnih tradicija i nemaju znanstvenu potvrdu; ne postoje čvrsti dokazi da određene frekvencije liječe bolesti niti da binauralni ritmovi pouzdano mijenjaju stanje mozga. Ne zamjenjuje liječnički savjet. Aplikacija prikazuje ovo upozorenje pri prvom pokretanju, u „About“ i u podnožju stranice.

## Privatnost i mreža

- **Lokalna pohrana:** `localStorage`, svi ključevi s prefiksom `aurora.` (jezik, tema, glasnoće, postavke sesije, unaprijed postavljene vrijednosti, povijest, oznake da su napomene viđene). Ako je pohrana blokirana, aplikacija prikazuje upozorenje.
- **Mreža:** u kodu aplikacije nema `fetch`, CDN-a, skripti ni vanjskih resursa koji se učitavaju automatski; nisam pronašao nikakvu analitiku. Zvuk se sintetizira lokalno.
- Aplikacija sadrži tekstualnu uputnicu na Centar AmaneSer (amaneser.ro) u napomeni „About“, bez učitavanja resursa odande.

## Pokretanje lokalno / izvanmrežno

Preuzmite `index.html` i otvorite ga u pregledniku. Za rad ne treba internet. Poslužitelj nije potreban.

## Pogledajte i: generatori frekvencija (27. 10. 2026.)

U postavkama, ispod gumba CalmWaves, nalazi se kratak redak „Pogledajte i“ (8 jezika; ca/hi/ar prikazuju engleski tekst) koji vodi na [Frequency Laboratory](https://chiuta.github.io/FrequencyLaboratory/) i [generator-frecvente](https://chiuta.github.io/generator-frecvente/): oni generiraju bilo koju frekvenciju, dok Aurora nudi tonove čakri, binauralne ritmove i vodič za disanje. Samo poveznice; bez mrežnih zahtjeva. Aplikacije **nisu spojene** i nije dodan nijedan modul.

## Licencija

MIT za kod i strukturu aplikacije — pogledajte datoteku `LICENSE`. Sve knjižnice trećih strana uključene u datoteku zadržavaju vlastite licencije.

Izjava se pojavljuje i u zaglavlju datoteke `index.html` te u podnožju aplikacije (RO + EN).

## Prava i autorstvo

- **Autorov dio:** kod, tekstovi i dizajn aplikacije (Alexio — Alexandru-Ionuț Chiuță). Svaka naknadno objavljena licencija primjenjivat će se samo na ovaj dio.
- **Treće strane / inspiracija:** aplikacija je inspirirana praksom zvukova za opuštanje (npr. Centar AmaneSer, amaneser.ro — odande se ne učitavaju nikakvi resursi) i spominje praksu „Gateway“ (Monroe Institute). Neovisan je projekt; ne podrazumijeva nikakvu povezanost ni potporu s njihove strane i ne predstavlja službeni stav nijedne organizacije.
- Prava na materijale i imena trećih strana pripadaju njihovim vlasnicima.
- **Ispravak / povlačenje:** ako ste nositelj prava ili spomenuta osoba i želite ispravak ili povlačenje, pišite na alexio@trom.tf; odgovaramo u roku od 7 dana.

*Prava i autorstvo:* kod, tekstovi i dizajn pripadaju autoru; svaka naknadno objavljena licencija primjenjuje se samo na taj dio. Inspiracije/spominjanja (Centrul AmaneSer, Monroe Institute „Gateway“) ne podrazumijevaju povezanost ni potporu; prava na materijale i imena trećih strana pripadaju njihovim vlasnicima. Nositelji prava ili spomenute osobe: pišite na alexio@trom.tf radi ispravka ili uklanjanja; odgovaramo u roku od 7 dana.

## Revizija

Revizija: 10. 10. 2026. — provjereno pomoću Playwrighta i axe-corea; CSP `default-src 'none'` potvrđena; bez `fetch`/CDN-a. 3. krug (11. 10. 2026.): izjava o neobjavljenoj licenciji + „Prava i autorstvo“ u aplikaciji i README-u. Ispravljeno: vodoravno preljevanje na mobitelu, pristupačni nazivi za gumbe čakri; dodano trajno upozorenje u podnožju. 2. krug (11. 10. 2026.): meta opis preformuliran (bez „iscjeljivanja“: alat za opuštanje, a ne liječenje); `<html lang>` se već ažurira kad se jezik promijeni.

## Povijest / Popis promjena

- 1.3.7 — 23. 10. 2026.: i18n paritet: dodana nedostajuća oznaka `chakraNav` za katalonski, hindski i arapski; ključ `cwBtn` (popunjava se tijekom izvođenja za sve jezike) dokumentiran je kao iznimka u `fff.config.json`
- 1.3.5 — 22. 10. 2026.: fff-kit 1.1.4: dodirne površine i minimalna veličina teksta; dodirne površine/tekst ispravljeni
- 1.3.4 — 22. 10. 2026.: fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga
- 1.3.3 — 22. 10. 2026.: Oznake čakri, savjeti ploča i oznake metapodataka koriste tekst od najmanje 12 px; dodirne površine od najmanje 24 px (potvrdni okviri, poveznice u podnožju).

- 1.3.2 — 22. 10. 2026.: **ispravak**: pristupačni naziv birača čakri sada prati jezik sučelja.
### 1.3.1 — 22. 10. 2026.
- Njemački i mađarski sada imaju prevedene nazive čakri, elemenata, afirmacije, opise i osjetila (još su prikazivali engleski).

### 19. listopada 2026. (v1.2.0)
- Gumb „Ambijentalna verzija u CalmWaves“ (nova kartica): prenosi svrhu (san/opuštanje/fokus prema binauralnom ritmu, „meditacija“ bez binauralnog), trajanje i frekvenciju čakre u adresu CalmWaves (`?v=…&from=aurora`). Samo poveznica, bez mrežnih zahtjeva.

### 14. listopada 2026. (v1.1.0)
- Novo: trenutni ton kao WAV, QR kod scene (čakra + binauralni ritmovi + disanje) i prošireni hash `#chakra&beat=…&breath=…`, prozor „Transparentnost“ (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hash skripte ponovno izračunat.

### 1.0.0 — 12. 10. 2026.
- Verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji (prozor „O aplikaciji“, na 11 jezika).

### 11. listopada 2026. (7. krug)
- Poboljšano: pri prvom otvaranju (bez spremljene teme) aplikacija poštuje postavke sustava: „svijetla“ tema ako sustav traži svijetlu shemu, „kontrast“ ako traži povećani kontrast (`prefers-color-scheme` / `prefers-contrast`); ručni odabir ima prednost i čuva se. Provjereno: 0 prekršaja axe-corea u svijetloj i kontrastnoj temi.
- Provjereno, nije nedostatak: gumb „Begin“ skriven je dok ton svira (namjeravano ponašanje; Play/Pause ostaje vidljiv) i ponovno se pojavljuje na pauzi.

### 11. listopada 2026. (6. krug)
- Sigurnost: CSP `script-src` na SHA-256 hashu jedine skripte, bez `'unsafe-inline'` za skripte (umetnuti stilovi ostaju dopušteni).
- Dodano: naslov kartice i Media Session odražavaju čakru i stanje reprodukcije; stilski list za ispis.

### 11. listopada 2026.
- Ispravljeno: sadržaj je sada uokviren orijentirima (`<main>`, `<footer>`), pa pravilo axe-corea „region“ prolazi; 0 prekršaja pri 1280 i 360 px.
- Napomena (nepromijenjena): asocijacije čakra–frekvencija/element/„osjetilo“ potječu iz duhovnih tradicija, a ne iz znanstvenih izvora, kao što kaže napomena prikazana u aplikaciji; zvuk se u automatiziranim testovima nije mogao procijeniti sluhom.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

Aurora je alat za zvuk čakri i meditaciju u jednoj datoteci: sintetizirani tonovi (Web Audio), binauralni ritmovi, gong, vodič za disanje, automatsko putovanje kroz čakre, povijest sesija, izvoz/uvoz postavki i sučelje na 11 jezika. Postavke se čuvaju u localStorageu pod prefiksom `aurora.`; aplikacija ne šalje mrežne zahtjeve. Namijenjena je opuštanju, a ne medicini.

Novo u 1.1.0: spremanje trenutnog tona kao stereo 16-bitnog WAV-a (1–5 min, renderirano izvanmrežno u pregledniku; bez gonga, zvonaca i signala disanja), QR kod/poveznica za trenutnu scenu (čakra + binauralni ritam + uzorak disanja) i dijalog „Transparentnost“. Prijevodi novih nizova osim EN/RO strojni su i nisu provjereni od izvornih govornika.
