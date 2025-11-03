import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { FormComponent } from './form.component';

describe('FormComponent', () => {
  let component: FormComponent;
  let fixture: ComponentFixture<FormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormComponent, ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(FormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Form Validation', () => {
    it('should initialize with empty form', () => {
      expect(component.employeeForm.value).toEqual({
        name: '',
        department: '',
        position: '',
        email: '',
        hireDate: '',
        performanceScore: 0
      });
    });

    it('should mark form as invalid when empty', () => {
      expect(component.employeeForm.valid).toBeFalsy();
    });

    it('should validate name field as required', () => {
      const name = component.employeeForm.get('name');
      expect(name?.valid).toBeFalsy();
      expect(name?.errors?.['required']).toBeTruthy();
    });

    it('should validate name minimum length', () => {
      const name = component.employeeForm.get('name');
      name?.setValue('A');
      expect(name?.errors?.['minlength']).toBeTruthy();
    });

    it('should validate email format', () => {
      const email = component.employeeForm.get('email');
      email?.setValue('invalid-email');
      expect(email?.errors?.['email']).toBeTruthy();

      email?.setValue('valid@email.com');
      expect(email?.errors).toBeNull();
    });

    it('should validate performance score range', () => {
      const score = component.employeeForm.get('performanceScore');

      score?.setValue(-1);
      expect(score?.errors?.['min']).toBeTruthy();

      score?.setValue(101);
      expect(score?.errors?.['max']).toBeTruthy();

      score?.setValue(85);
      expect(score?.errors).toBeNull();
    });

    it('should mark form as valid with correct data', () => {
      component.employeeForm.patchValue({
        name: 'Akshay',
        department: 'Engineering',
        position: 'Developer',
        email: 'akshay@gmail.com',
        hireDate: '2024-01-01',
        performanceScore: 85
      });

      expect(component.employeeForm.valid).toBeTruthy();
    });
  });

  describe('Error Messages', () => {
    it('should return correct error message for required field', () => {
      const name = component.employeeForm.get('name');
      name?.markAsTouched();
      name?.setValue('');

      const errorMsg = component.getErrorMessage('name');
      expect(errorMsg).toBe('Name is required');
    });

    it('should return correct error message for email validation', () => {
      const email = component.employeeForm.get('email');
      email?.markAsTouched();
      email?.setValue('invalid');

      const errorMsg = component.getErrorMessage('email');
      expect(errorMsg).toBe('Please enter a valid email address');
    });

    it('should return empty string for valid field', () => {
      const name = component.employeeForm.get('name');
      name?.setValue('Akshay');

      const errorMsg = component.getErrorMessage('name');
      expect(errorMsg).toBe('');
    });
  });

  describe('Form Submission', () => {
    it('should not submit invalid form', () => {
      spyOn(component.formSubmit, 'emit');
      component.onSubmit();
      expect(component.formSubmit.emit).not.toHaveBeenCalled();
      expect(component.submitError()).toBe('Please fix the errors in the form');
    });

    it('should emit form data on valid submission', (done) => {
      component.employeeForm.patchValue({
        name: 'Akshay',
        department: 'Engineering',
        position: 'Developer',
        email: 'akshay@gmail.com',
        hireDate: '2024-01-01',
        performanceScore: 85
      });

      component.formSubmit.subscribe(data => {
        expect(data.name).toBe('Akshay');
        expect(data.department).toBe('Engineering');
        expect(data.performanceScore).toBe(85);
        done();
      });

      component.onSubmit();
    });

    it('should set submitting signal during submission', () => {
      component.employeeForm.patchValue({
        name: 'Akshay',
        department: 'Engineering',
        position: 'Developer',
        email: 'akshay@gmail.com',
        hireDate: '2024-01-01',
        performanceScore: 85
      });

      component.onSubmit();
      expect(component.isSubmitting()).toBeTruthy();
    });

    it('should reset form after successful submission', (done) => {
      component.employeeForm.patchValue({
        name: 'Akshay',
        department: 'Engineering',
        position: 'Developer',
        email: 'akshay@gmail.com',
        hireDate: '2024-01-01',
        performanceScore: 85
      });

      component.onSubmit();

      setTimeout(() => {
        expect(component.employeeForm.value.name).toBe(null);
        expect(component.isSubmitting()).toBeFalsy();
        expect(component.submitSuccess()).toBeTruthy();
        done();
      }, 600);
    });
  });

  describe('Signals', () => {
    it('should update isSubmitting signal', () => {
      expect(component.isSubmitting()).toBeFalsy();
      component.isSubmitting.set(true);
      expect(component.isSubmitting()).toBeTruthy();
    });

    it('should update submitError signal', () => {
      expect(component.submitError()).toBeNull();
      component.submitError.set('Test error');
      expect(component.submitError()).toBe('Test error');
    });

    it('should update submitSuccess signal', () => {
      expect(component.submitSuccess()).toBeFalsy();
      component.submitSuccess.set(true);
      expect(component.submitSuccess()).toBeTruthy();
    });
  });
});
