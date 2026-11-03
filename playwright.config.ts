import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: false,
  workers: 1,
  timeout: 30000,
  use: {
    baseURL: 'http://127.0.0.1:3100',
    browserName: 'chromium',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 1000 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: 'reduced-motion', use: { viewport: { width: 1280, height: 900 }, contextOptions: { reducedMotion: 'reduce' } } },
  ],
  webServer: {
    command: 'npm run start -- -p 3100 -H 127.0.0.1',
    url: 'http://127.0.0.1:3100',
    reuseExistingServer: true,
    timeout: 120000,
    env: { NEXT_TELEMETRY_DISABLED: '1', AUDIT_RATE_LIMIT_DISABLED: '1' },
  },
})
