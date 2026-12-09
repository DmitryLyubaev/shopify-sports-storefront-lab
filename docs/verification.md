# Validation record

Checks ran on 9 December 2026 on Windows with Shopify CLI 3.94.3, Node.js 24.14.0 and Playwright 1.65.2. The follow-up commit adds this record. [Tested source commit `163b98e500f7c414e178a13e562b8d13928852df`.](https://github.com/DmitryLyubaev/shopify-sports-storefront-lab/commit/163b98e500f7c414e178a13e562b8d13928852df)

| Check | Result |
| --- | --- |
| `npm ci --offline --no-audit --no-fund` | Passed. Installed the locked test dependencies from the local npm cache. |
| `shopify theme check --path theme` | Passed. Shopify Theme Check inspected 13 files and reported zero offenses. |
| `npm test` | Passed. Both local Chromium tests exercised the actual variant picker JavaScript in a mobile fixture. |
| `npm run test:preview -- --list` | Passed. Playwright discovered one Shopify preview test. |

The fixture verified that selecting M showed **Sold out** and disabled the add button. Selecting L showed **A$32.00**, enabled the button and submitted the fixture's L variant ID with quantity 2. The fixture intercepted the form request locally.

## Deferred Shopify preview

Shopify rendering, inventory enforcement and the native cart have yet to be verified on a store. The prepared test checks collection navigation, variant selection and the resulting cart page. It reads Shopify's cart response to match the actual selected L variant ID and check the quantity of 2 and the AUD 64.00 subtotal.
