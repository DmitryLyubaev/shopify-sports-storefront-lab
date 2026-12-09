# Add and publish a product to the test collection

## Prepare the test catalogue

1. In the authorised test store, use Relay Field as the storefront name and AUD as the storefront currency. Use one inventory location that fulfils online orders and make sure the storefront test session uses AUD.
2. Go to **Products > Collections > Create collection**. Create a manual collection named **Track & Training**, check that its URL handle is `track-training`, and make it available to **Online Store**. [Shopify collection setup.](https://help.shopify.com/en/manual/products/collections/create-collection)
3. Repeat the product steps below for Training Tee, Pace Shorts and Court Socks using the titles, descriptions, handles, sizes, prices and stock levels in the [catalogue fixture](../catalogue/relay-field.json). Track inventory on every size and leave **Continue selling when out of stock** off. Training Tee M stays published with zero stock. L needs at least two units available.

## Add or update a product

1. Go to **Products > Add product**. Enter the title and description. Set the SEO URL handle to the fixture handle when reproducing the demo. Product photography is optional and the theme shows a placeholder when no image is set. [Shopify product editing.](https://help.shopify.com/en/manual/products/add-update-products/)
2. In **Variants**, add the **Size** option and its values. Set the price and tracked stock on each variant at the online fulfilment location. [Shopify variant setup.](https://help.shopify.com/en/manual/products/variants/add-variants)
3. Add the product to **Track & Training** under product organisation. Set its status to **Active**, include **Online Store** in Publishing and save. Where variant publishing is available, confirm all demo sizes are published to **Online Store**. [Shopify product availability.](https://help.shopify.com/en/manual/products/product-status) [Shopify variant publishing.](https://help.shopify.com/en/manual/products/variants/publish-variants)
4. Open the collection on the authorised theme preview. Confirm the product card appears and opens the correct page. For the Training Tee, select M and verify that it says **Sold out**. Then select L and confirm it is in stock at AUD 32.00.
