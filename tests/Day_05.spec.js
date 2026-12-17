import { test, expect } from 'playwright/test';

//Keyboard actions
test("autmate the keyborad action ", async ({ browser }) => {


    const context = await browser.newContext();// browser context is created
    const page = await context.newPage();// new page is created


    await page.goto("https://platform.text.com/tools/diff-checker");// navigate to the URL
    const textarea = page.locator("textarea.text-editor_editor__pymkg");//
    await textarea.nth(0).fill("Churchill is my name");//fill the text area with the text
    await page.keyboard.press('Control+A');//keyboard action to select all the text
    await page.keyboard.press('Control+C');//keyboard action to copy the text

    //page.keyboard.down('Control');
    //page.keyboard.down('A');
    //page.keyboard.up('Control');
    //page.keyboard.up('A');

    await textarea.nth(1).click();//click on the second text area
    await page.keyboard.press('Control+v');//keyboard action to paste the text






})

//Alert Handling
//simple alert
test("automate the alaert", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', async dialog => {
        console.log(dialog.message());//print the alert message
        dialog.accept();//accept the alert
    })
    await page.locator("//button[text()='Simple Alert']").click();//click on the simple alert button




})

//confirmation alert
test.only("Automate the confirmation alert", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog', async dialog => {
        console.log(dialog.message());
        dialog.dismiss();

    })
    await page.locator("//button[text()='Confirmation Alert']").click();

})

//prompt alert
test("automate the prompt alaert ",async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    page.on('dialog',async(dialog)=>{

        console.log(dialog.message());
        dialog.accept("Churchill");
    })

    await page.locator("//button[text()='Prompt Alert']").click();
    
})