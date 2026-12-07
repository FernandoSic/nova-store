import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ProductService } from '../core/product.service';
import { Product } from '../core/product.model';
import { ProductCard } from './product-card/product-card';
import { ProductCardSkeleton } from './product-card-skeleton/product-card-skeleton';
import { StateMessage } from '../shared/state-message/state-message';

// products y total solo existen cuando status es 'ready'
type CatalogState =
  | { status: 'loading' }
  | { status: 'ready'; products: Product[]; total: number }
  | { status: 'error' };

@Component({
  selector: 'app-catalog',
  imports: [ProductCard, ProductCardSkeleton, StateMessage],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog {
  private readonly productService = inject(ProductService);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');

  protected readonly state = signal<CatalogState>({ status: 'loading' });
  protected readonly skeletons = Array.from({ length: 8 }, (_, i) => i);

  constructor() {
    this.load();
  }

  protected retry() {
    this.load();
    this.heading().nativeElement.focus();
  }

  private load() {
    this.state.set({ status: 'loading' });
    this.productService.getPage(0).subscribe({
      next: (r) => this.state.set({ status: 'ready', products: r.products, total: r.total }),
      error: () => this.state.set({ status: 'error' }),
    });
  }
}
