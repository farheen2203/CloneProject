import { test, expect } from "@playwright/test"
test ("To login to salesforce account",async({page})=>{
    await page.goto("https://login.salesforce.com/?locale=in");
await page.locator('#username').fill("dilipkumar.rajendran@testleaf.com");
await page.locator('#password').fill("TestLeaf@2025");
await page.locator('#Login').click();
await expect(
    page.locator('span[title="Marketing CRM Classic"]')
).toBeVisible();

}

)

//username : democsr
//password: crmsfa
