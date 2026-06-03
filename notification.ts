import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
interface Notification {
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  date: Date;
}
@Component({
  selector: 'app-notification',
  imports: [FormsModule,CommonModule],
  templateUrl: './notification.html',
  styleUrl: './notification.css'
})
export class NotificationComponent {
  constructor(private router: Router) {}  // ✅ Inject Router only once
notifications: Notification[] = [
    { type: 'warning', message: 'You have reached 80% of your food budget!', date: new Date() },
    { type: 'error', message: 'Rent payment is overdue!', date: new Date() },
    { type: 'success', message: 'Payment of ₹5000 recorded successfully.', date: new Date() },
    { type: 'info', message: 'New category "Travel" has been added.', date: new Date() }
  ];
addNotification(type: Notification['type'], message: string) {
    this.notifications.push({ type, message, date: new Date() }); // ✅ valid now
  }
  goToHome() {
    this.router.navigate(['home']);  // ✅ Navigate to Home route
  }
  clearAll() {
    this.notifications = [];
  }
  

}
