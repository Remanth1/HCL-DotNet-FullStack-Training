export declare class Product {
    private productId;
    private productName;
    private price;
    constructor(productId: number, productName: string, price: number);
    getProductId(): number;
    getProductName(): string;
    getPrice(): number;
    setProductName(name: string): void;
    setPrice(price: number): void;
    displayProduct(): void;
}
