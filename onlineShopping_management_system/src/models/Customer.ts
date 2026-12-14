
import { User } from "./User";
import { Product } from "./Product";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export class Customer extends User {

    // Protected property
    protected customerType: string = "Regular Customer";

    constructor(id: number, name: string, email: string) {
        super(id, name, email);
    }

    // Implementing abstract method
    public displayRole(): void {
        console.log("Role: Customer");
    }

    // View available products
    public viewProducts(products: Product[]): void {

        console.log("\nAvailable Products:");

        products.forEach(product => {
            product.displayProduct();
            console.log("----------------");
        });
    }

    // Method overloading - three signatures
    public placeOrder(productName: string): void;

    public placeOrder(
        productName: string,
        quantity: number
    ): void;

    public placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): void;

    // Actual implementation
    public placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {

        let price = 500;

        let total = ShoppingUtils.calculateTotal(
            price,
            quantity
        );

        console.log("\nOrder Details");
        console.log("Product: " + productName);
        console.log("Quantity: " + quantity);

        if (couponCode === "SAVE10") {

            total = ShoppingUtils.calculateDiscount(total, 10);

            console.log("Coupon Applied: " + couponCode);
        }

        console.log("Total Amount: ₹" + total);
        console.log("Order Placed Successfully!");
    }
}