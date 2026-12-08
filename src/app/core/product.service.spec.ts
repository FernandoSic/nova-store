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

  it('search pagina de a 24 igual que el catálogo (múltiplo de 4, 3 y 2 columnas)', () => {
    service.search('phone', 24).subscribe();
    const req = httpMock.expectOne((r) => r.url === 'https://dummyjson.com/products/search');
    expect(req.request.params.get('limit')).toBe('24');
    expect(req.request.params.get('skip')).toBe('24');
    req.flush({ products: [], total: 0, skip: 24, limit: 24 });
  });
});

describe('categoryLabel', () => {
  it('traduce las categorías conocidas y deja las desconocidas tal cual', () => {
    expect(categoryLabel('smartphones')).toBe('Celulares');
    expect(categoryLabel('nueva')).toBe('nueva');
  });
});
