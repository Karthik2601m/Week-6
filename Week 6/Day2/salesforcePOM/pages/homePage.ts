import {Page} from "@playwright/test";
export class HomePage{
    page:Page;
    constructor(page: Page){
        this.page = page;
    }
    // Method to open the App Launcher
    async clickAppLauncher(){

    //Actions performed to open leads    
    await this.page.getByTitle("App Launcher").nth(0).click();
    await this.page.locator("//button[text()='View All']").click();
    await this.page.getByPlaceholder("Search apps or items...").fill("Leads");
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.locator("//mark[text()='Leads']").click();

    }
}