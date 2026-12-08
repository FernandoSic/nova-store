import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  template: `
    <app-header />
    <main><router-outlet /></main>
    <app-footer />
  `,
  styles: `:host { display: contents; }`,
})
export class App {
  constructor() {
    // El navegador no restaura el scroll por su cuenta: lo hace el catálogo al volver (CatalogStore.scrollY)
    history.scrollRestoration = 'manual';
  }
}
