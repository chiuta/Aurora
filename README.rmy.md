# Aurora

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 1.4.3 · **Palutni nevdipe:** 2026-11-22

**Stari:** stabili; liga «Dikh ka» ki generatorura e frekvencienge · **Offline:** sa (bi rețeaua telaribnaske)

Iezikura e interfaćakere: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar, Català, हिन्दी, العربية**

Chakra Sound & Meditation — tonuri, binauralna bitiuri, ghid pal o ṣvasaripen thaj jekh droma maškar e ćakre, ando jekh fișieri HTML.

**Aplikacia dži'ni:** https://chiuta.github.io/Aurora/

![Fotografia e ekranosqi](screenshot.en.png)

## So si

Aurora si jekh instrumento vash o gindipe, o glaso thaj i meditacia: ćidea jekh ćakra, thaj i aplikacia kerel ando browseri jekh ton (Web Audio API) save phandlo frekvencia, jekh animime mandala, te kames binauralna bitiuri, jekh gongo, jekh zvono e intervalosqo thaj jekh ghid vash o ṣvasaripen. I aplikacia phenel ando interfața kaj si vash o ușurime thaj o gindipe, thaj kaj e frekvencie thaj e ćakre aven andar e duhovnika tradiții, na andar i medicina.

## Funcții

- Ćidipe e ćakrakoro, save informații vash i frekvencia, o elementi, i mantra, e petale, o solfeđo, o «simțipe» thaj o ton.
- Kerdipe e tonosqo, kontrolo e glasosqo, reverbo, aver glaso vash e semne, o ton thaj o gongo; gongo sar kamel.
- Binauralna bitiuri (si mištes te ovel slușalka), save presetura Delta 2 Hz, Theta 6 Hz, Alpha 10 Hz thaj avre.
- Sesia save lašo vrama so šaj ladžardol; «Droma pal e ćakre» (jekh automata droma maškar e ćakre), opții: automato echilibrio, e transpersonalna ćakre ando (9 ćakre ando than e 7), kuć ladžardo (andar o kapo ži ko koren), zvono e intervalosqo.
- Ghid vash o ṣvasaripen save modelurá so šaj ćidel pes thaj semne kana ladžarel i faza.
- Afirmacie te dikhel pes tala i mandala (sar kamel), simplo režimo (garudol e butjarne kontrolura), zen/pherdo ekrano režimo, ekrano so ačhel avrado (Wake Lock, kaj si ustuvdo).
- Istoria e palutne sesienqiri, presetura, tema.
- Fereastra «Practici Gateway», jekh fereastra e scurtăturenqiri thaj jekh tutorialo vash o ṣvasaripen.
- Eksporto / importo / resetipe e setărilenqoro (fișieri JSON).
- O titlu e tabosqo sikavel «▶ ćakra · frekvencia» kana si o ton, thaj e metadate Media Session (titlu, play/pauza) si thode lokalno vash e sistemakere kontrolura, kaj o browseri len sikavel.
- Tipărime: o stilo vash o tipărime ačharel numai o titlu, i afirmacia thaj i fișa e alosardi ćakrakiri, thaj e notițe vash e drepturi thaj e avertismenturi, bi butoane.
- Interfața ando 11 iezikura: angliko, romanes, spaniko, frenćiko, italiano, portugaliko, nemćiko, ungriko, katalano, hindi, arabiko.

## Neve funcții (1.1.0)

