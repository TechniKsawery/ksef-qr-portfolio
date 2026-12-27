// KOD I według specyfikacji MF: https://github.com/CIRFMF/ksef-docs/blob/main/kody-qr.md
// Link: {adres środowiska}/invoice/{NIP sprzedawcy}/{DD-MM-RRRR}/{SHA-256 pliku XML w Base64URL}

const SVG = 'http://www.w3.org/2000/svg';

export async function skrotSha256(bajty) {
  const skrot = new Uint8Array(await crypto.subtle.digest('SHA-256', bajty));
  return btoa(String.fromCharCode(...skrot)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

export function poprawnyNip(nip) {
  if (!/^\d{10}$/.test(nip)) return false;
  const suma = [6, 5, 7, 2, 3, 4, 5, 6, 7].reduce((s, waga, i) => s + waga * Number(nip[i]), 0);
  return suma % 11 === Number(nip[9]);
}

/** Zwraca opis pierwszego problemu albo null, gdy dane są poprawne. */
export function sprawdzDane({ nip, data, skrot }) {
  if (!poprawnyNip(nip)) return 'NIP musi mieć 10 cyfr i poprawną cyfrę kontrolną.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return 'Podaj datę wystawienia faktury.';
  if (!/^[A-Za-z0-9_-]{43}$/.test(skrot)) return 'Skrót SHA-256 w Base64URL ma 43 znaki. Wczytaj plik XML, a policzy się sam.';
  return null;
}

/** data w formacie RRRR-MM-DD, tak jak w polu P_1 */
export function linkWeryfikacyjny({ adres, nip, data, skrot }) {
  const [rok, miesiac, dzien] = data.split('-');
  return `${adres}/invoice/${nip}/${dzien}-${miesiac}-${rok}/${skrot}`;
}

/** Odczytuje NIP sprzedawcy (Podmiot1) i datę wystawienia (P_1) z faktury ustrukturyzowanej. */
export function odczytajFakture(xml) {
  const dokument = new DOMParser().parseFromString(xml, 'application/xml');
  if (dokument.querySelector('parsererror')) throw new Error('To nie jest poprawny plik XML.');
  const sprzedawca = dokument.getElementsByTagNameNS('*', 'Podmiot1')[0];
  const nip = sprzedawca?.getElementsByTagNameNS('*', 'NIP')[0]?.textContent.trim();
  const data = dokument.getElementsByTagNameNS('*', 'P_1')[0]?.textContent.trim();
  if (!nip || !data) throw new Error('W pliku brakuje NIP-u sprzedawcy (Podmiot1) albo daty wystawienia (P_1).');
  return { nip, data };
}

/** Rysuje kod QR z podpisem, którego wymaga specyfikacja (numer KSeF albo OFFLINE). */
export function svgKodu(qr, podpis) {
  const margines = 4;
  const moduly = qr.getModuleCount();
  const szerokosc = moduly + 2 * margines;
  const wysokosc = szerokosc + 3;
  const element = (nazwa, atrybuty) => {
    const e = document.createElementNS(SVG, nazwa);
    for (const [klucz, wartosc] of Object.entries(atrybuty)) e.setAttribute(klucz, wartosc);
    return e;
  };

  let sciezka = '';
  for (let w = 0; w < moduly; w++) {
    for (let k = 0; k < moduly; k++) {
      if (qr.isDark(w, k)) sciezka += `M${k + margines} ${w + margines}h1v1h-1z`;
    }
  }
  const svg = element('svg', { viewBox: `0 0 ${szerokosc} ${wysokosc}`, width: szerokosc * 8, height: wysokosc * 8, role: 'img' });
  const tytul = element('title', {});
  tytul.textContent = `Kod QR weryfikujący fakturę: ${podpis}`;
  const tekst = element('text', {
    x: szerokosc / 2, y: wysokosc - 1.4, 'text-anchor': 'middle', 'font-family': 'Arial, sans-serif', 'font-size': 2.2, fill: '#000',
  });
  tekst.textContent = podpis;
  svg.append(tytul, element('rect', { width: '100%', height: '100%', fill: '#fff' }), element('path', { d: sciezka, 'shape-rendering': 'crispEdges' }), tekst);
  return svg;
}
