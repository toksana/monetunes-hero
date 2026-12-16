import { defineConfig } from 'vitest/config';

// Kept separate from vite.config.ts: the React Router plugin builds the whole
// app and is not meant to run inside the test runner.
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['app/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
    restoreMocks: true,
    passWithNoTests: true,
  },
});
