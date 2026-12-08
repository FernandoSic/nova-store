import { Component, input } from '@angular/core';
import { Isotype } from '../isotype/isotype';

/** Sin resultados, error o 404: la N del isotipo, título, explicación y los botones que proyecta el padre. */
@Component({
  selector: 'app-state-message',
  imports: [Isotype],
  templateUrl: './state-message.html',
  styleUrl: './state-message.scss',
  host: {
    '[class.is-error]': "tone() === 'error'",
    '[attr.role]': "tone() === 'error' ? 'alert' : 'status'",
  },
})
export class StateMessage {
  // No se llama "title": el atributo HTML title mostraría un tooltip sobre todo el bloque
  readonly heading = input.required<string>();
  readonly message = input.required<string>();
  readonly tone = input<'default' | 'error'>('default');
  /** 1 cuando el estado es todo el contenido de la página (el detalle sin producto no tiene otro h1) */
  readonly level = input<1 | 2>(2);
}
