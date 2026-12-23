import { test, expect } from '@playwright/test'

test("Screenshot Test", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    const clickMeBtnYellow = await page.locator(".btn.btn-warning")
    page.on("dialog", async (dialog) => {
        await page.waitForTimeout(3000)
        console.log(dialog.message())
        //await dialog.accept()
        await dialog.dismiss()
    })
    await clickMeBtnYellow.click();
    const message = await page.locator("#confirm-demo").textContent()
    console.log(message)


    await page.screenshot({ path: "screenshot/image.png", fullPage: true }) //full page screenshot
    await clickMeBtnYellow.screenshot({ path: `screenshot/button-${Date.now()}.png` }) //button screenshot
    await page.waitForTimeout(3000)
})

test("Visual Comparison", async ({ page }) => {
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    await expect(page).toHaveScreenshot("screenshot/home.png", { fullPage: true }) //full page screenshot
    await page.waitForTimeout(3000)

})