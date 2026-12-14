"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    // Calculate discount
    function calculateDiscount(amount, percentage) {
        const discount = amount * percentage / 100;
        return amount - discount;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    // Calculate total
    function calculateTotal(price, quantity) {
        return price * quantity;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    // Generate order ID
    function generateOrderId() {
        return "ORD" + Date.now();
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
//# sourceMappingURL=ShoppingUtils.js.map