import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// ✅ Interfaces for Income and Expense
export interface Income {
  date: string;
  source: string;
  owner_name: string;  // ✅ Added this field
  amount: number;
}

export interface Expense {
  date: string;
  category: string;
  description: string;
  amount: number;
}

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {

  // ✅ Initial dummy data for demo
  private incomeData: Income[] = [
    { date: '2025-09-01', source: 'House Rent Refund', owner_name: 'Mr. Mehta', amount: 15000 },
    { date: '2025-09-05', source: 'Security Deposit Return', owner_name: 'Mrs. Sharma', amount: 8000 }
  ];

  private expenseData: Expense[] = [
    { date: '2025-09-02', category: 'Utilities', description: 'Electricity Bill', amount: 2000 },
    { date: '2025-09-03', category: 'Maintenance', description: 'Plumbing Repairs', amount: 1500 },
    {date: '2025-10-23',category:'Grocery',description:'Daily Grocery',amount:500},
      {date: '2025-10-23',category:'Staff',description:'Salary',amount:15000},

  ];

  // ✅ Reactive data streams
  private incomeSubject = new BehaviorSubject<Income[]>(this.incomeData);
  private expenseSubject = new BehaviorSubject<Expense[]>(this.expenseData);

  // ✅ Public observables for components
  income$ = this.incomeSubject.asObservable();
  expense$ = this.expenseSubject.asObservable();

  constructor() {}

  // ✅ Add Income
  addIncome(income: Income) {
    this.incomeData.push(income);
    this.incomeSubject.next([...this.incomeData]); // emit updated data
  }

  // ✅ Add Expense
  addExpense(expense: Expense) {
    this.expenseData.push(expense);
    this.expenseSubject.next([...this.expenseData]);
  }

  // ✅ Delete Income
  deleteIncome(income: Income) {
    this.incomeData = this.incomeData.filter(i => i !== income);
    this.incomeSubject.next([...this.incomeData]);
  }

  // ✅ Delete Expense
  deleteExpense(expense: Expense) {
    this.expenseData = this.expenseData.filter(e => e !== expense);
    this.expenseSubject.next([...this.expenseData]);
  }

  // ✅ Get total income, expenses, and net balance (used in dashboard)
  getTotalIncome(): number {
    return this.incomeData.reduce((sum, i) => sum + i.amount, 0);
  }

  getTotalExpenses(): number {
    return this.expenseData.reduce((sum, e) => sum + e.amount, 0);
  }

  getNetBalance(): number {
    return this.getTotalIncome() - this.getTotalExpenses();
  }

}