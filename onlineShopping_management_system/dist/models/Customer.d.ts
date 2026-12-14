import { User } from "./User";
import { Product } from "./Product";
export declare class Customer extends User {
    protected customerType: string;
    constructor(id: number, name: string, email: string);
    displayRole(): void;
    viewProducts(products: Product[]): void;
    placeOrder(productName: string): void;
    placeOrder(productName: string, quantity: number): void;
    placeOrder(productName: string, quantity: number, couponCode: string): void;
}
