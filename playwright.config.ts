import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
const CRAWLER_SPECS = /seo\.spec\.ts$/;

// e2e runs against the production build, so it checks the pre-rendered HTML
// that crawlers receive, not the dev server.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'on-first-retry',
  },
  projects: [
    // Viewport-independent checks of the pre-rendered HTML and crawler files run once.
    { name: 'crawler', testMatch: CRAWLER_SPECS, use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', testIgnore: CRAWLER_SPECS, use: { ...devices['Pixel 7'] } },
    {
      name: 'tablet',
      testIgnore: CRAWLER_SPECS,
      use: { ...devices['Desktop Chrome'], viewport: { width: 768, height: 1024 } },
    },
    {
      name: 'desktop',
      testIgnore: CRAWLER_SPECS,
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
  ],
  webServer: {
    command: `pnpm build && pnpm preview --port ${PORT} --strictPort`,
    port: PORT,
    reuseExistingServer: !process.env.CI,
  },
});
