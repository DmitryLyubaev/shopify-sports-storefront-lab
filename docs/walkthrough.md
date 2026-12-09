# Two-minute portfolio walkthrough

- **0:00 to 0:25** Open `theme/templates` and `catalogue/relay-field.json`. Introduce Relay Field and the collection, product and cart templates. Show the three catalogue products and point to the Training Tee stock difference between M and L.
- **0:25 to 0:55** Open `theme/sections/main-product.liquid` and `theme/assets/variant-picker.js`. Show how Liquid emits Shopify's actual variant IDs, prices and stock states, and how the browser updates the price and availability when a customer selects a size.
- **0:55 to 1:25** Open the [validation record](verification.md) and the local Playwright test. Show the sold-out M assertion and the request capture for L with quantity 2. Identify the browser page as a fixture. Its cart request is intercepted locally.
- **1:25 to 2:00** Open the [merchant guide](merchant-guide.md) and point to the preview script. On a future authorised preview, open Training Tee from Track & Training, show that M is sold out, then select L at AUD 32.00. Add quantity 2 and expect one cart line with the selected L ID and an AUD 64.00 subtotal. This Shopify check is deferred.
