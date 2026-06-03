// house.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface House {
  house_id: number; // matches backend
  id: number;
  name: string;
  state: string;
  city: string;
  area: string;
  price: string;
  tags: string[];
  image: string;
  rental_facilities?: string[];
  lifestyle?: string[];
  amenities?: string[];
  capacity?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SearchService {

  private baseUrl = 'http://localhost:5000/search'; // your Node.js backend

  constructor(private http: HttpClient) {}

  // Get all houses or filtered houses
  getHouses(filters?: any): Observable<House[]> {
    let params = new HttpParams();
    
    if (filters) {
      Object.keys(filters).forEach(key => {
        if (filters[key]) {
          params = params.set(key, filters[key]);
        }
      });
    }

    return this.http.get<House[]>(`${this.baseUrl}/houses`, { params });
  }

  // Get single house by ID
  getHouseById(id: number): Observable<House> {
    return this.http.get<House>(`${this.baseUrl}/houses/${id}`);
  }
}
