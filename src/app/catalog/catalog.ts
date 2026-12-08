import { Component, ElementRef, afterNextRender, computed, inject, viewChild } from '@angular/core';
import { CatalogStore } from '../core/catalog-store';
import { SearchState } from '../core/search-state';
import { ProductCard } from './product-card/product-card';
import { ProductCardSkeleton } from './product-card-skeleton/product-card-skeleton';
import { StateMessage } from '../shared/state-message/state-message';
import { SearchBox } from '../shared/search-box/search-box';
import { Isotype } from '../shared/isotype/isotype';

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

  protected readonly query = inject(SearchState).query;
  protected readonly skeletons = Array.from({ length: 8 }, (_, i) => i);

  // Los datos viven en CatalogStore; el componente solo los muestra
  protected readonly state = this.store.state;
  protected readonly products = this.store.products;
  protected readonly moreStatus = this.store.moreStatus;

  // Lo escrito aún no coincide con lo que se muestra: hay una búsqueda en curso
  protected readonly searching = computed(() => {
    const s = this.state();
    return s.status !== 'loading' && s.query !== this.query().trim();
  });

  constructor() {
    const store = this.store;
    // afterNextRender: las tarjetas ya están en el DOM (los datos vienen del store), así la página ya mide lo suficiente
    afterNextRender(() => window.scrollTo(0, store.returning ? store.scrollY : 0));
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

  protected scrollToResults() {
    this.results().nativeElement.scrollIntoView();
  }
}
