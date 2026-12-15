

export interface DepartmentInfo {

    id: string;

    name: string;

}



export class Department {

    id: string;

    name: string;

    constructor(id: string, name: string) {

        this.id = id;

        this.name = name;

    }

    displayDepartment(): void {

        console.log("Department ID: " + this.id);

        console.log("Department Name: " + this.name);

    }

}



export default Department;