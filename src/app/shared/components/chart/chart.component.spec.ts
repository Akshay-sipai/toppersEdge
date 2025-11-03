import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChartComponent } from './chart.component';
import { ChartData } from '../../../core/models/employee.model';

describe('ChartComponent', () => {
  let component: ChartComponent;
  let fixture: ComponentFixture<ChartComponent>;
  let mockChartData: ChartData;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChartComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ChartComponent);
    component = fixture.componentInstance;

    mockChartData = {
      labels: ['Jan', 'Feb', 'Mar'],
      datasets: [{
        label: 'Performance',
        data: [85, 90, 88],
        backgroundColor: 'rgba(37, 99, 235, 0.6)',
        borderColor: 'rgb(37, 99, 235)',
        borderWidth: 2
      }]
    };

    component.chartData = mockChartData;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default chart type as bar', () => {
    expect(component.chartType).toBe('bar');
  });

  it('should have default height as 300', () => {
    expect(component.height).toBe(300);
  });

  it('should accept custom height', () => {
    component.height = 400;
    expect(component.height).toBe(400);
  });

  it('should accept different chart types', () => {
    component.chartType = 'line';
    expect(component.chartType).toBe('line');
  });
});
