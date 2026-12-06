/**
 * T5.2 / T5.3 (#73, #71): "Dónde encontrarlo" in the Pokémon sheet — a gift,
 * a wild spawn, a curated starter, a version exclusive, and the
 * evolution-only empty state with its hint and the family strip.
 */
import { expect, test, type Page } from '@playwright/test';

async function openSheet(page: Page, game: string, name: string) {
  await page.goto(`./juego/${game}`);
  const input = page.locator('#picker-input');
  await expect(input).toBeVisible();
  await input.fill(name);
  await page.locator('#picker-list [role="option"]').first().click();
  const sheet = page.locator(`section[aria-label="${name}"]`);
  await sheet.getByRole('button', { name: /Dónde encontrarlo/ }).click();
  return sheet;
}

test('where to find: gift, wild, curated and version exclusive', async ({ page }) => {
  let sheet = await openSheet(page, 'emerald', 'Treecko');
  await expect(sheet.getByRole('region', { name: 'Regalos' })).toContainText('Ruta 101');

  sheet = await openSheet(page, 'emerald', 'Ralts');
  const wild = sheet.getByRole('region', { name: 'En estado salvaje' });
  await expect(wild).toContainText('Ruta 102');
  await expect(wild).toContainText('4%');

  sheet = await openSheet(page, 'red-blue', 'Charmander');
  await expect(sheet.getByText('curado')).toBeVisible();

  sheet = await openSheet(page, 'gold-silver', 'Caterpie');
  await expect(sheet.getByText('Oro', { exact: true }).first()).toBeVisible();
});

test('evolution-only species explain how to get them', async ({ page }) => {
  const sheet = await openSheet(page, 'emerald', 'Bellossom');
  await expect(sheet.getByText('Sin datos de encuentro en este juego.')).toBeVisible();
  await expect(sheet.getByText(/Consigue a Gloom y evoluciónalo: Piedra Solar/)).toBeVisible();
  const family = sheet.getByRole('list', { name: 'Familia evolutiva' });
  await expect(family).toContainText('Oddish');
  await expect(family).toContainText('Piedra Solar');
});
