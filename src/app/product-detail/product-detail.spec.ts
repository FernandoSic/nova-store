import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { Navigation, Router, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { Product } from '../core/product.model';
import { ProductService } from '../core/product.service';
import { sampleProduct } from '../core/product.fixture';
import { ProductDetail } from './product-detail';

describe('ProductDetail', () => {
  // jsdom no implementa el scroll
  beforeEach(() => vi.spyOn(window, 'scrollTo').mockImplementation(() => {}));
  afterEach(() => vi.restoreAllMocks());

  async function render(product: Product): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: ProductService, useValue: { getById: () => of(product) } }],
    });
    const fixture = TestBed.createComponent(ProductDetail);
    fixture.componentRef.setInput('id', '5');
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('Reservar lleva a la reservación del producto', async () => {
    const el = await render(sampleProduct());
    expect(el.querySelector('a.btn-accent')?.getAttribute('href')).toBe('/product/5/reservar');
  });

  it('agotado no ofrece Reservar', async () => {
    const el = await render(sampleProduct({ availabilityStatus: 'Out of Stock', stock: 0 }));
    expect(el.querySelector('a.btn-accent')).toBeNull();
    expect(el.textContent).toContain('Agotado: por ahora no se puede reservar.');
  });

  // Posición de la entrada actual en el historial de la app (0 = la primera), la que guarda el router en modo 'computed'
  const atPage = (page: number) => vi.spyOn(TestBed.inject(Location), 'getState').mockReturnValue({ ɵrouterPageId: page });

  it('agotado: «Ver el catálogo» retrocede en el historial para conservar el scroll', async () => {
    const el = await render(sampleProduct({ availabilityStatus: 'Out of Stock', stock: 0 }));
    atPage(1);
    const go = vi.spyOn(TestBed.inject(Location), 'historyGo').mockImplementation(() => {});
    [...el.querySelectorAll<HTMLAnchorElement>('.buy a')].find((a) => a.textContent!.includes('Ver el catálogo'))!.click();
    expect(go).toHaveBeenCalledWith(-1);
  });

  it('entrando directo, Volver no sale de la app aunque ya se haya navegado (ida y vuelta a la reservación)', async () => {
    const el = await render(sampleProduct());
    // Hubo navegaciones antes, pero detrás de esta entrada no hay ninguna página de la app
    Object.defineProperty(TestBed.inject(Router), 'lastSuccessfulNavigation', {
      value: signal({ previousNavigation: {} } as Navigation),
    });
    atPage(0);
    const go = vi.spyOn(TestBed.inject(Location), 'historyGo').mockImplementation(() => {});
    const back = vi.spyOn(TestBed.inject(Location), 'back').mockImplementation(() => {});
    const nav = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    el.querySelector<HTMLAnchorElement>('a.back')!.click();
    expect(go).not.toHaveBeenCalled();
    expect(back).not.toHaveBeenCalled();
    expect(nav).toHaveBeenCalledWith('/');
  });
});
