const {When, Then, Given} = require('@cucumber/cucumber')
const {POManager} = require('../../../pageobjects/POManager');
const { test, expect } = require('@playwright/test');

Given('a login to Ecommerce application with {string} and {string}', async function(username, password){
    
    //js file- Login js, DashboardPage
     
     const products = this.page.locator(".card-body");
     const loginPage = this.poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.validLogin(username,password);
});

When('Add {string} to cart', async function(string){
  const dashboardPage = this.poManager.getDashboardPage();
     this.dashboardPage = dashboardPage;
     await dashboardPage.searchProductAddCart(string);
     await dashboardPage.navigateToCart();  
});

Then('verify {string} is displayed in the cart', async function(string){
    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(string);
    await cartPage.Checkout(); 
});

When('Enter valid details and place the order', async function(){
  const ordersReviewPage =this.poManager.getOrdersReviewPage();
  await ordersReviewPage.searchCountryAndSelect("ind","India");
  this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
  console.log(this.orderId);
});

Then('Verify order is present in the orderHistory', async function(){
  await this.dashboardPage.navigateToOrders();
  const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
  await ordersHistoryPage.searchOrderAndSelect(this.orderId);
  expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});