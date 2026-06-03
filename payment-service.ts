import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Payment Interface matching SQL table
export interface Payment {
  payment_id?: number;
  user_id: number;
  card_number: string;
  expiry_date: string; // MM/YY format
  cvv: string;
  payment_method: 'Credit Card' | 'Debit Card' | 'Net Banking' | 'UPI';
  amount: number;
  payment_date?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private baseUrl = 'http://localhost:5000/payment/payments';

  constructor(private http: HttpClient) {}

  // Fetch all payments
  getAllPayments(): Observable<Payment[]> {
    return this.http.get<Payment[]>(this.baseUrl);
  }

  // Fetch a single payment by ID
  getPaymentById(payment_id: number): Observable<Payment> {
    return this.http.get<Payment>(`${this.baseUrl}/${payment_id}`);
  }

  // Add new payment
  createPayment(payment: Payment): Observable<any> {
    return this.http.post(this.baseUrl, payment);
  }

  // Update payment record (if needed)
  updatePayment(payment_id: number, payment: Payment): Observable<any> {
    return this.http.put(`${this.baseUrl}/${payment_id}`, payment);
  }

  // Delete payment
  deletePayment(payment_id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${payment_id}`);
  }
}
