
export namespace ShoppingUtils {

    // Calculate discount
    export function calculateDiscount(
        amount: number,
        percentage: number
    ): number {

        const discount = amount * percentage / 100;

        return amount - discount;
    }

    // Calculate total
    export function calculateTotal(
        price: number,
        quantity: number
    ): number {

        return price * quantity;
    }

    // Generate order ID
    export function generateOrderId(): string {

        return "ORD" + Date.now();
    }
}