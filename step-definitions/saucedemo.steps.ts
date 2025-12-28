import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { LoginPage } from "../pages/saucedemo/LoginPage";
import { ProductsPage } from "../pages/saucedemo/ProductsPage";
import { CheckoutPage } from "../pages/saucedemo/CheckoutPage";

Given("I open Saucedemo", async function () {
  const page = this.page;
  this.login = new LoginPage(page);
  this.products = new ProductsPage(page);
  this.checkout = new CheckoutPage(page);
  await this.login.open();
});

When("I login with valid credentials", async function () {
  const page = this.page;
  if (!this.login) {
    this.login = new LoginPage(page);
  }
  await this.login.login("standard_user", "secret_sauce");
});

Then("I should land on product page", async function () {
  const page = this.page;
  await expect(page).toHaveURL(/inventory/);
});

When("I login with invalid credentials", async function () {
  const page = this.page;
  if (!this.login) {
    this.login = new LoginPage(page);
    await this.login.open();
  }
  await this.login.login("wrong", "wrong");
});

Then("I should see error message", async function () {
  const page = this.page;
  await expect(page.locator(".error-message-container")).toBeVisible();
});

When("I login with locked out user credentials", async function () {
  const page = this.page;
  if (!this.login) {
    this.login = new LoginPage(page);
  }
  await this.login.open();
  await this.login.login("locked_out_user", "secret_sauce");
});

Then("I should see locked out error message", async function () {
  const page = this.page;
  await expect(page.locator(".error-message-container")).toBeVisible();
  await expect(page.locator(".error-message-container")).toContainText("locked out");
});

Given("I login successfully", async function () {
  const page = this.page;
  this.login = new LoginPage(page);
  this.products = new ProductsPage(page);
  this.checkout = new CheckoutPage(page);
  await this.login.open();
  await this.login.login("standard_user", "secret_sauce");
});

When("I add a product to cart", async function () {
  const page = this.page;
  if (!this.products) {
    this.products = new ProductsPage(page);
  }
  await this.products.addFirstItem();
  await this.products.goToCart();
});

Then("I should see item in cart", async function () {
  const page = this.page;
  await expect(page.locator(".cart_item")).toBeVisible();
});

When("I checkout", async function () {
  const page = this.page;
  if (!this.checkout) {
    this.checkout = new CheckoutPage(page);
  }
  await this.checkout.checkout();
});

Then("I should see order success message", { timeout: 30000 }, async function () {
  const page = this.page;
  // Wait for the checkout complete page to load
  await page.waitForURL(/checkout-complete/, { timeout: 10000 });
  // Check for the success message - the actual text is "Thank you for your order!"
  const completeHeader = page.locator(".complete-header");
  await expect(completeHeader).toBeVisible({ timeout: 10000 });
  // Match the actual text on the page (case-insensitive)
  await expect(completeHeader).toContainText("Thank you for your order", { timeout: 5000 });
});

When("I checkout with missing information", async function () {
  const page = this.page;
  if (!this.checkout) {
    this.checkout = new CheckoutPage(page);
  }
  await this.checkout.checkoutWithMissingInfo();
});

Then("I should see error message for missing information", async function () {
  const page = this.page;
  await expect(page.locator(".error-message-container")).toBeVisible();
});

When("I remove the product from cart", async function () {
  const page = this.page;
  if (!this.products) {
    this.products = new ProductsPage(page);
  }
  await this.products.removeFirstItemFromCart();
});

Then("I should see the cart is empty", async function () {
  const page = this.page;
  await expect(page.locator(".cart_item")).toHaveCount(0);
}); 