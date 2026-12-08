import { defineConfig } from '@playwright/test';
export default defineConfig({
 timeout: 60_000,
 testDir: './tests', fullyParallel: false, workers: 1,
 reporter: 'list', use: { baseURL: 'http://127.0.0.1:4173', headless: true },
 webServer: { command: 'npm run preview -- --host 127.0.0.1 --port 4173', url: 'http://127.0.0.1:4173', reuseExistingServer: !process.env.CI },
 projects: [
  { name: 'Máy tính', use: { viewport: { width: 1440, height: 1000 } } },
  { testIgnore: ['**/robots.spec.ts','**/glb.spec.ts'], name: 'Máy tính bảng', use: { viewport: { width: 768, height: 1024 } } },
  { testIgnore: ['**/robots.spec.ts','**/glb.spec.ts'], name: 'Điện thoại', use: { viewport: { width: 390, height: 844 } } },
  { testIgnore: ['**/robots.spec.ts','**/glb.spec.ts'], name: 'Điện thoại nhỏ', use: { viewport: { width: 320, height: 568 } } },
  { testIgnore: ['**/robots.spec.ts','**/glb.spec.ts'], name: 'Điện thoại ngang', use: { viewport: { width: 844, height: 390 } } },
 ]
});
