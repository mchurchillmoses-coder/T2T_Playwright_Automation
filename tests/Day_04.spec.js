

import { test, expect } from "@playwright/test";


test("Automate the iframe", async ({ browser }) => {


    const context = await browser.newContext(); // browser context is created
    const page = await context.newPage(); // new page is created

    //frameLocator()
    //frame({url:'value'})


    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame1 = page.frameLocator("//frame[@src='frame_1.html']");    //frameLocator()
    await frame1.locator("//input[@name='mytext1']").fill("Welcome to Frame 1");

    //or
    const frame2 = page.frame({ url: "https://ui.vision/demo/webtest/frames/frame_2" });//frame({url:'value'})
    await frame2.locator("//input[@name='mytext2']").fill("Welcome to Frame 2");


    const frame3 = page.frameLocator("//frame[@src='frame_3.html']");//frameLocator()
    const fram3innerframe = frame3.frameLocator("//iframe[@src]");
    const frame4 = page.frameLocator("//frame[@src='frame_4.html']");
    const frame5 = page.frameLocator("//frame[@src='frame_5.html']");

    const radioButton = fram3innerframe.locator("(//div[@class ='AB7Lab Id5V1'])[1]");
    await radioButton.check(); // check the radio button
    await expect(radioButton).toBeChecked(); // assertion to check the radio button is checked or not

    const CheckBox = fram3innerframe.locator("(//div[@class='uHMk6b fsHoPb'])[1]");
    await CheckBox.check(); // check the radio button
    await expect(CheckBox).toBeChecked(); // assertion to check the radio button is checked or not

    const nextButton = fram3innerframe.locator("//span[text()='Next']");
    await nextButton.click();

    const textField = fram3innerframe.locator("//input[@class='whsOnd zHQkBf']");
    await textField.fill("Hello, World!");

    const textField2 = fram3innerframe.locator("//textarea[@class='KHxj8b tL9Q4c']");
    await textField2.fill("Hello, World!");

    await fram3innerframe.locator("//span[text()='Submit']").click();


    await frame4.locator("//input[@name='mytext4']").fill("Welcome to Frame 4");

    await frame5.locator("//input[@name='mytext5']").fill("Welcome to Frame 5");

    await frame5.locator("//a[text()='https://a9t9.com']").click();

})


test("automate the mouse action", async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator("//button[text()='Point Me']").hover();// hover the mouse over the button
    await page.locator("//button[text()='Point Me']").click({ button: 'right' });// right click the button
    await page.locator("//button[text()='Copy Text']").dblclick();// double click the button

    const source = page.locator('div#draggable');// locate the source element
    const target = page.locator('div#droppable');// locate the target element
   await source.dragTo(target);// drag and drop the source element to the target element

})