import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { House, SearchService } from '../../Services/search-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-house-search-page',
  templateUrl: './house-search-page.html',
  imports: [FormsModule,CommonModule,RouterModule],
  styleUrls: ['./house-search-page.css']
})
export class HouseSearchPageComponent implements OnInit {

  state: string = '';
  city: string = '';
  area: string = '';
  search: string = '';

  
  // Other existing properties
  selectedLifestyle: string[] = [];       // <-- Add this

  selectedFacilities: string[] = [];      // for rental facilities
  selectedAmenities: string[] = [];       // for amenities
  selectedCapacity: string = ''; 
  selectedFilters: any = {};  // For multi-select filters
  houses: House[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private searchservice: SearchService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.state = params['state'] || '';
      this.city = params['city'] || '';
      this.area = params['area'] || '';
      this.search = params['search'] || '';

      this.fetchHouses();
    });
  }

  fetchHouses() {
    const filters = {
      state: this.state,
      city: this.city,
      area: this.area,
      search: this.search,
      capacity: this.selectedFilters.capacity,
      amenities: this.selectedFilters.amenities?.join(','), // comma-separated
      lifestyle: this.selectedFilters.lifestyle?.join(',')
    };

    this.searchservice.getHouses(filters).subscribe(
      (data: House[]) => {
        this.houses = data;
      },
      (err:any)=> {
        console.error('Error fetching houses', err);
      }
    );
  }

  goBack() {
    this.router.navigate(['/houses']);
  }

  goToDetails(house: House) {
    this.router.navigate(['/house-details', house.house_id], { 
      state: { filters: this.selectedFilters } 
    });
  }
}

