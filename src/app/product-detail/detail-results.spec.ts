import { HttpErrorResponse } from '@angular/common/http';
import { Subject } from 'rxjs';
import { Product } from '../core/product.model';
import { detailResults, DetailState } from './detail-results';

describe('detailResults', () => {
  let request: Subject<Product>;
  let states: DetailState[];

  beforeEach(() => {
    request = new Subject<Product>();
    states = [];
    const api = { getById: () => request };
    const id$ = new Subject<string>();
    detailResults(id$, new Subject<void>(), api).subscribe((s) => states.push(s));
    id$.next('1');
  });

  it('un 404 muestra "no encontrado"', () => {
    request.error(new HttpErrorResponse({ status: 404 }));
    expect(states.at(-1)).toEqual({ status: 'not-found' });
  });

  it('cualquier otro error muestra el error con reintentar', () => {
    request.error(new HttpErrorResponse({ status: 500 }));
    expect(states.at(-1)).toEqual({ status: 'error' });
  });
});
