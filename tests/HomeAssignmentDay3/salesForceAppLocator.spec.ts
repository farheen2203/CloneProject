import {test, expect} from "@playwright/test"; 
test("To check the locator of salesforce application",async({page})=>{
    await page.goto("https://login.salesforce.com/");
    //Enter username
   await page.locator('//input[@id="username"]').fill("farheennaaz2203.92e87a53461e@agentforce.com"); 
//enter password
    await page.locator('//input[@id="password"]').fill("Arham@Arif0906"); 
// login
    await page.locator('//input[@class="button r4 wide primary"]').click(); 



    await page.locator('//button[@title="App Launcher"]').click(); // home page

     await page.waitForTimeout(3000)

     //Save the cookies + localstorage from the the application tab in dev tool --> Local Storage

     await page.context().storageState({path:"Data/login_salesforce.json"})
// Click on toggle menu button from the left corner

//     await page.locator('//div[@class="slds-icon-waffle"]').click();
//     await page.locator('(//button[@class="slds-button"])[2]').click();
//     await page.locator('//p[text()="Sales"]').click();
//     await page .locator('//a[contains(@class,"slds-context-bar")]//span[text()="Leads"]').click();
//     await page.locator('//a[@class="forceActionLink"]//div[@title="New"]').click();
//     await page.locator('///button[@aria-label="Salutation"]').click();
//     await page.locator('//lightning-base-combobox-item[@data-value="Mrs."]').click();
//     // enter lastname
//     await page.locator('//input[@name="lastName"]').fill("Naaz") 
// //enter companyname
//     await page.locator('//input[@name="Company"]').fill("Ht Digital")  
// //save leads   
//     await page.locator('//button[@name="SaveEdit"]').click()




   
})