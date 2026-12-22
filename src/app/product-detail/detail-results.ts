import { HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, combineLatest, map, of, startWith, switchMap } from 'rxjs';
import { Product } from '../core/product.model';

export type DetailState =
  | { status: 'loading' }
  | { status: 'ready'; product: Product }
  | { status: 'not-found' }
  | { status: 'error' };

/** Título de la pestaña para cada estado sin producto; lo usan el detalle y la reservación. */
export const TITLES: Record<Exclude<DetailState['status'], 'ready'>, string> = {
  loading: 'Cargando producto…',
  'not-found': 'Producto no encontrado',
  error: 'Error al cargar el producto',
};

interface DetailApi {
  getById(id: string): Observable<Product>;
}

/** Convierte el id de la URL (y cada reintento) en el estado de la vista de detalle. */
export function detailResults(id$: Observable<string>, retry$: Observable<void>, api: DetailApi): Observable<DetailState> {
  return combineLatest([id$, retry$.pipe(startWith(undefined))]).pipe(
    switchMap(([id]) =>
      api.getById(id).pipe(
        map((product): DetailState => ({ status: 'ready', product })),
        // 404: el producto no existe (no sirve reintentar). Otro error: puede ser momentáneo
        catchError((e) =>
          of<DetailState>(e instanceof HttpErrorResponse && e.status === 404 ? { status: 'not-found' } : { status: 'error' }),
        ),
        startWith<DetailState>({ status: 'loading' }),
      ),
    ),
  );
}
