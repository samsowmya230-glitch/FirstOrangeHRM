import { test, expect } from '@playwright/test';

test.describe('Login verification', () => {

   test('standard_user_login', async ({ page }) => {
      // Navigate to the login page and perform login
      await page.goto('https://www.saucedemo.com/');
      // Verify login page is visible
      await expect(page.locator('.login_logo')).toBeVisible();
      console.log('Login page is visible');
      await page.locator("input[placeholder='Username']").fill('standard_user');
      await page.locator("input[data-test='password']").fill('secret_sauce');
      await page.locator("input[data-test='login-button']").click();
      await expect(page.locator('.app_logo')).toBeVisible();
   });



   test('locked_out_user_login', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await page.locator("input[placeholder='Username']").fill('locked_out_user');
      await page.locator("input[data-test='password']").fill('secret_sauce');
      await page.locator("input[data-test='login-button']").click();
      const errorMessage = page.locator("h3[data-test='error']");
      await expect(errorMessage).toContainText('Epic sadface: Sorry, this user has been locked out.');
   });

   test('problem_user_login', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await expect(page.locator('.login_logo')).toBeVisible();
      await page.locator("input[placeholder='Username']").fill('problem_user');
      await page.locator("input[data-test='password']").fill('secret_sauce');
      await page.locator("input[data-test='login-button']").click();
      await expect(page.locator('.app_logo')).toBeVisible();
   });

   test('performance_glitch_user_login', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await expect(page.locator('.login_logo')).toBeVisible();
      await page.locator("input[placeholder='Username']").fill('performance_glitch_user');
      await page.locator("input[data-test='password']").fill('secret_sauce');
      await page.locator("input[data-test='login-button']").click();
      await expect(page.locator('.app_logo')).toBeVisible();
   });

   test('error_user_login', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await expect(page.locator('.login_logo')).toBeVisible();
      await page.locator("input[placeholder='Username']").fill('error_user');
      await page.locator("input[data-test='password']").fill('secret_sauce');
      await page.locator("input[data-test='login-button']").click();
      await expect(page.locator('.app_logo')).toBeVisible();
   });

   test('visual_user_login', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await expect(page.locator('.login_logo')).toBeVisible();
      await page.locator("input[placeholder='Username']").fill('visual_user');
      await page.locator("input[data-test='password']").fill('secret_sauce');
      await page.locator("input[data-test='login-button']").click();
      await expect(page.locator('.app_logo')).toBeVisible();
   });

   test('Empty_Username_Password', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await page.locator("input[data-test='login-button']").click();
      const errorMessage = page.locator("div.error-message-container.error");
      await expect(errorMessage).toContainText('Epic sadface: Username is required');
   });

   test('Empty_Username', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await page.locator("input[data-test='login-button']").click();
      const errorMessage = page.locator("div.error-message-container.error");
      await expect(errorMessage).toContainText('Epic sadface: Username is required');
   });

   test('Empty_Password', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await page.locator("input[placeholder='Username']").fill('standard_user');
      await page.locator("input[data-test='login-button']").click();
      const errorMessage = page.locator("div.error-message-container.error");
      await expect(errorMessage).toContainText('Epic sadface: Password is required');
   });

   test('Incorrect_UserId_Password', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await page.locator("input[placeholder='Username']").fill('standard_user_Wrong');
      await page.locator("input[data-test='password']").fill('secret_sauce_dgfjdg');
      await page.locator("input[data-test='login-button']").click();
      const errorMessage = page.locator("h3[data-test='error']");
      await expect(errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
   });

   test('Incorrect_UserId', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await page.locator("input[placeholder='Username']").fill('standard_user_wrong');
      await page.locator("input[data-test='password']").fill('secret_sauce');
      await page.locator("input[data-test='login-button']").click();
      const errorMessage = page.locator("h3[data-test='error']");
      await expect(errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
   });

   test('Incorrect_Password', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
      await page.locator("input[placeholder='Username']").fill('standard_user');
      await page.locator("input[data-test='password']").fill('secret_sauce_dgfjdg');
      await page.locator("input[data-test='login-button']").click();
      const errorMessage = page.locator("h3[data-test='error']");
      await expect(errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service');
   });
})

test('AddProduct_RemoveProduct', async ({ page }) => {
   await page.goto('https://www.saucedemo.com/');
   await page.locator('[data-test="username"]').click();
   await page.locator('[data-test="username"]').fill('standard_user');
   await page.locator('[data-test="password"]').click();
   await page.locator('[data-test="password"]').fill('secret_sauce');
   await page.locator('[data-test="login-button"]').click();
   await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
   await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
});

test('LogoutVerify', async ({ page }) => {
   await page.goto('https://www.saucedemo.com/');
   await page.locator('[data-test="username"]').click();
   await page.locator('[data-test="username"]').fill('standard_user');
   await page.locator('[data-test="password"]').click();
   await page.locator('[data-test="password"]').fill('secret_sauce');
   await page.locator('[data-test="login-button"]').click();
   await page.getByRole('button', { name: 'Open Menu' }).click();
   await page.locator('[data-test="logout-sidebar-link"]').click();
});








