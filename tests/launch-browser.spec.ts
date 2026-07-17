import { chromium, firefox,webkit ,test } from "@playwright/test";

test("To launch a browser", async ({page}) => {

/* const browserInstance = await chromium.launch({ headless: false, channel:
"chrome" });

const browserContext = await browserInstance.newContext();

const page = await browserContext.newPage(); */

await page.goto("https://login.salesforce.com/?locale=in");

const url = page.url();

console.log(url);

const title = await page.title()

console.log(title);

await page.waitForTimeout(3000) // demo // visibilty purpose




});

