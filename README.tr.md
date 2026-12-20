# Aurora

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 1.4.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı; frekans üreteçlerine «Ayrıca bakınız» bağlantısı · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar, Català, हिन्दी, العربية**

Chakra Sound & Meditation — tek bir HTML dosyasında tonlar, binaural vuruşlar, bir nefes rehberi ve çakralar boyunca bir yolculuk.

**Canlı uygulama:** https://chiuta.github.io/Aurora/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Aurora, düşünsel bir ses ve meditasyon aracıdır: bir çakra seçersiniz; uygulama tarayıcıda ilişkili frekansa sahip bir ton (Web Audio API), animasyonlu bir mandala, isteğe bağlı olarak binaural vuruşlar, bir gong, bir aralık çanı ve bir nefes rehberi üretir. Uygulama, arayüzde bunun rahatlama ve tefekkür için olduğunu, frekansların ve çakraların tıptan değil manevi geleneklerden geldiğini belirtir.

## Özellikler

- Frekans, element, mantra, taç yaprakları, solfej, «his» ve ton hakkında bilgi içeren çakra seçimi.
- Ton üretimi, ses denetimi, yankı, ipuçları, ton ve gong için ayrı ses düzeyleri; isteğe bağlı gong.
- Binaural vuruşlar (kulaklık önerilir); Delta 2 Hz, Theta 6 Hz, Alpha 10 Hz ve diğer hazır ayarlarla.
- Ayarlanabilir süreli oturum; «Çakra yolculuğu» (çakralar boyunca otomatik bir yolculuk), seçenekler: otomatik dengeleme, transpersonel çakraları dahil etme (7 yerine 9 çakra), azalan sıra (taçtan köke), aralık çanı.
- Seçilebilir kalıplar ve evre değişimlerinde ipuçları olan nefes rehberi.
- Mandalanın altında görüntülenen olumlamalar (isteğe bağlı), basit mod (gelişmiş denetimleri gizler), zen/tam ekran modu, açık kalan ekran (Wake Lock, desteklenen yerlerde).
- Son oturumların geçmişi, hazır ayarlar, tema.
- «Gateway uygulamaları» penceresi, bir kısayollar penceresi ve bir nefes öğreticisi.
- Ayarları dışa aktarma / içe aktarma / sıfırlama (JSON dosyası).
- Ton çalarken sekme başlığı «▶ çakra · frekans» gösterir; Media Session üst verileri (başlık, oynat/duraklat), tarayıcının gösterdiği yerlerde sistem denetimleri için yerel olarak ayarlanır.
- Yazdırma: yazdırma stil sayfası yalnızca başlığı, olumlamayı ve seçilen çakranın sayfasını, ayrıca hak ve uyarı notlarını tutar; düğmeler olmadan.
- 11 dilde arayüz: İngilizce, Romence, İspanyolca, Fransızca, İtalyanca, Portekizce, Almanca, Macarca, Katalanca, Hintçe, Arapça.

## Yeni özellikler (1.1.0)

