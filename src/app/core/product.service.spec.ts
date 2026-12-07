import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { categoryLabel } from './labels';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('search codifica caracteres especiales en q', () => {
    service.search('a&b').subscribe();
    const req = httpMock.expectOne((r) => r.url === 'https://dummyjson.com/products/search');
    expect(req.request.params.get('q')).toBe('a&b');
    expect(req.request.urlWithParams).toContain('q=a%26b');
    req.flush({ products: [], total: 0, skip: 0, limit: 0 });
  });
});

describe('categoryLabel', () => {
  it('traduce las categorías conocidas y deja las desconocidas tal cual', () => {
    expect(categoryLabel('smartphones')).toBe('Celulares');
    expect(categoryLabel('nueva')).toBe('nueva');
  });
});
