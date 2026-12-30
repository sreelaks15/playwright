import { Given, When, Then, setDefaultTimeout  } from "@cucumber/cucumber";
import {expect} from '@playwright/test'
setDefaultTimeout(30000);

/*Given('login the application with {string} and {string}', async function (username, password) {
  
 
  const loginPage = this.POM.getLoginPage()
  await loginPage.navigatePage()
  await loginPage.validCredentials(username, password)
});
When('user select a {string} and add to cart', async function (productName) {
const productPage = this.POM.getProductPage()
await productPage.navigateProductPage()
await productPage.AddtoCart(productName)

});
Then('verify the {string} added in the cart is correct',{timeout:6000}, async function (productName) {
const cartpage = this.POM.getCartPage()
await cartpage.ValidateCartItem(productName)            
});*/
When('enter user details {string},{string},{string} and proceed to checkout',async function (firstName, lastName, zipCode) {
const checkoutPage =this.POM.getCheckoutPage()
await checkoutPage.navigateCheckout() 
await checkoutPage.CheckoutPage(firstName,lastName,zipCode)
});
Then('verify the error message {string} is displayed and verify the URL {string}', async function (errormessage, url) {
console.log("Error message is: " , errormessage)
const errorlocator = this.page.locator('[data-test="error"]')
await expect (errorlocator).toHaveText(errormessage)
await expect (this.page).toHaveURL(url)
});
