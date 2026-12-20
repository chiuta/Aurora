# Aurora

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 1.4.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm; lidhje „shih edhe“ te gjeneratorët e frekuencave · **Pa lidhje (offline):** plotësisht (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar, Català, हिन्दी, العربية**

Tingull dhe meditim për çakrat — tone, ritme binaurale, një udhëzues frymëmarrjeje dhe një udhëtim nëpër çakra, në një skedar të vetëm HTML.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/Aurora/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Aurora është një mjet kontemplativ për tingull dhe meditim: zgjidhni një çakër dhe aplikacioni gjeneron në shfletues një ton (Web Audio API) me frekuencën përkatëse, një mandalë të animuar, opsionalisht ritme binaurale, një gong, një zile intervali dhe një udhëzues frymëmarrjeje. Aplikacioni deklaron në ndërfaqe se është për çlodhje dhe kontemplim, dhe se frekuencat dhe çakrat vijnë nga traditat shpirtërore, jo nga mjekësia.

## Veçoritë

- Zgjedhja e çakrës me informacion mbi frekuencën, elementin, mantrën, petalet, solfeggion, „shqisën“ dhe tonin.
- Gjenerimi i tonit, kontrolli i volumit, reverb, volume të veçanta për sinjalet, tonin dhe gongun; gong sipas kërkesës.
- Ritme binaurale (rekomandohen kufje), me paravendosje Delta 2 Hz, Theta 6 Hz, Alpha 10 Hz dhe të tjera.
- Seancë me kohëzgjatje të rregullueshme; „Udhëtimi nëpër çakra“ (një udhëtim automatik nëpër çakra), opsione: ekuilibrim automatik, përfshirë çakrat transpersonale (9 çakra në vend të 7), renditje zbritëse (nga kurora te rrënja), zile intervali.
- Udhëzues frymëmarrjeje me modele të zgjedhshme dhe sinjale në ndryshimet e fazave.
- Afirmime të shfaqura nën mandalë (opsionale), mënyra e thjeshtë (fsheh kontrollet e avancuara), mënyra zen/ekran i plotë, ekran që mbetet ndezur (Wake Lock, ku mbështetet).
- Historiku i seancave të fundit, paravendosje, tema.
- Dritarja „Praktikat Gateway“, një dritare shkurtoresh dhe një mësim për frymëmarrjen.
- Eksport / import / rivendosje e cilësimeve (skedar JSON).
- Titulli i skedës shfaq „▶ çakra · frekuenca“ ndërsa toni luhet, dhe metadatat e Media Session (titulli, luaj/pauzë) vendosen lokalisht për kontrollet e sistemit, ku shfletuesi i shfaq.
- Printimi: fletëstili i printimit mban vetëm titullin, afirmimin dhe fletën e çakrës së zgjedhur, plus shënimet për të drejtat dhe paralajmërimin, pa butona.
- Ndërfaqe në 11 gjuhë: anglisht, rumanisht, spanjisht, frëngjisht, italisht, portugalisht, gjermanisht, hungarisht, katalanisht, hindi, arabisht.

## Veçori të reja (1.1.0)

- **Toni aktual si skedar WAV** (paneli „Toni“, seksioni „Skedar audio“, i fshehur në mënyrën e thjeshtë): zgjidhni kohëzgjatjen (1, 2, 3 ose 5 minuta) dhe aplikacioni gjeneron, me `OfflineAudioContext`, të njëjtin ton që luhet (të njëjtët oshilatorë, filtër dhe LFO), plus ritmet binaurale nëse janë aktive, me reverbin aktual. Rezultati: WAV stereo, 16-bit, 32 kHz, i normalizuar në −1 dBFS, me një fade-in 1,5 s dhe një fade-out ~2,5 s; me emër si `aurora-heart-639hz-binaural6.wav`. **Nuk përfshin** gongun, zilen e intervalit dhe sinjalet e frymëmarrjes. 5 minuta zënë ~38 MB dhe gjenerohen në memorie (në telefona të vjetër mund të dështojë: aplikacioni atëherë njofton se shfletuesi nuk e gjeneroi dot skedarin). Reverbi përdor një impuls të rastësishëm, ndaj dy skedarë të gjeneruar njëri pas tjetrit nuk janë identikë bit pas biti.
- **Kodi QR i skenës** (paneli „Seanca“, „Kodi QR i kësaj skene“): kodi përmban adresën publike (`https://chiuta.github.io/Aurora/`, ose atë të faqes aktuale nëse shërbehet përmes HTTPS) dhe një hash `#<chakra>&beat=<2|6|10>&breath=<pattern>`. Gjatë hapjes zbatohen çakra, ritmet binaurale (nëse lidhja i kërkon) dhe modeli i frymëmarrjes; vlerat e panjohura shpërfillen. Lidhja mund të kopjohet gjithashtu. Modeli „i personalizuar“ nuk përfshihet në lidhje (nuk mund të përfaqësohet). Gjenerohet lokalisht; shfaqet vetëm me modulin QR.
- **Transparenca** dhe **kopja rezervë `.fff.json`** (shtypni versionin në dritaren „Rreth aplikacionit“): dritarja standarde „pa kufij“ me rrjetin (0 kërkesa të jashtme), çelësat `aurora.*`, lejet dhe SHA-256; kopja rezervë e enkriptueshme përfshin të gjitha cilësimet.

Tekstet e reja janë në 11 gjuhët e aplikacionit (EN, RO, ES, FR, IT, PT, DE, HU, CA, HI, AR); përkthimet përveç EN/RO janë të bëra nga makina dhe **nuk janë kontrolluar nga folës nativë**.

## Paketa „fff-kit“

Module të ngjitura në `index.html`: `core`, `label`, `bundle`, `qr`. Dritarja „Transparenca“ e paketës ka 8 gjuhë (RO, EN, FR, IT, ES, PT, HU, DE); kur aplikacioni është në CA, HI ose AR, shfaqet në anglisht. Pa paketën, aplikacioni funksionon njësoj, por pa butonin QR.

## Teste

`node tests/fff-r8.test.mjs` (Playwright, rrjeti i bllokuar): skedari WAV shkarkohet dhe analizohet spektralisht në test (koka, kohëzgjatja, niveli, kulmi në frekuencën e çakrës, L=220 Hz dhe R=220+beat Hz për binaural), skena kodohet në një kod QR, dekodohet përsëri dhe rihapet në një faqe të pastër, 9 gjuhë (përfshirë arabishten RTL), axe-core 0 shkelje në 3 temat dhe në dritaren modale, 360 px, pa paketën.

## Udhëzues përdoruesi

1. Hapni faqen dhe lexoni shënimin fillestar; shtypni „Got it“ (ose ekuivalentin në gjuhën e zgjedhur). Në ekzekutimin e parë shfaqet një udhëzues mirëseardhjeje („Welcome“ / „Begin“).
2. Zgjidhni gjuhën me butonin e gjuhës në krye ose shtypni `L` për të kaluar te tjetra.
3. Zgjidhni një çakër (shigjetat Lart/Poshtë ndryshojnë çakrën).
4. Shtypni Space për të nisur/ndalur tonin; `G` godet gongun.
5. Rregulloni volumin me `+` / `-` ose nga kontrollet „Volume“, „Reverb“, „Tone volume“, „Gong volume“.
6. Për ritme binaurale, hapni seksionin „Binaural beats“, zgjidhni „Beat“ dhe përdorni kufje.
7. Për frymëmarrje, zgjidhni një model nga „Breathing“; `B` kalon te modeli tjetër; `?` hap udhëzuesin e frymëmarrjes.
8. Te „Session“ vendosni „Duration“ dhe, nëse dëshironi, „Chakra journey“.
9. Escape mbyll dritaret dhe del nga mënyra zen.
10. Ruajtja e të dhënave: „Export settings“ shkarkon `aurora-settings.json`; „Import settings“ e ngarkon përsëri; „Reset to defaults“ kthen vlerat e parazgjedhura.

## Paralajmërim

Përmbajtje kontemplative/çlodhëse, jo mjekësore. Çakrat, frekuencat e lidhura dhe „tingujt shëndetësues“ vijnë nga traditat shpirtërore dhe nuk kanë vlerësim shkencor; nuk ka prova të forta se disa frekuenca trajtojnë sëmundje ose se ritmet binaurale ndryshojnë në mënyrë të besueshme gjendjen e trurit. Nuk zëvendëson këshillën mjekësore. Aplikacioni e shfaq këtë paralajmërim në ekzekutimin e parë, te „Rreth aplikacionit“ dhe në fund të faqes.

## Privatësia dhe rrjeti

- **Ruajtja lokale:** `localStorage`, të gjithë çelësat me prefiksin `aurora.` (gjuha, tema, volumet, preferencat e seancës, paravendosjet, historiku, shenja që shënimet janë parë). Nëse ruajtja është e bllokuar, aplikacioni shfaq një paralajmërim.
- **Rrjeti:** në kodin e aplikacionit nuk ka `fetch`, CDN, skripte ose burime të jashtme të ngarkuara automatikisht; nuk gjeta asnjë analitikë. Tingulli sintetizohet lokalisht.
- Aplikacioni përmban një referencë tekstuale te Qendra AmaneSer (amaneser.ro) në shënimin „Rreth aplikacionit“, pa ngarkuar burime nga aty.

## Ekzekutimi lokalisht / offline

Shkarkoni `index.html` dhe hapeni në një shfletues. Nuk i duhet internet për të punuar. Nuk nevojitet server.

## Shih edhe: gjeneratorët e frekuencave (2026-10-27)

Te Cilësimet, poshtë butonit CalmWaves, një rresht i shkurtër „Shih edhe“ (8 gjuhë; ca/hi/ar shfaqin tekstin anglisht) lidh te [Frequency Laboratory](https://chiuta.github.io/FrequencyLaboratory/) dhe [generator-frecvente](https://chiuta.github.io/generator-frecvente/): ata gjenerojnë çdo frekuencë, ndërsa Aurora ofron tonet e çakrave, ritmet binaurale dhe udhëzuesin e frymëmarrjes. Vetëm lidhje; pa kërkesa rrjeti. Aplikacionet **nuk u bashkuan** dhe nuk u shtua asnjë modul.

## Licenca

MIT për kodin dhe strukturën e aplikacionit — shihni skedarin `LICENSE`. Çdo bibliotekë e palëve të treta e përfshirë në skedar mban licencat e veta.

Deklarata shfaqet edhe në kokën e `index.html` dhe në fundin e aplikacionit (RO + EN).

## Të drejtat dhe atribuimi

- **Pjesa e autorit:** kodi, tekstet dhe dizajni i aplikacionit (Alexio — Alexandru-Ionuț Chiuță). Çdo licencë e deklaruar më vonë do të zbatohet vetëm për këtë pjesë.
- **Palë të treta / frymëzim:** aplikacioni është frymëzuar nga praktika e tingujve për çlodhje (p.sh. Qendra AmaneSer, amaneser.ro — nuk ngarkohen burime nga aty) dhe përmend praktikën „Gateway“ (Monroe Institute). Është një projekt i pavarur; nuk nënkupton asnjë lidhje ose miratim nga ana e tyre dhe nuk përfaqëson qëndrimin zyrtar të asnjë organizate.
- Të drejtat mbi materialet dhe emrat e palëve të treta u përkasin pronarëve të tyre.
- **Korrigjim / heqje:** nëse jeni mbajtës i të drejtave ose person i përmendur dhe dëshironi një korrigjim ose heqje, shkruani te alexio@trom.tf; përgjigjemi brenda 7 ditëve.

*Të drejtat dhe atribuimi:* kodi, tekstet dhe dizajni janë të autorit; çdo licencë e deklaruar më vonë vlen vetëm për atë pjesë. Frymëzimet/përmendjet (Centrul AmaneSer, Monroe Institute „Gateway“) nuk nënkuptojnë lidhje ose miratim; të drejtat mbi materialet dhe emrat e palëve të treta u përkasin pronarëve të tyre. Mbajtësit e të drejtave ose personat e përmendur: shkruani te alexio@trom.tf për korrigjim ose heqje; përgjigjemi brenda 7 ditëve.

## Auditimi

Auditim: 2026-10-10 — verifikuar me Playwright dhe axe-core; CSP `default-src 'none'` i konfirmuar; pa `fetch`/CDN. Raundi 3 (2026-10-11): deklaratë për licencë të padeklaruar + „Të drejtat dhe atribuimi“ në aplikacion dhe README. Rregulluar: tejmbushje horizontale në celular, emra të aksesueshëm për butonat e çakrave; shtuar një paralajmërim i përhershëm në fund. Raundi 2 (2026-10-11): përshkrimi meta u riformulua (pa „shërim“: një mjet çlodhjeje, jo trajtim); `<html lang>` përditësohet tashmë kur ndryshon gjuha.

## Historiku / Regjistri i ndryshimeve

- 1.3.7 — 2026-10-23: barazi i18n: u shtua etiketa që mungonte `chakraNav` për katalanishten, hindishten dhe arabishten; çelësi `cwBtn` (plotësuar gjatë ekzekutimit për të gjitha gjuhët) dokumentohet si përjashtim te `fff.config.json`
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes/teksti u rregulluan
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 përsëritje, mbrojtje kundër clickjacking
- 1.3.3 — 2026-10-22: Etiketat e çakrave, këshillat e paneleve dhe etiketat e metadatave përdorin tekst prej të paktën 12 px; objektivat e prekjes prej të paktën 24 px (kutitë e zgjedhjes, lidhjet e fundit).

- 1.3.2 — 2026-10-22: **rregullim**: emri i aksesueshëm i zgjedhësit të çakrës tani ndjek gjuhën e ndërfaqes.
### 1.3.1 — 2026-10-22
- Gjermanishtja dhe hungarishtja tani kanë emra çakrash, elementë, afirmime, përshkrime dhe shqisa të përkthyera (po shfaqnin ende anglisht).

### 19 tetor 2026 (v1.2.0)
- Butoni „Version ambient në CalmWaves“ (skedë e re): kalon qëllimin (gjumë/çlodhje/përqendrim sipas ritmit binaural, „meditim“ pa binaural), kohëzgjatjen dhe frekuencën e çakrës në adresën e CalmWaves (`?v=…&from=aurora`). Vetëm lidhje, pa kërkesa rrjeti.

### 14 tetor 2026 (v1.1.0)
- E re: toni aktual si WAV, kodi QR i skenës (çakra + ritme binaurale + frymëmarrje) dhe hash-i i zgjeruar `#chakra&beat=…&breath=…`, dritarja „Transparenca“ (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hash-i i skriptit u rillogarit.

### 1.0.0 — 2026-10-12
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (dritarja „Rreth aplikacionit“, në 11 gjuhë).

### 11 tetor 2026 (raundi 7)
- Përmirësuar: në hapjen e parë (pa temë të ruajtur) aplikacioni respekton preferencat e sistemit: tema „e çelët“ nëse sistemi kërkon skemën e çelët, „kontrast“ nëse kërkon kontrast të rritur (`prefers-color-scheme` / `prefers-contrast`); zgjedhja manuale ka përparësi dhe mbahet. Verifikuar: 0 shkelje axe-core në temat e çelët dhe me kontrast.
- Verifikuar, nuk është defekt: butoni „Begin“ fshihet ndërsa toni luhet (sjellje e synuar; Luaj/Pauzë mbetet i dukshëm) dhe shfaqet përsëri në pauzë.

### 11 tetor 2026 (raundi 6)
- Siguria: CSP `script-src` mbi hash-in SHA-256 të skriptit të vetëm, pa `'unsafe-inline'` për skriptet (stilet inline mbeten të lejuara).
- Shtuar: titulli i skedës dhe Media Session pasqyrojnë çakrën dhe gjendjen e luajtjes; fletëstil printimi.

### 11 tetor 2026
- Rregulluar: përmbajtja tani është e kornizuar në pika referimi (`<main>`, `<footer>`), në mënyrë që rregulli axe-core „region“ të kalojë; 0 shkelje në 1280 dhe 360 px.
- Shënim (i pandryshuar): lidhjet çakra–frekuencë/element/„shqisë“ vijnë nga traditat shpirtërore, jo nga burime shkencore, siç thotë shënimi i shfaqur në aplikacion; tingulli nuk mund të vlerësohej me vesh në testet e automatizuara.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

Aurora është një mjet me një skedar të vetëm për tingull dhe meditim të çakrave: tone të sintetizuara (Web Audio), ritme binaurale, gong, udhëzues frymëmarrjeje, udhëtim automatik nëpër çakra, historik seancash, eksport/import cilësimesh dhe ndërfaqe në 11 gjuhë. Preferencat ruhen në localStorage nën prefiksin `aurora.`; aplikacioni nuk bën kërkesa rrjeti. Është për çlodhje, jo për mjekësi.

E re në 1.1.0: ruajtja e tonit aktual si WAV stereo 16-bit (1–5 min, e renderuar offline në shfletues; pa gong, zila dhe sinjale frymëmarrjeje), një kod QR/lidhje për skenën aktuale (çakra + ritëm binaural + model frymëmarrjeje) dhe dialogu „Transparenca“. Përkthimet e vargjeve të reja përveç EN/RO janë të bëra nga makina dhe nuk janë kontrolluar nga folës nativë.
