import { Component, input, signal } from '@angular/core';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/product.model';
import { categoryLabel } from '../../core/labels';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, NgOptimizedImage, CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  readonly product = input.required<Product>();
  /** La foto de esta tarjeta "viaja" a la galería del detalle (solo la del producto elegido) */
  readonly shared = input(false);
  // La foto aparece con un fade cuando termina de descargar (también si falla, para no quedar invisible)
  protected readonly loaded = signal(false);
  protected readonly categoryLabel = categoryLabel;
}
