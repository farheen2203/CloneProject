import {test, expect} from "@playwright/test"
test("To automate frame and alert", async({page})=>{
   await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm");
   page.on('dialog', async (allalert) => {
    console.log('Alert Messgae',allalert.message());
    console.log('Alert Type',allalert.type());
    await allalert.accept();
   });
   await page.frameLocator('#iframeResult').locator('//button[text()="Try it"]').click();
   const resultText=await page.frameLocator('#iframeResult').locator('#demo').textContent();
    console.log('Result Text:',resultText);
    await expect(page.frameLocator('#iframeResult').locator('#demo')).toHaveText('You pressed OK!');
});




    