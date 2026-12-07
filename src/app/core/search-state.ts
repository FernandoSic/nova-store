import { Injectable, signal } from '@angular/core';

// Vive en la raíz: la búsqueda sobrevive al ir al detalle y volver
@Injectable({ providedIn: 'root' })
export class SearchState {
  readonly query = signal('');
}
