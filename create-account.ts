import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CreateAccountService } from '../../Services/create-account-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-account',
  imports: [FormsModule, CommonModule],
  templateUrl: './create-account.html',
  styleUrls: ['./create-account.css']
})
export class CreateAccountComponent {

  fullName: string = '';
  email: string = '';
  username: string = '';
  password: string = '';
  confirmPassword: string = '';
  message: string = '';

  constructor(private router: Router, private accountService: CreateAccountService) {}

  onSubmit() {
    // Password match check
    if (this.password !== this.confirmPassword) {
      this.message = "❌ Passwords do not match!";
      return;
    }

    // Prepare account data
    const accountData = {
      fullname: this.fullName,
      email: this.email,
      username: this.username,
      password: this.password
    };

    // Call service to create account
    this.accountService.createAccount(accountData).subscribe({
      next: (res: any) => {
        console.log("Account created:", res);
        this.message = "✅ Account created successfully!";

        // Reset form
        this.fullName = '';
        this.email = '';
        this.username = '';
        this.password = '';
        this.confirmPassword = '';

        // Navigate to home
        this.router.navigate(['/home']);
      },
      error: (err: any) => {
        console.error("Full error object:", err);

        // Check for duplicate email/username
        if (err.error && err.error.code === 'ER_DUP_ENTRY') {
          this.message = "❌ Duplicate email or username!";
        }
        // Check for backend message
        else if (err.error && err.error.message) {
          this.message = "❌ " + err.error.message;
        } 
        // Unknown error
        else {
          this.message = "❌ Unknown error creating account.";
        }
      }
    });
  }
}
