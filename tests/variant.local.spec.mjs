import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

const origin = 'http://relay-field.test';
const fixture = new URL('./fixtures/training-tee.html', import.meta.url);
const asset = new URL('../theme/assets/variant-picker.js', import.meta.url);

test.beforeEach(async ({ page }) => {
  await page.route(`${origin}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());

    if (pathname === '/products/training-tee') {
      await route.fulfill({ contentType: 'text/html', body: await readFile(fixture, 'utf8') });
    } else if (pathname === '/variant-picker.js') {
      const script = await readFile(asset, 'utf8').catch((error) => {
        if (error.code === 'ENOENT') return '';
        throw error;
      });
      await route.fulfill({ contentType: 'text/javascript', body: script });
    } else {
      await route.abort();
    }
  });

  await page.goto(`${origin}/products/training-tee?preview=fixture`);
});

test('sold-out M updates the status and disables Add to cart', async ({ page }) => {
  const variant = page.getByLabel('Size');
  await expect(variant).toBeVisible();
  await variant.selectOption({ label: 'M (Sold out)' });

  await expect(page.getByTestId('variant-price')).toHaveText('A$30.00');
  await expect(page.getByTestId('variant-status')).toHaveText('Sold out');
  await expect(page.getByRole('button', { name: 'Sold out' })).toBeDisabled();
  await expect(page).toHaveURL(`${origin}/products/training-tee?preview=fixture&variant=102`);
});

test('returning to in-stock L posts the selected variant ID and quantity', async ({ page }) => {
  const variant = page.getByLabel('Size');
  await expect(variant).toBeVisible();
  await variant.selectOption({ label: 'M (Sold out)' });
  await variant.selectOption({ label: 'L' });
  await page.getByLabel('Quantity').fill('2');

  await expect(page.getByTestId('variant-price')).toHaveText('A$32.00');
  await expect(page.getByTestId('variant-status')).toHaveText('In stock');
  await expect(page.getByRole('button', { name: 'Add to cart' })).toBeEnabled();
  await page.route(`${origin}/cart/add`, (route) => route.fulfill({ status: 204 }));

  const request = page.waitForRequest(`${origin}/cart/add`);
  await page.getByRole('button', { name: 'Add to cart' }).click();
  const add = await request;
  expect(add.method()).toBe('POST');
  expect(Object.fromEntries(new URLSearchParams(add.postData()))).toEqual({ id: '103', quantity: '2' });
});
