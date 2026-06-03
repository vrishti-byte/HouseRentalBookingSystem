import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Hostel {
  details_id: number;
  user_id: number;
  hostel_id: number;
  name: string;
  state: string;
  city: string;
  area: string;
  images: string[];       // split from comma-separated string
  price: number;
  capacity: string;
  lifestyle: string[];    // split from comma-separated string
  amenities: string[];    // split from comma-separated string
  facilities: string[];   // split from comma-separated string
  description?: string;
  rating?: number;
}

@Injectable({
  providedIn: 'root'
})
export class HostelService {

  private baseUrl = 'http://localhost:5000/hostel-details';

  constructor(private http: HttpClient) {}

  // Get all hostels
  getAllHostels(): Observable<Hostel[]> {
    return this.http.get<any[]>(`${this.baseUrl}`).pipe(
      map(hostels =>
        hostels.map(hostel => ({
          ...hostel,
          images: hostel.images ? hostel.images.split(',') : [],
          lifestyle: hostel.lifestyle ? hostel.lifestyle.split(',') : [],
          amenities: hostel.amenities ? hostel.amenities.split(',') : [],
          facilities: hostel.facilities ? hostel.facilities.split(',') : [],
        }))
      )
    );
  }

  // Get hostel by ID
  getHostelById(id: number): Observable<Hostel> {
    return this.http.get<any>(`${this.baseUrl}/${id}`).pipe(
      map(hostel => ({
        ...hostel,
        images: hostel.images ? hostel.images.split(',') : [],
        lifestyle: hostel.lifestyle ? hostel.lifestyle.split(',') : [],
        amenities: hostel.amenities ? hostel.amenities.split(',') : [],
        facilities: hostel.facilities ? hostel.facilities.split(',') : [],
      }))
    );
  }

  // Create new hostel
  createHostel(hostel: any): Observable<any> {
    return this.http.post(`${this.baseUrl}`, hostel);
  }

  // Update hostel
  updateHostel(id: number, hostel: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, hostel);
  }

  // Delete hostel
  deleteHostel(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
