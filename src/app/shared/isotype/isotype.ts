import { Component } from '@angular/core';

/**
 * La N del isotipo con su punto, sin el cuadro. Se usa grande en el hero y en los estados.
 * Colores por CSS desde el padre:
 *   - trazo: `color` (currentColor)
 *   - punto: `--isotype-dot` (acento por defecto)
 * Tamaño: `app-isotype { height: 96px; }`
 * Con la clase `draw`, el trazo se dibuja y después aparece el punto (solo si el sistema no pide reducir movimiento).
 */
@Component({
  selector: 'app-isotype',
  template: `
    <svg viewBox="20 18 48 52" aria-hidden="true">
      <!-- pathLength=1: el largo del trazo vale 1, así el dibujo no depende del tamaño -->
      <path d="M28 62 V32 L56 62 V32" pathLength="1" />
      <circle cx="59" cy="27" r="5" />
    </svg>
  `,
  styles: `
    :host { display: block; }
    svg { display: block; height: 100%; width: auto; }
    path { fill: none; stroke: currentColor; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
    circle { fill: var(--isotype-dot, var(--accent)); }

    /* "backwards": el estado final es el normal; si la animación no corre, la N se ve igual */
    @media (prefers-reduced-motion: no-preference) {
      :host(.draw) path { stroke-dasharray: 1; animation: draw 0.9s cubic-bezier(0.65, 0, 0.35, 1) 0.2s backwards; }
      :host(.draw) circle { transform-box: fill-box; transform-origin: center; animation: pop 0.4s cubic-bezier(0.16, 1, 0.3, 1) 1s backwards; }
    }
    /* Con "reducir movimiento" no se dibuja: la N aparece con un fundido */
    @media (prefers-reduced-motion: reduce) {
      :host(.draw) { animation: fade 0.6s ease-out 0.2s backwards; }
    }
    @keyframes fade { from { opacity: 0; } }
    @keyframes draw { from { stroke-dashoffset: 1; } }
    @keyframes pop { from { scale: 0; } }
  `,
})
export class Isotype {}
