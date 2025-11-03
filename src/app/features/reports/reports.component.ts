import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../core/services/employee.service';
import { CardComponent } from '../../shared/components/card/card.component';
import { Employee } from '../../core/models/employee.model';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent implements OnInit {
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  selectedDepartment: string = 'All';
  departments: string[] = ['All'];
  sortBy: 'name' | 'performance' | 'department' = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  private loadEmployees(): void {
    this.employeeService.getEmployees().subscribe({
      next: (response) => {
        this.employees = response.data;
        this.filteredEmployees = [...this.employees];
        this.extractDepartments();
      },
      error: (err) => {
        console.error('Error loading employees:', err);
      }
    });
  }

  private extractDepartments(): void {
    const uniqueDepartments = new Set(this.employees.map(emp => emp.department));
    this.departments = ['All', ...Array.from(uniqueDepartments)];
  }

  filterByDepartment(department: string): void {
    this.selectedDepartment = department;
    this.applyFilters();
  }

  sortEmployees(sortBy: 'name' | 'performance' | 'department'): void {
    if (this.sortBy === sortBy) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = sortBy;
      this.sortOrder = 'asc';
    }
    this.applyFilters();
  }

  private applyFilters(): void {
    this.filteredEmployees = this.selectedDepartment === 'All'
      ? [...this.employees]
      : this.employees.filter(emp => emp.department === this.selectedDepartment);

    this.filteredEmployees.sort((a, b) => {
      let comparison = 0;

      switch (this.sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'performance':
          comparison = a.performanceScore - b.performanceScore;
          break;
        case 'department':
          comparison = a.department.localeCompare(b.department);
          break;
      }

      return this.sortOrder === 'asc' ? comparison : -comparison;
    });
  }

  getAveragePerformance(): number {
    if (this.filteredEmployees.length === 0) return 0;
    const sum = this.filteredEmployees.reduce((acc, emp) => acc + emp.performanceScore, 0);
    return Math.round(sum / this.filteredEmployees.length);
  }
}
