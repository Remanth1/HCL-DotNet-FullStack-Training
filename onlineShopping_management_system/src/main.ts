
import { Admin } from "./models/Admin";
import { Customer } from "./models/Customer";
import { Product } from "./models/Product";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

// Order interface
interface Order {
    orderId: string;
    customerName: string;
    productName: string;
    quantity: number;
    totalAmount: number;
}

// Create Admin
const admin = new Admin(
    1,
    "Remanth",
    "admin@gmail.com"
);

// Create Customer
const customer = new Customer(
    2,
    "Rahul",
    "rahul@gmail.com"
);

console.log("\n===== USER DETAILS =====");

admin.login();
customer.login();

admin.displayRole();
customer.displayRole();

// Create Products
console.log("\n===== PRODUCT MANAGEMENT =====");

const laptop = new Product(101, "Laptop", 50000);
const mobile = new Product(102, "Mobile", 20000);
const headphones = new Product(103, "Headphones", 2000);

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

const productStorage = new Storage<Product>();
const customerStorage = new Storage<Customer>();
const orderStorage = new Storage<Order>();

// Store products
admin.products.forEach(product => {
    productStorage.add(product);
});

// Store customers
customerStorage.addItem(customer);

// Create order
const order: Order = {
    orderId: ShoppingUtils.generateOrderId(),
    customerName: customer.name,
    productName: "Laptop",
    quantity: 1,
    totalAmount: ShoppingUtils.calculateTotal(50000, 1)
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

console.log(
    "Total Amount:",
    ShoppingUtils.calculateTotal(1000, 2)
);

console.log(
    "After Discount:",
    ShoppingUtils.calculateDiscount(2000, 10)
);

console.log(
    "Generated Order ID:",
    ShoppingUtils.generateOrderId()
);

// Access Generic Storage
console.log("\n===== GET FIRST PRODUCT =====");

const firstProduct = productStorage.getItem(0);

if (firstProduct) {
    firstProduct.displayProduct();
} else {
    console.log("Product not found.");
}

console.log("\n===== APPLICATION COMPLETED =====");
