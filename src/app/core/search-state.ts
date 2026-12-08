import { Injectable, signal } from '@angular/core';

// Vive en la raíz: la búsqueda sobrevive al ir al detalle y volver, y la comparten el header y el catálogo
@Injectable({ providedIn: 'root' })
export class SearchState {
  readonly query = signal('');

  /** El buscador grande del hero se ve completo. Si no, el header muestra el compacto. Lo actualiza Catalog. */
  readonly heroSearchVisible = signal(false);

  /**
   * Pedidos de "llevame a los resultados" desde el buscador del header (un contador).
   * El catálogo atiende cada pedido nuevo haciendo scroll a los resultados y anota el último en handledResults.
   */
  readonly showResults = signal(0);
  handledResults = 0;
}
