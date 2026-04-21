const { test, expect } = require('@playwright/test');
const { POMManager } = require('../pageobjects/POMManager');
const { loginData } = require('../test-data/loginData');

test('Client App - Full Order Flow', async ({ page }) => {
  const pomManager = new POMManager(page);

  const loginPage = pomManager.getLoginPage();
  const dashboardPage = pomManager.getDashboardPage();
  const cartPage = pomManager.getCartPage();
  const checkoutPage = pomManager.getCheckoutPage();

  await loginPage.goTo();
  await loginPage.validLogin(loginData[0].email, loginData[0].password);

  await dashboardPage.addProductToCart(loginData[0].productName);
  await dashboardPage.goToCart();

  await expect(cartPage.getCartProductHeading(loginData[0].productName)).toBeVisible();

  await checkoutPage.goToCheckout();
  await checkoutPage.fillShippingInfo({
    email: loginData[0].email,
    country: 'India'
  });
  await checkoutPage.placeOrder();
  await checkoutPage.verifyOrderSuccess();
});