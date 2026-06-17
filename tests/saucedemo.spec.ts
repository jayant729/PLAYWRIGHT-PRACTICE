import { test, expect } from '@playwright/test';

test('Complete purchase flow', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Add Backpack
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open Cart
  await page.locator('.shopping_cart_link').click();

  // Checkout
  await page.locator('[data-test="checkout"]').click();

  await page.fill('[data-test="firstName"]', 'Jayant');
  await page.fill('[data-test="lastName"]', 'More');
  await page.fill('[data-test="postalCode"]', '590001');

  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();

  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');

    //completed the entire thing
});