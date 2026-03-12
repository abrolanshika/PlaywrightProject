const {base} = require('@playwright/test');


exports.customtest = base.test.extend(
    {
       testDataForOrder : {
           username : "anshika.abrol05@gmail.com",
    password : "Anshika",
    productName : "ADIDAS ORIGINAL"
       } 
    }
)