- **Geçerli ton bir WAV dosyası olarak** («Tone» paneli, «Audio file» bölümü, basit modda gizli): süreyi seçersiniz (1, 2, 3 veya 5 dakika) ve uygulama `OfflineAudioContext` ile çalınanla aynı tonu (aynı osilatörler, süzgeç ve LFO'lar), etkinse binaural vuruşları da, geçerli yankıyla birlikte üretir. Sonuç: stereo WAV, 16 bit, 32 kHz, −1 dBFS'ye normalize edilmiş, 1,5 sn yavaş giriş ve ~2,5 sn yavaş çıkışlı; `aurora-heart-639hz-binaural6.wav` gibi adlandırılır. Gong'u, aralık çanını ve nefes ipuçlarını **içermez**. 5 dakika ~38 MB yer kaplar ve bellekte üretilir (eski telefonlarda başarısız olabilir: bu durumda uygulama tarayıcının dosyayı üretemediğini bildirir). Yankı rastgele bir dürtü kullanır; bu nedenle art arda üretilen iki dosya bit bit aynı değildir.
- **Sahnenin QR kodu** («Session» paneli, «QR code of this scene»): kod, genel adresi (`https://chiuta.github.io/Aurora/` veya HTTPS üzerinden sunuluyorsa geçerli sayfanın adresi) ve `#<chakra>&beat=<2|6|10>&breath=<pattern>` biçiminde bir karma içerir. Açılışta çakra, binaural vuruşlar (bağlantı bunları istiyorsa) ve nefes kalıbı uygulanır; bilinmeyen değerler yok sayılır. Bağlantı ayrıca kopyalanabilir. «custom» kalıbı bağlantıya dahil değildir (temsil edilemez). Yerel olarak üretilir; yalnızca QR modülüyle görünür.
- **Şeffaflık** ve **`.fff.json` yedeği** («About» penceresinde sürüme basın): ağı (0 harici istek), `aurora.*` anahtarlarını, izinleri ve SHA-256'yı gösteren standart «sınırsız» pencere; şifrelenebilir yedek tüm ayarları kapsar.

Yeni metinler uygulamanın 11 dilinde mevcuttur (EN, RO, ES, FR, IT, PT, DE, HU, CA, HI, AR); EN/RO dışındaki çeviriler makine yapımıdır ve **anadili konuşanlarca denetlenmemiştir**.

## «fff-kit» kiti

`index.html` içine yapıştırılan modüller: `core`, `label`, `bundle`, `qr`. Kitin «Transparency» penceresi 8 dildedir (RO, EN, FR, IT, ES, PT, HU, DE); uygulama CA, HI veya AR dilindeyken İngilizce görünür. Kit olmadan uygulama aynı şekilde çalışır, ancak QR düğmesi olmaz.

## Testler

`node tests/fff-r8.test.mjs` (Playwright, ağ engelli): WAV dosyası indirilir ve testte spektral olarak çözümlenir (başlık, süre, düzey, çakra frekansındaki tepe, binaural için L=220 Hz ve R=220+beat Hz), sahne bir QR koduna kodlanır, geri çözülür ve temiz bir sayfada yeniden açılır, 9 dil (sağdan sola Arapça dahil), 3 temada ve kipte axe-core 0 ihlal, 360 px, kitsiz.

## Kullanım kılavuzu

1. Sayfayı açın ve ilk notu okuyun; «Got it» (veya seçilen dildeki karşılığı) düğmesine basın. İlk çalıştırmada bir karşılama rehberi görünür («Welcome» / «Begin»).
2. Dili üstbilgideki dil düğmesiyle seçin veya bir sonrakine geçmek için `L` tuşuna basın.
3. Bir çakra seçin (Yukarı/Aşağı oklar çakrayı değiştirir).
4. Tonu başlatmak/durdurmak için Boşluk tuşuna basın; `G` gong'a vurur.
5. Sesi `+` / `-` ile veya «Volume», «Reverb», «Tone volume», «Gong volume» denetimlerinden ayarlayın.
6. Binaural vuruşlar için «Binaural beats» bölümünü açın, «Beat» seçin ve kulaklık kullanın.
7. Nefes için «Breathing» içinden bir kalıp seçin; `B` bir sonraki kalıba geçer; `?` nefes rehberini açar.
8. «Session» içinde «Duration» ayarlayın ve isterseniz «Chakra journey» seçin.
9. Escape pencereleri kapatır ve zen modundan çıkar.
10. Veri kaydetme: «Export settings» `aurora-settings.json` dosyasını indirir; «Import settings» onu yeniden yükler; «Reset to defaults» varsayılan değerlere döner.

## Uyarı

Tefekkür/rahatlama içeriğidir, tıbbi değildir. Çakralar, ilişkili frekanslar ve «şifa sesleri» manevi geleneklerden gelir ve bilimsel doğrulaması yoktur; belirli frekansların rahatsızlıkları tedavi ettiğine veya binaural vuruşların beyin durumunu güvenilir biçimde değiştirdiğine dair sağlam bir kanıt yoktur. Tıbbi tavsiyenin yerini tutmaz. Uygulama bu uyarıyı ilk çalıştırmada, «About» içinde ve sayfa altbilgisinde gösterir.

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage`, tüm anahtarlar `aurora.` önekiyle (dil, tema, ses düzeyleri, oturum tercihleri, hazır ayarlar, geçmiş, notların görüldüğünü belirten bayraklar). Depolama engellenmişse uygulama bir uyarı gösterir.
- **Ağ:** uygulamanın kodunda `fetch`, CDN, betikler veya otomatik yüklenen harici kaynaklar yoktur; herhangi bir analitik bulmadım. Ses yerel olarak sentezlenir.
- Uygulama, «About» notunda AmaneSer Merkezi'ne (amaneser.ro) metin biçiminde bir atıf içerir; oradan kaynak yüklenmez.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın. Çalışmak için internete ihtiyaç duymaz. Sunucu gerekmez.

## Ayrıca bakınız: frekans üreteçleri (2026-10-27)

Ayarlarda, CalmWaves düğmesinin altında kısa bir «See also» satırı (8 dil; ca/hi/ar İngilizce metni gösterir) [Frequency Laboratory](https://chiuta.github.io/FrequencyLaboratory/) ve [generator-frecvente](https://chiuta.github.io/generator-frecvente/) sayfalarına bağlanır: bunlar herhangi bir frekansı üretir; Aurora ise çakra tonlarını, binaural vuruşları ve nefes rehberini sunar. Yalnızca bağlantılar; ağ isteği yok. Uygulamalar **birleştirilmedi** ve hiçbir modül eklenmedi.

## Lisans

Uygulamanın kodu ve yapısı için MIT — `LICENSE` dosyasına bakın. Dosyaya dahil edilen üçüncü taraf kitaplıkları kendi lisanslarını korur.

Bu beyan ayrıca `index.html` üstbilgisinde ve uygulamanın altbilgisinde (RO + EN) yer alır.

## Haklar ve atıf

- **Yazarın payı:** uygulamanın kodu, metinleri ve tasarımı (Alexio — Alexandru-Ionuț Chiuță). Daha sonra bildirilecek herhangi bir lisans yalnızca bu paya uygulanır.
- **Üçüncü taraflar / ilham:** uygulama, rahatlama amaçlı ses uygulamasından (ör. AmaneSer Merkezi, amaneser.ro — oradan hiçbir kaynak yüklenmez) esinlenmiştir ve «Gateway» uygulamasından (Monroe Enstitüsü) söz eder. Bağımsız bir projedir; onlarla herhangi bir bağlantı veya onların onayı anlamına gelmez ve hiçbir kuruluşun resmî görüşünü temsil etmez.
- Üçüncü taraf materyallerdeki ve adlardaki haklar sahiplerine aittir.
- **Düzeltme / kaldırma:** bir hak sahibiyseniz veya anılan bir kişiyseniz ve düzeltme ya da kaldırma istiyorsanız alexio@trom.tf adresine yazın; 7 gün içinde yanıt veririz.

*Haklar ve atıf:* kod, metinler ve tasarım yazara aittir; daha sonra bildirilecek herhangi bir lisans yalnızca o paya uygulanır. İlham/anmalar (Centrul AmaneSer, Monroe Institute «Gateway») bağlantı veya onay anlamına gelmez; üçüncü taraf materyallerdeki ve adlardaki haklar sahiplerine aittir. Hak sahipleri veya anılan kişiler: düzeltme ya da kaldırma için alexio@trom.tf adresine yazın; 7 gün içinde yanıt veririz.

## Denetim

Denetim: 2026-10-10 — Playwright ve axe-core ile doğrulandı; CSP `default-src 'none'` onaylandı; `fetch`/CDN yok. 3. tur (2026-10-11): bildirilmemiş lisans beyanı + uygulamada ve README'de «Haklar ve atıf». Düzeltildi: mobilde yatay taşma, çakra düğmeleri için erişilebilir adlar; altbilgiye kalıcı bir uyarı eklendi. 2. tur (2026-10-11): meta açıklama yeniden ifade edildi («healing» olmadan: bir tedavi değil, bir rahatlama aracı); `<html lang>` dil değiştiğinde zaten güncelleniyor.

## Geçmiş / Değişiklik günlüğü

- 1.3.7 — 2026-10-23: i18n eşitliği: Katalanca, Hintçe ve Arapça için eksik `chakraNav` etiketi eklendi; `cwBtn` anahtarı (tüm diller için çalışma zamanında doldurulur) `fff.config.json` içinde bir istisna olarak belgelendi
- 1.3.5 — 2026-10-22: fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu; dokunma hedefleri/metin düzeltildi
- 1.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma
- 1.3.3 — 2026-10-22: Çakra etiketleri, panel ipuçları ve üst veri etiketleri en az 12 px metin kullanır; dokunma hedefleri en az 24 px (onay kutuları, altbilgi bağlantıları).

- 1.3.2 — 2026-10-22: **düzeltme**: çakra seçicisinin erişilebilir adı artık arayüz dilini izliyor.
### 1.3.1 — 2026-10-22
- Almanca ve Macarcada artık çevrilmiş çakra adları, elementler, olumlamalar, açıklamalar ve hisler var (hâlâ İngilizce görünüyorlardı).

### 19 Ekim 2026 (v1.2.0)
- «Ambient version in CalmWaves» düğmesi (yeni sekme): amacı (binaural vuruşa göre uyku/rahatlama/odaklanma, binaural olmadan «meditasyon»), süreyi ve çakra frekansını CalmWaves adresine aktarır (`?v=…&from=aurora`). Yalnızca bağlantı, ağ isteği yok.

### 14 Ekim 2026 (v1.1.0)
- Yeni: WAV olarak geçerli ton, sahnenin QR kodu (çakra + binaural vuruşlar + nefes) ve genişletilmiş `#chakra&beat=…&breath=…` karması, «Transparency» penceresi (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: betik karması yeniden hesaplandı.

### 1.0.0 — 2026-10-12
- Sürüm ve son güncelleme tarihi uygulamada gösterilir («About» penceresi, 11 dilde).

### 11 Ekim 2026 (7. tur)
- İyileştirildi: ilk açılışta (kayıtlı tema yokken) uygulama sistem tercihlerine uyar: sistem açık şema isterse «light» tema, artan karşıtlık isterse «contrast» (`prefers-color-scheme` / `prefers-contrast`); elle yapılan seçim önceliklidir ve korunur. Doğrulandı: açık ve karşıt temalarda 0 axe-core ihlali.
- Doğrulandı, kusur değil: «Begin» düğmesi ton çalarken gizlidir (amaçlanan davranış; Play/Pause görünür kalır) ve duraklatınca yeniden görünür.

### 11 Ekim 2026 (6. tur)
- Güvenlik: tek betiğin SHA-256 karmasına dayalı CSP `script-src`, betikler için `'unsafe-inline'` olmadan (satır içi stillere izin verilmeye devam eder).
- Eklendi: sekme başlığı ve Media Session çakrayı ve çalma durumunu yansıtır; yazdırma stil sayfası.

### 11 Ekim 2026
- Düzeltildi: içerik artık işaret noktalarıyla (`<main>`, `<footer>`) çerçevelendi; böylece axe-core «region» kuralı geçiyor; 1280 ve 360 px'te 0 ihlal.
- Not (değişmedi): çakra–frekans/element/«his» eşleşmeleri, uygulamada gösterilen notun belirttiği gibi bilimsel kaynaklardan değil manevi geleneklerden gelir; otomatik testlerde ses kulakla değerlendirilemedi.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

Aurora, tek dosyalı bir çakra sesi ve meditasyon aracıdır: sentezlenmiş tonlar (Web Audio), binaural vuruşlar, gong, nefes rehberi, otomatik çakra yolculuğu, oturum geçmişi, ayarları dışa/içe aktarma ve 11 dilli arayüz. Tercihler `aurora.` önekiyle localStorage'da tutulur; uygulama ağ isteği yapmaz. Rahatlama içindir, tıp için değil.

1.1.0'daki yenilikler: geçerli tonu stereo 16 bit WAV olarak kaydetme (1–5 dk, tarayıcıda çevrimdışı işlenir; gong, çan veya nefes ipuçları yok), geçerli sahne için bir QR kodu/bağlantısı (çakra + binaural vuruş + nefes kalıbı) ve «Transparency» iletişim kutusu. Yeni dizelerin EN/RO dışındaki çevirileri makine yapımıdır ve anadili konuşanlarca denetlenmemiştir.
