import { Page } from "@playwright/test";

export class CheckoutPage {
  constructor(private page: Page) {}

  async checkout() {
    await this.page.click("#checkout");
    await this.page.fill("#first-name", "John");
    await this.page.fill("#last-name", "Doe");
    await this.page.fill("#postal-code", "12345");
    await this.page.click("#continue");
    await this.page.click("#finish");
    // Wait for the checkout complete page to load
    await this.page.waitForURL(/checkout-complete/, { timeout: 10000 });
  }

  async checkoutWithMissingInfo() {
    await this.page.click("#checkout");
    // Intentionally leave fields empty to trigger validation error
    await this.page.click("#continue");
  }
}
