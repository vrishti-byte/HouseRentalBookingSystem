import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Hostel {
  hostel_id?: number;
  user_id?: number;
  hostel_location_id?: number;
  name: string;
  state: string;
  city: string;
  area: string;
  price: number;
  capacity?: string;
  lifestyle?: string;
  rental_facilities?: string;
  amenities?: string;
  images?: string;
  tags?: string;
  created_at?: string;
  updated_at?: string;
}

@Injectable({
  providedIn: 'root'
})
export class HostelOptionService {
  private baseUrl = 'http://localhost:3000/hostels'; // Adjust to your backend URL

  constructor(private http: HttpClient) {}

  getHostels(): Observable<Hostel[]> {
    return this.http.get<Hostel[]>(this.baseUrl);
  }

  getHostelById(id: number): Observable<Hostel> {
    return this.http.get<Hostel>(`${this.baseUrl}/${id}`);
  }

  createHostel(hostel: Hostel): Observable<any> {
    return this.http.post(this.baseUrl, hostel);
  }

  updateHostel(id: number, hostel: Hostel): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, hostel);
  }

  deleteHostel(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
