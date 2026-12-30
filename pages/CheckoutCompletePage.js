import { expect } from '@playwright/test'

export class CheckoutCompletePage {
    
    constructor(page) {
        this.page=page
    }

    async CheckoutCompletePage() {
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
        const confirmationText = await this.page.locator(".checkout_complete_container").locator(".complete-header").textContent()
        console.log("Final confirmation message is: " + confirmationText)
        expect(confirmationText).toContain("Thank you")
        await this.page.waitForTimeout(3000)
    }
}
