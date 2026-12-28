# QR-Codes zur Rechnungsprüfung in KSeF 2.0: Fallstudie

🇬🇧 [English](README.md) · 🇵🇱 [Polski](README.pl.md) · 🇩🇪 Deutsch

[![CI](https://github.com/TechniKsawery/ksef-qr-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/TechniKsawery/ksef-qr-portfolio/actions/workflows/ci.yml)

> ▶️ **[Live-Demo öffnen](https://techniksawery.github.io/ksef-qr-portfolio/)**
>
> Wähle die XML-Datei einer Rechnung. Die Seite berechnet den SHA-256-Hash und erstellt Prüflink und QR-Code im Format der [Spezifikation des polnischen Finanzministeriums](https://github.com/CIRFMF/ksef-docs/blob/main/kody-qr.md). Es wird nichts an einen Server gesendet. Die Oberfläche ist auf Polnisch.

![QR-Code-Generator](docs/demo.png)

KSeF ist das nationale E-Rechnungssystem Polens. Eine Rechnung, die der Käufer außerhalb von KSeF erhält, etwa als PDF oder Ausdruck, muss einen QR-Code tragen, mit dem er sie prüfen kann. Dieses Repository zeigt, wie ein solcher Code entsteht, und beschreibt ein dafür entwickeltes kommerzielles Modul.

## Zwei Umsetzungen

| | Dieses Repository | Kommerzielles Modul |
|---|---|---|
| Sprache | JavaScript, im Browser | PHP |
| Zweck | öffentliche Demo | Einbindung in das Rechnungssystem eines Kunden |
| Code | einsehbar | privat, Auftragsarbeit |

## Das kommerzielle Modul

Es entstand als kommerzieller B2B-Auftrag und im Rahmen eines Berufspraktikums und wurde vom Kunden abgenommen.

- **Eingabe:** die KSeF-Nummer, optional mit dem Hash der Rechnungs-XML
- **Ausgabe:** QR-Code als SVG oder PNG; SVG braucht keine PHP-Erweiterung, PNG benötigt GD
- **Hash:** SHA-256 in Base64URL-Schreibweise (RFC 4648)
- **Arbeitet offline:** ohne externe API und ohne Composer; die QR-Bibliothek ist im Modul enthalten
- **Geliefert mit** automatisierten Tests, Anwendungsbeispiel und Integrationsdokumentation

## Die Demo

Der Prüflink (Code I) hat die Form:

```text
https://qr.ksef.mf.gov.pl/invoice/{NIP des Verkäufers}/{TT-MM-JJJJ}/{SHA-256-Hash in Base64URL}
```

Der Hash wird aus den exakten Bytes der Datei berechnet, denn schon ein geändertes Zeichen ergibt ein anderes Ergebnis. Unter dem Code steht die KSeF-Nummer oder das Wort OFFLINE, solange noch keine vergeben wurde. Der fertige Code lässt sich als SVG oder PNG herunterladen.

## Starten und Tests

```bash
npm ci
npm start     # http://localhost:4184
npx playwright install chromium   # einmalig
npm test
```

Die Tests vergleichen den Link mit dem Beispiel aus der Spezifikation, prüfen den Hash, lesen den erzeugten QR-Code zurück und stellen sicher, dass falsche Daten abgewiesen werden.

## Autor

Ksawery Bloch, [@TechniKsawery](https://github.com/TechniKsawery)
