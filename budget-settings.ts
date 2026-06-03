import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-budget-settings',
  imports: [FormsModule,CommonModule],
  templateUrl: './budget-settings.html',
  styleUrl: './budget-settings.css'
})
export class BudgetSettingsComponent {
 budgetAmount: number = 0;
  savedBudget: number | null = null;
  newCategory: string = '';
  categories: string[] = ['Rent', 'Utilities', 'Maintenance'];

  constructor(private router: Router) {}

  saveBudget() {
    if (this.budgetAmount > 0) {
      this.savedBudget = this.budgetAmount;
      this.budgetAmount = 0;
    }
  }

  addCategory() {
    if (this.newCategory.trim()) {
      this.categories.push(this.newCategory.trim());
      this.newCategory = '';
    }
  }

  deleteCategory(index: number) {
    this.categories.splice(index, 1);
  }

  goToReports() {
    this.router.navigate(['/reports']);
  }

  goToCharts() {
    this.router.navigate(['/charts']);
  }

}
