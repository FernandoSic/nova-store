import { Routes } from '@angular/router';
import { Catalog } from './catalog/catalog';
import { ProductDetail } from './product-detail/product-detail';
export const routes: Routes = [
  { path: '', component: Catalog, title: 'NOVA Store | Catálogo' },
  // El título de la pestaña lo pone ProductDetail según el estado
  { path: 'product/:id', component: ProductDetail },
  // Carga diferida: la reservación y Reactive Forms no pesan en la carga inicial del catálogo. El título lo pone Reservation
  { path: 'product/:id/reservar', loadComponent: () => import('./reservation/reservation').then((m) => m.Reservation) },
  { path: '**', redirectTo: '' },
];
