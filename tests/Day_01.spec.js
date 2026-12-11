import {test} from '@playwright/test';

test('Validate the Browser launch in the all browser', async ({browser}) => {


   const context = await browser.newContext(); // browser context is created
    const page = await context.newPage();// new page is created
    await page.goto('https://playwright.dev/'); //hit the url
    





})
