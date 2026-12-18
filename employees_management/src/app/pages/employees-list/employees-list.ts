import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';

@Component({
  imports: [CommonModule],
  selector: 'app-employees-list',
  styleUrl: './employees-list.css',
  templateUrl: './employees-list.html',
})
export class EmployeesList {
  constructor(public empService: EmployeeService) {}

  onAdd(): void {
    alert('Add employee (optional feature)');
  }

  onEdit(name: string): void {
    alert('Edit ' + name + ' (optional feature)');
  }

  onDelete(id: number): void {
    this.empService.delete(id);
  }
}