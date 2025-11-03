import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../core/services/employee.service';
import { CardComponent } from '../../shared/components/card/card.component';
import { ChartComponent } from '../../shared/components/chart/chart.component';
import { Employee, ChartData } from '../../core/models/employee.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CardComponent, ChartComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  employees = signal<Employee[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  departmentChartData: ChartData = {
    labels: [],
    datasets: []
  };

  performanceChartData: ChartData = {
    labels: [],
    datasets: []
  };

  stats = signal({
    totalEmployees: 0,
    averagePerformance: 0,
    topPerformer: '',
    departments: 0
  });

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
    this.subscribeToEmployeeUpdates();
  }

  private loadEmployees(): void {
    this.loading.set(true);
    this.error.set(null);

    this.employeeService.getEmployees().subscribe({
      next: (response) => {
        this.employees.set(response.data);
        this.calculateStats(response.data);
        this.prepareChartData(response.data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load employees. Please try again.');
        this.loading.set(false);
        console.error('Error loading employees:', err);
      }
    });
  }

  private subscribeToEmployeeUpdates(): void {
    this.employeeService.employees$.subscribe({
      next: (employees) => {
        this.employees.set(employees);
        this.calculateStats(employees);
        this.prepareChartData(employees);
      }
    });
  }

  private calculateStats(employees: Employee[]): void {
    const totalEmployees = employees.length;
    const averagePerformance = employees.reduce((sum, emp) => sum + emp.performanceScore, 0) / totalEmployees;
    const topPerformer = employees.reduce((top, emp) => 
      emp.performanceScore > top.performanceScore ? emp : top, employees[0]
    );
    const departments = new Set(employees.map(emp => emp.department)).size;

    this.stats.set({
      totalEmployees,
      averagePerformance: Math.round(averagePerformance),
      topPerformer: topPerformer?.name || 'N/A',
      departments
    });
  }

  private prepareChartData(employees: Employee[]): void {
    const departmentCounts = employees.reduce((acc, emp) => {
      acc[emp.department] = (acc[emp.department] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    this.departmentChartData = {
      labels: Object.keys(departmentCounts),
      datasets: [{
        label: 'Employees per Department',
        data: Object.values(departmentCounts),
        backgroundColor: [
          'rgba(37, 99, 235, 0.8)',
          'rgba(124, 58, 237, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(59, 130, 246, 0.8)'
        ],
        borderColor: [
          'rgb(37, 99, 235)',
          'rgb(124, 58, 237)',
          'rgb(16, 185, 129)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)',
          'rgb(59, 130, 246)'
        ],
        borderWidth: 2
      }]
    };

    this.performanceChartData = {
      labels: employees.map(emp => emp.name),
      datasets: [{
        label: 'Performance Score',
        data: employees.map(emp => emp.performanceScore),
        backgroundColor: 'rgba(37, 99, 235, 0.6)',
        borderColor: 'rgb(37, 99, 235)',
        borderWidth: 2
      }]
    };
  }

  getTopPerformers(): Employee[] {
    return [...this.employees()]
      .sort((a, b) => b.performanceScore - a.performanceScore)
      .slice(0, 3);
  }
}
