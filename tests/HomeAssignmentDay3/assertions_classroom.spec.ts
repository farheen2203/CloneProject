import {test, expect} from "@playwright/test"
test("To check assertion", async({page})=>{
    await page.goto("https://leafground.com/input.xhtml");
    await expect(page.locator('//div[@class="grid formgrid"]//div[@class="col-12"]//input[@placeholder="Disabled"]')).toBeDisabled(); // We should import expect keyword from playwright library
    await expect(page.locator('//input[@id="j_idt88:name"]')).toBeEditable(); // We should import expect keyword from playwright library
    await page.locator('//input[@id="j_idt88:name"]').fill("crmsfa");
    await expect.soft(page.locator('//input[@id="j_idt88:name"]')).toBeDisabled();
    const country= await page.locator('//input[@id="j_idt88:j_idt91"]');
    await country.fill('');
    await country.fill('Noida');
     
});