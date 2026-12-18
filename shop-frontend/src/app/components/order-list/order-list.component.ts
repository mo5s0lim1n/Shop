
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { OrderService } from '../../services/order.service';
import { OrderResponse } from '../../models/order-response';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.css']
})
export class OrderListComponent implements OnInit {

  userId = 1;

  orders: OrderResponse[] = [];

  currentPage = 0;
  pageSize = 4;
  totalPages = 0;
  totalElements = 0;

  loading = false;
  errorMessage = '';

  constructor(
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.errorMessage = '';

    this.orderService.getUserOrders(
      this.userId,
      this.currentPage,
      this.pageSize
    ).subscribe({
      next: (response) => {
        this.orders = response.content;
        this.totalPages = response.totalPages;
        this.totalElements = response.totalElements;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading orders:', error);

        this.errorMessage =
          error.error?.message || 'Failed to load orders';

        this.loading = false;
      }
    });
  }

  viewDetails(orderId: number): void {
    this.router.navigate(['/orders', orderId]);
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadOrders();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadOrders();
    }
  }

  goToCheckout(): void {
    this.router.navigate(['/checkout']);
  }
}
