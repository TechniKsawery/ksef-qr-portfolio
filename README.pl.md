# Kody QR do weryfikacji faktur w KSeF 2.0: studium przypadku

🇬🇧 [English](README.md) · 🇵🇱 Polski · 🇩🇪 [Deutsch](README.de.md)

[![CI](https://github.com/TechniKsawery/ksef-qr-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/TechniKsawery/ksef-qr-portfolio/actions/workflows/ci.yml)

> ▶️ **[Otwórz demo na żywo](https://techniksawery.github.io/ksef-qr-portfolio/)**
>
> Wybierz plik XML faktury. Strona policzy skrót SHA-256 oraz złoży link weryfikacyjny i kod QR w formacie ze [specyfikacji Ministerstwa Finansów](https://github.com/CIRFMF/ksef-docs/blob/main/kody-qr.md). Nic nie jest wysyłane na serwer.

![Generator kodów QR](docs/demo.png)

Faktura przekazana kupującemu poza KSeF, np. jako PDF lub wydruk, musi mieć kod QR, którym kupujący może ją zweryfikować. To repozytorium pokazuje, jak powstaje taki kod, i opisuje komercyjny moduł wykonany w tym celu.

## Dwie implementacje

| | To repozytorium | Moduł komercyjny |
|---|---|---|
| Język | JavaScript, w przeglądarce | PHP |
| Przeznaczenie | publiczne demo | integracja z systemem faktur klienta |
| Kod | do wglądu | prywatny, wykonany na zamówienie |

## Moduł komercyjny

Powstał w ramach komercyjnego zlecenia B2B i praktyk zawodowych, a klient go odebrał.

- **Wejście:** numer KSeF, opcjonalnie ze skrótem pliku XML faktury
- **Wyjście:** kod QR jako SVG lub PNG; SVG nie wymaga rozszerzeń PHP, a PNG wymaga GD
- **Skrót:** SHA-256 zapisany w Base64URL (RFC 4648)
- **Działa offline:** bez zewnętrznego API i bez Composera; biblioteka QR jest częścią modułu
- **Dostarczony z** testami automatycznymi, przykładem użycia i dokumentacją integracji

## Demo

Link weryfikacyjny (KOD I) ma postać:

```text
https://qr.ksef.mf.gov.pl/invoice/{NIP sprzedawcy}/{DD-MM-RRRR}/{skrót SHA-256 w Base64URL}
```

Skrót liczony jest z dokładnych bajtów pliku, bo nawet jeden zmieniony znak daje inny wynik. Pod kodem jest numer KSeF albo napis OFFLINE, gdy numer nie został jeszcze nadany. Gotowy kod można pobrać jako SVG lub PNG.

## Uruchomienie i testy

```bash
npm ci
npm start     # http://localhost:4184
npx playwright install chromium   # raz
npm test
```

Testy porównują link z przykładem ze specyfikacji, sprawdzają skrót, odczytują wygenerowany kod QR i pilnują, by błędne dane były odrzucane.

## Autor

Ksawery Bloch, [@TechniKsawery](https://github.com/TechniKsawery)
