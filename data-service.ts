import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DataService {
  // ✅ Tenant Name reactive
  private tenantNameSource = new BehaviorSubject<string>('Vrishti Shah');
  tenantName$ = this.tenantNameSource.asObservable();

  // ✅ Income & Expense lists
  private incomeListSource = new BehaviorSubject<any[]>([
    { date: '2025-09-01', source: 'House Rent Refund', ownername: 'Mr. Mehta', amount: 15000 },
    { date: '2025-09-05', source: 'Security Deposit Return', ownername: 'Mrs. Sharma', amount: 8000 }
  ]);
  private expenseListSource = new BehaviorSubject<any[]>([
    { date: '2025-09-02', category: 'Utilities', description: 'Electricity Bill', amount: 2000 },
    { date: '2025-09-03', category: 'Maintenance', description: 'Plumbing', amount: 1500 }
  ]);

  // ✅ Observables
  incomeList$ = this.incomeListSource.asObservable();
  expenseList$ = this.expenseListSource.asObservable();

  // ✅ Tenant Name methods
  getTenantName(): string {
    return this.tenantNameSource.getValue();
  }

  updateTenantName(name: string) {
    this.tenantNameSource.next(name);
  }

  // ✅ Add single income or expense item
  addIncome(income: any) {
    const current = this.incomeListSource.getValue();
    this.incomeListSource.next([...current, income]);
  }

  addExpense(expense: any) {
    const current = this.expenseListSource.getValue();
    this.expenseListSource.next([...current, expense]);
  }

  // ✅ Replace entire lists (optional)
  updateIncomeList(income: any[]) {
    this.incomeListSource.next(income);
  }

  updateExpenseList(expenses: any[]) {
    this.expenseListSource.next(expenses);
  }

  // ✅ Utility
  isEmpty(): boolean {
    return this.incomeListSource.getValue().length === 0 &&
           this.expenseListSource.getValue().length === 0;
  }

  initializeData() {
    // Push current values (keeps default entries)
    this.updateIncomeList(this.incomeListSource.getValue());
    this.updateExpenseList(this.expenseListSource.getValue());
  }
}
