import { ValidatorFn } from '@angular/forms';

// required acepta '   ', así que el nombre se valida ya recortado
export const personName: ValidatorFn = ({ value }) =>
  String(value ?? '').trim().length >= 2 ? null : { personName: true };

// 8 dígitos que empiezan de 2 a 7, con +502 opcional; se ignoran espacios, guiones, paréntesis y puntos. El vacío lo maneja required
export const guatemalaPhone: ValidatorFn = ({ value }) => {
  const digits = String(value ?? '').replace(/[\s().-]/g, '');
  return !digits || /^(\+?502)?[2-7]\d{7}$/.test(digits) ? null : { phone: true };
};
