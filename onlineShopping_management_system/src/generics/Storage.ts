
export class Storage<T> {

    private items: T[] = [];

    // Add an item
    add(item: T): void {
        this.items.push(item);
    }

    // Alternative add method
    addItem(item: T): void {
        this.items.push(item);
    }

    // Get all items
    getAllItems(): T[] {
        return [...this.items];
    }

    // Get item by index
    getItem(index: number): T | undefined {
        return this.items[index];
    }

    // Remove item by index
    removeItem(index: number): void {
        if (index >= 0 && index < this.items.length) {
            this.items.splice(index, 1);
        } else {
            console.log("Invalid index");
        }
    }

    // Get total number of items
    getCount(): number {
        return this.items.length;
    }
}