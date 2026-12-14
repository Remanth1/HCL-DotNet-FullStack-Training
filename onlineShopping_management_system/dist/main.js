"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Admin_1 = require("./models/Admin");
const Customer_1 = require("./models/Customer");
const Product_1 = require("./models/Product");
const Storage_1 = require("./generics/Storage");
const ShoppingUtils_1 = require("./utils/ShoppingUtils");
// Create Admin
const admin = new Admin_1.Admin(1, "Remanth", "admin@gmail.com");
// Create Customer
const customer = new Customer_1.Customer(2, "Rahul", "rahul@gmail.com");
console.log("\n===== USER DETAILS =====");
admin.login();
customer.login();
admin.displayRole();
customer.displayRole();
// Create Products
console.log("\n===== PRODUCT MANAGEMENT =====");
const laptop = new Product_1.Product(101, "Laptop", 50000);
const mobile = new Product_1.Product(102, "Mobile", 20000);
const headphones = new Product_1.Product(103, "Headphones", 2000);
// Admin adds products
admin.addProduct(laptop);
admin.addProduct(mobile);
admin.addProduct(headphones);
// Customer views products
console.log("\n===== AVAILABLE PRODUCTS =====");
customer.viewProducts(admin.products);
// Update product
console.log("\n===== UPDATE PRODUCT =====");
admin.updateProduct(102, "Samsung Mobile", 25000);
const secondProduct = admin.products[1];
if (secondProduct) {
    secondProduct.displayProduct();
}
// Delete product
console.log("\n===== DELETE PRODUCT =====");
admin.deleteProduct(103);
// Customer places orders
console.log("\n===== CUSTOMER ORDERS =====");
customer.placeOrder("Laptop");
customer.placeOrder("Mobile", 2);
customer.placeOrder("Headphones", 3, "SAVE10");
// Generic Storage
console.log("\n===== GENERIC STORAGE =====");
const productStorage = new Storage_1.Storage();
const customerStorage = new Storage_1.Storage();
const orderStorage = new Storage_1.Storage();
// Store products
admin.products.forEach(product => {
    productStorage.add(product);
});
// Store customers
customerStorage.addItem(customer);
// Create order
const order = {
    orderId: ShoppingUtils_1.ShoppingUtils.generateOrderId(),
    customerName: customer.name,
    productName: "Laptop",
    quantity: 1,
    totalAmount: ShoppingUtils_1.ShoppingUtils.calculateTotal(50000, 1)
};
// Store order
orderStorage.addItem(order);
// Display storage
console.log("\nStored Products:");
console.log(productStorage.getAllItems());
console.log("\nStored Customers:");
console.log(customerStorage.getAllItems());
console.log("\nStored Orders:");
console.log(orderStorage.getAllItems());
// Utility methods
console.log("\n===== SHOPPING UTILITIES =====");
console.log("Total Amount:", ShoppingUtils_1.ShoppingUtils.calculateTotal(1000, 2));
console.log("After Discount:", ShoppingUtils_1.ShoppingUtils.calculateDiscount(2000, 10));
console.log("Generated Order ID:", ShoppingUtils_1.ShoppingUtils.generateOrderId());
// Access Generic Storage
console.log("\n===== GET FIRST PRODUCT =====");
const firstProduct = productStorage.getItem(0);
if (firstProduct) {
    firstProduct.displayProduct();
}
else {
    console.log("Product not found.");
}
console.log("\n===== APPLICATION COMPLETED =====");
//# sourceMappingURL=main.js.map