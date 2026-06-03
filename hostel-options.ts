import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OptionService ,Hostel } from '../../Services/option-service';

@Component({
  selector: 'app-hostel-options',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './hostel-options.html',
  styleUrls: ['./hostel-options.css']
})
export class HostelOptionsComponent implements OnInit {
  state: string = '';
  city: string = '';
  area: string = '';
  search: string = '';
  hostels: Hostel[] = [];
  allHostels: Hostel[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hostelService: OptionService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.state = params['state'] || '';
      this.city = params['city'] || '';
      this.area = params['area'] || '';
      this.search = params['search'] || '';
      this.loadHostels();
    });
  }

  loadHostels() {
    this.hostelService.getHostels().subscribe({
      next: (data) => {
        this.allHostels = data;
        this.filterHostels();
      },
      error: (err) => {
        console.error('Error loading hostels:', err);
      }
    });
  }

  filterHostels() {
    this.hostels = this.allHostels.filter(h => {
      return (!this.state || h.state.toLowerCase() === this.state.toLowerCase()) &&
             (!this.city || h.city.toLowerCase() === this.city.toLowerCase()) &&
             (!this.area || h.area.toLowerCase() === this.area.toLowerCase()) &&
             (!this.search || h.name.toLowerCase().includes(this.search.toLowerCase()));
    });
  }

  goBack() {
    this.router.navigate(['/hostels']);
  }

  goToDetails(hostel: Hostel) {
    this.router.navigate(['/hostel-details', hostel.hostel_id], { 
      state: { filters: { state: this.state, city: this.city, area: this.area } } 
    });
  }
}
