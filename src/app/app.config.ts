import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withFetch()),
    provideRouter(
      routes,
      // El :id de la URL llega al componente como input()
      withComponentInputBinding(),
      // Al abrir un producto la página empieza arriba, no a la altura de la tarjeta pulsada
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
    ),
  ]
};
