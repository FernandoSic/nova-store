export interface Slot {
  time: string;
  available: boolean;
}

export interface PickupDay {
  key: string;
  weekday: string;
  day: number;
  month: string;
  label: string;
  slots: Slot[];
  closed: boolean;
  available: boolean;
}

// Feriados fijos de Guatemala (mm-dd). Semana Santa cambia cada año y queda fuera
const HOLIDAYS = ['01-01', '05-01', '06-30', '09-15', '10-20', '11-01', '12-25'];

// Arreglos fijos, como en labels.ts, para no depender del ICU de Intl
const WEEKDAYS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const WEEKDAYS_LONG = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MONTHS_LONG = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

// djb2: el mismo texto da siempre el mismo número, así recargar no cambia lo que se ve
function hash(s: string): number {
  let h = 5381;
  for (const c of s) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return h;
}

const pad = (n: number) => String(n).padStart(2, '0');

export function pickupDays(productId: number, now: Date): PickupDay[] {
  const days: PickupDay[] = [];
  for (let i = 1; i <= 14; i++) {
    // Fecha local: toISOString es UTC y en Guatemala adelanta un día después de las 18:00
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const weekday = date.getDay();
    if (weekday === 0) continue;

    const monthDay = `${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
    const key = `${date.getFullYear()}-${monthDay}`;
    const closed = HOLIDAYS.includes(monthDay);
    const full = hash(`${productId}-${key}`) % 6 === 0;
    const lastHour = weekday === 6 ? 12 : 17;

    const slots: Slot[] = [];
    if (!closed) {
      for (let h = 9; h <= lastHour; h++) {
        const time = `${pad(h)}:00`;
        slots.push({ time, available: !full && hash(`${productId}-${key}-${time}`) % 4 !== 0 });
      }
    }

    days.push({
      key,
      weekday: WEEKDAYS[weekday],
      day: date.getDate(),
      month: MONTHS[date.getMonth()],
      label: `${WEEKDAYS_LONG[weekday]} ${date.getDate()} de ${MONTHS_LONG[date.getMonth()]}`,
      slots,
      closed,
      available: slots.some((s) => s.available),
    });
  }
  return days;
}
