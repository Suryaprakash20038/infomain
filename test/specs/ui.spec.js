import { skipIntro } from '../helpers/skipIntro.js';

const BASE = 'http://localhost:5173';

describe('UI Layout & Components', () => {

    before(async () => {
        await browser.url(BASE);
        await skipIntro();
    });

    // ─── Navbar ───────────────────────────────────────────────────────────────
    it('should display the navbar', async () => {
        const nav = await $('nav');
        await expect(nav).toBeDisplayed();
    });

    it('should have the Infolexus logo image in navbar', async () => {
        const nav = await $('nav');
        const logo = await nav.$('img');
        await expect(logo).toBeDisplayed();
    });

    // ─── Footer ───────────────────────────────────────────────────────────────
    it('should display the footer', async () => {
        // Scroll to bottom to make footer visible
        await browser.execute(() => window.scrollTo(0, document.body.scrollHeight));
        await browser.pause(500);

        const footer = await $('footer');
        await expect(footer).toBeDisplayed();
    });

    // ─── Home Page Content ────────────────────────────────────────────────────
    it('should render the homepage main content', async () => {
        await browser.url(BASE);
        await skipIntro();

        const main = await $('main');
        await expect(main).toBeDisplayed();
    });

    it('should not show the intro overlay after skipping', async () => {
        await browser.url(BASE);
        await skipIntro();

        // The video overlay should be gone (z-[9999] fixed div)
        const overlay = await $('[class*="fixed"][class*="inset-0"][class*="z-"]');
        const isDisplayed = await overlay.isDisplayed().catch(() => false);
        expect(isDisplayed).toBe(false);
    });

    // ─── Responsive: window resize ───────────────────────────────────────────
    it('should still show navbar on mobile viewport (375px)', async () => {
        await browser.setWindowSize(375, 812);
        await browser.url(BASE);
        await skipIntro();

        const nav = await $('nav');
        await expect(nav).toBeDisplayed();

        // Reset to desktop
        await browser.setWindowSize(1440, 900);
    });

    // ─── About Page ───────────────────────────────────────────────────────────
    it('should render content on /about page', async () => {
        await browser.url(`${BASE}/about`);
        await skipIntro();

        const main = await $('main');
        await expect(main).toBeDisplayed();
        const text = await main.getText();
        expect(text.length).toBeGreaterThan(50);
    });

    // ─── Careers Page ────────────────────────────────────────────────────────
    it('should render content on /careers page', async () => {
        await browser.url(`${BASE}/careers`);
        await skipIntro();

        const main = await $('main');
        await expect(main).toBeDisplayed();
    });

    // ─── Page Title ──────────────────────────────────────────────────────────
    it('should have a non-empty page title', async () => {
        await browser.url(BASE);
        await skipIntro();

        const title = await browser.getTitle();
        expect(title.length).toBeGreaterThan(0);
    });

    // ─── No App-Level JS Errors ───────────────────────────────────────────────
    it('should load home page without app-level JS errors', async () => {
        await browser.url(BASE);
        await skipIntro();

        const logs = await browser.getLogs('browser');
        const appErrors = logs.filter(log =>
            log.level === 'SEVERE' &&
            log.message.includes('localhost:5173')
        );
        expect(appErrors.length).toBe(0);
    });
});
