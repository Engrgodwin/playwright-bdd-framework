import { Page } from "@playwright/test";

export class LoginPage {
  constructor(private page: Page) {}

  async open() {
    // Navigate to the page - use domcontentloaded for faster, more reliable loading
    await this.page.goto("https://www.saucedemo.com/", { 
      waitUntil: "domcontentloaded",
      timeout: 30000 
    });
    
    // Wait for the login form to be visible - this ensures the page is fully rendered
    await this.page.waitForSelector("#user-name", { state: "visible", timeout: 20000 });
  }

  async login(username: string, password: string) {
    await this.page.fill("#user-name", username);
    await this.page.fill("#password", password);
    await this.page.click("#login-button");
  }
}
