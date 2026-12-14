
export class Product {

    private productId: number;
    private productName: string;
    private price: number;

    constructor(
        productId: number,
        productName: string,
        price: number
    ) {
        this.productId = productId;
        this.productName = productName;
        this.price = price;
    }

    // Getters

    getProductId(): number {
        return this.productId;
    }

    getProductName(): string {
        return this.productName;
    }

    getPrice(): number {
        return this.price;
    }

    // Setters

    setProductName(name: string): void {
        this.productName = name;
    }

    setPrice(price: number): void {
        if (price < 0) {
            throw new Error("Price cannot be negative");
        }

        this.price = price;
    }

    // Display product

    displayProduct(): void {
        console.log("-------------------------");
        console.log("Product ID:", this.productId);
        console.log("Product Name:", this.productName);
        console.log("Price: ₹", this.price);
        console.log("-------------------------");
    }
}