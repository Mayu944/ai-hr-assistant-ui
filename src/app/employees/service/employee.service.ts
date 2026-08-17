import { Injectable } from '@angular/core';
import { Employee } from '../../models/employee';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { HttpParams } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private  apiUrl = 'https://localhost:7138/api/Employee';

  constructor(private http: HttpClient) { }

  /**
   * Get employees with optional pagination and search.
   * Expects backend response { items: Employee[], total: number }
   */
  getEmployees(page?: number, pageSize?: number, search?: string): Observable<{ items: Employee[]; total: number }> {
    let params = new HttpParams();
    if (page != null) {
      params = params.set('page', String(page));
    }
    if (pageSize != null) {
      params = params.set('pageSize', String(pageSize));
    }
    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<{ items: Employee[]; total: number }>(this.apiUrl, { params });
  }

     createEmployee(employee: Employee): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, employee);
  }
  
  updateEmployee(id: number, changes: Partial<Employee>): Observable<Employee> {
    return this.http.patch<Employee>(`${this.apiUrl}/${id}`, changes);
  }
  
  deleteEmployee(id: number): Observable<void> {
    debugger;
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
} 

