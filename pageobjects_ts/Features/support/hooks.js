const { Before, After } = require("@cucumber/cucumber");
const {POManager} = require('../../../pageobjects/POManager');
const playwright = require('@playwright/test');



Before(async function () {
  // This hook will run before each scenario
  // You can set up any preconditions here if needed
  const browser = await playwright.chromium.launch();
    const context = await browser.newContext();
    this.page = await context.newPage();
   this.poManager = new POManager(this.page);

});

After(async function () {
  // This hook will run after each scenario
  // You can perform any cleanup here if needed
  await this.poManager.page.close();
});