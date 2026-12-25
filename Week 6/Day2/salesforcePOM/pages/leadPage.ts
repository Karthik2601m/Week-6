import {Page,expect} from "@playwright/test";

export class LeadPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }
// Method to create a new Lead
async createLead(){
    //Actions to create a new lead
    await this.page.getByRole('button',{name:'New'}).click();
    await this.page.locator("(//span[text()='--None--'])[1]").click();
    await this.page.locator("(//span[text()='Mr.'])[1]").click();
    await this.page.getByPlaceholder("First Name").fill("Karthikeyan");
    await this.page.getByPlaceholder("Last Name").fill("Sekar");
    await this.page.getByRole('textbox',{name:'Company'}).fill("Merit");
    await this.page.getByRole('button', { name: 'Save', exact: true }).click();
    // Verifying that the newly created Lead name
    await expect(this.page.locator('lightning-formatted-name')).toHaveText("Mr. Karthikeyan Sekar");
    }
}