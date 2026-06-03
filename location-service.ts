import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface Location {
  location_id: number;
  state: string;
  city: string;
  area: string;
}

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private baseUrl = 'http://localhost:5000/location'; // your backend base URL
  private locationsCache: Location[] | null = null;

  constructor(private http: HttpClient) {}

  // ------------------ GET ALL LOCATIONS ------------------
  getLocations(): Observable<Location[]> {
    if (this.locationsCache) return of(this.locationsCache);

    return this.http.get<Location[]>(`${this.baseUrl}/location`).pipe(
      map(locations => {
        this.locationsCache = locations;
        return locations;
      }),
      catchError(error => {
        console.error('Error fetching locations:', error);
        return throwError(() => new Error('Failed to fetch location'));
      })
    );
  }

  // ------------------ GET FILTERED DATA ------------------
  getStates(): Observable<string[]> {
    return this.getLocations().pipe(
      map(locations => Array.from(new Set(locations.map(loc => loc.state))))
    );
  }

  getCitiesByState(state: string): Observable<string[]> {
    return this.getLocations().pipe(
      map(locations => locations.filter(loc => loc.state === state)),
      map(filtered => Array.from(new Set(filtered.map(loc => loc.city))))
    );
  }

  getAreasByCity(city: string): Observable<string[]> {
    return this.getLocations().pipe(
      map(locations => locations.filter(loc => loc.city === city)),
      map(filtered => Array.from(new Set(filtered.map(loc => loc.area))))
    );
  }

  // ------------------ CREATE LOCATION ------------------
  createLocation(location: { state: string, city: string, area: string }): Observable<Location> {
    return this.http.post<Location>(`${this.baseUrl}/location`, location).pipe(
      map(loc => {
        if (this.locationsCache) this.locationsCache.push(loc);
        return loc;
      }),
      catchError(error => {
        console.error('Error creating location:', error);
        return throwError(() => new Error('Failed to create location'));
      })
    );
  }

  // ------------------ UPDATE LOCATION ------------------
  updateLocation(id: number, location: { state: string, city: string, area: string }): Observable<Location> {
    return this.http.put<Location>(`${this.baseUrl}/location/${id}`, location).pipe(
      map(updatedLoc => {
        if (this.locationsCache) {
          const index = this.locationsCache.findIndex(loc => loc.location_id === id);
          if (index !== -1) this.locationsCache[index] = updatedLoc;
        }
        return updatedLoc;
      }),
      catchError(error => {
        console.error('Error updating location:', error);
        return throwError(() => new Error('Failed to update location'));
      })
    );
  }

  // ------------------ DELETE LOCATION ------------------
  deleteLocation(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/location/${id}`).pipe(
      map(res => {
        if (this.locationsCache) {
          this.locationsCache = this.locationsCache.filter(loc => loc.location_id !== id);
        }
        return res;
      }),
      catchError(error => {
        console.error('Error deleting location:', error);
        return throwError(() => new Error('Failed to delete location'));
      })
    );
  }
}
