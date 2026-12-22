import { Injectable, computed, signal } from '@angular/core';

// Vive en la raíz: la búsqueda sobrevive al ir al detalle y volver, y la comparten el header y el catálogo
@Injectable({ providedIn: 'root' })
export class SearchState {
  readonly query = signal('');

  /** Texto del enlace que vuelve al catálogo (lo usan el detalle y la reservación) */
  readonly backLabel = computed(() => {
    const q = this.query().trim();
    return q ? `Volver a resultados de «${q}»` : 'Volver al catálogo';
  });

  /** El buscador grande del hero se ve completo. Si no, el header muestra el compacto. Lo actualiza Catalog. */
  readonly heroSearchVisible = signal(false);

  /**
   * Pedidos de "llevame a los resultados" desde el buscador del header (un contador).
   * El catálogo atiende cada pedido nuevo haciendo scroll a los resultados y anota el último en handledResults.
   */
  readonly showResults = signal(0);
  handledResults = 0;
}
