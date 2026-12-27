import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import jsQR from 'jsqr';
import { PNG } from 'pngjs';

const link = (page) => page.locator('#link');

// Na starcie wczytuje się przykładowa faktura; czekamy, żeby nie nadpisała danych z testu.
test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(link(page)).toBeVisible();
});

test('link zgadza się z przykładem ze specyfikacji MF', async ({ page }) => {
  await page.getByLabel('NIP sprzedawcy').fill('111-111-11-11');
  await page.getByLabel('Data wystawienia').fill('2026-02-01');
  await page.getByLabel('Skrót SHA-256').fill('UtQp9Gpc51y-u3xApZjIjgkpZ01js-J8KflSPW8WzIE');
  await page.getByRole('button', { name: 'Generuj kod QR' }).click();
  await expect(link(page)).toHaveText(
    'https://qr-test.ksef.mf.gov.pl/invoice/1111111111/01-02-2026/UtQp9Gpc51y-u3xApZjIjgkpZ01js-J8KflSPW8WzIE',
  );
});

test('skrót liczony jest z bajtów wybranego pliku', async ({ page }) => {
  const xml = Buffer.from(
    '<?xml version="1.0"?>\r\n<Faktura><Podmiot1><NIP>5260250274</NIP></Podmiot1><Fa><P_1>2026-03-15</P_1></Fa></Faktura>\r\n',
  );
  await page.getByLabel('Plik XML faktury').setInputFiles({ name: 'faktura.xml', mimeType: 'text/xml', buffer: xml });
  const skrot = createHash('sha256').update(xml).digest('base64url');
  await expect(link(page)).toHaveText(`https://qr-test.ksef.mf.gov.pl/invoice/5260250274/15-03-2026/${skrot}`);
});

test('kod QR da się odczytać i prowadzi do tego samego linku', async ({ page }) => {
  await expect(page.locator('#dlPng')).toHaveAttribute('href', /^data:image\/png/);
  const [pobrany] = await Promise.all([page.waitForEvent('download'), page.getByText('Pobierz PNG').click()]);
  const { data, width, height } = PNG.sync.read(readFileSync(await pobrany.path()));
  expect(jsQR(new Uint8ClampedArray(data), width, height)?.data).toBe(await link(page).textContent());
});

test('bez numeru KSeF pod kodem jest napis OFFLINE', async ({ page }) => {
  await expect(page.locator('#qrbox text')).toHaveText('1111111111-20260201-010203040506-AB');
  await page.getByLabel('Numer KSeF').fill('');
  await page.getByRole('button', { name: 'Generuj kod QR' }).click();
  await expect(page.locator('#qrbox text')).toHaveText('OFFLINE');
});

test('błędne dane są odrzucane z wyjaśnieniem', async ({ page }) => {
  await page.getByLabel('NIP sprzedawcy').fill('1234567890');
  await page.getByRole('button', { name: 'Generuj kod QR' }).click();
  await expect(page.getByRole('alert')).toContainText('NIP musi mieć 10 cyfr');
  await expect(link(page)).toBeHidden();
  await page.getByLabel('Plik XML faktury').setInputFiles({ name: 'zly.xml', mimeType: 'text/xml', buffer: Buffer.from('to nie xml') });
  await expect(page.getByRole('alert')).toContainText('To nie jest poprawny plik XML');
});
