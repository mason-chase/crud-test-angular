import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { CustomerComponent } from './customer.component';
import { PhoneNumberUtil, PhoneNumberType } from 'google-libphonenumber';

describe('CustomerComponent', () => {
  let component: CustomerComponent;
  let fixture: ComponentFixture<CustomerComponent>;
  let phoneUtil: PhoneNumberUtil;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerComponent],
      imports: [ReactiveFormsModule]
    })
      .compileComponents();

    fixture = TestBed.createComponent(CustomerComponent);
    component = fixture.componentInstance;
    phoneUtil = PhoneNumberUtil.getInstance();
    fixture.detectChanges();
  });

  it('should create the form with all controls', () => {
    expect(component.customerForm.contains('firstname')).toBeTruthy();
    expect(component.customerForm.contains('lastname')).toBeTruthy();
    expect(component.customerForm.contains('dateOfBirth')).toBeTruthy();
    expect(component.customerForm.contains('phoneNumber')).toBeTruthy();
    expect(component.customerForm.contains('email')).toBeTruthy();
    expect(component.customerForm.contains('bankAccountNumber')).toBeTruthy();
  });

  it('should mark phoneNumber as invalid if it is not a valid mobile number', () => {
    const control = component.customerForm.get('phoneNumber');
    control.setValue('12345');
    expect(control.invalid).toBeTruthy();
    control.setValue('+989123456789');
    expect(control.valid).toBeTruthy();
  });

  it('should mark email as invalid if it is not unique', () => {
    const control = component.customerForm.get('email');
    localStorage.setItem('customers', JSON.stringify([{ email: 'test@example.com' }]));
    control.setValue('test@example.com');
    expect(control.invalid).toBeTruthy();
  });

  it('should not allow duplicate customers based on firstname, lastname, and dateOfBirth', () => {
    component.customerForm.setValue({
      firstname: 'John',
      lastname: 'Doe',
      dateOfBirth: '1990-01-01',
      phoneNumber: '+989123456789',
      email: 'john.doe@example.com',
      bankAccountNumber: '123456789'
    });
    localStorage.setItem('customers', JSON.stringify([component.customerForm.value]));
    spyOn(window, 'alert');
    component.onSubmit();
    expect(localStorage.getItem('customers')).toEqual(JSON.stringify([component.customerForm.value]));
    component.onSubmit();
    expect(window.alert).toHaveBeenCalledWith('Customer already exists.');
  });
});
