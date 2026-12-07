import { Observable, catchError, debounce, distinctUntilChanged, map, merge, of, startWith, switchMap, timer } from 'rxjs';
import { Product, ProductsResponse } from '../core/product.model';

// products y total solo existen cuando status es 'ready'
export type CatalogState =
  | { status: 'loading' }
  | { status: 'ready'; query: string; products: Product[]; total: number }
  | { status: 'error'; query: string };

interface CatalogApi {
  getPage(skip: number): Observable<ProductsResponse>;
  search(query: string): Observable<ProductsResponse>;
}

/**
 * Convierte lo que escribe el usuario en el estado del catálogo.
 * retry$ emite la búsqueda que falló, para repetirla.
 */
export function catalogResults(
  query$: Observable<string>,
  retry$: Observable<string>,
  api: CatalogApi,
): Observable<CatalogState> {
  const term$ = query$.pipe(
    map((q) => q.trim()),
    // Con texto espera 300 ms sin escribir; vacío (inicio o "Limpiar") va inmediato
    debounce((q) => timer(q ? 300 : 0)),
    distinctUntilChanged(),
  );

  return merge(
    term$.pipe(map((query) => ({ query, retry: false }))),
    retry$.pipe(map((query) => ({ query, retry: true }))),
  ).pipe(
    // switchMap cancela la petición anterior: una respuesta vieja nunca pisa a la nueva
    switchMap(({ query, retry }) => {
      const request$ = query ? api.search(query) : api.getPage(0);
      const state$ = request$.pipe(
        map((r): CatalogState => ({ status: 'ready', query, products: r.products, total: r.total })),
        catchError(() => of<CatalogState>({ status: 'error', query })),
      );
      // Al reintentar se vuelve a mostrar la carga, para que se note que algo pasó
      return retry ? state$.pipe(startWith<CatalogState>({ status: 'loading' })) : state$;
    }),
  );
}
