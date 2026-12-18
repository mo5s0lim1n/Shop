
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AddressService } from '../../services/address.service';
import { OrderService } from '../../services/order.service';

import { AddressResponse } from '../../models/address-response';
import { CheckoutRequest } from '../../models/checkout-request';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {

  userId = 1;

  addresses: AddressResponse[] = [];
  selectedAddressId: number | null = null;

  loading = false;
  submitting = false;

  errorMessage = '';
  successMessage = '';

  constructor(
    private addressService: AddressService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAddresses();
  }

  loadAddresses(): void {
    this.loading = true;
    this.errorMessage = '';

    this.addressService.getUserAddresses(this.userId, 0, 100)
      .subscribe({
        next: (response) => {
          this.addresses = response.content;
          this.loading = false;

          if (this.addresses.length > 0) {
            this.selectedAddressId = this.addresses[0].id;
          }
        },
        error: (error) => {
          console.error('Error loading addresses:', error);
          this.errorMessage =
            error.error?.message || 'Failed to load addresses';
          this.loading = false;
        }
      });
  }

  placeOrder(): void {
    if (this.selectedAddressId === null) {
      this.errorMessage = 'Please select a shipping address';
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    const request: CheckoutRequest = {
      addressId: this.selectedAddressId
    };

    this.orderService.checkout(this.userId, request)
      .subscribe({
        next: (order) => {
          this.submitting = false;
          this.router.navigate(['/orders', order.id]);
        },
        error: (error) => {
          console.error('Checkout error:', error);

          this.errorMessage =
            error.error?.message || 'Checkout failed';

          this.submitting = false;
        }
      });
  }

  goToAddresses(): void {
    this.router.navigate(['/addresses']);
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }
}

