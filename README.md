# Relay Field Shopify storefront lab

Relay Field is an original mobile-first Online Store 2.0 theme for a synthetic sports retailer. The local demo verifies size availability and the variant and quantity submitted by the add-to-cart form. The Shopify dev-store run is deferred. It will verify the full collection-to-cart journey and the expected A$64.00 subtotal for two Training Tees in size L.

- `theme/` contains the Liquid layout, JSON templates, sections, CSS and a small vanilla JavaScript variant picker. The theme reads products, prices, availability and cart lines from Shopify. The product form submits the selected variant ID and quantity through Shopify's native cart flow.
- [`catalogue/relay-field.json`](catalogue/relay-field.json) contains the three synthetic products, sizes, AUD prices and stock levels to enter in the test store.
- [`tests/`](tests/) contains an offline Playwright fixture that uses the real variant picker asset and a separate test for an authorised Shopify preview.

## Local checks

Run these commands from the repository root in PowerShell with Node.js and Shopify CLI installed.

```powershell
npm ci
npx playwright install chromium
shopify theme check --path theme
npm test
```

Theme Check inspects the theme source. Local Playwright serves a fixture in Chromium without contacting a store. It checks sold-out handling, the displayed variant price and the add-to-cart form payload. [See the validation record for the tested commit and results.](docs/verification.md)

## Shopify preview

The Shopify preview run is deferred. For a future authorised run, seed the catalogue using the [merchant guide](docs/merchant-guide.md). Open the unpublished development theme on that store using Shopify CLI. In the theme editor, select **Theme settings > Storefront > Shop collection > Track & Training** and save. Start with an empty storefront cart and no active automatic discounts. Use the collection's storefront preview URL, including any required preview parameters. [Shopify CLI preview documentation.](https://shopify.dev/docs/api/shopify-cli/theme/theme-dev)

```powershell
$env:SHOPIFY_PREVIEW_URL = '<authorised preview URL for /collections/track-training>'
# For a preview that requires a browser session, use a locally saved Playwright storage state.
# $env:SHOPIFY_PREVIEW_STORAGE_STATE = '.auth/shopify-preview.json'
npm run test:preview
```

The script reads Shopify's Cart API from the same browser session. It checks that the cart contains exactly one line with the chosen L variant ID, quantity 2 and an AUD subtotal of 64.00. Keep preview URLs and storage state out of Git. [Shopify Cart API documentation.](https://shopify.dev/docs/api/ajax/reference/cart)

## Portfolio walkthrough

See the [two-minute walkthrough](docs/walkthrough.md) for the current demo and the future store check.

**CV bullet**

- Built a mobile-first Shopify Liquid storefront for a synthetic sports catalogue. Validated the theme with Shopify Theme Check and used Playwright to verify sold-out size handling and selected variant form submission against a local fixture.
