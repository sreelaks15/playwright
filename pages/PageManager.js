import { LoginPage } from './LoginPage.js'
import { ProductPage } from './ProductPage.js'
import { CheckoutPage } from './CheckoutPage.js'
import { CartPage } from './CartPage.js'
import { LogoutPage } from './LogoutPage.js'

export class PageManager {
    constructor(page) {
        this.loginPage = new LoginPage(page)
        this.productPage = new ProductPage(page)
        this.cartpage = new CartPage(page)
        this.checkoutPage = new CheckoutPage(page)
        this.logoutpage = new LogoutPage(page)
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
    getLogoutPage() {
        return this.logoutpage
    }
}