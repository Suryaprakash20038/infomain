/**
 * The app shows a video Walkthrough intro on every fresh load.
 * This helper skips it so tests can reach the actual page content.
 */
export async function skipIntro() {
    // Wait for the Skip Intro button to appear
    const skipBtn = await $('button=Skip Intro');
    await skipBtn.waitForDisplayed({ timeout: 8000 });
    await skipBtn.click();

    // Wait for the intro overlay to disappear (Framer Motion fade-out ~800ms)
    await browser.pause(900);
}
