import { Injectable, computed, inject, linkedSignal, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { NavigationStart, Router } from '@angular/router';
import { Subject, filter } from 'rxjs';
import { ProductService } from './product.service';
import { Product } from './product.model';
import { SearchState } from './search-state';
import { CatalogState, catalogResults } from '../catalog/catalog-results';

/**
 * Estado del catálogo. Vive en la raíz y no en el componente: al ir al detalle y volver,
 * los productos cargados siguen aquí, el catálogo se dibuja al instante y puede
 * restaurar el scroll que se guardó al salir.
 */
@Injectable({ providedIn: 'root' })
export class CatalogStore {
  private readonly productService = inject(ProductService);
  private readonly query = inject(SearchState).query;
  private readonly retry$ = new Subject<string>();

  /** Posición del scroll al salir del catálogo*/
  scrollY = 0;
  /** La navegación en curso es un "atrás" */
  returning = false;
  /** Último producto abierto: su foto es la que viaja entre la tarjeta y el detalle (ida y vuelta) */
  readonly selectedId = signal<number | null>(null);

  constructor() {
    const router = inject(Router);
    // NavigationStart llega antes de que cambie la página: el scroll todavía es el del catálogo
    router.events.pipe(filter((e) => e instanceof NavigationStart)).subscribe((e) => {
      if (router.url === '/') this.scrollY = window.scrollY;
      this.returning = e.navigationTrigger === 'popstate';
    });
  }

  readonly state = toSignal(catalogResults(toObservable(this.query), this.retry$, this.productService), {
    initialValue: { status: 'loading' } as CatalogState,
  });

  // Páginas de "Cargar más". linkedSignal vuelve a su valor inicial cada vez que cambia state
  // (nueva búsqueda, limpiar o reintentar), sin código de reseteo manual
  private readonly more = linkedSignal<CatalogState, Product[]>({ source: this.state, computation: () => [] });
  readonly moreStatus = linkedSignal<CatalogState, 'idle' | 'loading' | 'error'>({
    source: this.state,
    computation: () => 'idle',
  });

  readonly products = computed(() => {
    const s = this.state();
    return s.status === 'ready' ? [...s.products, ...this.more()] : [];
  });

  retry(query: string) {
    this.retry$.next(query);
  }

  loadMore() {
    const origin = this.state();
    const query = origin.status === 'ready' ? origin.query : '';
    const skip = this.products().length;
    this.moreStatus.set('loading');
    (query ? this.productService.search(query, skip) : this.productService.getPage(skip)).subscribe({
      next: (r) => {
        // El usuario buscó mientras cargaba: esta página ya no corresponde a lo que se ve
        if (this.state() !== origin) return;
        this.more.update((m) => [...m, ...r.products]);
        this.moreStatus.set('idle');
      },
      error: () => {
        if (this.state() === origin) this.moreStatus.set('error');
      },
    });
  }
}
