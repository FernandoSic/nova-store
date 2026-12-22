import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { signal } from '@angular/core';
import { Navigation, Router, provideRouter } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { Product } from '../core/product.model';
import { ProductService } from '../core/product.service';
import { sampleProduct } from '../core/product.fixture';
import { pickupDays } from './availability';
import { Reservation } from './reservation';

const CODE = /NV-[2-9A-HJKMNP-Z]{5}/;

describe('Reservation', () => {
  let fixture: ComponentFixture<Reservation>;
  let el: HTMLElement;

  // "Hoy" fijo (lunes 21/12/2026): los días y las horas libres no cambian según cuándo se corra
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 21, 10, 0));
    // jsdom no implementa el scroll
    Element.prototype.scrollIntoView = () => {};
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  // from: la página desde la que se llegó (sin él, entrada directa)
  async function render(product$: Observable<Product> = of(sampleProduct()), from?: string) {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: ProductService, useValue: { getById: () => product$ } }],
    });
    if (from) {
      const router = TestBed.inject(Router);
      Object.defineProperty(router, 'currentNavigation', {
        value: signal({ previousNavigation: { finalUrl: router.parseUrl(from) } } as Navigation),
      });
    }
    fixture = TestBed.createComponent(Reservation);
    el = fixture.nativeElement;
    fixture.componentRef.setInput('id', '5');
    await fixture.whenStable();
  }

  const stable = () => fixture.whenStable();
  const days = () => pickupDays(5, new Date()).filter((d) => d.available);

  async function pick(name: 'day' | 'time', value: string) {
    el.querySelector<HTMLInputElement>(`#${name}-${value.replace(':', '')}`)!.click();
    await stable();
  }

  async function press(text: string) {
    [...el.querySelectorAll('button')].find((b) => b.textContent!.includes(text))!.click();
    await stable();
  }

  async function type(id: string, value: string) {
    const input = el.querySelector<HTMLInputElement>(`#${id}`)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await stable();
  }

  // Elige día y hora libres y pasa al paso 2 (el paso llega por la URL; aquí se pasa como input)
  async function goToStep2() {
    const day = days()[0];
    await pick('day', day.key);
    await pick('time', day.slots.find((s) => s.available)!.time);
    await press('Continuar');
    fixture.componentRef.setInput('paso', '2');
    await stable();
  }

  async function confirmValid() {
    await goToStep2();
    await type('name', 'Ana López');
    await type('phone', '5555 1234');
    await press('Confirmar reserva');
  }

  it('cambiar de día conserva la hora si sigue libre', async () => {
    await render();
    const [a, b] = days().filter((d) => d.weekday !== 'sáb');
    const time = a.slots.find((s) => s.available && b.slots.some((x) => x.time === s.time && x.available))!.time;
    await pick('day', a.key);
    await pick('time', time);
    await pick('day', b.key);
    expect(el.querySelector<HTMLInputElement>('input[name="time"]:checked')?.id).toBe(`time-${time.replace(':', '')}`);
  });

  it('cambiar a un día sin esa hora la borra y avisa', async () => {
    await render();
    const weekday = days().find((d) => d.slots.some((s) => s.time === '14:00' && s.available))!;
    const saturday = days().find((d) => d.weekday === 'sáb')!;
    await pick('day', weekday.key);
    await pick('time', '14:00');
    await pick('day', saturday.key);
    expect(el.querySelector('input[name="time"]:checked')).toBeNull();
    expect(el.textContent).toContain('Las 14:00 no están disponibles ese día');
  });

  it('confirmar vuelve a la entrada del paso 1 en el historial', async () => {
    await render();
    const back = vi.spyOn(TestBed.inject(Location), 'back').mockImplementation(() => {});
    await confirmValid();
    expect(back).toHaveBeenCalledTimes(1);
    expect(el.textContent).toContain('¡Reserva confirmada!');
  });

  // Posición de la entrada actual en el historial de la app (0 = la primera), la que guarda el router en modo 'computed'
  const atPage = (page: number) => vi.spyOn(TestBed.inject(Location), 'getState').mockReturnValue({ ɵrouterPageId: page });

  it('en el paso 2, «Volver» retrocede dos entradas', async () => {
    await render();
    const go = vi.spyOn(TestBed.inject(Location), 'historyGo').mockImplementation(() => {});
    await goToStep2();
    atPage(2);
    el.querySelector<HTMLAnchorElement>('a.back')!.click();
    expect(go).toHaveBeenCalledWith(-2);
  });

  it('entrando directo, en el paso 2, «Volver» va al producto sin salir de la app', async () => {
    await render();
    const go = vi.spyOn(TestBed.inject(Location), 'historyGo').mockImplementation(() => {});
    vi.spyOn(history, 'go').mockImplementation(() => {});
    const nav = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    await goToStep2();
    // El paso 2 es la segunda entrada: detrás solo está el paso 1, no una página de antes
    atPage(1);
    el.querySelector<HTMLAnchorElement>('a.back')!.click();
    expect(go).not.toHaveBeenCalled();
    expect(nav).toHaveBeenCalledWith('/product/5');
  });

  it('viniendo del catálogo, el enlace dice «Volver al catálogo»', async () => {
    await render(of(sampleProduct()), '/');
    expect(el.querySelector('a.back')?.textContent).toContain('Volver al catálogo');
    expect(el.querySelector('a.back')?.getAttribute('href')).toBe('/');
  });

  it('viniendo del detalle, el enlace dice «Volver al producto»', async () => {
    await render(of(sampleProduct()), '/product/5');
    expect(el.querySelector('a.back')?.textContent).toContain('Volver al producto');
  });

  it('el código de reserva no usa 0, O, 1, I ni L', async () => {
    await render();
    vi.spyOn(TestBed.inject(Location), 'back').mockImplementation(() => {});
    await confirmValid();
    expect(el.querySelector('.code strong')?.textContent).toMatch(new RegExp(`^${CODE.source}$`));
  });

  it('Continuar sin día muestra el error y no avanza', async () => {
    await render();
    await press('Continuar');
    expect(el.textContent).toContain('Elige un día.');
    expect(el.textContent).not.toContain('¿Quién lo recoge?');
  });

  it('Continuar con día y sin hora muestra «Elige una hora.»', async () => {
    await render();
    await pick('day', days()[0].key);
    await press('Continuar');
    expect(el.textContent).toContain('Elige una hora.');
  });

  it('?paso=2 sin día ni hora cae en el paso 1 y corrige la URL', async () => {
    await render();
    const nav = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    fixture.componentRef.setInput('paso', '2');
    await stable();
    expect(el.querySelector('input[name="day"]')).not.toBeNull();
    // Sin esto, elegir la hora saltaría solo al paso 2
    expect(nav).toHaveBeenCalledWith([], { queryParams: { paso: null }, replaceUrl: true });
  });

  it('volver al paso 1 conserva el día y la hora', async () => {
    await render();
    await goToStep2();
    fixture.componentRef.setInput('paso', undefined);
    await stable();
    expect(el.querySelector('input[name="time"]:checked')).not.toBeNull();
  });

  it('confirmar con nombre y teléfono vacíos muestra los errores y no confirma', async () => {
    await render();
    await goToStep2();
    await press('Confirmar reserva');
    for (const msg of ['Escribe tu nombre.', 'Escribe un teléfono de 8 dígitos']) expect(el.textContent).toContain(msg);
    expect(el.textContent).not.toContain('¡Reserva confirmada!');
  });

  it('con todo lleno confirma y muestra el código', async () => {
    await render();
    vi.spyOn(TestBed.inject(Location), 'back').mockImplementation(() => {});
    const print = vi.spyOn(window, 'print').mockImplementation(() => {});
    await confirmValid();
    expect(el.textContent).toContain('¡Reserva confirmada!');
    expect(el.textContent).toMatch(CODE);
    await press('Guardar comprobante');
    expect(print).toHaveBeenCalled();
  });

  it('«Guardar comprobante» solo aparece después de confirmar', async () => {
    await render();
    await goToStep2();
    expect(el.textContent).not.toContain('Guardar comprobante');
  });

  it('un producto agotado no muestra el formulario', async () => {
    await render(of(sampleProduct({ availabilityStatus: 'Out of Stock' })));
    expect(el.textContent).toContain('está agotado');
    expect(el.querySelector('form')).toBeNull();
  });

  it('entrando directo, Volver apunta al producto', async () => {
    await render();
    expect(el.querySelector('a.back')?.getAttribute('href')).toBe('/product/5');
  });

  it('un id inexistente muestra el 404', async () => {
    await render(throwError(() => new HttpErrorResponse({ status: 404 })));
    expect(el.textContent).toContain('Producto no encontrado');
  });
});
