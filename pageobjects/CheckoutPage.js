const { expect } = require('@playwright/test');

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.getByText('Checkout');
    this.countryInput = page.getByPlaceholder('Select Country');
    this.emailInput = page.locator('.user__name input').first();
    this.placeOrderButton = page.locator('.action__submit');
    this.countryOptions = page.locator('.ta-results button');
    this.typeaheadBackdrop = page.locator('.ta-backdrop');
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }

  async fillShippingInfo({ email, country }) {
    await this.emailInput.fill(email);

    await this.countryInput.click();
    await this.countryInput.fill('');
    await this.countryInput.pressSequentially(country.slice(0, 3), { delay: 100 });

    await this.countryOptions.first().waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    const option = this.countryOptions.filter({ hasText: new RegExp(`\\b${country}\\b`, 'i') }).first();

    if (await option.isVisible({ timeout: 1000 }).catch(() => false)) {
      await option.click();
    } else {
      await this.countryInput.fill(country);
      await this.countryInput.press('ArrowDown').catch(() => {});
      await this.countryInput.press('Enter').catch(() => {});
    }

    await this.countryInput.press('Tab');
    await this.typeaheadBackdrop.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});

    await expect(this.emailInput).toHaveValue(email);
    await expect(this.countryInput).toHaveValue(country);
    await expect(this.page.locator('body')).not.toContainText('Please Enter Full Shipping Information');
  }

  async placeOrder() {
    await this.typeaheadBackdrop.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
    await this.placeOrderButton.scrollIntoViewIfNeeded();
    await this.placeOrderButton.click();
  }

  async verifyOrderSuccess() {
    await expect(this.page.getByRole('heading', { name: /thank.?you for the order\./i })).toBeVisible();
  }
}

module.exports = { CheckoutPage };