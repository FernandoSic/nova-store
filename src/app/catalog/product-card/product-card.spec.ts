import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Product } from '../../core/product.model';
import { sampleProduct } from '../../core/product.fixture';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  async function render(product: Product = sampleProduct()) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', product);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('el título lleva al detalle', async () => {
    const el = await render();
    expect(el.querySelector('h3 a')?.getAttribute('href')).toBe('/product/5');
  });

  it('en stock, Reservar lleva a la reservación', async () => {
    const el = await render();
    expect(el.querySelector('a.reserve')?.getAttribute('href')).toBe('/product/5/reservar');
  });

  it('agotado no ofrece Reservar', async () => {
    const el = await render(sampleProduct({ availabilityStatus: 'Out of Stock' }));
    expect(el.querySelector('a.reserve')).toBeNull();
    expect(el.textContent).toContain('Agotado');
  });
});
