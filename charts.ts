import { Component, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-charts',
  templateUrl: './charts.html',
  styleUrls: ['./charts.css']
})
export class ChartsComponent implements AfterViewInit {

  constructor(private router: Router) {}

  ngAfterViewInit(): void {
    this.renderExpenseChart();
    this.renderIncomeTrendChart();
  }

  renderExpenseChart() {
    new Chart("expenseChart", {
      type: 'pie',
      data: {
        labels: ['Rent', 'Utilities', 'Maintenance', 'Staff', 'Grocery','Others'],
        datasets: [{
          data: [25000, 2000, 1500, 15000, 15000,9000],
          backgroundColor: ['#42a5f5', '#66bb6a', '#ffa726', '#ef5350', '#7810e6ff','#ab47bc']
        }]
      }
    });
  }

  renderIncomeTrendChart() {
    new Chart("incomeTrendChart", {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [{
          label: 'Rent paided',
          data: [60000, 65000, 70000, 75000, 80000],
          borderColor: '#42a5f5',
          fill: false,
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: true }
        }
      }
    });
  }

  goToSettings() {
    this.router.navigate(['/settings']);
  }

  goToNotifications() {
    this.router.navigate(['/notifications']);
  }
}
