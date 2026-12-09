import { expect, test } from '@playwright/test';

const previewUrl = process.env.SHOPIFY_PREVIEW_URL;

async function readCart(page, endpoint) {
  const response = await page.request.get(endpoint.href);
  expect(response.ok(), 'Shopify Cart API responded successfully').toBe(true);
  expect(response.headers()['content-type']).toContain('application/json');
  return response.json();
}

test('Training Tee size L reaches the Shopify cart at A$64 for two', async ({ page }) => {
  if (!previewUrl) throw new Error('Set SHOPIFY_PREVIEW_URL to the authorised test collection preview.');

  const preview = new URL(previewUrl);
  const isLocal = ['127.0.0.1', 'localhost'].includes(preview.hostname);
  if (preview.username || preview.password || !(preview.protocol === 'https:' || (isLocal && preview.protocol === 'http:'))) {
    throw new Error('Use an HTTPS preview URL or a loopback Shopify CLI preview URL.');
  }

  await page.goto(preview.href);
  await expect(page.getByRole('heading', { name: 'Track & Training', exact: true })).toBeVisible();
  for (const title of ['Training Tee', 'Pace Shorts', 'Court Socks']) {
    await expect(page.getByRole('link', { name: title, exact: true })).toBeVisible();
  }

  const navigation = page.getByRole('navigation', { name: 'Main navigation' });
  const cartHref = await navigation.getByRole('link', { name: /^Cart \d+$/ }).getAttribute('href');
  const cartEndpoint = new URL(cartHref, page.url());
  cartEndpoint.pathname = `${cartEndpoint.pathname.replace(/\/$/, '')}.js`;
  const startingCart = await readCart(page, cartEndpoint);
  expect(startingCart.item_count, 'Start with an empty test cart').toBe(0);
  expect(startingCart.currency, 'The test storefront should display Australian dollars').toBe('AUD');

  await page.getByRole('link', { name: 'Training Tee', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Training Tee', exact: true })).toBeVisible();
  const variant = page.getByLabel('Size', { exact: true });
  await variant.selectOption({ label: 'M (Sold out)' });
  await expect(page.getByTestId('variant-status')).toHaveText('Sold out');
  await expect(page.getByRole('button', { name: 'Sold out' })).toBeDisabled();

  await variant.selectOption({ label: 'L' });
  const selectedVariant = await variant.inputValue();
  expect(selectedVariant).toMatch(/^\d+$/);
  await expect(page.getByTestId('variant-price')).toHaveText(/\b32(?:[.,]00)?\b/);
  await expect(page.getByTestId('variant-status')).toHaveText('In stock');
  await page.getByLabel('Quantity', { exact: true }).fill('2');
  await page.getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.getByRole('heading', { name: 'Your kit bag', exact: true })).toBeVisible();
  const line = page.getByTestId('cart-line');
  await expect(line).toHaveCount(1);
  await expect(line.getByRole('link', { name: 'Training Tee', exact: true })).toBeVisible();
  await expect(line.getByTestId('cart-variant')).toHaveText('L');
  await expect(line.getByLabel(/^Quantity/)).toHaveValue('2');
  await expect(line.getByTestId('cart-line-price')).toHaveText(/\b64(?:[.,]00)?\b/);
  await expect(page.getByTestId('cart-subtotal')).toHaveText(/\b64(?:[.,]00)?\b/);

  const cart = await readCart(page, cartEndpoint);
  expect(cart).toMatchObject({ currency: 'AUD', item_count: 2, items_subtotal_price: 6400, total_price: 6400 });
  expect(cart.items).toHaveLength(1);
  expect(cart.items[0]).toMatchObject({ variant_title: 'L', quantity: 2, final_price: 3200, final_line_price: 6400 });
  expect(String(cart.items[0].variant_id)).toBe(selectedVariant);
});
