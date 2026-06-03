import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-report',
  imports: [FormsModule,CommonModule],
  templateUrl: './report.html',
  styleUrl: './report.css'
})
export class ReportComponent {
  constructor(private router: Router) {}   // inject router here
 selectedReport: string = '';
  reportData: any[] = [];
  tableHeaders: string[] = [];

  generateReport() {
    if (this.selectedReport === 'monthly') {
      this.tableHeaders = ['Month', 'Total Income', 'Total Expenses', 'Net'];
      this.reportData = [
        { Month: 'Jan', 'Total Income': 50000, 'Total Expenses': 30000, Net: 20000 },
        { Month: 'Feb', 'Total Income': 40000, 'Total Expenses': 25000, Net: 15000 }
      ];
    } else if (this.selectedReport === 'yearly') {
      this.tableHeaders = ['Year', 'Total Income', 'Total Expenses', 'Net'];
      this.reportData = [
        { Year: '2024', 'Total Income': 600000, 'Total Expenses': 450000, Net: 150000 }
      ];
    } else if (this.selectedReport === 'category') {
      this.tableHeaders = ['Category', 'Total Spent'];
      this.reportData = [
        { Category: 'Grocery', 'Total Spent': 15000 },
        { Category: 'Rent', 'Total Spent': 25000 },
        { Category: 'Utilities', 'Total Spent': 2000 },
        {Category:'Maintenance','Total Spent':1500},
         {Category:'Staff','Total Spent':15000}
      ];
    } else {
      this.tableHeaders = [];
      this.reportData = [];
    }
  }
  goToIncomeExpense() {
    this.router.navigate(['/income-expense']);
  }

  goToBudgetSettings() {
    this.router.navigate(['/settings']);
  }

}
