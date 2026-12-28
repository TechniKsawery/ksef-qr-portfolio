# KSeF 2.0 verification QR codes: case study

🇬🇧 English · 🇵🇱 [Polski](README.pl.md) · 🇩🇪 [Deutsch](README.de.md)

[![CI](https://github.com/TechniKsawery/ksef-qr-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/TechniKsawery/ksef-qr-portfolio/actions/workflows/ci.yml)

> ▶️ **[Open the live demo](https://techniksawery.github.io/ksef-qr-portfolio/)**
>
> Pick an invoice XML file. The page computes its SHA-256 hash and builds the verification link and QR code in the format from the [Ministry of Finance specification](https://github.com/CIRFMF/ksef-docs/blob/main/kody-qr.md). Nothing is sent to a server. The interface is in Polish.

![QR code generator](docs/demo.png)

KSeF is Poland's national e-invoicing system. An invoice handed to a buyer outside KSeF, for example as a PDF or a printout, has to carry a QR code that lets the buyer verify it. This repository shows how such a code is built and describes a commercial module made for that purpose.

## Two implementations

| | This repository | Commercial module |
|---|---|---|
| Language | JavaScript, in the browser | PHP |
| Purpose | public demo | integration with a client's invoicing system |
| Code | open to view | private, made to order |

## The commercial module

Made as a commercial B2B assignment and a vocational internship, then accepted by the client.

- **Input:** the KSeF number, optionally with the hash of the invoice XML
- **Output:** a QR code as SVG or PNG; SVG needs no PHP extensions, PNG needs GD
- **Hash:** SHA-256 written as Base64URL (RFC 4648)
- **Works offline:** no external API and no Composer; the QR library is included in the module
- **Delivered with** automated tests, a usage example and integration documentation

## The demo

The verification link (code I) has the form:

```text
https://qr.ksef.mf.gov.pl/invoice/{seller NIP}/{DD-MM-YYYY}/{SHA-256 hash as Base64URL}
```

The hash is computed from the exact bytes of the file, because even one changed character gives a different result. Under the code there is the KSeF number, or the word OFFLINE when it has not been assigned yet. The finished code can be downloaded as SVG or PNG.

## Running and tests

```bash
npm ci
npm start     # http://localhost:4184
npx playwright install chromium   # once
npm test
```

The tests compare the link with the example from the specification, check the hash, read the generated QR code back and check that wrong data is rejected.

## Author

Ksawery Bloch, [@TechniKsawery](https://github.com/TechniKsawery)
