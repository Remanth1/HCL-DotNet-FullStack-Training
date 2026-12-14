import { User } from "./User";
import { Product } from "./Product";
import type { ProductOperations } from "../interfaces/ProductOperations";
export declare class Admin extends User implements ProductOperations {
    products: Product[];
    constructor(userId: number, name: string, email: string);
    displayRole(): void;
    addProduct(product: Product): void;
    updateProduct(productId: number, productName: string, price: number): void;
    deleteProduct(productId: number): void;
}
