//typescript
//to run tsc demo1.js, it will create one demo1.js file, then run demo1.js
let message1 : string ="Hello";
message1 : "bye";

let age : number =20;
let isactive : boolean = false;

let numbers : number[] =[1,2,3];

//any not sure of datatype
let data : any = "could be anything";
data =42;

function add1(a:number,b:number):number{
    return a+b;
}
add(3,4);// cant put add(3,"4")

//objects
let user: {name:string,age:number} = {name:"Anshika", age:23};
// user.location ="delhi" //in js we can add dynamically

//class
// import { expect, type Locator, type Page} from '@playwright/test';
// class CartPage
// {
//     page: Page;
//     cartProducts: Locator;
//     productsText:
//     cart:
//     orders:
//     checkout



// constructor(page:any)
// {
//     this.page = page;
//     this.cartProducts = page.locator("div li").first();
//     this.productsText = page.locator(".card-body b");
//     this.cart =  page.locator("[routerlink*='cart']");
//     this.orders = page.locator("button[routerlink*='myorders']");
//     this.checkout = page.locator("text=Checkout");

// }

// async VerifyProductIsDisplayed(productName)
// {
   
//     await this.cartProducts.waitFor();
//     const bool =await this.getProductLocator(productName).isVisible();
//     expect(bool).toBeTruthy();

// }

// async Checkout()
// {
//     await this.checkout.click();
// }

//  getProductLocator(productName)
// {
//     return  this.page.locator("h3:has-text('"+productName+"')");
// }

// }
// module.exports = {CartPage};


