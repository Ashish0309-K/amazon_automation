const { devices } = require('@playwright/test');
module.exports = {
    timeout: 60_000,
    use: {
        headless: true,
        viewport: { width: 1280, height: 800 },
        actionTimeout: 30_000,
        ignoreHTTPSErrors: true,
        video: 'retain-on-failure',
        screenshot: 'only-on-failure'
    },
    testDir: './tests',
    projects: [
        { name: 'Chromium', use: { browserName: 'chromium' } }
    ]
};