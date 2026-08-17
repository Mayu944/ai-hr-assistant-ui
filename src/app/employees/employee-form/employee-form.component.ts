import { Component } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormControl, Validators as validators } from '@angular/forms';
import { EmployeeService } from '../service/employee.service';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent {

  employeeForm = new FormGroup({
      id: new FormControl(0),
    firstName: new FormControl('', [validators.required]),
    lastName: new FormControl('', [validators.required]),
    salary: new FormControl<number | null>(null, [
      validators.required, 
      validators.min(1)]),
      department: new FormControl('', [validators.required])
  });

  constructor(private employeeService: EmployeeService) {}

  saveEmployee(): void {

    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const employee = {
      id:this.employeeForm.value.id ?? 0,
      firstName: this.employeeForm.value.firstName ?? '',
      lastName: this.employeeForm.value.lastName ?? '',
      salary: this.employeeForm.value.salary ?? 0,
      department: this.employeeForm.value.department ?? ''
    };

    this.employeeService.createEmployee(employee)
      .subscribe({
        next: (response: Employee) => {
          console.log('Employee created:', response);

          this.employeeForm.reset();
        },

        error: (error: any) => {
          console.error('Error creating employee:', error);
        }
      });
  }


}
