# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pages-parcours.spec.ts >> Parcours données - sans thématique
- Location: e2e\pages-parcours.spec.ts:23:5

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/donnees?code=200054781&libelle=M%C3%A9tropole+du+Grand+Paris&type=epci
Call log:
  - navigating to "http://localhost:3000/donnees?code=200054781&libelle=M%C3%A9tropole+du+Grand+Paris&type=epci", waiting until "load"

```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | const TERRITORY = {
  4  |   code: '200054781',
  5  |   libelle: 'Métropole du Grand Paris',
  6  |   type: 'epci'
  7  | };
  8  | 
  9  | const params = new URLSearchParams({
  10 |   code: TERRITORY.code,
  11 |   libelle: TERRITORY.libelle,
  12 |   type: TERRITORY.type
  13 | }).toString();
  14 | 
  15 | test('Thématiques - roue systémique charge sans erreur', async ({ page }) => {
  16 |   const response = await page.goto(`/thematiques?${params}`);
  17 | 
  18 |   expect(response?.status()).toBeLessThan(400);
  19 |   await expect(page.locator('text="Something went wrong"')).not.toBeVisible();
  20 |   await expect(page.locator('h1').first()).toBeAttached();
  21 | });
  22 | 
  23 | test('Parcours données - sans thématique', async ({ page }) => {
> 24 |   const response = await page.goto(`/donnees?${params}`);
     |                               ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/donnees?code=200054781&libelle=M%C3%A9tropole+du+Grand+Paris&type=epci
  25 | 
  26 |   expect(response?.status()).toBeLessThan(400);
  27 |   await expect(page.locator('text="Something went wrong"')).not.toBeVisible();
  28 | });
  29 | 
  30 | const THEMATIQUES = [
  31 |   'Agriculture',
  32 |   'Aménagement',
  33 |   'Biodiversité',
  34 |   'Confort thermique',
  35 |   'Eau',
  36 |   'Forêts',
  37 |   'Gestion des risques',
  38 |   'Santé',
  39 |   'Air'
  40 | ];
  41 | 
  42 | for (const thematique of THEMATIQUES) {
  43 |   test(`Parcours données - thématique "${thematique}"`, async ({ page }) => {
  44 |     const url = `/donnees?${params}&thematique=${encodeURIComponent(thematique)}`;
  45 |     const response = await page.goto(url);
  46 | 
  47 |     expect(response?.status()).toBeLessThan(400);
  48 |     await expect(page.locator('text="Something went wrong"')).not.toBeVisible();
  49 |     await expect(page.locator('h1:not(.fr-modal__title)').first()).toBeVisible();
  50 |   });
  51 | }
  52 | 
  53 | const THEMATIQUES_IMPACTS = ['Agriculture', 'Confort thermique'];
  54 | 
  55 | for (const thematique of THEMATIQUES_IMPACTS) {
  56 |   test(`Parcours impacts - thématique "${thematique}"`, async ({ page }) => {
  57 |     const url = `/impacts?${params}&thematique=${encodeURIComponent(thematique)}`;
  58 |     const response = await page.goto(url);
  59 | 
  60 |     expect(response?.status()).toBeLessThan(400);
  61 |     await expect(page.locator('text="Something went wrong"')).not.toBeVisible();
  62 |     await expect(page.locator('h1:not(.fr-modal__title)').first()).toBeVisible();
  63 |   });
  64 | }
  65 | 
  66 | test('Parcours Patch4°C charge sans erreur', async ({ page }) => {
  67 |   const response = await page.goto(`/patch4c?${params}`);
  68 | 
  69 |   expect(response?.status()).toBeLessThan(400);
  70 |   await expect(page.locator('text="Something went wrong"')).not.toBeVisible();
  71 |   await expect(page.locator('h1:not(.fr-modal__title)').first()).toBeVisible();
  72 | });
  73 | 
```