- **O ton akanutno sar fișieri WAV** (panou «Tone», secția «Audio file», garudo ando simplo režimo): ćidea i lungimea (1, 2, 3 vaj 5 minuturi) thaj i aplikacia kerel, cu `OfflineAudioContext`, o isto ton sar o so ruminel (o isto oscilatori, filtro thaj LFO), thaj e binauralna bitiuri te si aktivne, cu o reverbo akanutno. Rezultato: stereo WAV, 16 biți, 32 kHz, normalizime ži ko −1 dBFS, cu fade-in e 1,5 s thaj fade-out e ~2,5 s; anavkerdo sar `aurora-heart-639hz-binaural6.wav`. **Nai** ande o gongo, o zvono e intervalosqo thaj e semne e ṣvasaripnaskere. E 5 minuturi len ~38 MB thaj keren pes ando memoria (pe phurane telefonura šaj te na kerel pes: atunči i aplikacia phenel kaj o browseri na šaja te kerel o fișieri). O reverbo lel jekh impulso sar-avri, aj ako duj fișiere kerde jekh palal aver naj bit-pe-bit jekh.
- **QR kodo e scenakoro** (panou «Session», «QR code of this scene»): o kodo ćidel i publika adresa (`https://chiuta.github.io/Aurora/`, vaj kodi e akanutne pagina te si dini pe HTTPS) thaj jekh hash `#<chakra>&beat=<2|6|10>&breath=<pattern>`. Kana phundrol pes, e ćakra, e binauralna bitiuri (te i liga lenpe manđel) thaj o model e ṣvasaripnaskoro si thode; e valori so na džanel pes si ignorime. I liga šaj te kopiisarel pes. O model «custom» nai ando liga (na šaj te sikavel pes). Kerdo lokalno; sikavel pes numai cu o modulo QR.
- **Transparența** thaj **backup `.fff.json`** (dab pe versia ando prozoro «About»): o standardno prozoro «bi sinurja» cu i rețea (0 avrutne telaribena), e cheile `aurora.*`, e permisii thaj o SHA-256; o backup so šaj te kriptuisarel pes ćidel sa e setări.

E neve teksturi si ando 11 iezikura e aplikaciakere (EN, RO, ES, FR, IT, PT, DE, HU, CA, HI, AR); e prevoduri avrenqe sar EN/RO si kerde mašinaha thaj **na si dikhle katar manuša so vorbin kodo iezik sar dajako**.

## O kitu «fff-kit»

Modulura ćepime ando `index.html`: `core`, `label`, `bundle`, `qr`. O prozoro «Transparency» e kitosqo si ando 8 iezikura (RO, EN, FR, IT, ES, PT, HU, DE); kana i aplikacia si ando CA, HI vaj AR, ikljol ando angliko. Bi kitosqo, i aplikacia kerel buti isto, numai bi butoni QR.

## Testurá

`node tests/fff-r8.test.mjs` (Playwright, rețea phandli): o fișieri WAV si čhutno tele thaj analizime spektralno ando testo (header, lungimea, nivelo, vurfo ki frekvencia e ćakrakiri, L=220 Hz thaj R=220+beat Hz vash o binauralno), i scena si kodime ando QR kodo, dekodime palpale thaj phundrado pale ando čisto pagina, 9 iezikura (cu o RTL arabiko), axe-core 0 violacie pe 3 teme thaj ando modalo, 360 px, bi kitosqo.

## Ghidi e manušesqo

1. Phundra i pagina thaj genen i angluni notița; dab «Got it» (vaj o ekvivalento ando alosardo iezik). Ki angluni pherdi phundrol pes jekh ghid vash o bun avilan («Welcome» / «Begin»).
2. Ćida o iezik cu o buton e iezikosqo ando header vaj dab `L` te džal ko aver.
3. Ćida jekh ćakra (e sagetile Opre/Tele paruven i ćakra).
4. Dab Space te starisarel/te ačhavel o ton; `G` marel o gongo.
5. Aranžin o glaso cu `+` / `-` vaj katar e kontrolura «Volume», «Reverb», «Tone volume», «Gong volume».
6. Vash e binauralna bitiuri, phundra i secția «Binaural beats», ćida «Beat» thaj kuče slușalka.
7. Vash o ṣvasaripen, ćida jekh model katar «Breathing»; `B` džal ko aver model; `?` phundrol o ghid e ṣvasaripnaskoro.
8. Ando «Session» thod i «Duration» thaj, te kames, «Chakra journey».
9. Escape phandel e prozora thaj nikljol andar o zen režimo.
10. Rakhipe e datenqoro: «Export settings» čhuvel tele `aurora-settings.json`; «Import settings» pale ladel les; «Reset to defaults» boldel pale e valori anglal.

## Avertisment

Gindipe/ușurime, na medicinako. E ćakre, e frekvencie phandle lenca thaj e «sunetura sastarde» aven andar e duhovnika tradiții thaj nai len nijekh stiinčifiko dokaz; nai bući dovada kaj varesave frekvencie sastaren nasvalimata vaj kaj e binauralna bitiuri paruven pe patjivalo drom i stari e godjakoro. Na ulavel o medicinako sfato. I aplikacia sikavel kado avertisment ki angluni pherdi, ando «About» thaj ando piciorul e paginakoro.

## Privatnost thaj rețea

