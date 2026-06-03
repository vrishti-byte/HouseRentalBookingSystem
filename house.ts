import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface House {
  details_id: number;
  user_id: number;
  house_id: number;
  name: string;
  state: string;
  city: string;
  area: string;
  images: string[];           // changed from 'image' string to array
  price: number;
  capacity: string;
  rental_facilities: string[]; // split by comma
  lifestyle: string[];        // split by comma
  amenities: string[];        // split by comma
}

@Injectable({
  providedIn: 'root'
})
export class HouseService {

  private baseUrl = 'http://localhost:5000/houses/house-details';

  constructor(private http: HttpClient) {}

  // Get all houses
  getAllHouses(): Observable<House[]> {
    return this.http.get<any[]>(`${this.baseUrl}`).pipe(
      map(houses =>
        houses.map(house => ({
          ...house,
          images: house.image ? house.image.split(',') : [],
          rental_facilities: house.rental_facilities ? house.rental_facilities.split(',') : [],
          lifestyle: house.lifestyle ? house.lifestyle.split(',') : [],
          amenities: house.amenities ? house.amenities.split(',') : [],
        }))
      )
    );
  }

  // Get house by ID
  getHouseById(id: number): Observable<House> {
    return this.http.get<any>(`${this.baseUrl}/${id}`).pipe(
      map(house => ({
        ...house,
        images: house.image ? house.image.split(',') : [],
        rental_facilities: house.rental_facilities ? house.rental_facilities.split(',') : [],
        lifestyle: house.lifestyle ? house.lifestyle.split(',') : [],
        amenities: house.amenities ? house.amenities.split(',') : [],
      }))
    );
  }

  // Create new house
  createHouse(house: any): Observable<any> {
    return this.http.post(`${this.baseUrl}`, house);
  }

  // Update house
  updateHouse(id: number, house: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, house);
  }

  // Delete house
  deleteHouse(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
