
import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { AddressService } from '../../../services/address.service';
import { AddressRequest } from '../../../models/address-request';

@Component({
  selector: 'app-address-create',
  templateUrl: './address-create.component.html',
  styleUrls: ['./address-create.component.css']
})
export class AddressCreateComponent {

  userId = 1;

  address: AddressRequest = {
    city: '',
    street: '',
    buildingNumber: '',
    apartmentNumber: ''
  };

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private addressService: AddressService,
    private router: Router
  ) {}

  createAddress(): void {

    if (!this.address.city.trim() || !this.address.street.trim()) {
      this.errorMessage = 'City and Street are required';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.addressService.createAddress(
      this.userId,
      this.address
    ).subscribe({
      next: () => {
        this.successMessage = 'Address created successfully';
        this.loading = false;

        setTimeout(() => {
          this.router.navigate(['/addresses']);
        }, 1000);
      },
      error: (error) => {
        console.error('Error creating address:', error);
        this.errorMessage =
          error.error?.message || 'Failed to create address';
        this.loading = false;
      }
    });
  }
}
