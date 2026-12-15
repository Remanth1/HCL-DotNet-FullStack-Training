"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    displayDepartment() {
        console.log("Department ID: " + this.id);
        console.log("Department Name: " + this.name);
    }
}
exports.Department = Department;
exports.default = Department;
