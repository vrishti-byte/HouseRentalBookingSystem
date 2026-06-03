import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../Services/data-service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  // Tenant Name
  tenantName: string = '';

  // Summary
  totalIncome: number = 0;
  totalExpenses: number = 0;
  netBalance: number = 0;

  // Data arrays
  incomeList: any[] = [];
  expenseList: any[] = [];

  // New entries
  newIncome: any = { date: '', source: '', ownername: '', amount: 0 };
  newExpense: any = { date: '', category: '', description: '', amount: 0 };
  newCategory: string = '';
  budgetAmount: number = 0;

  constructor(private router: Router, private dataService: DataService) {}

  ngOnInit(): void {
    // Fetch tenant name
    this.tenantName = this.dataService.getTenantName();

    // Subscribe to income and expense lists
    this.dataService.incomeList$.subscribe(data => {
      this.incomeList = data;
      this.calculateSummary();
    });

    this.dataService.expenseList$.subscribe(data => {
      this.expenseList = data;
      this.calculateSummary();
    });

    // Initialize default data if empty
    if (this.dataService.isEmpty()) {
      this.dataService.initializeData();
    }
  }

  // Calculate summary totals
  calculateSummary(): void {
    this.totalIncome = this.incomeList.reduce((sum, i) => sum + Number(i.amount), 0);
    this.totalExpenses = this.expenseList.reduce((sum, e) => sum + Number(e.amount), 0);
    this.netBalance = this.totalIncome - this.totalExpenses;
  }

  // Add new income
  addIncome(): void {
    if (this.newIncome.date && this.newIncome.source && this.newIncome.ownername && this.newIncome.amount > 0) {
      const updated = [...this.incomeList, { ...this.newIncome }];
      this.dataService.updateIncomeList(updated);
      this.newIncome = { date: '', source: '', ownername: '', amount: 0 };
    }
  }

  // Add new expense
  addExpense(): void {
    if (this.newExpense.date && this.newExpense.category && this.newExpense.description && this.newExpense.amount > 0) {
      const updated = [...this.expenseList, { ...this.newExpense }];
      this.dataService.updateExpenseList(updated);
      this.newExpense = { date: '', category: '', description: '', amount: 0 };
    }
  }

  // Add new category
  addCategory(): void {
    if (this.newCategory.trim()) {
      alert(`Category "${this.newCategory}" added successfully!`);
      this.newCategory = '';
    }
  }

  // Save budget
  saveBudget(): void {
    if (this.budgetAmount > 0) {
      alert(`Budget of ₹${this.budgetAmount} saved!`);
    }
  }

  // Scroll to expense form
  openAddExpenseForm(): void {
    document.querySelector('form:nth-of-type(2)')?.scrollIntoView({ behavior: 'smooth' });
  }

  // Placeholder features
  viewReports(): void {
    alert('Reports feature coming soon!');
  }

  exportPDF(): void {
    alert('Export to PDF coming soon!');
  }

  exportExcel(): void {
    alert('Export to Excel coming soon!');
  }

  // Navigate to Income & Expense page
  goToIncomeExpense(): void {
    this.router.navigate(['/income-expense']);
  }
}
