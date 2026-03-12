Feature: Ecommerce Validation

Scenario: Placing the order
 Given a login to Ecommerce application with "anshika.abrol05@gmail.com" and "Anshika"
 When Add "ADIDAS ORIGINAL" to cart
 Then verify " ADIDAS ORIGINAL" is displayed in the cart
 When Enter valid details and place the order
 Then Verify order is present in the orderHistory