- **Lokalno rakhipe:** `localStorage`, sa e cheile cu o prefixo `aurora.` (iezik, tema, glasura, alosarde vash e sesie, presetura, istoria, semne kaj e notițe si dikhle). Te si phandlo o rakhipe, i aplikacia sikavel jekh avertisment.
- **Rețea:** ando kodo e aplikaciakoro nai `fetch`, CDN, skriptura vaj avrutne resursurá so ladon pes korkori; na arakhlem nijekh analitika. O glaso si kerdo lokalno.
- I aplikacia ćidel jekh referința ando tekstu pal o Centro AmaneSer (amaneser.ro) ando notița «About», bi te ladel resursurá katar odoj.

## Te mukhes lokalno / offline

Ladin tele o `index.html` thaj phundra les ando browseri. Na kamel internetosqo te kerel buti. Na kamel server.

## Dikh ka: generatorura e frekvencienge (2026-10-27)

Ando Setări, tala o buton CalmWaves, jekh cini rig «See also» (8 iezikura; ca/hi/ar sikaven o angliko tekstu) ligil ki [Frequency Laboratory](https://chiuta.github.io/FrequencyLaboratory/) thaj ki [generator-frecvente](https://chiuta.github.io/generator-frecvente/): len kerena sa-so frekvencia, a Aurora del e tonuri e ćakrenqe, e binauralna bitiuri thaj o ghid vash o ṣvasaripen. Numai ligi; bi rețeaua telaribnaske. E aplikacie **na si jekhinde** thaj nijekh modulo na si thodo.

## Licenca

MIT vash o kodo thaj i struktura e aplikaciakiri — dikh o fișieri `LICENSE`. Sa e bibliotekie e trito palal so si ando fișieri ačhaven pengiri licenca.

I deklaracia ikljol ando header e `index.html` thaj ando piciorul e aplikaciakoro (RO + EN).

## Drepturi thaj atribuirea

- **O kotor e autoresqoro:** o kodo, e teksturi thaj o dizajni e aplikaciakoro (Alexio — Alexandru-Ionuț Chiuță). Sa-savi licenca deklarime pale avela te ovel numai pe kava kotor.
- **E trite / inspiracia:** i aplikacia si inspirime katar i practica e sunetosqi vash o ușurime (p.ex. o Centro AmaneSer, amaneser.ro — na ladon pes resursurá katar odoj) thaj lel sama e practica «Gateway» (Monroe Institute). Si jekh nezavisno proiekto; na phenel nijekh afiliere vaj aprobare katar lende thaj na reprezentil i oficiali pozicia nijekhe organizaciakiri.
- E drepturi ando materialura thaj anava e tritenqe si e lengere stăpânurenqe.
- **Koreksia / thodipe avri:** te san stăpânos e drepturenqoro vaj manuš so si phendo thaj kames koreksia vaj thodipe avri, ćhin ko alexio@trom.tf; dasa jeno ando 7 džives.

*Drepturi thaj atribuirea:* o kodo, e teksturi thaj o dizajni si e autoresqe; sa-savi licenca deklarime pale si numai vash kava kotor. Inspiracie/phenipa (Centrul AmaneSer, Monroe Institute «Gateway») na phenen nijekh afiliere vaj aprobare; e drepturi ando materialura thaj anava e tritenqe si e lengere stăpânurenqe. Stăpânurá e drepturenqe vaj e manuša so si phende: ćhin ko alexio@trom.tf vash koreksia vaj thodipe avri; dasa jeno ando 7 džives.

## Audito

Audito: 2026-10-10 — dikhlo cu Playwright thaj axe-core; CSP `default-src 'none'` dino sigurno; nijekh `fetch`/CDN. Runda 3 (2026-10-11): deklaracia e licencakiri na deklarime + «Drepturi thaj atribuirea» ande aplikacia thaj README. Sikhado: orizontalno depașire pe mobila, anava dikhle vash e butoane e ćakrenqe; thodo jekh permanento avertisment ando piciorul. Runda 2 (2026-10-11): meta descriptia pale ćhindi (bi «healing»: instrumento vash o ușurime, na vash sastipe); `<html lang>` si akana nevdino kana paruvel pes o iezik.

## Istoria / Changelog

- 1.3.7 — 2026-10-23: paritato i18n: thodo i etiketa `chakraNav` so našti vash o katalano, hindi thaj arabiko; i chei `cwBtn` (pherdi ando runtime vash sa e iezikura) si dokumentime sar eksceptia ando `fff.config.json`
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: ținte vash o atingipe thaj minimo mărimea e tekstosqi; ținte/teksto sikhade
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iteracie, protekcia anti-clickjacking
- 1.3.3 — 2026-10-22: E etikete e ćakrenqe, e semne e paneluri thaj e etikete e metadatenqe lena teksto kaj si bar 12 px; ținte vash o atingipe bar 24 px (kutii, lige ando piciorul).

- 1.3.2 — 2026-10-22: **sikhado**: o anav lašo vash o alosaripe e ćakrakoro akana sikhlol pal o iezik e interfaćakoro.
### 1.3.1 — 2026-10-22
- O nemćiko thaj o ungriko si akana cu prevodime anava e ćakrenqe, elementura, afirmacie, deskrierea thaj simțiri (inkă sikavenas pes ando angliko).

### 19 oktobri 2026 (v1.2.0)
- Buton «Ambient version in CalmWaves» (nevo tabo): del o skopo (sovipe/ușurime/koncentrare pal o binauralno bitiu, «meditacia» bi binauralno), i lungimea thaj i frekvencia e ćakrakiri ando adresa CalmWaves (`?v=…&from=aurora`). Numai liga, bi telaribena ki rețea.

### 14 oktobri 2026 (v1.1.0)
- Nevo: o ton akanutno sar WAV, QR kodo e scenakoro (ćakra + binauralna bitiuri + ṣvasaripen) thaj o hash baro `#chakra&beat=…&breath=…`, o prozoro «Transparency» (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: o hash e skriptosqo pale kalkulime.

### 1.0.0 — 2026-10-12
- I versia thaj i data e palutne nevdipnaskiri sikavel pes ande aplikacia (prozoro «About», ando 11 iezikura).

### 11 oktobri 2026 (runda 7)
- Šukardo: ki angluni phundripe (bi tema rakhli) i aplikacia respektil e sistemakere alosaripa: tema «light» te o sistemo manđel svetlo schema, «contrast» te manđel zorales kontrasto (`prefers-color-scheme` / `prefers-contrast`); o alosaripe e vastesqo si majbaro thaj rakhel pes. Dikhlo: 0 violacie axe-core ando svetlo thaj ando kontrasto tema.
- Dikhlo, na si defekto: o buton «Begin» si garudo kana ruminel o ton (kamlo funcționare; Play/Pause ačhel dikhlo) thaj pale ikljol ki pauza.

### 11 oktobri 2026 (runda 6)
- Siguranca: CSP `script-src` pe SHA-256 hash e jekhe skriptosqo, bi `'unsafe-inline'` vash e skripturá (e stiluri ando rând ačhen alowde).
- Thodo: o titlu e tabosqo thaj Media Session sikaven i ćakra thaj i stari e ruminipnaskiri; stilo vash o tipărime.

### 11 oktobri 2026
- Sikhado: o kontinutu si akana ando landmarkuri (`<main>`, `<footer>`), te perel i regula axe-core «region»; 0 violacie pe 1280 thaj 360 px.
- Notița (bi paruvipe): e asocierea ćakra–frekvencia/element/«simțipe» aven andar e duhovnika tradiții, na andar stiinčifiko izvora, sar phenel i notița ande aplikacia; o glaso našti dikhlo ko kan ande automatika testurá.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

Aurora si jekh instrumento ando jekh fișieri vash o glaso thaj i meditacia e ćakrenqiri: sintetizime tonuri (Web Audio), binauralna bitiuri, gongo, ghid vash o ṣvasaripen, automata droma maškar e ćakre, istoria e sesienqiri, eksporto/importo e setărilenqoro thaj interfața ando 11 iezikura. E preferințe rakhen pes ando localStorage cu o prefixo `aurora.`; i aplikacia na kerel rețea telaribena. Si vash o ușurime, na vash i medicina.

Nevo ando 1.1.0: rakhipe e tonosqo akanutno sar stereo 16-biți WAV (1–5 min, kerdo offline ando browseri; bi gongo, zvonura vaj semne e ṣvasaripnaskere), jekh QR kodo/liga vash i akanutni scena (ćakra + binauralno bitiu + model e ṣvasaripnaskoro) thaj o dialogo «Transparency». E prevoduri avrenqe sar EN/RO vash e neve rigi si kerde mašinaha thaj na si dikhle katar manuša so vorbin kodo iezik sar dajako.
