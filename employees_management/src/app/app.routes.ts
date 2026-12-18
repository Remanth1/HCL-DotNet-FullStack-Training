import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Admin } from './pages/admin/admin';
import { Employees } from './pages/employees/employees';
import { EmployeesList } from './pages/employees-list/employees-list';
import { Unauthorized } from './pages/unauthorized/unauthorized';
import { roleGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'admin/dashboard', component: Admin, canActivate: [roleGuard('ADMIN')] },
  { path: 'admin/employees', component: EmployeesList, canActivate: [roleGuard('ADMIN')] },
  { path: 'employee/dashboard', component: Employees, canActivate: [roleGuard('EMPLOYEE')] },
  { path: 'unauthorized', component: Unauthorized },
  { path: '**', redirectTo: 'login' },
];