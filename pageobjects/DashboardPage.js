const { expect } = require('@playwright/test');

class DashboardPage {
  constructor(page) {
    this.page = page;
    this.products = page.locator('.card-body');
    this.cartButton = page.locator("[routerlink*='cart']");
    this.addToCartToast = page.getByText('Product Added To Cart');
    this.cartCountBadge = page.locator("[routerlink*='cart'] label");
  }

  async addProductToCart(productName) {
    await this.products.first().waitFor();

    const count = await this.products.count();
    let productFound = false;

    for (let i = 0; i < count; i++) {
      const productText = await this.products.nth(i).locator('b').textContent();

      if (productText.trim() === productName) {
        productFound = true;
        await this.products.nth(i).locator('button:has-text("Add To Cart")').click();
        await expect(this.addToCartToast).toBeVisible({ timeout: 10000 });
        await expect(this.cartCountBadge).toHaveText(/\d+/, { timeout: 10000 });
        break;
      }
    }

    if (!productFound) {
      throw new Error(`Product not found on dashboard: ${productName}`);
    }
  }

  async goToCart() {
    await this.cartButton.click();
  }
}

module.exports = { DashboardPage };