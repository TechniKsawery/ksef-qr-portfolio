# Case Study / Studium przypadku: Generator kodów weryfikacyjnych QR dla systemu KSeF 2.0

## 🇵🇱 Kontekst projektu / Project Context

Projekt zrealizowany w ramach komercyjnego zlecenia B2B oraz praktyk zawodowych w technikum programistycznym. Głównym celem było wygenerowanie w PHP kodu graficznego QR KSeF na podstawie numeru KSeF i danych XML, zgodnie z wymaganiami systemu KSeF 2.0.

This project was delivered as part of a commercial B2B assignment and a vocational internship in a technical software school. The main goal was to generate a KSeF QR code in PHP based on the KSeF number and XML data, in accordance with the KSeF 2.0 requirements.

## 🎯 Wyzwanie biznesowe i techniczne / Business and Technical Challenge

Standard Ministerstwa Finansów (KSeF 2.0) wymaga, aby faktury udostępniane kupującemu w sposób inny niż przez KSeF (np. PDF, wydruk) posiadały specjalny kod weryfikacyjny QR. Wyzwaniem było stworzenie rozwiązania, które:

The Ministry of Finance standard (KSeF 2.0) requires invoices provided to the buyer outside of KSeF (e.g. PDF, printout) to include a special verification QR code. The challenge was to create a solution that:

* zbuduje poprawny link weryfikacyjny zgodny ze standardem MF (`https://qr.ksef.mf.gov.pl/web/common/verification/...`),
* transforms data into a QR code structure compliant with ISO/IEC 18004,
* działa niezależnie od zewnętrznych API oraz skomplikowanych zależności serwerowych.

## 🛠 Stos technologiczny / Tech Stack

* **Język / Language:** PHP 7.4 / 8.x
* **Biblioteki / Libraries:** Zmodyfikowana, lekka biblioteka do operacji na matrycach danych QR / A modified, lightweight library for QR matrix operations
* **Rozszerzenia / Extensions:** GD / Imagick (do renderingu rastrowego / for raster rendering)
* **Formaty wyjściowe / Output formats:** SVG (wektorowy / vector), PNG (rastrowy / raster), XML (parsowanie danych KSeF / KSeF data parsing)

## ⚙️ Wdrożone mechanizmy i architektura / Implemented Mechanisms and Architecture

Główna logika aplikacji została zamknięta w dedykowanej klasie PHP, co ułatwia jej wstrzykiwanie do innych projektów.

The main application logic was encapsulated in a dedicated PHP class, making it easy to inject into other projects.

**Kluczowe funkcjonalności / Key Features:**

* **Generowanie wektorowe i rastrowe / Vector and raster generation:** System generuje kody w formacie PNG do szybkiego wyświetlania w przeglądarce oraz w formacie wektorowym SVG, idealnym do bezstratnego wstrzykiwania do szablonów i dokumentów.
  
  The system generates PNG codes for quick browser display and SVG vector codes, ideal for lossless embedding in templates and documents.

* **Obsługa wariantów weryfikacji / Verification variants:** Zaimplementowano wsparcie dla podstawowego wariantu linku weryfikacyjnego (sam numer KSeF) oraz wariantu rozszerzonego (numer KSeF + hash pliku XML).
  
  Support was implemented for the basic verification link variant (KSeF number only) as well as the extended variant (KSeF number + XML file hash).

* **Brak zależności / No dependencies:** Skrypt jest w pełni samowystarczalny – nie wymaga menedżera pakietów Composer ani zewnętrznych bibliotek, co zapewnia wsteczną kompatybilność i łatwość wdrożenia.
  
  The script is fully self-contained — it does not require Composer or external libraries, ensuring backward compatibility and easy deployment.

* **Bezpieczeństwo kryptograficzne / Cryptographic security:** Implementacja SHA-256 + kodowania Base64URL zgodnie z RFC 4648 dla bezpiecznej weryfikacji plików XML.
  
  SHA-256 and Base64URL encoding compliant with RFC 4648 were implemented for secure XML file verification.

* **Kompatybilność wsteczna / Backward compatibility:** Obsługa PHP 7.0 do 8.x bez żadnych zmian kodu.
  
  Support for PHP 7.0 to 8.x without code changes.

## 📊 Rezultat / Result

Dostarczono gotowy, przetestowany moduł z:

A ready, tested module was delivered with:

* Pełnym zestawem testów automatycznych weryfikujących poprawność generowania kodów
* A full set of automated tests verifying correct code generation
* Przykładowymi skryptami demonstracyjnymi
* Example demo scripts
* Wygenerowanymi kodami QR w formatach SVG i PNG
* Generated QR codes in SVG and PNG formats
* Dokumentacją integracji dla programistów
* Integration documentation for developers
* Zestawem narzędzi testowych do walidacji RFC 4648 i struktury ISO/IEC 18004
* A test toolkit for validating RFC 4648 and ISO/IEC 18004 structure

Wygenerowane kody QR są bez problemu rozpoznawane przez standardowe aplikacje aparatów w smartfonach (iOS/Android) oraz oficjalną aplikację mobilną KSeF, natychmiast przekierowując użytkownika do odpowiedniego ekranu weryfikacji.

The generated QR codes are correctly recognized by standard smartphone camera apps (iOS/Android) as well as the official KSeF mobile app, immediately directing the user to the appropriate verification screen.

## ✅ Efekty biznesowe / Business Outcomes

* **Niezawodność / Reliability:** Moduł przechodzi wszystkie testy automatyczne weryfikujące prawidłowość kodów QR
* **Wydajność / Performance:** Generowanie kodów offline, bez opóźnień sieciowych
* **Skalowanie / Scalability:** Lekka architektura pozwala na przetwarzanie dużych ilości faktur
* **Utrzymanie / Maintainability:** Zero zależności = brak problemów z aktualizacją pakietów
* **ROI:** Rozwiązanie komercjalizowalne dla wielu klientów z branży ERP i fakturowania

---

**Portfolio Project** — Projekt zaprezentowany w portfolio jako studium przypadku implementacji złożonego wyzwania biznesowego w czystym PHP z osiągnięciem pełnej kompatybilności z oficjalnym standardem KSeF 2.0.

**Portfolio Project** — Presented as a portfolio case study of implementing a complex business challenge in pure PHP while achieving full compatibility with the official KSeF 2.0 standard.
