import { inject } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

/**
 * "Volver" con historial: si detrás hay páginas de la app, es un "atrás" y la página anterior conserva sus
 * datos y su scroll (CatalogStore). Si entró directo (enlace compartido), no hay a dónde volver
 * dentro de la app y navega a fallback().
 * steps: cuántas entradas retroceder (la reservación en el paso 2 retrocede 2 para saltarse el paso 1).
 * No usa routerLink: RouterLink navega siempre, aunque se llame a preventDefault, y competiría con back().
 * Usa inject(), así que se llama en un inicializador de campo del componente.
 */
export function injectBack(fallback: () => string): (event: MouseEvent, steps?: number) => void {
  const router = inject(Router);
  const location = inject(Location);
  return (event, steps = 1) => {
    // Ctrl/Cmd/Shift + clic: el usuario quiere abrir el enlace aparte; el href lo resuelve el navegador
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    // Posición de esta entrada en el historial de la app (0 = la primera). La guarda el router porque
    // app.config usa canceledNavigationResolution: 'computed'. "Hubo navegaciones antes" no basta:
    // tras entrar directo e ir y volver, sí las hubo, pero detrás solo está la página de afuera
    const page = (location.getState() as { ɵrouterPageId?: number } | null)?.ɵrouterPageId ?? 0;
    if (page >= steps) location.historyGo(-steps);
    else router.navigateByUrl(fallback());
  };
}
