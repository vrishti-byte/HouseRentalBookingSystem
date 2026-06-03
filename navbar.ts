import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  constructor(private router: Router) {} // inject Router only if needed
  goToLogin(): void {
    console.log("User clicked login!");
    this.router.navigate(['/login']);
  }

   goToHouses(): void {
    // Navigate to your location selection page
    this.router.navigate(['/houses']);
  }
  goToHostels(): void {
    // Navigate to your location selection page
    this.router.navigate(['/hostels']);
  }
  goToExpense(): void {
    // Navigate to your location selection page
    this.router.navigate(['/expense']);
  }
}
