import { Component } from '@angular/core';

/**
 * La N del isotipo con su punto, sin el cuadro. Se usa grande en el hero y en los estados.
 * Colores por CSS desde el padre:
 *   - trazo: `color` (currentColor)
 *   - punto: `--isotype-dot` (acento por defecto)
 * Tamaño: `app-isotype { height: 96px; }`
 */
@Component({
  selector: 'app-isotype',
  template: `
    <svg viewBox="20 18 48 52" aria-hidden="true">
      <path d="M28 62 V32 L56 62 V32" />
      <circle cx="59" cy="27" r="5" />
    </svg>
  `,
  styles: `
    :host { display: block; }
    svg { display: block; height: 100%; width: auto; }
    path { fill: none; stroke: currentColor; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
    circle { fill: var(--isotype-dot, var(--accent)); }
  `,
})
export class Isotype {}
