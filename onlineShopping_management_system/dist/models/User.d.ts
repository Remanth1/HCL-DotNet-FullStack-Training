export declare abstract class User {
    userId: number;
    name: string;
    email: string;
    constructor(userId: number, name: string, email: string);
    abstract displayRole(): void;
    login(): void;
}
