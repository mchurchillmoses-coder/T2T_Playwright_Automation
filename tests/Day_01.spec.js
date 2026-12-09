import {test} from '@playwright/test';

test('Validate the Browser launch in the all browser', async ({browser}) => {


   const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://playwright.dev/');
    





})
