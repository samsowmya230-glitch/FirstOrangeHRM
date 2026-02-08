import { test, expect } from '@playwright/test';


test('verify if admin User can add Employee', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.locator
  await page.locator("input[placeholder='Password']").fill("admin123")
  await page.locator("button[type='submit']").click()
})