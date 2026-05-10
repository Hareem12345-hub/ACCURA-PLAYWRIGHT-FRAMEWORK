import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

import { users, checkoutData } from '../utils/testData';

test('User Places Order Successfully', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();

  await loginPage.login(
    users.standard.username,
    users.standard.password
  );

  await productsPage.addFirstProductToCart();

  await productsPage.openCart();

  await cartPage.verifyItemAdded();

  await cartPage.checkout();

  await checkoutPage.fillCheckoutInfo(
    checkoutData.firstName,
    checkoutData.lastName,
    checkoutData.postalCode
  );

  await checkoutPage.continueCheckout();

  await checkoutPage.finishOrder();

  await checkoutPage.verifyOrderSuccess();
});