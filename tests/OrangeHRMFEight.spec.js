import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

test('verify if admin User can add Employee', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.locator("input[placeholder='Username']").fill(process.env.APP_USER);
  await page.locator("input[placeholder='Password']").fill(process.env.APP_PASSWORD);
  await page.locator("button[type='submit']").click();
  await page.locator("//a[@class='oxd-main-menu-item active']").click();
  await page.locator("(//span[@class='oxd-topbar-body-nav-tab-item'])[2]").nth(1).click();
  await page.locator("a.oxd-userdropdown-link").nth(4).click();
  
})