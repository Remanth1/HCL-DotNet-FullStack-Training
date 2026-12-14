"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    // Protected property
    customerType = "Regular Customer";
    constructor(id, name, email) {
        super(id, name, email);
    }
    // Implementing abstract method
    displayRole() {
        console.log("Role: Customer");
    }
    // View available products
    viewProducts(products) {
        console.log("\nAvailable Products:");
        products.forEach(product => {
            product.displayProduct();
            console.log("----------------");
        });
    }
    // Actual implementation
    placeOrder(productName, quantity = 1, couponCode) {
        let price = 500;
        let total = ShoppingUtils_1.ShoppingUtils.calculateTotal(price, quantity);
        console.log("\nOrder Details");
        console.log("Product: " + productName);
        console.log("Quantity: " + quantity);
        if (couponCode === "SAVE10") {
            total = ShoppingUtils_1.ShoppingUtils.calculateDiscount(total, 10);
            console.log("Coupon Applied: " + couponCode);
        }
        console.log("Total Amount: ₹" + total);
        console.log("Order Placed Successfully!");
    }
}
exports.Customer = Customer;
//# sourceMappingURL=Customer.js.map