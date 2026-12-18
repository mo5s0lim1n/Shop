
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { AddressService } from '../../../services/address.service';
import { AddressRequest } from '../../../models/address-request';

@Component({
  selector: 'app-address-edit',
  templateUrl: './address-edit.component.html',
  styleUrls: ['./address-edit.component.css']
})
export class AddressEditComponent implements OnInit {

  userId = 1;
  addressId!: number;

  address: AddressRequest = {
    city: '',
    street: '',
    buildingNumber: '',
    apartmentNumber: ''
  };

  loading = false;
  saving = false;
  errorMessage = '';
  successMessage = '';

  addressLoaded = false;

  constructor(
    private addressService: AddressService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.addressId = Number(this.route.snapshot.paramMap.get('id'));

    if (!this.addressId || isNaN(this.addressId)) {
      this.errorMessage = 'Invalid address ID';
      return;
    }

    this.loadAddress();
    this.addressLoaded = true;
  }

  loadAddress(): void {

    this.loading = true;
    this.errorMessage = '';

    this.addressService.getAddressById(
      this.userId,
      this.addressId
    ).subscribe({
      next: (response) => {
        this.address = {
          city: response.city,
          street: response.street,
          buildingNumber: response.buildingNumber || '',
          apartmentNumber: response.apartmentNumber || ''
        };

        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading address:', error);
        this.errorMessage = 'Failed to load address';
        this.loading = false;
      }
    });
  }

  updateAddress(): void {

    if (!this.address.city.trim() || !this.address.street.trim()) {
      this.errorMessage = 'City and Street are required';
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    this.addressService.updateAddress(
      this.userId,
      this.addressId,
      this.address
    ).subscribe({
      next: () => {
        this.successMessage = 'Address updated successfully';
        this.saving = false;

        setTimeout(() => {
          this.router.navigate(['/addresses']);
        }, 1000);
      },
      error: (error) => {
        console.error('Error updating address:', error);
        this.errorMessage =
          error.error?.message || 'Failed to update address';
        this.saving = false;
      }
    });
  }
}
