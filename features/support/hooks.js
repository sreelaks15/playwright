//to group common things together and run before each scenario
import { Before, BeforeStep, AfterStep, After , setDefaultTimeout, Status} from "@cucumber/cucumber";
import { PageManager } from "../../pages/PageManager.js";
import { chromium } from "@playwright/test";
setDefaultTimeout(30000);

Before(async function(){
    console.log("Before hooks run before the first step in a scenario")
    this.browser = await chromium.launch({headless:false})
    this.context = await this.browser.newContext()
    this.page = await this.context.newPage()
    this.POM = new PageManager(this.page)

})
BeforeStep(function(){
    console.log("Before step hooks run before every step in a scenario")
})
AfterStep(async function({result}){
    console.log("After step hooks run after every step in a scenario")
    if (result.status ===Status.FAILED){
    await this.page.screenshot({path:"Failed_Screenshot.png",fullpage:true}) //take screenshot after each step if step is failed
    }

})
After(async function(){
    console.log("After hooks run after the last step in a scenario")
    if(this.page){
        await this.page.close()
    }
    if(this.context){
        await this.context.close()
    }
    if(this.browser){
        await this.browser.close()
    }
    
})