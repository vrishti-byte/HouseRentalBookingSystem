import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface HostelLocation {
  hostel_location_id?: number;
  state: string;
  city: string;
  area: string;
}

@Injectable({
  providedIn: 'root'
})
export class HostelLocationService {
  private baseUrl = 'http://localhost:5000/hostel_location'; // backend route

  constructor(private http: HttpClient) {}

  // ✅ GET all hostel locations
  getAllLocations(): Observable<HostelLocation[]> {
    return this.http.get<HostelLocation[]>(this.baseUrl);
  }

  // ✅ GET all unique states
  getAllStates(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/states`);
  }

  // ✅ GET cities for a given state
  getCitiesByState(state: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/cities/${state}`);
  }

  // ✅ GET areas for a given city
  getAreasByCity(city: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/areas/${city}`);
  }

  // ✅ CREATE new hostel location
  addHostelLocation(data: HostelLocation): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }

  // ✅ UPDATE hostel location
  updateHostelLocation(id: number, data: HostelLocation): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, data);
  }

  // ✅ DELETE hostel location
  deleteHostelLocation(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}

