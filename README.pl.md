# Aurora

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 1.4.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna; odnośnik „zobacz też” do generatorów częstotliwości · **Offline:** pełny (bez żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar, Català, हिन्दी, العربية**

Dźwięk i medytacja czakr — tony, rytmy binauralne, przewodnik oddechu i podróż przez czakry w jednym pliku HTML.

**Aplikacja online:** https://chiuta.github.io/Aurora/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Aurora to kontemplacyjne narzędzie dźwiękowe i medytacyjne: wybierasz czakrę, a aplikacja generuje w przeglądarce ton (Web Audio API) o powiązanej częstotliwości, animowaną mandalę, opcjonalnie rytmy binauralne, gong, dzwonek interwałowy i przewodnik oddechu. Aplikacja informuje w interfejsie, że służy do relaksu i kontemplacji oraz że częstotliwości i czakry pochodzą z tradycji duchowych, a nie z medycyny.

## Funkcje

- Wybór czakry z informacjami o częstotliwości, żywiole, mantrze, płatkach, solfeggio, „zmyśle” i tonie.
- Generowanie tonu, regulacja głośności, pogłos, osobne głośności dla wskazówek, tonu i gongu; gong na żądanie.
- Rytmy binauralne (zalecane słuchawki) z ustawieniami Delta 2 Hz, Theta 6 Hz, Alfa 10 Hz i innymi.
- Sesja z regulowanym czasem trwania; „Podróż przez czakry” (automatyczna podróż przez czakry), opcje: automatyczne równoważenie, w tym czakry transpersonalne (9 czakr zamiast 7), kolejność malejąca (od korony do podstawy), dzwonek interwałowy.
- Przewodnik oddechu z wybieralnymi wzorcami i wskazówkami przy zmianach faz.
- Afirmacje wyświetlane pod mandalą (opcjonalnie), tryb prosty (ukrywa zaawansowane elementy sterujące), tryb zen/pełnoekranowy, ekran, który pozostaje włączony (Wake Lock, tam gdzie jest obsługiwany).
- Historia ostatnich sesji, ustawienia wstępne, motyw.
- Okno „Praktyki Gateway”, okno skrótów klawiszowych i samouczek oddychania.
- Eksport / import / reset ustawień (plik JSON).
- Tytuł karty pokazuje „▶ czakra · częstotliwość”, gdy ton jest odtwarzany, a metadane Media Session (tytuł, odtwórz/wstrzymaj) są ustawiane lokalnie dla kontrolek systemowych, tam gdzie przeglądarka je wyświetla.
- Drukowanie: arkusz stylów druku zachowuje tylko tytuł, afirmację i kartę wybranej czakry oraz noty o prawach i ostrzeżenie, bez przycisków.
- Interfejs w 11 językach: angielski, rumuński, hiszpański, francuski, włoski, portugalski, niemiecki, węgierski, kataloński, hindi, arabski.

## Nowości (1.1.0)

- **Bieżący ton jako plik WAV** (panel „Ton”, sekcja „Plik audio”, ukryta w trybie prostym): wybierasz czas trwania (1, 2, 3 lub 5 minut), a aplikacja generuje za pomocą `OfflineAudioContext` ten sam ton, który jest odtwarzany (te same oscylatory, filtr i LFO), plus rytmy binauralne, jeśli są aktywne, z bieżącym pogłosem. Wynik: stereofoniczny WAV, 16 bitów, 32 kHz, znormalizowany do −1 dBFS, z narastaniem 1,5 s i wyciszaniem ~2,5 s; nazwany np. `aurora-heart-639hz-binaural6.wav`. **Nie zawiera** gongu, dzwonka interwałowego ani wskazówek oddechowych. 5 minut zajmuje ~38 MB i jest generowane w pamięci (na starych telefonach może się nie udać: aplikacja informuje wtedy, że przeglądarka nie mogła wygenerować pliku). Pogłos używa losowej odpowiedzi impulsowej, więc dwa pliki wygenerowane jeden po drugim nie są identyczne bit po bicie.
- **Kod QR sceny** (panel „Sesja”, „Kod QR tej sceny”): kod zawiera adres publiczny (`https://chiuta.github.io/Aurora/` lub adres bieżącej strony, jeśli jest serwowana przez HTTPS) oraz hash `#<chakra>&beat=<2|6|10>&breath=<pattern>`. Po otwarciu stosowane są czakra, rytmy binauralne (jeśli łącze o nie prosi) i wzorzec oddechu; nieznane wartości są ignorowane. Łącze można też skopiować. Wzorzec „własny” nie jest uwzględniany w łączu (nie da się go przedstawić). Generowany lokalnie; pojawia się tylko z modułem QR.
- **Przejrzystość** i **kopia zapasowa `.fff.json`** (naciśnij wersję w oknie „O aplikacji”): standardowe okno „bez granic” z siecią (0 żądań zewnętrznych), kluczami `aurora.*`, uprawnieniami i SHA-256; kopia zapasowa, którą można zaszyfrować, obejmuje wszystkie ustawienia.

Nowe teksty są we wszystkich 11 językach aplikacji (EN, RO, ES, FR, IT, PT, DE, HU, CA, HI, AR); tłumaczenia inne niż EN/RO są maszynowe i **nie zostały sprawdzone przez native speakerów**.

## Zestaw „fff-kit”

Moduły wklejone do `index.html`: `core`, `label`, `bundle`, `qr`. Okno „Przejrzystość” zestawu jest w 8 językach (RO, EN, FR, IT, ES, PT, HU, DE); gdy aplikacja jest w CA, HI lub AR, pojawia się po angielsku. Bez zestawu aplikacja działa tak samo, ale bez przycisku QR.

## Testy

`node tests/fff-r8.test.mjs` (Playwright, sieć zablokowana): plik WAV jest pobierany i analizowany spektralnie w teście (nagłówek, czas trwania, poziom, szczyt na częstotliwości czakry, L=220 Hz i R=220+beat Hz dla rytmów binauralnych), scena jest kodowana w kodzie QR, dekodowana z powrotem i ponownie otwierana na czystej stronie, 9 języków (w tym arabski pisany od prawej do lewej), axe-core 0 naruszeń w 3 motywach i w oknie modalnym, 360 px, bez zestawu.

## Instrukcja użytkownika

1. Otwórz stronę i przeczytaj notę początkową; naciśnij „Got it” (lub odpowiednik w wybranym języku). Przy pierwszym uruchomieniu pojawia się przewodnik powitalny („Welcome” / „Begin”).
2. Wybierz język przyciskiem języka w nagłówku lub naciśnij `L`, aby przełączyć na następny.
3. Wybierz czakrę (strzałki w górę/w dół zmieniają czakrę).
4. Naciśnij spację, aby uruchomić/zatrzymać ton; `G` uderza w gong.
5. Reguluj głośność klawiszami `+` / `-` lub elementami „Volume”, „Reverb”, „Tone volume”, „Gong volume”.
6. Aby użyć rytmów binauralnych, otwórz sekcję „Binaural beats”, wybierz „Beat” i użyj słuchawek.
7. Do oddychania wybierz wzorzec w sekcji „Breathing”; `B` przełącza na następny wzorzec; `?` otwiera przewodnik oddechu.
8. W sekcji „Session” ustaw „Duration” i, jeśli chcesz, „Chakra journey”.
9. Escape zamyka okna i wychodzi z trybu zen.
10. Zapis danych: „Export settings” pobiera `aurora-settings.json`; „Import settings” wczytuje go ponownie; „Reset to defaults” przywraca wartości domyślne.

## Ostrzeżenie

Treści kontemplacyjne/relaksacyjne, nie medyczne. Czakry, powiązane częstotliwości i „dźwięki uzdrawiające” pochodzą z tradycji duchowych i nie mają naukowego potwierdzenia; nie ma solidnych dowodów, że pewne częstotliwości leczą choroby ani że rytmy binauralne wiarygodnie zmieniają stan mózgu. Nie zastępuje porady lekarskiej. Aplikacja wyświetla to ostrzeżenie przy pierwszym uruchomieniu, w „O aplikacji” i w stopce strony.

## Prywatność i sieć

- **Pamięć lokalna:** `localStorage`, wszystkie klucze z prefiksem `aurora.` (język, motyw, głośności, preferencje sesji, ustawienia wstępne, historia, flagi informujące, że noty zostały wyświetlone). Jeśli pamięć jest zablokowana, aplikacja wyświetla ostrzeżenie.
- **Sieć:** w kodzie aplikacji nie ma `fetch`, CDN, skryptów ani zasobów zewnętrznych ładowanych automatycznie; nie znalazłem żadnej analityki. Dźwięk jest syntetyzowany lokalnie.
- Aplikacja zawiera tekstowe odniesienie do Centrum AmaneSer (amaneser.ro) w nocie „O aplikacji”, bez ładowania stamtąd zasobów.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce. Do działania nie potrzebuje internetu. Nie jest potrzebny serwer.

## Zobacz też: generatory częstotliwości (27.10.2026)

W Ustawieniach, poniżej przycisku CalmWaves, znajduje się krótki wiersz „Zobacz też” (8 języków; ca/hi/ar pokazują tekst angielski) z odnośnikami do [Frequency Laboratory](https://chiuta.github.io/FrequencyLaboratory/) i [generator-frecvente](https://chiuta.github.io/generator-frecvente/): generują one dowolną częstotliwość, podczas gdy Aurora oferuje tony czakr, rytmy binauralne i przewodnik oddechu. Tylko odnośniki; żadnych żądań sieciowych. Aplikacje **nie zostały połączone** i nie dodano żadnego modułu.

## Licencja

MIT dla kodu i struktury aplikacji — zob. plik `LICENSE`. Wszelkie biblioteki zewnętrzne zawarte w pliku zachowują własne licencje.

Oświadczenie pojawia się też w nagłówku `index.html` i w stopce aplikacji (RO + EN).

## Prawa i uznanie autorstwa

- **Część autora:** kod, teksty i projekt aplikacji (Alexio — Alexandru-Ionuț Chiuță). Każda licencja zadeklarowana później będzie dotyczyć tylko tej części.
- **Osoby trzecie / inspiracja:** aplikacja jest inspirowana praktyką dźwięków do relaksu (np. Centrum AmaneSer, amaneser.ro — nie są stamtąd ładowane żadne zasoby) i wspomina o praktyce „Gateway” (Monroe Institute). Jest to niezależny projekt; nie oznacza żadnej przynależności ani poparcia z ich strony i nie przedstawia oficjalnego stanowiska żadnej organizacji.
- Prawa do materiałów i nazw osób trzecich należą do ich właścicieli.
- **Sprostowanie / wycofanie:** jeśli jesteś właścicielem praw lub wspomnianą osobą i życzysz sobie sprostowania lub wycofania, napisz na alexio@trom.tf; odpowiadamy w ciągu 7 dni.

*Prawa i uznanie autorstwa:* kod, teksty i projekt należą do autora; każda licencja zadeklarowana później dotyczy tylko tej części. Inspiracje/wzmianki (Centrul AmaneSer, Monroe Institute „Gateway”) nie oznaczają przynależności ani poparcia; prawa do materiałów i nazw osób trzecich należą do ich właścicieli. Właściciele praw lub wspomniane osoby: piszcie na alexio@trom.tf w sprawie sprostowania lub usunięcia; odpowiadamy w ciągu 7 dni.

## Audyt

Audyt: 10.10.2026 — zweryfikowano za pomocą Playwright i axe-core; CSP `default-src 'none'` potwierdzone; brak `fetch`/CDN. Runda 3 (11.10.2026): oświadczenie o niezadeklarowanej licencji + „Prawa i uznanie autorstwa” w aplikacji i README. Naprawiono: poziome przepełnienie na urządzeniach mobilnych, dostępne nazwy przycisków czakr; dodano stałe ostrzeżenie w stopce. Runda 2 (11.10.2026): przeformułowano meta opis (bez „uzdrawiania”: narzędzie relaksacyjne, nie leczenie); `<html lang>` jest już aktualizowany przy zmianie języka.

## Historia / Dziennik zmian

- 1.3.7 — 23.10.2026: parytet i18n: dodano brakującą etykietę `chakraNav` dla katalońskiego, hindi i arabskiego; klucz `cwBtn` (uzupełniany w czasie działania dla wszystkich języków) jest udokumentowany jako wyjątek w `fff.config.json`
- 1.3.5 — 22.10.2026: fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe/tekst
- 1.3.4 — 22.10.2026: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem
- 1.3.3 — 22.10.2026: Etykiety czakr, podpowiedzi paneli i etykiety metadanych używają tekstu co najmniej 12 px; cele dotykowe co najmniej 24 px (pola wyboru, odnośniki w stopce).

- 1.3.2 — 22.10.2026: **poprawka**: dostępna nazwa selektora czakr podąża teraz za językiem interfejsu.
### 1.3.1 — 22.10.2026
- Niemiecki i węgierski mają teraz przetłumaczone nazwy czakr, żywiołów, afirmacje, opisy i zmysły (wciąż wyświetlały angielski).

### 19 października 2026 (v1.2.0)
- Przycisk „Wersja ambient w CalmWaves” (nowa karta): przekazuje cel (sen/relaks/skupienie według rytmu binauralnego, „medytacja” bez binauralnego), czas trwania i częstotliwość czakry do adresu CalmWaves (`?v=…&from=aurora`). Tylko odnośnik, bez żądań sieciowych.

### 14 października 2026 (v1.1.0)
- Nowe: bieżący ton jako WAV, kod QR sceny (czakra + rytmy binauralne + oddech) i rozszerzony hash `#chakra&beat=…&breath=…`, okno „Przejrzystość” (fff-kit: core, label, bundle, qr); `tests/fff-r8.test.mjs`. CSP: hash skryptu przeliczony ponownie.

### 1.0.0 — 12.10.2026
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (okno „O aplikacji”, w 11 językach).

### 11 października 2026 (runda 7)
- Ulepszono: przy pierwszym otwarciu (bez zapisanego motywu) aplikacja respektuje preferencje systemowe: motyw „jasny”, jeśli system prosi o jasny schemat, „kontrastowy”, jeśli prosi o zwiększony kontrast (`prefers-color-scheme` / `prefers-contrast`); ręczny wybór ma pierwszeństwo i jest zachowywany. Zweryfikowano: 0 naruszeń axe-core w motywie jasnym i kontrastowym.
- Zweryfikowano, nie jest to wada: przycisk „Begin” jest ukryty podczas odtwarzania tonu (zamierzone zachowanie; Odtwórz/Wstrzymaj pozostaje widoczny) i pojawia się ponownie po wstrzymaniu.

### 11 października 2026 (runda 6)
- Bezpieczeństwo: CSP `script-src` na haszu SHA-256 jedynego skryptu, bez `'unsafe-inline'` dla skryptów (style inline pozostają dozwolone).
- Dodano: tytuł karty i Media Session odzwierciedlają czakrę i stan odtwarzania; arkusz stylów druku.

### 11 października 2026
- Naprawiono: treść jest teraz ujęta w landmarki (`<main>`, `<footer>`), dzięki czemu reguła axe-core „region” przechodzi; 0 naruszeń przy 1280 i 360 px.
- Uwaga (bez zmian): powiązania czakra–częstotliwość/żywioł/„zmysł” pochodzą z tradycji duchowych, a nie ze źródeł naukowych, jak głosi nota wyświetlana w aplikacji; dźwięku nie dało się ocenić słuchem w testach automatycznych.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

Aurora to jednoplikowe narzędzie dźwiękowe i medytacyjne czakr: syntetyzowane tony (Web Audio), rytmy binauralne, gong, przewodnik oddechu, automatyczna podróż przez czakry, historia sesji, eksport/import ustawień i interfejs w 11 językach. Preferencje są przechowywane w localStorage pod prefiksem `aurora.`; aplikacja nie wykonuje żadnych żądań sieciowych. Służy do relaksu, nie do medycyny.

Nowość w 1.1.0: zapis bieżącego tonu jako stereofonicznego 16-bitowego WAV (1–5 min, renderowany offline w przeglądarce; bez gongu, dzwonków i wskazówek oddechowych), kod QR/łącze dla bieżącej sceny (czakra + rytm binauralny + wzorzec oddechu) oraz okno „Przejrzystość”. Tłumaczenia nowych ciągów inne niż EN/RO są maszynowe i nie zostały sprawdzone przez native speakerów.
