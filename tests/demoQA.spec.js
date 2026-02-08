import {test, expect} from '@playwright/test';
import data from '../testData/demoQa.json';

test('Verify Textbox', async ({page}) => {

    await page.goto('https://demoqa.com/text-box');
    await page.locator("input[placeholder='Full Name']").fill(data[1].fullName);
    await page.locator("input[placeholder='name@example.com']").fill(data[1].email);  
    await page.locator("textarea[placeholder='Current Address']").fill(data[1].currentAddress);
    await page.locator("textarea#permanentAddress").fill(data[1].permanentAddress);
    await page.locator("#submit").click();      
    
})