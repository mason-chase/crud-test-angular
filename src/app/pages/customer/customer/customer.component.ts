import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PhoneNumberUtil, PhoneNumberFormat, PhoneNumberType } from 'google-libphonenumber';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.scss']
})
export class CustomerComponent implements OnInit {
  customerForm: any;
  phoneUtil = PhoneNumberUtil.getInstance();

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.customerForm = this.fb.group({
      firstname: ['', Validators.required],
      lastname: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      phoneNumber: ['', [Validators.required, this.validateMobileNumber.bind(this)]],
      email: ['', [Validators.required, Validators.email, this.emailUniqueValidator.bind(this)]],
      bankAccountNumber: ['', [Validators.required, this.validateBankAccountNumber]]
    });
  }

  validateMobileNumber(control: any): { [key: string]: any } | null {
    const phoneNumber = control.value;
    try {
      const number = this.phoneUtil.parseAndKeepRawInput(phoneNumber, 'IR'); // Change 'IR' to your default country code
      if (this.phoneUtil.isValidNumberForRegion(number, 'IR') && this.phoneUtil.getNumberType(number) === PhoneNumberType.MOBILE) {
        return null;
      }
    } catch (e) {
      return { invalidMobileNumber: true };
    }
    return { invalidMobileNumber: true };
  }

  getCustomer() {
    const storage = localStorage.getItem('customers')
    if (!storage) {
      return null
    }
    const customers = JSON.parse(storage) || [];
    return customers;
  }

  emailUniqueValidator(control: any): { [key: string]: any } | null {
    const email = control.value;
    const customers = this.getCustomer() || [];
    if (customers.some((customer: any) => customer.email === email)) {
      return { emailNotUnique: true };
    }
    return null;
  }

  validateBankAccountNumber(control: any): { [key: string]: any } | null {
    const bankAccountNumber = control.value;
    const regex = /^[0-9]{10,12}$/; // Example: valid bank account numbers with 10 to 12 digits
    if (regex.test(bankAccountNumber)) {
      return null;
    } else {
      return { invalidBankAccountNumber: true };
    }
  }

  onSubmit(): void {
    if (this.customerForm.valid) {
      const newCustomer = this.customerForm.value;
      const customers = this.getCustomer() || [];

      if (customers.some((customer: any) =>
        customer.firstname === newCustomer.firstname &&
        customer.lastname === newCustomer.lastname &&
        customer.dateOfBirth === newCustomer.dateOfBirth)) {
        alert('Customer already exists.');
        return;
      }

      customers.push(newCustomer);
      localStorage.setItem('customers', JSON.stringify(customers));
      alert('Customer added successfully!');
    } else {
      alert('Please correct the errors on the form.');
    }
  }
}
