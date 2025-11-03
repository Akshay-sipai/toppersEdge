import { Injectable, signal } from '@angular/core';
import { Observable, of, throwError, BehaviorSubject, delay } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { Employee, PerformanceMetric, ApiResponse } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private employees = signal<Employee[]>([]);
  private employeesSubject = new BehaviorSubject<Employee[]>([]);
  public employees$ = this.employeesSubject.asObservable();

  private mockEmployees: Employee[] = [
    {
      id: 1,
      name: 'Akshay',
      department: 'Engineering',
      position: 'Senior Developer',
      email: 'akshay.s@gmail.com',
      hireDate: new Date('2020-01-15'),
      performanceScore: 92
    },
    {
      id: 2,
      name: 'Abhay',
      department: 'Engineering',
      position: 'Team Lead',
      email: 'abhay.j@gmail.com',
      hireDate: new Date('2019-03-20'),
      performanceScore: 95
    },
    {
      id: 3,
      name: 'Ram',
      department: 'Sales',
      position: 'Sales Manager',
      email: 'ram@gmail.com',
      hireDate: new Date('2021-06-10'),
      performanceScore: 88
    },
    {
      id: 4,
      name: 'Asha',
      department: 'Marketing',
      position: 'Marketing Specialist',
      email: 'asha@gmail.com',
      hireDate: new Date('2020-09-05'),
      performanceScore: 90
    },
    {
      id: 5,
      name: 'Dhyey',
      department: 'Engineering',
      position: 'Junior Developer',
      email: 'Dhyey@gmail.com',
      hireDate: new Date('2022-02-14'),
      performanceScore: 85
    },
    {
      id: 6,
      name: 'Ananth',
      department: 'HR',
      position: 'HR Manager',
      email: 'ananth@gmail.com',
      hireDate: new Date('2018-11-30'),
      performanceScore: 93
    }
  ];

  private mockMetrics: PerformanceMetric[] = [
    {
      employeeId: 1,
      month: 'Jan',
      productivity: 90,
      quality: 92,
      collaboration: 88,
      innovation: 95,
      overallScore: 91
    },
    {
      employeeId: 1,
      month: 'Feb',
      productivity: 92,
      quality: 93,
      collaboration: 90,
      innovation: 94,
      overallScore: 92
    },
    {
      employeeId: 1,
      month: 'Mar',
      productivity: 91,
      quality: 94,
      collaboration: 89,
      innovation: 96,
      overallScore: 92
    }
  ];

  constructor() {
    this.employees.set(this.mockEmployees);
    this.employeesSubject.next(this.mockEmployees);
  }

  getEmployees(): Observable<ApiResponse<Employee[]>> {
    return of({
      data: this.mockEmployees,
      success: true,
      message: 'Employees fetched successfully',
      timestamp: new Date()
    }).pipe(
      delay(500),
      catchError(this.handleError<ApiResponse<Employee[]>>('getEmployees'))
    );
  }

  getEmployeeById(id: number): Observable<ApiResponse<Employee>> {
    const employee = this.mockEmployees.find(emp => emp.id === id);

    if (!employee) {
      return throwError(() => new Error('Employee not found'));
    }

    return of({
      data: employee,
      success: true,
      message: 'Employee fetched successfully',
      timestamp: new Date()
    }).pipe(
      delay(300),
      catchError(this.handleError<ApiResponse<Employee>>('getEmployeeById'))
    );
  }

  getPerformanceMetrics(employeeId: number): Observable<ApiResponse<PerformanceMetric[]>> {
    const metrics = this.mockMetrics.filter(m => m.employeeId === employeeId);

    return of({
      data: metrics,
      success: true,
      message: 'Performance metrics fetched successfully',
      timestamp: new Date()
    }).pipe(
      delay(400),
      catchError(this.handleError<ApiResponse<PerformanceMetric[]>>('getPerformanceMetrics'))
    );
  }

  addEmployee(employee: Omit<Employee, 'id'>): Observable<ApiResponse<Employee>> {
    const newEmployee: Employee = {
      ...employee,
      id: this.mockEmployees.length + 1
    };

    this.mockEmployees.push(newEmployee);
    this.employees.set([...this.mockEmployees]);
    this.employeesSubject.next([...this.mockEmployees]);

    return of({
      data: newEmployee,
      success: true,
      message: 'Employee added successfully',
      timestamp: new Date()
    }).pipe(
      delay(300),
      catchError(this.handleError<ApiResponse<Employee>>('addEmployee'))
    );
  }

  updateEmployee(id: number, employee: Partial<Employee>): Observable<ApiResponse<Employee>> {
    const index = this.mockEmployees.findIndex(emp => emp.id === id);

    if (index === -1) {
      return throwError(() => new Error('Employee not found'));
    }

    this.mockEmployees[index] = { ...this.mockEmployees[index], ...employee };
    this.employees.set([...this.mockEmployees]);
    this.employeesSubject.next([...this.mockEmployees]);

    return of({
      data: this.mockEmployees[index],
      success: true,
      message: 'Employee updated successfully',
      timestamp: new Date()
    }).pipe(
      delay(300),
      catchError(this.handleError<ApiResponse<Employee>>('updateEmployee'))
    );
  }

  deleteEmployee(id: number): Observable<ApiResponse<null>> {
    const index = this.mockEmployees.findIndex(emp => emp.id === id);

    if (index === -1) {
      return throwError(() => new Error('Employee not found'));
    }

    this.mockEmployees.splice(index, 1);
    this.employees.set([...this.mockEmployees]);
    this.employeesSubject.next([...this.mockEmployees]);

    return of({
      data: null,
      success: true,
      message: 'Employee deleted successfully',
      timestamp: new Date()
    }).pipe(
      delay(300),
      catchError(this.handleError<ApiResponse<null>>('deleteEmployee'))
    );
  }

  getEmployeesSignal() {
    return this.employees.asReadonly();
  }

  private handleError<T>(operation = 'operation') {
    return (error: any): Observable<T> => {
      console.error(`${operation} failed:`, error);
      return throwError(() => new Error(`Failed to ${operation}. Please try again later.`));
    };
  }
}
