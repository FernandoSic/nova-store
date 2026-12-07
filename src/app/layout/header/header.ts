import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Logo } from '../../shared/logo/logo';
import { SearchState } from '../../core/search-state';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Logo],
  template: `
    <header>
      <div class="container">
        <a routerLink="/" aria-label="NOVA Store, ir al inicio" (click)="query.set('')"><app-logo /></a>
      </div>
    </header>
  `,
  styles: `
    /* Sticky en el host: un sticky solo se pega dentro de su padre, y el padre de <header> es este host */
    :host { display: block; position: sticky; top: 0; z-index: 10; background: var(--white); border-bottom: 1px solid var(--border); }
    .container { height: 72px; display: flex; align-items: center; gap: 24px; }
    a { display: block; padding: 4px 0; flex: none; border-radius: 8px; }
    a:focus-visible { outline-offset: 4px; }
    app-logo { height: 44px; }

    @media (max-width: 767px) {
      .container { height: 64px; gap: 12px; }
      app-logo { height: 36px; }
    }
  `,
})
export class Header {
  // Ir al inicio también limpia la búsqueda
  protected readonly query = inject(SearchState).query;
}
