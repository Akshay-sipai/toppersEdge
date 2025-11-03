export interface Employee {
  id: number;
  name: string;
  department: string;
  position: string;
  email: string;
  hireDate: Date;
  performanceScore: number;
  avatar?: string;
}

export interface PerformanceMetric {
  employeeId: number;
  month: string;
  productivity: number;
  quality: number;
  collaboration: number;
  innovation: number;
  overallScore: number;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  borderWidth?: number;
}

export interface DepartmentStats {
  department: string;
  employeeCount: number;
  averagePerformance: number;
  topPerformer: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: Date;
}
