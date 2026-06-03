import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService, Income, Expense } from '../../Services/incomeand-expense-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-income-expense-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './income-expense-table.html',
  styleUrls: ['./income-expense-table.css']
})
export class IncomeExpenseTableComponent implements OnInit {

  incomes: Income[] = [];
  expenses: Expense[] = [];

  newIncome: Income = { date: '', source: '', owner_name: '', amount: 0 };
  newExpense: Expense = { date: '', category: '', description: '', amount: 0 };

  constructor(private router: Router,private expenseService: ExpenseService) {}

  ngOnInit() {
    this.expenseService.income$.subscribe(data => this.incomes = data);
    this.expenseService.expense$.subscribe(data => this.expenses = data);
  }

  // ✅ Add new entries
  addIncome() {
    this.expenseService.addIncome(this.newIncome);
    this.newIncome = { date: '', source: '', owner_name: '', amount: 0 };
  }

  addExpense() {
    this.expenseService.addExpense(this.newExpense);
    this.newExpense = { date: '', category: '', description: '', amount: 0 };
  }

  // ✅ Delete existing
  deleteIncome(income: Income) {
    this.expenseService.deleteIncome(income);
  }

  deleteExpense(expense: Expense) {
    this.expenseService.deleteExpense(expense);
  }

  // ✅ Edit existing
  editIncome(income: Income) {
    this.newIncome = { ...income }; // prefill the form
    this.deleteIncome(income);      // remove old entry to replace with updated one
  }

  editExpense(expense: Expense) {
    this.newExpense = { ...expense };
    this.deleteExpense(expense);
  }
   // ✅ Add these navigation functions inside the class
  goToDashboard() {
    this.router.navigate(['/expense']); // update route if needed
  }

  goToReports() {
    this.router.navigate(['/reports']);   // update route if needed
  }
}
