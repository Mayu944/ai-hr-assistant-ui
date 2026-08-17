import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../service/employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {

  employees: Employee[] = [];

  loading = false;
  errorMessage = '';

  // pagination / search
  page = 1;
  pageSize = 10;
  total = 0;
  search = '';

  constructor(private employeeservice: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(page?: number): void {

    this.loading = true;
    const p = page ?? this.page;

    this.employeeservice.getEmployees(p, this.pageSize, this.search).subscribe({
      next: (response: any) => {
        // Support two backend shapes:
        // 1) { items: Employee[], total: number }
        // 2) Employee[] (legacy or simple search)
        if (Array.isArray(response)) {
          this.employees = response;
          this.total = response.length;
        } else if (response && response.items) {
          this.employees = response.items;
          this.total = typeof response.total === 'number' ? response.total : (response.items?.length ?? 0);
        } else {
          this.employees = [];
          this.total = 0;
        }
        this.page = p;
        this.loading = false;
      },

      error: (error: any) => {
        console.error(error);
        this.errorMessage = 'Unable to load employees';
        this.loading = false;
      }
    });
  }

  onDelete(id: number): void {
    if (!confirm('Delete employee with id ' + id + '?')) {
      return;
    }

    this.loading = true;
    this.employeeservice.deleteEmployee(id).subscribe({
      next: () => {
        this.employees = this.employees.filter(e => e.id !== id);
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Delete failed', error);
        this.errorMessage = 'Unable to delete employee';
        this.loading = false;
      }
    });
  }

  trackById(index: number, item: Employee): number {
    return item.id;
  }
  
  get totalPages(): number {
    return Math.max(1, Math.ceil(this.total / this.pageSize));
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goTo(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.loadEmployees(page);
  }

  onPageSizeChange(): void {
    this.page = 1;
    this.loadEmployees();
  }

  onSearch(): void {
    this.page = 1;
    this.loadEmployees();
  }
}