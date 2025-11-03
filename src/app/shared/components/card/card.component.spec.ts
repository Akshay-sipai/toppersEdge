import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardComponent } from './card.component';
import { Employee } from '../../../core/models/employee.model';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;
  let mockEmployee: Employee;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;

    mockEmployee = {
      id: 1,
      name: 'John Doe',
      department: 'Engineering',
      position: 'Developer',
      email: 'john@test.com',
      hireDate: new Date('2020-01-01'),
      performanceScore: 85
    };

    component.employee = mockEmployee;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display employee information', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('.employee-name')?.textContent).toContain('John Doe');
    expect(compiled.querySelector('.employee-position')?.textContent).toContain('Developer');
  });

  describe('getPerformanceLevel', () => {
    it('should return Excellent for score >= 90', () => {
      expect(component.getPerformanceLevel(95)).toBe('Excellent');
    });

    it('should return Good for score >= 80', () => {
      expect(component.getPerformanceLevel(85)).toBe('Good');
    });

    it('should return Average for score >= 70', () => {
      expect(component.getPerformanceLevel(75)).toBe('Average');
    });

    it('should return Needs Improvement for score < 70', () => {
      expect(component.getPerformanceLevel(65)).toBe('Needs Improvement');
    });
  });

  describe('getPerformanceClass', () => {
    it('should return excellent class for score >= 90', () => {
      expect(component.getPerformanceClass(95)).toBe('excellent');
    });

    it('should return good class for score >= 80', () => {
      expect(component.getPerformanceClass(85)).toBe('good');
    });

    it('should return average class for score >= 70', () => {
      expect(component.getPerformanceClass(75)).toBe('average');
    });

    it('should return poor class for score < 70', () => {
      expect(component.getPerformanceClass(65)).toBe('poor');
    });
  });
});
