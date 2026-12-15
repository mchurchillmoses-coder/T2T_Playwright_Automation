import{test ,expect} from "@playwright/test";

test("validate the  browser wait",async({page})=>{


// const context = await browser.newContext(); // browser context is created
// const page = await context.newPage(); // new page is created
 
 await page.goto("https://demowebshop.tricentis.com/login");
 await page. locator ("#Email").fill("cyprstester22@gmail.com");
 await page.locator("#Password").fill("tester@123");    
 await page.locator("//input[@value='Log in']").click();   
 


 // Get product Title 
  const producttitle =await page. locator(".product-item h2").nth(3).textContent();
  console.log(producttitle);
 



})


test.only("Reusable the locator", async ({ page }) => {



 await page.goto("https://demowebshop.tricentis.com/login");
const Email = page.locator("#Email");
const Password =  page.locator("#Password");
const LoginButton = page.locator("//input[@value='Log in']");

await Email.fill("cyprstester22@gmail.com");
await Password.fill("tester@123");
await LoginButton.click();




})

test.only("Autoamate the Check box and Radio Button", async ({page}) => {
    await page.goto("https://demoqa.com/radio-button");

    //radio button
    // -- check()
    // -- click()
    // -- isChecked()
    // --toBeChecked() --- We use for assertion
 await page. locator("(//span[@class='text'])[3]").click();

 const yesRadio = await page. locator("#yesRadio"); // check the radio button
 await yesRadio.check(); // check the radio button

 const isYesRadioChecked = await yesRadio.isChecked(); // check the radio button is checked or not
 console.log("Is Yes Radio Button Checked: " + isYesRadioChecked); // print the result

 await expect(yesRadio).toBeChecked(); // assertion to check the radio button is checked or not



// Check box Automation
//checkbox
    // --check()
    // --uncheck()
    // --isChecked()
    // --toBeChecked() --- We use for assertion
    // --tobeVisible() --- We use for assertion
  await page. locator("(//span[@class='text'])[2]").click();

  const checkbox = page.locator(".rc-tree-checkbox");
    await checkbox.check(); // check the checkbox

    await checkbox.uncheck(); // uncheck the checkbox

    await checkbox.check();
    const isCheckboxChecked = await checkbox.isChecked(); // check the checkbox is checked or not
    console.log("Is Checkbox Checked: " + isCheckboxChecked); // print the result

    await expect(checkbox).toBeChecked();
    await expect(checkbox).toBeVisible();


})