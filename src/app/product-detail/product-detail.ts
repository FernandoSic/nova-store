import { Component, ElementRef, afterNextRender, computed, effect, inject, input, linkedSignal, viewChild } from '@angular/core';
import { CurrencyPipe, DecimalPipe, NgOptimizedImage } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Subject } from 'rxjs';
import { ProductService } from '../core/product.service';
import { SearchState } from '../core/search-state';
import { availabilityLabel, categoryLabel } from '../core/labels';
import { StateMessage } from '../shared/state-message/state-message';
import { injectBack } from '../shared/back';
import { DetailState, detailResults } from './detail-results';

const TITLES: Record<Exclude<DetailState['status'], 'ready'>, string> = {
  loading: 'Cargando producto…',
  'not-found': 'Producto no encontrado',
  error: 'Error al cargar el producto',
};

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, NgOptimizedImage, CurrencyPipe, DecimalPipe, StateMessage],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail {
  // Llega del :id de la ruta gracias a withComponentInputBinding()
  readonly id = input.required<string>();

  private readonly retry$ = new Subject<void>();
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private readonly query = inject(SearchState).query;

  protected readonly categoryLabel = categoryLabel;
  protected readonly availabilityLabel = availabilityLabel;

  protected readonly state = toSignal(
    detailResults(toObservable(this.id), this.retry$, inject(ProductService)),
    { initialValue: { status: 'loading' } as DetailState },
  );

  // Vuelve a la primera foto cada vez que cambia el producto
  protected readonly activeImage = linkedSignal({ source: this.state, computation: () => 0 });

  protected readonly backLabel = computed(() => {
    const q = this.query().trim();
    return q ? `Volver a resultados de «${q}»` : 'Volver al catálogo';
  });

  constructor() {
    // Al abrir un producto la página empieza arriba, no a la altura de la tarjeta pulsada
    afterNextRender(() => window.scrollTo(0, 0));

    const title = inject(Title);
    effect(() => {
      const s = this.state();
      title.setTitle(`${s.status === 'ready' ? s.product.title : TITLES[s.status]} | NOVA Store`);
    });
  }

  protected readonly back = injectBack(() => '/');

  protected retry() {
    this.retry$.next();
    // El botón desaparece al recargar: el foco pasa a la ficha para no perderse
    this.panel().nativeElement.focus();
  }
}
