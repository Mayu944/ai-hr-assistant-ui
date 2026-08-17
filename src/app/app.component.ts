import { Component } from '@angular/core';
//import { EmployeesComponent } from './employees/employees.component';
import { EmployeeListComponent } from "./employees/employee-list/employee-list.component";
import { EmployeeFormComponent } from './employees/employee-form/employee-form.component';

@Component({
  selector: 'app-root',
  imports: [ EmployeeListComponent, EmployeeFormComponent],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
}