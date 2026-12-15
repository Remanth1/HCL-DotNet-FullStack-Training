import { LogClass } from "../decorators/LogClass";

import { Required } from "../decorators/Required";

import { LogMethod } from "../decorators/LogMethod";



export interface EmployeeDetails {

    id: string;

    name: string;

    email: string;

    salary: number;

    department: string;

    status?: string;

}



@LogClass
export class Employee {

    

    @Required
    id: string;

    @Required
    name: string;

    @Required
    email: string;

    salary: number;

    department: string;

    isActive: boolean;

    constructor(details: EmployeeDetails) {

        this.id = details.id;

        this.name = details.name;

        this.email = details.email;

        this.salary = details.salary;

        this.department = details.department;

        this.isActive = true;

    }

    

    @LogMethod
    displayDetails(): void {

        console.log("Employee ID: " + this.id);

        console.log("Employee Name: " + this.name);

        console.log("Email: " + this.email);

        console.log("Salary: " + this.salary);

        console.log("Department: " + this.department);

    }

}



export default Employee;