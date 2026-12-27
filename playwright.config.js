import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'testy',
  reporter: process.env.CI ? 'github' : 'list',
  use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:4184' },
  webServer: { command: 'npm start', url: 'http://localhost:4184', reuseExistingServer: !process.env.CI },
});
