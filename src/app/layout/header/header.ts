import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Logo } from '../../shared/logo/logo';
import { SearchBox } from '../../shared/search-box/search-box';
import { SearchState } from '../../core/search-state';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Logo, SearchBox],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  // Sin el buscador del hero a la vista, el header flota sobre el contenido
  host: { '[class.floating]': '!search.heroSearchVisible()' },
})
export class Header {
  protected readonly search = inject(SearchState);
  private readonly router = inject(Router);

  /**
   * El logo lleva al inicio: limpia la búsqueda y, si ya estás en el catálogo (el router no navega a la misma URL),
   * sube arriba de todo.
   */
  protected goHome() {
    this.search.query.set('');
    if (this.router.url === '/') {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' });
    }
  }

  /**
   * Buscar desde el header lleva siempre a los resultados del catálogo.
   * El header vive fuera del router-outlet: al navegar desde el detalle, el input no se destruye y conserva el foco.
   */
  protected onSearch(value: string) {
    this.search.query.set(value);
    this.search.showResults.update((n) => n + 1);
    if (this.router.url !== '/') this.router.navigateByUrl('/');
  }
}
