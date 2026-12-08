import { Component, ElementRef, input, model, output, viewChild } from '@angular/core';

@Component({
  selector: 'app-search-box',
  templateUrl: './search-box.html',
  styleUrl: './search-box.scss',
  host: { '[class.compact]': "variant() === 'compact'" },
})
export class SearchBox {
  // model(): binding en dos direcciones con el padre, [(value)]="query"
  readonly value = model.required<string>();
  // hero: el grande del catálogo. compact: el del header, sin botón "Buscar"
  readonly variant = input<'hero' | 'compact'>('hero');
  readonly submitted = output<void>();

  private readonly input = viewChild.required<ElementRef<HTMLInputElement>>('input');

  focus() {
    this.input().nativeElement.focus();
  }

  protected clear() {
    this.value.set('');
    this.focus();
  }
}
