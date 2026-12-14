"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    products = [];
    constructor(userId, name, email) {
        super(userId, name, email);
    }
    displayRole() {
        console.log(`${this.name} is an Admin.`);
    }
    addProduct(product) {
        this.products.push(product);
        console.log(`${product.getProductName()} added successfully.`);
    }
    updateProduct(productId, productName, price) {
        const product = this.products.find(p => p.getProductId() === productId);
        if (product) {
            product.setProductName(productName);
            product.setPrice(price);
            console.log("Product updated successfully.");
        }
        else {
            console.log("Product not found.");
        }
    }
    deleteProduct(productId) {
        const index = this.products.findIndex(p => p.getProductId() === productId);
        if (index !== -1) {
            const deleted = this.products.splice(index, 1);
            console.log(`${deleted[0]?.getProductName()} deleted successfully.`);
        }
        else {
            console.log("Product not found.");
        }
    }
}
exports.Admin = Admin;
//# sourceMappingURL=Admin.js.map