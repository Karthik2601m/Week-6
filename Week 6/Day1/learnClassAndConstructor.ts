class Order {
    productName: string;
    orderId: string;
    price: number;

    constructor(productName: string, orderId: string, price: number) { //Parameterized constructor 
        this.productName = productName;
        this.orderId = orderId;
        this.price = price;
        console.log(`The order created successfully for ${productName}`);
    }
    placeOrder() { //Method() to indicate order has been placed
        console.log(`Order placed for ${this.productName} with the order ID ${this.orderId}`);
    }
    cancelOrder() { //Method() to indicate order has been cancelled
        console.log(`Order cancelled for ${this.productName}`);
    }
}
const order1 = new Order("Motorola Edge", "Ord007", 45000); //Object creation
//Calling the methods
order1.placeOrder();
order1.cancelOrder();



