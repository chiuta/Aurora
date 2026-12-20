# Aurora

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 1.4.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis; vide etiam nexum ad generatores frequentiarum · **Sine rete:** plene (nullae petitiones retis)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar, Català, हिन्दी, العربية**

Sonus Chakrarum et Meditatio — soni, pulsus binaurales, dux respirationis et iter per chakras, in uno tantum fasciculo HTML.

**Applicatio in rete:** https://chiuta.github.io/Aurora/

![Screenshot](screenshot.en.png)

## Quid sit

Aurora est instrumentum contemplativum soni et meditationis: chakram eligis, et applicatio in navigatro sonum (Web Audio API) cum frequentia congruente generat, mandalam animatam, pro arbitrio pulsus binaurales, gongum, campanam intervallorum et ducem respirationis. Applicatio in interfacie declarat se ad relaxationem et contemplationem destinari, frequentias autem et chakras ex traditionibus spiritualibus, non ex medicina, oriri.

## Facultates

- Electio chakrae cum notitiis de frequentia, elemento, mantra, petalis, solfeggio, "sensu" et sono.
- Generatio soni, regulatio volumenis, reverberatio, volumina separata pro signis, sono et gongo; gongus ad nutum.
- Pulsus binaurales (auriculares commendantur), cum praeparationibus Delta 2 Hz, Theta 6 Hz, Alpha 10 Hz aliisque.
- Sessio cum duratione adaptabili; "Iter chakrarum" (transitus automaticus per chakras), optiones: aequilibratio automatica, chakras transpersonales includens (9 chakrae pro 7), ordo descendens (a corona ad radicem), campana intervallorum.
- Dux respirationis cum formis eligendis et signis in mutationibus phasis.
- Affirmationes sub mandala ostensae (pro arbitrio), modus simplex (instrumenta provecta abscondit), modus zen/plenae scaenae, scaena accensa manens (Wake Lock, ubi sustinetur).
- Historia sessionum recentium, praeparationes, thema.
- Fenestra "Praxes Gateway", fenestra compendiorum et exercitatio respirationis.
- Exportatio / importatio / restitutio optionum (fasciculus JSON).
- Titulus tabulae ostendit "▶ chakra · frequentia" dum sonus canitur, et metadata Media Session (titulus, ludere/pausa) localiter ponuntur pro regulis systematis, ubi navigator ea ostendit.
- Impressio: scheda stili impressionis solum titulum, affirmationem et paginam chakrae electae retinet, praeterea notas de iuribus et monitum, sine bullis.
- Interfacies in 11 linguis: Anglica, Romanica, Hispanica, Gallica, Italica, Lusitana, Germanica, Hungarica, Catalaunica, Hindica, Arabica.

## Novae facultates (1.1.0)

- **Sonus praesens ut fasciculus WAV** (tabula "Sonus", pars "Fasciculus audio", in modo simplici abscondita): durationem eligis (1, 2, 3 vel 5 minuta) et applicatio, per `OfflineAudioContext`, eundem sonum quem auditur generat (eosdem oscillatores, filtrum et LFO), una cum pulsibus binauralibus si activi sunt, cum reverberatione praesenti. Eventus: WAV stereo, 16-bit, 32 kHz, ad −1 dBFS normalizatus, cum introitu 1,5 s et exitu ~2,5 s; nominatus ut `aurora-heart-639hz-binaural6.wav`. **Non includit** gongum, campanam intervallorum neque signa respirationis. Quinque minuta ~38 MB occupant et in memoria generantur (in telephoniis veteribus deficere potest: applicatio tunc dicit navigatrum fasciculum generare non potuisse). Reverberatio impulsu fortuito utitur, itaque duo fasciculi continenter generati non sunt bitus ad bitum identici.
- **Codex QR scaenae** (tabula "Sessio", "Codex QR huius scaenae"): codex continet inscriptionem publicam (`https://chiuta.github.io/Aurora/`, vel paginae praesentis si per HTTPS praebetur) et hash `#<chakra>&beat=<2|6|10>&breath=<pattern>`. In aperiendo, chakra, pulsus binaurales (si nexus eos petit) et forma respirationis applicantur; valores ignoti neglegantur. Nexus etiam exscribi potest. Forma "custom" in nexu non includitur (repraesentari non potest). Localiter generatur; apparet tantum cum modulo QR.
- **Perspicuitas** et **tergum `.fff.json`** (preme versionem in fenestra "De"): fenestra norma "sine finibus" cum rete (0 petitiones externae), clavibus `aurora.*`, permissionibus et SHA-256; tergum cryptabile omnes optiones comprehendit.

Novi textus in 11 linguis applicationis exstant (EN, RO, ES, FR, IT, PT, DE, HU, CA, HI, AR); versiones praeter EN/RO machina factae sunt et **a native loquentibus non comprobatae**.

## Instrumentarium "fff-kit"

