import { expect } from '@playwright/test'

export class OverviewPage {
    constructor(page) {
        this.finishBtn = page.locator("#finish")
        this.page = page
    }
    async OverviewPage() {
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
        await this.finishBtn.click()
        await this.page.waitForTimeout(3000)
    }
}