import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface System {
  _id: string;
  name: string;
  description: string;
  version: string;
  status: string;
  unit_id: string;
  user_id: string;
  flowcount: number;
  subsystemcount: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface CreateSystemRequest {
  name: string;
  description: string;
  unit_id: string;
  user_id: string;
}

export interface CreateSystemResponse {
  message: string;
  data: System;
}

export interface GetSystemsRequest {
  unit_id: string;
}

export interface GetSystemsResponse {
  message: string;
  data: System[];
}

export interface GetSystemByIdResponse {
  message: string;
  data: System;
}

export interface UpdateSystemRequest {
  name?: string;
  description?: string;
  status?: string;
}

export interface UpdateSystemResponse {
  message: string;
  data: System;
}

@Injectable({
  providedIn: 'root'
})
export class SystemService {
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) { }

  getSystemsByUnitId(unitId: string): Observable<GetSystemsResponse> {
    return this.http.post<GetSystemsResponse>(`${this.apiUrl}/system/list`, { unit_id: unitId });
  }

  createSystem(systemData: CreateSystemRequest): Observable<CreateSystemResponse> {
    return this.http.post<CreateSystemResponse>(`${this.apiUrl}/system/create`, systemData);
  }


  getSystemById(systemId: string): Observable<GetSystemByIdResponse> {
    return this.http.get<GetSystemByIdResponse>(`${this.apiUrl}/system/${systemId}`);
  }

 
  updateSystem(systemId: string, systemData: UpdateSystemRequest): Observable<UpdateSystemResponse> {
    return this.http.put<UpdateSystemResponse>(`${this.apiUrl}/system/${systemId}`, systemData);
  }
}