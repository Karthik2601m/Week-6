import {Page} from "@playwright/test";
import dotenv from "dotenv";
dotenv.config({ path: "utils/data/.env" }); // Load environment variables from the .env file
export class LoginPage{
    page:Page;
    constructor(page: Page){
        this.page = page;
    }
    // Method to login
    async login(){
    //Actions performed to open salesforce URL and login with the credentials    
    await this.page.goto(process.env.SF_URL!);
    await this.page.getByPlaceholder("Enter your email address...").fill(process.env.SF_USERNAME!);
    await this.page.locator("//button[text() = 'Continue']").click();
    await this.page.waitForTimeout(2000);
    await this.page.getByLabel("password").nth(1).fill(process.env.SF_PASSWORD!);
    await this.page.locator("//button[text() ='Log In']").click();
    await this.page.waitForLoadState('domcontentloaded');
    }
}
