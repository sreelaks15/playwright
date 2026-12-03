import { expect } from '@playwright/test'
import { Page, Locator} from '@playwright/test'

export class CartPage {
    cartProduct: string[]
    cartLink: Locator
    page: Page
    constructor(page:Page) {
        this.page = page
        this.cartLink = page.locator(".shopping_cart_link")
        this.cartProduct = []
    }

    async ValidateCartItem(myProduct: string) {
        await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
        const cartProduct = await this.page.locator(".inventory_item_name").allTextContents()
        console.log(cartProduct)
        await expect(cartProduct).toContain(myProduct)
        console.log("Added item in cart is : " + cartProduct)
        await this.page.waitForTimeout(3000)
    }
}
