"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./models/Employee"));
const Department_1 = __importDefault(require("./models/Department"));
const Manager_1 = __importDefault(require("./models/Manager"));
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
// Creating Employee Service Object
const service = new EmployeeService_1.default();
console.log("\n--- Department Details ---");
const dept1 = new Department_1.default("D101", "IT");
const dept2 = new Department_1.default("D102", "HR");
dept1.displayDepartment();
dept2.displayDepartment();
console.log("\n--- Employee Management ---");
const emp1 = new Employee_1.default({
    id: "E101",
    name: "Rahul",
    email: "rahul@gmail.com",
    salary: 30000,
    department: "IT"
});
const emp2 = new Employee_1.default({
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
const manager = new Manager_1.default("M101", "Arjun", "arjun@gmail.com", 60000, "IT", 5);
manager.displayManager();
let employeeStatus;
employeeStatus = "Active";
console.log("\nEmployee Status:", employeeStatus);
let skills = [
    "Java",
    "TypeScript",
    "SQL"
];
console.log("Employee Skills:", skills);
function calculateBonus(salary) {
    return salary * 0.10;
}
console.log("Employee Bonus:", calculateBonus(emp1.salary));
console.log("\nApplication Completed Successfully!");
