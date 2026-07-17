import {chromium, test, firefox} from "@playwright/test";
test("To launch browser", async()=>{
    const browserInstance=await chromium.launch({channel:"msedge"});
    const browserInstance2=await firefox.launch({headless:false});
    const browserContext=await browserInstance.newContext();
    const browserContext2=await browserInstance2.newContext();
    const page=await browserContext.newPage();
    const page2=await browserContext2.newPage();
    await page.goto("https://www.redbus.in");
    const url1=page.url();
    console.log(url1);
    console.log(await browserInstance.version());
    const title1=await page.title();
    console.log(title1);
    await page2.goto("https://www.flipkart.com");
    const url2=page2.url();
    console.log(url2);
    const title2=await page2.title();
    console.log(title2);

})