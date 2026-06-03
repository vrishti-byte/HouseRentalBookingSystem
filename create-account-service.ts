import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface AccountData {
  fullname: string;
  email: string;
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class CreateAccountService {
  private baseUrl = 'http://localhost:5000'; // Node.js backend URL

  constructor(private http: HttpClient) {}

  // CREATE account - send only necessary fields
  createAccount(accountData: AccountData): Observable<any> {
    return this.http.post(`${this.baseUrl}/accounts`, accountData);
  }

  // GET all accounts
  getAccounts(): Observable<any> {
    return this.http.get(`${this.baseUrl}/accounts`);
  }

  // DELETE account by user_id
  deleteAccount(userId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/accounts/${userId}`);
  }

  // UPDATE account details by user_id
  updateAccount(userId: number, accountData: AccountData): Observable<any> {
    return this.http.put(`${this.baseUrl}/accounts/${userId}`, accountData);
  }
}
