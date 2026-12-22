import { inject } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

/**
 * "Volver" con historial: si llegó desde la app, es un "atrás" y la página anterior conserva sus
 * datos y su scroll (CatalogStore). Si entró directo (enlace compartido), no hay a dónde volver
 * dentro de la app y navega a fallback().
 * No usa routerLink: RouterLink navega siempre, aunque se llame a preventDefault, y competiría con back().
 * Usa inject(), así que se llama en un inicializador de campo del componente.
 */
export function injectBack(fallback: () => string): (event: MouseEvent) => void {
  const router = inject(Router);
  const location = inject(Location);
  return (event) => {
    // Ctrl/Cmd/Shift + clic: el usuario quiere abrir el enlace aparte; el href lo resuelve el navegador
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const cameFromApp = router.lastSuccessfulNavigation()?.previousNavigation != null;
    if (cameFromApp) location.back();
    else router.navigateByUrl(fallback());
  };
}
