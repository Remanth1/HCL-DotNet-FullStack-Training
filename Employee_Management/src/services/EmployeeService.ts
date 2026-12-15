import Employee from "../models/Employee";

import { LogMethod } from "../decorators/LogMethod";

export class EmployeeService {

    employees: Employee[] = [];


    @LogMethod
    addEmployee(employee: Employee): void {

        this.employees.push(employee);

        console.log("Employee Added Successfully!");

    }


    @LogMethod
    displayEmployees(): void {

        console.log("\nEmployee List:");

        this.employees.forEach((employee) => {

            employee.displayDetails();

            console.log("----------------");

        });

    }


    @LogMethod
    updateSalary(id: string, salary: number): void {

        const employee = this.employees.find(
            (emp) => emp.id === id
        );

        if (employee) {

            employee.salary = salary;

            console.log("Salary Updated Successfully!");

        }

        else {

            console.log("Employee Not Found!");

        }

    }


    validateEmployee(employee: Employee): boolean {

        if (
            employee.id.trim() === "" ||
            employee.name.trim() === "" ||
            employee.email.trim() === ""
        ) {

            console.log("Validation Failed! Required fields are missing.");

            return false;

        }

        console.log("Employee Validation Successful!");

        return true;

    }

}

export default EmployeeService;