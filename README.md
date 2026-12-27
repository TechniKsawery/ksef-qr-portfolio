# Case Study / Studium przypadku: Generator kodów weryfikacyjnych QR dla systemu KSeF 2.0

[![CI](https://github.com/TechniKsawery/ksef-qr-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/TechniKsawery/ksef-qr-portfolio/actions/workflows/ci.yml)

> 🔗 **Demo na żywo / Live demo:** https://techniksawery.github.io/ksef-qr-portfolio/
>
> **PL:** Wybierz plik XML faktury, a strona policzy skrót SHA-256 i złoży KOD I w formacie ze [specyfikacji MF](https://github.com/CIRFMF/ksef-docs/blob/main/kody-qr.md): `https://qr.ksef.mf.gov.pl/invoice/{NIP}/{DD-MM-RRRR}/{skrót}`. Wszystko działa w przeglądarce. Demo jest osobną implementacją, kod komercyjnego modułu PHP pozostaje prywatny.
>
> **EN:** Pick an invoice XML file and the page computes its SHA-256 hash and builds the verification QR code in the format from the [Ministry of Finance specification](https://github.com/CIRFMF/ksef-docs/blob/main/kody-qr.md). Everything runs in the browser. The demo is a separate implementation; the commercial PHP module stays private.

Testy (`npm ci && npm test`) porównują link z przykładem ze specyfikacji i odczytują wygenerowany kod QR. / Tests compare the link with the example from the specification and decode the generated QR code.

## 🇵🇱 Wersja polska

### Kontekst projektu
Projekt zrealizowany w ramach komercyjnego zlecenia B2B oraz praktyk zawodowych w technikum programistycznym. Głównym celem było wygenerowanie w PHP kodu graficznego QR KSeF na podstawie numeru KSeF oraz danych wymaganych przez standard Ministerstwa Finansów.

### Wyzwanie biznesowe i techniczne
Standard Ministerstwa Finansów (KSeF 2.0) wymaga, aby faktury udostępniane kupującemu w sposób inny niż przez KSeF (np. PDF, wydruk) posiadały specjalny kod weryfikacyjny QR. Wyzwaniem było stworzenie rozwiązania, które:

* zbuduje link weryfikacyjny prowadzący do serwisu MF (`qr.ksef.mf.gov.pl`),
* przekształci dane do struktury kodu QR zgodnej z ISO/IEC 18004,
* będzie działać niezależnie od zewnętrznych API oraz skomplikowanych zależności serwerowych.

### Stos technologiczny
* **Język:** PHP 7.4 / 8.x
* **Biblioteki:** Zmodyfikowana, lekka biblioteka do operacji na matrycach danych QR
* **Rozszerzenia:** GD / Imagick (do renderingu rastrowego)
* **Formaty wyjściowe:** SVG (wektorowy), PNG (rastrowy), XML (parsowanie danych KSeF)

### Wdrożone mechanizmy i architektura
Główna logika aplikacji została zamknięta w dedykowanej klasie PHP, co ułatwia jej wstrzykiwanie do innych projektów.

#### Kluczowe funkcjonalności
* **Generowanie wektorowe i rastrowe:** System generuje kody w formacie PNG do szybkiego wyświetlania w przeglądarce oraz w formacie wektorowym SVG, idealnym do bezstratnego osadzania w szablonach i dokumentach.
* **Obsługa wariantów weryfikacji:** Zaimplementowano wsparcie dla podstawowego wariantu linku weryfikacyjnego (sam numer KSeF) oraz wariantu rozszerzonego (numer KSeF + hash pliku XML).
* **Brak zależności:** Skrypt jest w pełni samowystarczalny – nie wymaga menedżera pakietów Composer ani zewnętrznych bibliotek, co zapewnia wsteczną kompatybilność i łatwe wdrożenie.
* **Bezpieczeństwo kryptograficzne:** Implementacja SHA-256 + kodowania Base64URL zgodnie z RFC 4648 dla bezpiecznej weryfikacji plików XML.
* **Kompatybilność wsteczna:** Obsługa PHP 7.0 do 8.x bez żadnych zmian kodu.

### Rezultat
Dostarczono gotowy, przetestowany moduł z:

* pełnym zestawem testów automatycznych weryfikujących poprawność generowania kodów,
* przykładowymi skryptami demonstracyjnymi,
* wygenerowanymi kodami QR w formatach SVG i PNG,
* dokumentacją integracji dla programistów,
* zestawem narzędzi testowych do walidacji RFC 4648 i struktury ISO/IEC 18004.

Wygenerowane kody QR są bez problemu rozpoznawane przez standardowe aplikacje aparatów w smartfonach (iOS/Android) oraz oficjalną aplikację mobilną KSeF, natychmiast przekierowując użytkownika do odpowiedniego ekranu weryfikacji.

### Efekty biznesowe
* **Niezawodność:** Moduł przechodzi wszystkie testy automatyczne weryfikujące prawidłowość kodów QR.
* **Wydajność:** Generowanie kodów offline, bez opóźnień sieciowych.
* **Skalowanie:** Lekka architektura pozwala na przetwarzanie dużych ilości faktur.
* **Utrzymanie:** Zero zależności = brak problemów z aktualizacją pakietów.
* **ROI:** Rozwiązanie komercjalizowalne dla wielu klientów z branży ERP i fakturowania.

---

## 🇬🇧 English version

### Project Context
This project was delivered as part of a commercial B2B assignment and a vocational internship in a technical software school. The main goal was to generate a KSeF QR code in PHP based on the KSeF number and the data required by the Ministry of Finance standard.

### Business and Technical Challenge
The Ministry of Finance standard (KSeF 2.0) requires invoices provided to the buyer outside of KSeF (e.g. PDF, printout) to include a special verification QR code. The challenge was to create a solution that:

* builds a verification link to the Ministry of Finance service (`qr.ksef.mf.gov.pl`),
* transforms data into a QR code structure compliant with ISO/IEC 18004,
* works independently of external APIs and complex server-side dependencies.

### Tech Stack
* **Language:** PHP 7.4 / 8.x
* **Libraries:** A modified, lightweight library for QR matrix operations
* **Extensions:** GD / Imagick (for raster rendering)
* **Output formats:** SVG (vector), PNG (raster), XML (for KSeF data parsing)

### Implemented Mechanisms and Architecture
The main application logic was encapsulated in a dedicated PHP class, making it easy to inject into other projects.

#### Key Features
* **Vector and raster generation:** The system generates PNG codes for quick browser display and SVG vector codes, ideal for lossless embedding in templates and documents.
* **Verification variants:** Support was implemented for the basic verification link variant (KSeF number only) as well as the extended variant (KSeF number + XML file hash).
* **No dependencies:** The script is fully self-contained — it does not require Composer or external libraries, ensuring backward compatibility and easy deployment.
* **Cryptographic security:** SHA-256 and Base64URL encoding compliant with RFC 4648 were implemented for secure XML file verification.
* **Backward compatibility:** Support for PHP 7.0 to 8.x without code changes.

### Result
A ready, tested module was delivered with:

* a full set of automated tests verifying correct code generation,
* example demo scripts,
* generated QR codes in SVG and PNG formats,
* integration documentation for developers,
* a test toolkit for validating RFC 4648 and ISO/IEC 18004 structure.

The generated QR codes are correctly recognized by standard smartphone camera apps (iOS/Android) as well as the official KSeF mobile app, immediately directing the user to the appropriate verification screen.

### Business Outcomes
* **Reliability:** The module passes all automated tests verifying QR code correctness.
* **Performance:** Offline code generation without network delays.
* **Scalability:** Lightweight architecture enables processing large invoice volumes.
* **Maintainability:** Zero dependencies = no package update issues.
* **ROI:** A commercially viable solution for multiple ERP and invoicing clients.

---

**Portfolio Project** — Projekt zaprezentowany w portfolio jako studium przypadku implementacji złożonego wyzwania biznesowego w czystym PHP z osiągnięciem pełnej kompatybilności z oficjalnym standardem KSeF 2.0.

**Portfolio Project** — Presented as a portfolio case study of implementing a complex business challenge in pure PHP while achieving full compatibility with the official KSeF 2.0 standard.
