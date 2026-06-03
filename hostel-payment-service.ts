import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface HostelPayment {
  hostel_payment_id?: number;
  user_id: number;
  card_number: string;
  expiry_date: string;  // Format: MM/YY
  cvv: string;
  payment_method: 'Credit Card' | 'Debit Card' | 'Net Banking' | 'UPI';
  amount: number;
  payment_date?: string; 
}
@Injectable({
  providedIn: 'root'
})
export class HostelPaymentService {
  private baseUrl = 'http://localhost:5000/hostel-payment'; 


  constructor(private http: HttpClient) {}

  // --- CREATE ---
  createPayment(payment: HostelPayment): Observable<any> {
    return this.http.post(`${this.baseUrl}`, payment);
  }

  // --- READ (ALL) ---
  getAllPayments(): Observable<HostelPayment[]> {
    return this.http.get<HostelPayment[]>(`${this.baseUrl}`);
  }

  // --- READ (BY ID) ---
  getPaymentById(id: number): Observable<HostelPayment> {
    return this.http.get<HostelPayment>(`${this.baseUrl}/${id}`);
  }

  // --- UPDATE ---
  updatePayment(id: number, payment: HostelPayment): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, payment);
  }

  // --- DELETE ---
  deletePayment(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
