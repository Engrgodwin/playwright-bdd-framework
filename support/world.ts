import { setWorldConstructor, World } from "@cucumber/cucumber";
import { chromium, Browser, Page, BrowserContext } from "@playwright/test";

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  async init() {
    // Launch headed when HEADLESS is explicitly set to "false" or when PWDEBUG is set.
    // This makes `PWDEBUG=1` useful for debugging (it will open the browser).
    const isHeaded = process.env.HEADLESS === "false" || !!process.env.PWDEBUG;
    this.browser = await chromium.launch({
      headless: !isHeaded,
      args: isHeaded ? ['--start-maximized'] : [],
    });
    this.context = await this.browser.newContext({
      viewport: isHeaded ? null : { width: 1280, height: 720 },
      ignoreHTTPSErrors: true,
    });
    this.page = await this.context.newPage();
    // Set default timeout for navigation
    this.page.setDefaultTimeout(30000);
    this.page.setDefaultNavigationTimeout(30000);
    // Ensure page is ready (not about:blank)
    // Small delay to ensure browser is fully initialized
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  async destroy() {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);