Moduli in `index.html` inserti: `core`, `label`, `bundle`, `qr`. Fenestra "Perspicuitas" instrumentarii 8 linguas habet (RO, EN, FR, IT, ES, PT, HU, DE); cum applicatio in CA, HI vel AR est, Anglice apparet. Sine instrumentario applicatio eodem modo operatur, sed sine bulla QR.

## Probationes

`node tests/fff-r8.test.mjs` (Playwright, rete interclusum): fasciculus WAV in probatione deponitur et spectraliter analysatur (caput, duratio, gradus, culmen ad frequentiam chakrae, L=220 Hz et R=220+beat Hz pro binauralibus), scaena in codicem QR codificatur, retro decodificatur et in pagina pura iterum aperitur, 9 linguae (Arabica a dextra ad sinistram inclusa), axe-core 0 violationes in 3 thematibus et in modali, 360 px, sine instrumentario.

## Manuale usus

1. Aperi paginam et lege notam initialem; preme "Got it" (vel aequivalens in lingua electa). In primo usu dux salutationis apparet ("Welcome" / "Begin").
2. Linguam elige bulla linguae in capite vel preme `L` ut ad proximam transeas.
3. Chakram selige (sagittae Sursum/Deorsum chakram mutant).
4. Preme Spatium ut sonum incipias/sistas; `G` gongum pulsat.
5. Volumen adapta per `+` / `-` vel regulis "Volume", "Reverb", "Tone volume", "Gong volume".
6. Pro pulsibus binauralibus, sectionem "Binaural beats" aperi, "Beat" elige et auriculares adhibe.
7. Pro respiratione, formam ex "Breathing" elige; `B` ad formam proximam transit; `?` ducem respirationis aperit.
8. In "Session" "Duration" statue et, si vis, "Chakra journey".
9. Escape fenestras claudit et e modo zen exit.
10. Datorum servatio: "Export settings" deponit `aurora-settings.json`; "Import settings" eum iterum onerat; "Reset to defaults" ad valores praedefinitos reducit.

## Monitum

Contentum contemplativum/relaxationis, non medicum. Chakrae, frequentiae adiunctae et "soni sanantes" ex traditionibus spiritualibus oriuntur nec validationem scientificam habent; nulla firma indicia exstant frequentias quasdam morbos curare vel pulsus binaurales statum cerebri fideliter mutare. Consilium medicum non substituit. Applicatio hoc monitum in primo usu, in "About" et in pede paginae ostendit.

## Secretum et rete

- **Repositio localis:** `localStorage`, omnes claves cum praefixo `aurora.` (lingua, thema, volumina, optiones sessionis, praeparationes, historia, signa notas visas esse). Si repositio interclusa est, applicatio monitum ostendit.
- **Rete:** in codice applicationis nullum `fetch`, CDN, scripta vel res externae sponte onerantur; nullam analyticam inveni. Sonus localiter synthetizatur.
- Applicatio textualem relationem ad Centrum AmaneSer (amaneser.ro) in nota "About" continet, sine rebus inde onerandis.

## Usus localis / sine rete

Deponere `index.html` et in navigatro aperi. Ad operandum interrete non eget. Nullus servitor necessarius est.

## Vide etiam: generatores frequentiarum (2026-10-27)

