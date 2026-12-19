import { test, expect } from '@playwright/test'



// test("Automate the Take screen shot ",async ({browser}) =>{

//  const context = await browser.newContext();
//  const  page = await context.newPage();


//groups

test.describe.skip('Group1', () => {
  test('test01', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    console.log('Group1, test01');
  })

  test('test02', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    console.log('Group1, test02');
  })
})


test.describe('Group2', () => {
  test('test03', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/login');
    console.log('Group2, test03');
  })

  test('test04', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    console.log('Group2, test04');
  })
})



//})////


//single File Upload 

test("Single file upload ", async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.locator("#singleFileInput").setInputFiles(String.raw`C:\Users\Asus\Downloads\churchill.png`);
  await page.locator("//button[text()='Upload Single File']").click();
  const text = await page.locator("#singleFileStatus").textContent();
  console.log(text);
})


//mulitple File upload
test.only("Muliple file uppload ", async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.locator("#multipleFilesInput").setInputFiles([
    String.raw`C:\Users\Asus\Downloads\IMG_0189.JPG.jpeg`,
    String.raw`C:\Users\Asus\Downloads\Deadpool.jpg`,
  ]);
  await page.locator("//button[text()='Upload Multiple Files']").click();
  const text = await page.locator("#singleFileStatus").textContent();
  console.log(text);
})


//
//Take screenshot
test('Take screenshot on the webpage', async ({page})=>{
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.screenshot({path:"D:/Resumes/js_notes/js_notes/Playwright notes/Playwright_Dec_2026/test-results/image1.png"});
 
})
 
test('Take full page screenshot', async ({page})=>{
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.screenshot({path:"D:/Resumes/js_notes/js_notes/Playwright notes/Playwright_Dec_2026/test-results/image2.png", fullPage:true});
})
 
test.only('Take specfic element screenshot', async ({page})=>{
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.locator('#name').screenshot({path:"D:/Resumes/js_notes/js_notes/Playwright notes/Playwright_Dec_2026/test-results/image3.png"});
})