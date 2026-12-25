class Browser { //Parent class
    //Variable declaration
    browserName: string;
    browserVersion: number;
    constructor(browserName: string, browserVersion: number) {
        this.browserName = browserName;
        this.browserVersion = browserVersion;
    }
    //Methods implemented for the Browser class
    openURL() {
        console.log("Opening the URL");
    }
    closeBrowser() {
        console.log("Closing the browser");
    }
    navigateBack() {
        console.log("navigating back to browser");
    }
}
class Chrome extends Browser {
    constructor(browserName: string, browserVersion: number) {
        super(browserName, browserVersion);
    }
    //Methods implemented for the Chrome class
    openIncognito() {
        console.log("Browser opened in incognito mode");
    }
    clearCache() {
        console.log("Browser caches are cleared");
    }
    openURL() {
        super.openURL();
        console.log("Opening the chrome URL");
    }
}
class Edge extends Browser {
    constructor(browsername: string, browserVersion: number) {
        super(browsername, browserVersion);
    }
    //Methods implemented for the Edge class
    takeSnap() {
        console.log("Taken a snap");
    }
    clearCookies() {
        console.log("Cookies are cleared");
    }
    navigateBack() {
        super.navigateBack();
        console.log("Navigating back in Edge browser");
    }
}
class Safari extends Browser {
    constructor(browsername: string, browserVersion: number) {
        super(browsername, browserVersion);
    }
    //Methods implemented for the Safari class
    readerMode() {
        console.log("Browser opens in reader mode");
    }
    fullScreenMode() {
        console.log("Browser opens in full screen mode");
    }
    closeBrowser() {
        super.closeBrowser();
        console.log("Closing the Safari browser");
    }
}
//Object creation
const chrome = new Chrome("Chrome", 131);
const edge = new Edge("Edge", 141);
const safari = new Safari("Safari", 151);
//Calling methods using objects
chrome.openURL();
chrome.openIncognito();
chrome.clearCache();
edge.takeSnap();
edge.clearCookies();
edge.navigateBack();
safari.readerMode();
safari.fullScreenMode();
safari.closeBrowser();
//Calling methods to print the parent class messages
chrome.closeBrowser();
edge.openURL();
safari.navigateBack();


