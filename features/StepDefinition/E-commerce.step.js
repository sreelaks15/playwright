import { Given, When, Then, setDefaultTimeout  } from "@cucumber/cucumber";
setDefaultTimeout(60000);

Given('login the application with {string} and {string}', async function (username, password) {
  
 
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
});
When('enter valid user details {string},{string},{string} and proceed to checkout', async function (firstName, lastName, zipCode) {
const checkoutPage =this.POM.getCheckoutPage() 
await checkoutPage.navigateCheckout()
await checkoutPage.CheckoutPage(firstName,lastName,zipCode)
await checkoutPage.validatepositiveCheckout()

});
Then('verify the order is placed correctly and confirmation message is displayed and user logout from the application', async function () {
console.log("Thank you for your order!")
const OverviewPage = this.POM.getOverviewPage()
await OverviewPage.OverviewPage()
const CheckoutCompletePage = this.POM.getCheckoutCompletePage()
await CheckoutCompletePage.CheckoutCompletePage()
const logoutpage = this.POM.getLogoutPage()
await logoutpage.Loggingout()
 
});