In Optionibus, sub bulla CalmWaves, brevis linea "Vide etiam" (8 linguae; ca/hi/ar textum Anglicum ostendunt) nectit ad [Frequency Laboratory](https://chiuta.github.io/FrequencyLaboratory/) et [generator-frecvente](https://chiuta.github.io/generator-frecvente/): illi quamlibet frequentiam generant, Aurora autem sonos chakrarum, pulsus binaurales et ducem respirationis praebet. Nexus tantum; nullae petitiones retis. Applicationes **non coniunctae sunt** nec ullus modulus additus est.

## Licentia

MIT pro codice et structura applicationis — vide fasciculum `LICENSE`. Bibliothecae tertiarum partium in fasciculo inclusae suas licentias retinent.

Declaratio etiam in capite `index.html` et in pede applicationis apparet (RO + EN).

## Iura et attributio

- **Pars auctoris:** codex, textus et consilium formae applicationis (Alexio — Alexandru-Ionuț Chiuță). Quaelibet licentia postea declarata ad hanc partem tantum pertinebit.
- **Tertiae partes / inspiratio:** applicatio inspiratur praxi sonorum ad relaxationem (e.g. Centrum AmaneSer, amaneser.ro — nullae res inde onerantur) et praxim "Gateway" (Monroe Institute) commemorat. Est inceptum independens; nullam affiliationem vel approbationem ab illis implicat nec positionem officialem ullius organizationis repraesentat.
- Iura in materiis et nominibus tertiarum partium dominis suis pertinent.
- **Correctio / retractatio:** si es dominus iurium vel persona commemorata et correctionem vel retractationem optas, scribe ad alexio@trom.tf; intra 7 dies respondemus.

*Iura et attributio:* codex, textus et consilium auctoris sunt; quaelibet licentia postea declarata ad eam partem tantum pertinet. Inspirationes/commemorationes (Centrul AmaneSer, Monroe Institute "Gateway") nullam affiliationem vel approbationem implicant; iura in materiis et nominibus tertiarum partium dominis suis pertinent. Domini iurium vel personae commemoratae: scribite ad alexio@trom.tf ad correctionem vel remotionem; intra 7 dies respondemus.

## Recensio

Recensio: 2026-10-10 — comprobata per Playwright et axe-core; CSP `default-src 'none'` confirmata; nullum `fetch`/CDN. Circuitus 3 (2026-10-11): declaratio licentiae non declaratae + "Iura et attributio" in applicatione et in README. Correcta: redundantia horizontalis in telephonis mobilibus, nomina accessibilia pro bullis chakrarum; additum monitum perpetuum in pede. Circuitus 2 (2026-10-11): descriptio meta reformulata (sine "healing": instrumentum relaxationis, non curationis); `<html lang>` iam renovatur cum lingua mutatur.

## Historia / Index mutationum

- 1.3.7 — 2026-10-23: paritas i18n: addita tessera `chakraNav` deficiens pro Catalaunica, Hindica et Arabica; clavis `cwBtn` (tempore operationis pro omnibus linguis impleta) ut exceptio in `fff.config.json` documentatur
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: areae tactus et magnitudo textus minima; areae tactus/textus correctae
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking
- 1.3.3 — 2026-10-22: Tesserae chakrarum, indicia tabularum et tesserae metadatorum textu saltem 12 px utuntur; areae tactus saltem 24 px (cistulae, nexus in pede).

- 1.3.2 — 2026-10-22: **correctio**: nomen accessibile selectoris chakrarum nunc linguam interfaciei sequitur.
### 1.3.1 — 2026-10-22
- Germanica et Hungarica nunc nomina chakrarum, elementorum, affirmationum, descriptionum et sensuum translata habent (adhuc Anglice ostendebant).

### 19 Octobris 2026 (v1.2.0)
- Bulla "Versio ambiens in CalmWaves" (nova tabula): finem (somnus/relaxatio/intentio secundum pulsum binauralem, "meditatio" sine binauralibus), durationem et frequentiam chakrae in inscriptionem CalmWaves transmittit (`?v=…&from=aurora`). Nexus tantum, nullae petitiones retis.

### 14 Octobris 2026 (v1.1.0)
- Novum: sonus praesens ut WAV, codex QR scaenae (chakra + pulsus binaurales + respiratio) et hash extensus `#chakra&beat=…&breath=…`, fenestra "Perspicuitas" (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hash scripti iterum computatus.

### 1.0.0 — 2026-10-12
- Versio et dies ultimae renovationis in applicatione ostenduntur (fenestra "De", in 11 linguis).

### 11 Octobris 2026 (circuitus 7)
- Emendatum: in prima apertura (sine themate servato) applicatio praeferentias systematis observat: thema "lucidum" si systema schema lucidum petit, "contrastum" si contrastum auctum petit (`prefers-color-scheme` / `prefers-contrast`); electio manualis praevalet et servatur. Comprobatum: 0 violationes axe-core in thematibus lucido et contrasto.
- Comprobatum, non defectus: bulla "Begin" dum sonus canitur abscondita est (mos intentus; Play/Pause visibilis manet) et in pausa iterum apparet.

### 11 Octobris 2026 (circuitus 6)
- Securitas: CSP `script-src` super hash SHA-256 unici scripti, sine `'unsafe-inline'` pro scriptis (stili in linea permissi manent).
- Additum: titulus tabulae et Media Session chakram et statum ludendi reflectunt; scheda stili impressionis.

### 11 Octobris 2026
- Correctum: contentum nunc in signis orientationis (`<main>`, `<footer>`) includitur, ut regula "region" axe-core transeat; 0 violationes ad 1280 et 360 px.
- Nota (immutata): associationes chakra–frequentia/elementum/"sensus" ex traditionibus spiritualibus, non ex fontibus scientificis oriuntur, sicut nota in applicatione ostensa dicit; sonus auribus in probationibus automaticis aestimari non potuit.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

Aurora est instrumentum unius fasciculi soni chakrarum et meditationis: soni synthetizati (Web Audio), pulsus binaurales, gongus, dux respirationis, iter chakrarum automaticum, historia sessionum, exportatio/importatio optionum et interfacies in 11 linguis. Praeferentiae in localStorage sub praefixo `aurora.` servantur; applicatio nullas petitiones retis facit. Ad relaxationem, non ad medicinam destinatur.

Novum in 1.1.0: sonum praesentem ut WAV stereo 16-bit servare (1–5 min, sine rete in navigatro redditum; sine gongo, campanis vel signis respirationis), codex QR/nexus pro scaena praesenti (chakra + pulsus binauralis + forma respirationis), et dialogus "Perspicuitas". Versiones novarum catenarum praeter EN/RO machina factae sunt et a native loquentibus non comprobatae.
