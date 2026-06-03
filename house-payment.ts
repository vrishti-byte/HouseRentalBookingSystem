import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HouseService } from '../../Services/house';
import { PaymentService, Payment } from '../../Services/payment-service';

@Component({
  selector: 'app-house-payment',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './house-payment.html',
  styleUrls: ['./house-payment.css']
})
export class HousePaymentComponent implements OnInit {
  houseId: number | null = null;
  house: any;

  // Payment form data
  paymentData: Payment = {
    user_id: 1,  // You can dynamically set logged-in user ID
    card_number: '',
    expiry_date: '',
    cvv: '',
    payment_method: 'Credit Card',
    amount: 0
  };

  constructor(
    private route: ActivatedRoute,
    private houseService: HouseService,
    private paymentService: PaymentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.houseId = Number(this.route.snapshot.paramMap.get('id'));
    this.houseService.getHouseById(this.houseId).subscribe((data: any) => {
      this.house = data;
      this.paymentData.amount = data.price; // auto-fill price
    });
  }

  confirmPayment() {
    // Call backend payment API
    this.paymentService.createPayment(this.paymentData).subscribe({
      next: () => {
        alert(`✅ Payment successful for ${this.house.name}`);
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('Payment failed:', err);
        alert('❌ Payment failed. Please try again.');
      }
    });
  }
}
