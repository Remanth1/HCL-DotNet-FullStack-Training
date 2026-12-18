import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export type Role = 'ADMIN' | 'EMPLOYEE';

export interface User {
  email: string;
  role: Role;
  name: string;
}

const USERS = [
  { email: 'admin@gmail.com', password: 'Admin@123', role: 'ADMIN' as Role, name: 'Admin' },
  { email: 'employee@gmail.com', password: 'Employee@123', role: 'EMPLOYEE' as Role, name: 'Employee' },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<User | null>(this.load());

  constructor(private router: Router) {}

  private load(): User | null {
    try {
      const raw = localStorage.getItem('user');
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  }

  login(email: string, password: string): boolean {
    const found = USERS.find(u => u.email === email && u.password === password);
    if (!found) return false;
    const user: User = { email: found.email, role: found.role, name: found.name };
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('role', user.role);
    this.currentUser.set(user);
    return true;
  }

  logout(): void {
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }

  getRole(): Role | null {
    return this.currentUser()?.role ?? null;
  }
}