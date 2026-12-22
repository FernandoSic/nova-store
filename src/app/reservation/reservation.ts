import { Component, ElementRef, afterNextRender, afterRenderEffect, computed, effect, inject, input, signal } from '@angular/core';
import { CurrencyPipe, Location, NgTemplateOutlet } from '@angular/common';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Subject } from 'rxjs';
import { ProductService } from '../core/product.service';
import { categoryLabel } from '../core/labels';
import { SearchState } from '../core/search-state';
import { DetailState, TITLES, detailResults } from '../product-detail/detail-results';
import { StateMessage } from '../shared/state-message/state-message';
import { injectBack } from '../shared/back';
import { Logo } from '../shared/logo/logo';
import { pickupDays } from './availability';
import { guatemalaPhone, personName } from './validators';

// Sin 0, O, 1, I ni L: el código se dicta en la tienda y esos se confunden entre sí
const CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const reservationCode = () =>
  'NV-' + Array.from({ length: 5 }, () => CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)]).join('');

interface Confirmed {
  code: string;
  dayLabel: string;
  time: string;
  name: string;
}

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink, CurrencyPipe, NgTemplateOutlet, StateMessage, Logo],
  templateUrl: './reservation.html',
  styleUrl: './reservation.scss',
})
export class Reservation {
  // :id de la ruta y ?paso= de la URL, gracias a withComponentInputBinding()
  readonly id = input.required<string>();
  readonly paso = input<string>();

  private readonly retry$ = new Subject<void>();
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  protected readonly categoryLabel = categoryLabel;

  protected readonly state = toSignal(
    detailResults(toObservable(this.id), this.retry$, inject(ProductService)),
    { initialValue: { status: 'loading' } as DetailState },
  );

  protected readonly days = computed(() => {
    const s = this.state();
    return s.status === 'ready' ? pickupDays(s.product.id, new Date()) : [];
  });

  protected readonly form = inject(NonNullableFormBuilder).group({
    day: ['', Validators.required],
    time: ['', Validators.required],
    name: ['', [Validators.required, personName]],
    phone: ['', [Validators.required, guatemalaPhone]],
  });

  // El resumen se actualiza en vivo con lo que se va eligiendo
  protected readonly value = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });
  protected readonly selectedDay = computed(() => this.days().find((d) => d.key === this.value().day));

  // Un ?paso=2 sin día ni hora (recarga o enlace compartido) cae en el paso 1
  protected readonly step = computed(() => (this.paso() === '2' && this.value().day && this.value().time ? 2 : 1));

  protected readonly timeNote = computed(() => {
    const day = this.selectedDay();
    if (!day) return '';
    const notes = [];
    if (day.slots.some((s) => !s.available)) notes.push('Las horas tachadas ya están reservadas.');
    if (day.weekday === 'sáb') notes.push('Los sábados atendemos de 9:00 a 13:00.');
    return notes.join(' ');
  });

  // La hora elegida que el día nuevo no tiene libre: se avisa, no es un error del usuario
  protected readonly timeGone = signal('');
  protected readonly confirmed = signal<Confirmed | null>(null);

  private readonly backToProduct = injectBack(() => `/product/${this.id()}`);
  // Desde «Reservar» de la tarjeta, «Volver» regresa al catálogo; desde el detalle o entrando directo, al producto
  private readonly fromCatalog = this.router.currentNavigation()?.previousNavigation?.finalUrl?.toString() === '/';
  private readonly catalogLabel = inject(SearchState).backLabel;
  protected readonly backLabel = computed(() => (this.fromCatalog ? this.catalogLabel() : 'Volver al producto'));
  protected readonly backHref = computed(() => (this.fromCatalog ? '/' : `/product/${this.id()}`));

  constructor() {
    afterNextRender(() => window.scrollTo(0, 0));

    const { day, time } = this.form.controls;
    // Cambiar de día conserva la hora si sigue libre; si no, la borra y avisa
    day.valueChanges.pipe(takeUntilDestroyed()).subscribe((key) => {
      this.timeGone.set('');
      const chosen = time.value;
      const slots = this.days().find((d) => d.key === key)?.slots ?? [];
      if (chosen && !slots.some((s) => s.time === chosen && s.available)) {
        time.reset();
        this.timeGone.set(chosen);
      }
    });
    time.valueChanges.pipe(takeUntilDestroyed()).subscribe((t) => t && this.timeGone.set(''));

    // Un ?paso=2 que cayó en el paso 1 se quita de la URL: si no, elegir la hora saltaría solo al paso 2
    effect(() => {
      if (this.paso() === '2' && this.step() === 1) {
        this.router.navigate([], { queryParams: { paso: null }, replaceUrl: true });
      }
    });

    const title = inject(Title);
    effect(() => {
      const s = this.state();
      if (this.confirmed()) title.setTitle('Reserva confirmada | NOVA Store');
      else title.setTitle(`${s.status === 'ready' ? `Reservar ${s.product.title}` : TITLES[s.status]} | NOVA Store`);
    });

    // Al cambiar de paso o confirmar: la ficha sube a la vista y el foco va al título nuevo (el lector lo anuncia)
    let prev = '';
    afterRenderEffect(() => {
      const view = this.confirmed() ? 'done' : String(this.step());
      if (prev && view !== prev) {
        if (view === 'done') window.scrollTo(0, 0);
        else this.host.querySelector('.sheet')?.scrollIntoView({ block: 'start' });
        this.host.querySelector<HTMLElement>(`#h-${view}`)?.focus({ preventScroll: true });
        // De vuelta en el paso 1, el día elegido queda a la vista (en el celular la fila de días tiene scroll)
        if (view === '1') {
          this.host.querySelector('input[name="day"]:checked')?.closest('label')
            ?.scrollIntoView({ inline: 'center', block: 'nearest' });
        }
      }
      prev = view;
    });
  }

  protected next() {
    const { day, time } = this.form.controls;
    if (day.invalid || time.invalid) {
      day.markAsTouched();
      time.markAsTouched();
      // Foco en el primer chip libre del grupo que falta: el lector anuncia el grupo y su error
      this.host.querySelector<HTMLElement>(`input[name="${day.invalid ? 'day' : 'time'}"]:not(:disabled)`)?.focus();
      return;
    }
    // Sin replaceUrl: el atrás del navegador (o el gesto de Android) vuelve al paso 1
    this.router.navigate([], { queryParams: { paso: 2 } });
  }

  // «Atrás», el ✓ del progreso y «Cambiar día u hora»
  protected stepBack() {
    this.location.back();
  }

  protected back(event: MouseEvent) {
    // En el paso 2, un solo atrás llevaría al paso 1: se retroceden las dos entradas
    this.backToProduct(event, this.step());
  }

  protected confirm() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.host.querySelector<HTMLElement>('input.ng-invalid:not(:disabled)')?.focus();
      return;
    }
    const { time, name } = this.form.getRawValue();
    // Vuelve a la entrada del paso 1: el historial queda en [detalle, reservar] y el primer atrás lleva al detalle
    this.location.back();
    this.confirmed.set({ code: reservationCode(), dayLabel: this.selectedDay()!.label, time, name: name.trim() });
  }

  // La plantilla no tiene acceso a window
  protected print() {
    window.print();
  }

  protected retry() {
    this.retry$.next();
    // El botón desaparece al recargar: el foco pasa a la ficha para no perderse
    this.host.querySelector<HTMLElement>('.sheet')?.focus();
  }
}
