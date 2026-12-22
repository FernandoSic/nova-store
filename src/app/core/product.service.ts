import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Product, ProductsResponse } from './product.model';

const API = `${environment.apiUrl}/products`;
// Múltiplo de 12 (4, 3 y 1 columnas): cada página cierra con filas completas en escritorio, tablet y celular
export const PAGE = 24;

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  getPage(skip: number) {
    return this.http.get<ProductsResponse>(API, { params: { limit: PAGE, skip } });
  }

  // Misma paginación que el catálogo: una búsqueda amplia no vuelca cientos de tarjetas de golpe
  search(query: string, skip = 0) {
    return this.http.get<ProductsResponse>(`${API}/search`, { params: { q: query, limit: PAGE, skip } });
  }

  getById(id: string) {
    return this.http.get<Product>(`${API}/${id}`);
  }
}
