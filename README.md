# Case Study: Generator kodów weryfikacyjnych QR dla systemu KSeF 2.0

## 📌 Kontekst projektu

Projekt zrealizowany w ramach komercyjnego zlecenia B2B oraz praktyk zawodowych w technikum programistycznym. Głównym celem było wygenerowanie w PHP kodu graficznego QR KSEF na podstawie numeru KSeF faktury sprzedaży wysłanej do Krajowego Systemu e-Faktur. Moduł musiał działać jako niezależny, lekki skrypt backendowy, gotowy do integracji z istniejącymi systemami fakturowymi ERP.

## 🎯 Wyzwanie biznesowe i techniczne

Standard Ministerstwa Finansów (KSeF 2.0) wymaga, aby faktury udostępniane kupującemu w sposób inny niż przez KSeF (np. PDF, wydruk) posiadały specjalny kod weryfikacyjny QR. Wyzwaniem było stworzenie bezawaryjnej biblioteki, która:

* Zbuduje poprawny link weryfikacyjny zgodny ze standardem MF (`https://qr.ksef.mf.gov.pl/web/common/verification/...`).
* Przekształci dane w kod QR o strukturze zgodnej z normą ISO/IEC 18004.
* Zadziała niezależnie od zewnętrznych API (generowanie offline) oraz skomplikowanych zależności serwerowych.

## 🛠 Stos technologiczny

* **Język:** PHP 7.4 / 8.x
* **Biblioteki:** Zmodyfikowana, lekka biblioteka do operacji na matrycach danych QR.
* **Rozszerzenia:** GD / Imagick (do renderingu rastrowego).
* **Formaty wyjściowe:** SVG (wektorowy), PNG (rastrowy), XML (parsowanie danych KSeF).

## ⚙️ Wdrożone mechanizmy i architektura

Główna logika aplikacji została zamknięta w dedykowanej klasie PHP, co ułatwia jej wstrzykiwanie do innych projektów.

**Kluczowe funkcjonalności:**

* **Generowanie wektorowe i rastrowe:** System generuje kody w formacie PNG do szybkiego wyświetlania w przeglądarce oraz w formacie wektorowym SVG, idealnym do bezstratnego wstrzykiwania do szablonów PDF faktur.

* **Obsługa wariantów weryfikacji:** Zaimplementowano wsparcie dla podstawowego wariantu linku weryfikacyjnego (sam numer KSeF) oraz wariantu rozszerzonego (numer KSeF + hash pliku XML).

* **Brak zależności:** Skrypt jest w pełni samowystarczalny – nie wymaga menedżera pakietów Composer ani zewnętrznych bibliotek, co zapewnia wsteczną kompatybilność i łatwość wdrożenia na starszych serwerach współdzielonych.

* **Bezpieczeństwo kryptograficzne:** Implementacja SHA-256 + kodowania Base64URL zgodnie z RFC 4648 dla bezpiecznej weryfikacji plików XML.

* **Kompatybilność wsteczna:** Obsługa PHP 7.0 do 8.x bez żadnych zmian kodu.

## 📊 Rezultat

Dostarczono gotowy, przetestowany moduł z:

* Pełnym zestawem testów automatycznych weryfikujących poprawność generowania kodów
* Przykładowymi skryptami demonstracyjnymi
* Wygenerowanymi kodami QR w formatach SVG i PNG
* Dokumentacją integracji dla programistów
* Zestaw narzędzi testowych do walidacji RFC 4648 i struktury ISO/IEC 18004

Wygenerowane kody QR są bez problemu rozpoznawane przez standardowe aplikacje aparatów w smartfonach (iOS/Android) oraz oficjalną aplikację mobilną KSeF, natychmiast przekierowując użytkownika do walidacji dokumentu na portalu Ministerstwa Finansów.

## ✅ Efekty biznesowe

* **Niezawodność:** Moduł przechodzi wszystkie testy automatyczne weryfikujące prawidłowość kodów QR
* **Wydajność:** Generowanie kodów offline, bez opóźnień sieciowych
* **Skalowanie:** Lekka architektura pozwala na przetwarzanie dużych ilości faktur
* **Utrzymanie:** Zero zależności = brak problemów z aktualizacją pakietów
* **ROI:** Rozwiązanie komercjalizowalne dla wielu klientów z branży ERP i fakturowania

---

**Portfolio Project** — Projekt zaprezentowany w portfolio jako studium przypadku implementacji złożonego wyzwania biznesowego w czystym PHP z osiągnięciem pełnej kompatybilności z oficjalnym standardem Ministerstwa Finansów.
