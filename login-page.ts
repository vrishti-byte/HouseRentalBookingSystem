import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Authservice } from '../../Services/authservice';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login-page.html',
  styleUrls: ['./login-page.css']
})
export class LoginPageComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private router: Router, private authService: Authservice) {}

  onSubmit(): void {
    // Basic validation
    if (!this.username || !this.password) {
      this.errorMessage = 'Both username and password are required!';
      return;
    }

    // ✅ Call backend login API
    this.authService.login(this.username, this.password).subscribe({
      next: (res) => {
        // Login successful
        console.log('Login success:', res.user);
        this.errorMessage = '';
        // Optional: store user info in localStorage/sessionStorage
        localStorage.setItem('user', JSON.stringify(res.user));
        this.router.navigate(['/home']); // redirect after login
      },
      error: (err) => {
        // Login failed
        console.error('Login error:', err);
        this.errorMessage = err.error.message || 'Invalid username or password';
      }
    });
  }

  goToSignup(): void {
    this.router.navigate(['/create-account']);
  }
}
