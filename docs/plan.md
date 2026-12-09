# Sports storefront implementation plan

Build a mobile-first Shopify theme for the synthetic Relay Field catalogue. The approved flow runs from the Track & Training collection through the Training Tee size selector to the cart.

1. Write a local browser fixture test for variant price, sold-out handling and the submitted ID and quantity. Observe the failure before adding the JS.
2. Build the Liquid sections and JSON templates with Shopify catalogue data, localized routes, and the native product form. Add a small CSS system and progressive variant selection.
3. Prepare a separate test for an authorised Shopify preview. Include synthetic seed data, merchant steps, a two-minute walkthrough and a CV bullet reflecting the checks run.
4. Run Shopify Theme Check and the local browser test from the committed source. Record evidence and verify that GitHub `main` matches the tested source in the private repository.
