
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { OrderService } from '../../services/order.service';
import { OrderResponse } from '../../models/order-response';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.css']
})
export class OrderDetailsComponent implements OnInit {

  userId = 1;
  orderId!: number;

  order: OrderResponse | null = null;

  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id || id <= 0) {
      this.errorMessage = 'Invalid order ID';
      return;
    }

    this.orderId = id;
    this.loadOrder();
  }

  loadOrder(): void {
    this.loading = true;
    this.errorMessage = '';

    this.orderService.getOrderById(this.userId, this.orderId)
      .subscribe({
        next: (response) => {
          this.order = response;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading order:', error);

          this.errorMessage =
            error.error?.message || 'Failed to load order details';

          this.loading = false;
        }
      });
  }

  goToOrders(): void {
    this.router.navigate(['/orders']);
  }
}
