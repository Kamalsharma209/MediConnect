const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

  testMatch: '**/*.spec.js',

  timeout: 30000,

  use: {
    baseURL: 'http://127.0.0.1:3100',
    browserName: 'chromium',
    headless: true
  },

  webServer: {
    command: 'npx http-server . -p 3100 -a 127.0.0.1',
    url: 'http://127.0.0.1:3100',
    reuseExistingServer: false,
    timeout: 30000
  }
});
