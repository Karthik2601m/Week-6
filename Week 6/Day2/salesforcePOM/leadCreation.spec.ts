import { test } from "@playwright/test";

// Importing the Page Object classes
import { LoginPage } from "./pages/loginPage";
import { HomePage } from "./pages/homePage";
import { LeadPage } from "./pages/leadPage";
// Test to create a new Lead in Salesforce using POM
test("Create Lead in Salesforce using POM", async ({page}) => {
    test.setTimeout(60000);

    // Creating LoginPage object
    const loginpage = new LoginPage(page);
    await loginpage.login();

    // Creating HomePage object
    const homepage = new HomePage(page);
    await homepage.clickAppLauncher();

    // Creating LeadPage object
    const leadpage = new LeadPage(page);
    await leadpage.createLead();
})