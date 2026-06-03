import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HostelService } from '../../Services/hostel';
import { HostelPayment, HostelPaymentService } from '../../Services/hostel-payment-service';

@Component({
  selector: 'app-hostel-payment',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './hostel-payment.html',
  styleUrls: ['./hostel-payment.css']
})
export class HostelPaymentComponent implements OnInit {
  hostel: any = null;

  // Array to store all hostel payments
  allPayments: HostelPayment[] = [];

  // Payment data bound to the form
  paymentData: HostelPayment = {
    user_id: 1, // Replace with actual logged-in user ID
    card_number: '',
    expiry_date: '',
    cvv: '',
    payment_method: 'Credit Card',
    amount: 0
  };

  constructor(
    private route: ActivatedRoute,
    private hostelService: HostelService,
    private paymentService: HostelPaymentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    console.log('✅ HostelPaymentComponent loaded');
    
    const hostelId = Number(this.route.snapshot.paramMap.get('id'));

    if (hostelId && !isNaN(hostelId)) {
      // Fetch hostel info
      this.hostelService.getHostelById(hostelId).subscribe({
        next: (data: any) => {
          this.hostel = data;
          this.paymentData.amount = data?.price || 0;
        },
        error: (err) => console.error('❌ Error fetching hostel:', err)
      });
    } else {
      console.error('⚠️ Invalid hostel ID in route.');
    }

  
  }

  // Confirm payment function
  confirmPayment(): void {
    if (!this.hostel) {
      alert('⚠️ Hostel information not loaded yet.');
      return;
    }

    const { card_number, expiry_date, cvv, payment_method, amount } = this.paymentData;

    // Basic validation
    if (!card_number || !expiry_date || !cvv || !payment_method) {
      alert('⚠️ Please fill in all payment details.');
      return;
    }

    if (!/^\d{16}$/.test(card_number)) {
      alert('⚠️ Card number must be 16 digits');
      return;
    }

    if (!/^\d{3}$/.test(cvv)) {
      alert('⚠️ CVV must be 3 digits');
      return;
    }

    if (!/^\d{2}\/\d{2}$/.test(expiry_date)) {
      alert('⚠️ Expiry date must be in MM/YY format');
      return;
    }

    // Create new payment object
    const newPayment: HostelPayment = {
      user_id: this.paymentData.user_id,
      card_number,
      expiry_date,
      cvv,
      payment_method,
      amount
    };

    // Call backend service
    this.paymentService.createPayment(newPayment).subscribe({
      next: (res) => {
        alert(`✅ Payment of ₹${amount} confirmed for ${this.hostel.name}`);

        // Optionally: refresh the payments list
        this.paymentService.getAllPayments().subscribe({
          next: (res) => this.allPayments = res
        });

        // Reset form
        this.paymentData.card_number = '';
        this.paymentData.expiry_date = '';
        this.paymentData.cvv = '';
        this.paymentData.payment_method = 'Credit Card';
        this.paymentData.amount = this.hostel.price || 0;

        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('❌ Payment error:', err);
        alert('❌ Payment failed. Please try again.');
      }
    });
  }
}
