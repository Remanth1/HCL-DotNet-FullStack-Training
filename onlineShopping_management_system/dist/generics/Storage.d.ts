export declare class Storage<T> {
    private items;
    add(item: T): void;
    addItem(item: T): void;
    getAllItems(): T[];
    getItem(index: number): T | undefined;
    removeItem(index: number): void;
    getCount(): number;
}
