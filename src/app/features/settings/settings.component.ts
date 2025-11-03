import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormComponent } from '../../shared/components/form/form.component';
import { EmployeeService } from '../../core/services/employee.service';
import { Employee } from '../../core/models/employee.model';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormComponent],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(private employeeService: EmployeeService) {}

  onEmployeeSubmit(employee: Omit<Employee, 'id'>): void {
    this.errorMessage = null;
    this.successMessage = null;

    this.employeeService.addEmployee(employee).subscribe({
      next: (response) => {
        this.successMessage = response.message || 'Employee added successfully!';
        setTimeout(() => {
          this.successMessage = null;
        }, 5000);
      },
      error: (err) => {
        this.errorMessage = err.message || 'Failed to add employee. Please try again.';
        setTimeout(() => {
          this.errorMessage = null;
        }, 5000);
      }
    });
  }
}
