
import {test as baseTest} from '@playwright/test';
interface TestDataForOrder  {
           username : string;
    password : string;
    productName : string;
       } ;

export const customtest = baseTest.extend<{testDataForOrder:TestDataForOrder}>(
    {
       testDataForOrder : {
           username : "anshika.abrol05@gmail.com",
    password : "Anshika",
    productName : "ADIDAS ORIGINAL"
       } 
    }
)