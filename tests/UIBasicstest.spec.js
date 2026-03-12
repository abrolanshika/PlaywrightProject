const {test, expect} = require('@playwright/test');
const { request } = require('http');

//await because js is asycnchronous means it doesn't wait for next line to execeute if we have three 
//steps it will execute simultaneously so we ask for the step 3 to wait
//to use await we need to use async before function
//browser is a fixture. global variable 
test.only('Browser Context Playwright test', async ({browser})=>
{
    //chrome-plugins/cookies


   const context = await browser.newContext();//wahtever  browser we give config.js it will craete a new instancee of that browser
   const page = await context.newPage();   //page fixture automatically do that

//    page.route('**/*.css',route=>route.abort()); //any url with css extension block it
//    page.route('**/*.{jpg,jpeg,png}',route=>route.abort()); 


   //pom
    const userName = page.locator("input#username");
    const signIn = page.locator("#signInBtn");
    const cardtitles = page.locator(".card-body a");
    page.on('request',request=>console.log(request.url()));
    page.on('response',response=>console.log(response.url(),response.status()));

   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
   //fill
   //css
   await page.locator("input#username").fill("learning");
   await page.locator("[type='password']").fill("learning");
   await page.locator("#signInBtn").click();
    page.pause();
   //wait until thus locator show in dom
   console.log(await page.locator("[style*='block']").textContent());
   await expect(page.locator("[style*='block']")).toContainText('Incorrect');

   //clear then correct username
   await userName.fill("");
   await userName.fill("rahulshettyacademy");
   await signIn.click();
   console.log(await cardtitles.nth(0).textContent());
   //or console.log(await cardtitles.first().textContent());
   const alltitles =await cardtitles.allTextContents();
   console.log(alltitles);

});





//only it will execute only that testcase
test('Page Context Playwright test', async ({page})=>
{
   await page.goto("https://google.com");
   //get title
   console.log(await page.title());
   await expect(page).toHaveTitle("Google");
   
});


test('UI Controls select dropdown', async ({page})=>
{
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const userName = page.locator("input#username");
    const signIn = page.locator("#signInBtn");
    const dropdown = page.locator("select.form-control");
     const doclink = page.locator("[href*='documents-request']");

    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();

    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();//assertion
    
    //checkboxes
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect (await page.locator("#terms").isChecked()).toBeFalsy();

    //check blinking text
    await expect(doclink).toHaveAttribute("class","blinkingText");
});

test('Child Windows handle', async ({browser})=>
{

    //opening bliking text , its opening in new window and on oepning the link this tetx is visible
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator("input#username");
    const signIn = page.locator("#signInBtn");
    const doclink = page.locator("[href*='documents-request']");

    
//use promise when want to execute multiple set of instructions
    const[newPage] = await Promise.all(
        [
    context.waitForEvent('page'),//listen for any new page to open(pending,rejected,fulfilled)
    doclink.click()
])//new page is opened
 const text = await newPage.locator(".red").textContent();
 const arrayText = text.split("@");
 const domain = arrayText[1].split(" ")[0];
//  console.log(domain);

 await page.locator("input#username").fill(domain);
 console.log(await page.locator("#username").inputValue());

 

});