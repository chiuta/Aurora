# Aurora

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 1.4.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** sabit; ciliklik cenerleyicilerine «Ayrıca baqıñız» bağlantısı · **Oflayn:** tam (şebeke talapları yoq)

Yüzey tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar, Català, हिन्दी, العربية**

Chakra Sound & Meditation — tek bir HTML dosyasında tonlar, binaural urışlar, nefes rehberi ve çakralar boyunca bir yolculıq.

**Canlı ilova:** https://chiuta.github.io/Aurora/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Aurora — tefekkür, ses ve meditasiya içün bir vastadır: bir çakra saylaysıñız, ilova brauzerde alâqalı ciliklikte bir ton (Web Audio API), canlandırılğan bir mandala, istegen olsañız binaural urışlar, bir gong, aralıq çanı ve nefes rehberi cenerleyt. İlova yüzeyde bunıñ raatlanuv ve tefekkür içün olğanını, ciliklerniñ ve çakralarnıñ tıptan degil, ruhiy an'aneleriñ kelgenini bildirir.

## İmkânlar

- Ciliklik, unsur, mantra, yapraqlar, solfecio, «his» ve ton aqqında malümatlı çakra saylavı.
- Ton cenerlevi, ses idaresi, yañğırıq, işaretler, ton ve gong içün ayrı ses seviyeleri; talap ile gong.
- Binaural urışlar (qulaqlıq tevsiye etilir); Delta 2 Hz, Theta 6 Hz, Alpha 10 Hz ve diger hazır sazlavlar ile.
- Sazlanıp olğan devamlılıqlı oturım; «Çakra yolculığı» (çakralar boyunca özbaşına yolculıq), saylavlar: özbaşına muvazenelev, transpersonal çakralarnı ilâve etüv (7 yerine 9 çakra), azalğan sıra (tepeden köke), aralıq çanı.
- Saylanıp olğan kalıplar ve devre deñişikliklerinde işaretler ile nefes rehberi.
- Mandalanıñ astında kösterilgen tasdiqlar (istege bağlı), basit rejim (kelişken idarelerni gizley), zen/tam ekran rejimi, açıq qalğan ekran (Wake Lock, destekleñen yerlerde).
- Soñki oturımlarnıñ tarihı, hazır sazlavlar, tema.
- «Gateway amelleri» penceresi, qısqa yollar penceresi ve nefes öretici.
- Sazlavlarnı çıqarmaq / añlamaq / sıfırlamaq (JSON dosyası).
- Ton çalğanda sekme başlığı «▶ çakra · ciliklik» kösterir; Media Session meta malümatı (başlıq, çal/toqta), brauzer kösterken yerlerde sistema idareleri içün yerinde sazlanır.
- Basmaq: basma üslüb cedveli faqat başlıqnı, tasdiqnı ve saylanğan çakranıñ sahifesini, bundan ğayrı aqlar ve ihtar notalarını, tuğmesiz saqlay.
- 11 tilde yüzey: İngilizce, Romence, İspanyolca, Fransızca, İtalyanca, Portugalca, Almanca, Macarca, Katalanca, Hintçe, Arapça.

## Yañı imkânlar (1.1.0)

