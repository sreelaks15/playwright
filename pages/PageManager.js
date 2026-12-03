import { LoginPage } from './LoginPage'
import { ProductPage } from './ProductPage'
import { CheckoutPage } from './CheckoutPage'
import { CartPage } from './CartPage'
import { LogoutPage } from './LogoutPage'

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