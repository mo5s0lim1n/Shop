
import { Component, Input } from '@angular/core';
import { ProductResponse } from '../../../models/product-response';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {

  @Input() product!: ProductResponse;

}
