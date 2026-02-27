import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Unit {
  _id: string;
  name: string;
  description: string;
  user_id: string;
  system_count: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUnitDto {
  name: string;
  description: string;
  user_id: string;
}

export interface UpdateUnitDto {
  name?: string;
  description?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  count?: number;
}

@Injectable({
  providedIn: 'root'
})
export class UnitService {
  private apiUrl = 'http://localhost:5000/api/unit';

  constructor(private http: HttpClient) { }

  // Create a new unit
  createUnit(unitData: CreateUnitDto): Observable<ApiResponse<Unit>> {
    return this.http.post<ApiResponse<Unit>>(`${this.apiUrl}/create`, unitData);
  }

  // Get all units by user ID
  getUnitsByUserId(userId: string): Observable<ApiResponse<Unit[]>> {
    return this.http.get<ApiResponse<Unit[]>>(`${this.apiUrl}/user/${userId}`);
  }

  // Get a single unit by ID
  getUnitById(unitId: string): Observable<ApiResponse<Unit>> {
    return this.http.get<ApiResponse<Unit>>(`${this.apiUrl}/${unitId}`);
  }

  // Update a unit
  updateUnit(unitId: string, unitData: UpdateUnitDto): Observable<ApiResponse<Unit>> {
    return this.http.put<ApiResponse<Unit>>(`${this.apiUrl}/${unitId}`, unitData);
  }

  // Delete a unit
  deleteUnit(unitId: string): Observable<ApiResponse<null>> {
    return this.http.delete<ApiResponse<null>>(`${this.apiUrl}/${unitId}`);
  }
}