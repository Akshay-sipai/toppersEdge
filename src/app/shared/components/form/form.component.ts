import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Employee } from '../../../core/models/employee.model';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent {
  @Output() formSubmit = new EventEmitter<Omit<Employee, 'id'>>();

  employeeForm: FormGroup;
  isSubmitting = signal(false);
  submitError = signal<string | null>(null);
  submitSuccess = signal(false);

  departments = ['Engineering', 'Sales', 'Marketing', 'HR', 'Finance', 'Operations'];

  constructor(private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      department: ['', Validators.required],
      position: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      hireDate: ['', Validators.required],
      performanceScore: [0, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  get name() {
    return this.employeeForm.get('name');
  }

  get department() {
    return this.employeeForm.get('department');
  }

  get position() {
    return this.employeeForm.get('position');
  }

  get email() {
    return this.employeeForm.get('email');
  }

  get hireDate() {
    return this.employeeForm.get('hireDate');
  }

  get performanceScore() {
    return this.employeeForm.get('performanceScore');
  }

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.markFormGroupTouched(this.employeeForm);
      this.submitError.set('Please fix the errors in the form');
      return;
    }

    this.isSubmitting.set(true);
    this.submitError.set(null);
    this.submitSuccess.set(false);

    const formValue = this.employeeForm.value;
    const employee: Omit<Employee, 'id'> = {
      ...formValue,
      hireDate: new Date(formValue.hireDate)
    };

    setTimeout(() => {
      this.formSubmit.emit(employee);
      this.isSubmitting.set(false);
      this.submitSuccess.set(true);
      this.employeeForm.reset();

      setTimeout(() => {
        this.submitSuccess.set(false);
      }, 3000);
    }, 500);
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(controlName: string): string {
    const control = this.employeeForm.get(controlName);

    if (!control || !control.touched || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return `${this.getFieldLabel(controlName)} is required`;
    }

    if (control.errors['minlength']) {
      return `${this.getFieldLabel(controlName)} must be at least ${control.errors['minlength'].requiredLength} characters`;
    }

    if (control.errors['maxlength']) {
      return `${this.getFieldLabel(controlName)} must not exceed ${control.errors['maxlength'].requiredLength} characters`;
    }

    if (control.errors['email']) {
      return 'Please enter a valid email address';
    }

    if (control.errors['min']) {
      return `${this.getFieldLabel(controlName)} must be at least ${control.errors['min'].min}`;
    }

    if (control.errors['max']) {
      return `${this.getFieldLabel(controlName)} must not exceed ${control.errors['max'].max}`;
    }

    return 'Invalid value';
  }

  private getFieldLabel(controlName: string): string {
    const labels: { [key: string]: string } = {
      name: 'Name',
      department: 'Department',
      position: 'Position',
      email: 'Email',
      hireDate: 'Hire Date',
      performanceScore: 'Performance Score'
    };
    return labels[controlName] || controlName;
  }
}
