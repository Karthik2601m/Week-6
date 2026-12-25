class WebComponent { //Parent class
    selector: string;
    constructor(selector: string) { //Constructor initializes a selector property
        this.selector = selector;
    }
    click() { //Method from parent
        console.log("Click action is performed");
    }
    focus() { //Method from parent
        console.log("focussing on the component");
    }
}
class Button extends WebComponent { //Child class 1 extend parent class
    constructor(selector: string) {
        super(selector); //Calls the parent constructor
    }
    click() { // Overrides the parent's click() method
        super.click(); //Calls the click() method of parent class
        console.log("The button is clicked");
    }
}
class TextInput extends WebComponent { //Child class 2 extend parent class
    constructor(selector: string) {
        super(selector); //Calls the parent constructor
    }
    value: string = "";
    enterText(text: string) { // Method to simulate text entry
        this.value = text;
        console.log(`The text entered is: ${text}`);
    }
}
function testComponents() { //function to demonstrate the usage of the classes
    let button = new Button("Submit Button"); //creates button object
    let textinput = new TextInput("Name input"); //creates textinput object
    button.click(); //Calls the overridden click() method
    textinput.enterText("Karthik"); //Calls the child class enterText() method
    textinput.focus(); //Calls the inherited focus() method from parent class
}
testComponents();