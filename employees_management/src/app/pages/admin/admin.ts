import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';
import { EmployeesList } from '../employees-list/employees-list';

@Component({
  imports: [CommonModule, EmployeesList],
  selector: 'app-admin',
  styleUrl: './admin.css',
  templateUrl: './admin.html',
})
export class Admin {
  constructor(public auth: AuthService, public empService: EmployeeService) {}
}