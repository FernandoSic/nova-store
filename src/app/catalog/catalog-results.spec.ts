import { Subject } from 'rxjs';
import { catalogResults, CatalogState } from './catalog-results';
import { ProductsResponse } from '../core/product.model';

const response = (title: string): ProductsResponse => ({
  products: [{ id: 1, title } as ProductsResponse['products'][number]],
  total: 1,
  skip: 0,
  limit: 0,
});

describe('catalogResults', () => {
  let query$: Subject<string>;
  let retry$: Subject<string>;
  let requests: Record<string, Subject<ProductsResponse>>;
  let api: {
    getPage: ReturnType<typeof vi.fn<(skip: number) => Subject<ProductsResponse>>>;
    search: ReturnType<typeof vi.fn<(q: string) => Subject<ProductsResponse>>>;
  };
  let states: CatalogState[];

  beforeEach(() => {
    vi.useFakeTimers();
    query$ = new Subject();
    retry$ = new Subject();
    requests = {};
    const request = (key: string) => (requests[key] = new Subject<ProductsResponse>());
    api = {
      getPage: vi.fn((_skip: number) => request('page')),
      search: vi.fn((q: string) => request(q)),
    };
    states = [];
    catalogResults(query$, retry$, api).subscribe((s) => states.push(s));
  });

  afterEach(() => vi.useRealTimers());

  it('con solo espacios muestra el catálogo sin llamar a search', () => {
    query$.next('   ');
    vi.advanceTimersByTime(300);

    expect(api.getPage).toHaveBeenCalledWith(0);
    expect(api.search).not.toHaveBeenCalled();
  });

  it('una respuesta lenta de una búsqueda anterior no pisa a la última (switchMap)', () => {
    query$.next('ph');
    vi.advanceTimersByTime(300);
    query$.next('phone');
    vi.advanceTimersByTime(300);

    // Llega primero la respuesta nueva y después la vieja
    requests['phone'].next(response('iPhone'));
    requests['ph'].next(response('Philips'));

    expect(states.at(-1)).toEqual(expect.objectContaining({ status: 'ready', query: 'phone' }));
    expect(states.some((s) => s.status === 'ready' && s.query === 'ph')).toBe(false);
  });
});
