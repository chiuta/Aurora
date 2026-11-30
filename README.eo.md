# Aurora

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 1.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila; vidu ankaŭ la ligon al la frekvencgeneriloj · **Senrete:** plene (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar, Català, हिन्दी, العربية**

Ĉakra Sono kaj Meditado — tonoj, duaŭdaj batoj, spira gvidilo kaj vojaĝo tra la ĉakroj, en unu sola HTML-dosiero.

**Retejo de la aplikaĵo:** https://chiuta.github.io/Aurora/

![Screenshot](screenshot.en.png)

## Kio ĝi estas

Aurora estas kontempla ilo de sono kaj meditado: vi elektas ĉakron, kaj la aplikaĵo generas en la foliumilo tonon (Web Audio API) kun la responda frekvenco, animacian mandalon, laŭvole duaŭdajn batojn, gongon, intervalan sonorilon kaj spiran gvidilon. La aplikaĵo deklaras en la interfaco, ke ĝi servas por malstreĉiĝo kaj kontemplado, kaj ke la frekvencoj kaj la ĉakroj devenas el spiritaj tradicioj, ne el medicino.

## Funkcioj

- Elekto de ĉakro kun informoj pri frekvenco, elemento, mantro, petaloj, solfeĝo, "senco" kaj tono.
- Generado de tono, volumena regado, resono, apartaj volumoj por signaloj, tono kaj gongo; gongo laŭpete.
- Duaŭdaj batoj (oni rekomendas kapaŭdilojn), kun antaŭagordoj Delta 2 Hz, Theta 6 Hz, Alpha 10 Hz kaj aliaj.
- Seanco kun ĝustigebla daŭro; "Ĉakra vojaĝo" (aŭtomata irado tra la ĉakroj), opcioj: aŭtomata ekvilibrigo, inkluzive de la transpersonaj ĉakroj (9 ĉakroj anstataŭ 7), malkreska ordo (de la kroneo al la radiko), intervala sonorilo.
- Spira gvidilo kun elekteblaj ŝablonoj kaj signaloj ĉe la ŝanĝoj de fazo.
- Afirmoj montrataj sub la mandalo (laŭvole), simpla reĝimo (kaŝas la altnivelajn regilojn), zen-/plenekrana reĝimo, ekrano kiu restas ŝaltita (Wake Lock, kie subtenate).
- Historio de lastaj seancoj, antaŭagordoj, etoso.
- Fenestro "Gateway-praktikoj", fenestro de ŝparvojoj kaj lernilo pri spirado.
- Eksporto / importo / restarigo de la agordoj (JSON-dosiero).
- La titolo de la langeto montras "▶ ĉakro · frekvenco" dum la tono sonas, kaj la metadatenoj de Media Session (titolo, ludo/paŭzo) estas difinitaj loke por la sistemaj reguliloj, kie la foliumilo montras ilin.
- Presado: la presa stilfolio konservas nur la titolon, la afirmon kaj la folion de la elektita ĉakro, plus la notojn pri rajtoj kaj averto, sen butonoj.
- Interfaco en 11 lingvoj: la angla, la rumana, la hispana, la franca, la itala, la portugala, la germana, la hungara, la kataluna, la hinda, la araba.

## Novaj funkcioj (1.1.0)

- **La nuna tono kiel WAV-dosiero** (panelo "Tono", sekcio "Sondosiero", kaŝita en simpla reĝimo): vi elektas la daŭron (1, 2, 3 aŭ 5 minutoj) kaj la aplikaĵo generas, per `OfflineAudioContext`, la saman tonon kiel la ludata (la samaj oscilatoroj, filtrilo kaj LFO-j), plus la duaŭdajn batojn se aktivaj, kun la nuna resono. Rezulto: stereo-WAV, 16-bita, 32 kHz, normaligita al −1 dBFS, kun 1,5 s eniga fadeto kaj ~2,5 s eliga fadeto; nomita kiel `aurora-heart-639hz-binaural6.wav`. Ĝi **ne inkluzivas** la gongon, la intervalan sonorilon kaj la spirajn signalojn. La 5 minutoj okupas ~38 MB kaj estas generitaj en memoro (en malnovaj telefonoj ĝi povas malsukcesi: la aplikaĵo tiam diras, ke la foliumilo ne povis generi la dosieron). La resono uzas hazardan impulson, do du dosieroj generitaj unu post la alia ne estas bito-post-bite identaj.
- **QR-kodo de la sceno** (panelo "Seanco", "QR-kodo de ĉi tiu sceno"): la kodo enhavas la publikan adreson (`https://chiuta.github.io/Aurora/`, aŭ tiun de la nuna paĝo se ĝi estas servata per HTTPS) kaj haŝon `#<chakra>&beat=<2|6|10>&breath=<pattern>`. Ĉe la malfermo, la ĉakro, la duaŭdaj batoj (se la ligilo petas ilin) kaj la spira ŝablono estas aplikataj; nekonataj valoroj estas ignorataj. La ligilo ankaŭ povas esti kopiata. La ŝablono "custom" ne estas inkluzivita en la ligilo (ĝi ne povas esti prezentata). Generita loke; ĝi aperas nur kun la QR-modulo.
- **Travidebleco** kaj **`.fff.json`-rezervkopio** (premu la version en la fenestro "Pri"): la norma fenestro "sen limoj" kun la reto (0 eksteraj petoj), la ŝlosiloj `aurora.*`, la permesoj kaj la SHA-256; la ĉifrebla rezervkopio kovras ĉiujn agordojn.

La novaj tekstoj ekzistas en la 11 lingvoj de la aplikaĵo (EN, RO, ES, FR, IT, PT, DE, HU, CA, HI, AR); la tradukoj krom EN/RO estas maŝinaj kaj **ne kontrolitaj de denaskaj parolantoj**.

## La ilaro "fff-kit"

Moduloj algluitaj en `index.html`: `core`, `label`, `bundle`, `qr`. La fenestro "Travidebleco" de la ilaro havas 8 lingvojn (RO, EN, FR, IT, ES, PT, HU, DE); kiam la aplikaĵo estas en CA, HI aŭ AR, ĝi aperas en la angla. Sen la ilaro, la aplikaĵo funkcias same, sed sen la QR-butono.

## Testoj

`node tests/fff-r8.test.mjs` (Playwright, reto blokita): la WAV-dosiero estas elŝutata kaj spektre analizata en la testo (kaplinio, daŭro, nivelo, pinto ĉe la frekvenco de la ĉakro, L=220 Hz kaj R=220+beat Hz por duaŭdaj), la sceno estas kodata en QR-kodon, malkodata reen kaj remalfermata en pura paĝo, 9 lingvoj (inkluzive de la dekstra-al-maldekstra araba), axe-core 0 malobservoj en la 3 etosoj kaj en la modala fenestro, 360 px, sen la ilaro.

## Uzogvido

1. Malfermu la paĝon kaj legu la komencan noton; premu "Got it" (aŭ la ekvivalenton en la elektita lingvo). Je la unua lanĉo aperas bonvena gvidilo ("Welcome" / "Begin").
2. Elektu la lingvon per la lingva butono en la kaplinio aŭ premu `L` por pasi al la sekva.
3. Elektu ĉakron (la sagoj Supren/Malsupren ŝanĝas la ĉakron).
4. Premu la spacan klavon por komenci/halti la tonon; `G` frapas la gongon.
5. Ĝustigu la volumon per `+` / `-` aŭ per la reguliloj "Volume", "Reverb", "Tone volume", "Gong volume".
6. Por duaŭdaj batoj, malfermu la sekcion "Binaural beats", elektu "Beat" kaj uzu kapaŭdilojn.
7. Por spirado, elektu ŝablonon el "Breathing"; `B` pasas al la sekva ŝablono; `?` malfermas la spiran gvidilon.
8. En "Session" starigu la "Duration" kaj, se vi deziras, "Chakra journey".
9. Escape fermas la fenestrojn kaj eliras el zen-reĝimo.
10. Konservado de datenoj: "Export settings" elŝutas `aurora-settings.json`; "Import settings" reŝargas ĝin; "Reset to defaults" revenigas al la apriaj valoroj.

## Averto

Kontempla/malstreĉiga enhavo, ne medicina. La ĉakroj, la asociitaj frekvencoj kaj la "resanigaj sonoj" devenas el spiritaj tradicioj kaj ne havas scienceman validigon; ne ekzistas solidaj pruvoj, ke certaj frekvencoj kuracas malsanojn aŭ ke duaŭdaj batoj fidinde ŝanĝas la staton de la cerbo. Ĝi ne anstataŭas medicinan konsilon. La aplikaĵo montras ĉi tiun averton je la unua lanĉo, en "About" kaj en la piedlinio de la paĝo.

## Privateco kaj reto

- **Loka konservado:** `localStorage`, ĉiuj ŝlosiloj kun la prefikso `aurora.` (lingvo, etoso, volumoj, seancaj preferoj, antaŭagordoj, historio, flagoj ke la notoj estis viditaj). Se la konservado estas blokita, la aplikaĵo montras averton.
- **Reto:** en la kodo de la aplikaĵo ne ekzistas `fetch`, CDN, skriptoj aŭ eksteraj rimedoj aŭtomate ŝargataj; mi trovis neniun analitikon. La sono estas sintezata loke.
- La aplikaĵo enhavas tekstan referencon al la Centro AmaneSer (amaneser.ro) en la noto "About", sen ŝargi rimedojn de tie.

## Lanĉo loke / senrete

Elŝutu `index.html` kaj malfermu ĝin en foliumilo. Ĝi ne bezonas interreton por funkcii. Neniu servilo necesas.

## Vidu ankaŭ: frekvencgeneriloj (2026-10-27)

En la Agordoj, sub la butono CalmWaves, mallonga linio "Vidu ankaŭ" (8 lingvoj; ca/hi/ar montras la anglan tekston) ligas al [Frequency Laboratory](https://chiuta.github.io/FrequencyLaboratory/) kaj [generator-frecvente](https://chiuta.github.io/generator-frecvente/): ili generas ajnan frekvencon, dum Aurora ofertas la ĉakrajn tonojn, duaŭdajn batojn kaj la spiran gvidilon. Nur ligoj; neniuj retaj petoj. La aplikaĵoj **ne estis kunfanditaj** kaj neniu modulo estis aldonita.

## Licenco

MIT por la kodo kaj strukturo de la aplikaĵo — vidu la dosieron `LICENSE`. Eventualaj triaj bibliotekoj inkluzivitaj en la dosiero konservas siajn proprajn licencojn.

La deklaro aperas ankaŭ en la kapo de `index.html` kaj en la piedlinio de la aplikaĵo (RO + EN).

## Rajtoj kaj atribuo

- **Parto de la aŭtoro:** la kodo, tekstoj kaj dezajno de la aplikaĵo (Alexio — Alexandru-Ionuț Chiuță). Ĉiu licenco deklarita poste validos nur por ĉi tiu parto.
- **Triaj partioj / inspiro:** la aplikaĵo estas inspirita de la praktiko de sonoj por malstreĉiĝo (ekz. la Centro AmaneSer, amaneser.ro — neniuj rimedoj estas ŝargataj de tie) kaj mencias la praktikon "Gateway" (Monroe Institute). Ĝi estas sendependa projekto; ĝi implicas nenian aliĝon aŭ aprobon flanke de ili kaj ne reprezentas la oficialan pozicion de iu ajn organizo.
- Rajtoj pri materialoj kaj nomoj de triaj partioj apartenas al iliaj posedantoj.
- **Korekto / retiro:** se vi estas rajtoposedanto aŭ menciita persono kaj deziras korekton aŭ retiron, skribu al alexio@trom.tf; ni respondas ene de 7 tagoj.

*Rajtoj kaj atribuo:* kodo, tekstoj kaj dezajno apartenas al la aŭtoro; ĉiu licenco deklarita poste validas nur por tiu parto. Inspiroj/mencioj (Centrul AmaneSer, Monroe Institute "Gateway") implicas nenian aliĝon aŭ aprobon; rajtoj pri materialoj kaj nomoj de triaj partioj apartenas al iliaj posedantoj. Rajtoposedantoj aŭ menciitaj personoj: skribu al alexio@trom.tf por korekto aŭ forigo; ni respondas ene de 7 tagoj.

## Revizio

Revizio: 2026-10-10 — kontrolita per Playwright kaj axe-core; CSP `default-src 'none'` konfirmita; neniu `fetch`/CDN. Raŭndo 3 (2026-10-11): deklaro pri nedeklarita licenco + "Rajtoj kaj atribuo" en la aplikaĵo kaj en la README. Korektite: horizontala superfluo en poŝtelefono, alireblaj nomoj por la ĉakraj butonoj; aldonita konstanta averto en la piedlinio. Raŭndo 2 (2026-10-11): meta-priskribo reformulita (sen "healing": ilo de malstreĉiĝo, ne kuraco); `<html lang>` estas jam ĝisdatigita kiam la lingvo ŝanĝiĝas.

## Historio / Ŝanĝoprotokolo

- 1.3.7 — 2026-10-23: i18n-egaleco: aldonita la mankanta etikedo `chakraNav` por la kataluna, la hinda kaj la araba; la ŝlosilo `cwBtn` (plenigita dum rultempo por ĉiuj lingvoj) estas dokumentita kiel escepto en `fff.config.json`
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco; tuŝcelaj areoj/teksto korektitaj
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking
- 1.3.3 — 2026-10-22: Etikedoj de ĉakroj, helpteksteto de paneloj kaj etikedoj de metadatenoj uzas tekston de almenaŭ 12 px; tuŝcelaj areoj de almenaŭ 24 px (markobutonoj, piedliniaj ligiloj).

- 1.3.2 — 2026-10-22: **korekto**: la alirebla nomo de la ĉakra elektilo nun sekvas la lingvon de la interfaco.
### 1.3.1 — 2026-10-22
- La germana kaj la hungara nun havas tradukitajn nomojn de ĉakroj, elementoj, afirmoj, priskriboj kaj sencoj (ili ankoraŭ montris la anglan).

### 19 oktobro 2026 (v1.2.0)
- Butono "Ambient-versio en CalmWaves" (nova langeto): transdonas la celon (dormo/malstreĉiĝo/koncentriĝo laŭ la duaŭda bato, "meditado" sen duaŭda), la daŭron kaj la frekvencon de la ĉakro en la adreson de CalmWaves (`?v=…&from=aurora`). Nur ligilo, neniuj retaj petoj.

### 14 oktobro 2026 (v1.1.0)
- Nova: la nuna tono kiel WAV, QR-kodo de la sceno (ĉakro + duaŭdaj batoj + spirado) kaj la plilongigita haŝo `#chakra&beat=…&breath=…`, la fenestro "Travidebleco" (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: la haŝo de la skripto rekalkulita.

### 1.0.0 — 2026-10-12
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (fenestro "Pri", en la 11 lingvoj).

### 11 oktobro 2026 (raŭndo 7)
- Plibonigita: je la unua malfermo (sen konservita etoso) la aplikaĵo respektas la sistemajn preferojn: la "hela" etoso se la sistemo petas la helan skemon, "kontrasta" se ĝi petas pliigitan kontraston (`prefers-color-scheme` / `prefers-contrast`); la mana elekto havas prioritaton kaj estas konservata. Kontrolite: 0 malobservoj de axe-core en la hela kaj kontrasta etosoj.
- Kontrolite, ne difekto: la butono "Begin" estas kaŝita dum la tono sonas (intencita konduto; Play/Pause restas videbla) kaj reaperas ĉe paŭzo.

### 11 oktobro 2026 (raŭndo 6)
- Sekureco: CSP `script-src` sur la SHA-256-haŝo de la sola skripto, sen `'unsafe-inline'` por skriptoj (enliniaj stiloj restas permesataj).
- Aldonita: la titolo de la langeto kaj Media Session reflektas la ĉakron kaj la ludan staton; presa stilfolio.

### 11 oktobro 2026
- Korektite: la enhavo nun estas enkadrigita en orientpunktoj (`<main>`, `<footer>`), tiel ke la regulo "region" de axe-core sukcesas; 0 malobservoj ĉe 1280 kaj 360 px.
- Noto (neŝanĝita): la asocioj ĉakro–frekvenco/elemento/"senco" devenas el spiritaj tradicioj, ne el sciencaj fontoj, kiel diras la noto montrata en la aplikaĵo; la sono ne povis esti taksata aŭde en la aŭtomataj testoj.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

Aurora estas unudosiera ilo de ĉakra sono kaj meditado: sintezitaj tonoj (Web Audio), duaŭdaj batoj, gongo, spira gvidilo, aŭtomata ĉakra vojaĝo, historio de seancoj, eksporto/importo de agordoj kaj interfaco en 11 lingvoj. La preferoj estas konservataj en localStorage sub la prefikso `aurora.`; la aplikaĵo faras neniujn retajn petojn. Ĝi servas por malstreĉiĝo, ne por medicino.

Nova en 1.1.0: konservi la nunan tonon kiel stereo-16-bitan WAV (1–5 min, bildigita senrete en la foliumilo; sen gongo, sonoriloj aŭ spiraj signaloj), QR-kodo/ligilo por la nuna sceno (ĉakro + duaŭda bato + spira ŝablono), kaj la dialogo "Travidebleco". La tradukoj de la novaj ĉenoj krom EN/RO estas maŝinaj kaj ne kontrolitaj de denaskaj parolantoj.