- **Cari ton WAV dosyası olaraq** («Tone» paneli, «Audio file» bölümi, basit rejimde gizli): devamlılıqnı saylaysıñız (1, 2, 3 yaki 5 daqqa) ve ilova `OfflineAudioContext` ile çalınğanı kibi ayni tonnı (ayni osilatorlar, süzgüç ve LFO'lar), faal olsa binaural urışlarnı da, cari yañğırıq ile cenerleyt. Netice: stereo WAV, 16 bit, 32 kHz, −1 dBFS'ge normallaştırılğan, 1,5 san yavaş kirüv ve ~2,5 san yavaş çıqış ile; `aurora-heart-639hz-binaural6.wav` kibi atlandırıla. Gongnı, aralıq çanını ve nefes işaretlerini **içermez**. 5 daqqa ~38 MB yer tutar ve hafızada cenerlenir (eski telefonlarda muvafaqıyetsiz ola bilir: o halda ilova brauzerniñ dosyanı cenerley almağanını bildirir). Yañğırıq tesadüfiy bir impuls qullana; şuña körä birbiriniñ ardından cenerlengen eki dosya bit-bit ayni degil.
- **Sahneniñ QR kodu** («Session» paneli, «QR code of this scene»): kod ğumumiy adresni (`https://chiuta.github.io/Aurora/` yaki HTTPS üstünden berilse cari sahifeniñ adresi) ve `#<chakra>&beat=<2|6|10>&breath=<pattern>` şeklinde bir hash ihtiva eter. Açılğanda çakra, binaural urışlar (bağlantı olarnı istese) ve nefes kalıbı tatbiq etilir; belgisiz qıymetler közge alınmay. Bağlantı ayrıca köçürilip ola. «custom» kalıbı bağlantığa kirmey (temsil etilip olmay). Yerinde cenerlenir; faqat QR modulü ile körüne.
- **Şeffaflıq** ve **`.fff.json` yedegi** («About» penceresinde versiyağa basıñız): şebekeni (0 haricî talap), `aurora.*` açarlarını, izinlerni ve SHA-256'nı köstergen standart «sıñırsız» pencere; şifrelenip olğan yedek barlıq sazlavlarnı qaplay.

Yañı metinler ilovanıñ 11 tilinde bar (EN, RO, ES, FR, IT, PT, DE, HU, CA, HI, AR); EN/RO'dan ğayrı tercimeler maşina yapımıdır ve **ana tilli adamlar tarafından teşkerilmegen**.

## «fff-kit» kiti

`index.html` içine yapıştırılğan modullar: `core`, `label`, `bundle`, `qr`. Kitniñ «Transparency» penceresi 8 tildedir (RO, EN, FR, IT, ES, PT, HU, DE); ilova CA, HI yaki AR tilinde olğanda İngilizce körüne. Kitsiz ilova ayni türlü çalışa, amma QR tuğmesi olmay.

## Sınavlar

`node tests/fff-r8.test.mjs` (Playwright, şebeke bağlı): WAV dosyası yüklenip sınavda spektral tahlil etilir (başlıq, devamlılıq, seviye, çakra cilikliğinde zirve, binaural içün L=220 Hz ve R=220+beat Hz), sahne bir QR koduna kodlanır, keri çözülir ve temiz sahifede yañıdan açılır, 9 til (oñdan solğa yazılğan Arapça da dahil), 3 temada ve pencerede axe-core 0 qaideni bozuv, 360 px, kitsiz.

## Qullanıcı rehberi

1. Sahifeni açıñız ve ilk notanı oquñız; «Got it» (yaki saylanğan tildeki mukabili) tuğmesine basıñız. İlk işletüvde qarşılama rehberi peyda ola («Welcome» / «Begin»).
2. Tilni başlıqtaki til tuğmesi ile saylañız yaki soñrakisine keçmek içün `L` tuşuna basıñız.
3. Bir çakra saylañız (Yuqarı/Aşağı oqlar çakranı deñiştire).
4. Tonnı başlatmaq/toqtatmaq içün Boşluq tuşuna basıñız; `G` gongğa ura.
5. Sesni `+` / `-` ile yaki «Volume», «Reverb», «Tone volume», «Gong volume» idarelerinden sazlañız.
6. Binaural urışlar içün «Binaural beats» bölümini açıñız, «Beat» saylañız ve qulaqlıq qullanıñız.
7. Nefes içün «Breathing» içinden bir kalıp saylañız; `B` soñraki kalıpqa keçire; `?` nefes rehberini aça.
8. «Session» içinde «Duration» sazlañız ve isteseñiz «Chakra journey» saylañız.
9. Escape pencerelerni yapa ve zen rejiminden çıqa.
10. Malümat saqlav: «Export settings» `aurora-settings.json` dosyasını yükley; «Import settings» onı yañıdan yükley; «Reset to defaults» ög qıymetlerge qaytara.

## İhtar

Tefekkür/raatlanuv mazmunıdır, tıbbiy degil. Çakralar, alâqalı cilikler ve «şifa sesleri» ruhiy an'anelerden kele ve ilmiy tasdiqı yoq; belli ciliklerniñ hastalıqlarnı davalağanına yaki binaural urışlarnıñ beyin vaziyetini ışanç ile deñiştirgenine dair sağlam delil yoq. Tıbbiy tevsiyeniñ yerini tutmay. İlova bu ihtarnı ilk işletüvde, «About» içinde ve sahife altlığında kösterir.

## Mahremiyet ve şebeke

- **Yerli saqlav:** `localStorage`, barlıq açarlar `aurora.` öñ ekli ile (til, tema, ses seviyeleri, oturım tercihleri, hazır sazlavlar, tarih, notalarnıñ körülgenini bildirgen bayraqlar). Saqlav bağlı olsa, ilova bir ihtar kösterir.
- **Şebeke:** ilovanıñ kodunda `fetch`, CDN, skriptler yaki özbaşına yüklenilgen haricî qaynaqlar yoq; hiç bir analitika tapmadım. Ses yerinde sintezlenir.
- İlova «About» notasında AmaneSer Merkezine (amaneser.ro) metin şeklinde bir işaret ihtiva eter, oradan qaynaq yüklenmey.

## Yerinde / oflayn çalıştırmaq

`index.html` dosyasını yükleñiz ve brauzerde açıñız. Çalışmaq içün internet kerek degil. Server kerek degil.

## Ayrıca baqıñız: ciliklik cenerleyicileri (2026-10-27)

Sazlavlarda, CalmWaves tuğmesiniñ astında qısqa bir «See also» satırı (8 til; ca/hi/ar İngilizce metnini kösterir) [Frequency Laboratory](https://chiuta.github.io/FrequencyLaboratory/) ve [generator-frecvente](https://chiuta.github.io/generator-frecvente/) sahifelerine bağlana: olar istegen ciliklikni cenerley; Aurora ise çakra tonlarını, binaural urışlarnı ve nefes rehberini teklif eter. Faqat bağlantılar; şebeke talapları yoq. İlovalar **birleştirilmedi** ve hiç bir modul qoşulmadı.

## Lisenziya

İlovanıñ kodu ve yapısı içün MIT — `LICENSE` dosyasına baqıñız. Dosyağa kirgizilgen üçünci taraf kitaphaneleri öz lisenziyalarını saqlay.

Bu bayanat ayrıca `index.html` başlığında ve ilovanıñ altlığında (RO + EN) bar.

## Aqlar ve menbalıq

- **Müellifniñ payı:** ilovanıñ kodu, metinleri ve dizaynı (Alexio — Alexandru-Ionuț Chiuță). Soñra bildirilecek her lisenziya faqat bu paya tatbiq etilir.
- **Üçünci taraflar / ilham:** ilova raatlanuv içün ses amelinden (meselâ AmaneSer Merkezi, amaneser.ro — oradan hiç bir qaynaq yüklenmey) ilham ala ve «Gateway» amelini (Monroe Enstitusı) añdıra. Bu müstaqil bir proyekttir; olar tarafından hiç bir bağlantı yaki tasdıq añlatmay ve hiç bir teşkilâtnıñ resmiy fikirini temsil etmey.
- Üçünci taraf materialları ve adlardaki aqlar öz saiplerine aittir.
- **Tüzetüv / çıqarıv:** eger aq saibi yaki añılğan şahıs olsañız ve tüzetüv yaki çıqarıv isteseñiz, alexio@trom.tf adresine yazıñız; 7 kün içinde cevap bereriz.

*Aqlar ve menbalıq:* kod, metinler ve dizayn müellifke aittir; soñra bildirilecek her lisenziya faqat o paya tatbiq etilir. İlham/añuvlar (Centrul AmaneSer, Monroe Institute «Gateway») bağlantı yaki tasdıq añlatmay; üçünci taraf materialları ve adlardaki aqlar öz saiplerine aittir. Aq saipleri yaki añılğan şahıslar: tüzetüv yaki çıqarıv içün alexio@trom.tf adresine yazıñız; 7 kün içinde cevap bereriz.

## Denetim

Denetim: 2026-10-10 — Playwright ve axe-core ile tasdıqlandı; CSP `default-src 'none'` tasdıqlandı; `fetch`/CDN yoq. 3-nci devre (2026-10-11): bildirilmegen lisenziya bayanatı + ilovada ve README'de «Aqlar ve menbalıq». Tüzetildi: telefonlarda ufuqiy taşuv, çakra tuğmeleri içün erişilir adlar; altlıqqa daimiy ihtar qoşuldı. 2-nci devre (2026-10-11): meta tasvir yañıdan yazıldı («healing» olmadan: bir davalav degil, bir raatlanuv vastası); `<html lang>` til deñişkende endi yañartıla.

## Tarih / Deñişiklikler jurnalı

- 1.3.7 — 2026-10-23: i18n paritesi: Katalanca, Hintçe ve Arapça içün eksik `chakraNav` yarlığı qoşuldı; `cwBtn` açarı (barlıq tiller içün çalışuv vaqtında toldırıla) `fff.config.json` içinde bir istisna olaraq belgelendi
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: tuqunuv maqsatları ve eñ az metin ölçüsi; tuqunuv maqsatları/metin tüzetildi
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 tekrarlav, clickjacking'ge qarşı qorçalav
- 1.3.3 — 2026-10-22: Çakra yarlıqları, panel işaretleri ve meta malümat yarlıqları eñ az 12 px metin qullana; tuqunuv maqsatları eñ az 24 px (bayraqcıqlar, altlıq bağlantıları).

- 1.3.2 — 2026-10-22: **tüzetüv**: çakra saylağıçınıñ erişilir adı endi yüzey tilini taqip eter.
### 1.3.1 — 2026-10-22
- Almanca ve Macarca endi tercime etilgen çakra adlarına, unsurlarğa, tasdiqlarğa, tasvirlerge ve hislerge saip (evelki İngilizce körüne edi).

### 19 Ekim 2026 (v1.2.0)
- «Ambient version in CalmWaves» tuğmesi (yañı sekme): maqsatnı (binaural urışqa köre uyqu/raatlanuv/diqqat, binaural olmadan «meditasiya»), devamlılıqnı ve çakra cilikliğini CalmWaves adresine ulaştıra (`?v=…&from=aurora`). Faqat bağlantı, şebeke talapları yoq.

### 14 Ekim 2026 (v1.1.0)
- Yañı: WAV olaraq cari ton, sahneniñ QR kodu (çakra + binaural urışlar + nefes) ve kenişletilgen `#chakra&beat=…&breath=…` hash'ı, «Transparency» penceresi (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: skript hash'ı yañıdan esaplandı.

### 1.0.0 — 2026-10-12
- Versiya ve soñki yañartuv tarihı ilovada kösterile («About» penceresi, 11 tilde).

### 11 Ekim 2026 (7-nci devre)
- Yahşılandırıldı: ilk açılışta (saqlanğan tema olmasa) ilova sistema tercihlerine uya: sistema yaruq şema istese «light» tema, çoğaytılğan zıtlıq istese «contrast» (`prefers-color-scheme` / `prefers-contrast`); qolnen yapılğan saylav ög efendi ola ve saqlana. Teşkerildi: yaruq ve zıt temalarda 0 axe-core bozuv.
- Teşkerildi, kemlik degil: «Begin» tuğmesi ton çalğanda gizlidir (qasıt etilgen vaziyet; Play/Pause körünip qala) ve toqtatqanda yañıdan peyda ola.

### 11 Ekim 2026 (6-ncı devre)
- Emniyet: yalıñız skriptniñ SHA-256 hash'ına tayanğan CSP `script-src`, skriptler içün `'unsafe-inline'` olmadan (içki üslüplerge izin berilmekte devam eter).
- Qoşuldı: sekme başlığı ve Media Session çakranı ve çalğan vaziyetini aksettire; basma üslüb cedveli.

### 11 Ekim 2026
- Tüzetildi: mazmun endi yol körsetkiçleri (`<main>`, `<footer>`) ile çerçevelendi; şuña köre axe-core «region» qaidesi keçe; 1280 ve 360 px'te 0 bozuv.
- Not (deñişmegen): çakra–ciliklik/unsur/«his» eşleştirmeleri, ilovada kösterilgen notanıñ bildirgeni kibi, ilmiy menbalardan degil, ruhiy an'anelerden kele; avtomatik sınavlarda ses qulaq ile bahalanıp olmadı.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## Hulâsa

Aurora — bir dosyalı çakra sesi ve meditasiya vastasıdır: sintezlengen tonlar (Web Audio), binaural urışlar, gong, nefes rehberi, özbaşına çakra yolculığı, oturım tarihı, sazlavlarnı çıqarmaq/añlamaq ve 11 tilli yüzey. Tercihler `aurora.` öñ ekli ile localStorage'da saqlana; ilova şebeke talapları yapmay. Raatlanuv içün, tıp içün degil.

1.1.0'daki yañılıqlar: cari tonnı stereo 16 bit WAV olaraq saqlamaq (1–5 daq, brauzerde oflayn işlenir; gong, çan yaki nefes işaretleri yoq), cari sahne içün bir QR kodu/bağlantısı (çakra + binaural urış + nefes kalıbı) ve «Transparency» diyalogı. Yañı satırlarnıñ EN/RO'dan ğayrı tercimeleri maşina yapımıdır ve ana tilli adamlar tarafından teşkerilmegen.
