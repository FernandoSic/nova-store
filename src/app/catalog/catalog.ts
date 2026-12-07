import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductService } from '../core/product.service';
import { ProductCard } from './product-card/product-card';

@Component({
  selector: 'app-catalog',
  imports: [ProductCard],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog {
  // Provisional: en el paso 3b se reemplaza por un estado tipado (cargando / listo / error)
  protected readonly response = toSignal(inject(ProductService).getPage(0));
}
