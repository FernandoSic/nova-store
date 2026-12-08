import { Component } from '@angular/core';
import { Logo } from '../../shared/logo/logo';

@Component({
  selector: 'app-footer',
  imports: [Logo],
  template: `
    <footer>
      <div class="container">
        <app-logo label="NOVA Store" />
        <small>© 2026 NOVA Store</small>
      </div>
    </footer>
  `,
  styles: `
    /* Eco suave del primario: cierra la página distinto del header; el © queda en 4.6:1 */
    footer { background: var(--primary-wash); }
    .container { padding-top: 32px; padding-bottom: 32px; display: flex; justify-content: space-between; align-items: center; }
    /* Más chico que el del header (44px): el pie firma, no encabeza */
    app-logo { height: 32px; }
    small { font-size: 14px; line-height: 20px; color: var(--muted); }

    @media (max-width: 767px) {
      .container { flex-direction: column; gap: 12px; padding-top: 24px; padding-bottom: 24px; }
      app-logo { height: 32px; }
    }
  `,
})
export class Footer {}
