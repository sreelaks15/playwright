import { expect } from '@playwright/test'

export class CheckoutPage {
    constructor(page) {
        this.checkoutBtn = page.locator(".btn.btn_action.btn_medium.checkout_button")
        this.firstName = page.locator("#first-name")
        this.lastName = page.locator("#last-name")
        this.Zip = page.locator("#postal-code")
        this.continueBtn = page.locator("#continue")
        this.page=page

    }
    async navigateCheckout(){
        await this.checkoutBtn.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
    }
    async validatepositiveCheckout(){
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
    }
    async CheckoutPage(firstname, lastname, zip) {
        
        await this.firstName.fill(firstname)
        await this.lastName.fill(lastname)
        await this.Zip.fill(zip)
        await this.continueBtn.click()
        await this.page.waitForTimeout(3000)
    }
}