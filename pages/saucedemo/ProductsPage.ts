import { Page } from "@playwright/test";

export class ProductsPage {
  constructor(private page: Page) {}

  async goToCart() {
    await this.page.click(".shopping_cart_link");
  }

  async addFirstItem() {
    await this.page.click("button[id^='add-to-cart']");
  }

  async removeFirstItemFromCart() {
    await this.page.click("button[id^='remove']");
  }
}
