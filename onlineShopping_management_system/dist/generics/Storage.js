"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = void 0;
class Storage {
    items = [];
    // Add an item
    add(item) {
        this.items.push(item);
    }
    // Alternative add method
    addItem(item) {
        this.items.push(item);
    }
    // Get all items
    getAllItems() {
        return [...this.items];
    }
    // Get item by index
    getItem(index) {
        return this.items[index];
    }
    // Remove item by index
    removeItem(index) {
        if (index >= 0 && index < this.items.length) {
            this.items.splice(index, 1);
        }
        else {
            console.log("Invalid index");
        }
    }
    // Get total number of items
    getCount() {
        return this.items.length;
    }
}
exports.Storage = Storage;
//# sourceMappingURL=Storage.js.map