import { test, expect } from '@playwright/test';

test('Complete user workflow - login, add products, and logout', async ({ page }) => {
  // Step 1: Navigate to the application
  await page.goto('https://www.saucedemo.com/');
  await expect(page.locator('.login_logo')).toBeVisible();
  
  // Step 2: Login with standard_user credentials
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  
  // Verify successful login by checking if inventory page loads
  await expect(page.locator('.app_logo')).toBeVisible();
  
  // Step 3: Add first product (Sauce Labs Backpack) to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  
  // Step 4: Add second product (Sauce Labs Bike Light) to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  
  // Step 5: Open the menu
  await page.getByRole('button', { name: 'Open Menu' }).click();
  
  // Step 6: Click on logout
  await page.locator('[data-test="logout-sidebar-link"]').click();
  
  // Verify logout was successful by checking if we're back at the login page
  await expect(page.locator('.login_logo')).toBeVisible();
});
