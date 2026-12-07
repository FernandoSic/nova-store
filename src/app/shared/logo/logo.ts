import { Component, input } from '@angular/core';

/**
 * Logo oficial inline (así usa la fuente DejaVu Sans cargada en styles.scss).
 * El viewBox recorta el margen interno del SVG; formas y colores sin cambios.
 * El tamaño lo define el padre con CSS: `app-logo { height: 44px; }`.
 */
@Component({
  selector: 'app-logo',
  template: `
    <svg
      viewBox="10 15 196 64"
      [attr.role]="label() ? 'img' : null"
      [attr.aria-label]="label() || null"
      [attr.aria-hidden]="label() ? null : 'true'"
    >
      <rect x="12" y="17" width="60" height="60" rx="13" fill="#174B5B" />
      <path d="M28 62 V32 L56 62 V32" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="59" cy="27" r="5" fill="#E8A23D" />
      <text x="86" y="52" font-family="DejaVu Sans, sans-serif" font-size="33" font-weight="bold" fill="#174B5B" letter-spacing="4">NOVA</text>
      <text x="89" y="70" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#263238" letter-spacing="6">STORE</text>
    </svg>
  `,
  styles: `
    :host { display: block; }
    svg { display: block; height: 100%; width: auto; }
  `,
})
export class Logo {
  /** Texto para lectores de pantalla. Sin label, el logo es decorativo (aria-hidden). */
  readonly label = input<string>();
}
