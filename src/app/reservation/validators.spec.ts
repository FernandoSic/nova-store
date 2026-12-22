import { FormControl } from '@angular/forms';
import { guatemalaPhone, personName } from './validators';

describe('guatemalaPhone', () => {
  it.each(['5555 1234', '5555-1234', '22223333', '+502 5555 1234', '(502) 5555-1234', '5555.1234'])('acepta %s', (value) => {
    expect(guatemalaPhone(new FormControl(value))).toBeNull();
  });

  it.each(['5555 123', '5555 12345', '1555 1234', '5555 abcd'])('rechaza %s', (value) => {
    expect(guatemalaPhone(new FormControl(value))).toEqual({ phone: true });
  });

  it('deja el vacío a required', () => {
    expect(guatemalaPhone(new FormControl(''))).toBeNull();
  });
});

describe('personName', () => {
  it.each(['   ', 'A'])('rechaza «%s»', (value) => {
    expect(personName(new FormControl(value))).toEqual({ personName: true });
  });

  it('acepta un nombre con espacios alrededor', () => {
    expect(personName(new FormControl(' Ana '))).toBeNull();
  });
});
