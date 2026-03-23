import { skipIntro } from '../helpers/skipIntro.js';

const BASE = 'http://localhost:5173';

describe('Page Navigation', () => {

    // ─── Home ────────────────────────────────────────────────────────────────
    it('should load the Home page', async () => {
        await browser.url(BASE);
        await skipIntro();

        const body = await $('body');
        await expect(body).toBeDisplayed();
        await expect(browser).toHaveUrlContaining('localhost');
    });

    // ─── About ───────────────────────────────────────────────────────────────
    it('should navigate to /about', async () => {
        await browser.url(`${BASE}/about`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/about');
        const main = await $('main');
        await expect(main).toBeDisplayed();
    });

    // ─── Contact ─────────────────────────────────────────────────────────────
    it('should navigate to /contact', async () => {
        await browser.url(`${BASE}/contact`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/contact');
    });

    // ─── Careers ─────────────────────────────────────────────────────────────
    it('should navigate to /careers', async () => {
        await browser.url(`${BASE}/careers`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/careers');
    });

    // ─── Clients ─────────────────────────────────────────────────────────────
    it('should navigate to /clients', async () => {
        await browser.url(`${BASE}/clients`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/clients');
    });

    // ─── Technologies ────────────────────────────────────────────────────────
    it('should navigate to /technologies', async () => {
        await browser.url(`${BASE}/technologies`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/technologies');
    });

    // ─── Pricing ─────────────────────────────────────────────────────────────
    it('should navigate to /pricing', async () => {
        await browser.url(`${BASE}/pricing`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/pricing');
    });

    // ─── HR Services ─────────────────────────────────────────────────────────
    it('should navigate to /hr-services', async () => {
        await browser.url(`${BASE}/hr-services`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/hr-services');
    });

    it('should navigate to /hr-services/placement-support', async () => {
        await browser.url(`${BASE}/hr-services/placement-support`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/hr-services/placement-support');
    });

    it('should navigate to /hr-services/recruitment-solutions', async () => {
        await browser.url(`${BASE}/hr-services/recruitment-solutions`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/hr-services/recruitment-solutions');
    });

    // ─── Digital Marketing ───────────────────────────────────────────────────
    it('should navigate to /dm-services', async () => {
        await browser.url(`${BASE}/dm-services`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/dm-services');
    });

    // ─── Trainings ───────────────────────────────────────────────────────────
    it('should navigate to /trainings/colleges', async () => {
        await browser.url(`${BASE}/trainings/colleges`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/trainings/colleges');
    });

    it('should navigate to /trainings/graduates', async () => {
        await browser.url(`${BASE}/trainings/graduates`);
        await skipIntro();

        await expect(browser).toHaveUrlContaining('/trainings/graduates');
    });
});
