import {test,expect} from "@playwright/test";

test("validate the launch browser using playwright method",async({browser})=>{

     const context = await browser . newContext(); // browser context is created
     const page = await context.newPage(); // new page is created


     //hit the url
     await page.goto("https://www.saucedemo.com/");

     // fill the username
     await page.locator("//input[@id='user-name']").fill("standard_user");

     // fill the password
     await page.locator("//input[@id='password']").fill("secret_sauce");

     // click the login button
     await page.locator("//input[@id='login-button']").click();

     // validate the url
     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

     // validate the product name is visible
     await expect(page.locator(".app_logo")).toBeVisible();
})


test("demo workshop login the site ",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/login");
  
     await page.locator("#Email").fill("testuser23@example.com");
    await page.locator("#Password").fill("password123");    
    await page.locator("//input[@value='Log in']").click();

    const value = await page.locator('.product-title a').first().textContent();
 
    console.log(value);




})