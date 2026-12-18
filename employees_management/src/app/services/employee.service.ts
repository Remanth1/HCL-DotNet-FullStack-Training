import { Injectable, signal } from '@angular/core';

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
}

export interface Task {
  id: number;
  title: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  employees = signal<Employee[]>([
    { id: 1, name: 'Ravi Kumar', email: 'ravi@company.com', department: 'Engineering', designation: 'Software Engineer' },
    { id: 2, name: 'Sneha Reddy', email: 'sneha@company.com', department: 'HR', designation: 'HR Manager' },
    { id: 3, name: 'Arjun Rao', email: 'arjun@company.com', department: 'Finance', designation: 'Accountant' },
    { id: 4, name: 'Priya Sharma', email: 'priya@company.com', department: 'Marketing', designation: 'Marketing Lead' },
    { id: 5, name: 'Kiran Varma', email: 'kiran@company.com', department: 'Engineering', designation: 'QA Engineer' },
    { id: 6, name: 'Divya Nair', email: 'divya@company.com', department: 'Design', designation: 'UI Designer' },
  ]);

  profile: Employee = {
    id: 101,
    name: 'Employee User',
    email: 'employee@gmail.com',
    department: 'Engineering',
    designation: 'Software Engineer',
  };

  tasks: Task[] = [
    { id: 1, title: 'Complete Angular module', status: 'Completed' },
    { id: 2, title: 'Fix login page bugs', status: 'In Progress' },
    { id: 3, title: 'Write unit tests', status: 'Pending' },
    { id: 4, title: 'Prepare weekly report', status: 'In Progress' },
  ];

  delete(id: number): void {
    this.employees.update(list => list.filter(e => e.id !== id));
  }
}