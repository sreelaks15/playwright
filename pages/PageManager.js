import { LoginPage } from './LoginPage.js'
import { ProductPage } from './ProductPage.js'
import { CheckoutPage } from './CheckoutPage.js'
import { CartPage } from './CartPage.js'
import { LogoutPage } from './LogoutPage.js'
import { OverviewPage } from './OverviewPage.js'
import { CheckoutCompletePage } from './CheckoutCompletePage.js'

export class PageManager {
    constructor(page) {
        this.loginPage = new LoginPage(page)
        this.productPage = new ProductPage(page)
        this.cartpage = new CartPage(page)
        this.checkoutPage = new CheckoutPage(page)
        this.logoutpage = new LogoutPage(page)
        this.OverviewPage = new OverviewPage(page)
        this.CheckoutCompletePage =new CheckoutCompletePage(page)
    }
    getLoginPage() {
        return this.loginPage
    }
    getProductPage() {
        return this.productPage
    }
    getCartPage() {
        return this.cartpage
    }
    getCheckoutPage() {
        return this.checkoutPage
    }
    getOverviewPage(){
        return this.OverviewPage
    }
    getCheckoutCompletePage(){
        return this.CheckoutCompletePage
    }
    getLogoutPage() {
        return this.logoutpage
    }
}