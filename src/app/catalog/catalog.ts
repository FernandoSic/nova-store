import { Component, DestroyRef, ElementRef, afterNextRender, afterRenderEffect, computed, inject, signal, viewChild } from '@angular/core';
import { CatalogStore } from '../core/catalog-store';
import { SearchState } from '../core/search-state';
import { ProductCard } from './product-card/product-card';
import { ProductCardSkeleton } from './product-card-skeleton/product-card-skeleton';
import { StateMessage } from '../shared/state-message/state-message';
import { SearchBox } from '../shared/search-box/search-box';
import { Isotype } from '../shared/isotype/isotype';
import { PAGE } from '../core/product.service';

@Component({
  selector: 'app-catalog',
  imports: [ProductCard, ProductCardSkeleton, StateMessage, SearchBox, Isotype],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog {
  private readonly store = inject(CatalogStore);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');
  private readonly results = viewChild.required<ElementRef<HTMLElement>>('results');
  private readonly searchBox = viewChild.required(SearchBox);
  private readonly heroSearch = viewChild.required('heroSearch', { read: ElementRef<HTMLElement> });
  private readonly search = inject(SearchState);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly query = this.search.query;
  /** Primer dibujo al volver del detalle: sin animaciones de entrada, todo aparece donde estaba */
  protected readonly restoring = signal(this.store.returning);
  /** La N del hero se dibuja solo al llegar, no al volver (valor fijo: no debe activarse después) */
  protected readonly intro = !this.store.returning;
  /** Bajó más de dos pantallas: se ofrece volver arriba */
  protected readonly farDown = signal(false);
  protected readonly skeletons = Array.from({ length: 8 }, (_, i) => i);
  /** Las tarjetas se escalonan por página: cada tanda de «Cargar más» empieza su animación desde 0 */
  protected readonly page = PAGE;

  // Los datos viven en CatalogStore; el componente solo los muestra
  protected readonly state = this.store.state;
  protected readonly products = this.store.products;
  protected readonly moreStatus = this.store.moreStatus;
  protected readonly selectedId = this.store.selectedId;

  // Lo escrito aún no coincide con lo que se muestra: hay una búsqueda en curso
  protected readonly searching = computed(() => {
    const s = this.state();
    return s.status !== 'loading' && s.query !== this.query().trim();
  });

  constructor() {
    const store = this.store;
    const search = this.search;
    // Se llegó buscando desde el header del detalle: hay que ir directo a los resultados
    const jump = search.showResults() > search.handledResults;
    // Arriba de todo, el buscador del hero se ve: el header no muestra el compacto (sin parpadeo al cargar)
    if (!jump && !store.returning) search.heroSearchVisible.set(true);

    // afterNextRender: las tarjetas ya están en el DOM (los datos vienen del store), así la página ya mide lo suficiente
    afterNextRender(() => {
      if (!jump) window.scrollTo(0, store.returning ? store.scrollY : 0);
      // Ya restaurado: lo que llegue desde ahora (búsquedas, "Cargar más") sí entra animado
      this.restoring.set(false);

      // El buscador del hero cuenta como visible solo si se ve completo debajo del header sticky
      const observer = new IntersectionObserver(
        ([entry]) => search.heroSearchVisible.set(entry.intersectionRatio > 0.99),
        { threshold: 1, rootMargin: '-72px 0px 0px 0px' },
      );
      observer.observe(this.heroSearch().nativeElement);
      this.destroyRef.onDestroy(() => observer.disconnect());

      // passive: el listener no frena el scroll; el signal solo cambia al cruzar el umbral
      const onScroll = () => this.farDown.set(window.scrollY > window.innerHeight * 2);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      this.destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });

    // Cada pedido nuevo del buscador del header lleva a los resultados (al llegar desde el detalle o en medio de la lista)
    afterRenderEffect(() => {
      const n = search.showResults();
      if (n > search.handledResults) {
        search.handledResults = n;
        this.scrollToResults();
      }
    });

    // Fuera del catálogo no hay buscador del hero: el header muestra el compacto
    this.destroyRef.onDestroy(() => search.heroSearchVisible.set(false));
  }

  protected clearSearch() {
    this.query.set('');
    this.searchBox().focus();
  }

  protected retry(query: string) {
    this.store.retry(query);
    // El botón desaparece al recargar: el foco pasa al título para no perderse
    this.heading().nativeElement.focus();
  }

  protected loadMore() {
    this.store.loadMore();
  }

  /**
   * Sube al inicio. Con teclado (event.detail === 0, no hubo clic de puntero) el foco pasa al buscador:
   * el botón desaparece y el foco no se pierde. Con toque no, para no abrir el teclado del celular.
   */
  protected toTop(event: MouseEvent) {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' });
    if (event.detail === 0) this.searchBox().focus();
  }

  protected scrollToResults() {
    this.results().nativeElement.scrollIntoView();
  }
}
