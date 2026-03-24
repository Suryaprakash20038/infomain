import fs from 'node:fs';
import path from 'node:path';

const isCI = process.env.CI === 'true';

export const config = {
    runner: 'local',
    specs: ['./test/specs/**/*.spec.js'],
    exclude: [],
    maxInstances: 1,

    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: [
                '--window-size=1440,900',
                ...(isCI ? [
                    '--headless=new',
                    '--disable-gpu',
                    '--no-sandbox',
                    '--disable-dev-shm-usage',
                ] : []),
            ]
        }
    }],

    logLevel: 'warn',
    bail: 0,
    baseUrl: 'http://localhost:5173',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    services: ['chromedriver'],

    framework: 'mocha',
    reporters: ['spec'],

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    afterTest: async function (test, _context, { error }) {
        if (error) {
            const screenshotDir = path.join(process.cwd(), 'test', 'screenshots');
            if (!fs.existsSync(screenshotDir)) {
                fs.mkdirSync(screenshotDir, { recursive: true });
            }
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const safeName = test.title.replace(/[^a-z0-9]/gi, '_').substring(0, 80);
            const filename = path.join(screenshotDir, `${safeName}_${timestamp}.png`);
            const screenshot = await browser.takeScreenshot();
            fs.writeFileSync(filename, Buffer.from(screenshot, 'base64'));
        }
    }
};
