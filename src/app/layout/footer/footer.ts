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
    /* Un paso bajo el del header (44px) sin que "STORE" deje de leerse */
    app-logo { height: 40px; }
    small { font-size: 14px; line-height: 20px; color: var(--muted); }
    /* Al final de la página, «Volver arriba» quedaba encima del ©: el footer le deja su lugar */
    @media (min-width: 768px) {
      .container { padding-right: calc(var(--gutter) + 64px); }
    }

    @media (max-width: 767px) {
      .container { flex-direction: column; gap: 12px; padding-top: 24px; padding-bottom: 24px; }
      app-logo { height: 36px; }
    }
  `,
})
export class Footer {}
