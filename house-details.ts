import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HouseService } from '../../Services/house';

@Component({
  selector: 'app-house-details',
  imports: [FormsModule, CommonModule],
  templateUrl: './house-details.html', // make sure this file exists
  styleUrls: ['./house-details.css']  // corrected
})
export class HouseDetailsComponent implements OnInit {
  house: any;
  currentImageIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private houseService: HouseService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.houseService.getHouseById(+id).subscribe((data: any) => {
        this.house = data;
        this.currentImageIndex = 0; // start with first image
      });
    }
  }

  nextImage() {
    if (this.house?.images?.length) {
      this.currentImageIndex =
        (this.currentImageIndex + 1) % this.house.images.length;
    }
  }

  prevImage() {
    if (this.house?.images?.length) {
      this.currentImageIndex =
        (this.currentImageIndex - 1 + this.house.images.length) %
        this.house.images.length;
    }
  }

  bookHouse(house: any) {
    this.router.navigate(['/payment',  house.details_id]);
  }
}
