import { Page } from '@playwright/test'
import { LoginPage } from "../pages typescript/LoginPage.ts"
import { ProductPage } from "../pages typescript/ProductPage.ts"
import { CartPage } from "../pages typescript/CartPage.ts"
import { CheckoutPage } from "../pages typescript/CheckoutPage.ts"
import { LogoutPage } from "../pages typescript/LogoutPage.ts"


export class PageManager {
    page: Page
    loginPage: LoginPage
    productPage: ProductPage
    cartpage: CartPage
    checkoutPage: CheckoutPage
    logoutpage: LogoutPage
    constructor(page:Page) {
        this.loginPage = new LoginPage(page)
        this.productPage = new ProductPage(page)
        this.cartpage = new CartPage(page)
        this.checkoutPage = new CheckoutPage(page)
        this.logoutpage = new LogoutPage(page)
        this.page = page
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