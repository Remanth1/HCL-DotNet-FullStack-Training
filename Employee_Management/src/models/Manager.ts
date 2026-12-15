import Employee from "./Employee";



export class Manager extends Employee {

    teamSize: number;

    constructor(
        id: string,
        name: string,
        email: string,
        salary: number,
        department: string,
        teamSize: number
    ) {

        super({
            id,
            name,
            email,
            salary,
            department
        });

        this.teamSize = teamSize;

    }

    displayManager(): void {

        console.log("Manager Name: " + this.name);

        console.log("Team Size: " + this.teamSize);

    }

}

export default Manager;