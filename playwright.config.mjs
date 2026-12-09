import { defineConfig, devices } from '@playwright/test';

const mobileChromium = { ...devices['Pixel 7'], defaultBrowserType: 'chromium' };

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: { screenshot: 'off', trace: 'off', video: 'off' },
  projects: [
    {
      name: 'local',
      testMatch: 'variant.local.spec.mjs',
      use: mobileChromium,
    },
    {
      name: 'shopify-preview',
      testMatch: 'cart.preview.spec.mjs',
      use: { ...mobileChromium, storageState: process.env.SHOPIFY_PREVIEW_STORAGE_STATE },
    },
  ],
});
