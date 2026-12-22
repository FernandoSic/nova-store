import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter, withComponentInputBinding, withRouterConfig, withViewTransitions } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withFetch()),
    provideRouter(
      routes,
      // El :id de la URL llega al componente como input()
      withComponentInputBinding(),
      // Cambio de página con View Transitions: la foto de la tarjeta se convierte en la del detalle (ver 'product-image')
      withViewTransitions({ skipInitialTransition: true }),
      // Cada entrada del historial guarda su posición dentro de la app (ɵrouterPageId): «Volver» sabe si detrás hay una página de la app (ver injectBack)
      withRouterConfig({ canceledNavigationResolution: 'computed' }),
      // El scroll no lo maneja el router: lo controlan Catalog y ProductDetail (ver CatalogStore.scrollY)
    ),
  ]
};
