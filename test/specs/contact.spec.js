import { skipIntro } from '../helpers/skipIntro.js';

const BASE = 'http://localhost:5173';

describe('Contact Page & Form', () => {

    beforeEach(async () => {
        await browser.url(`${BASE}/contact`);
        await skipIntro();
        // Wait for the lazy-loaded Contact component to render
        await $('form').waitForDisplayed({ timeout: 10000 });
    });

    // ─── Page Structure ───────────────────────────────────────────────────────
    it('should display the contact form', async () => {
        const form = await $('form');
        await expect(form).toBeDisplayed();
    });

    it('should show contact info section', async () => {
        const heading = await $('h2=Contact Information');
        await expect(heading).toBeDisplayed();
    });

    it('should show the Send us a Message heading', async () => {
        const heading = await $('h2=Send us a Message');
        await expect(heading).toBeDisplayed();
    });

    it('should display office address', async () => {
        const page = await $('body');
        const text = await page.getText();
        expect(text).toContain('Coimbatore');
    });

    it('should display phone number', async () => {
        const page = await $('body');
        const text = await page.getText();
        expect(text).toContain('+91 90439 19570');
    });

    it('should display email address', async () => {
        const page = await $('body');
        const text = await page.getText();
        expect(text).toContain('support@infolexus.com');
    });

    // ─── Form Fields ─────────────────────────────────────────────────────────
    it('should have a Full Name input', async () => {
        const input = await $('#name');
        await expect(input).toBeDisplayed();
        await expect(input).toHaveAttribute('placeholder', 'John Doe');
    });

    it('should have an Email Address input', async () => {
        const input = await $('#email');
        await expect(input).toBeDisplayed();
        await expect(input).toHaveAttribute('type', 'email');
        await expect(input).toHaveAttribute('placeholder', 'john@example.com');
    });

    it('should have a Subject input', async () => {
        const input = await $('#subject');
        await expect(input).toBeDisplayed();
        await expect(input).toHaveAttribute('placeholder', 'How can we help?');
    });

    it('should have a Message textarea', async () => {
        const textarea = await $('#message');
        await expect(textarea).toBeDisplayed();
        await expect(textarea).toHaveAttribute('placeholder', 'Tell us more about your project...');
    });

    it('should have a Send Message submit button', async () => {
        const btn = await $('button[type="submit"]');
        await expect(btn).toBeDisplayed();
        const text = await btn.getText();
        expect(text).toContain('Send Message');
    });

    // ─── Form Interaction ─────────────────────────────────────────────────────
    it('should type into the Full Name field', async () => {
        const input = await $('#name');
        await input.setValue('Test User');
        await expect(input).toHaveValue('Test User');
    });

    it('should type into the Email field', async () => {
        const input = await $('#email');
        await input.setValue('test@example.com');
        await expect(input).toHaveValue('test@example.com');
    });

    it('should type into the Subject field', async () => {
        const input = await $('#subject');
        await input.setValue('Integration Test Subject');
        await expect(input).toHaveValue('Integration Test Subject');
    });

    it('should type into the Message textarea', async () => {
        const textarea = await $('#message');
        await textarea.setValue('This is a test message from WebdriverIO.');
        await expect(textarea).toHaveValue('This is a test message from WebdriverIO.');
    });

    // ─── Full Form Fill ───────────────────────────────────────────────────────
    it('should fill all form fields correctly', async () => {
        await $('#name').setValue('Surya Prakash');
        await $('#email').setValue('surya@example.com');
        await $('#subject').setValue('Test Inquiry');
        await $('#message').setValue('Hello, this is an automated integration test message.');

        await expect($('#name')).toHaveValue('Surya Prakash');
        await expect($('#email')).toHaveValue('surya@example.com');
        await expect($('#subject')).toHaveValue('Test Inquiry');
        await expect($('#message')).toHaveValue('Hello, this is an automated integration test message.');
    });

    // ─── HTML5 Validation (required fields) ──────────────────────────────────
    it('should have required attribute on all fields', async () => {
        await expect($('#name')).toHaveAttribute('required', 'true');
        await expect($('#email')).toHaveAttribute('required', 'true');
        await expect($('#subject')).toHaveAttribute('required', 'true');
        await expect($('#message')).toHaveAttribute('required', 'true');
    });

    // ─── Map ─────────────────────────────────────────────────────────────────
    it('should display the embedded Google Maps iframe', async () => {
        const map = await $('iframe[title="Office Location"]');
        await expect(map).toBeDisplayed();
    });
});
