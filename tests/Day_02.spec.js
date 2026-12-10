import {test,expect} from "@playwright/test";

test("validate the launch browser using playwright method",async({browser})=>{

     const context = await browser . newContext(); // browser context is created
     const page = await context.newPage(); // new page is created



     await page.goto("https://www.saucedemo.com/");//hit the url
     await page.locator("//input[@id='user-name']").fill("standard_user");// fill the username
     await page.locator("//input[@id='password']").fill("secret_sauce");// fill the password
     await page.locator("//input[@id='login-button']").click();// click the login button
     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");// validate the url

     await expect(page.locator(".app_logo")).toBeVisible();// validate the product name is visible
})