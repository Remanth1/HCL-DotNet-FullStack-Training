"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    productId;
    productName;
    price;
    constructor(productId, productName, price) {
        this.productId = productId;
        this.productName = productName;
        this.price = price;
    }
    // Getters
    getProductId() {
        return this.productId;
    }
    getProductName() {
        return this.productName;
    }
    getPrice() {
        return this.price;
    }
    // Setters
    setProductName(name) {
        this.productName = name;
    }
    setPrice(price) {
        if (price < 0) {
            throw new Error("Price cannot be negative");
        }
        this.price = price;
    }
    // Display product
    displayProduct() {
        console.log("-------------------------");
        console.log("Product ID:", this.productId);
        console.log("Product Name:", this.productName);
        console.log("Price: ₹", this.price);
        console.log("-------------------------");
    }
}
exports.Product = Product;
//# sourceMappingURL=Product.js.map