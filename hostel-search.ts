import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MapsComponent } from '../maps/maps';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HostelLocationService } from '../../Services/hostellocation-service';

@Component({
  selector: 'app-hostel-search',
  standalone: true,
  imports: [MapsComponent, FormsModule, CommonModule],
  templateUrl: './hostel-search.html',
  styleUrls: ['./hostel-search.css']
})
export class HostelSearchComponent implements OnInit {
  constructor(
    private router: Router,
    private hostelLocationService: HostelLocationService
  ) {}

  selectedState: string = '';
  selectedCity: string = '';
  selectedArea: string = '';
  searchQuery: string = '';

  availableStates: string[] = [];
  availableCities: string[] = [];
  availableAreas: string[] = [];

  ngOnInit() {
    this.fetchStates();
  }

  fetchStates() {
    this.hostelLocationService.getAllStates().subscribe({
      next: (data) => {
        this.availableStates = data;
      },
      error: (err) => {
        console.error('Error fetching states:', err);
      }
    });
  }

  onStateChange(event: any) {
    if (this.selectedState) {
      this.hostelLocationService.getCitiesByState(this.selectedState).subscribe({
        next: (data) => {
          this.availableCities = data;
          this.availableAreas = [];
          this.selectedCity = '';
          this.selectedArea = '';
        },
        error: (err) => console.error('Error fetching cities:', err)
      });
    }
  }

  onCityChange(event: any) {
    if (this.selectedCity) {
      this.hostelLocationService.getAreasByCity(this.selectedCity).subscribe({
        next: (data) => {
          this.availableAreas = data;
          this.selectedArea = '';
        },
        error: (err) => console.error('Error fetching areas:', err)
      });
    }
  }

  onAreaChange(event: any) {
    console.log('Selected hostel area:', this.selectedArea);
  }

  goToHostelSearch() {
    console.log('Selected:', this.selectedState, this.selectedCity, this.selectedArea, this.searchQuery);
    this.router.navigate(['/hostel-search'], {
      queryParams: {
        state: this.selectedState,
        city: this.selectedCity,
        area: this.selectedArea,
        search: this.searchQuery
      }
    });
  }

  quickSelect(city: string) {
    this.selectedCity = city;
    this.hostelLocationService.getAreasByCity(city).subscribe({
      next: (data) => {
        this.availableAreas = data;
        this.router.navigate(['/hostel-search'], { queryParams: { city } });
      },
      error: (err) => console.error('Error in quickSelect:', err)
    });
  }

  goToHostelOptions() {
    console.log('Selected:', this.selectedState, this.selectedCity, this.selectedArea, this.searchQuery);

    this.router.navigate(['/hostelOptions'], {
      queryParams: {
        state: this.selectedState,
        city: this.selectedCity,
        area: this.selectedArea,
        search: this.searchQuery
      }
    });
  }
}
