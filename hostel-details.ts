import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Hostel, HostelService } from '../../Services/hostel';

@Component({
  selector: 'app-hostel-details',
  standalone: true, // required for imports in component
  imports: [FormsModule, CommonModule],
  templateUrl: './hostel-details.html',
  styleUrls: ['./hostel-details.css']
})
export class HostelDetailsComponent implements OnInit {
  hostel!: Hostel; // will be initialized after API call
  currentImageIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private hostelService: HostelService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : null;

    if (id !== null) {
      this.hostelService.getHostelById(id).subscribe({
        next: (data: Hostel) => {
          this.hostel = data;
          this.currentImageIndex = 0;
        },
        error: (err: any) => {
          console.error('Error fetching hostel details:', err);
        }
      });
    }
  }

  // Image carousel functions
  nextImage(): void {
    if (this.hostel?.images?.length) {
      this.currentImageIndex =
        (this.currentImageIndex + 1) % this.hostel.images.length;
    }
  }

  prevImage(): void {
    if (this.hostel?.images?.length) {
      this.currentImageIndex =
        (this.currentImageIndex - 1 + this.hostel.images.length) %
        this.hostel.images.length;
    }
  }

  // Booking function
bookHostel(hostel: Hostel): void {
  this.router.navigate(['/hostel-payment', hostel.details_id]);
}

}
