import { TestBed } from '@angular/core/testing';
import { EmployeeService } from './employee.service';
import { Employee, ApiResponse } from '../models/employee.model';

describe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmployeeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getEmployees', () => {
    it('should return an Observable of ApiResponse<Employee[]>', (done) => {
      service.getEmployees().subscribe({
        next: (response: ApiResponse<Employee[]>) => {
          expect(response.success).toBe(true);
          expect(response.data).toBeDefined();
          expect(Array.isArray(response.data)).toBe(true);
          expect(response.data.length).toBeGreaterThan(0);
          expect(response.message).toBe('Employees fetched successfully');
          done();
        },
        error: done.fail
      });
    });

    it('should return employees with correct properties', (done) => {
      service.getEmployees().subscribe({
        next: (response) => {
          const employee = response.data[0];
          expect(employee.id).toBeDefined();
          expect(employee.name).toBeDefined();
          expect(employee.department).toBeDefined();
          expect(employee.position).toBeDefined();
          expect(employee.email).toBeDefined();
          expect(employee.hireDate).toBeDefined();
          expect(employee.performanceScore).toBeDefined();
          done();
        },
        error: done.fail
      });
    });
  });

  describe('getEmployeeById', () => {
    it('should return employee when id exists', (done) => {
      service.getEmployeeById(1).subscribe({
        next: (response: ApiResponse<Employee>) => {
          expect(response.success).toBe(true);
          expect(response.data).toBeDefined();
          expect(response.data.id).toBe(1);
          expect(response.data.name).toBeDefined();
          done();
        },
        error: done.fail
      });
    });

    it('should throw error when employee not found', (done) => {
      service.getEmployeeById(999).subscribe({
        next: () => done.fail('should have thrown error'),
        error: (error) => {
          expect(error.message).toBe('Employee not found');
          done();
        }
      });
    });
  });

  describe('getPerformanceMetrics', () => {
    it('should return performance metrics for employee', (done) => {
      service.getPerformanceMetrics(1).subscribe({
        next: (response) => {
          expect(response.success).toBe(true);
          expect(response.data).toBeDefined();
          expect(Array.isArray(response.data)).toBe(true);
          done();
        },
        error: done.fail
      });
    });

    it('should return metrics with correct properties', (done) => {
      service.getPerformanceMetrics(1).subscribe({
        next: (response) => {
          if (response.data.length > 0) {
            const metric = response.data[0];
            expect(metric.employeeId).toBeDefined();
            expect(metric.month).toBeDefined();
            expect(metric.productivity).toBeDefined();
            expect(metric.quality).toBeDefined();
            expect(metric.collaboration).toBeDefined();
            expect(metric.innovation).toBeDefined();
            expect(metric.overallScore).toBeDefined();
          }
          done();
        },
        error: done.fail
      });
    });
  });

  describe('addEmployee', () => {
    it('should add new employee and return it', (done) => {
      const newEmployee: Omit<Employee, 'id'> = {
        name: 'Test User',
        department: 'Testing',
        position: 'Tester',
        email: 'test@company.com',
        hireDate: new Date(),
        performanceScore: 85
      };

      service.addEmployee(newEmployee).subscribe({
        next: (response) => {
          expect(response.success).toBe(true);
          expect(response.data).toBeDefined();
          expect(response.data.id).toBeDefined();
          expect(response.data.name).toBe(newEmployee.name);
          expect(response.message).toBe('Employee added successfully');
          done();
        },
        error: done.fail
      });
    });

    it('should update employees signal after adding', (done) => {
      const newEmployee: Omit<Employee, 'id'> = {
        name: 'Signal Test User',
        department: 'Testing',
        position: 'Tester',
        email: 'signaltest@company.com',
        hireDate: new Date(),
        performanceScore: 80
      };

      const initialCount = service.getEmployeesSignal()().length;

      service.addEmployee(newEmployee).subscribe({
        next: () => {
          const newCount = service.getEmployeesSignal()().length;
          expect(newCount).toBe(initialCount + 1);
          done();
        },
        error: done.fail
      });
    });
  });

  describe('updateEmployee', () => {
    it('should update existing employee', (done) => {
      const updates: Partial<Employee> = {
        performanceScore: 98,
        position: 'Lead Developer'
      };

      service.updateEmployee(1, updates).subscribe({
        next: (response) => {
          expect(response.success).toBe(true);
          expect(response.data.performanceScore).toBe(98);
          expect(response.data.position).toBe('Lead Developer');
          expect(response.message).toBe('Employee updated successfully');
          done();
        },
        error: done.fail
      });
    });

    it('should throw error when employee not found', (done) => {
      service.updateEmployee(999, { performanceScore: 90 }).subscribe({
        next: () => done.fail('should have thrown error'),
        error: (error) => {
          expect(error.message).toBe('Employee not found');
          done();
        }
      });
    });
  });

  describe('deleteEmployee', () => {
    it('should delete employee successfully', (done) => {
      service.deleteEmployee(1).subscribe({
        next: (response) => {
          expect(response.success).toBe(true);
          expect(response.message).toBe('Employee deleted successfully');
          done();
        },
        error: done.fail
      });
    });

    it('should throw error when employee not found', (done) => {
      service.deleteEmployee(999).subscribe({
        next: () => done.fail('should have thrown error'),
        error: (error) => {
          expect(error.message).toBe('Employee not found');
          done();
        }
      });
    });
  });

  describe('employees$ observable', () => {
    it('should emit employees array', (done) => {
      service.employees$.subscribe({
        next: (employees) => {
          expect(Array.isArray(employees)).toBe(true);
          expect(employees.length).toBeGreaterThan(0);
          done();
        },
        error: done.fail
      });
    });
  });

  describe('getEmployeesSignal', () => {
    it('should return readonly signal', () => {
      const signal = service.getEmployeesSignal();
      expect(signal).toBeDefined();
      expect(Array.isArray(signal())).toBe(true);
    });

    it('should reflect current employees', () => {
      const signal = service.getEmployeesSignal();
      const employees = signal();
      expect(employees.length).toBeGreaterThan(0);
    });
  });
});
