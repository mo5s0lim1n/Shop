
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AddressService } from '../../../services/address.service';
import { AddressResponse } from '../../../models/address-response';

@Component({
  selector: 'app-address-list',
  templateUrl: './address-list.component.html',
  styleUrls: ['./address-list.component.css']
})
export class AddressListComponent implements OnInit {

  userId = 1;

  addresses: AddressResponse[] = [];

  currentPage = 0;
  pageSize = 4;
  totalPages = 0;
  totalElements = 0;

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private addressService: AddressService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAddresses();
  }

  loadAddresses(): void {
    this.loading = true;
    this.errorMessage = '';

    this.addressService.getUserAddresses(
      this.userId,
      this.currentPage,
      this.pageSize
    ).subscribe({
      next: (response) => {
        this.addresses = response.content;
        this.totalPages = response.totalPages;
        this.totalElements = response.totalElements;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading addresses:', error);
        this.errorMessage = 'Failed to load addresses';
        this.loading = false;
      }
    });
  }

  editAddress(id: number): void {
    this.router.navigate(['/addresses', id, 'edit']);
  }

  deleteAddress(address: AddressResponse): void {
    const confirmed = confirm(
      `Are you sure you want to delete this address?`
    );

    if (!confirmed) {
      return;
    }

    this.addressService.deleteAddress(
      this.userId,
      address.id
    ).subscribe({
      next: () => {
        this.successMessage = 'Address deleted successfully';

        if (this.addresses.length === 1 && this.currentPage > 0) {
          this.currentPage--;
        }

        this.loadAddresses();
      },
      error: (error) => {
        console.error('Error deleting address:', error);
        this.errorMessage = 'Failed to delete address';
      }
    });
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadAddresses();
    }
  }

  nextPage(): void {
    if (this.currentPage + 1 < this.totalPages) {
      this.currentPage++;
      this.loadAddresses();
    }
  }
}
