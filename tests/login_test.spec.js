import { test, expect } from '@playwright/test';

test('standard_user_login_test', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://www.saucedemo.com/');
    
    // Verify login page is visible
    await expect(page.locator('.login_logo')).toBeVisible();
    
    // Fill in the username
    await page.locator("input[placeholder='Username']").fill('standard_user');
    
    // Fill in the password
    await page.locator("input[data-test='password']").fill('secret_sauce');
    
    // Click the login button
    await page.locator("input[data-test='login-button']").click();
    
    // Verify successful login - check if products page is displayed
    await expect(page.locator('.app_logo')).toBeVisible();
    
    // Verify we are on the inventory page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // Verify products are displayed
    const productList = page.locator('[data-test="inventory-item"]').first();
    await expect(productList).toBeVisible();
    
    console.log('✓ Standard user login test passed successfully!');
});

test('standard_user_add_to_cart', async ({ page }) => {
    // Navigate and login
    await page.goto('https://www.saucedemo.com/');
    await page.locator("input[placeholder='Username']").fill('standard_user');
    await page.locator("input[data-test='password']").fill('secret_sauce');
    await page.locator("input[data-test='login-button']").click();
    
    // Wait for inventory page to load
    await page.waitForURL('https://www.saucedemo.com/inventory.html');
    
    // Add first product to cart
    await page.locator("button[data-test='add-to-cart-sauce-labs-backpack']").click();
    
    // Verify the button changed to "Remove"
    const removeButton = page.locator("button[data-test='remove-sauce-labs-backpack']");
    await expect(removeButton).toBeVisible();
    
    // Verify cart badge shows 1 item
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toContainText('1');
    
    console.log('✓ Add to cart test passed successfully!');
});
