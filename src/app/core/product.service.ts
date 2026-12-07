import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Product, ProductsResponse } from './product.model';

const API = `${environment.apiUrl}/products`;
const PAGE = 30;

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  getPage(skip: number) {
    return this.http.get<ProductsResponse>(API, { params: { limit: PAGE, skip } });
  }

  // limit=0: la API devuelve todos los resultados (las búsquedas no paginan)
  search(query: string) {
    return this.http.get<ProductsResponse>(`${API}/search`, { params: { q: query, limit: 0 } });
  }

  getById(id: string) {
    return this.http.get<Product>(`${API}/${id}`);
  }
}
