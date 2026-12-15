
import Employee from "./models/Employee";

import Department from "./models/Department";

import Manager from "./models/Manager";

import EmployeeService from "./services/EmployeeService";


// Creating Employee Service Object

const service = new EmployeeService();



console.log("\n--- Department Details ---");

const dept1 = new Department("D101", "IT");

const dept2 = new Department("D102", "HR");

dept1.displayDepartment();

dept2.displayDepartment();



console.log("\n--- Employee Management ---");

const emp1 = new Employee({

    id: "E101",

    name: "Rahul",

    email: "rahul@gmail.com",

    salary: 30000,

    department: "IT"

});


const emp2 = new Employee({

    id: "E102",

    name: "Priya",

    email: "priya@gmail.com",

    salary: 40000,

    department: "HR"

});




if (service.validateEmployee(emp1)) {

    service.addEmployee(emp1);

}

if (service.validateEmployee(emp2)) {

    service.addEmployee(emp2);

}




console.log("\n--- Employee List ---");

service.displayEmployees();




console.log("\n--- Salary Update ---");

service.updateSalary("E101", 45000);




service.displayEmployees();




console.log("\n--- Manager Details ---");

const manager = new Manager(

    "M101",

    "Arjun",

    "arjun@gmail.com",

    60000,

    "IT",

    5

);

manager.displayManager();




let employeeStatus: string | number;

employeeStatus = "Active";

console.log("\nEmployee Status:", employeeStatus);




let skills: string[] = [

    "Java",

    "TypeScript",

    "SQL"

];

console.log("Employee Skills:", skills);




function calculateBonus(salary: number): number {

    return salary * 0.10;

}

console.log(
    "Employee Bonus:",
    calculateBonus(emp1.salary)
);


console.log("\nApplication Completed Successfully!");