import { Page, expect } from '@playwright/test';

export class ProductsPage {

  constructor(private page: Page) {}

  async verifyProductsPage() {
    await expect(this.page).toHaveURL(/inventory/);
  }

  async addFirstProductToCart() {
    await this.page.click('button:has-text("Add to cart")');
  }

  async openCart() {
    await this.page.click('.shopping_cart_link');
  }
}