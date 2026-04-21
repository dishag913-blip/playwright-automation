const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
  }

  getCartProductHeading(productName) {
    return this.page.getByRole('heading', { name: productName, exact: true });
  }

  async verifyProductInCart(productName) {
    await expect(this.getCartProductHeading(productName)).toBeVisible();
    return true;
  }
}

module.exports = { CartPage };