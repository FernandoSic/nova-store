import { Component, ElementRef, computed, inject, viewChild } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Subject } from 'rxjs';
import { ProductService } from '../core/product.service';
import { SearchState } from '../core/search-state';
import { ProductCard } from './product-card/product-card';
import { ProductCardSkeleton } from './product-card-skeleton/product-card-skeleton';
import { StateMessage } from '../shared/state-message/state-message';
import { SearchBox } from '../shared/search-box/search-box';
import { Isotype } from '../shared/isotype/isotype';
import { CatalogState, catalogResults } from './catalog-results';

@Component({
  selector: 'app-catalog',
  imports: [ProductCard, ProductCardSkeleton, StateMessage, SearchBox, Isotype],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog {
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');
  private readonly results = viewChild.required<ElementRef<HTMLElement>>('results');
  private readonly searchBox = viewChild.required(SearchBox);
  private readonly retry$ = new Subject<string>();

  protected readonly query = inject(SearchState).query;
  protected readonly skeletons = Array.from({ length: 8 }, (_, i) => i);

  protected readonly state = toSignal(
    catalogResults(toObservable(this.query), this.retry$, inject(ProductService)),
    { initialValue: { status: 'loading' } as CatalogState },
  );

  // Lo escrito aún no coincide con lo que se muestra: hay una búsqueda en curso
  protected readonly searching = computed(() => {
    const s = this.state();
    return s.status !== 'loading' && s.query !== this.query().trim();
  });

  protected clearSearch() {
    this.query.set('');
    this.searchBox().focus();
  }

  protected retry(query: string) {
    this.retry$.next(query);
    // El botón desaparece al recargar: el foco pasa al título para no perderse
    this.heading().nativeElement.focus();
  }

  protected scrollToResults() {
    this.results().nativeElement.scrollIntoView();
  }
}
