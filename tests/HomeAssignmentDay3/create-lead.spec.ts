import {test, expect} from "@playwright/test"
test("To create a lead", async({page})=>{
    await page.goto("http://leaftaps.com/opentaps/control/main");
    await page.locator('#username').fill("demosalesmanager");
    await page.locator('#password').fill("crmsfa");
    await page.locator('.decorativeSubmit').click();
    await page.locator('//a[contains(text(),"CRM")]').click();
    await page.locator('//a[text()="Leads"]').click();
    await page.locator('//a[text()="Create Lead"]').click();
    await page.locator('#createLeadForm_companyName').fill("HTDigial Streams");
    await page.locator('#createLeadForm_firstName').fill("Farheen");
    await page.locator('#createLeadForm_lastName').fill("Naaz");
    await page.locator('#createLeadForm_personalTitle').fill("Mrs");
    await page.locator('#createLeadForm_annualRevenue').fill("1000000");
    await page.locator('#createLeadForm_departmentName').fill("QA");
    await page.locator('#createLeadForm_primaryPhoneNumber').fill("9876542123");
    const dropDownValues = page.locator('(//select[@id="createLeadForm_industryEnumId"]/option)') // this line is targeting all the 13 dropdown values
    const dropDownCount = await dropDownValues.count(); // 13
    for (let index = 1; index <= dropDownCount; index++)
    {
        const dropDownValue = await page.locator(`(//select[@id="createLeadForm_industryEnumId"]/option)[${index}]`).innerText();
        console.log(dropDownValue);
    }
    await page.locator('.smallSubmit').click();
    const title=await page.title();
    console.log(title);
    await expect(page).toHaveTitle(/View Lead | opentaps CRM/);
})