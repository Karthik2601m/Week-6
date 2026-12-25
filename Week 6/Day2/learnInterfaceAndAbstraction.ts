//Interface to define the rules
interface PageRules {
    //Method Signature
    verifyPage(): void

}
//Abstract Class
abstract class BasePage {
    //Implemented methods
    waitForPageLoad() {
        console.log("Waiting for page to load");
    }
    getPageTitle() {
        console.log("Getting page title");

    }
}
//Child class that inherits BasePage and implements PageRules
class LoginPage extends BasePage implements PageRules {
    //Implemented methods
    verifyPage(): void {
        console.log("Login Page Verified");
    }
    enterUsername() {
        console.log("Username Entered");
    }
    enterPassword() {
        console.log("Password Entered");
    }
    clickLogin() {
        console.log("Login Button Clicked");
    }

}
//Child class that inherits BasePage and implements PageRules
class ProductPage extends BasePage implements PageRules {
    //Implemented methods
    verifyPage(): void {
        console.log("Product Page verified");
    }
    searchProduct() {
        console.log("Product search is completed");
    }
    addToCart() {
        console.log("Product added to cart");
    }
}
// Object creation for LoginPage
const login = new LoginPage();
// Calling inherited and implemented methods using object
login.waitForPageLoad();
login.verifyPage();
login.enterUsername();
login.enterPassword();
login.clickLogin();
login.getPageTitle();
