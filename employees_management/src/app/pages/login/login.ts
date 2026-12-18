import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin(): void {
    if (this.auth.login(this.email.trim(), this.password)) {
      this.errorMessage = '';
      const route = this.auth.getRole() === 'ADMIN' ? '/admin/dashboard' : '/employee/dashboard';
      this.router.navigate([route]);
    } else {
      this.errorMessage = 'Invalid email or password';
    }
  }
}